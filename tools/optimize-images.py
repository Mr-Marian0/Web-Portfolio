"""
Make web-sized copies of the portfolio images.

    python tools/optimize-images.py

For every PNG/JPG in image/art/ and image/projects/ this writes two WebP
files into image/web/, keeping the same folders:

    image/art/posters/maki.png
      -> image/web/art/posters/maki.png.webp     large, for the full-screen viewer
      -> image/web/art/posters/maki.png.sm.webp  small, for tiles, reel and cards

The originals are never changed. Run it again after adding or editing art:
files that are already up to date are skipped. If you forget, the site still
works: it falls back to the original file (just slower to load).
Needs Pillow:  pip install pillow
"""
from pathlib import Path
import sys

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC_DIRS = [ROOT / "image" / "art", ROOT / "image" / "projects"]
OUT = ROOT / "image" / "web"
SKIP = {"logos"}  # project logos are already tiny and load as-is
EXT = {".png", ".jpg", ".jpeg"}

# (suffix, longest side for "full" / width for "sm", quality)
FULL = (".webp", 2560, 90)
SMALL = (".sm.webp", 800, 84)

Image.MAX_IMAGE_PIXELS = None  # print-size art is big on purpose


def resized(im, full, limit):
    w, h = im.size
    scale = limit / max(w, h) if full else limit / w
    if scale >= 1:
        return im
    return im.resize((round(w * scale), round(h * scale)), Image.LANCZOS, reducing_gap=3.0)


def prepare(im):
    if im.mode in ("RGBA", "LA") or (im.mode == "P" and "transparency" in im.info):
        im = im.convert("RGBA")
        # drop an alpha channel that is fully opaque: smaller file, same picture
        if im.getchannel("A").getextrema() == (255, 255):
            im = im.convert("RGB")
        return im
    return im.convert("RGB")


def main():
    made = skipped = 0
    before = after = 0
    for base in SRC_DIRS:
        for src in sorted(base.rglob("*")):
            if src.suffix.lower() not in EXT or SKIP & set(src.relative_to(base).parts):
                continue
            rel = src.relative_to(ROOT / "image")
            targets = [(OUT / rel.parent / (src.name + suffix), suffix == FULL[0], limit, q)
                       for suffix, limit, q in (FULL, SMALL)]
            if all(t.exists() and t.stat().st_mtime >= src.stat().st_mtime for t, *_ in targets):
                skipped += 1
                continue

            with Image.open(src) as raw:
                im = prepare(raw)
            for target, full, limit, quality in targets:
                target.parent.mkdir(parents=True, exist_ok=True)
                resized(im, full, limit).save(target, "WEBP", quality=quality, method=6)
            made += 1
            before += src.stat().st_size
            after += targets[0][0].stat().st_size
            print(f"{rel}: {src.stat().st_size / 1e6:.1f} MB -> "
                  f"{targets[0][0].stat().st_size / 1e3:.0f} KB large, "
                  f"{targets[1][0].stat().st_size / 1e3:.0f} KB small")

    print(f"\n{made} optimized, {skipped} already up to date")
    if made:
        print(f"large copies: {before / 1e6:.1f} MB -> {after / 1e6:.1f} MB")


if __name__ == "__main__":
    sys.exit(main())
