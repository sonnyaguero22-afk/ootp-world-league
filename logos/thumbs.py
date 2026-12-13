# Small copies of logos/png for the site: thumb/sm (64px, for icons up to 32px) and thumb/md (256px, for crests and cards).
# The full 500px PNGs still go into the save and the big logo boxes. Run after logos/make.js: python3 logos/thumbs.py
import os, sys
from PIL import Image
here = os.path.dirname(os.path.abspath(__file__))
for name, px in (('sm', 64), ('md', 256)):
    out = os.path.join(here, 'thumb', name); os.makedirs(out, exist_ok=True)
    for f in sorted(os.listdir(os.path.join(here, 'png'))):
        if not f.endswith('.png'): continue
        im = Image.open(os.path.join(here, 'png', f)).convert('RGBA')
        im.thumbnail((px, px), Image.LANCZOS)
        im = im.quantize(256, method=Image.Quantize.FASTOCTREE)  # palette PNG with alpha: a third of the size
        im.save(os.path.join(out, f), optimize=True)
print('thumbs written')
