#!/usr/bin/env python3
"""Mix narration, ambient bed and SFX into a single social-ready track."""
from __future__ import annotations

import json
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TIMELINE = ROOT / "public" / "timeline.json"
VOICE = ROOT / "public" / "voiceover.mp3"
BGM = ROOT / "public" / "audio" / "bgm.wav"
SFX_DIR = ROOT / "public" / "sfx"
OUT = ROOT / "public" / "audio" / "mix.wav"


def log(message: str) -> None:
    print(f"[mix] {message}", flush=True)


def main() -> None:
    timeline = json.loads(TIMELINE.read_text(encoding="utf-8"))

    def probe(path: Path) -> float:
        out = subprocess.run(
            ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", str(path)],
            check=True,
            capture_output=True,
            text=True,
        )
        return float(out.stdout.strip())

    voice_duration = probe(VOICE)
    # never cut the narration: the bed may be shorter, the voice may be longer
    total = max(float(timeline["totalDuration"]), voice_duration + 0.4)
    bgm_volume = float(timeline.get("bgmVolume", 0.22))
    fade = float(timeline.get("bgmFadeOutSeconds", 2.0))
    sfx = timeline.get("sfx", [])

    inputs = ["-i", str(VOICE), "-i", str(BGM)]
    filters = [
        "[0:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=1.0,asplit=2[voice][sc]",
        f"[1:a]aformat=sample_rates=48000:channel_layouts=stereo,volume={bgm_volume:.3f},"
        f"afade=t=out:st={max(0.0, total - fade):.3f}:d={fade:.3f}[bgmraw]",
        "[bgmraw][sc]sidechaincompress=threshold=0.05:ratio=6:attack=12:release=320[bgm]",
    ]
    mix_labels = ["[voice]", "[bgm]"]

    for index, cue in enumerate(sfx):
        path = SFX_DIR / cue["file"]
        if not path.exists():
            log(f"WARNING missing SFX {path.name}; skipping")
            continue
        inputs += ["-i", str(path)]
        delay_ms = int(round(float(cue["time"]) * 1000))
        filters.append(
            f"[{len(mix_labels)}:a]aformat=sample_rates=48000:channel_layouts=stereo,"
            f"volume={float(cue['gain']):.3f},adelay={delay_ms}|{delay_ms}[s{index}]"
        )
        mix_labels.append(f"[s{index}]")

    filters.append(
        "".join(mix_labels)
        + f"amix=inputs={len(mix_labels)}:normalize=0:duration=longest,"
        + f"loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000,"
        + f"asetpts=N/SR/TB,apad=pad_dur=0.5,atrim=0:{total:.3f}[out]"
    )

    OUT.parent.mkdir(parents=True, exist_ok=True)
    command = [
        "ffmpeg",
        "-y",
        "-hide_banner",
        "-loglevel",
        "error",
        *inputs,
        "-filter_complex",
        ";".join(filters),
        "-map",
        "[out]",
        "-t",
        f"{total:.3f}",
        "-ar",
        "48000",
        "-ac",
        "2",
        "-c:a",
        "pcm_s16le",
        str(OUT),
    ]
    log(f"mixing {len(sfx)} SFX + BGM @ {bgm_volume:.0%} (ducked) into {OUT.relative_to(ROOT)}")
    subprocess.run(command, check=True)

    probe = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", str(OUT)],
        check=True,
        capture_output=True,
        text=True,
    )
    log(f"final mix: {float(probe.stdout.strip()):.2f}s")


if __name__ == "__main__":
    main()
