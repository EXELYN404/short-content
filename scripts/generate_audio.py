#!/usr/bin/env python3
"""Generate the Indonesian voiceover with F5-TTS and word timestamps.

F5-TTS has no native word timestamps, so each generated scene is transcribed
with faster-whisper and the recognized words are aligned back to the script.
Scene boundaries come from the concatenation itself, never from guessing.
"""
from __future__ import annotations

import argparse
import difflib
import json
import os
import re
import subprocess
import sys
import time
import unicodedata
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
F5_MODEL_ID = "Eempostor/F5-TTS-INDO-FINETUNE-V2"
DEFAULT_CKPT = ROOT / "models" / "F5-TTS-INDO-FINETUNE-V2" / "f5_tts_indo_v2.pt"
DEFAULT_VOCAB = ROOT / "models" / "F5-TTS-INDO-FINETUNE-V2" / "vocab.txt"
DEFAULT_REF_AUDIO = ROOT / "input" / "ref" / "ref_prabowo_voice.wav"
REF_TEXT = "Selamat pagi, salam sejahtera bagi kita sekalian."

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


def probe_duration(path: Path) -> float:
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


def polish_voice(raw_path: Path, out_path: Path) -> None:
    """Apply the podcast voice chain while preserving the generated timing."""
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
    subprocess.run(cmd, check=True, capture_output=True, text=True)
    log(f"voice polish: {VOICE_FILTER}")


def split_sentences(text: str) -> list[str]:
    parts = re.split(r"(?<=[.!?])\s+", text.strip())
    return [part.strip() for part in parts if part.strip()]


def fade_edges(samples: Any, sr: int, seconds: float = 0.012) -> Any:
    import numpy as np

    samples = samples.astype("float32", copy=True)
    frames = min(int(seconds * sr), len(samples) // 2)
    if frames > 1:
        samples[:frames] *= np.linspace(0.0, 1.0, frames, dtype="float32")
        samples[-frames:] *= np.linspace(1.0, 0.0, frames, dtype="float32")
    return samples


def trim_silence(samples: Any, sr: int, threshold: float = 0.006, pad: float = 0.1) -> Any:
    import numpy as np

    if samples.ndim > 1:
        samples = samples.mean(axis=1)
    index = np.where(np.abs(samples) > threshold)[0]
    if len(index) == 0:
        return samples
    start = max(0, int(index[0] - pad * sr))
    end = min(len(samples), int(index[-1] + pad * sr))
    return samples[start:end].astype("float32")


def compress_silences(
    samples: Any,
    sr: int,
    threshold: float = 0.012,
    min_gap: float = 0.26,
    target_gap: float = 0.17,
    guard: float = 0.05,
) -> Any:
    """Cap long TTS pauses while leaving short sentence breath untouched.

    F5 sometimes inserts half-second silences at sentence punctuation. Keeping
    them makes the narration sound like separate clips. Shorten only internal
    silences and preserve the head/tail so words never touch the cut.
    """
    import numpy as np

    if samples.ndim > 1:
        samples = samples.mean(axis=1)
    if len(samples) < int(0.5 * sr):
        return samples.astype("float32", copy=True)

    win = int(0.02 * sr)
    hop = int(0.005 * sr)
    rms = np.array(
        [np.sqrt(np.mean(samples[i : i + win] ** 2)) for i in range(0, len(samples) - win, hop)],
        dtype="float32",
    )
    quiet = rms < threshold
    runs: list[tuple[int, int]] = []
    start: int | None = None
    for i, is_quiet in enumerate(quiet):
        if is_quiet and start is None:
            start = i
        elif not is_quiet and start is not None:
            runs.append((start * hop, i * hop + win))
            start = None
    if start is not None:
        runs.append((start * hop, len(samples)))

    target = int(target_gap * sr)
    min_len = int(min_gap * sr)
    guard_samples = int(guard * sr)
    out: list[Any] = []
    cursor = 0
    changed = False
    for a, b in runs:
        if b - a < min_len or a < guard_samples or b > len(samples) - guard_samples:
            continue
        lead = int(target * 0.45)
        tail = target - lead
        cut_start = a + lead
        cut_end = b - tail
        if cut_end <= cut_start:
            continue
        out.append(samples[cursor:cut_start])
        cursor = cut_end
        changed = True
    if not changed:
        return samples.astype("float32", copy=True)
    out.append(samples[cursor:])
    return fade_edges(np.concatenate(out), sr)


def concat_with_gap(parts: list[Any], gap_seconds: float, sr: int) -> Any:
    import numpy as np

    gap = np.zeros(int(gap_seconds * sr), dtype="float32")
    out: list[Any] = []
    for i, part in enumerate(parts):
        out.append(fade_edges(part, sr, 0.015))
        if i < len(parts) - 1:
            out.append(gap)
    return np.concatenate(out)


def split_tts_chunks(text: str, max_chars: int) -> list[str]:
    """Split spoken text into F5-sized chunks at sentence/clause boundaries."""
    import re

    pieces: list[str] = []
    for sentence in split_sentences(text):
        if len(sentence) <= max_chars:
            pieces.append(sentence)
            continue
        clauses = re.split(r"(?<=[,:;])\s+", sentence)
        for clause in clauses:
            if len(clause) <= max_chars:
                pieces.append(clause)
                continue
            current = ""
            for word in clause.split():
                if not current:
                    current = word
                elif len(current) + 1 + len(word) <= max_chars:
                    current += " " + word
                else:
                    pieces.append(current)
                    current = word
            if current:
                pieces.append(current)

    chunks: list[str] = []
    current = ""
    for piece in pieces:
        if not current:
            current = piece
        elif len(current) + 1 + len(piece) <= max_chars:
            current += " " + piece
        else:
            chunks.append(current)
            current = piece
    if current:
        chunks.append(current)
    return chunks


def generate_master_chunks(
    f5: Any,
    text: str,
    audio_dir: Path,
    args: argparse.Namespace,
    max_chars: int,
    gap_seconds: float,
) -> Any:
    """Generate each chunk below F5's internal batch limit, then join with pauses."""
    import numpy as np
    import soundfile as sf

    chunks = split_tts_chunks(text, max_chars)
    log(f"master chunks: {len(chunks)} (max {max_chars} chars, {gap_seconds:.2f}s gaps)")
    parts: list[Any] = []
    for index, chunk in enumerate(chunks):
        path = audio_dir / f"f5_master_{index:02d}.wav"
        if args.reuse and path.exists() and path.stat().st_size > 1000:
            samples, sample_rate = sf.read(path, dtype="float32", always_2d=False)
        else:
            samples, sample_rate = generate_sentence(f5, chunk, path, args)
        if sample_rate != 24000:
            raise RuntimeError(f"{path} is {sample_rate} Hz, expected 24000 Hz")
        if samples.ndim > 1:
            samples = samples.mean(axis=1)
        rms = float(np.sqrt(np.mean(samples**2)) + 1e-9)
        samples = np.clip(samples * (10 ** (-20 / 20) / rms), -1.0, 1.0)
        parts.append(samples)
        log(f"  chunk {index:02d}: {len(samples)/sample_rate:.2f}s | {chunk[:60]}")
    return concat_with_gap(parts, gap_seconds, 24000)


def align_scene_words(script_text: str, asr_words: list[dict[str, Any]]) -> list[dict[str, Any]]:
    """Align ASR word times to the exact script tokens.

    Whisper may spell AI as "EI" or Exelyn as "excellent". Matching blocks give
    reliable anchors; unmatched tokens are interpolated between their neighbors
    so the displayed text always comes from the script, not the ASR transcript.
    """
    tokens = script_text.split()
    if not tokens:
        return []
    if not asr_words:
        return [{"text": t, "start": 0.0, "end": 0.2} for t in tokens]

    script_norm = [normalize_word(t) for t in tokens]
    asr_norm = [normalize_word(w["text"]) for w in asr_words]
    times: list[tuple[float, float] | None] = [None] * len(tokens)

    matcher = difflib.SequenceMatcher(None, script_norm, asr_norm, autojunk=False)
    for a, b, size in matcher.get_matching_blocks():
        for k in range(size):
            if a + k < len(tokens) and b + k < len(asr_words):
                times[a + k] = (float(asr_words[b + k]["start"]), float(asr_words[b + k]["end"]))

    known = [i for i, value in enumerate(times) if value is not None]
    if not known:
        start = float(asr_words[0]["start"])
        end = float(asr_words[-1]["end"])
        step = max(0.08, (end - start) / max(1, len(tokens)))
        for i in range(len(tokens)):
            times[i] = (start + i * step, start + (i + 1) * step)
    else:
        first = known[0]
        first_start = times[first][0]  # type: ignore[index]
        weights = [max(1, len(normalize_word(t))) for t in tokens[:first]]
        total = sum(weights) or 1
        cursor = 0.0
        for i in range(first):
            span = (first_start - cursor) * weights[i] / total
            times[i] = (cursor, cursor + span)
            cursor += span

        for left, right in zip(known, known[1:]):
            left_end = times[left][1]  # type: ignore[index]
            right_start = times[right][0]  # type: ignore[index]
            gap_tokens = list(range(left + 1, right))
            weights = [max(1, len(normalize_word(tokens[i]))) for i in gap_tokens]
            total = sum(weights) or 1
            cursor = left_end
            for i, weight in zip(gap_tokens, weights):
                span = max(0.0, (right_start - left_end)) * weight / total
                times[i] = (cursor, cursor + span)
                cursor += span

        last = known[-1]
        last_end = times[last][1]  # type: ignore[index]
        tail_end = max(last_end + 0.4, float(asr_words[-1]["end"]))
        remaining = list(range(last + 1, len(tokens)))
        weights = [max(1, len(normalize_word(tokens[i]))) for i in remaining]
        total = sum(weights) or 1
        cursor = last_end
        for i, weight in zip(remaining, weights):
            span = (tail_end - last_end) * weight / total
            times[i] = (cursor, cursor + span)
            cursor += span

    result: list[dict[str, Any]] = []
    previous_end = 0.0
    for token, value in zip(tokens, times):
        start, end = value if value is not None else (previous_end, previous_end + 0.2)
        start = max(start, previous_end)
        end = max(end, start + 0.08)
        result.append({"text": token, "start": round(start, 3), "end": round(end, 3)})
        previous_end = end
    return result


def load_f5(args: argparse.Namespace) -> Any:
    from f5_tts.api import F5TTS

    log(f"loading F5-TTS {F5_MODEL_ID} on {args.device}")
    return F5TTS(
        model="F5TTS_v1_Base",
        ckpt_file=str(args.ckpt),
        vocab_file=str(args.vocab),
        device=args.device,
    )


def load_whisper(args: argparse.Namespace) -> Any:
    from faster_whisper import WhisperModel

    download_root = ROOT / "models" / "whisper"
    download_root.mkdir(parents=True, exist_ok=True)
    log(f"loading faster-whisper '{args.whisper_model}' on cpu (int8)")
    return WhisperModel(
        args.whisper_model,
        device="cpu",
        compute_type="int8",
        download_root=str(download_root),
    )


def generate_sentence(f5: Any, text: str, path: Path, args: argparse.Namespace) -> Any:
    import soundfile as sf

    started = time.time()
    f5.infer(
        ref_file=str(args.ref_audio),
        ref_text=args.ref_text,
        gen_text=text,
        nfe_step=args.nfe_step,
        speed=args.speed,
        seed=args.seed,
        file_wave=str(path),
        show_info=lambda *a, **k: None,
    )
    samples, sr = sf.read(path, dtype="float32", always_2d=False)
    samples = trim_silence(samples, sr)
    sf.write(path, samples, sr, subtype="PCM_16")
    log(f"  sentence {path.stem}: {len(text)} chars -> {len(samples)/sr:.2f}s in {time.time()-started:.1f}s")
    return samples, sr


def transcribe_scene(whisper: Any, path: Path, prompt: str) -> list[dict[str, Any]]:
    def collect(segments: Any) -> list[dict[str, Any]]:
        out: list[dict[str, Any]] = []
        for segment in segments:
            for word in segment.words or []:
                text = str(word.word).strip()
                if text:
                    out.append({"text": text, "start": float(word.start), "end": float(word.end)})
        return out

    attempts = [
        {"vad_filter": False, "beam_size": 5, "condition_on_previous_text": False},
        {"vad_filter": True, "beam_size": 5, "condition_on_previous_text": False},
        {"vad_filter": False, "beam_size": 1, "condition_on_previous_text": True},
    ]
    target = max(3, int(len(prompt.split()) * 0.5))
    best: list[dict[str, Any]] = []
    for options in attempts:
        segments, _info = whisper.transcribe(
            str(path), language="id", word_timestamps=True, **options
        )
        words = collect(segments)
        if len(words) > len(best):
            best = words
        if len(best) >= target:
            break
    return best


def build_timeline(
    script: str,
    storyboard: dict[str, Any],
    words: list[dict[str, Any]],
    duration: float,
    scene_starts: list[float] | None = None,
) -> tuple[list[dict[str, Any]], list[dict[str, Any]]]:
    meta = storyboard["meta"]
    fps = int(meta["fps"])
    tail = float(meta.get("tailSeconds", 0.9))
    total_duration = round(duration + tail, 3)
    total_frames = int(round(total_duration * fps))

    scenes_cfg = storyboard["scenes"]
    scene_ranges: list[tuple[int, int]] = []
    word_starts: list[int] = []
    starts: list[float] = []

    if scene_starts is not None:
        starts = [round(float(value), 3) for value in scene_starts]
    else:
        search_from = 0
        for index, scene in enumerate(scenes_cfg):
            if index == 0:
                start = 0.0
                match = 0
            else:
                match = find_phrase(words, scene["narration"], search_from)
                if match is None:
                    index_in_script = script.find(scene["narration"][:40])
                    start = duration * (max(0, index_in_script) / max(1, len(script)))
                    log(f"scene '{scene['id']}' phrase not matched; proportional fallback {start:.2f}s")
                else:
                    start = max(0.0, words[match]["start"] - 0.05)
                if starts and start <= starts[-1] + 0.6:
                    start = starts[-1] + 0.6
                start = min(start, duration - 0.4)
            starts.append(round(start, 3))
            search_from = max(0, match or 0)

    for start in starts:
        index = next(
            (i for i, word in enumerate(words) if word["start"] >= start - 0.02),
            max(0, len(words) - 1),
        )
        word_starts.append(index)

    for index, start in enumerate(starts):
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
                {"id": cue["id"], "start": round(max(scene_start, min(cue_start, scene_end - 0.2)), 3)}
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
            {"text": w["text"], "startFrame": w["startFrame"], "endFrame": w["endFrame"]}
            for w in chunk["words"]
        ]
    return chunks


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--script", default=str(ROOT / "input" / "script.txt"))
    parser.add_argument("--storyboard", default=str(ROOT / "input" / "storyboard.json"))
    parser.add_argument("--tts-script", default=None, help="optional spoken-text file for one-shot master narration")
    parser.add_argument("--out", default=str(ROOT / "public" / "voiceover.mp3"))
    parser.add_argument("--ckpt", default=str(DEFAULT_CKPT))
    parser.add_argument("--vocab", default=str(DEFAULT_VOCAB))
    parser.add_argument("--ref-audio", default=str(DEFAULT_REF_AUDIO))
    parser.add_argument("--ref-text", default=REF_TEXT)
    parser.add_argument("--nfe-step", type=int, default=int(os.getenv("F5_NFE_STEP", "16")))
    parser.add_argument("--speed", type=float, default=float(os.getenv("F5_SPEED", "1.05")))
    parser.add_argument("--seed", type=int, default=int(os.getenv("F5_SEED", "20261203")))
    parser.add_argument("--whisper-model", default=os.getenv("WHISPER_MODEL", "small"))
    parser.add_argument("--device", default=os.getenv("F5_DEVICE", "cpu"))
    parser.add_argument("--reuse", action="store_true", help="reuse already generated clip WAVs")
    parser.add_argument("--master-single", action="store_true", help="force one-shot master generation instead of sentence chunks")
    parser.add_argument(
        "--sentence-level",
        action="store_true",
        help="generate one clip per sentence instead of one continuous clip per scene",
    )
    args = parser.parse_args()

    for attr in ("script", "storyboard", "tts_script", "out", "ref_audio"):
        value = getattr(args, attr, None)
        if value:
            path = Path(value)
            setattr(args, attr, str(path if path.is_absolute() else (ROOT / path).resolve()))

    import numpy as np
    import soundfile as sf

    script = re.sub(r"\s+", " ", Path(args.script).read_text(encoding="utf-8")).strip()
    storyboard = json.loads(Path(args.storyboard).read_text(encoding="utf-8"))
    meta = storyboard["meta"]
    fps = int(meta["fps"])
    out_path = Path(args.out)
    if not out_path.is_absolute():
        out_path = ROOT / out_path
    audio_dir = ROOT / "public" / "audio"
    audio_dir.mkdir(parents=True, exist_ok=True)

    missing = [scene["id"] for scene in storyboard["scenes"] if scene["narration"] not in script]
    if missing:
        log(f"WARNING: narration text not found verbatim in script: {missing}")

    f5 = load_f5(args)
    whisper = load_whisper(args)

    sr = 24000
    sentence_gap = float(os.getenv("F5_SENTENCE_GAP", "0.14"))
    scene_gap = float(os.getenv("F5_SCENE_GAP", "0.24"))
    lead_in = float(os.getenv("F5_LEAD_IN", "0.15"))
    tail_pad = float(os.getenv("F5_TAIL_PAD", "1.0"))
    audio_mode = str(meta.get("audioMode", "scenes"))
    scene_starts: list[float] | None

    if audio_mode == "master":
        tts_script_value = args.tts_script or meta.get("ttsScript")
        if not tts_script_value:
            raise RuntimeError("audioMode=master requires --tts-script or meta.ttsScript")
        tts_path = Path(tts_script_value)
        if not tts_path.is_absolute():
            tts_path = ROOT / tts_path
        tts_text = re.sub(r"\s+", " ", tts_path.read_text(encoding="utf-8")).strip()
        master_path = audio_dir / "f5_master.wav"
        if args.master_single:
            if args.reuse and master_path.exists() and master_path.stat().st_size > 1000:
                samples, sample_rate = sf.read(master_path, dtype="float32", always_2d=False)
                if sample_rate != sr:
                    raise RuntimeError(f"{master_path} is {sample_rate} Hz, expected {sr} Hz")
                log(f"  reuse {master_path.name} ({len(samples)/sr:.2f}s)")
            else:
                samples, sample_rate = generate_sentence(f5, tts_text, master_path, args)
                if sample_rate != sr:
                    raise RuntimeError(f"{master_path} is {sample_rate} Hz, expected {sr} Hz")
            samples = compress_silences(samples, sr, min_gap=0.4, target_gap=0.3)
        else:
            ref_duration = probe_duration(Path(args.ref_audio))
            batch_chars = len(args.ref_text.encode("utf-8")) / max(0.1, ref_duration) * max(1.0, 30 - ref_duration) * args.speed
            max_chars = int(os.getenv("F5_MASTER_CHUNK_CHARS", "0")) or int(batch_chars * 0.8)
            max_chars = max(120, min(260, max_chars))
            samples = generate_master_chunks(
                f5,
                tts_text,
                audio_dir,
                args,
                max_chars=max_chars,
                gap_seconds=float(os.getenv("F5_MASTER_GAP", "0.32")),
            )
        master_audio = np.concatenate(
            [
                np.zeros(int(lead_in * sr), dtype="float32"),
                samples,
                np.zeros(int(tail_pad * sr), dtype="float32"),
            ]
        )
        raw_path = audio_dir / "voiceover_raw.wav"
        sf.write(raw_path, master_audio, sr, subtype="PCM_16")
        log(f"master narration: {len(master_audio)/sr:.2f}s in one continuous clip")
        polish_voice(raw_path, out_path)
        duration = probe_duration(out_path)
        log(f"voiceover: {out_path.relative_to(ROOT)} ({duration:.2f}s)")

        asr_words = transcribe_scene(whisper, out_path, script)
        words = align_scene_words(script, asr_words)
        log(f"  whisper words: {len(asr_words)} -> aligned {len(words)} display tokens")
        scene_starts = None
    else:
        scene_level = not args.sentence_level
        scene_audios: list[Any] = []
        scene_words: list[list[dict[str, Any]]] = []

        for scene in storyboard["scenes"]:
            if scene_level:
                path = audio_dir / f"f5_{scene['id']}_full.wav"
                if args.reuse and path.exists() and path.stat().st_size > 1000:
                    samples, sample_rate = sf.read(path, dtype="float32", always_2d=False)
                    if sample_rate != sr:
                        raise RuntimeError(f"{path} is {sample_rate} Hz, expected {sr} Hz")
                    log(f"  reuse {path.name} ({len(samples)/sr:.2f}s)")
                else:
                    tts_text = scene.get("tts") or scene["narration"]
                    scene_args = argparse.Namespace(**vars(args))
                    scene_args.speed = float(scene.get("ttsSpeed", args.speed))
                    samples, sample_rate = generate_sentence(f5, tts_text, path, scene_args)
                    if sample_rate != sr:
                        raise RuntimeError(f"{path} is {sample_rate} Hz, expected {sr} Hz")
                parts = [samples]
                log(f"scene '{scene['id']}': continuous clip")
            else:
                sentences = split_sentences(scene["narration"])
                parts = []
                log(f"scene '{scene['id']}': {len(sentences)} sentence(s)")
                for index, sentence in enumerate(sentences):
                    path = audio_dir / f"f5_{scene['id']}_{index:02d}.wav"
                    if args.reuse and path.exists() and path.stat().st_size > 1000:
                        samples, sample_rate = sf.read(path, dtype="float32", always_2d=False)
                        if sample_rate != sr:
                            raise RuntimeError(f"{path} is {sample_rate} Hz, expected {sr} Hz")
                        log(f"  reuse {path.name} ({len(samples)/sr:.2f}s)")
                    else:
                        samples, sample_rate = generate_sentence(f5, sentence, path, args)
                        if sample_rate != sr:
                            raise RuntimeError(f"{path} is {sample_rate} Hz, expected {sr} Hz")
                    parts.append(samples)

            scene_audio = concat_with_gap(parts, sentence_gap, sr)
            scene_audio = compress_silences(scene_audio, sr)
            scene_path = audio_dir / f"f5_{scene['id']}.wav"
            sf.write(scene_path, scene_audio, sr, subtype="PCM_16")
            scene_audios.append(scene_audio)

            asr_words = transcribe_scene(whisper, scene_path, scene["narration"])
            aligned = align_scene_words(scene["narration"], asr_words)
            log(f"  whisper words: {len(asr_words)} -> aligned {len(aligned)}")
            scene_words.append(aligned)

        parts: list[Any] = [np.zeros(int(lead_in * sr), dtype="float32")]
        scene_starts = []
        cursor = lead_in
        for scene_audio in scene_audios:
            scene_starts.append(round(cursor, 3))
            parts.append(scene_audio)
            cursor += len(scene_audio) / sr
            parts.append(np.zeros(int(scene_gap * sr), dtype="float32"))
            cursor += scene_gap
        parts.append(np.zeros(int(tail_pad * sr), dtype="float32"))
        cursor += tail_pad

        raw_path = audio_dir / "voiceover_raw.wav"
        sf.write(raw_path, np.concatenate(parts), sr, subtype="PCM_16")
        log(f"raw voiceover: {cursor:.2f}s -> {raw_path.relative_to(ROOT)}")
        polish_voice(raw_path, out_path)
        duration = probe_duration(out_path)
        log(f"voiceover: {out_path.relative_to(ROOT)} ({duration:.2f}s)")

        words: list[dict[str, Any]] = []
        for scene_start, aligned in zip(scene_starts, scene_words):
            for word in aligned:
                words.append(
                    {
                        "text": word["text"],
                        "start": round(scene_start + word["start"], 3),
                        "end": round(scene_start + word["end"], 3),
                    }
                )

    captions = {
        "engine": "f5-tts",
        "model": F5_MODEL_ID,
        "ref_audio": str(Path(args.ref_audio).relative_to(ROOT)),
        "ref_text": args.ref_text,
        "speed": args.speed,
        "nfe_step": args.nfe_step,
        "voice": "F5-TTS-INDO-FINETUNE-V2 (male casual reference)",
        "rate": f"{args.speed}x",
        "pitch": "reference",
        "duration": duration,
        "words": [{"text": w["text"], "start": w["start"], "end": w["end"]} for w in words],
    }
    (ROOT / "public" / "captions.json").write_text(
        json.dumps(captions, ensure_ascii=False, indent=2), encoding="utf-8"
    )

    scenes, sfx = build_timeline(script, storyboard, words, duration, scene_starts)
    total_duration = round(duration + float(meta.get("tailSeconds", 0.9)), 3)
    total_frames = int(round(total_duration * fps))

    timeline = {
        "engine": "f5-tts",
        "model": F5_MODEL_ID,
        "duration": duration,
        "totalDuration": total_duration,
        "fps": fps,
        "totalFrames": total_frames,
        "bgmVolume": float(meta.get("bgmVolume", 0.13)),
        "bgmFadeOutSeconds": float(meta.get("bgmFadeOutSeconds", 2.0)),
        "scenes": scenes,
        "sfx": sfx,
    }
    (ROOT / "public" / "timeline.json").write_text(
        json.dumps(timeline, ensure_ascii=False, indent=2), encoding="utf-8"
    )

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
                "cues": {
                    cid: {"startFrame": c["startFrame"], "endFrame": c["endFrame"]}
                    for cid, c in scene["cues"].items()
                },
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
    log(f"captions: {len(words)} words / {len(video_data['captions']['chunks'])} chunks")
    log("sfx: " + ", ".join(f"{item['file']}@{item['time']:.2f}s" for item in sfx))
    log(f"video: {total_frames} frames @ {fps}fps ({total_duration:.2f}s)")


if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        sys.exit(130)
