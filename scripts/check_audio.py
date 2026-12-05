#!/usr/bin/env python3
"""Check the final master voiceover for clipped tails and choppy pauses."""
from __future__ import annotations

import argparse
import json
import re
from pathlib import Path


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--captions", default="public/captions.json")
    parser.add_argument("--max-inner-gap", type=float, default=1.1)
    parser.add_argument("--min-tail", type=float, default=0.7)
    args = parser.parse_args()

    data = json.loads(Path(args.captions).read_text(encoding="utf-8"))
    words = data["words"]
    duration = float(data["duration"])
    issues = []

    for index, (left, right) in enumerate(zip(words, words[1:])):
        gap = float(right["start"]) - float(left["end"])
        sentence_end = bool(re.search(r"[.!?]$", left["text"].strip()))
        if gap > args.max_inner_gap and not sentence_end:
            issues.append(f"inner gap {gap:.2f}s after '{left['text']}'")
        if float(right["start"]) < float(left["end"]) - 0.02:
            issues.append(f"overlapping words at '{right['text']}'")

    tail = duration - float(words[-1]["end"])
    if tail < args.min_tail:
        issues.append(f"tail too short: {tail:.2f}s")

    print(f"words={len(words)} duration={duration:.2f}s tail={tail:.2f}s")
    if issues:
        for issue in issues:
            print(f"ERROR: {issue}")
        raise SystemExit(1)
    print("OK: no clipped tail or inner-sentence pause above threshold")


if __name__ == "__main__":
    main()
