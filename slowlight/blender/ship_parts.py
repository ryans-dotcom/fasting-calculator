"""Builds every ship part and writes assets/ship.glb.   python ship_parts.py <out.glb>"""
import sys, os, json, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *

PARTS = []


def part(fn):
    PARTS.append(fn)
    return fn


def sock(p, **k):
    p.props['s'] = json.dumps(k)


# ------------------------------------------------------------------ cockpits
# Back face sits at y=0 and mates with the hull collar (about 1.0 wide, 0.8 high).

def canopy(p, y0, y1, w, h, z, n=2.0, seg=20, ribs=3, frame='metal'):
    steps = 14
    rings = []
    for i in range(steps + 1):
        t = i / steps
        k = max(0.02, math.sin(math.pi * (0.06 + 0.9 * t)) ** 0.62)
        rings.append((y0 + (y1 - y0) * t, ell(seg, w * k, h * k, h * 0.35 * k, n, z)))
    p.loft(rings, 'glass', bevel=0)
    for j in range(ribs):
        t = (j + 0.8) / (ribs + 0.6)
        k = max(0.02, math.sin(math.pi * (0.06 + 0.9 * t)) ** 0.62) * 1.035
        y = y0 + (y1 - y0) * t
        p.loft([(y - .028, ell(seg, w * k, h * k, h * 0.35 * k, n, z)), (y + .028, ell(seg, w * k, h * k, h * 0.35 * k, n, z))], frame, bevel=.006)
    # rim
    rim = []
    for i in range(41):
        a = TAU * i / 40
        t = 0.5 - 0.5 * math.cos(a)
        k = max(0.02, math.sin(math.pi * (0.06 + 0.9 * t)) ** 0.62)
        rim.append(((1 if a < math.pi else -1) * w * k * 1.0, y0 + (y1 - y0) * t, z))
    p.pipe(rim, .034, frame)


@part
def cockpit_needle():
    p = Part('cockpit_needle', seed=3)
    S = [(0, .98, .72, .70, 2.6), (.5, .97, .70, .70, 2.5), (1.1, .9, .6, .66, 2.4), (1.8, .74, .5, .56, 2.3), (2.6, .56, .38, .44, 2.2),
         (3.4, .38, .27, .32, 2.1), (4.2, .22, .17, .2, 2), (4.9, .09, .08, .09, 2), (5.15, .02, .02, .02, 2)]
    p.loft([(y, ell(28, w, a, b, n, -.06 * (y / 5) ** 2 * 5)) for y, w, a, b, n in S],
           lambda c, n: 'accent' if c.y > 4.2 else ('paint2' if n.z < -.45 else 'paint1'),
           plates=dict(chance=.2, depth=.014, where=lambda c, n: c.y < 3.2 and n.z < .5, alt='metal', alt_chance=.12))
    canopy(p, .15, 2.7, .5, .52, .46, ribs=3)
    for s in (0, 1):
        p.box((.07, 1.5, .16), (.93, .85, -.1), 'dark', taper=(.6, .4), shear=(-.12, 0), mirror=False, scale=(-1 if s else 1, 1, 1), rot=[])
    p.box((.05, 1.7, .05), (.62, 2.55, -.1), 'glow', rot=[('Z', 0)], shear=(-.36, -.08), bevel=.01, mirror=True)
    p.cyl(.018, .9, (0, 5.5, -.3), 'metal', r2=.006, seg=8, bevel=0)
    p.box((.5, .5, .06), (0, 1.3, -.74), 'metal')
    sock(p, len=5.2); p.done()


@part
def cockpit_raptor():
    p = Part('cockpit_raptor', seed=5)
    H = [(0, 1), (.42, .86), (1, .02), (.62, -.7), (0, -.82)]
    S = [(0, 1.02, .76, 0), (.7, 1.06, .72, 0), (1.6, .96, .6, -.02), (2.6, .7, .46, -.06), (3.5, .42, .3, -.11), (4.2, .13, .12, -.16)]
    p.loft([(y, poly(H, w, h, z)) for y, w, h, z in S],
           lambda c, n: 'paint2' if n.z < 0 else ('accent' if c.y > 3.5 else 'paint1'),
           plates=dict(chance=.35, depth=.022, alt='paint2', alt_chance=.4))
    G = [(0, 1), (.55, .78), (1, 0), (0, -.1)]
    C = [(.1, .3, .2, .56), (.55, .46, .5, .58), (1.25, .46, .5, .52), (2.0, .36, .36, .42), (2.75, .1, .08, .33)]
    p.loft([(y, poly(G, w, h, z)) for y, w, h, z in C], 'glass', bevel=.012)
    for y, w, h, z in (C[1], C[2], C[3]):
        p.loft([(y - .03, poly(G, w * 1.05, h * 1.05, z)), (y + .03, poly(G, w * 1.05, h * 1.05, z))], 'metal', bevel=.006)
    p.box((.36, 1.1, .3), (.98, .55, -.12), 'dark', taper=(.55, .7), shear=(-.02, 0), mirror=True)
    p.box((.42, .1, .36), (.98, 1.08, -.12), 'metal', mirror=True)
    p.box((.34, .06, .03), (.34, 3.05, .02), 'glow', rot=[('Z', -24)], bevel=.006, mirror=True)
    p.box((.12, 1.9, .05), (0, 2.6, -.5), 'metal', shear=(0, .2))
    sock(p, len=4.2); p.done()


@part
def cockpit_bubble():
    p = Part('cockpit_bubble', seed=7)
    p.lathe([(0, 0, 'metal'), (.98, 0, 'paint1'), (1.12, .25, 'paint1'), (1.2, .55, 'accent'), (1.2, .68, 'metal'), (1.1, .72, 'dark'), (.95, .7, 'dark'), (0, .35)], seg=36)
    p.ball(1.16, (0, 1.42, 0), 'glass', seg=40, rows=22, cut=(-37, 90))
    for k in range(6):
        a = TAU * k / 6
        p.pipe([(1.175 * math.cos(t) * math.cos(a), 1.42 + 1.175 * math.sin(t), 1.175 * math.cos(t) * math.sin(a)) for t in [math.radians(-37 + 110 * i / 16) for i in range(17)]], .026, 'metal')
    r = 1.175 * math.cos(math.radians(73)); p.torus(r, .032, (0, 1.42 + 1.175 * math.sin(math.radians(73)), 0), seg=30, sides=8)
    p.torus(1.175 * math.cos(math.radians(22)), .024, (0, 1.42 + 1.175 * math.sin(math.radians(22)), 0), seg=40, sides=8)
    # little bridge inside
    p.cyl(.8, .06, (0, 1.2, -.62), 'dark', axis='z')
    p.box((.34, .3, .1), (0, 1.0, -.42), 'accent'); p.box((.34, .09, .5), (0, .86, -.2), 'accent')
    p.box((.7, .18, .24), (0, 1.62, -.45), 'metal'); p.box((.6, .03, .14), (0, 1.55, -.28), 'glow', rot=[('X', 25)], bevel=.004)
    for k in range(8):
        a = TAU * (k + .5) / 8
        p.light((1.17 * math.cos(a), .45, 1.17 * math.sin(a)), .07)
    sock(p, len=2.6); p.done()


@part
def cockpit_hauler():
    p = Part('cockpit_hauler', bevel=.03, seed=11)
    R = [(0, 1.0, .8, .8, 6, 0), (.25, 1.12, .9, .86, 6, 0), (1.3, 1.12, .92, .86, 6, .02), (1.62, 1.08, .55, .86, 6, 0), (2.25, 1.0, .02, .82, 6, -.05), (2.5, .92, -.12, .74, 6, -.05)]
    p.loft([(y, ell(28, w, a, b, n, z)) for y, w, a, b, n, z in R], lambda c, n: 'paint2' if c.z < -.45 else 'paint1',
           plates=dict(chance=.3, depth=.03, where=lambda c, n: c.y < 1.5 and abs(n.y) < .5, alt='metal', alt_chance=.2))
    # raked windshield
    p.box((1.86, .9, .06), (0, 1.86, .5), 'glass', rot=[('X', -50)], bevel=.01)
    for x in (-.94, -.31, .31, .94):
        p.box((.07, .98, .1), (x, 1.86, .5), 'metal', rot=[('X', -50)], bevel=.012)
    p.box((2.0, .1, .1), (0, 1.56, .88), 'metal'); p.box((2.0, .1, .1), (0, 2.16, .12), 'metal')
    p.box((.05, .55, .34), (1.13, .9, .42), 'glass', bevel=.01, mirror=True)
    p.box((2.1, .22, .34), (0, 2.45, -.55), 'accent', bevel=.05)
    for x in (.72, .4):
        p.cyl(.12, .1, (x, 2.58, -.52), 'metal', mirror=True); p.cyl(.09, .04, (x, 2.64, -.52), 'glow', mirror=True, bevel=0)
    p.box((1.5, .16, .12), (0, .9, .98), 'metal')
    for i in range(5):
        p.light((-.6 + .3 * i, .99, .99), .09, (1.5, .6, .8))
    p.pipe([(1.0, .5, .9), (1.0, .5, 1.5), (1.0, .3, 1.9)], .02, mirror=True)
    p.greeble((-.7, .7, .1, 1.2, -.86), 9, h=(.03, .08))
    sock(p, len=2.6); p.done()


@part
def cockpit_manta():
    p = Part('cockpit_manta', seed=13)
    S = [(0, 1.02, .68, .62, 3), (.45, 1.42, .58, .54, 2.8), (1.0, 1.86, .47, .44, 2.6), (1.6, 2.02, .38, .35, 2.4), (2.15, 1.86, .27, .25, 2.2), (2.6, 1.42, .16, .16, 2), (2.88, .84, .08, .09, 2), (2.98, .3, .03, .04, 2)]
    p.loft([(y, ell(36, w, a, b, n)) for y, w, a, b, n in S], lambda c, n: 'paint2' if n.z < -.1 else ('accent' if abs(c.x) > 1.72 else 'paint1'),
           plates=dict(chance=.22, depth=.016, alt='metal', alt_chance=.15, min_area=.04))
    # wrap-round visor
    pts = []
    for i in range(33):
        a = math.radians(-62 + 124 * i / 32)
        pts.append((1.5 * math.sin(a), 1.02 + 1.35 * math.cos(a) ** .8, .33 + .02 * math.cos(a)))
    p.pipe(pts, .115, 'glass', seg=10); p.pipe([(x * 1.01, y - .13, z + .06) for x, y, z in pts], .04, 'metal')
    p.pipe([(x * 1.03, y + .08, z - .1) for x, y, z in pts], .03, 'metal')
    canopy(p, -.05, 1.5, .5, .36, .46, ribs=2)
    p.box((.5, .06, .05), (1.42, 2.3, 0), 'glow', rot=[('Z', -38)], bevel=.008, mirror=True)
    sock(p, len=3.0); p.done()


@part
def cockpit_fork():
    p = Part('cockpit_fork', seed=17)
    S = [(0, 1.0, .74, .7, 3), (.6, .92, .66, .62, 2.8), (1.2, .7, .5, .48, 2.5), (1.7, .4, .3, .3, 2.2), (1.95, .1, .08, .1, 2)]
    p.loft([(y, ell(24, w, a, b, n)) for y, w, a, b, n in S], 'paint1', plates=dict(chance=.25, depth=.015))
    canopy(p, .2, 1.95, .46, .5, .34, ribs=2)
    P = [(-.3, .34, .52, 0), (.6, .36, .5, 0), (1.6, .3, .42, 0), (2.8, .23, .33, 0), (3.9, .14, .2, 0), (4.4, .05, .07, 0)]
    p.loft([(y, ell(18, w, h, h, 3.2, z, 1.12 - .1 * y / 4)) for y, w, h, z in P], lambda c, n: 'paint2' if n.x * 1 < -.4 else ('accent' if c.y > 3.6 else 'paint1'), mirror=True,
           plates=dict(chance=.2, depth=.014, min_area=.03))
    p.box((.04, 2.6, .07), (.79, 2.3, 0), 'glow', shear=(.02, 0), bevel=.01, mirror=True)
    p.pipe([(-.85, 2.6, 0), (-.4, 2.45, 0), (0, 2.42, 0), (.4, 2.45, 0), (.85, 2.6, 0)], .05, 'metal')
    p.torus(.2, .035, (0, 2.42, 0), 'glow', seg=24, sides=8); p.ball(.13, (0, 2.42, 0), 'engine')
    sock(p, len=4.4); p.done()


@part
def cockpit_hammer():
    p = Part('cockpit_hammer', bevel=.022, seed=19)
    S = [(0, 1.0, .72, .7, 3), (.5, .8, .56, .56, 3), (1.4, .5, .42, .42, 3), (2.2, .5, .4, .4, 3)]
    p.loft([(y, ell(24, w, a, b, n)) for y, w, a, b, n in S], 'paint1', plates=dict(chance=.4, depth=.02, alt='metal', alt_chance=.4))
    W = [(-2.3, .34, .3), (-1.9, .5, .4), (-1.0, .62, .46), (0, .72, .5), (1.0, .62, .46), (1.9, .5, .4), (2.3, .34, .3)]
    p.loft([(x, [(2.45 + a, b) for a, b in ell(20, w, h, h * .9, 3)]) for x, w, h in W], lambda c, n: 'paint2' if n.z < -.5 else ('accent' if 1.35 < abs(c.x) < 1.95 else 'paint1'), axis='x',
           plates=dict(chance=.25, depth=.018))
    p.ball(.4, (2.3, 2.45, 0), 'glass', scale=(1, 1, .9), mirror=True); p.torus(.41, .05, (2.24, 2.45, 0), axis='x', seg=30, sides=8, mirror=True)
    p.box((1.7, .2, .22), (0, 3.08, .12), 'glass', bevel=.03); p.box((1.86, .1, .06), (0, 3.08, .27), 'metal'); p.box((1.86, .1, .06), (0, 3.08, -.03), 'metal')
    for x in (.35, .75, 1.15):
        p.light((x, 3.1, -.2), .08, (1.5, .5, .6), mirror=True)
    p.greeble((-1.2, 1.2, 2.2, 2.7, .46), 10, h=(.02, .07))
    sock(p, len=3.2); p.done()


@part
def cockpit_rocket():
    p = Part('cockpit_rocket', seed=23)
    prof = [(.98, 0, 'paint1')] + [(1.0 * math.cos(math.radians(a)) ** .72, .25 + 3.0 * math.sin(math.radians(a)), 'accent' if a > 46 else 'paint1') for a in range(0, 88, 6)] + [(.04, 3.26, 'metal'), (.025, 3.8, 'metal'), (0, 3.85)]
    p.lathe(prof, seg=40, bevel=.012)
    p.torus(.99, .035, (0, .28, 0), 'metal', seg=48, sides=8); p.torus(.79, .03, (0, 2.36, 0), 'metal', seg=48, sides=8)
    for a, r, y in ((90, .3, 1.35), (18, .22, 1.2), (162, .22, 1.2), (52, .15, 2.05), (128, .15, 2.05)):
        A = math.radians(a); R = math.cos(math.asin((y - .25) / 3)) ** .72
        c = (R * math.cos(A) * .985, y, R * math.sin(A) * .985)
        rot = [('X', 90), ('Y', 90 - a)]
        p.lathe([(r * .82, .02, 'metal'), (r * 1.14, .02, 'metal'), (r * 1.14, .09, 'metal'), (r * .82, .09, 'metal')], seg=26, closed=True, rot=rot, loc=c)
        p.ball(r * .84, seg=24, rows=8, cut=(0, 90), scale=(1, .3, 1), rot=rot, loc=c)
    sock(p, len=3.8); p.done()


# ------------------------------------------------------------------ hulls
def collar(p, y, w=1.04, h=.8, n=2.8, d=.16, mat='metal'):
    p.loft([(y - d / 2, ell(32, w, h, h, n)), (y + d / 2, ell(32, w, h, h, n))], mat, bevel=.03)
    p.loft([(y - d * .16, ell(32, w * 1.012, h * 1.015, h * 1.015, n)), (y + d * .16, ell(32, w * 1.012, h * 1.015, h * 1.015, n))], 'dark', bevel=0)


@part
def hull_scout():
    p = Part('hull_scout', seed=29)
    S = [(-2.4, .95, .74, .7, 2.8), (-1.9, 1.08, .84, .78, 2.8), (-1.0, 1.2, .92, .84, 2.7), (-.2, 1.24, .94, .86, 2.7), (.7, 1.18, .9, .84, 2.7), (1.5, 1.08, .82, .78, 2.7), (2.2, .98, .74, .72, 2.7)]
    p.loft([(y, ell(32, w, a, b, n)) for y, w, a, b, n in S], lambda c, n: 'paint2' if n.z < -.35 else ('accent' if -.2 < c.y < .7 and n.z > .3 else 'paint1'),
           plates=dict(chance=.34, depth=.022, alt='paint2', alt_chance=.3))
    collar(p, 2.2); collar(p, -2.4, 1.0, .78)
    p.loft([(y, ell(16, w, h, .2, 3, .8)) for y, w, h in ((-2.2, .2, .1), (-1.7, .3, .32), (0, .3, .34), (1.0, .24, .26), (1.7, .1, .06))], 'paint2', plates=dict(chance=.3, depth=.012, min_area=.03))
    p.box((.5, 1.9, .62), (1.24, -.5, -.02), 'paint1', taper=(.8, .85), mirror=True, bevel=.05)
    p.box((.4, .12, .5), (1.24, .46, -.02), 'dark', mirror=True); p.box((.54, .08, .08), (1.22, .47, .27), 'metal', mirror=True); p.box((.54, .08, .08), (1.22, .47, -.31), 'metal', mirror=True)
    p.box((.03, 1.2, .06), (1.5, -.6, .1), 'glow', mirror=True, bevel=.008)
    p.greeble((-.6, .6, -1.8, 1.4, -.84), 16); p.greeble((-.24, .24, -1.6, .8, 1.13), 7, size=(.06, .16), h=(.02, .05))
    p.pipe([(.7, -2.0, .68), (.78, -1.2, .74), (.76, .2, .76), (.66, 1.3, .7)], .035, mirror=True)
    sock(p, f=2.24, r=-2.44, wing=[1.3, -.5, 0], tail=[-1.6, 1.08], belly=[-.1, -.9], top=[.5, 1.08], side=[1.46, -.2, .2]); p.done()


@part
def hull_strike():
    p = Part('hull_strike', seed=31)
    H = [(0, 1), (.36, .96), (.7, .56), (1, .1), (.86, -.42), (.42, -.86), (0, -.86)]
    S = [(-2.8, .92, .74), (-2.2, 1.2, .86), (-1.0, 1.5, .92), (.2, 1.46, .9), (1.2, 1.2, .84), (2.1, 1.0, .76)]
    p.loft([(y, poly(H, w, h)) for y, w, h in S], lambda c, n: 'paint2' if n.z < -.1 else ('paint1' if abs(c.x) > .35 else 'metal'),
           plates=dict(chance=.5, depth=.03, alt='accent', alt_chance=.12))
    collar(p, 2.1, 1.0, .77, 2.4); collar(p, -2.8, .98, .78, 2.4)
    I = [(-1.2, .3, .3), (.2, .42, .36), (1.0, .4, .36), (1.45, .34, .32)]
    p.loft([(y, poly([(0, 1), (.8, .8), (1, 0), (.7, -.8), (0, -1)], w, h, .36, 1.12)) for y, w, h in I], 'paint1', mirror=True, plates=dict(chance=.4, depth=.02))
    p.box((.52, .06, .44), (1.12, 1.46, .36), 'dark', mirror=True)
    for z in (.24, .36, .48):
        p.box((.56, .1, .035), (1.12, 1.48, z), 'metal', mirror=True, bevel=.006)
    p.box((.3, 2.8, .2), (0, -.8, .92), 'paint2', taper=(.6, .4)); p.box((.1, 2.2, .05), (0, -.8, 1.04), 'glow', bevel=.01)
    p.greeble((-.34, .34, -2.4, -1.4, .86), 6); p.greeble((-.4, .4, -2.2, 1.6, -.82), 16)
    for k in range(5):
        p.box((.5, .07, .05), (.84, -2.3 + .16 * k, .42), 'dark', rot=[('Y', 38)], mirror=True, bevel=.008, loc=None) if False else None
    sock(p, f=2.14, r=-2.84, wing=[1.36, -.8, -.02], tail=[-1.9, .98], belly=[-.2, -.86], top=[.6, .96], side=[1.42, .1, .3]); p.done()


@part
def hull_hauler():
    p = Part('hull_hauler', bevel=.03, seed=37)
    p.loft([(y, ell(28, w, h, h, 6)) for y, w, h in ((-3.0, .92, .74), (-2.8, .98, .8), (2.4, .98, .8), (2.6, .94, .76))], 'metal', plates=dict(chance=.5, depth=.03, alt='dark', alt_chance=.4))
    for k in range(4):
        y = -2.55 + 1.62 * k
        p.loft([(y - .13, ell(28, 1.5, 1.12, 1.05, 7)), (y + .13, ell(28, 1.5, 1.12, 1.05, 7))], 'paint1', bevel=.05)
        p.box((.03, .1, .5), (1.51, y, 0), 'glow', mirror=True, bevel=.006)
    for k in range(3):
        y = -1.74 + 1.62 * k
        for z, m in ((.52, 'accent'), (-.5, 'paint2')):
            p.box((.72, 1.24, .9), (1.08, y, z), m if (k + (z > 0)) % 2 else 'paint1', mirror=True, bevel=.045)
            for j in range(5):
                p.box((.05, .1, .74), (1.45, y - .46 + .23 * j, z), 'paint2' if m == 'accent' else 'metal', mirror=True, bevel=.012)
        p.box((1.3, 1.1, .16), (0, y, 1.0), 'paint2', bevel=.03); p.greeble((-.6, .6, y - .5, y + .5, 1.07), 7, h=(.02, .09))
    collar(p, 2.6, 1.02, .8, 5); collar(p, -3.0, 1.0, .8, 5)
    p.pipe([(.5, -2.9, 1.06), (.5, 2.4, 1.06)], .05, mirror=True)
    sock(p, f=2.64, r=-3.04, wing=[1.5, -.9, .0], tail=[-2.5, 1.14], belly=[0, -1.06], top=[1.5, 1.1], side=[1.54, .7, .0]); p.done()


@part
def hull_saucer():
    p = Part('hull_saucer', seed=41)
    prof = [(0, -.78, 'dark'), (.7, -.78, 'metal'), (.95, -.62, 'paint2'), (1.9, -.4, 'paint2'), (2.7, -.16, 'metal'), (2.95, -.09, 'accent'), (2.95, .09, 'metal'), (2.7, .16, 'paint1'),
            (1.95, .4, 'paint1'), (1.3, .6, 'accent'), (1.12, .72, 'paint1'), (.7, .95, 'paint1'), (.3, 1.02, 'metal'), (0, 1.03)]
    p.lathe(prof, seg=64, axis='z', bevel=.022)
    p.torus(2.32, .05, (0, 0, -.33), 'glow', seg=80, sides=8, axis='z'); p.torus(1.2, .04, (0, 0, .69), 'metal', seg=60, sides=8, axis='z')
    for k in range(24):
        a = TAU * k / 24
        p.box((.13, .06, .07), (0, 0, 0), 'glow', loc=(2.96 * math.cos(a), 2.96 * math.sin(a), 0), rot=[('Z', math.degrees(a) + 90)], bevel=.01)
    for k in range(12):
        a = TAU * (k + .5) / 12
        p.box((.62, .36, .05), (0, 0, 0), 'paint2' if k % 3 else 'accent', rot=[('Y', 16.5), ('Z', math.degrees(a))], loc=(2.3 * math.cos(a), 2.3 * math.sin(a), .29), bevel=.016)
        p.box((.5, .09, .05), (0, 0, 0), 'metal', rot=[('Y', 20), ('Z', math.degrees(a) + 15)], loc=(1.6 * math.cos(a + .26), 1.6 * math.sin(a + .26), .5), bevel=.014)
    p.loft([(y, ell(28, 1.0, .72, .7, 3)) for y in (-2.9, 2.9)], 'paint1', plates=None)
    collar(p, 2.9, 1.04, .78); collar(p, -2.9, 1.04, .78)
    p.greeble((-1.1, 1.1, -1.1, 1.1, -.76), 22, up='z', h=(-.1, -.03))
    sock(p, f=2.94, r=-2.94, wing=[2.75, -.2, 0], tail=[-1.6, .5], belly=[0, -.8], top=[.0, 1.02], side=[2.3, .9, .3]); p.done()


@part
def hull_truss():
    p = Part('hull_truss', seed=43)
    L = 3.0; w, h = .92, .72
    c4 = [(w, h), (-w, h), (-w, -h), (w, -h)]
    for x, z in c4:
        p.pipe([(x, -L, z), (x, L, z)], .07, 'metal', seg=10)
    N = 6
    for k in range(N + 1):
        y = -L + 2 * L * k / N
        for i in range(4):
            a, b = c4[i], c4[(i + 1) % 4]
            p.pipe([(a[0], y, a[1]), (b[0], y, b[1])], .045, 'metal')
            if k < N:
                y2 = y + 2 * L / N
                p.pipe([(a[0], y if (k + i) % 2 else y2, a[1]), (b[0], y2 if (k + i) % 2 else y, b[1])], .032, 'dark')
        for x, z in c4:
            p.box((.2, .2, .2), (x, y, z), 'paint2', bevel=.03)
    p.cyl(.34, 2 * L, mat='paint1', seg=24, bevel=.02)
    for k in range(5):
        p.torus(.36, .035, (0, -2.4 + 1.2 * k, 0), 'accent', seg=28, sides=8)
    for y, m in ((-1.9, 'paint1'), (0, 'accent'), (1.9, 'paint1')):
        p.ball(.78, (1.55, y, 0), m, seg=32, rows=18, mirror=True); p.torus(.79, .035, (1.55, y, 0), 'metal', seg=36, sides=8, mirror=True)
        p.torus(.79, .03, (1.55, y, 0), 'metal', seg=36, sides=8, axis='x', mirror=True)
        p.pipe([(.9, y, .3), (1.1, y, .2)], .06, mirror=True); p.pipe([(.9, y, -.3), (1.1, y, -.2)], .06, mirror=True)
        p.light((1.55, y, .81), .08, mirror=True)
    p.loft([(-3.1, ell(28, 1.0, .78, .78, 4)), (-2.8, ell(28, 1.0, .78, .78, 4))], 'paint2'); p.loft([(2.8, ell(28, 1.0, .78, .78, 4)), (3.1, ell(28, 1.0, .78, .78, 4))], 'paint2')
    collar(p, 3.1); collar(p, -3.1)
    sock(p, f=3.14, r=-3.14, wing=[2.25, -.95, 0], tail=[-2.3, .8], belly=[0, -.8], top=[1.0, .8], side=[2.3, .95, 0]); p.done()


@part
def hull_corvette():
    p = Part('hull_corvette', seed=47)
    H = [(0, 1), (.5, .96), (.82, .6), (1, 0), (.8, -.6), (.44, -.9), (0, -.9)]
    S = [(-3.9, .9, .74), (-3.2, 1.22, .92), (-1.6, 1.34, .98), (0, 1.26, .94), (1.6, 1.12, .86), (3.1, .98, .76)]
    p.loft([(y, poly(H, w, h)) for y, w, h in S], lambda c, n: 'paint2' if n.z < -.2 else 'paint1', plates=dict(chance=.55, depth=.03, alt='paint2', alt_chance=.25))
    for k, (y, l, w2, z, h2) in enumerate(((-1.4, 3.4, 1.06, 1.02, .26), (-1.7, 2.3, .8, 1.26, .28), (-1.9, 1.3, .54, 1.5, .26))):
        p.box((w2, l, h2), (0, y, z), ('paint1', 'paint2', 'accent')[k], taper=(.8, .8), bevel=.04)
        n = int(l / .26)
        for i in range(n):
            if p.rng.random() < .75:
                p.light((w2 * .47, y - l * .42 + i * .24, z + .02), .06, (.6, 2, .7), mirror=True)
    p.box((.62, .12, .12), (0, -1.22, 1.56), 'glass', bevel=.02)
    for k in range(6):
        y = -2.9 + .92 * k
        p.box((.2, .66, .5), (1.24, y, .02), 'metal' if k % 2 else 'paint2', mirror=True, bevel=.03, taper=(.9, 1))
        p.light((1.36, y, .02), .07, (.4, 4, .6), mirror=True)
    p.greeble((-.5, .5, .5, 2.8, .84), 14); p.greeble((-.44, .44, -3.4, 2.6, -.88), 26)
    collar(p, 3.1, 1.0, .78, 2.5); collar(p, -3.9, .98, .8, 2.5)
    p.pipe([(.24, -1.9, 1.6), (.24, -1.95, 2.3)], .022); p.pipe([(-.2, -2.1, 1.6), (-.2, -2.15, 2.6)], .018)
    sock(p, f=3.14, r=-3.94, wing=[1.28, -1.6, -.05], tail=[-3.2, .96], belly=[.2, -.9], top=[1.7, .86], side=[1.36, .6, .25]); p.done()


@part
def hull_organic():
    p = Part('hull_organic', bevel=0, seed=53)
    S = []
    for i in range(29):
        t = i / 28; y = -2.8 + 5.4 * t
        b = math.sin(math.pi * (.1 + .8 * t)) ** .8
        S.append((y, .92 + .62 * b, .7 + .42 * b, .7 + .2 * b, 2.3))
    p.loft([(y, ell(48, w, a, b, n)) for y, w, a, b, n in S], lambda c, n: 'paint2' if n.z < -.25 + .1 * math.sin(c.y * 2.2) else 'paint1')
    for k in range(6):
        y0 = -1.4 + .42 * k
        pts = []
        for i in range(15):
            a = math.radians(-32 + 78 * i / 14)
            t = (y0 + .16 * math.sin(a) + 2.8) / 5.4; b = math.sin(math.pi * (.1 + .8 * t)) ** .8
            pts.append(((.92 + .62 * b) * 1.0 * math.cos(a) ** .87, y0 + .3 * math.sin(a * 1.4), (.7 + .42 * b if a > 0 else .7 + .2 * b) * spow(math.sin(a), .87)))
        p.pipe(pts, .034 + .012 * math.sin(k), 'glow', seg=8, mirror=True)
    p.pipe([(0, -2.5 + 4.6 * i / 20, .78 + .42 * math.sin(math.pi * (.1 + .8 * ((.3 + 4.6 * i / 20) / 5.4))) ** .8) for i in range(21)], .07, 'accent', seg=12)
    collar(p, 2.6, 1.0, .77, 2.4); collar(p, -2.8, 1.0, .77, 2.4)
    sock(p, f=2.64, r=-2.84, wing=[1.4, -.6, 0], tail=[-1.9, 1.05], belly=[0, -.88], top=[.4, 1.12], side=[1.5, .4, .3]); p.done()


# ------------------------------------------------------------------ wings (right side; x=0 is the root)
@part
def wing_delta():
    p = Part('wing_delta', seed=59)
    p.wing([(-.3, 1.75, 3.5, 0, .4), (.6, 1.3, 3.0, 0, .32), (1.7, .55, 2.25, .0, .22), (2.8, -.2, 1.5, 0, .14), (3.6, -.75, .95, 0, .08)], lambda c, n: 'paint2' if n.z < 0 else 'paint1', plates=.5)
    for x0, x1 in ((.55, 1.6), (1.7, 2.7)):
        p.wing([(x0, -1.62 + .04, .52, 0, .1), (x1, -1.64 + .02, .44, 0, .07)], 'accent', None, bevel=.01)
    p.box((.06, 1.9, .1), (3.63, -1.2, 0), 'metal', bevel=.02); p.light((3.64, -.2, 0), .1, (1, 1.6, 1))
    p.box((.12, 1.7, .16), (1.68, -.5, .12), 'metal', taper=(.7, .4), bevel=.02)
    p.pipe([(1.2, .6, -.16), (1.2, 1.7, -.16)], .06, 'metal', seg=12); p.pipe([(1.2, -.8, -.14), (1.2, .7, -.16)], .1, 'dark', seg=12)
    sock(p); p.done()


@part
def wing_swept():
    p = Part('wing_swept', seed=61)
    p.wing([(-.3, .9, 2.7, 0, .38), (.8, 1.05, 2.1, .02, .28), (2.2, 1.45, 1.5, .06, .18), (3.6, 1.95, 1.05, .12, .11), (4.3, 2.3, .7, .16, .06)], lambda c, n: 'paint2' if n.z < 0 else 'paint1', plates=.45)
    p.wing([(4.28, 2.45, .9, .16, .1), (4.55, 2.2, .8, .5, .08), (4.68, 1.95, .55, .95, .04)], 'accent', 'paint2')
    p.box((.05, .05, .05), (4.62, 1.9, .98), 'glow', bevel=.008)
    p.cyl(.15, 1.6, (2.2, .7, -.2), 'paint2', r2=.12); p.cyl(.1, .1, (2.2, -.12, -.2), 'engine', bevel=0); p.cyl(.11, .12, (2.2, 1.52, -.2), 'metal', r2=.04)
    p.wing([(1.0, -1.1, .4, .02, .09), (2.1, -.12, .32, .05, .06)], 'accent', None, bevel=.01)
    sock(p); p.done()


@part
def wing_xfoil():
    p = Part('wing_xfoil', seed=67)
    for s in (1, -1):
        st = [(0, .8, 1.9, s * .12, .22), (1.4, .7, 1.7, s * .62, .17), (3.4, .5, 1.3, s * 1.32, .1)]
        p.wing(st, lambda c, n: 'paint1' if n.z * s > 0 else 'paint2', plates=.5)
        p.lathe([(0, -1.0), (.12, -1.0, 'metal'), (.16, -.7, 'paint2'), (.16, .5, 'metal'), (.09, .7, 'metal'), (.05, .8, 'metal'), (.05, 2.7, 'accent'), (.075, 2.72, 'accent'), (.075, 2.95, 'glow'), (0, 2.96)], (3.42, 0, s * 1.33), 16, bevel=.008)
        p.cyl(.3, 1.6, (.75, -.5, s * .46), 'paint2', r2=.33, seg=22); p.cyl(.26, .1, (.75, .36, s * .46), 'dark', seg=22); p.torus(.3, .04, (.75, .34, s * .46), seg=24, sides=8)
        p.cyl(.2, .08, (.75, -1.34, s * .46), 'engine', seg=18, bevel=0); p.lathe([(.29, -1.3), (.25, -1.5), (.21, -1.5), (.21, -1.3)], (.75, 0, s * .46), 22, closed=True)
    p.box((.5, 1.7, .5), (.05, -.2, 0), 'metal', bevel=.05)
    sock(p, noz=[[.75, -1.4, .46, .2], [.75, -1.4, -.46, .2]]); p.done()


@part
def wing_crescent():
    p = Part('wing_crescent', bevel=.01, seed=71)
    st = []
    for i in range(17):
        t = i / 16; a = t * 1.9
        st.append((-.3 + 4.0 * math.sin(a * .74), .4 - 2.0 * math.sin(a * .9) * .4 + 3.6 * t ** 2.6, 2.4 * (1 - t) ** .75 + .12, .5 * math.sin(t * 2.4) * .6, .34 * (1 - t) ** .8 + .025))
    p.wing(st, lambda c, n: 'paint2' if n.z < 0 else 'paint1', 'accent', angle=60)
    p.pipe([(x, le - c * .34, z + t * .52) for x, le, c, z, t in st[1:-1]], .026, 'glow')
    sock(p); p.done()


@part
def wing_pods():
    p = Part('wing_pods', seed=73)
    p.wing([(-.2, .7, 1.6, 0, .36), (1.6, .5, 1.3, 0, .28)], lambda c, n: 'paint2' if n.z < 0 else 'paint1', plates=.5)
    p.lathe([(0, 1.9, 'accent'), (.14, 1.86, 'accent'), (.34, 1.62, 'paint1'), (.5, 1.2, 'paint1'), (.56, .6, 'metal'), (.57, .56, 'metal'), (.57, .48, 'paint1'), (.56, .44, 'paint1'), (.56, -.7, 'metal'), (.57, -.74, 'metal'), (.57, -.84, 'paint2'), (.5, -1.3, 'metal'),
             (.44, -1.5, 'metal'), (.36, -1.5, 'dark'), (.33, -1.2, 'engine'), (0, -1.2)], (2.1, 0, 0), 32)
    for k in range(3):
        a = 90 + 120 * k
        p.box((.07, 1.1, .2), (0, 0, 0), 'paint2', rot=[('Y', -a)], loc=(2.1 + .6 * math.cos(math.radians(a + 90)), -.4, .6 * math.sin(math.radians(a + 90))), bevel=.02)
    for y in (.1, -.1, -.3):
        p.torus(.565, .018, (2.1, y, 0), 'glow', seg=32, sides=6)
    p.pipe([(2.1, 1.85, 0), (2.1, 2.5, 0)], .02)
    sock(p, noz=[[2.1, -1.45, 0, .34]]); p.done()


@part
def wing_solar():
    p = Part('wing_solar', bevel=.012, seed=79)
    p.pipe([(-.2, 0, 0), (5.2, 0, 0)], .07, 'metal', seg=12); p.cyl(.17, .4, (.1, 0, 0), 'paint2', axis='x')
    for k in range(3):
        x = 1.35 + 1.62 * k
        for s in (1, -1):
            p.box((1.46, 1.5, .035), (x, s * .92, 0), 'solar', bevel=.008); 
            for dx in (-.75, .75):
                p.box((.05, 1.56, .07), (x + dx, s * .92, 0), 'metal', bevel=.01)
            p.box((1.55, .05, .07), (x, s * 1.7, 0), 'paint1', bevel=.01); p.box((1.55, .05, .07), (x, s * .14, 0), 'metal', bevel=.01)
        p.cyl(.13, .22, (x - .81, 0, 0), 'accent', axis='x', seg=14)
    p.light((5.28, 0, 0), .11)
    sock(p); p.done()


@part
def wing_ring():
    p = Part('wing_ring', bevel=.012, seed=83)
    R = 3.05
    prof = [(R + t, y) for y, t in ((.75, 0), (.6, .09), (.1, .14), (-.5, .08), (-.75, 0), (-.5, -.07), (.1, -.1), (.6, -.07))]
    m = ['accent', 'paint1', 'paint1', 'metal', 'metal', 'paint2', 'paint2', 'accent']
    p.lathe([(a, b, m[i]) for i, (a, b) in enumerate(prof)], (-1.3, 0, 0), 40, closed=True, arc=(-90, 90), angle=50)
    for a in (-52, 0, 52):
        A = math.radians(a); c, s = math.cos(A), math.sin(A)
        p.loft([(r, [(.0 + 0.42 * u, .09 * v) for u, v in ell(12, 1, 1, n=2)]) for r in (1.15 if a else 1.2, R)], 'paint2', axis='x', rot=[('Y', -a)], loc=(-1.3, 0, 0), bevel=.008)
        p.light((-1.3 + (R + .15) * c, -.1, (R + .15) * s), .1, (1, 3, 1))
    p.torus(R + .02, .025, (-1.3, -.78, 0), 'glow', seg=90, sides=6) if False else None
    p.pipe([(-1.3 + (R + .13) * math.cos(math.radians(a)), .08, (R + .13) * math.sin(math.radians(a))) for a in range(-88, 89, 4)], .028, 'glow')
    sock(p, abs=1); p.done()


@part
def wing_feather():
    p = Part('wing_feather', seed=89)
    p.wing([(-.2, .7, 1.9, 0, .4), (1.1, .5, 1.5, .1, .3)], lambda c, n: 'paint2' if n.z < 0 else 'paint1', plates=.4)
    for k in range(6):
        a = math.radians(38 - 21 * k); L = 3.3 - .22 * k
        st = []
        for i in range(6):
            t = i / 5; r = .15 + L * t
            st.append((r, .3 * (1 - t * .5), (.46 - .26 * t), .2 * t * t, .08 * (1 - t) + .018))
        p.wing(st, 'paint1' if k % 2 else 'paint2', 'accent', rot=[('Y', -5 * k + 8), ('Z', math.degrees(a))], loc=(.95, .1 - .15 * k, .1 + .012 * k), bevel=.007)
        p.light((.95 + (L + .1) * math.cos(a), .1 - .15 * k + (L + .1) * math.sin(a), .3 + .02 * k), .05)
    p.cyl(.3, .32, (1.0, -.2, .12), 'metal', axis='z', seg=26); p.cyl(.18, .36, (1.0, -.2, .12), 'glow', axis='z', seg=20)
    sock(p); p.done()


@part
def wing_box():
    p = Part('wing_box', seed=97)
    p.wing([(-.2, 1.5, 1.3, -.28, .22), (1.6, .9, 1.1, -.24, .16), (3.3, .2, .9, -.1, .1)], lambda c, n: 'paint2' if n.z < 0 else 'paint1', plates=.4)
    p.wing([(-.2, -.9, 1.1, .5, .2), (1.6, -.6, 1.0, .66, .15), (3.3, -.2, .85, .92, .1)], lambda c, n: 'paint2' if n.z < 0 else 'paint1', plates=.4)
    p.wing([(3.28, .26, .95, -.12, .1), (3.55, .1, .95, .16, .1), (3.55, -.05, .92, .66, .1), (3.28, -.16, .9, .94, .1)], 'accent', 'accent')
    p.light((3.62, -.35, .4), .08, (1, 5, 1)); p.box((.14, 1.0, .2), (1.65, .3, -.06), 'metal', bevel=.03)
    sock(p); p.done()


# ------------------------------------------------------------------ engines (front face at y=0, exhaust toward -y)
def bell(p, r, loc, L=.9, throat=.45, seg=36, ribs=True, body='metal'):
    x, y, z = loc
    out, inn = [], []
    N = 8
    for i in range(N + 1):
        t = i / N
        rr = r * (throat + (1 - throat) * math.sin(t * math.pi / 2) ** .8)
        out.append((rr, y - L * t)); inn.append((rr - .045 * r - .012, y - L * t))
    prof = [(a, b, body) for a, b in out[:-1]] + [(out[-1][0], out[-1][1], 'accent')] + [(a, b, 'dark') for a, b in reversed(inn[1:])] + [(inn[0][0], inn[0][1] - .02, 'engine'), (0, inn[0][1] - .06)]
    p.lathe(prof, (x, 0, z), seg, bevel=.008)
    if ribs:
        for t in (.3, .55, .8):
            rr = r * (throat + (1 - throat) * math.sin(t * math.pi / 2) ** .8)
            p.torus(rr + .012, .018 * r + .008, (x, y - L * t, z), 'dark', seg=seg, sides=6)


@part
def engine_bell():
    p = Part('engine_bell', seed=101)
    p.loft([(0, ell(28, .98, .76, .76, 2.8)), (-.3, ell(28, .92, .74, .74, 2.6)), (-.7, ell(28, .62, .6, .6, 2)), (-.95, ell(28, .5, .5, .5, 2))], 'paint2', plates=dict(chance=.4, depth=.02, alt='metal', alt_chance=.6))
    bell(p, 1.02, (0, -.9, 0), 1.45, .42, 48)
    for k in range(8):
        a = TAU * (k + .5) / 8; c, s = math.cos(a), math.sin(a)
        p.pipe([(.86 * c, -.2, .7 * s), (.78 * c, -.7, .74 * s), (.6 * c, -1.0, .6 * s), (.68 * c, -1.25, .68 * s)], .045, 'metal' if k % 2 else 'accent')
    sock(p, noz=[[0, -2.2, 0, .95]], len=2.35); p.done()


@part
def engine_twin():
    p = Part('engine_twin', seed=103)
    p.loft([(0, ell(28, .98, .76, .76, 2.8)), (-.5, ell(28, 1.1, .6, .6, 3.4)), (-1.1, ell(28, .9, .34, .34, 3))], 'paint1', plates=dict(chance=.4, depth=.02))
    for s in (1, -1):
        x = s * .84
        p.lathe([(0, .5, 'dark'), (.34, .5, 'metal'), (.42, .62, 'accent'), (.5, .58, 'accent'), (.56, .3, 'paint1'), (.6, -.4, 'metal'), (.61, -.44, 'metal'), (.61, -.54, 'paint2'), (.6, -.58, 'paint2'), (.58, -1.3, 'metal'), (.5, -1.42, 'dark'), (0, -1.42)], (x, 0, 0), 32)
        bell(p, .54, (x, -1.36, 0), .72, .62, 32)
        for k in range(5):
            p.box((.035, 1.0, .05), (0, 0, 0), 'metal', loc=(x + .6 * math.cos(math.radians(30 + 30 * k)), .0, .6 * math.sin(math.radians(30 + 30 * k))), rot=[('Y', 60 - 30 * k)], bevel=.008)
    sock(p, noz=[[.84, -2.0, 0, .5], [-.84, -2.0, 0, .5]], len=2.1); p.done()


@part
def engine_quad():
    p = Part('engine_quad', bevel=.024, seed=107)
    p.loft([(0, ell(28, .98, .76, .76, 3)), (-.35, ell(28, 1.2, .98, .98, 5)), (-1.0, ell(28, 1.24, 1.02, 1.02, 5)), (-1.15, ell(28, 1.16, .95, .95, 5))], 'paint1', plates=dict(chance=.5, depth=.03, alt='paint2', alt_chance=.4))
    p.box((2.3, .1, 1.86), (0, -1.16, 0), 'dark')
    n = []
    for x in (-.58, .58):
        for z in (-.47, .47):
            bell(p, .43, (x, -1.12, z), .78, .55, 28); n.append([x, -1.85, z, .4])
    p.box((.14, .8, 1.9), (0, -1.3, 0), 'accent'); p.box((2.3, .6, .12), (0, -1.25, 0), 'metal')
    p.greeble((-1, 1, -1, -.3, 1.0), 12)
    sock(p, noz=n, len=1.9); p.done()


@part
def engine_torus():
    p = Part('engine_torus', seed=109)
    p.loft([(0, ell(28, .98, .76, .76, 2.8)), (-.4, ell(28, .7, .62, .62, 2.2)), (-1.6, ell(28, .42, .42, .42, 2)), (-2.2, ell(28, .12, .12, .12, 2))], 'paint2', plates=dict(chance=.3, depth=.015))
    p.torus(1.75, .27, (0, -1.1, 0), 'paint1', 72, 16, bands=lambda i: 'accent' if i in (3, 4) else ('metal' if i in (7, 8) else 'paint1'))
    p.torus(1.75, .1, (0, -1.35, 0), 'engine', 72, 8)
    for k in range(12):
        a = TAU * k / 12
        p.torus(.31, .05, (0, 0, 0), 'metal', 18, 8, axis='x', rot=[('Z', 90), ('Y', -math.degrees(a))], loc=(1.75 * math.cos(a), -1.1, 1.75 * math.sin(a)))
    for k in range(4):
        a = 45 + 90 * k; A = math.radians(a)
        p.loft([(r, ell(12, .34 - .06 * r, .08, n=2)) for r in (.4, 1.55)], 'paint2', axis='x', rot=[('Y', -a)], loc=(0, -1.0, 0), bevel=.008)
    p.ball(.34, (0, -2.0, 0), 'engine', seg=20, rows=12); p.torus(.4, .05, (0, -1.9, 0), 'accent', 30, 8)
    sock(p, noz=[[0, -2.2, 0, .3]], ring=[0, -1.35, 0, 1.75], len=2.4); p.done()


@part
def engine_pylons():
    p = Part('engine_pylons', seed=113)
    p.loft([(0, ell(28, .98, .76, .76, 2.8)), (-.5, ell(28, .82, .66, .66, 2.6)), (-1.0, ell(28, .4, .4, .4, 2))], 'paint2', plates=dict(chance=.4, depth=.02))
    bell(p, .42, (0, -.95, 0), .55, .6, 28)
    n = [[0, -1.45, 0, .38]]
    for s in (1, -1):
        p.wing([(.4, -.1, .8, .1, .2), (2.05, -.5, .8, 1.02, .16)], 'paint2', 'accent', scale=(s, 1, 1))
        L = [(0, 1.6, 'glass'), (.1, 1.58, 'glass'), (.21, 1.45, 'accent'), (.27, 1.25, 'paint1'), (.31, .6, 'paint1'), (.31, -1.5, 'metal'), (.33, -1.55, 'metal'), (.33, -1.75, 'paint2'), (.28, -2.3, 'metal'), (.2, -2.4, 'engine'), (0, -2.36)]
        p.lathe(L, (s * 2.1, -.4, 1.08), 28)
        p.box((.05, 2.5, .12), (s * 1.8, -.6, 1.08), 'glow', bevel=.012)
        n.append([s * 2.1, -2.75, 1.08, .2])
    sock(p, noz=n, len=1.6); p.done()


@part
def engine_slot():
    p = Part('engine_slot', bevel=.022, seed=127)
    H = [(0, 1), (.7, .9), (1, .3), (1, -.3), (.7, -.9), (0, -1)]
    p.loft([(y, poly(H, w, h)) for y, w, h in ((0, .98, .76), (-.6, 1.5, .6), (-1.3, 1.9, .42))], lambda c, n: 'paint2' if n.z < 0 else 'paint1', plates=dict(chance=.55, depth=.025, alt='accent', alt_chance=.15))
    p.box((3.5, .16, .5), (0, -1.36, 0), 'dark'); p.box((3.2, .1, .26), (0, -1.42, 0), 'engine', bevel=0)
    for k in range(9):
        x = -1.52 + .38 * k
        for s in (1, -1):
            p.box((.34, .62, .05), (0, 0, 0), 'metal' if k % 2 else 'dark', rot=[('X', s * 11)], loc=(x, -1.66, s * .29), bevel=.012)
    for k in range(7):
        p.box((.03, .3, .4), (-1.2 + .4 * k, -1.52, 0), 'metal', bevel=.006)
    sock(p, noz=[[-1.0, -1.6, 0, .26], [0, -1.6, 0, .3], [1.0, -1.6, 0, .26]], slot=[0, -1.5, 0, 1.6], len=1.95); p.done()


@part
def engine_hex():
    p = Part('engine_hex', seed=131)
    p.loft([(0, ell(28, .98, .76, .76, 2.8)), (-.5, ell(28, 1.0, 1.0, 1.0, 2)), (-.9, ell(28, 1.12, 1.12, 1.12, 2))], 'paint1', plates=dict(chance=.4, depth=.02))
    n = []
    for k in range(7):
        a = TAU * k / 6
        x, z = (0, 0) if k == 6 else (.68 * math.cos(a), .68 * math.sin(a))
        p.lathe([(.38, -.8, 'metal'), (.39, -1.35, 'accent'), (.33, -1.4, 'dark'), (.31, -1.1, 'engine'), (0, -1.08)], (x, 0, z), 6, bevel=.014)
        n.append([x, -1.35, z, .28])
    p.torus(1.18, .06, (0, -.95, 0), 'metal', 60, 8); p.torus(1.24, .025, (0, -.95, 0), 'glow', 60, 6)
    sock(p, noz=n, len=1.45); p.done()


@part
def engine_spike():
    p = Part('engine_spike', seed=137)
    p.loft([(0, ell(32, .98, .76, .76, 2.8)), (-.4, ell(32, 1.1, 1.0, 1.0, 2.2)), (-.8, ell(32, 1.16, 1.16, 1.16, 2))], 'paint1', plates=dict(chance=.35, depth=.02))
    p.lathe([(1.18, -.78, 'accent'), (1.2, -.95, 'metal'), (1.08, -1.2, 'dark'), (1.0, -1.18, 'dark'), (1.0, -.9, 'engine'), (.8, -.9, 'dark'), (.78, -1.1, 'metal'), (.62, -1.5, 'metal'), (.4, -2.1, 'metal'), (.2, -2.8, 'metal'), (.03, -3.4, 'metal'), (0, -3.42)], seg=48)
    for y, r in ((-1.35, .69), (-1.7, .55), (-2.05, .42), (-2.4, .32)):
        p.torus(r, .022, (0, y, 0), 'glow', 40, 6)
    sock(p, noz=[[.62, -1.3, .62, .24], [-.62, -1.3, .62, .24], [.62, -1.3, -.62, .24], [-.62, -1.3, -.62, .24]], ring=[0, -1.05, 0, .9], len=3.4); p.done()


# ------------------------------------------------------------------ tails (root at z=0, y=0)
VERT = [('Y', -90)]


@part
def tail_fin():
    p = Part('tail_fin', seed=139)
    p.wing([(-.2, .9, 1.7, 0, .24), (.8, .35, 1.4, 0, .17), (1.9, -.4, .95, 0, .1), (2.1, -.62, .7, 0, .06)], 'paint1', 'accent', plates=.5, rot=VERT)
    p.wing([(.3, -.72, .36, 0, .08), (1.7, -1.2, .28, 0, .05)], 'accent', None, rot=VERT, bevel=.008); p.light((0, -1.0, 2.13), .08, (.8, 5, .8))
    sock(p); p.done()


@part
def tail_twin():
    p = Part('tail_twin', seed=149)
    for s in (1, -1):
        p.wing([(-.2, .7, 1.5, 0, .2), (.9, .2, 1.2, 0, .14), (2.0, -.4, .8, 0, .07)], 'paint1', 'accent', plates=.5, rot=[('Y', -90 + s * 26)], loc=(s * .55, 0, -.1))
        p.light((s * (.55 + 2.05 * math.sin(math.radians(26))), -.8, 1.78), .07, (.8, 4, .8))
    sock(p); p.done()


@part
def tail_tee():
    p = Part('tail_tee', seed=151)
    p.wing([(-.2, .7, 1.4, 0, .22), (1.7, -.3, 1.0, 0, .13)], 'paint1', 'accent', plates=.4, rot=VERT)
    for s in (1, -1):
        p.wing([(0, -.25, 1.05, 1.72, .14), (1.7, -.8, .6, 1.78, .06)], lambda c, n: 'paint2', 'accent', plates=.4, scale=(s, 1, 1))
    p.lathe([(0, .55, 'glow'), (.06, .5, 'metal'), (.13, .2, 'accent'), (.13, -.9, 'metal'), (.05, -1.1, 'metal'), (0, -1.1)], (0, -.5, 1.74), 18)
    sock(p); p.done()


@part
def tail_shark():
    p = Part('tail_shark', bevel=.008, seed=157)
    st = []
    for i in range(13):
        t = i / 12
        st.append((-.2 + 2.6 * t, 1.1 - 2.4 * t ** 1.15, 2.0 * (1 - t) ** .8 + .08, 0, .26 * (1 - t) + .02))
    p.wing(st, lambda c, n: 'accent' if c.x > 1.75 else 'paint1', 'paint2', angle=60, rot=VERT)
    p.pipe([(0.0 + .001, .75 - 1.9 * i / 9, .25 + 1.7 * i / 9) for i in range(10)], .001, 'dark') if False else None
    for k in range(4):
        p.box((.3 - .05 * k, .5 - .06 * k, .03), (0, -.1 - .27 * k, .4 + .3 * k), 'glow', bevel=.006)
    sock(p); p.done()


@part
def tail_halo():
    p = Part('tail_halo', seed=163)
    p.torus(1.15, .1, (0, -.3, 1.35), 'paint1', 60, 12, bands=lambda i: 'accent' if i in (5, 6, 7) else 'paint1'); p.torus(1.0, .035, (0, -.3, 1.35), 'glow', 60, 8)
    p.wing([(-.2, .5, 1.1, 0, .2), (.35, .15, .8, 0, .14)], 'paint2', None, rot=VERT)
    for k in range(3):
        a = 90 + 120 * k; p.box((.2, .3, .16), (0, 0, 0), 'metal', rot=[('Y', 90 - a)], loc=(1.15 * math.cos(math.radians(a)), -.3, 1.35 + 1.15 * math.sin(math.radians(a))))
    sock(p); p.done()


@part
def tail_trident():
    p = Part('tail_trident', seed=167)
    for d, k in ((0, 1.0), (52, .8), (-52, .8)):
        p.wing([(-.15, .6, 1.3 * k, 0, .18), (1.0 * k, -.1, .9 * k, 0, .11), (1.9 * k, -.9, .4 * k, 0, .05)], 'paint1' if d else 'accent', 'paint2', rot=[('Y', -90 + d)], plates=.3)
    sock(p); p.done()


# ------------------------------------------------------------------ extras.  at = which hull socket they use
@part
def extra_dish():
    p = Part('extra_dish', bevel=.01, seed=173)
    p.cyl(.2, .14, (0, 0, .05), 'metal', axis='z'); p.pipe([(0, 0, .1), (0, -.1, .5)], .06)
    prof = [(.72 * i / 8, .3 * (i / 8) ** 2) for i in range(9)]
    p.lathe([(r, y, 'paint1') for r, y in prof] + [(r, y + .03, 'metal') for r, y in reversed(prof)], seg=36, bevel=0, rot=[('X', 32)], loc=(0, -.05, .56))
    p.pipe([(0, -.05, .56), (0, .38, .84)], .02); p.ball(.055, (0, .38, .84), 'glow', seg=12, rows=8)
    sock(p, at='top'); p.done()


@part
def extra_mast():
    p = Part('extra_mast', bevel=.008, seed=179)
    p.box((.24, .5, .14), (0, 0, .05), 'metal')
    for k, (x, h) in enumerate(((0, 2.0), (.1, 1.3), (-.1, 1.0))):
        p.pipe([(x, -.12 * k, .05), (x, -.12 * k - .1, h)], .022 - .004 * k); p.light((x, -.12 * k - .1, h + .02), .05)
    for z in (.6, .9, 1.2):
        p.box((.5 - .25 * (z - .6), .03, .03), (0, -.05, z), 'metal', bevel=.004)
    sock(p, at='top', dy=-.9); p.done()


@part
def extra_radar():
    p = Part('extra_radar', seed=181)
    p.cyl(.16, .34, (0, 0, .15), 'metal', axis='z'); p.lathe([(0, -.1, 'dark'), (.8, -.06, 'accent'), (.86, 0, 'accent'), (.8, .06, 'paint1'), (.3, .13, 'paint1'), (0, .14)], (0, 0, .4), 40, axis='z')
    p.torus(.55, .02, (0, 0, .5), 'glow', 40, 6, axis='z')
    sock(p, at='top', dy=.2); p.done()


@part
def extra_cargo():
    p = Part('extra_cargo', bevel=.03, seed=191)
    for y in (-.75, .75):
        p.box((.62, 1.34, .74), (.42, y, 0), 'accent' if y > 0 else 'paint2', bevel=.05)
        for j in range(5):
            p.box((.05, .1, .6), (.74, y - .5 + .25 * j, 0), 'metal', bevel=.01)
    p.box((.3, 2.6, .2), (.05, 0, 0), 'metal'); p.light((.75, 0, .2), .07); p.light((.75, 0, -.2), .07)
    sock(p, at='side', mirror=1); p.done()


@part
def extra_tanks():
    p = Part('extra_tanks', seed=193)
    for x in (.42, -.42):
        p.lathe([(0, 1.3, 'accent'), (.18, 1.24, 'accent'), (.33, 1.0, 'paint1'), (.36, .8, 'paint1'), (.36, -.8, 'accent'), (.33, -1.0, 'accent'), (.18, -1.24, 'metal'), (0, -1.3)], (x, 0, -.32), 28)
        for y in (-.55, .55):
            p.torus(.365, .035, (x, y, -.32), seg=30, sides=8)
        p.pipe([(x, -1.2, -.32), (x * .6, -1.45, -.2), (x * .3, -1.45, .1)], .045)
    p.box((.3, 1.6, .3), (0, 0, -.1), 'metal')
    sock(p, at='belly'); p.done()


@part
def extra_floods():
    p = Part('extra_floods', bevel=.01, seed=197)
    p.pipe([(-.95, 0, 0), (-.95, 0, .3), (-.8, 0, .42), (.8, 0, .42), (.95, 0, .3), (.95, 0, 0)], .05, seg=10)
    for i in range(5):
        x = -.64 + .32 * i
        p.lathe([(0, -.12, 'metal'), (.09, -.12, 'metal'), (.14, .08, 'metal'), (.12, .08, 'glow'), (0, .06)], (x, .04, .56), 18)
    sock(p, at='top', dy=.75, lamps=1); p.done()


@part
def extra_scanner():
    p = Part('extra_scanner', seed=199)
    p.cyl(.36, .12, (0, 0, -.05), 'metal', axis='z', seg=26); p.ball(.36, (0, 0, -.18), 'paint2', seg=26)
    p.box((.5, .3, .22), (0, .16, -.26), 'paint1', bevel=.03)
    for x in (.13, -.13):
        p.lathe([(0, .2, 'metal'), (.07, .2, 'metal'), (.07, .8, 'accent'), (.095, .82, 'accent'), (.095, .98, 'glass'), (0, 1.0)], (x, 0, -.28), 16)
    sock(p, at='belly', dy=1.1); p.done()


@part
def extra_ram():
    p = Part('extra_ram', seed=211)
    for a in (30, 150, 270):
        A = math.radians(a); c, s = math.cos(A), math.sin(A)
        p.pipe([(1.1 * c, -.4, 1.0 * s), (1.5 * c, .5, 1.4 * s), (1.45 * c, 1.4, 1.35 * s)], .06, 'paint2', seg=10)
    p.torus(1.95, .07, (0, 1.5, 0), 'metal', 72, 10); p.torus(1.95, .035, (0, 1.6, 0), 'glow', 72, 8)
    for k in range(9):
        a = TAU * k / 9; p.box((.24, .4, .2), (0, 0, 0), 'accent', rot=[('Y', -math.degrees(a))], loc=(1.95 * math.cos(a), 1.5, 1.95 * math.sin(a)))
    for a in (30, 150, 270):
        A = math.radians(a); p.pipe([(1.45 * math.cos(A), 1.4, 1.35 * math.sin(A)), (1.9 * math.cos(A), 1.5, 1.9 * math.sin(A))], .055, 'paint2')
    sock(p, at='front'); p.done()


@part
def extra_figurehead():
    """A little brass whale for the nose. Every good ship has one."""
    p = Part('extra_figurehead', bevel=0, seed=223)
    S = [(1.0, .02, .02), (.95, .13, .1), (.8, .22, .18), (.5, .26, .23), (.2, .22, .2), (-.1, .13, .13), (-.4, .06, .07), (-.55, .03, .04)]
    p.loft([(y, ell(20, w, h, h * .8, 2.1, .05 + .25 * max(0, -y) + .06 * max(0, y - .5))) for y, w, h in S], 'accent')
    for s in (1, -1):
        p.wing([(0, -.42, .22, .18, .04), (.18, -.52, .2, .24, .03), (.36, -.68, .06, .3, .012)], 'accent', None, scale=(s, 1, 1)); p.wing([(.15, .6, .24, 0, .05), (.4, .42, .2, -.1, .03), (.58, .25, .06, -.14, .012)], 'accent', None, scale=(s, 1, 1))
    p.light((.22, .78, .1), .035, mirror=True); p.pipe([(0, .2, -.1), (0, 0, -.3), (0, -.3, -.42)], .03)
    sock(p, at='nose'); p.done()


@part
def extra_thrusters():
    p = Part('extra_thrusters', seed=227)
    p.box((.3, .9, .5), (.1, 0, 0), 'metal', bevel=.04)
    for z in (.32, -.32):
        p.lathe([(0, .7, 'accent'), (.12, .66, 'accent'), (.2, .4, 'paint2'), (.2, -.6, 'metal'), (.24, -.95, 'dark'), (.19, -.93, 'dark'), (.15, -.6, 'engine'), (0, -.6)], (.36, 0, z), 22)
    sock(p, at='side', mirror=1, dy=-1.1, noz=[[.36, -.85, .32, .17], [.36, -.85, -.32, .17]]); p.done()


if __name__ == '__main__':
    run(PARTS, sys.argv[1])
