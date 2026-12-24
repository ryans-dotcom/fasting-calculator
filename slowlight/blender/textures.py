"""Hull panel texture (drawn here) and rock texture (ambientCG Rock058, CC0).   python textures.py <Rock058 folder> <assets folder>"""
import sys, random, os
import numpy as np
from PIL import Image
src, out = sys.argv[1:3]
N = 1024
rng = random.Random(8)
H = np.zeros((N, N), np.float32); T = np.full((N, N), .7, np.float32); GAP = np.zeros((N, N), np.float32)
yy, xx = np.mgrid[0:N, 0:N].astype(np.float32)


def rect(x0, y0, x1, y1, r=0):
    """signed distance to a rounded rectangle, negative inside"""
    cx, cy, hx, hy = (x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) / 2 - r, (y1 - y0) / 2 - r
    sl = np.s_[max(0, int(y0) - 6):min(N, int(y1) + 7), max(0, int(x0) - 6):min(N, int(x1) + 7)]
    qx, qy = np.abs(xx[sl] + .5 - cx) - hx, np.abs(yy[sl] + .5 - cy) - hy
    return sl, np.hypot(np.maximum(qx, 0), np.maximum(qy, 0)) + np.minimum(np.maximum(qx, qy), 0) - r


def groove(sl, d, w, depth, gap=1):
    g = np.clip(1 - np.abs(d) / w, 0, 1)
    H[sl] -= g ** .7 * depth
    GAP[sl] = np.maximum(GAP[sl], g * gap)


def dot(x, y, r, h):
    sl, d = rect(x - r, y - r, x + r, y + r, r)
    H[sl] += np.clip(-d / r * 1.6, 0, 1) * h


def panel(x0, y0, x1, y1, depth=0):
    w, h = x1 - x0, y1 - y0
    if max(w, h) > 300 or (depth < 5 and min(w, h) > 90 and rng.random() < .74):
        k = rng.choice((.25, .33, .5, .5, .62, .7))
        if w * rng.uniform(.8, 1.2) > h:
            m = round(x0 + w * k); panel(x0, y0, m, y1, depth + 1); panel(m, y0, x1, y1, depth + 1)
        else:
            m = round(y0 + h * k); panel(x0, y0, x1, m, depth + 1); panel(x0, m, x1, y1, depth + 1)
        return
    sl, d = rect(x0, y0, x1, y1, 3)
    lv = rng.choice((0, 0, .25, -.25, .5))
    H[sl] += np.clip(-d / 2.5, 0, 1) * lv
    T[sl] = np.where(d < 0, rng.uniform(.52, 1.0), T[sl])
    groove(sl, d + .5, 2.6, 1.5)
    k = rng.random()
    if min(w, h) > 60 and k < .34:                        # riveted edge
        for i in range(int(x0) + 11, int(x1) - 8, 17):
            dot(i, y0 + 9, 2.2, .55); dot(i, y1 - 9, 2.2, .55)
        if rng.random() < .5:
            for i in range(int(y0) + 26, int(y1) - 20, 17):
                dot(x0 + 9, i, 2.2, .55); dot(x1 - 9, i, 2.2, .55)
    elif min(w, h) > 54 and k < .52:                      # louvres
        a, b, c, e = x0 + w * .2, y0 + h * .22, x1 - w * .2, y1 - h * .22
        n = max(3, int((e - b) / 13))
        for i in range(n):
            y = b + (e - b) * i / n
            s2, d2 = rect(a, y, c, y + 6, 3); H[s2] -= np.clip(-d2 / 2.4, 0, 1) * 2.0; GAP[s2] = np.maximum(GAP[s2], np.clip(-d2 / 3, 0, 1) * .8)
    elif min(w, h) > 60 and k < .72:                      # hatch
        s2, d2 = rect(x0 + w * .16, y0 + h * .18, x1 - w * .16, y1 - h * .18, 10)
        H[s2] += np.clip(-d2 / 3, 0, 1) * .5; groove(s2, d2, 2.0, 1.1, .8); T[s2] = np.where(d2 < 0, rng.uniform(.5, 1), T[s2])
        for x, y in ((x0 + 9, y0 + 9), (x1 - 9, y0 + 9), (x0 + 9, y1 - 9), (x1 - 9, y1 - 9)):
            dot(x, y, 3, .8)
    elif k < .82:                                          # scribed line
        s2, d2 = rect(x0 + 8, y0 + 8, x1 - 8, y1 - 8, 5); groove(s2, d2, 1.4, .6, .35)


panel(0, 0, N, N)
gx = (np.roll(H, -1, 1) - np.roll(H, 1, 1)) * .5; gy = (np.roll(H, -1, 0) - np.roll(H, 1, 0)) * .5
nz = 1 / np.sqrt(1 + (gx ** 2 + gy ** 2) * .55)
nx, ny = -gx * .74 * nz, gy * .74 * nz
tone = np.clip(T * (1 - GAP) * .75 + .25 * (1 - GAP), 0, 1)
img = np.stack([nx * .5 + .5, ny * .5 + .5, tone], -1)
Image.fromarray((np.clip(img, 0, 1) * 255 + .5).astype(np.uint8)).save(f'{out}/hull.webp', lossless=True, quality=100, method=6)

n = np.asarray(Image.open(f'{src}/Rock058_1K-JPG_NormalGL.jpg').convert('RGB').resize((512, 512), Image.LANCZOS))
c = np.asarray(Image.open(f'{src}/Rock058_1K-JPG_Displacement.jpg').convert('L').resize((512, 512), Image.LANCZOS))
Image.fromarray(np.stack([n[..., 0], n[..., 1], c], -1)).save(f'{out}/rock.jpg', quality=88, subsampling=0)
print({f: os.path.getsize(f'{out}/{f}') // 1024 for f in ('hull.webp', 'rock.jpg')}, 'KB')
