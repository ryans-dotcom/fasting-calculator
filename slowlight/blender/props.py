"""Asteroids, crystals, stations, creatures and a planet that has seen better days.   python props.py <out.glb>"""
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
from mathutils import noise

PROPS = []


def prop(fn):
    PROPS.append(fn)
    return fn


def mesh_object(name, bm, mat, colors=None, smooth=180, **props):
    """colors: vertex index -> (r, g, b)"""
    me = bpy.data.meshes.new(name)
    for f in bm.faces:
        f.smooth = True
    bm.to_mesh(me)
    for m in MATS:
        me.materials.append(bpy.data.materials[m])
    if mat:
        for p in me.polygons:
            p.material_index = MATS.index(mat)
    me.set_sharp_from_angle(angle=math.radians(smooth))
    if colors:
        col = me.color_attributes.new('Color', 'BYTE_COLOR', 'CORNER')
        for l in me.loops:
            col.data[l.index].color = (*colors[l.vertex_index], 1)
    o = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(o)
    for k, v in props.items():
        o[k] = v
    return o


def ico(sub):
    bm = bmesh.new()
    bmesh.ops.create_icosphere(bm, subdivisions=sub, radius=1)
    return bm


# ------------------------------------------------------------------ rocks
def rock(name, seed, stretch, lumps, craters, facet):
    rng = random.Random(seed); off = Vector([rng.uniform(-50, 50) for _ in range(3)])
    cs = [(Vector([rng.gauss(0, 1) for _ in range(3)]).normalized(), rng.uniform(.18, .55)) for _ in range(craters)]
    cuts = [(Vector([rng.gauss(0, 1) for _ in range(3)]).normalized(), rng.uniform(.62, .9)) for _ in range(facet)]

    def shape(d):
        r = 1 + lumps * noise.noise(d * .9 + off) + lumps * .55 * noise.noise(d * 2.1 + off) + .1 * noise.noise(d * 4.7 + off) + .05 * noise.noise(d * 9.6 + off) + .025 * noise.noise(d * 19 + off)
        r += .06 * (abs(noise.noise(d * 3.3 + off * 2)) - .25)
        for c, w in cs:
            a = d.angle(c) / w
            if a < 1.35:
                r -= w * .32 * max(0, 1 - a * a) - w * .1 * math.exp(-((a - 1) / .16) ** 2)
        for c, k in cuts:                       # planar breaks give it a broken-off look
            h = d.dot(c) * r
            if h > k:
                r *= (k + (h - k) * .15) / h
        p = d * r
        return Vector((p.x * stretch[0], p.y * stretch[1], p.z * stretch[2]))

    for lod, sub in ((0, 5), (1, 3), (2, 2)):
        bm = ico(sub)
        for v in bm.verts:
            v.co = shape(v.co.normalized())
        bm.normal_update()
        # cavity shading from local convexity
        cols = []
        for v in bm.verts:
            c = sum((e.other_vert(v).co - v.co).normalized().dot(v.normal) for e in v.link_edges) / len(v.link_edges)
            cols.append((max(0, min(1, .72 - c * 1.8)), max(0, min(1, -c * 3)), noise.noise(v.co * 1.7 + off) * .5 + .5))
        mesh_object(f'{name}_{lod}', bm, 'rock', cols); bm.free()


@prop
def rocks_a():
    rock('rock0', 1, (1, 1.25, .85), .42, 5, 3); rock('rock1', 2, (1.5, .9, .8), .5, 3, 6)


@prop
def rocks_b():
    rock('rock2', 3, (.9, .95, 1.1), .34, 9, 0); rock('rock3', 4, (.75, 1.7, .7), .55, 2, 8)


@prop
def crystals():
    for idx, (n, seed) in enumerate(((13, 5), (7, 9))):
        rng = random.Random(seed)
        bm = bmesh.new(); cols = {}
        for k in range(n):
            big = k < 3
            r = rng.uniform(.16, .26) if big else rng.uniform(.06, .15); L = rng.uniform(1.7, 2.9) if big else rng.uniform(.6, 1.6)
            tilt = rng.uniform(0, .35) if big else rng.uniform(.3, 1.05); a = rng.uniform(0, TAU)
            M = Matrix.Rotation(a, 4, 'Z') @ Matrix.Rotation(tilt, 4, 'X') @ Matrix.Rotation(rng.uniform(0, 1), 4, 'Z')
            rows = []
            for z, s in ((-.3, .8), (L * .3, 1.06), (L * .78, .92)):
                rows.append([bm.verts.new(M @ Vector((r * s * math.cos(TAU * i / 6), r * s * math.sin(TAU * i / 6), z + rng.uniform(-.05, .05) * r))) for i in range(6)])
            tip = bm.verts.new(M @ Vector((r * rng.uniform(-.3, .3), r * rng.uniform(-.3, .3), L)))
            tone = rng.random()
            for i, row in enumerate(rows):
                for v in row:
                    cols[v] = (i / 3, 0, tone)
            cols[tip] = (1, 1, tone)
            for q, w in zip(rows, rows[1:]):
                for i in range(6):
                    bm.faces.new((q[i], q[(i + 1) % 6], w[(i + 1) % 6], w[i]))
            for i in range(6):
                bm.faces.new((rows[-1][i], rows[-1][(i + 1) % 6], tip))
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
        bm.verts.index_update()
        o = mesh_object(f'crystal{idx}', bm, 'crystal', {v.index: c for v, c in cols.items()}, smooth=8); bm.free()


# ------------------------------------------------------------------ the shattered planet
@prop
def shattered():
    rng = random.Random(12)
    seeds = []
    while len(seeds) < 46:
        v = Vector([rng.uniform(-1, 1) for _ in range(3)])
        if .34 < v.length < 1.0 and all((v - s).length > .3 for s in seeds):
            seeds.append(v)
    for i, s in enumerate(seeds):
        bm = ico(5)
        for t in sorted((t for t in seeds if t is not s), key=lambda t: (t - s).length)[:16]:
            n = (t - s).normalized()
            g = bm.verts[:] + bm.edges[:] + bm.faces[:]
            r = bmesh.ops.bisect_plane(bm, geom=g, plane_co=(s + t) / 2, plane_no=n, clear_outer=True)
            ed = [e for e in r['geom_cut'] if isinstance(e, bmesh.types.BMEdge)]
            if ed:
                f = bmesh.ops.contextual_create(bm, geom=ed)['faces']
                for q in f:
                    q.material_index = 1
            if not bm.verts:
                break
        if len(bm.verts) < 12:
            bm.free(); continue
        inner = [f for f in bm.faces if f.material_index == 1]
        bmesh.ops.triangulate(bm, faces=inner)
        for _ in range(4):
            es = [e for e in bm.edges if all(f.material_index == 1 for f in e.link_faces) and e.calc_length() > .09]
            if es:
                bmesh.ops.subdivide_edges(bm, edges=es, cuts=1, use_grid_fill=False)
                bmesh.ops.triangulate(bm, faces=[f for f in bm.faces if len(f.verts) > 3])
        for v in bm.verts:
            if all(f.material_index == 1 for f in v.link_faces):
                v.co += (s - v.co).normalized() * (.05 * noise.noise(v.co * 6) + .035 * noise.noise(v.co * 15) + .02)
        bm.normal_update()
        cen = sum((v.co for v in bm.verts), Vector()) / len(bm.verts)
        push = cen * rng.uniform(.18, .42) + Vector([rng.gauss(0, .03) for _ in range(3)])
        if cen.x > .25:                          # one side is blown much further out
            push += cen * rng.uniform(.3, 1.3) + Vector([rng.gauss(0, .12) for _ in range(3)])
        me = bpy.data.meshes.new(f'chunk{i}')
        for f in bm.faces:
            f.smooth = True
        bm.to_mesh(me); bm.free()
        me.materials.append(bpy.data.materials['rock']); me.materials.append(bpy.data.materials['lava'])
        me.set_sharp_from_angle(angle=math.radians(40))
        o = bpy.data.objects.new(f'chunk{i}', me); bpy.context.scene.collection.objects.link(o)
        o['s'] = json.dumps(dict(c=[round(c, 4) for c in (cen.x, cen.z, -cen.y)], p=[round(c, 4) for c in (push.x, push.z, -push.y)]))


# ------------------------------------------------------------------ built things (metres / 10)
def windows(p, r, y0, y1, rows, per, axis='y', chance=.6, size=.06, center=(0, 0, 0), mat='glow'):
    for j in range(rows):
        y = y0 + (y1 - y0) * (j + .5) / rows
        for k in range(per):
            if p.rng.random() > chance:
                continue
            a = TAU * k / per
            c, s = math.cos(a), math.sin(a)
            if axis == 'z':
                p.box((size * 2.4, size * .6, size), mat=mat, rot=[('Z', math.degrees(a) + 90)], loc=(center[0] + r * c, center[1] + r * s, center[2] + y), bevel=0)
            else:
                p.box((size * .6, size * 2.4, size), mat=mat, rot=[('Y', -math.degrees(a))], loc=(center[0] + r * c, center[1] + y, center[2] + r * s), bevel=0)


@prop
def station():
    """Halo station: spine along Z, two habitat rings, solar wings, docking arms."""
    p = Part('station', bevel=.05, seed=301)
    prof = [(0, -11, 'metal'), (.3, -11, 'metal'), (.3, -9, 'accent'), (1.2, -8.6, 'paint1'), (1.2, -7, 'metal'), (.8, -6.8, 'metal'), (.8, -5.6, 'paint2'), (1.7, -5, 'paint1'), (1.7, -2.8, 'accent'), (1.75, -2.6, 'accent'), (1.75, -2.3, 'paint1'), (1.3, -1.8, 'metal'),
            (1.3, 1.8, 'paint1'), (2.1, 2.4, 'paint1'), (2.4, 3.4, 'paint2'), (2.4, 4.6, 'paint1'), (1.9, 5.6, 'metal'), (.9, 6.0, 'metal'), (.9, 7.2, 'accent'), (.5, 7.6, 'metal'), (.12, 7.8, 'metal'), (.05, 12, 'metal'), (0, 12)]
    p.lathe(prof, seg=36, axis='z')
    for r, y0, y1, n, m in ((1.71, -4.9, -2.9, 6, 36), (2.41, 3.5, 4.5, 4, 48), (1.21, -8.5, -7.1, 4, 26)):
        windows(p, r, y0, y1, n, m, 'z', .55)
    for R, z, t, segs in ((8.5, 0, .8, 24), (5.2, -4, .5, 16)):
        for k in range(segs):
            a = 360 * k / segs
            big = k % 4 != 3
            w = 2 * R * math.sin(math.pi / segs) * (.93 if big else .5)
            A = math.radians(a)
            p.box((t * (1.5 if big else .9), w, t * (1.25 if big else .8)), mat=('paint1' if k % 2 else 'paint2') if big else 'metal', rot=[('Z', a)], loc=(R * math.cos(A), R * math.sin(A), z), bevel=.07)
            if big:
                for q in range(9):
                    for h in (-.26, 0, .26):
                        if p.rng.random() < .6:
                            for side in (1, -1):
                                o = (t * .75 + .005) * side
                                u = (q - 4) / 9 * w * .9
                                p.box((.03, w * .05, t * .12), mat='glow', rot=[('Z', a)], loc=((R + o) * math.cos(A) - u * math.sin(A), (R + o) * math.sin(A) + u * math.cos(A), z + h * t), bevel=0)
                if k % 8 == 1:
                    p.box((t * .9, w * .5, .5), mat='accent', rot=[('Z', a)], loc=(R * math.cos(A), R * math.sin(A), z + t * .7), bevel=.06)
        p.torus(R, .13, (0, 0, z + t * .75), 'metal', segs * 3, 8, axis='z'); p.torus(R, .13, (0, 0, z - t * .75), 'metal', segs * 3, 8, axis='z')
        for k in range(4):
            A = TAU * k / 4 + (.4 if R < 6 else 0); c, s = math.cos(A), math.sin(A)
            p.pipe([(1.2 * c, 1.2 * s, z), ((R - t * .7) * c, (R - t * .7) * s, z)], .26, 'paint1', seg=12)
            for d in (.42, -.42):
                p.pipe([(1.2 * c, 1.2 * s, z + d), ((R - t * .7) * c, (R - t * .7) * s, z + d * .5)], .06, 'metal')
            for i in range(6):
                rr = 1.8 + i * (R - 3) / 5; p.light((rr * c, rr * s, z + .3), .07)
    for s in (1, -1):
        p.pipe([(0, 0, 6.6), (s * 13, 0, 6.6)], .13, 'metal', seg=10)
        for k in range(5):
            x = s * (3.6 + 2.15 * k)
            for d in (1, -1):
                p.box((1.95, 3.8, .06), (x, d * 2.2, 6.6), 'solar', bevel=.01); p.box((2.05, .1, .12), (x, d * 4.14, 6.6), 'metal', bevel=.02)
                p.box((.08, 3.9, .12), (x + 1, d * 2.2, 6.6), 'metal', bevel=.02)
    for k in range(3):
        A = TAU * k / 3 + .5; c, s = math.cos(A), math.sin(A)
        p.pipe([(1 * c, 1 * s, -7.8), (4.6 * c, 4.6 * s, -9.2)], .24, 'metal', seg=12)
        p.cyl(.7, .8, (4.6 * c, 4.6 * s, -9.4), 'paint2', axis='z', r2=.55, seg=22); p.torus(.6, .06, (4.6 * c, 4.6 * s, -9.85), 'glow', 30, 6, axis='z')
    p.done(ao_dist=5, rays=16)


@prop
def gate():
    """An old ring somebody left behind. Flying through it is good for you."""
    p = Part('gate', bevel=.05, seed=307)
    N = 18; R = 10
    for k in range(N):
        a = 360 * k / N; A = math.radians(a); c, s = math.cos(A), math.sin(A)
        w = 2 * R * math.sin(math.pi / N) * .96
        big = k % 3 == 0
        H = [(0, 1), (.5, .95), (1, .3), (.86, -.8), (0, -1)]
        d = 1.0 if big else .72
        rings = [(-w / 2, poly(H, d * .8, d)), (-w * .36, poly(H, d * .95, d * 1.15)), (w * .36, poly(H, d * .95, d * 1.15)), (w / 2, poly(H, d * .8, d))]
        p.loft(rings, lambda cc, n: 'paint2' if n.z < -.3 else 'paint1', rot=[('X', 90), ('Z', 90), ('Y', -a)] if False else [('Y', 90), ('Z', 90), ('Y', -a)], loc=(R * c, 0, R * s), plates=dict(chance=.5, depth=.06, inset=.1, alt='metal', alt_chance=.4))
        for q in (-.3, 0, .3):
            p.box((.1, .1, w * .18), mat='glow', rot=[('Y', -a)], loc=((R - d * 1.04) * c - q * w * s * -1 * -1, 0, (R - d * 1.04) * s + q * w * c), bevel=0)
        for q in (1, -1):
            p.box((.5, .06, w * .5), mat='glow', rot=[('Y', -a)], loc=(R * c, q * d * .93, R * s), bevel=0)
        if big:
            p.loft([(0, ell(8, .7, .7, n=2.4)), (1.4, ell(8, .5, .4, n=2.4)), (4.2 if k % 6 == 0 else 2.6, ell(8, .04, .04))], 'paint2', axis='x', rot=[('Y', -a)], loc=((R + .7) * c, 0, (R + .7) * s))
    p.done(ao_dist=3, rays=16)


@prop
def derelict():
    """Generation ship, long dead: bow and stern still plated, ribs showing in between."""
    p = Part('derelict', bevel=.05, seed=311)
    H = [(0, 1), (.5, .96), (.82, .6), (1, 0), (.8, -.6), (.44, -.9), (0, -.9)]
    p.loft([(y, poly(H, w, h)) for y, w, h in ((6, 2.3, 1.7), (9, 2.1, 1.5), (13, 1.3, 1), (15.5, .4, .4))], 'paint1', plates=dict(chance=.6, depth=.09, inset=.15, alt='metal', alt_chance=.4), caps=(False, True))
    p.loft([(y, poly(H, w, h)) for y, w, h in ((-14, 1.9, 1.7), (-12, 2.6, 2.1), (-8, 2.7, 2.1), (-5, 2.5, 1.9))], 'paint1', plates=dict(chance=.6, depth=.09, inset=.15, alt='metal', alt_chance=.4), caps=(True, False))
    for k in range(9):
        y = -4.2 + 1.2 * k; w, h = 2.5, 1.85
        ring = [(x * w * (1 + p.rng.uniform(-.04, .04)), y + p.rng.uniform(-.1, .1), z * h) for x, z in poly(H, 1, 1)]
        n = len(ring); a = p.rng.randrange(n); m = n if k in (0, 8) else p.rng.randrange(6, n)
        p.pipe([ring[(a + i) % n] for i in range(m + 1)], .11, 'metal', seg=6)
    p.pipe([(0, -6, -.4), (.1, 0, -.5), (0, 7, -.3)], .3, 'dark', seg=10); p.pipe([(1.2, -6, .6), (1.4, -1, .5), (1.9, 2.4, 1.2)], .08); p.pipe([(-1.4, 7, .6), (-1.5, 3, .7), (-2.4, 0, 1.6)], .08)
    for k in range(5):
        p.box((1.6, .9, .05), mat='paint1', rot=[('X', p.rng.uniform(0, 180)), ('Z', p.rng.uniform(0, 180))], loc=(p.rng.uniform(-4, 4), p.rng.uniform(-3, 5), p.rng.uniform(-3, 3)))
    for x in (-1, 1):
        for z in (-.7, .8):
            bellp = [(.4, -13.8, 'metal'), (.6, -14.6, 'metal'), (.85, -15.6, 'dark'), (.8, -15.6, 'dark'), (.5, -14.4, 'dark'), (0, -14.2)]
            p.lathe(bellp, (x, 0, z), 26)
    p.box((1.4, 3, .9), (0, -9, 2.3), 'paint2', taper=(.7, .7)); p.box((.9, 1.4, .7), (0, -9.4, 3), 'paint1')
    for k in range(40):
        y = p.rng.uniform(-11.5, -5.5); p.light((p.rng.choice((-1, 1)) * 2.55, y, p.rng.uniform(-.5, .5)), .1, (.5, 2, 1)) if p.rng.random() < .3 else None
    p.done(ao_dist=4, rays=16)


@prop
def ringmod():
    """One segment of an orbital ring. The game places a few hundred in a circle round a planet. Runs along Y."""
    p = Part('ringmod', bevel=.02, seed=313)
    p.box((1.5, 1.98, .34), (0, 0, 0), 'paint1', bevel=.05); p.box((1.1, 1.9, .22), (0, 0, .26), 'paint2', bevel=.04); p.box((.5, 1.98, .3), (0, 0, -.3), 'metal', bevel=.04)
    for x in (-.82, .82):
        p.box((.16, 1.98, .7), (x, 0, 0), 'metal', bevel=.03)
        for k in range(6):
            p.box((.03, .16, .07), (x * 1.1, -.8 + .32 * k, .1), 'glow', bevel=0)
    for k in range(3):
        p.box((.5, .3, .3 + .25 * (k == 1)), (-.2 + .2 * k, -.6 + .6 * k, .5), 'paint1', bevel=.03)
        for j in range(3):
            p.light((-.2 + .2 * k, -.44 + .6 * k, .42 + .12 * j), .05, (4, .6, .6))
    p.greeble((-.5, .5, -.9, .9, .36), 14, size=(.08, .3), h=(.04, .2)); p.box((.12, 1.96, .06), (0, 0, -.47), 'glow', bevel=0)
    p.done(ao_dist=1.5, rays=16)


@prop
def dock():
    """The cradle under your ship in the hangar. Axis up, about 9 across."""
    p = Part('dock', bevel=.04, seed=317)
    p.lathe([(5.6, -.3, 'metal'), (6.0, -.24, 'paint1'), (6.1, 0, 'accent'), (6.0, .1, 'metal'), (5.7, .12, 'dark'), (5.5, .06, 'metal'), (5.4, -.1, 'metal')], seg=96, axis='z', closed=True)
    p.torus(5.75, .035, (0, 0, .14), 'glow', 96, 6, axis='z'); p.torus(4.3, .05, (0, 0, -.1), 'metal', 80, 8, axis='z')
    for k in range(6):
        A = TAU * k / 6; c, s = math.cos(A), math.sin(A)
        p.pipe([(1.6 * c, 1.6 * s, -.5), (5.6 * c, 5.6 * s, -.12)], .13, 'paint2', seg=8)
        p.box((.8, .5, .3), mat='paint1', rot=[('Z', math.degrees(A))], loc=(6.05 * c, 6.05 * s, -.05)); p.box((.05, .3, .1), mat='glow', rot=[('Z', math.degrees(A))], loc=(6.47 * c, 6.47 * s, -.02), bevel=0)
    p.lathe([(0, -1.0, 'metal'), (.7, -1.0, 'metal'), (1.1, -.7, 'paint1'), (1.7, -.5, 'metal'), (1.6, -.34, 'dark'), (0, -.34)], seg=36, axis='z'); p.torus(1.3, .04, (0, 0, -.32), 'glow', 48, 6, axis='z')
    p.done(ao_dist=2, rays=20)


# ------------------------------------------------------------------ living things (surface detail is in the shader)
@prop
def creatures():
    # void ray: wing amount is stored in colour R so the shader can flap it, body length in G
    bm = bmesh.new(); W, L = 40, 26; rows = []; cols = []
    for i in range(W + 1):
        u = i / W * 2 - 1; a = abs(u); row = []
        for j in range(L + 1):
            v = j / L
            chord = (1 - a ** 1.6) ** .75 * 1.5 + .02
            lead = .75 - 1.0 * a ** 1.5 + .35 * math.exp(-((a - .16) / .07) ** 2)
            y = lead - chord * v
            t = .3 * (1 - a) ** 2.2 * math.sin(math.pi * min(1, v ** .6)) ** .8 + .012
            row.append((Vector((u * 2.3, y, 0)), t, a, v))
        rows.append(row)
    vt = [[bm.verts.new(p + Vector((0, 0, t))) for p, t, a, v in r] for r in rows]
    vb = [[bm.verts.new(p - Vector((0, 0, t * .55))) for p, t, a, v in r] for r in rows]
    for r in rows:
        cols += [(a, v, 1) for p, t, a, v in r]
    for r in rows:
        cols += [(a, v, 0) for p, t, a, v in r]
    for i in range(W):
        for j in range(L):
            bm.faces.new((vt[i][j], vt[i][j + 1], vt[i + 1][j + 1], vt[i + 1][j])); bm.faces.new((vb[i][j], vb[i + 1][j], vb[i + 1][j + 1], vb[i][j + 1]))
        for j in (0, L):
            q = (vt[i][j], vt[i + 1][j], vb[i + 1][j], vb[i][j]); bm.faces.new(q if j == 0 else q[::-1])
    n0 = len(cols)
    ring = []
    for k in range(25):                          # tail
        t = k / 24; r = .05 * (1 - t) + .004
        ring.append([bm.verts.new((r * math.cos(TAU * q / 8), -.7 - 3.0 * t, r * math.sin(TAU * q / 8))) for q in range(8)]); cols += [(0, 1 + t * 2, .5)] * 8
    for a, b in zip(ring, ring[1:]):
        for q in range(8):
            bm.faces.new((a[q], b[q], b[(q + 1) % 8], a[(q + 1) % 8]))
    cols = [(min(1, a), min(1, b / 3), c) for a, b, c in cols]
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); bm.verts.index_update()
    mesh_object('ray', bm, 'crystal', dict(enumerate(cols))); bm.free()

    # star whale
    bm = bmesh.new(); N, S = 60, 28; rows = []; cols = {}
    def body(t):
        w = (.02 + 1.0 * math.sin(math.pi * min(1, t * 1.02) ** .62) ** .9 * (1 - .82 * max(0, t - .35) / .65))
        return w
    for i in range(N + 1):
        t = i / N; y = 3.4 - 7.4 * t; w = max(.015, body(t)); row = []
        for k in range(S):
            a = TAU * k / S; c, s = math.cos(a), math.sin(a)
            z = s * w * (.92 if s > 0 else .8 + .15 * math.sin(math.pi * min(1, t * 2.2)))
            v = bm.verts.new((c * w * .95, y, z + .1 * math.sin(t * 3))); cols[v] = (0, t, s * .5 + .5); row.append(v)
        rows.append(row)
    for a, b in zip(rows, rows[1:]):
        for k in range(S):
            bm.faces.new((a[k], b[k], b[(k + 1) % S], a[(k + 1) % S]))
    bm.faces.new(rows[0]); bm.faces.new(rows[-1][::-1])

    def fin(st, body_t, flap):
        rr = []
        for x, le, ch, z, th in st:
            q = [bm.verts.new((x, le - ch * u, z + th * w)) for u, w in ((0, 0), (.12, .7), (.4, 1), (.8, .4), (1, 0), (.8, -.4), (.4, -1), (.12, -.7))]
            for v in q:
                cols[v] = (min(1, abs(x) * flap), body_t, .8)
            rr.append(q)
        for a, b in zip(rr, rr[1:]):
            for k in range(8):
                bm.faces.new((a[k], b[k], b[(k + 1) % 8], a[(k + 1) % 8]))
        bm.faces.new(rr[-1])
    for s in (1, -1):
        fin([(s * (.6 + 2.6 * t), 1.1 - 1.7 * t ** 1.2, .95 * (1 - t) ** .6 + .05, -.35 - .5 * t, .1 * (1 - t) + .01) for t in [i / 10 for i in range(11)]], .36, .32)
        fin([(s * (0 + 1.5 * t), -3.55 - .9 * t ** 1.3 + .2 * math.sin(math.pi * t), .8 * (1 - t) ** .7 + .04, .06, .06 * (1 - t) + .008) for t in [i / 10 for i in range(11)]], .97, .1)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); bm.verts.index_update()
    mesh_object('whale', bm, 'crystal', {v.index: c for v, c in cols.items()}); bm.free()


if __name__ == '__main__':
    run(PROPS, sys.argv[1])
