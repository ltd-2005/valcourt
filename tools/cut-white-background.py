"""Cut a building off a plain white background.
usage: python3 -I cutout.py <in.png> <out.png>
Background = near-white pixels connected to the border (flood fill), plus pure-white pockets anywhere
(sky seen through railings). Edge pixels get a soft alpha from how white they are, and white is
un-blended from their colour so no light fringe is left. Then trimmed to the building."""
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

src, dst = sys.argv[1], sys.argv[2]
im = Image.open(src).convert('RGB')
a = np.asarray(im).astype(np.float32)
mn, mx = a.min(2), a.max(2)
near = (mn >= 232) & (mx - mn <= 16)
mask = Image.fromarray((near * 255).astype(np.uint8))
W, H = mask.size
for x in list(range(0, W, 16)) + [W - 1]:
    for y in (0, H - 1):
        if mask.getpixel((x, y)) == 255: ImageDraw.floodfill(mask, (x, y), 128)
for y in list(range(0, H, 16)) + [H - 1]:
    for x in (0, W - 1):
        if mask.getpixel((x, y)) == 255: ImageDraw.floodfill(mask, (x, y), 128)
m = np.asarray(mask)
bg = (m == 128) | ((mn >= 246) & (mx - mn <= 8))
# soft edge: in a 2px ring around the boundary, alpha comes from whiteness
bgi = Image.fromarray((bg * 255).astype(np.uint8))
grow = np.asarray(bgi.filter(ImageFilter.MaxFilter(5))) > 0
shrink = np.asarray(bgi.filter(ImageFilter.MinFilter(5))) > 0
ring = grow & ~shrink
alpha = np.where(bg, 0.0, 1.0)
soft = np.clip((250 - mn) / 42.0, 0, 1)
alpha = np.where(ring, soft, alpha)
# un-blend white from the edge colours
al = np.maximum(alpha, 1e-3)[..., None]
rgb = np.clip((a - (1 - al) * 255) / al, 0, 255)
out = np.dstack([rgb, alpha * 255]).astype(np.uint8)
o = Image.fromarray(out, 'RGBA')
# lose isolated specks (the faint generator sparkle and dust) by trimming to the main body
bbox = Image.fromarray((alpha > 0.5).astype(np.uint8) * 255).filter(ImageFilter.MinFilter(9)).getbbox()
x0, y0, x1, y1 = bbox
pad = 12
o = o.crop((max(0, x0 - pad), max(0, y0 - pad), min(W, x1 + pad), min(H, y1 + 4)))
o.save(dst)
print(dst, o.size)
