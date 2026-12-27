"""Build the round favicons from the primary portrait."""

from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter


ROOT = Path(__file__).resolve().parents[1]
PORTRAIT = Image.open(ROOT / "public/assets/images/portrait.webp").convert("RGB")
PNG = ROOT / "public/assets/images/favicon-portrait.png"
ICO = ROOT / "public/favicon.ico"


def icon(size):
    edge = max(0.5, size * 0.02)  # Keeps the circle inside the image, so that it does not look cut.
    mask = Image.new("L", (size * 8, size * 8), 0)
    ImageDraw.Draw(mask).ellipse([edge * 8] * 2 + [(size - edge) * 8 - 1] * 2, fill=255)
    face = PORTRAIT.resize((size, size), Image.Resampling.LANCZOS)
    if size <= 48:
        face = face.filter(ImageFilter.UnsharpMask(0.6, 70, 0))
    face.putalpha(mask.resize((size, size), Image.Resampling.LANCZOS))
    return face


icon(192).quantize(256).save(PNG, optimize=True)  # Google wants a multiple of 48.
large, *small = [icon(size) for size in (48, 32, 16)]
large.save(ICO, sizes=[(48, 48), (32, 32), (16, 16)], append_images=small)
