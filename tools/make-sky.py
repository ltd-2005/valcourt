"""Builds the drifting hero sky from Đạt's panoramic sky image.

usage: python3 tools/make-sky.py <clouds.png>

The panorama loops sideways in the home hero, so its right edge must run straight into its left edge.
The generator came close but left a faint step in brightness (a thin vertical line in the blue and
a small jump where a low cloud crosses the edge). This spreads the remaining difference across a
band on each side of the join, only in its smooth, low-frequency part, so the colours meet exactly
without blending two different clouds together (no ghosting).

Writes public/images/hero-sky-loop-<width>.avif / .webp at full size and half size.
"""
import os, sys
import numpy as np
from PIL import Image, ImageFilter

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
OUT = os.path.join(ROOT, 'public', 'images')
BAND = 260  # px on each side of the join that share the correction


def gauss1d(x, sigma):
    r = int(sigma * 3)
    k = np.exp(-0.5 * (np.arange(-r, r + 1) / sigma) ** 2); k /= k.sum()
    pad = np.pad(x, ((r, r), (0, 0)), mode='edge')
    return np.stack([np.convolve(pad[:, c], k, mode='valid') for c in range(x.shape[1])], 1)


def seamless(a):
    h, w, _ = a.shape
    # the step across the join, measured on a few columns each side so single noisy pixels don't count
    left = a[:, :4].mean(1); right = a[:, -4:].mean(1)
    d = gauss1d(left - right, 2.5)  # what the right edge is missing to meet the left edge, per row
    t = np.linspace(1, 0, BAND)[None, :, None] ** 1.6  # 1 at the join, fading out
    t = (np.cos((1 - t) * np.pi) + 1) / 2
    out = a.copy()
    out[:, w - BAND:] += (d[:, None, :] * 0.5) * t[:, ::-1]
    out[:, :BAND] -= (d[:, None, :] * 0.5) * t
    return np.clip(out, 0, 255)


def main(src):
    im = Image.open(src).convert('RGB')
    a = seamless(np.asarray(im).astype(np.float64))
    full = Image.fromarray(a.round().astype(np.uint8))
    w, h = full.size
    print('join step before %.2f, after %.2f (neighbouring columns differ by %.2f)' % (
        np.abs(np.asarray(im, float)[:, 0] - np.asarray(im, float)[:, -1]).mean(),
        np.abs(a[:, 0] - a[:, -1]).mean(), np.abs(a[:, 200] - a[:, 201]).mean()))
    for scale in (1, 2):
        img = full if scale == 1 else full.resize((w // 2, h // 2), Image.LANCZOS)
        base = os.path.join(OUT, 'hero-sky-loop-%d' % img.width)
        img.save(base + '.avif', quality=62, speed=4)
        img.save(base + '.webp', quality=84, method=6)
        print(img.size, *(f'{os.path.getsize(base + e) // 1024} KB {e}' for e in ('.avif', '.webp')))
    # bottom row colour, for the plain sky under the strip
    print('bottom colour #%02x%02x%02x' % tuple(np.asarray(full)[-6:].reshape(-1, 3).mean(0).round().astype(int)))


if __name__ == '__main__':
    main(sys.argv[1])
