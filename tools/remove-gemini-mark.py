"""Remove the Gemini sparkle by reverse alpha blending.
The alpha map comes from photo 1, where the sparkle sits over a transparent area."""
import sys, glob, os, numpy as np, cv2
from PIL import Image

SRC, OUT = sys.argv[1], sys.argv[2]
os.makedirs(OUT, exist_ok=True)
ref = np.array(Image.open(glob.glob(f'{SRC}/1-*.png')[0])).astype(np.float32)
H, W = ref.shape[:2]
# alpha patch with a 6px pad, measured from the bottom right corner
y0, y1, x0, x1 = 1162 - 6, 1198 + 7, 1740 - 6, 1775 + 7
A = ref[y0:y1, x0:x1, 3] / 255.0
offR, offB = W - x1, H - y1  # distance from the patch to the right / bottom edge

def score(gray, a, y, x):
    ph, pw = a.shape
    patch = gray[y:y + ph, x:x + pw]
    if patch.shape != a.shape: return -1e9
    bg = cv2.medianBlur(gray[y - 12:y + ph + 12, x - 12:x + pw + 12].astype(np.uint8), 21)[12:-12, 12:-12]
    d = patch - bg
    m = a > 0.03
    return float((d * a)[m].sum() / (np.sqrt((a[m] ** 2).sum()) + 1e-6))

log = []
for f in sorted(glob.glob(f'{SRC}/*.png'), key=lambda p: int(os.path.basename(p).split('-')[0])):
    name = os.path.basename(f)
    im = np.array(Image.open(f).convert('RGBA')).astype(np.float32)
    h, w = im.shape[:2]
    gray = im[..., :3].mean(2)
    best = None
    for s in [1.0]:
        a = cv2.resize(A, None, fx=s, fy=s, interpolation=cv2.INTER_LINEAR) if s != 1 else A
        ph, pw = a.shape
        by, bx = h - offB * s - ph, w - offR * s - pw
        for dy in [0]:
            for dx in [0]:
                y, x = int(round(by + dy)), int(round(bx + dx))
                sc = score(gray, a, y, x)
                if best is None or sc > best[0]: best = (sc, s, y, x, a)
    sc, s, y, x, a = best
    ph, pw = a.shape
    reg = im[y:y + ph, x:x + pw]
    if name.startswith('1-'):
        # transparent area: just drop the sparkle's alpha
        reg[..., 3] = np.where(a > 0.01, np.clip((reg[..., 3] - a * 255) / np.maximum(1 - a, 0.05), 0, 255) * (reg[..., 3] > a * 255 + 8), reg[..., 3])
    else:
        aa = np.clip(a, 0, 0.95)[..., None]
        reg[..., :3] = np.clip((reg[..., :3] - aa * 255) / (1 - aa), 0, 255)
    im[y:y + ph, x:x + pw] = reg
    out = im.astype(np.uint8)
    if not name.startswith('1-'):
        # soften any leftover edge of the sparkle with a small inpaint on the outline only
        m = (a > 0.02).astype(np.uint8)
        edge = cv2.morphologyEx(m, cv2.MORPH_GRADIENT, np.ones((3, 3), np.uint8))
        full = np.zeros((h, w), np.uint8); full[y:y + ph, x:x + pw] = edge * 255
        rgb = cv2.inpaint(np.ascontiguousarray(out[..., :3]), full, 2, cv2.INPAINT_TELEA)
        out = np.dstack([rgb, np.full((h, w), 255, np.uint8)])
        Image.fromarray(out[..., :3]).save(f'{OUT}/{name}')
    else:
        Image.fromarray(out).save(f'{OUT}/{name}')
    log.append(f'{name.split("-")[0]:>3} score {sc:7.1f} scale {s} at {x},{y} ({w}x{h})')
print('\n'.join(log))
