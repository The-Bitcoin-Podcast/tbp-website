#!/usr/bin/env python3
"""Word boxes in an image, without macOS: the Windows OCR engine (Windows.Media.Ocr).

Same output as three/ocr_words.swift, which broll.py uses on a Mac:
    python ocr_words.py <image.png>  ->  JSON lines: {"w", "x", "y", "width", "height", "conf"}
Coordinates are pixels from the image's top-left. Windows OCR gives no per-word
confidence, so "conf" is 1.0.

Needs the `winrt-Windows.Media.Ocr` family of packages (pip, no system install) and an
installed Windows OCR language (English ships with Windows). Tall page captures are read
in overlapping strips, because the engine refuses images over 10,000 px on a side.
"""
from __future__ import annotations

import asyncio
import io
import json
import sys
from pathlib import Path

STRIP = 4000    # strip height, px
OVERLAP = 300   # strips overlap so no line is cut in half; words in the overlap are kept once


async def _ocr_png(png: bytes):
    from winrt.windows.graphics.imaging import BitmapDecoder
    from winrt.windows.media.ocr import OcrEngine
    from winrt.windows.storage.streams import DataWriter, InMemoryRandomAccessStream

    stream = InMemoryRandomAccessStream()
    writer = DataWriter(stream)
    writer.write_bytes(png)
    await writer.store_async()
    await writer.flush_async()
    writer.detach_stream()
    stream.seek(0)
    bitmap = await (await BitmapDecoder.create_async(stream)).get_software_bitmap_async()
    engine = OcrEngine.try_create_from_user_profile_languages()
    if engine is None:
        raise SystemExit("no Windows OCR language installed (Settings > Time & language > Language)")
    return await engine.recognize_async(bitmap)


def words(image: Path) -> list[dict]:
    from PIL import Image

    img = Image.open(image).convert("RGB")
    W, H = img.size
    if W > 10000:  # page captures are a browser window wide; scale anything wider down to fit
        k = 10000 / W
        img = img.resize((10000, int(H * k)))
    else:
        k = 1.0
    out, top = [], 0
    while True:
        bottom = min(top + STRIP, img.height)
        buf = io.BytesIO()
        img.crop((0, top, img.width, bottom)).save(buf, "PNG")
        result = asyncio.run(_ocr_png(buf.getvalue()))
        keep_from = top + (OVERLAP // 2 if top else 0)            # overlap split down the middle
        keep_to = bottom - (OVERLAP // 2 if bottom < img.height else 0)
        for line in result.lines:
            for w in line.words:
                r = w.bounding_rect
                y = top + r.y
                if keep_from <= y + r.height / 2 < keep_to:
                    out.append({"w": w.text, "x": r.x / k, "y": y / k, "width": r.width / k,
                                "height": r.height / k, "conf": 1.0})
        if bottom >= img.height:
            return out
        top = bottom - OVERLAP


if __name__ == "__main__":
    for w in words(Path(sys.argv[1])):
        print(json.dumps(w, ensure_ascii=False))
