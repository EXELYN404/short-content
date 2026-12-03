#!/usr/bin/env python3
"""Rasterize the EXELYN origami icon to a 512x512 transparent PNG."""
from __future__ import annotations

import io
from pathlib import Path

import cairosvg
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "public" / "logo-exelyn.svg"
OUT = ROOT / "public" / "logo-exelyn.png"


def main() -> None:
    png = cairosvg.svg2png(url=str(SRC), output_width=1024, output_height=1024)
    image = Image.open(io.BytesIO(png)).convert("RGBA")
    icon = image.crop(image.getbbox())
    pad = int(max(icon.size) * 0.07)
    canvas = Image.new("RGBA", (icon.width + 2 * pad, icon.height + 2 * pad), (0, 0, 0, 0))
    canvas.alpha_composite(icon, (pad, pad))
    canvas.thumbnail((512, 512), Image.LANCZOS)
    out = Image.new("RGBA", (512, 512), (0, 0, 0, 0))
    out.alpha_composite(canvas, ((512 - canvas.width) // 2, (512 - canvas.height) // 2))
    out.save(OUT)
    print(f"wrote {OUT.relative_to(ROOT)} ({out.width}x{out.height})")


if __name__ == "__main__":
    main()
