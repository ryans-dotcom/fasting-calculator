"""Small hard-surface modelling kit on top of Blender's bmesh.

Every ship part is a Part: a pile of separately bevelled solids, joined, then given
  * UVs in metres (so the hull-panel texture has the same scale everywhere)
  * a colour attribute: R = ambient occlusion, G = edge wear, B = random tone per solid
Material slots carry the meaning (paint1, accent, glow ...); the game supplies the real materials.
Forward is +Y in Blender, which becomes -Z in the game.
"""
import bpy, bmesh, math, random
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree

MATS = ['paint1', 'paint2', 'accent', 'metal', 'dark', 'glass', 'glow', 'engine', 'solar', 'rock', 'lava', 'crystal']
TAU = math.tau


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    for m in MATS:
        bpy.data.materials.new(m)


def spow(v, e):
    return math.copysign(abs(v) ** e, v)


def ell(seg, w, ht, hb=None, n=2.0, z=0.0, x=0.0):
    """Superellipse ring in the XZ plane. n=2 is an ellipse, larger is boxier."""
    hb = ht if hb is None else hb
    out = []
    for i in range(seg):
        a = TAU * i / seg - math.pi / 2
        c, s = math.cos(a), math.sin(a)
        out.append((x + w * spow(c, 2 / n), z + (ht if s > 0 else hb) * spow(s, 2 / n)))
    return out


def poly(half, w=1.0, h=1.0, z=0.0, x=0.0):
    """Mirror a half outline (top centre -> right -> bottom centre) into a closed faceted ring."""
    right = [(px * w + x, pz * h + z) for px, pz in half]
    left = [(-px * w + x, pz * h + z) for px, pz in reversed(half) if px > 1e-6]
    ring = right + left
    return list(reversed(ring))


class Part:
    def __init__(self, name, bevel=0.018, seed=1):
        self.name, self.bevel = name, bevel
        self.rng = random.Random(seed)
        self.bm = bmesh.new()
        self.uv = self.bm.loops.layers.uv.new('UVMap')
        self.wear = self.bm.faces.layers.float.new('wear')
        self.tone = self.bm.faces.layers.float.new('tone')
        self.props = {}

    # ---- joining -------------------------------------------------------
    def _add(self, bm, mat, bevel=None, angle=26, segs=1, loc=None, rot=None, scale=None, uvs=False, tone=None, mirror=False):
        """Bevel the sharp edges of a finished solid, then merge it into the part."""
        bev = self.bevel if bevel is None else bevel
        wear = bm.faces.layers.float.get('wear') or bm.faces.layers.float.new('wear')
        ton = bm.faces.layers.float.get('tone') or bm.faces.layers.float.new('tone')
        uv = bm.loops.layers.uv.get('UVMap') or bm.loops.layers.uv.new('UVMap')
        if mat is not None:
            for f in bm.faces:
                f.normal_update()
            for f in bm.faces:
                m = mat(f.calc_center_median(), f.normal) if callable(mat) else mat
                f.material_index = MATS.index(m)
        if bev:
            bm.normal_update()
            edges = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0) > math.radians(angle)]
            if edges:
                r = bmesh.ops.bevel(bm, geom=edges, offset=bev, offset_type='OFFSET', segments=segs, profile=0.6,
                                    affect='EDGES', clamp_overlap=True, material=-1)
                for f in r['faces']:
                    f[wear] = 1.0
        t = self.rng.random() if tone is None else tone
        for f in bm.faces:
            f[ton] = t
        M = Matrix.Identity(4)
        if scale is not None:
            M = Matrix.Diagonal((*((scale,) * 3 if isinstance(scale, (int, float)) else scale), 1)) @ M
        if rot is not None:
            for ax, d in rot:
                M = Matrix.Rotation(math.radians(d), 4, ax) @ M
        if loc is not None:
            M = Matrix.Translation(loc) @ M
        bm.transform(M)
        if M.determinant() < 0:
            bmesh.ops.reverse_faces(bm, faces=bm.faces[:])
        bm.normal_update()
        if not uvs:
            for f in bm.faces:
                n = f.normal
                ax = max(range(3), key=lambda i: abs(n[i]))
                for l in f.loops:
                    c = l.vert.co
                    l[uv].uv = ((c.y, c.z), (c.x, c.z), (c.x, c.y))[ax]
        me = bpy.data.meshes.new('t')
        bm.to_mesh(me)
        self.bm.from_mesh(me)
        if mirror:
            b2 = bmesh.new(); b2.from_mesh(me)
            b2.transform(Matrix.Diagonal((-1, 1, 1, 1)))
            bmesh.ops.reverse_faces(b2, faces=b2.faces[:])
            me2 = bpy.data.meshes.new('t2'); b2.to_mesh(me2); self.bm.from_mesh(me2)
            bpy.data.meshes.remove(me2); b2.free()
        bpy.data.meshes.remove(me)
        bm.free()
        return self

    # ---- solids --------------------------------------------------------
    def loft(self, rings, mat='paint1', caps=(True, True), axis='y', **kw):
        """rings: [(position along axis, [(a, b), ...]), ...] all with the same point count."""
        bm = bmesh.new()
        uv = bm.loops.layers.uv.new('UVMap')
        rows = []
        for pos, pts in rings:
            if axis == 'y':
                rows.append([bm.verts.new((x, pos, z)) for x, z in pts])
            else:
                rows.append([bm.verts.new((pos, x, z)) for x, z in pts])
        n = len(rows[0])
        ref = max(rings, key=lambda r: sum(math.dist(r[1][i], r[1][i - 1]) for i in range(n)))[1]
        arc = [0.0]
        for i in range(n):
            arc.append(arc[-1] + math.dist(ref[i], ref[(i + 1) % n]))
        for r in range(len(rows) - 1):
            for i in range(n):
                j = (i + 1) % n
                vs = (rows[r][i], rows[r][j], rows[r + 1][j], rows[r + 1][i])
                if len({tuple(round(c, 5) for c in v.co) for v in vs}) < 3:
                    continue
                f = bm.faces.new(vs)
                for l, u, v in zip(f.loops, (arc[i], arc[i + 1], arc[i + 1], arc[i]),
                                   (rings[r][0], rings[r][0], rings[r + 1][0], rings[r + 1][0])):
                    l[uv].uv = (u, v)
        for k, (cap, row) in enumerate(zip(caps, (rows[0], rows[-1]))):
            if cap:
                f = bm.faces.new(row if k else list(reversed(row)))
                for l in f.loops:
                    l[uv].uv = (l.vert.co.x, l.vert.co.z)
        bmesh.ops.remove_doubles(bm, verts=bm.verts[:], dist=1e-4)
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
        plates = kw.pop('plates', None)
        kw.setdefault('uvs', True)
        if plates:
            self._plates(bm, mat, **plates)
            mat = None
        return self._add(bm, mat, **kw)

    def _plates(self, bm, mat, chance=0.4, inset=0.045, depth=0.03, where=None, min_area=0.05, alt=None, alt_chance=0.0):
        """Raise or recess random faces so big surfaces read as plated armour."""
        for f in bm.faces:
            f.normal_update()
            m = mat(f.calc_center_median(), f.normal) if callable(mat) else mat
            f.material_index = MATS.index(m)
        pick = [f for f in bm.faces if len(f.verts) == 4 and f.calc_area() > min_area and self.rng.random() < chance
                and (where is None or where(f.calc_center_median(), f.normal))]
        for f in pick:
            mi = f.material_index
            t = min(inset, math.sqrt(f.calc_area()) * 0.18)
            d = depth if self.rng.random() < 0.6 else -depth * 0.8
            bmesh.ops.inset_individual(bm, faces=[f], thickness=t * 0.6, depth=0)
            bmesh.ops.inset_individual(bm, faces=[f], thickness=t * 0.4, depth=d)
            f.material_index = MATS.index(alt) if alt and self.rng.random() < alt_chance else mi

    def box(self, size, pos=(0, 0, 0), mat='paint1', taper=None, shear=None, **kw):
        """size=(x,y,z). taper=(x,z) shrinks the +Y end; shear=(x,z) shifts it."""
        bm = bmesh.new()
        bmesh.ops.create_cube(bm, size=1.0)
        for v in bm.verts:
            v.co = Vector((v.co.x * size[0], v.co.y * size[1], v.co.z * size[2]))
            if v.co.y > 0:
                if taper:
                    v.co.x *= taper[0]; v.co.z *= taper[1]
                if shear:
                    v.co.x += shear[0]; v.co.z += shear[1]
        kw.setdefault('bevel', min(self.bevel, min(size) * 0.22))
        kw.setdefault('loc', pos)
        return self._add(bm, mat, **kw)

    def lathe(self, prof, pos=(0, 0, 0), seg=28, mat='metal', axis='y', closed=False, arc=None, **kw):
        """prof: [(radius, along)] or [(radius, along, mat)] - the material applies to the band after the point."""
        bm = bmesh.new()
        uv = bm.loops.layers.uv.new('UVMap')
        full = arc is None
        a0, a1 = (0, TAU) if full else (math.radians(arc[0]), math.radians(arc[1]))
        cols = seg if full else seg + 1
        rows = []
        for p in prof:
            r, y = p[0], p[1]
            if r < 1e-5:
                rows.append([bm.verts.new((0, y, 0))] * cols)
            else:
                rows.append([bm.verts.new((r * math.cos(a0 + (a1 - a0) * i / seg), y, r * math.sin(a0 + (a1 - a0) * i / seg))) for i in range(cols)])
        length = 0
        n = len(rows)
        for k in range(n if closed else n - 1):
            A, B = rows[k], rows[(k + 1) % n]
            pa, pb = prof[k], prof[(k + 1) % n]
            step = math.dist(pa[:2], pb[:2])
            m = pa[2] if len(pa) > 2 else mat
            for i in range(seg):
                j = (i + 1) % cols
                vs = []
                for v in (A[i], A[j], B[j], B[i]):
                    if v not in vs:
                        vs.append(v)
                if len(vs) < 3:
                    continue
                f = bm.faces.new(vs)
                f.material_index = MATS.index(m)
                R = max(pa[0], pb[0]) * (a1 - a0)
                for l in f.loops:
                    first = l.vert is A[i] or l.vert is A[j]
                    right = l.vert is A[j] or l.vert is B[j]
                    l[uv].uv = (R * (i + (1 if right else 0)) / seg, length + (0 if first else step))
            length += step
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
        if axis == 'z':
            bm.transform(Matrix.Rotation(math.radians(90), 4, 'X'))
        if axis == 'x':
            bm.transform(Matrix.Rotation(math.radians(-90), 4, 'Z'))
        kw.setdefault('uvs', True)
        kw.setdefault('loc', pos)
        return self._add(bm, None, **kw)

    def cyl(self, r, h, pos=(0, 0, 0), mat='metal', r2=None, seg=20, axis='y', **kw):
        r2 = r if r2 is None else r2
        return self.lathe([(0, -h / 2), (r, -h / 2), (r2, h / 2), (0, h / 2)], pos, seg, mat, axis, **kw)

    def torus(self, R, r, pos=(0, 0, 0), mat='metal', seg=48, sides=12, axis='y', squash=1.0, bands=None, **kw):
        prof = []
        for i in range(sides):
            a = TAU * i / sides
            prof.append((R + r * math.cos(a), r * squash * math.sin(a), bands(i) if bands else mat))
        kw.setdefault('bevel', 0)
        return self.lathe(prof, pos, seg, mat, axis, closed=True, **kw)

    def ball(self, r, pos=(0, 0, 0), mat='glass', seg=24, rows=14, scale=None, cut=None, **kw):
        lo, hi = cut or (-90, 90)
        prof = []
        for i in range(rows + 1):
            a = math.radians(lo + (hi - lo) * i / rows)
            prof.append((max(0, r * math.cos(a)) if abs(math.cos(a)) > 1e-4 else 0, r * math.sin(a)))
        kw.setdefault('bevel', 0)
        return self.lathe(prof, pos, seg, mat, scale=scale, **kw)

    def pipe(self, pts, r=0.04, mat='metal', seg=8, **kw):
        pts = [Vector(p) for p in pts]
        bm = bmesh.new()
        rows = []
        up = Vector((0.13, 0.21, 0.97)).normalized()
        for i, p in enumerate(pts):
            d = (pts[min(i + 1, len(pts) - 1)] - pts[max(i - 1, 0)]).normalized()
            s = d.cross(up).normalized(); u = s.cross(d)
            rows.append([bm.verts.new(p + (s * math.cos(TAU * k / seg) + u * math.sin(TAU * k / seg)) * r) for k in range(seg)])
        for a, b in zip(rows, rows[1:]):
            for k in range(seg):
                bm.faces.new((a[k], a[(k + 1) % seg], b[(k + 1) % seg], b[k]))
        bm.faces.new(rows[0]); bm.faces.new(rows[-1])
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
        kw.setdefault('bevel', 0)
        return self._add(bm, mat, **kw)

    def wing(self, stations, mat='paint1', edge='accent', prof=None, **kw):
        """stations: [(x, leading-edge y, chord, z, thickness)]. The leading strip takes the edge colour."""
        prof = prof or [(0, 0), (.05, .55), (.16, .9), (.38, 1), (.7, .72), (.97, .16), (1, 0), (.97, -.16), (.7, -.6), (.38, -.8), (.16, -.7), (.05, -.45)]
        rings = [(x, [(le - c * u, z + t * 0.5 * v) for u, v in prof]) for x, le, c, z, t in stations]
        bm = bmesh.new()
        uv = bm.loops.layers.uv.new('UVMap')
        rows = [[bm.verts.new((x, y, z)) for y, z in pts] for x, pts in rings]
        n = len(prof)
        for r in range(len(rows) - 1):
            for i in range(n):
                j = (i + 1) % n
                f = bm.faces.new((rows[r][i], rows[r][j], rows[r + 1][j], rows[r + 1][i]))
                lead = i in (0, 1, n - 1, n - 2)
                m = edge if (lead and edge) else (mat(f.calc_center_median(), Vector((0, 0, 1 if i < n / 2 else -1))) if callable(mat) else mat)
                f.material_index = MATS.index(m)
                for l in f.loops:
                    l[uv].uv = (l.vert.co.x, l.vert.co.y)
        for row in (rows[0], rows[-1]):
            f = bm.faces.new(row)
            f.material_index = MATS.index(mat if isinstance(mat, str) else 'paint1')
            for l in f.loops:
                l[uv].uv = (l.vert.co.y, l.vert.co.z)
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
        plates = kw.pop('plates', None)
        if plates:
            top = [f for f in bm.faces if len(f.verts) == 4 and f.calc_area() > 0.12 and f.material_index != MATS.index(edge or 'accent') and self.rng.random() < plates]
            for f in top:
                bmesh.ops.inset_individual(bm, faces=[f], thickness=0.035, depth=0)
                bmesh.ops.inset_individual(bm, faces=[f], thickness=0.018, depth=-0.014)
        kw.setdefault('angle', 34)
        return self._add(bm, None, uvs=True, **kw)

    def greeble(self, box, n, size=(0.06, 0.22), mats=('metal', 'dark', 'metal'), up='z', h=(0.03, 0.1), **kw):
        """Scatter small machinery blocks over a rectangle: box=(x0,x1,y0,y1,level)."""
        x0, x1, y0, y1, lv = box
        for _ in range(n):
            a, b = self.rng.uniform(*size), self.rng.uniform(*size)
            hh = self.rng.uniform(*h)
            x, y = self.rng.uniform(x0 + a / 2, x1 - a / 2), self.rng.uniform(y0 + b / 2, y1 - b / 2)
            m = self.rng.choice(mats)
            if self.rng.random() < 0.22:
                self.cyl(min(a, b) * 0.45, hh, (x, y, lv + hh / 2 - .01), m, axis='z', seg=10, bevel=0.006, **kw)
            else:
                self.box((a, b, hh), (x, y, lv + hh / 2 - .01), m, bevel=0.008, **kw)
        return self

    def light(self, loc, size=0.05, stretch=(1, 1, 1), mat='glow', **kw):
        return self.box((size * stretch[0], size * stretch[1], size * stretch[2]), loc, mat, bevel=size * 0.12, **kw)

    # ---- finish --------------------------------------------------------
    def done(self, smooth=32, ao=True, ao_dist=1.4, rays=32):
        me = bpy.data.meshes.new(self.name)
        bmesh.ops.dissolve_degenerate(self.bm, dist=1e-5, edges=self.bm.edges[:])
        bmesh.ops.triangulate(self.bm, faces=[f for f in self.bm.faces if len(f.verts) > 4])
        self.bm.normal_update()
        for f in self.bm.faces:
            f.smooth = True
        tree = BVHTree.FromBMesh(self.bm) if ao else None
        self.bm.to_mesh(me)
        for m in MATS:
            me.materials.append(bpy.data.materials[m])
        me.set_sharp_from_angle(angle=math.radians(smooth))
        obj = bpy.data.objects.new(self.name, me)
        bpy.context.scene.collection.objects.link(obj)
        for k, v in self.props.items():
            obj[k] = v
        mod = obj.modifiers.new('wn', 'WEIGHTED_NORMAL'); mod.keep_sharp = True; mod.weight = 80
        col = me.color_attributes.new('Color', 'BYTE_COLOR', 'CORNER')
        wear = me.attributes['wear'].data; tone = me.attributes['tone'].data
        occ = {}
        dirs = []
        for i in range(rays):
            z = 1 - (i + 0.5) / rays; a = i * 2.399963; r = math.sqrt(1 - z * z)
            dirs.append(Vector((r * math.cos(a), r * math.sin(a), z)))
        for p in me.polygons:
            t = tone[p.index].value
            for li in p.loop_indices:
                vi = me.loops[li].vertex_index
                if tree:
                    n = me.vertices[vi].normal
                    if vi not in occ:
                        q = n.to_track_quat('Z', 'Y'); o = me.vertices[vi].co + n * 0.012
                        hit = 0.0; tot = 0.0
                        for d in dirs:
                            w = d.z
                            tot += w
                            h = tree.ray_cast(o, q @ d, ao_dist)
                            if h[0] is not None:
                                hit += w * (1 - h[3] / ao_dist) ** 0.6
                        occ[vi] = 1 - hit / tot
                    a = occ[vi]
                else:
                    a = 1.0
                col.data[li].color = (a, wear[p.index].value, t, 1)
        me.attributes.remove(me.attributes['wear']); me.attributes.remove(me.attributes['tone'])
        for l in me.uv_layers['UVMap'].data:      # stored as metres/32 + 0.5 so the packer can quantise it
            l.uv = (l.uv[0] / 32 + .5, l.uv[1] / 32 + .5)
        self.bm.free()
        return obj


def export(path):
    bpy.ops.preferences.addon_enable(module='io_scene_gltf2')
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', export_apply=True, export_extras=True, export_yup=True,
                              export_normals=True, export_texcoords=True, export_materials='EXPORT', export_vertex_color='ACTIVE',
                              export_animations=False, export_cameras=False, export_lights=False)


def run(parts, out):
    """Build this process's share of the parts. SHARD=i/n splits the work, ONLY=a,b builds just those."""
    import os, time
    only = os.environ.get('ONLY'); i, n = map(int, os.environ.get('SHARD', '0/1').split('/'))
    reset()
    todo = [f for f in parts if f.__name__ in only.split(',')] if only else parts[i::n]
    for f in todo:
        t = time.time(); f()
        print(f'{f.__name__:20s} {time.time() - t:5.1f}s', flush=True)
    export(out)
