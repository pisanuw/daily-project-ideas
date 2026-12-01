#!/usr/bin/env python3
"""Make the small app images in web/media/thumbs/ (run by hand, not by build.js).

Usage: python3 scripts/studio_thumbs.py [--all] [slug ...]

For every web/media/<slug>.jpg (the images scripts/studio_media.js makes),
writes web/media/thumbs/<slug>.jpg: 400 x 250 px, JPEG quality 70. The topic
map's tiles show these, and the app cards offer them to the browser
(srcset) where the card is small enough not to need the full image.

The thumbnail is the part of the image those places show: a 16:10 box filled
from the top (object-fit: cover; object-position: top center in
web/styles.css), so the rest of a tall screenshot is not sent at all.

A thumbnail newer than its image is kept unless --all is given or its slug
is named. The build stays free of image code: it only reads web/media/, and
warns when an image has no thumbnail (the full image is used instead). Run
this after scripts/studio_media.js adds or remakes an image. Needs Pillow.
"""
import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
MEDIA = ROOT / 'web' / 'media'
THUMBS = MEDIA / 'thumbs'
WIDTH, HEIGHT, QUALITY = 400, 250, 70  # 16:10, the shape of a card and a tile


def thumb(src: Path, dest: Path) -> None:
    with Image.open(src) as im:
        im = im.convert('RGB')
        w, h = im.size
        # The 16:10 box that object-fit: cover; object-position: top center
        # shows: full width from the top for a tall image, the middle for a
        # wide one.
        if w / h > WIDTH / HEIGHT:
            cw = round(h * WIDTH / HEIGHT)
            box = ((w - cw) // 2, 0, (w - cw) // 2 + cw, h)
        else:
            box = (0, 0, w, round(w * HEIGHT / WIDTH))
        small = im.crop(box).resize((WIDTH, HEIGHT), Image.LANCZOS)
        small.save(dest, 'JPEG', quality=QUALITY, optimize=True, progressive=True)


def main(argv):
    everything = '--all' in argv
    only = {a for a in argv if not a.startswith('--')}
    THUMBS.mkdir(parents=True, exist_ok=True)
    made = before = after = 0
    for src in sorted(MEDIA.glob('*.jpg')):
        slug = src.stem
        if only and slug not in only:
            continue
        dest = THUMBS / src.name
        if not (everything or slug in only) and dest.exists() and dest.stat().st_mtime >= src.stat().st_mtime:
            continue
        thumb(src, dest)
        made += 1
        before += src.stat().st_size
        after += dest.stat().st_size
    print(f'{made} thumbnails in {THUMBS.relative_to(ROOT)}: {before} bytes of images, {after} bytes of thumbnails')


if __name__ == '__main__':
    main(sys.argv[1:])
