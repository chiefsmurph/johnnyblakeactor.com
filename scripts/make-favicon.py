#!/usr/bin/env python3
"""Rebuild every favicon from the hero headshot. Run whenever the main photo changes.
Usage: python3 scripts/make-favicon.py [image] [cx cy side]   (crop center + square side, source px; face incl. hair)"""
import sys, base64, io
from PIL import Image, ImageOps
src = sys.argv[1] if len(sys.argv) > 1 else "public/images/johnny-blake-headshot-smile-2026.jpg"
cx, cy, side = (map(int, sys.argv[2:5]) if len(sys.argv) >= 5 else (490, 560, 784))
im = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
h = side // 2
sq = im.crop((cx - h, cy - h, cx + h, cy + h))
out = "public/favicon/"
for name, s in [("favicon-96x96.png", 96), ("apple-touch-icon.png", 180), ("web-app-manifest-192x192.png", 192), ("web-app-manifest-512x512.png", 512)]:
    sq.resize((s, s), Image.LANCZOS).save(out + name, "PNG")
sq.resize((48, 48), Image.LANCZOS).save(out + "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
buf = io.BytesIO(); sq.resize((256, 256), Image.LANCZOS).save(buf, "PNG")
b64 = base64.b64encode(buf.getvalue()).decode()
open(out + "favicon.svg", "w").write(f'<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256"><image width="256" height="256" href="data:image/png;base64,{b64}"/></svg>')
print("favicons rebuilt from", src, (cx, cy, side))
