#!/usr/bin/env python3
"""Assemble the Chatbot vs Agent mix from already generated voice clips."""
from __future__ import annotations

import json
import subprocess
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
import build_cva_audio as b


def main() -> None:
    story = json.loads(b.STORY.read_text())
    duration = float(story["meta"]["durationSeconds"])
    total = int(duration * b.SR)

    voice = np.zeros((total, 2), dtype=np.float32)
    captions = []
    lines = story["lines"]
    for i, line in enumerate(lines):
        shaped = b.VOICE_DIR / f"line_{i:02d}_shaped.wav"
        raw = b.VOICE_DIR / f"line_{i:02d}.wav"
        path = shaped if shaped.exists() else raw
        data, _ = b.read_wav(path)
        data = b.trim(data, b.SR)
        next_start = lines[i + 1]["start"] if i + 1 < len(lines) else duration
        slot = max(0.4, next_start - line["start"] - 0.08)
        data = b.fit_clip(data, slot)
        start = int(line["start"] * b.SR)
        end = min(total, start + len(data))
        voice[start:end, 0] += data[: end - start]
        voice[start:end, 1] += data[: end - start]
        dur = (end - start) / b.SR
        words = line["text"].split()
        chunk_words = []
        for w, word in enumerate(words):
            ws = line["start"] + dur * w / max(1, len(words))
            we = line["start"] + dur * (w + 1) / max(1, len(words))
            chunk_words.append({"text": word, "startFrame": round(ws * b.FPS), "endFrame": round(we * b.FPS)})
        captions.append({
            "startFrame": round(line["start"] * b.FPS),
            "endFrame": round((line["start"] + dur) * b.FPS),
            "words": chunk_words,
        })
        print(f"[cva] placed {i:02d} at {line['start']:.2f}s ({dur:.2f}s)", flush=True)

    sfx_cues = [
        (0.2, "whoosh_left", -14), (1.6, "whoosh_right", -14), (3.2, "impact_hit", -10),
        (4.4, "card_drop", -16), (5.2, "tick", -18), (6.6, "typing_fast", -18),
        (8.8, "send_pop", -14), (9.8, "flat_blip", -14), (11.2, "file_open", -16),
        (12.4, "terminal_keys", -18), (14.2, "success_chime", -14), (17.4, "power_up", -12),
        (19.0, "plug_in", -14), (19.8, "plug_in", -14), (20.6, "plug_in", -14),
        (23.2, "loop_tick", -16), (25.2, "ui_blip", -16), (26.2, "error_buzz", -14),
        (27.4, "success_chime", -14), (31.2, "card_flip", -16), (33.2, "card_flip", -16),
        (35.2, "score_tick", -14), (36.2, "score_tick", -14), (37.2, "riser", -18),
        (38.6, "impact_hit", -10), (40.4, "success_chime", -14), (41.4, "final_hit", -10),
    ]
    sfx_track = np.zeros((total, 2), dtype=np.float32)
    cache: dict[str, np.ndarray] = {}
    for at, name, gain_db in sfx_cues:
        if name not in cache:
            cache[name] = b.make_sfx(name)
            b.write_wav(b.SFX_DIR / f"{name}.wav", cache[name])
        clip = cache[name]
        amp = 10 ** (gain_db / 20.0)
        start = int(at * b.SR)
        end = min(total, start + len(clip))
        pan = -0.65 if name == "whoosh_left" else 0.65 if name == "whoosh_right" else 0.0
        left = amp * (1 - max(0, pan))
        right = amp * (1 + min(0, pan))
        sfx_track[start:end, 0] += clip[: end - start] * left
        sfx_track[start:end, 1] += clip[: end - start] * right

    bgm = b.make_bgm(duration)
    bgm_volume = float(story["meta"].get("bgmVolume", 0.2))
    bgm_track = np.stack([bgm, bgm], axis=1) * bgm_volume

    env = np.abs(voice).mean(axis=1)
    win = max(1, int(0.12 * b.SR))
    csum = np.cumsum(np.concatenate([np.zeros(1, dtype=np.float32), env]))
    smooth = (csum[win:] - csum[:-win]) / win
    env = np.concatenate([
        np.full(win // 2, smooth[0], dtype=np.float32),
        smooth,
        np.full(len(env) - len(smooth) - win // 2, smooth[-1], dtype=np.float32),
    ])[: len(env)]
    duck = 1.0 - 0.5 * np.clip(env / 0.02, 0, 1)
    bgm_track *= duck[:, None]

    room = b.make_sfx("room_tone")
    room_track = np.stack([room[:total], room[:total]], axis=1)
    mix = voice + sfx_track + bgm_track + room_track
    peak = float(np.max(np.abs(mix)))
    if peak > 0.98:
        mix *= 0.98 / peak
    b.write_wav(b.OUT_AUDIO, mix)

    norm = b.OUT_AUDIO.with_name("cva-mix-norm.wav")
    subprocess.run(
        ["ffmpeg", "-y", "-v", "error", "-i", str(b.OUT_AUDIO), "-af", "loudnorm=I=-14:TP=-1.0:LRA=11", "-ar", str(b.SR), "-ac", "2", str(norm)],
        check=True,
    )
    norm.replace(b.OUT_AUDIO)

    data = {
        "fps": b.FPS,
        "width": int(story["meta"]["width"]),
        "height": int(story["meta"]["height"]),
        "durationInFrames": int(duration * b.FPS),
        "audio": story["meta"]["audio"],
        "hasLogo": True,
        "captions": {"chunks": captions},
        "scenes": [
            {
                "id": scene["id"],
                "component": scene["component"],
                "startFrame": round(scene["start"] * b.FPS),
                "endFrame": round(scene["end"] * b.FPS),
                "cues": {},
                "props": scene["props"],
            }
            for scene in story["scenes"]
        ],
    }
    b.OUT_DATA.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n")
    print(f"[cva] wrote {b.OUT_AUDIO.relative_to(b.ROOT)} and {b.OUT_DATA.relative_to(b.ROOT)}", flush=True)


if __name__ == "__main__":
    main()
