#!/usr/bin/env python3
"""Check a rendered episode for truncation gaps inside cues, loudness and duration."""
import array, json, math, subprocess, sys, wave
from pathlib import Path

FF = "/tmp/ffbin/ffmpeg"


def sh(*a):
    return subprocess.run(a, capture_output=True, text=True)


def envelope(path):
    w = wave.open(path)
    sr = w.getframerate()
    a = array.array("h")
    a.frombytes(w.readframes(w.getnframes()))
    win = int(sr * 0.02)
    return [(i / sr, 20 * math.log10(math.sqrt(sum(v * v for v in a[i:i + win]) / win) / 32768 + 1e-9))
            for i in range(0, len(a) - win, win)]


def main(slug):
    mp4 = Path(f"output/{slug}.mp4")
    sha = subprocess.run(["git", "log", "--diff-filter=A", "--format=%H", "--", str(mp4)],
                         capture_output=True, text=True).stdout.split()
    tl = json.loads(subprocess.run(["git", "show", f"{sha[-1]}:public/timeline.json"],
                                   capture_output=True, text=True).stdout)
    sh(FF, "-v", "error", "-y", "-i", str(mp4), "-ac", "1", "-ar", "16000", "/tmp/v.wav")
    env = envelope("/tmp/v.wav")
    bad = []
    for sc in tl["scenes"]:
        for cue in sc["cues"].values():
            lo, hi = cue["start"] + 0.06, cue["end"] - 0.06
            run, start = 0.0, None
            for t, db in env:
                if lo <= t <= hi and db < -38:
                    if start is None:
                        start = t
                    run = t - start
                else:
                    if run >= 0.18:
                        bad.append((sc["id"], round(start, 2), round(run, 2)))
                    run, start = 0.0, None
            if run >= 0.18:
                bad.append((sc["id"], round(start, 2), round(run, 2)))
    out = sh(FF, "-hide_banner", "-i", str(mp4), "-af", "ebur128=peak=true", "-f", "null", "-").stderr
    i = [l.split(":")[1].strip() for l in out.splitlines() if l.strip().startswith("I:")][-1]
    pk = [l.split(":")[1].strip() for l in out.splitlines() if l.strip().startswith("Peak:")][-1]
    dur = sh("/tmp/ffbin/ffprobe", "-v", "error", "-show_entries", "format=duration", "-of",
             "default=nw=1:nk=1", str(mp4)).stdout.strip()
    print(f"{slug}: {dur}s {Path(mp4).stat().st_size/1e6:.1f}MB LUFS={i} peak={pk} gaps={bad or 'none'}")


if __name__ == "__main__":
    main(sys.argv[1])
