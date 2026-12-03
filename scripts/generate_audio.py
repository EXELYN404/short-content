#!/usr/bin/env python3
"""Generate Indonesian male voiceover + word-level captions + scene timeline.

Pipeline contract:
  input/script.txt       -> public/voiceover.mp3
  input/storyboard.json  -> public/captions.json
                         -> public/timeline.json
                         -> public/video-data.json

Timing is never hard-coded: every scene boundary and SFX cue is anchored to the
words edge-tts actually spoke, so video and narration stay in sync.
"""
from __future__ import annotations

import argparse
import asyncio
import difflib
import json
import re
import subprocess
import sys
import unicodedata
from pathlib import Path
from typing import Any

import edge_tts

ROOT = Path(__file__).resolve().parent.parent
TICKS_PER_SECOND = 10_000_000  # edge-tts WordBoundary offsets are 100 ns ticks

# Podcast-style voice chain: clean low rumble, add warmth/presence, tame peaks,
# and de-ess the 6-7 kHz band without making the narration sound processed.
VOICE_FILTER = (
    "highpass=f=70,"
    "equalizer=f=170:t=q:w=1.0:g=2.2,"
    "equalizer=f=3200:t=q:w=1.1:g=1.6,"
    "equalizer=f=6800:t=q:w=1.6:g=-1.2,"
    "acompressor=threshold=0.12:ratio=2.4:attack=10:release=180:makeup=1.7,"
    "alimiter=limit=0.95"
)


def log(message: str) -> None:
    print(f"[audio] {message}", flush=True)


def norm_tokens(text: str) -> list[str]:
    folded = unicodedata.normalize("NFKD", text)
    ascii_text = folded.encode("ascii", "ignore").decode("ascii").lower()
    return re.findall(r"[a-z0-9]+", ascii_text)


def normalize_word(text: str) -> str:
    tokens = norm_tokens(text)
    return tokens[0] if tokens else ""


def find_phrase(words: list[dict[str, Any]], phrase: str, start_at: int = 0) -> int | None:
    """Return the index of the first word of `phrase` inside `words`."""
    needle = norm_tokens(phrase)
    if not needle:
        return None
    haystack = [normalize_word(w["text"]) for w in words]
    limit = len(haystack) - len(needle)

    for i in range(max(0, start_at), max(0, limit) + 1):
        if haystack[i : i + len(needle)] == needle:
            return i

    # TTS occasionally merges or drops a token; accept a near match.
    best_score = 0.0
    best_index: int | None = None
    span = len(needle)
    for i in range(max(0, start_at), max(0, limit) + 1):
        window = " ".join(haystack[i : i + span])
        score = difflib.SequenceMatcher(None, " ".join(needle), window).ratio()
        if score > best_score:
            best_score = score
            best_index = i
    if best_score >= 0.72:
        return best_index
    return None


def polish_voice(raw_path: Path, out_path: Path) -> None:
    """Apply the podcast voice chain while keeping edge-tts timing intact."""
    cmd = [
        "ffmpeg",
        "-y",
        "-v",
        "error",
        "-i",
        str(raw_path),
        "-af",
        VOICE_FILTER,
        "-ar",
        "48000",
        "-ac",
        "1",
        "-b:a",
        "192k",
        str(out_path),
    ]
    try:
        subprocess.run(cmd, check=True, capture_output=True, text=True)
        log(f"voice polish: {VOICE_FILTER}")
        raw_path.unlink(missing_ok=True)
    except Exception as exc:
        log(f"voice polish failed ({exc}); keeping raw voiceover")
        raw_path.replace(out_path)


def probe_duration(path: Path) -> float:
    try:
        out = subprocess.run(
            [
                "ffprobe",
                "-v",
                "error",
                "-show_entries",
                "format=duration",
                "-of",
                "default=noprint_wrappers=1:nokey=1",
                str(path),
            ],
            check=True,
            capture_output=True,
            text=True,
        ).stdout.strip()
        return round(float(out), 3)
    except Exception as exc:  # pragma: no cover - ffprobe should exist in CI image
        log(f"ffprobe failed ({exc}); falling back to word timings")
        return 0.0


async def synthesize(text: str, voice: str, rate: str, pitch: str, out_path: Path) -> list[dict[str, Any]]:
    last_error: Exception | None = None
    for attempt in range(1, 4):
        try:
            communicate = edge_tts.Communicate(
                text,
                voice,
                rate=rate,
                pitch=pitch,
                boundary="WordBoundary",
            )
            audio = bytearray()
            words: list[dict[str, Any]] = []
            async for chunk in communicate.stream():
                if chunk["type"] == "audio":
                    audio.extend(chunk["data"])
                elif chunk["type"] == "WordBoundary":
                    start = chunk["offset"] / TICKS_PER_SECOND
                    duration = chunk["duration"] / TICKS_PER_SECOND
                    text_value = str(chunk["text"]).strip()
                    if text_value:
                        words.append({"text": text_value, "start": round(start, 3), "end": round(start + duration, 3)})
            if not audio:
                raise RuntimeError("edge-tts returned no audio")
            out_path.parent.mkdir(parents=True, exist_ok=True)
            out_path.write_bytes(bytes(audio))
            return words
        except Exception as exc:
            last_error = exc
            log(f"TTS attempt {attempt} failed: {exc}")
            await asyncio.sleep(2 * attempt)
    raise RuntimeError(f"edge-tts failed after 3 attempts: {last_error}")


def attach_punctuation(words: list[dict[str, Any]], script: str) -> list[dict[str, Any]]:
    """edge-tts word events drop punctuation; re-attach it from the script.

    Punctuation is what lets the caption chunker break on real sentence ends.
    """
    tokens = script.split()
    cursor = 0
    for word in words:
        target = normalize_word(word["text"])
        if not target:
            continue
        probe = cursor
        found = None
        while probe < min(len(tokens), cursor + 8):
            if normalize_word(tokens[probe]) == target:
                found = probe
                break
            probe += 1
        if found is None:
            continue
        suffix = re.search(r"[.?!,;:]+$", tokens[found])
        if suffix:
            word["text"] = word["text"] + suffix.group(0)
        cursor = found + 1
    return words


def fallback_start(narration: str, script: str, duration: float) -> float:
    index = script.find(narration[:40])
    if index < 0:
        return 0.0
    return duration * (index / max(1, len(script)))


def build_timeline(
    script: str,
    storyboard: dict[str, Any],
    words: list[dict[str, Any]],
    duration: float,
) -> tuple[list[dict[str, Any]], list[dict[str, Any]]]:
    meta = storyboard["meta"]
    fps = int(meta["fps"])
    tail = float(meta.get("tailSeconds", 0.9))
    total_duration = round(duration + tail, 3)
    total_frames = int(round(total_duration * fps))

    haystack = [normalize_word(w["text"]) for w in words]
    scenes_cfg = storyboard["scenes"]
    scene_ranges: list[tuple[int, int]] = []
    word_starts: list[int] = []
    search_from = 0
    starts: list[float] = []

    for index, scene in enumerate(scenes_cfg):
        if index == 0:
            start = 0.0
            match = 0
        else:
            match = find_phrase(words, scene["narration"], search_from)
            if match is None:
                start = fallback_start(scene["narration"], script, duration)
                log(f"scene '{scene['id']}' phrase not matched; proportional fallback {start:.2f}s")
            else:
                start = max(0.0, words[match]["start"] - 0.05)
            if starts and start <= starts[-1] + 0.6:
                start = starts[-1] + 0.6
            start = min(start, duration - 0.4)
        starts.append(round(start, 3))
        search_from = max(0, match)
        if match is None:
            match = next((i for i, w in enumerate(words) if w["start"] >= start), len(words) - 1)
        word_starts.append(match)

    for index, scene in enumerate(scenes_cfg):
        start = starts[index]
        end = starts[index + 1] if index + 1 < len(starts) else total_duration
        if index + 1 < len(starts) and end <= start:
            end = start + 0.8
        scene_ranges.append((int(round(start * fps)), int(round(end * fps))))

    scenes_out: list[dict[str, Any]] = []
    sfx_out: list[dict[str, Any]] = []

    for index, scene in enumerate(scenes_cfg):
        start_frame, end_frame = scene_ranges[index]
        scene_start = starts[index]
        scene_end = starts[index + 1] if index + 1 < len(starts) else total_duration

        cue_defs = scene.get("cues", [])
        resolved: list[dict[str, Any]] = []
        word_from = word_starts[index]
        word_to = word_starts[index + 1] if index + 1 < len(word_starts) else len(words)
        scene_words = words[word_from:word_to]
        for cue in cue_defs:
            match = find_phrase(scene_words, cue["phrase"], 0)
            if match is not None:
                cue_start = scene_words[match]["start"]
            else:
                ratio = 0.5
                narration = scene["narration"]
                pos = narration.lower().find(cue["phrase"].lower())
                if pos >= 0 and len(narration) > 0:
                    ratio = pos / len(narration)
                cue_start = scene_start + ratio * max(0.5, scene_end - scene_start)
                log(f"cue '{cue['id']}' not matched in words; proportional {cue_start:.2f}s")
            resolved.append(
                {
                    "id": cue["id"],
                    "start": round(max(scene_start, min(cue_start, scene_end - 0.2)), 3),
                }
            )

        resolved.sort(key=lambda item: item["start"])
        cues: dict[str, Any] = {}
        for i, cue in enumerate(resolved):
            cue_end = resolved[i + 1]["start"] if i + 1 < len(resolved) else scene_end
            cues[cue["id"]] = {
                "start": cue["start"],
                "end": round(max(cue["start"] + 0.2, cue_end), 3),
                "startFrame": int(round(cue["start"] * fps)),
                "endFrame": int(round(cue_end * fps)),
            }

        for sfx in scene.get("sfx", []):
            if "anchor" in sfx:
                match = find_phrase(scene_words, sfx["anchor"], 0)
                at = scene_words[match]["start"] if match is not None else scene_start
            else:
                at = scene_start + float(sfx.get("at", 0.0))
            sfx_out.append(
                {
                    "file": sfx["file"],
                    "time": round(max(0.0, at), 3),
                    "gain": float(sfx.get("gain", 0.45)),
                    "scene": scene["id"],
                }
            )

        scenes_out.append(
            {
                "id": scene["id"],
                "component": scene["component"],
                "start": round(scene_start, 3),
                "end": round(scene_end, 3),
                "startFrame": start_frame,
                "endFrame": end_frame,
                "cues": cues,
                "props": scene.get("props", {}),
            }
        )

    sfx_out.sort(key=lambda item: item["time"])
    return scenes_out, sfx_out


def chunk_captions(words: list[dict[str, Any]], duration: float, fps: int) -> list[dict[str, Any]]:
    cleaned: list[dict[str, Any]] = []
    for index, word in enumerate(words):
        text = word["text"].strip()
        if not text:
            continue
        next_start = words[index + 1]["start"] if index + 1 < len(words) else duration
        display_end = max(word["start"] + 0.12, min(next_start, duration))
        cleaned.append({"text": text, "start": word["start"], "end": display_end})

    chunks: list[dict[str, Any]] = []
    current: list[dict[str, Any]] = []

    def flush() -> None:
        nonlocal current
        if current:
            chunks.append({"words": current})
            current = []

    for index, word in enumerate(cleaned):
        current.append(word)
        nxt = cleaned[index + 1] if index + 1 < len(cleaned) else None
        chars = sum(len(w["text"]) + 1 for w in current)
        ends_sentence = bool(re.search(r"[.!?]$", word["text"]))
        pause = nxt is not None and (nxt["start"] - word["end"]) > 0.5
        too_wide = nxt is not None and chars + len(nxt["text"]) > 20
        if len(current) >= 3 or ends_sentence or pause or too_wide:
            flush()
    flush()

    for i, chunk in enumerate(chunks):
        chunk["start"] = chunk["words"][0]["start"]
        chunk["end"] = chunks[i + 1]["words"][0]["start"] if i + 1 < len(chunks) else duration
        chunk["startFrame"] = int(round(chunk["start"] * fps))
        chunk["endFrame"] = int(round(chunk["end"] * fps))
        for j, word in enumerate(chunk["words"]):
            word["startFrame"] = int(round(word["start"] * fps))
            word_end = chunk["words"][j + 1]["start"] if j + 1 < len(chunk["words"]) else chunk["end"]
            word["endFrame"] = int(round(word_end * fps))
        chunk["words"] = [
            {"text": w["text"], "startFrame": w["startFrame"], "endFrame": w["endFrame"]} for w in chunk["words"]
        ]
    return chunks


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--script", default=str(ROOT / "input" / "script.txt"))
    parser.add_argument("--storyboard", default=str(ROOT / "input" / "storyboard.json"))
    parser.add_argument("--out", default=str(ROOT / "public" / "voiceover.mp3"))
    args = parser.parse_args()

    script = re.sub(r"\s+", " ", Path(args.script).read_text(encoding="utf-8")).strip()
    storyboard = json.loads(Path(args.storyboard).read_text(encoding="utf-8"))
    meta = storyboard["meta"]
    fps = int(meta["fps"])

    missing = [scene["id"] for scene in storyboard["scenes"] if scene["narration"] not in script]
    if missing:
        log(f"WARNING: narration text not found verbatim in script: {missing}")

    out_path = Path(args.out)
    raw_path = out_path.with_name(f"{out_path.stem}_raw{out_path.suffix}")
    log(f"synthesizing {len(script)} chars with {meta['voice']} (rate {meta['rate']}, pitch {meta.get('pitch', '+0Hz')})")
    words = asyncio.run(synthesize(script, meta["voice"], meta["rate"], meta.get("pitch", "+0Hz"), raw_path))
    words = attach_punctuation(words, script)
    polish_voice(raw_path, out_path)

    duration = probe_duration(out_path) or (words[-1]["end"] if words else 0.0)
    log(f"voiceover: {out_path.relative_to(ROOT)} ({duration:.2f}s, {len(words)} words)")

    captions = {
        "voice": meta["voice"],
        "rate": meta["rate"],
        "pitch": meta.get("pitch", "+0Hz"),
        "duration": duration,
        "words": [{"text": w["text"], "start": w["start"], "end": w["end"]} for w in words],
    }
    (ROOT / "public" / "captions.json").write_text(json.dumps(captions, ensure_ascii=False, indent=2), encoding="utf-8")

    scenes, sfx = build_timeline(script, storyboard, words, duration)
    total_duration = round(duration + float(meta.get("tailSeconds", 0.9)), 3)
    total_frames = int(round(total_duration * fps))

    timeline = {
        "duration": duration,
        "totalDuration": total_duration,
        "fps": fps,
        "totalFrames": total_frames,
        "bgmVolume": float(meta.get("bgmVolume", 0.13)),
        "bgmFadeOutSeconds": float(meta.get("bgmFadeOutSeconds", 2.0)),
        "scenes": scenes,
        "sfx": sfx,
    }
    (ROOT / "public" / "timeline.json").write_text(json.dumps(timeline, ensure_ascii=False, indent=2), encoding="utf-8")

    video_data = {
        "fps": fps,
        "width": int(meta["width"]),
        "height": int(meta["height"]),
        "durationInFrames": total_frames,
        "audio": "audio/mix.wav",
        "hasLogo": (ROOT / "public" / "logo-exelyn.png").exists(),
        "captions": {"chunks": chunk_captions(words, duration, fps)},
        "scenes": [
            {
                "id": scene["id"],
                "component": scene["component"],
                "startFrame": scene["startFrame"],
                "endFrame": scene["endFrame"],
                "cues": {cid: {"startFrame": c["startFrame"], "endFrame": c["endFrame"]} for cid, c in scene["cues"].items()},
                "props": scene["props"],
            }
            for scene in scenes
        ],
    }
    (ROOT / "public" / "video-data.json").write_text(
        json.dumps(video_data, ensure_ascii=False, indent=2), encoding="utf-8"
    )

    log("scene map:")
    for scene in scenes:
        log(
            f"  {scene['id']:<11} {scene['start']:>6.2f}s -> {scene['end']:>6.2f}s "
            f"(frames {scene['startFrame']}-{scene['endFrame']})"
        )
    log(f"captions: {len(captions['words'])} words / {len(video_data['captions']['chunks'])} chunks")
    log("sfx: " + ", ".join(f"{item['file']}@{item['time']:.2f}s" for item in sfx))
    log(f"video: {total_frames} frames @ {fps}fps ({total_duration:.2f}s)")


if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        sys.exit(130)
