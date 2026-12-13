"""Builds the web photos from the cleaned originals.

usage: python3 tools/make-photos.py <folder with cleaned originals> [photo numbers...] [--force]

Each original <n>-<slug>.png becomes public/images/<n>-<slug>-<width>.avif and .webp
at several widths (never wider than the original). Quality is chosen per photo:
the lowest quality whose SSIM against a Lanczos resize of the original is >= 0.965
(AVIF q58..90 step 4, WebP q78..95 step 3; the hero cut-outs 1, 51, 52 and the sky 2 start at q70 / q86), measured at the largest width.
Writes scripts/photos.json with the widths, size, average colour and a tiny
blurred preview for each photo, which scripts/generate.mjs reads.

Remove the Gemini sparkle first with tools/unmark.py.
"""
import io, os, sys, json, glob, base64
from multiprocessing import Pool
import numpy as np
from PIL import Image, ImageFilter

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
OUT = os.path.join(ROOT, 'public', 'images')
MANIFEST = os.path.join(ROOT, 'scripts', 'photos.json')
# Floors keep detail in textured stone and foliage; the hero photos start higher still.
QUALITY = {'avif': list(range(58, 91, 4)), 'webp': list(range(78, 96, 3))}
HERO_QUALITY = {'avif': list(range(70, 91, 4)), 'webp': list(range(86, 96, 3))}
TARGET = 0.965


def widths_for(w, h):
    steps = [480, 800, 1200] if h > w else [640, 1024, 1440]
    return [s for s in steps if s < w - 120] + [w]


def box(a, k=8):
    c = a.cumsum(0).cumsum(1)
    c = np.pad(c, ((1, 0), (1, 0)))
    s = c[k:, k:] - c[:-k, k:] - c[k:, :-k] + c[:-k, :-k]
    return s / (k * k)


def lum(im):
    a = np.asarray(im.convert('RGB'), dtype=np.float64)
    return a[..., 0] * 0.299 + a[..., 1] * 0.587 + a[..., 2] * 0.114


def ssim(a, b):
    mx, my = box(a), box(b)
    vx, vy, cv = box(a * a) - mx ** 2, box(b * b) - my ** 2, box(a * b) - mx * my
    return float((((2 * mx * my + 6.5025) * (2 * cv + 58.5225)) / ((mx ** 2 + my ** 2 + 6.5025) * (vx + vy + 58.5225))).mean())


def encode(im, ext, q):
    buf = io.BytesIO()
    if ext == 'avif': im.save(buf, 'AVIF', quality=q, speed=4)
    else: im.save(buf, 'WEBP', quality=q, method=6, alpha_quality=100)
    return buf.getvalue()


def flat(im):
    """Composite alpha over mid grey, for scoring."""
    if im.mode != 'RGBA': return im.convert('RGB')
    bg = Image.new('RGBA', im.size, (128, 128, 128, 255)); bg.alpha_composite(im); return bg.convert('RGB')


def pick_quality(ref, ext, hero=False):
    L = lum(flat(ref))
    for q in (HERO_QUALITY if hero else QUALITY)[ext]:
        data = encode(ref, ext, q)
        s = ssim(L, lum(flat(Image.open(io.BytesIO(data)).convert(ref.mode))))
        if s >= TARGET: return q, s
    return QUALITY[ext][-1], s


def build(path):
    name = os.path.basename(path)[:-4]
    n = int(name.split('-')[0])
    im = Image.open(path)
    im = im.convert('RGBA') if im.mode == 'RGBA' and im.getchannel('A').getextrema()[0] < 255 else im.convert('RGB')
    W, H = im.size
    ws = widths_for(W, H)
    out = {'n': n, 'name': name, 'w': W, 'h': H, 'widths': ws, 'alpha': im.mode == 'RGBA', 'q': {}, 'ssim': {}, 'kb': {}}
    for ext in ('avif', 'webp'):
        q, s = pick_quality(im, ext, hero=n in (1, 2, 51, 52))
        out['q'][ext], out['ssim'][ext] = q, round(s, 4)
        for w in ws:
            r = im if w == W else im.resize((w, round(H * w / W)), Image.LANCZOS)
            data = encode(r, ext, q)
            with open(os.path.join(OUT, f'{name}-{w}.{ext}'), 'wb') as f: f.write(data)
            out['kb'][f'{ext}-{w}'] = len(data) // 1024
    rgb = flat(im)
    out['color'] = '#%02x%02x%02x' % tuple(int(x) for x in np.asarray(rgb.resize((1, 1), Image.BOX)).reshape(3))
    tiny = im.resize((24, max(1, round(24 * H / W))), Image.LANCZOS).filter(ImageFilter.GaussianBlur(0.6))
    buf = io.BytesIO(); tiny.save(buf, 'WEBP', quality=45)
    out['lqip'] = 'data:image/webp;base64,' + base64.b64encode(buf.getvalue()).decode()
    print(f"{n:>3} {name[:40]:40} {W}x{H} avif q{out['q']['avif']} webp q{out['q']['webp']}  largest {out['kb'][f'avif-{W}']} / {out['kb'][f'webp-{W}']} KB", flush=True)
    return out


if __name__ == '__main__':
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    src, only = args[0], set(int(a) for a in args[1:])
    os.makedirs(OUT, exist_ok=True)
    manifest = json.load(open(MANIFEST)) if os.path.exists(MANIFEST) else {}
    files = sorted(glob.glob(os.path.join(src, '*.png')), key=lambda p: int(os.path.basename(p).split('-')[0]))
    todo = [f for f in files if (not only or int(os.path.basename(f).split('-')[0]) in only)
            and ('--force' in sys.argv or os.path.basename(f).split('-')[0] not in manifest)]
    with Pool(int(os.environ.get('JOBS', '3'))) as pool:
        for r in pool.imap_unordered(build, todo): manifest[str(r['n'])] = r
    manifest = dict(sorted(manifest.items(), key=lambda kv: int(kv[0])))
    json.dump(manifest, open(MANIFEST, 'w'), indent=1)
    print('photos in manifest:', len(manifest))
