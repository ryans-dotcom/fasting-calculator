// The two worlds: their shape, and everything that grows in them. Each is built once, in slices that are reused every lap.
import * as T from 'three'
import ART from './atlas.json'
import shapes from './shapes.json'
import { AIR, LAP, SHOW, U, foliage, nature, openAt, place } from './look.js'

const { seeded, lerp, clamp, TAU } = kit
export const SLICE = 40, SLICES = LAP / SLICE
let atlas = ART.plants
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z)
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t) }
const wave = (n, s, o = 0) => Math.sin((TAU * n * s) / LAP + o)

// ---- Shape of the land, as functions of the distance flown (s) and the sideways position (x) ----
const hash = (a, b) => { const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return n - Math.floor(n) }
const noise = (x, s, cell) => {
  const n = Math.round(LAP / cell), u = x / cell, v = (((s % LAP) + LAP) % LAP) / cell, i = Math.floor(u), j = Math.floor(v)
  const f = u - i, g = v - j, a = f * f * (3 - 2 * f), b = g * g * (3 - 2 * g), k = (p, q) => hash(p, (j + q) % n)
  return lerp(lerp(k(i, 0), k(i + 1, 0), a), lerp(k(i, 1), k(i + 1, 1), a), b)
}
/** River forest opening onto a mountain lake. */
const HOLLOW = {
  path: (s) => 8.5 * wave(3, s) + 2.6 * wave(8, s, 1.3),
  river: (s) => HOLLOW.path(s) + lerp(2.3 * wave(7, s, 0.6), 0, openAt(s)),
  bankL: (s) => lerp(4.5 + 1.1 * wave(11, s, 2), 44 + 13 * wave(5, s, 1), openAt(s)),
  bankR: (s) => lerp(4.3 + 1.2 * wave(13, s), Math.max(5.5, 25 + 21 * wave(9, s, 2.2)), openAt(s)),
  ground(x, s) {
    const e = shore(x, s), o = openAt(s)
    if (e < 0) { const d = x - river(s), k = lerp(1.7, 8, o); return -lerp(1.5, 5.8, o) * (1 - Math.exp(-(d + bankL(s)) / k)) * (1 - Math.exp(-(bankR(s) - d) / k)) + 0.04 + (noise(x, s, 4) - 0.5) * 0.5 * smooth(0, -3, e) }
    const n = noise(x, s, 8) * 0.7 + noise(x, s, 4) * 0.3, left = x < river(s)
    const wood = 1.15 * (1 - Math.exp(-e / 1.9)) + e * 0.045 + n * 1.3 * smooth(0, 6, e) + smooth(26, 95, e) * 20 * (0.6 + noise(x, s, 48))
    const lake = 0.7 * (1 - Math.exp(-e / 3)) + e * 0.028 + n * 1.1 * smooth(0, 8, e) + smooth(left ? 26 : 60, 170, e) * (left ? 26 : 17) * (0.45 + noise(x, s, 60))
    return lerp(wood, lake, o) + 0.04
  },
}
/** Warm shallows winding between palm beaches, with the open sea off to the right in places. */
const LAGOON = {
  path: (s) => 7 * wave(2, s) + 3 * wave(5, s, 1.1),
  river: (s) => LAGOON.path(s),
  bankL: (s) => Math.max(8, 17 + 8 * wave(4, s, 0.5) + 5 * wave(9, s)),
  bankR: (s) => Math.max(8, 15 + 7 * wave(5, s, 2) + 4 * wave(11, s, 1)) + 210 * Math.pow(Math.max(0, wave(2, s, 2.2)), 1.6),
  ground(x, s) {
    const e = shore(x, s)
    if (e < 0) { const d = x - river(s), deep = (1 - Math.exp(-(d + bankL(s)) / 9)) * (1 - Math.exp(-(bankR(s) - d) / 9)); return -4.2 * deep + 0.05 + (noise(x, s, 8) - 0.5) * 0.7 * smooth(0, -6, e) }
    const n = noise(x, s, 12), hill = noise(x + 40, s, 60)
    return 0.05 + 1.25 * (1 - Math.exp(-e / 7)) + n * 0.9 * smooth(3, 14, e) + smooth(16, 90, e) * 26 * smooth(0.25, 0.8, hill) + smooth(60, 200, e) * 22 * hill
  },
}
const now = () => (place.lagoon ? LAGOON : HOLLOW)
export const pathX = (s) => now().path(s)
export const heading = (s) => (pathX(s + 1) - pathX(s - 1)) / 2
const river = (s) => now().river(s), bankL = (s) => now().bankL(s), bankR = (s) => now().bankR(s)
/** How far (x, s) is from the water's edge. Negative means in the water. */
export const shore = (x, s) => { const d = x - river(s); return d > 0 ? d - bankR(s) : -d - bankL(s) }
export const ground = (x, s) => now().ground(x, s)
/** Which flowers grow here: red, blue, gold. They meet in soft-edged drifts. */
const zone = (x, s) => { const a = noise(x, s, 24), b = noise(x + 77, s, 15), blue = smooth(0.46, 0.56, a), gold = smooth(0.60, 0.68, b) * (1 - blue), red = smooth(0.40, 0.28, b) * (1 - blue) + 0.35 * smooth(0.45, 0.4, a) * (1 - gold); return [clamp(red, 0, 1), blue, gold] }

// ---- Small geometry helpers ----
const unpack = (b, C) => { const s = atob(b), a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return new C(a.buffer) }
function shape(name) {
  const d = shapes[name], q = unpack(d.p, Uint16Array), p = new Float32Array(q.length), g = new T.BufferGeometry()
  for (let i = 0; i < q.length; i++) p[i] = d.lo[i % 3] + (q[i] / 65535) * d.s
  g.setAttribute('position', new T.BufferAttribute(p, 3))
  if (d.u) g.setAttribute('uv', new T.BufferAttribute(Float32Array.from(unpack(d.u, Uint16Array), (v) => v / 65535), 2))
  g.setIndex(new T.BufferAttribute(unpack(d.i, Uint16Array), 1))
  g.computeVertexNormals()
  return g
}

/** Collects leafy cards that all share one picture and one draw call. */
class Cards {
  p = []; n = []; uv = []; c = []; w = []; i = []
  /** flat: two triangles per card instead of four, for the distance. */
  constructor(flat) { this.flat = flat }
  /** A strip of cards along `line`, `side` wide. shade: brightness. from/to: part of the picture used. */
  strip(line, side, key, normal, shade, sway = () => 1) {
    const r = atlas[key], base = this.p.length / 3, m = line.length - 1
    line.forEach((q, k) => {
      const t = k / m, sd = typeof side === 'function' ? side(t, k) : side, nn = normal(t, q), b = typeof shade === 'function' ? shade(t) : shade
      for (const e of [-1, 1]) {
        this.p.push(q.x + sd.x * e, q.y + sd.y * e, q.z + sd.z * e); this.n.push(nn.x, nn.y, nn.z)
        this.uv.push(e < 0 ? r[0] : r[2], lerp(r[1], r[3], t)); this.c.push(b, b, b); this.w.push(sway(t))
      }
      if (k < m) { const a = base + k * 2; this.i.push(a, a + 1, a + 2, a + 2, a + 1, a + 3) }
    })
  }
  /** One branch, rooted at `at`, growing along `dir`. */
  branch(at, dir, size, roll, key, normal, shade, bend = this.flat ? 0 : 0.10) {
    const r = atlas[key], up = dir.clone().normalize(), side = V(-up.z, 0, up.x); if (side.lengthSq() < 0.01) side.set(1, 0, 0)
    side.normalize().applyAxisAngle(up, roll); const out = V().crossVectors(side, up), h = size, w = (size * r[4]) / r[5] / 2
    const mid = at.clone().addScaledVector(up, h / 2).addScaledVector(out, h * bend), tip = at.clone().addScaledVector(up, h)
    this.strip(this.flat ? [at, tip] : [at, mid, tip], side.multiplyScalar(w), key, normal, shade, (t) => t)
  }
  geometry() {
    const g = new T.BufferGeometry(), f = (n, a, k) => g.setAttribute(n, new T.Float32BufferAttribute(a, k))
    f('position', this.p, 3); f('normal', this.n, 3); f('uv', this.uv, 2); f('color', this.c, 3); f('sway', this.w, 1); g.setIndex(this.i)
    return g
  }
}

// ---- Trees ----
const barkGeo = (p, uv, c, idx) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); g.setIndex(idx); g.computeVertexNormals(); return g }
/** Adds a tapering tube along a curve. */
function limb(o, curve, len, r0, r1, LS, LR, shade = 0.8, uvy = 3) {
  const base = o.p.length / 3
  for (let j = 0; j <= LS; j++) {
    const t = j / LS, q = curve.getPoint(t), tg = curve.getTangent(t), sx = V(-tg.z, 0.001, tg.x + 0.0001).normalize(), sy = V().crossVectors(tg, sx), r = lerp(r0, r1, t)
    for (let i = 0; i <= LR; i++) { const g = (i / LR) * TAU, v = q.clone().addScaledVector(sx, Math.cos(g) * r).addScaledVector(sy, Math.sin(g) * r), k = typeof shade === 'function' ? shade(t) : shade; o.p.push(v.x, v.y, v.z); o.uv.push(i / LR, (t * len) / uvy); o.c.push(k, k, k) }
    if (j < LS) for (let i = 0; i < LR; i++) { const e = base + j * (LR + 1) + i, f = e + LR + 1; o.i.push(e, e + 1, f, e + 1, f + 1, f) }
  }
}
function trunk(rnd, H, R, far) {
  const N = far ? 10 : 40, M = far ? 9 : 36, LS = far ? 2 : 7, LR = far ? 3 : 8, o = { p: [], uv: [], c: [], i: [] }
  const b1 = rnd() * TAU, b2 = rnd() * TAU, lean = 0.9 + rnd() * 1.4, roots = 5 + Math.floor(rnd() * 3), ph = rnd() * TAU, lump = [0, 1, 2, 3, 4].map(() => [rnd() * TAU, 1 + Math.floor(rnd() * 5), 0.25 + rnd() * 0.8])
  const centre = (y) => V(Math.sin(y * 0.19 + b1) * lean - Math.sin(b1) * lean, y, Math.sin(y * 0.15 + b2) * lean * 0.7 - Math.sin(b2) * lean * 0.7)
  const at = (y, a) => {
    const t = y / H, flare = Math.exp(-Math.max(y, 0) / 1.7), ridge = Math.pow(0.5 + 0.5 * Math.cos(a * roots + ph + y * 0.13), 1.5)
    let r = R * (1 - t * 0.40) * (1 + flare * (0.22 + ridge * 0.95) + ridge * 0.17 * (1 - t))
    for (const [q, k, f] of lump) r *= 1 + 0.05 * Math.sin(a * k + y * f + q)
    return centre(y).add(V(Math.cos(a) * r, 0, Math.sin(a) * r))
  }
  for (let j = 0; j <= M; j++) {
    const y = -1.4 + (H + 1.4) * Math.pow(j / M, 1.35)
    for (let i = 0; i <= N; i++) { const a = (i / N) * TAU, q = at(y, a), ridge = 0.5 + 0.5 * Math.cos(a * roots + ph + y * 0.13); o.p.push(q.x, q.y, q.z); o.uv.push((i / N) * 4, y / 3.1); const k = lerp(0.32, 1, smooth(-0.6, 2.6, y)) * lerp(0.55, 1, smooth(0, 0.7, ridge + smooth(4, 16, y))); o.c.push(k, k, k) }
    if (j < M) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i, b = a + N + 1; o.i.push(a, b, a + 1, a + 1, b, b + 1) }
  }
  const limbs = []
  for (let k = 0; k < 7; k++) {
    const y0 = H * (0.46 + 0.075 * k), a = (k / 7) * TAU * 1.9 + rnd(), len = 7 + rnd() * 5.5, s = at(y0, a), dir = V(Math.cos(a), 0.45 + rnd() * 0.45, Math.sin(a))
    const curve = new T.CatmullRomCurve3([centre(y0), s.clone().addScaledVector(dir, len * 0.25), s.clone().addScaledVector(dir, len * 0.6).add(V(0, -0.7, 0)), s.clone().addScaledVector(dir, len)])
    limbs.push(curve); limb(o, curve, len, R * 0.30, R * 0.05, LS, LR)
  }
  const g = barkGeo(o.p, o.uv, o.c, o.i)
  // Hide the seam where the bark wraps around
  const n = g.attributes.normal; for (let j = 0; j <= M; j++) { const a = j * (N + 1), b = a + N, q = V().fromBufferAttribute(n, a).add(V().fromBufferAttribute(n, b)).normalize(); n.setXYZ(a, q.x, q.y, q.z); n.setXYZ(b, q.x, q.y, q.z) }
  return { g, at, centre, limbs }
}
/** A patch of climbing plants that follows the bark. */
function wrap(k, t, y0, len, a0, wide, key, off, shade, flip) {
  const r = atlas[key], base = k.p.length / 3, NR = k.flat ? 3 : 7, NC = k.flat ? 2 : 4
  for (let j = 0; j <= NR; j++) for (let i = 0; i <= NC; i++) {
    const u = i / NC, v = j / NR, y = y0 + len * v, c = t.centre(y), rr = Math.max(0.6, t.at(y, a0).sub(c).setY(0).length()), a = a0 + ((u - 0.5) * wide) / rr, q = t.at(y, a), o = q.clone().sub(c).setY(0).normalize()
    q.addScaledVector(o, off + 0.05 * Math.sin(u * 7 + v * 9 + a0)); k.p.push(q.x, q.y, q.z); k.n.push(o.x * 0.93, 0.36, o.z * 0.93); k.uv.push(lerp(r[0], r[2], u), lerp(r[1], r[3], flip ? 1 - v : v)); const b = shade * lerp(0.72, 1.12, v); k.c.push(b, b, b); k.w.push(0.10)
    if (i < NC && j < NR) { const e = base + j * (NC + 1) + i, f = e + NC + 1; k.i.push(e, e + 1, f, f, e + 1, f + 1) }
  }
}
function forestTree(seed, i, far) {
  // Same seed, same tree: the distant version lines up with the near one
  const grow = seeded(seed), H = 27, R = 1.45 + grow() * 0.55, t = trunk(grow, H, R, far), rnd = seeded(seed + 500), k = new Cards(far), kinds = [['spray1', 'spray4'], ['spray4', 'spray2'], ['spray2', 'spray1']][i % 3]
  // Canopy
  for (const l of t.limbs) for (let n = 0; n < (far ? 20 : 40); n++) {
    const u = 0.30 + rnd() * 0.80, c = l.getPoint(Math.min(1, u)).add(V(rnd() - 0.5, rnd() * 1.6 - 0.6, rnd() - 0.5).multiplyScalar(1.7)), a = rnd() * TAU, d = V(Math.cos(a), rnd() * 1.0 - 0.45, Math.sin(a)), hub = c.clone().add(V(0, -1.4, 0))
    k.branch(c, d, (2.0 + rnd() * 1.1) * (far ? 1.45 : 1), rnd() * TAU, far ? 'spray1' : kinds[n % 2], (_, q) => q.clone().sub(hub).normalize(), 0.55 + rnd() * 0.55)
  }
  // Vines hanging from the limbs
  for (let n = 0; n < (far ? 9 : 18); n++) {
    const l = t.limbs[n % 7], c = l.getPoint(0.16 + rnd() * 0.8), len = 4.5 + rnd() * 5, a = rnd() * TAU, key = ['vine3', 'vine2', 'vine1', 'vine3'][n % 4], w = (key === 'vine3' ? 0.8 : 0.62) * (0.8 + rnd() * 0.5)
    const line = (far ? [0, 4] : [0, 1, 2, 3, 4]).map((j) => c.clone().add(V(Math.sin(j + a) * 0.16, -len * (1 - j / 4), Math.cos(j * 1.3 + a) * 0.16)))
    for (const e of far ? [0] : [0, 1]) k.strip(line, V(Math.cos(a + e * 1.57) * w, 0, Math.sin(a + e * 1.57) * w), key, () => V(Math.cos(a), 0.6, Math.sin(a)).normalize(), 0.85 + rnd() * 0.3, (q) => (1 - q) * 1.6)
  }
  // Ivy: thick runners from the ground up, and mats between them
  for (let n = 0; n < (far ? 3 : 7); n++) wrap(k, t, -0.6 + rnd() * 1.2, 6 + rnd() * 9, (n / 7) * TAU + rnd() * 0.5, 1.7 + rnd() * 1.1, n % 3 === 2 ? 'vine3' : 'ivyrun', 0.09 + rnd() * 0.06, 0.95 + rnd() * 0.2, true)
  for (let n = 0; n < (far ? 2 : 6); n++) wrap(k, t, -0.3 + Math.pow(rnd(), 1.5) * 11, 2.2 + rnd() * 1.8, rnd() * TAU, 2.2 + rnd() * 1.6, 'ivymat', 0.05 + rnd() * 0.08, 0.85 + rnd() * 0.3, n % 2)
  // Sprigs standing off the bark
  if (!far) for (let n = 0; n < 20; n++) {
    const y = 0.2 + Math.pow(rnd(), 1.4) * 13, a = rnd() * TAU, c = t.centre(y), q = t.at(y, a), o = q.clone().sub(c).setY(0).normalize()
    k.branch(q, o.clone().multiplyScalar(0.8).add(V(rnd() - 0.5, rnd() * 1.2 - 0.5, rnd() - 0.5)), 0.8 + rnd() * 0.9, rnd() * TAU, ['spray3', 'spray2', 'spray3'][n % 3], () => o.clone().setY(0.5).normalize(), 0.9 + rnd() * 0.4)
  }
  return { trunk: t.g, leaves: k.geometry() }
}

/** A round leafy crown; also used for bushes. */
function crown(rnd, k, c, rx, ry, count, size, keys, core = 0.45) {
  for (let n = 0; n < count; n++) {
    const y = 1 - (2 * (n + 0.5)) / count, a = n * 2.39996, r = Math.sqrt(1 - y * y), d = V(Math.cos(a) * r, y, Math.sin(a) * r), f = core + rnd() * (0.86 - core)
    const at = c.clone().add(V(d.x * rx * f, d.y * ry * f, d.z * rx * f)), dir = d.clone().add(V(rnd() - 0.5, rnd() * 0.7 - 0.1, rnd() - 0.5).multiplyScalar(0.9))
    k.branch(at, dir, size * (0.75 + rnd() * 0.5), rnd() * TAU, keys[n % keys.length], (_, q) => V((q.x - c.x) / rx, (q.y - c.y) / ry + 0.15, (q.z - c.z) / rx).normalize(), lerp(0.34, 1.12, smooth(-0.75, 0.75, d.y)) * lerp(0.6, 1, smooth(0.4, 0.8, f)) * (0.85 + rnd() * 0.3))
  }
}
function lakeTree(rnd, keys, cards, big, flat) {
  const k = new Cards(flat)
  for (const [x, y, z, r, q] of [[0, 4.4, 0, 2.6, 0.36], [1.8, 3.6, 0.6, 1.8, 0.18], [-1.7, 3.8, -0.7, 1.9, 0.18], [0.3, 6.1, -0.2, 1.7, 0.15], [-0.4, 3.2, 1.7, 1.5, 0.13]]) crown(rnd, k, V(x, y, z), r, r * 0.86, Math.round(cards * q), big, keys)
  return k.geometry()
}
/** Slim young tree with airy, sunlit leaves. */
function sapling(rnd, flat) {
  const k = new Cards(flat), n = flat ? 26 : 88
  for (let i = 0; i < n; i++) { const t = (i + rnd()) / n, y = 0.9 + t * 4.6, r = 1.5 * Math.sin(Math.PI * Math.min(1, 0.18 + t * 0.86)), a = i * 2.4, c = V(Math.cos(a) * r * 0.25, y, Math.sin(a) * r * 0.25); k.branch(c, V(Math.cos(a), 0.35 + rnd() * 0.5, Math.sin(a)), (0.9 + r * 0.75) * (flat ? 1.5 : 1), rnd() * TAU, 'spray2', (_, q) => q.clone().sub(V(0, y - 0.6, 0)).normalize(), 0.75 + rnd() * 0.5) }
  return k.geometry()
}
function stem(h = 4.4, r0 = 0.30, r1 = 0.13) { const o = { p: [], uv: [], c: [], i: [] }; limb(o, new T.CatmullRomCurve3([V(0, -0.3, 0), V(0.12, h * 0.35, 0.06), V(-0.08, h * 0.7, -0.05), V(0.05, h, 0)]), h, r0, r1, 6, 9, (t) => 0.55 + 0.35 * t, 2); return barkGeo(o.p, o.uv, o.c, o.i) }

/** Coconut palm: a leaning trunk and a crown of feathery fronds. */
function palm(seed, flat) {
  const rnd = seeded(seed), H = 7.5 + rnd() * 3.5, lean = 1.4 + rnd() * 2.4, o = { p: [], uv: [], c: [], i: [] }, k = new Cards(flat), top = V(lean, H, 0)
  limb(o, new T.CatmullRomCurve3([V(0, -0.6, 0), V(lean * 0.10, H * 0.28, 0), V(lean * 0.42, H * 0.65, 0), top]), H, 0.27, 0.15, flat ? 4 : 14, flat ? 5 : 11, (t) => 0.6 + 0.4 * t, 1.5)
  if (!flat) for (let i = 0; i < 7; i++) { const a = i * 0.9; limb(o, new T.LineCurve3(top.clone().add(V(Math.cos(a) * 0.20, -0.10, Math.sin(a) * 0.20)), top.clone().add(V(Math.cos(a) * 0.30, -0.42, Math.sin(a) * 0.30))), 0.3, 0.13, 0.10, 2, 7, 0.55) }
  const n = flat ? 13 : 24
  for (let i = 0; i < n; i++) {
    const a = i * 2.39996 + rnd() * 0.3, u = i / n, rise = lerp(1.25, -0.35, Math.pow(u, 0.8)), L = 3.5 + rnd() * 0.9, d = V(Math.cos(a), 0, Math.sin(a)), side = V(-d.z, 0, d.x), line = [], S = flat ? 3 : 7
    for (let j = 0; j <= S; j++) { const t = j / S, out = L * (t - 0.16 * t * t) * Math.cos(rise * 0.7), up = L * (Math.sin(rise) * 0.62 * t - (0.62 + 0.25 * u) * t * t); line.push(top.clone().addScaledVector(d, out).add(V(0, up, 0))) }
    const roll = (rnd() - 0.5) * 0.9, w = side.clone().multiplyScalar(0.62 * Math.cos(roll)).add(V(0, 0.62 * Math.sin(roll), 0))
    k.strip(line, w, 'frond', (t) => d.clone().multiplyScalar(0.35 + t * 0.5).add(V(0, 0.9 - t * 0.3, 0)).normalize(), (t) => lerp(0.62, 1.1, t) * lerp(1.1, 0.75, u), (t) => t * t * 3)
  }
  return { trunk: barkGeo(o.p, o.uv, o.c, o.i), leaves: k.geometry() }
}

// ---- Everything together ----
export function buildLand(tex, scene) {
  const rnd = seeded(41), lagoon = place.lagoon, trash = [], glow = { value: 0 }
  atlas = { ...(lagoon ? ART.isle : ART.plants), ...ART.trees }
  const keep = (m) => { trash.push(m); return m }
  const PLANTS = lagoon ? [4096, 2048] : [4096, 4096], leaf = keep(foliage(tex.plants, PLANTS, { sway: 0.075, gain: 1.15 })), herb = keep(foliage(tex.plants, PLANTS, { sway: 0.05, near: 1, rect: true, glow: 0.75, gain: 1.2, cut: 0.36 })), distant = keep(foliage(tex.trees, [4096, 2048], { face: true, rect: true, glow: 0.5, gain: 1.25, cut: 0.34 }))
  const bark = keep(nature(new T.MeshStandardMaterial({ map: lagoon ? tex.palm : tex.bark, normalMap: lagoon ? null : tex.barkN, normalScale: new T.Vector2(1.6, 1.6), roughness: 0.95, vertexColors: true, envMapIntensity: 0.45 }), {
    key: lagoon ? 'palm' : 'bark', uniforms: { uMoss: { value: tex.floor } }, fragPars: 'uniform sampler2D uMoss;',
    frag: lagoon ? '#include <map_fragment>\ndiffuseColor.rgb*=vec3(1.15,1.05,.92);' : `#include <map_fragment>
{float h=texture2D(uMoss,vWP.xz*.07+vWP.y*.05).g,m=smoothstep(.10,.34,h*1.3+.30*exp(-max(vWP.y-.6,0.)*.30)-.10);diffuseColor.rgb*=vec3(.88,.84,.74);
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.085,.150,.020)*(.35+2.2*dot(diffuseColor.rgb,vec3(1.1))),m*.85);}`,
  }))
  const triplanar = (o) => keep(nature(new T.MeshStandardMaterial({ roughness: 0.86, envMapIntensity: 0.6, side: o.side ?? T.FrontSide }), {
    key: `rock${o.scale}${o.moss}`, uniforms: { uRock: { value: tex.rock }, uRockN: { value: tex.rockN }, uMoss: { value: lagoon ? tex.lawn : tex.floor } }, fragPars: 'uniform sampler2D uRock,uRockN,uMoss;',
    frag: `vec3 wn_=normalize((vec4(normalize(vNormal),0.)*viewMatrix).xyz),bw_=pow(abs(wn_),vec3(5.));bw_/=bw_.x+bw_.y+bw_.z;vec3 rp_=vWP*${o.scale};
{vec3 r=texture2D(uRock,rp_.zy).rgb*bw_.x+texture2D(uRock,rp_.xz).rgb*bw_.y+texture2D(uRock,rp_.xy).rgb*bw_.z;float g=dot(r,vec3(.33));r=mix(vec3(g),r,.55)*${(o.tone ?? 1).toFixed(2)};
vec3 ms=texture2D(uMoss,vWP.xz*.29).rgb;float m=smoothstep(.38,.8,wn_.y+(ms.g-.12)*1.6)*${o.moss.toFixed(2)};r=mix(r,ms*1.5,m);r*=mix(.38,1.,smoothstep(.0,.35,vWP.y));diffuseColor.rgb*=r;}`,
    afterNormal: `{vec3 a=texture2D(uRockN,rp_.zy).xyz*2.-1.,b=texture2D(uRockN,rp_.xz).xyz*2.-1.,c=texture2D(uRockN,rp_.xy).xyz*2.-1.;vec3 n=normalize(wn_+1.1*(vec3(0.,a.y,a.x)*bw_.x+vec3(b.x,0.,b.y)*bw_.y+vec3(c.x,c.y,0.)*bw_.z));normal=normalize((viewMatrix*vec4(n,0.)).xyz)*(gl_FrontFacing?1.:-1.);}`,
  }))
  const stone = triplanar({ scale: 0.42, moss: lagoon ? 0.001 : 0.8, tone: lagoon ? 1.25 : 1 }), wall = triplanar({ scale: 0.085, moss: 0.9, side: T.DoubleSide, tone: lagoon ? 1.5 : 1.25 })
  const caustic = 'if(vWP.y<.1){vec2 q=vWP.xz*.16;float c=texture2D(uLight,q+uTime*vec2(.021,.013)).r*.6+texture2D(uLight,q.yx*1.27-uTime*vec2(.017,.02)).r;c=c*c;reflectedLight.directDiffuse+=gSun*diffuseColor.rgb*c*1.25*smoothstep(.05,-.35,vWP.y)*smoothstep(-5.,-.8,vWP.y);}'
  // Ground: seen from above, it is made of the same rendered plants that stand on it
  const soil = keep(nature(new T.MeshLambertMaterial({}), lagoon ? {
    key: 'beach', uniforms: { uSand: { value: tex.sand }, uLawn: { value: tex.lawn } }, fragPars: 'uniform sampler2D uSand,uLawn;varying vec3 vZ;', vertPars: 'attribute vec3 zone;varying vec3 vZ;', vert: 'vZ=zone;',
    frag: `{vec2 q=vWP.xz;vec3 a=texture2D(uSand,q*.13).rgb,b=texture2D(uSand,q.yx*.041+.3).rgb;vec3 c=vec3(.86,.74,.56)*(.42+1.0*a.g)*(.75+.45*b.g);float n=texture2D(uLight,q*.05).b;
c=mix(c,texture2D(uLawn,q*.24).rgb*1.7,smoothstep(.42,.62,vZ.x+(n-.5)*.7));c*=mix(vec3(.60,.60,.58),vec3(1.),smoothstep(.02,.40,vWP.y+(n-.5)*.25));diffuseColor.rgb=c;}`, afterLight: caustic,
  } : {
    key: 'soil', uniforms: { uFloor: { value: tex.floor }, uLawn: { value: tex.lawn }, uA: { value: tex.carpetA }, uB: { value: tex.carpetB }, uC: { value: tex.carpetC }, uPeb: { value: tex.pebbles } }, fragPars: 'uniform sampler2D uFloor,uLawn,uA,uB,uC,uPeb;varying vec3 vZ;', vertPars: 'attribute vec3 zone;varying vec3 vZ;', vert: 'vZ=zone;',
    frag: `{vec2 q=vWP.xz;float o=openAt(vWP.z),n=texture2D(uLight,q*.043).b,n2=texture2D(uLight,q.yx*.011).b;vec3 p=texture2D(uPeb,q*.21).rgb*texture2D(uPeb,q*.047+.2).g*2.3,g;
if(o<.99){vec3 f=texture2D(uFloor,q*.25).rgb;g=f*1.5*(.55+.9*n);}
if(o>.01){vec3 l=texture2D(uLawn,q*.30).rgb*.72;vec3 k=clamp((vZ-.5+(n-.5)*1.2)*3.+.5,0.,1.);l=mix(l,texture2D(uA,q*.31).rgb*.72,k.x);l=mix(l,texture2D(uC,q*.33+.2).rgb*.72,k.z);l=mix(l,texture2D(uB,q*.32+.5).rgb*.72,k.y);l=mix(l,texture2D(uLawn,q*.12).rgb*vec3(.8,1.,.6)*1.2,smoothstep(4.,9.,vWP.y));l=max(mix(vec3(dot(l,vec3(.33))),l,1.35),0.);l*=.75+.5*n2;g=mix(g,l,o);}
float e=smoothstep(.55,.12,vWP.y+(n-.5)*.7);vec3 c=mix(g,mix(p,p*vec3(1.35,1.22,.98)+.05,o*.8),e);c*=mix(.52,1.,smoothstep(.02,.4,vWP.y));diffuseColor.rgb=c;}`, afterLight: caustic,
  }))
  const thatch = lagoon && keep(nature(new T.MeshStandardMaterial({ map: tex.thatch, roughness: 1, envMapIntensity: 0.3, side: T.DoubleSide, color: 0xffe6b8 }), { key: 'thatch' })), wood = lagoon && keep(nature(new T.MeshStandardMaterial({ roughness: 0.8, envMapIntensity: 0.5, vertexColors: true, side: T.DoubleSide }), { key: 'wood', uniforms: { uGlow: glow }, fragPars: 'uniform float uGlow;', afterLight: 'if(vColor.r>1.2)totalEmissiveRadiance+=vec3(2.6,1.25,.32)*uGlow;' }))

  const kinds = lagoon ? [] : [0, 1, 2]
  const trees = kinds.map((i) => forestTree(90 + i, i)), treesLo = kinds.map((i) => forestTree(90 + i, i, true))
  const ck = [['spray1', 'spray1'], ['spray1', 'spray4'], ['spray1', 'spray1']], crowns = kinds.map((i) => lakeTree(seeded(20 + i), ck[i], 260, 1.2)), crownsLo = kinds.map((i) => lakeTree(seeded(20 + i), ['spray1'], 58, 2.2, true))
  const young = lagoon ? [] : [sapling(seeded(5)), sapling(seeded(5), true)]
  const palms = lagoon ? [0, 1, 2].map((i) => palm(60 + i)) : [], palmsLo = lagoon ? [0, 1, 2].map((i) => palm(60 + i, true)) : []
  const bk = lagoon ? [['spray1', 'spray4'], ['spray4', 'spray1']] : [['spray1', 'spray4'], ['spray2', 'spray2'], ['spray3', 'spray3']], bush = (n, size, flat) => bk.map((k, i) => { const c = new Cards(flat); crown(seeded(70 + i), c, V(0, 0.62, 0), 0.95, 0.74, n, size, k, 0.3); return c.geometry() })
  const bushes = bush(62, 0.72), bushesLo = bush(15, 1.25, true)
  const stemG = stem(), youngG = stem(4.6, 0.085, 0.03), rocks = [0, 1, 2, 3, 4].map((i) => shape('rock' + i)), cliffs = [shape('cliff0'), shape('cliff1')]
  // One clump: three crossed cards. And one upright card for far trees
  const tuft = (() => { const k = { p: [], n: [], uv: [], c: [], w: [], i: [] }; for (let q = 0; q < 3; q++) { const a = (q / 3) * Math.PI + 0.3, dx = Math.cos(a), dz = Math.sin(a), b = k.p.length / 3, sh = (q - 1) * 0.13; for (const [e, y] of [[-0.5, 0], [0.5, 0], [-0.5, 1], [0.5, 1]]) { const l = (q - 1) * 0.14 * y + sh; k.p.push(dx * e - dz * l, y, dz * e + dx * l); const v = V(dx * e * 0.5 - dz * l, 0.9, dz * e * 0.5 + dx * l).normalize(); k.n.push(v.x, v.y, v.z); k.uv.push(e + 0.5, y); const s = lerp(0.45, 1.15, y); k.c.push(s, s, s); k.w.push(y) } k.i.push(b, b + 1, b + 2, b + 2, b + 1, b + 3) } return Cards.prototype.geometry.call(k) })()
  const board = Cards.prototype.geometry.call({ p: [-0.5, 0, 0, 0.5, 0, 0, -0.5, 1, 0, 0.5, 1, 0], n: [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1], uv: [0, 0, 1, 0, 0, 1, 1, 1], c: [0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 1.1, 1.1, 1.1, 1.1, 1.1, 1.1], w: [0, 0, 1, 1], i: [0, 1, 2, 2, 1, 3] })
  // Lily pads with a notch, and white and pink blooms
  const pad = (() => { const g = new T.CircleGeometry(0.5, 14, 0.25, TAU - 0.5); g.rotateX(-Math.PI / 2); return g })()
  const padMat = keep(nature(new T.MeshStandardMaterial({ color: 0x34641a, roughness: 0.5, side: T.DoubleSide }), { near: 1.6, key: 'pad' }))
  const bloom = (() => { const p = [], n = []; for (let r = 0; r < 3; r++) for (let k = 0; k < 8; k++) { const a = (k / 8) * TAU + r * 0.4, t = 0.35 + r * 0.42, l = 0.26 - r * 0.05, d = V(Math.cos(a) * Math.cos(t), Math.sin(t), Math.sin(a) * Math.cos(t)), s = V(-Math.sin(a), 0, Math.cos(a)).multiplyScalar(0.05), m = d.clone().multiplyScalar(l * 0.55), e = d.clone().multiplyScalar(l); for (const q of [V(), m.clone().add(s), m.clone().sub(s), m.clone().add(s), e, m.clone().sub(s)]) { p.push(q.x, q.y + 0.04, q.z); n.push(d.x * 0.3, 1, d.z * 0.3) } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); return g })()
  const bloomMat = keep(nature(new T.MeshLambertMaterial({ color: 0xffeef4, side: T.DoubleSide }), { near: 1.6, key: 'bloom' }))
  const fallMat = keep(new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, uniforms: { ...U, r: { value: tex.ripple } }, vertexShader: 'varying vec2 u;varying vec3 w;void main(){u=uv;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}', fragmentShader: `varying vec2 u;varying vec3 w;uniform sampler2D r;${AIR}${SHOW}void main(){float a=texture2D(r,vec2(u.x*1.3,u.y*.5+uTime*.42)).b,b=texture2D(r,vec2(u.x*2.7+.3,u.y*.9+uTime*.7)).r;float e=smoothstep(0.,.18,u.x)*smoothstep(1.,.82,u.x);float k=smoothstep(.12,.62,a*.7+b*.5)*e;gl_FragColor=vec4(show(haze(vec3(.80,.90,.96)*(.7+.7*b)*(uSunCol*.18+uAmbT*.5),w,distance(w,cameraPosition))),k*.92*smoothstep(1.,.93,u.y));}` }))

  const water = new T.Group(), slices = []
  const O = new T.Object3D()
  const inst = (group, geo, mat, list, { layer = 0, cast = false, receive = true, rect } = {}) => {
    if (!list.length) return
    if (rect) geo = geo.clone().setAttribute('aRect', new T.InstancedBufferAttribute(new Float32Array(rect), 4))
    const m = new T.InstancedMesh(geo, mat, list.length)
    list.forEach((q, i) => { O.position.set(q.x, q.y, q.z); O.rotation.set(q.tx ?? 0, q.r ?? 0, q.tz ?? 0); O.scale.set(q.sx ?? q.s, q.sy ?? q.s, q.sz ?? q.s); O.updateMatrix(); m.setMatrixAt(i, O.matrix); if (q.c) m.setColorAt(i, q.c) })
    m.layers.set(layer); m.castShadow = cast; m.receiveShadow = receive; m.computeBoundingSphere(); m.matrixAutoUpdate = false
    if (m.isInstancedMesh && mat === distant) m.boundingSphere.radius += 12
    if (cast && mat === leaf) m.customDepthMaterial = leafShade
    group.add(m); return m
  }
  const leafShade = keep(new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking, map: tex.plants, alphaTest: 0.5, side: T.DoubleSide }))

  // Layers: 0 seen by all, 1 the eye only, 2 the mirror only, 3 casts shadows
  /** The same plants twice: detailed close by, simple far away, in the mirror and in the shadows. */
  const pair = (slice, group, hi, lo, mat, list, cast, far) => {
    const a = inst(group, hi, mat, list), b = inst(group, lo, mat, list, { cast }); if (!a) return
    slice.lod.push((d) => { a.layers.mask = d ? 0 : 2; b.layers.mask = (d === 2 && far ? 0 : d ? 6 : 4) | (cast ? 8 : 0) })
  }
  /** From far off, a tree is one card with a picture of a whole tree. */
  const cardTree = (slice, group, list, tall) => {
    if (!list.length) return
    const rect = [], cards = list.map((q, i) => { const r = atlas[FAR[(i * 7 + slice.k) % 6]], h = tall * (q.s ?? 1); rect.push(r[0], r[1], r[2] - r[0], r[3] - r[1]); return { ...q, r: 0, y: q.y - 0.4, sx: (h * r[4]) / r[5], sy: h, sz: 1 } })
    const m = inst(group, board, distant, cards, { rect, receive: false }); slice.lod.push((d) => { m.layers.mask = d === 2 ? 1 : 0 })
  }
  const FAR = ['tree0', 'tree1', 'tree2', 'tree3', 'tree4', 'tree5']

  const buildSlice = (k) => {
    const g = new T.Group(), detail = new T.Group(), slice = { g, detail, k, lod: [], near: null }, s0 = k * SLICE, NX = 104, NZ = 24
    g.add(detail)
    // Ground and water share one grid, so the shoreline is exact
    const p = [], n = [], idx = [], wp = [], wi = [], wa = [], zn = []
    for (let j = 0; j <= NZ; j++) {
      const s = s0 + (SLICE * j) / NZ, mid = pathX(s)
      for (let i = 0; i <= NX; i++) {
        const u = (i / NX) * 2 - 1, x = mid + Math.sign(u) * (Math.pow(Math.abs(u), 2.35) * 262 + Math.abs(u) * 14), h = ground(x, s), e = 0.35
        p.push(x, h, -(s - s0)); const nx = ground(x - e, s) - ground(x + e, s), nz = ground(x, s + e) - ground(x, s - e), l = Math.hypot(nx, 2 * e, nz); n.push(nx / l, (2 * e) / l, nz / l)
        wp.push(x, 0, -(s - s0)); wa.push(-h, (x - river(s)) / 10, s / 10)
        if (lagoon) zn.push(smooth(5, 15, shore(x, s) + (noise(x, s, 8) - 0.5) * 8), 0, 0); else zn.push(...zone(x, s))
      }
    }
    for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { const a = j * (NX + 1) + i, b = a + NX + 1, t = [a, a + 1, b, b, a + 1, b + 1]; idx.push(...t); if (Math.min(p[a * 3 + 1], p[a * 3 + 4], p[b * 3 + 1], p[b * 3 + 4]) < 0.12) wi.push(...t) }
    const tg = new T.BufferGeometry(); tg.setAttribute('position', new T.Float32BufferAttribute(p, 3)); tg.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); tg.setAttribute('zone', new T.Float32BufferAttribute(zn, 3)); tg.setIndex(idx)
    const land = new T.Mesh(tg, soil); land.receiveShadow = true; g.add(land)
    const wg = new T.BufferGeometry(); wg.setAttribute('position', new T.Float32BufferAttribute(wp, 3)); wg.setAttribute('flow', new T.Float32BufferAttribute(wa, 3)); wg.setIndex(wi)
    const w = new T.Mesh(wg, tex.waterMaterial); w.renderOrder = 5; w.layers.set(1); water.add(w)

    const put = (x, s, extra) => ({ x, y: ground(x, s), z: -(s - s0), r: rnd() * TAU, ...extra })
    const tint = (a = 0.18) => new T.Color().setRGB(1 + (rnd() - 0.5) * a * 1.6, 1 + (rnd() - 0.5) * a, 1 + (rnd() - 0.5) * a)
    const beside = (s, side, d) => (side < 0 ? river(s) - bankL(s) - d : river(s) + bankR(s) + d)
    const bare = (l) => l.map((q) => ({ ...q, c: undefined }))
    const tufts = [], rect = []
    const add = (key, x, s, size, sink = 0.05) => { const r = atlas[key]; tufts.push(put(x, s, { y: ground(x, s) - r[5] * size * sink, sx: r[4] * size, sz: r[4] * size, sy: r[5] * size * (0.85 + rnd() * 0.35), c: tint(0.3).multiplyScalar(lagoon ? 1 : lerp(1, 0.74, openAt(s))) })); rect.push(r[0], r[1], r[2] - r[0], r[3] - r[1]) }
    const wild = [], wildRect = []
    /** A whole tree on one card, for the slopes. */
    const farTree = (key, x, s, size) => { const r = atlas[key]; wild.push({ x, y: ground(x, s) - size * 0.05, z: -(s - s0), r: 0, sx: (size * r[4]) / r[5] * (rnd() < 0.5 ? 1 : 0.92), sy: size, sz: 1, c: tint(0.38) }); wildRect.push(r[0], r[1], r[2] - r[0], r[3] - r[1]) }
    const bs = bushes.map(() => []), rk = rocks.map(() => [])

    if (!lagoon) {
      // Big trees crowd the river; the first row stands right at the water
      const big = trees.map(() => [])
      for (const side of [-1, 1]) for (let row = 0; row < 5; row++) for (let q = 0; q < 4; q++) {
        const s = s0 + ((q + (row % 2 ? 0.5 : 0) + rnd() * 0.45) / 4) * SLICE; if (openAt(s) > 0.3 || (row > 1 && rnd() < 0.3)) continue
        const sc = 0.85 + rnd() * 0.45; let x = beside(s, side, 1.6 + row * 8 + rnd() * (row ? 6 : 1.6))
        const lane = 6.0 + 1.9 * sc, off = x - pathX(s); if (Math.abs(off) < lane) { if (row) continue; x = pathX(s) + side * lane }
        big[Math.floor(rnd() * 3)].push(put(x, s, { s: sc, c: tint(0.2) }))
      }
      big.forEach((l, i) => { pair(slice, g, trees[i].trunk, treesLo[i].trunk, bark, bare(l), true, true); pair(slice, g, trees[i].leaves, treesLo[i].leaves, leaf, l, false, true) }); cardTree(slice, g, big.flat(), 25)
      // Lakeside trees, young trees in the sun, and the wooded slopes behind them
      const near = crowns.map(() => []), stems = [], slim = [], slimmer = []
      for (let q = 0; q < 34; q++) {
        const s = s0 + rnd() * SLICE; if (openAt(s) < 0.35) continue
        const side = q % 2 ? 1 : -1, d = 3 + Math.pow(rnd(), 1.3) * 52, x = beside(s, side, d + (side > 0 && rnd() < 0.7 ? 9 : 0))
        if (Math.abs(x - pathX(s)) < 13 || noise(x, s, 20) < 0.44) continue
        const t = put(x, s, { s: 0.85 + rnd() * 0.75, c: tint(0.3) }); near[q % 3].push(t); stems.push(t)
      }
      for (let q = 0; q < 9; q++) { const s = s0 + rnd() * SLICE, x = beside(s, q % 2 ? 1 : -1, 0.8 + rnd() * 5); if (Math.abs(x - pathX(s)) < 6.4) continue; const t = put(x, s, { s: 0.7 + rnd() * 0.55, c: new T.Color(1.25, 1.12, 0.75) }); slim.push(t) }
      for (let q = 0, m = openAt(s0 + 20) > 0.4 ? 430 : 60; q < m; q++) {
        const s = s0 + rnd() * SLICE, o = openAt(s), x = beside(s, q % 2 ? 1 : -1, lerp(44, 46, o) + Math.pow(rnd(), 1.15) * 150)
        if (noise(x, s, 24) < lerp(0.1, 0.2, o)) continue
        farTree(FAR[Math.floor(rnd() * 6)], x, s, 7 + rnd() * 6)
      }
      near.forEach((l, i) => pair(slice, g, crowns[i], crownsLo[i], leaf, l, true, true)); cardTree(slice, g, stems, 8.2); pair(slice, g, young[0], young[1], leaf, slim); inst(g, stemG, bark, bare(stems)); inst(g, youngG, bark, bare(slim))
      for (let q = 0; q < 84; q++) {
        const s = s0 + rnd() * SLICE, o = openAt(s), d = 0.9 + Math.pow(rnd(), 1.5) * lerp(30, 46, o), x = beside(s, q % 2 ? 1 : -1, d)
        if (Math.abs(x - pathX(s)) < 5.2 || rnd() < o * 0.7) continue
        bs[Math.floor(rnd() * bs.length)].push(put(x, s, { s: lerp(0.95, 1.4, rnd()) * (0.8 + d * 0.022), sy: (0.85 + rnd() * 0.6) * (1 + d * 0.012), c: tint(0.4).multiplyScalar(lerp(0.55, 0.8, o)) }))
      }
      for (let q = 0; q < 40; q++) {
        const s = s0 + rnd() * SLICE, o = openAt(s); if (rnd() < o * 0.55) continue
        const x = beside(s, q % 2 ? 1 : -1, (rnd() - 0.46) * 3.4), z = 0.22 + Math.pow(rnd(), 2.2) * 0.95
        rk[q % 5].push(put(x, s, { y: Math.max(ground(x, s), -0.25) + 0.04, s: z, tx: rnd() * 0.6, tz: rnd() * 0.6 }))
      }
      // Woodland floor, or meadow
      for (let q = 0, m = openAt(s0 + 20) > 0.5 ? 2700 : 1500; q < m; q++) {
        const s = s0 + rnd() * SLICE, o = openAt(s), d = 0.2 + Math.pow(rnd(), 1.45) * lerp(22, 36, o), x = beside(s, q % 2 ? 1 : -1, d), a = noise(x, s, 9), z = rnd()
        if (o < 0.5) add(a < 0.34 ? (z < 0.7 ? 'shade1' : 'shade2') : a < 0.46 ? (z < 0.30 ? 'fox' : 'shade2') : a < 0.62 ? (z < 0.5 ? 'fern' : 'shade2') : a < 0.76 ? (z < 0.5 ? 'nettle' : 'shade1') : z < 0.45 ? 'fern' : z < 0.8 ? 'shade1' : 'grassy', x, s, z < 0.30 && a >= 0.34 && a < 0.46 ? 0.62 + rnd() * 0.22 : 0.62 + rnd() * 0.42)
        else {
          const [r, b, y] = zone(x, s), key = z < 0.05 ? 'lupin' : b > 0.5 ? (z < 0.92 ? 'meadowB' : 'meadowA') : y > 0.5 ? (z < 0.88 ? 'meadowC' : 'meadowA') : r > 0.5 ? 'meadowA' : z < 0.42 ? 'meadowD' : z < 0.8 ? 'grassy' : 'meadowA'
          add(key, x, s, (key === 'lupin' ? 0.55 : 0.66) + rnd() * 0.24, 0.12)
        }
      }
      // Lily pads
      const pads = [], blooms = []
      for (let q = 0; q < 30; q++) {
        const s = s0 + rnd() * SLICE; if (openAt(s) < 0.7) continue
        const off = 3.4 + rnd() * 13, x = pathX(s) + (rnd() < 0.5 ? 1 : -1) * off; if (shore(x, s) > -1.2) continue
        for (let j = 0; j < 13; j++) { const a = rnd() * TAU, d = Math.sqrt(rnd()) * 3.2, px = x + Math.cos(a) * d, z = -(s - s0) + Math.sin(a) * d; pads.push({ x: px, y: 0.035 + j * 0.0012, z, r: rnd() * TAU, s: 0.32 + rnd() * 0.55, c: tint(0.5) }); if (rnd() < 0.17) blooms.push({ x: px + 0.2, y: 0.05, z, r: rnd(), s: 0.8 + rnd() * 0.6, c: rnd() < 0.4 ? new T.Color(1, 0.62, 0.78) : new T.Color(1, 1, 1) }) }
      }
      inst(detail, pad, padMat, pads, { layer: 1 }); inst(detail, bloom, bloomMat, blooms, { layer: 1 })
    } else lagoonLife({ slice, g, detail, s0, put, tint, beside, bare, add, farTree, bs, rk, pair, inst })

    bs.forEach((l, i) => pair(slice, g, bushes[i], bushesLo[i], leaf, l, true))
    rk.forEach((l, i) => inst(detail, rocks[i], stone, l, { layer: 1 }))
    const h = inst(detail, tuft, herb, tufts, { layer: 1, rect }); if (h) h.frustumCulled = true
    inst(g, board, distant, wild, { rect: wildRect, receive: false })
    // Cliffs on the left of the lake, with waterfalls
    if (!lagoon && openAt(s0) > 0.75 && openAt(s0 + SLICE) > 0.7) {
      const cl = cliffs.map(() => [])
      for (let q = 0; q < 4; q++) {
        const s = s0 + (q + rnd() * 0.5) * 10, x = beside(s, -1, 27 + rnd() * 6), i = q % 2, sc = 5.2 + rnd() * 1.6
        cl[i].push({ x, y: ground(x, s) - 3.5, z: -(s - s0), r: (i ? Math.PI / 2 : 0) + 0.35 + (rnd() - 0.5) * 0.5, s: sc, sy: sc * 0.95 })
        if (k % 2 === 0 && q === 1) { const f = new T.Mesh(new T.PlaneGeometry(4.4, 17, 1, 1), fallMat); f.position.set(x + 11, ground(x, s) + 5.5, -(s - s0) + 2); f.rotation.y = 1.05; f.layers.set(0); f.renderOrder = 4; g.add(f) }
      }
      cl.forEach((l, i) => inst(g, cliffs[i], wall, l))
    }
    g.traverse((m) => { if (m !== g) { m.updateMatrix(); m.matrixAutoUpdate = false } })
    scene.add(g)
    slice.w = w; slices.push(slice)
  }

  // ---- The lagoon: palms, flowers, huts over the water, sea stacks ----
  const huts = lagoon && makeHuts(thatch, wood)
  function lagoonLife({ slice, g, s0, put, tint, beside, bare, add, farTree, bs, rk, pair, inst }) {
    const pl = palms.map(() => []), k = slice.k
    for (let q = 0; q < 46; q++) {
      const s = s0 + rnd() * SLICE, side = q % 2 ? 1 : -1, d = 2.5 + Math.pow(rnd(), 1.4) * 46, x = beside(s, side, d); if (Math.abs(x - pathX(s)) < 9 || noise(x, s, 15) < 0.33) continue
      pl[q % 3].push(put(x, s, { r: d < 9 ? (side > 0 ? Math.PI : 0) + (rnd() - 0.5) * 1.8 : rnd() * TAU, s: 0.85 + rnd() * 0.5, c: tint(0.25) }))
    }
    pl.forEach((l, i) => { pair(slice, g, palms[i].trunk, palmsLo[i].trunk, bark, bare(l), true); pair(slice, g, palms[i].leaves, palmsLo[i].leaves, leaf, l, true) })
    for (let q = 0; q < 60; q++) { const s = s0 + rnd() * SLICE, d = 9 + Math.pow(rnd(), 1.4) * 40, x = beside(s, q % 2 ? 1 : -1, d); bs[q % bs.length].push(put(x, s, { s: 1.1 + rnd() * 1.1, sy: 0.9 + rnd() * 0.8, c: tint(0.4) })) }
    for (let q = 0; q < 520; q++) { const s = s0 + rnd() * SLICE, d = 7 + Math.pow(rnd(), 1.5) * 26, x = beside(s, q % 2 ? 1 : -1, d), z = rnd(), h = noise(x, s, 10); add(h > 0.55 && z < 0.6 ? 'hibiscus' : z < 0.35 ? 'tropic1' : z < 0.6 ? 'fern' : z < 0.8 ? 'grassy' : 'nettle', x, s, z < 0.35 ? 0.85 + rnd() * 0.5 : 0.7 + rnd() * 0.4) }
    for (let q = 0; q < 260; q++) { const s = s0 + rnd() * SLICE, x = beside(s, q % 2 ? 1 : -1, 42 + Math.pow(rnd(), 1.1) * 150); farTree(rnd() < 0.55 ? 'palmfar' : FAR[Math.floor(rnd() * 6)], x, s, 8 + rnd() * 6) }
    for (let q = 0; q < 12; q++) { const s = s0 + rnd() * SLICE, x = beside(s, q % 2 ? 1 : -1, (rnd() - 0.6) * 5); if (Math.abs(x - pathX(s)) > 8) rk[q % 5].push(put(x, s, { y: Math.max(ground(x, s), -0.3) + 0.03, s: 0.3 + Math.pow(rnd(), 2) * 1.3, tx: rnd(), tz: rnd() })) }
    // Tall green-topped rocks standing in the water
    const cl = cliffs.map(() => [])
    for (let q = 0; q < 2; q++) {
      const s = s0 + rnd() * SLICE, side = q ? 1 : -1, room = side > 0 ? bankR(s) : bankL(s), off = room > 60 ? 26 + rnd() * 60 : 0; if (!off || rnd() < 0.35) continue
      const x = pathX(s) + side * off, sc = 3 + rnd() * 3.4, i = q % 2
      cl[i].push({ x, y: -4, z: -(s - s0), r: rnd() * TAU, s: sc, sy: sc * (1.6 + rnd() * 0.9) }); cl[1 - i].push({ x: x + sc * 1.4, y: -4, z: -(s - s0) + sc, r: rnd() * TAU, s: sc * 0.8, sy: sc * (1.3 + rnd() * 0.8) })
    }
    cl.forEach((l, i) => inst(g, cliffs[i], wall, l))
    huts.fill(slice, g, s0, { beside, rnd })
  }
  scene.add(water)

  return {
    glow, steps: SLICES, buildSlice, slices, leaf, stone, rocks,
    /** Puts every slice where the next lap needs it, and hides what cannot be seen. */
    update(s, behind = 0) {
      const reach = lerp(200, 560, U.uOpen.value)
      for (const c of slices) {
        const lap = Math.ceil((s - 16 - behind - (c.k + 1) * SLICE) / LAP), at = c.k * SLICE + lap * LAP, d = at - s
        const seen = d < reach
        c.g.visible = c.w.visible = seen
        if (!seen) continue
        c.g.position.z = c.w.position.z = -at
        c.detail.visible = d < U.uNear.value * 1.6
        const near = d < U.uNear.value ? 0 : d < U.uNear.value * 1.7 ? 1 : 2; if (near !== c.near) { c.near = near; for (const f of c.lod) f(near) }
      }
    },
    dispose() { for (const c of slices) { scene.remove(c.g); c.g.traverse((m) => { if (m.isInstancedMesh) m.dispose(); m.geometry?.dispose() }); c.w.geometry.dispose() } scene.remove(water); for (const m of trash) m.dispose() },
  }
}

/** Thatched huts on stilts, joined by a boardwalk; beach umbrellas; little sailing boats. */
function makeHuts(thatch, wood) {
  const box = (o, x, y, z, w, h, d, c) => { const g = new T.BoxGeometry(w, h, d).toNonIndexed(), p = g.attributes.position, n = g.attributes.normal; for (let i = 0; i < p.count; i++) { o.p.push(p.getX(i) + x, p.getY(i) + y, p.getZ(i) + z); o.n.push(n.getX(i), n.getY(i), n.getZ(i)); const k = 0.9 + 0.2 * hash(Math.floor(i / 6) + x, y + z); o.c.push(c[0] * k, c[1] * k, c[2] * k) } }
  const geo = (o) => { const g = new T.BufferGeometry(); for (const [k, a, s] of [['position', o.p, 3], ['normal', o.n, 3], ['color', o.c, 3], ['uv', o.u, 2]]) if (a) g.setAttribute(k, new T.Float32BufferAttribute(a, s)); return g }
  const TEAK = [0.34, 0.20, 0.10], PALE = [0.55, 0.38, 0.22], DARK = [0.10, 0.06, 0.035], WHITE = [0.85, 0.82, 0.74]
  const hut = { p: [], n: [], c: [] }
  for (const x of [-2.6, 0, 2.6]) for (const z of [-2.6, 0, 2.6]) box(hut, x, 0.1, z, 0.22, 3.6, 0.22, TEAK)
  box(hut, 0, 1.75, 0.5, 6.6, 0.16, 7.4, PALE); box(hut, 0, 3.1, -0.4, 4.6, 2.6, 4.4, PALE); box(hut, 0, 2.95, 1.84, 1.7, 2.2, 0.08, DARK); box(hut, -1.6, 3.2, 1.83, 0.9, 1.0, 0.07, [1.6, 1.05, 0.45]); box(hut, 1.6, 3.2, 1.83, 0.9, 1.0, 0.07, [1.6, 1.05, 0.45])
  for (const x of [-3.2, 3.2]) { for (let z = -3; z <= 4; z += 1) box(hut, x, 2.25, z, 0.09, 0.9, 0.09, TEAK); box(hut, x, 2.7, 0.5, 0.1, 0.08, 7.3, TEAK) }
  for (const x of [-2.7, 2.7]) box(hut, x, 3.1, 3.4, 0.16, 2.7, 0.16, TEAK)
  for (let i = 0; i < 6; i++) box(hut, 0, 1.5 - i * 0.32, 4.4 + i * 0.28, 1.1, 0.07, 0.26, PALE)
  const roof = { p: [], n: [], u: [] }
  { const E = 4.0, F = 4.6, y0 = 3.95, y1 = 7.0, r = 0.9, quad = (a, b, c, d) => { const n = V().crossVectors(b.clone().sub(a), d.clone().sub(a)).normalize(); for (const [q, u, v] of [[a, 0, 0], [b, 3, 0], [c, 2, 2], [a, 0, 0], [c, 2, 2], [d, 1, 2]]) { roof.p.push(q.x, q.y, q.z); roof.n.push(n.x, n.y, n.z); roof.u.push(u, v) } }, A = [V(-E, y0, F), V(E, y0, F), V(E, y0, -F + 0.6), V(-E, y0, -F + 0.6)], B = [V(-r, y1, r), V(r, y1, r), V(r, y1, -r), V(-r, y1, -r)]
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, m = (a, b) => a.clone().lerp(b, 0.45).add(V(0, -0.35, 0)); const a1 = m(A[i], B[i]), b1 = m(A[j], B[j]); quad(A[i], A[j], b1, a1); quad(a1, b1, B[j], B[i]); quad(A[i].clone().add(V(0, -0.35, 0)), A[j].clone().add(V(0, -0.35, 0)), A[j], A[i]) } quad(B[0], B[1], B[2], B[3]) }
  const walk = { p: [], n: [], c: [] }; for (let i = 0; i < 40; i++) box(walk, 0, 1.55, i * 0.5 - 9.75, 1.7, 0.08, 0.42, PALE); for (let i = 0; i < 6; i++) for (const x of [-0.8, 0.8]) box(walk, x, 0.2, i * 3.6 - 9, 0.16, 3.0, 0.16, TEAK)
  // Umbrella with two loungers, and a boat with a coloured sail
  const shade = { p: [], n: [], c: [] }; box(shade, 0, 1.1, 0, 0.07, 2.3, 0.07, WHITE)
  for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU, b = ((i + 1) / 12) * TAU, r = 1.6, c = i % 2 ? [0.9, 0.88, 0.8] : [0.85, 0.10, 0.12], n = V(Math.cos(a), 1.2, Math.sin(a)).normalize(); for (const q of [V(0, 2.75, 0), V(Math.cos(b) * r, 2.05, Math.sin(b) * r), V(Math.cos(a) * r, 2.05, Math.sin(a) * r)]) { shade.p.push(q.x, q.y, q.z); shade.n.push(n.x, n.y, n.z); shade.c.push(...c) } }
  for (const x of [-1.05, 1.05]) { box(shade, x, 0.34, 0.2, 0.68, 0.10, 1.5, WHITE); box(shade, x, 0.58, -0.70, 0.68, 0.50, 0.10, WHITE); box(shade, x, 0.15, 0.6, 0.6, 0.3, 0.06, TEAK) }
  const boat = { p: [], n: [], c: [] }
  { const N = 14, hull = []; for (let i = 0; i <= N; i++) { const t = i / N, z = (t - 0.5) * 6.4, w = 0.95 * Math.pow(Math.sin(Math.PI * Math.min(1, 0.06 + t * 0.9)), 0.6), y = 0.55 + 0.45 * Math.pow(Math.abs(t - 0.45) * 2, 2.5); hull.push([V(-w, y, z), V(-w * 0.7, 0.05, z), V(0, -0.35, z * 0.94), V(w * 0.7, 0.05, z), V(w, y, z)]) }
    const tri = (a, b, c, col) => { const n = V().crossVectors(b.clone().sub(a), c.clone().sub(a)).normalize(); for (const q of [a, b, c]) { boat.p.push(q.x, q.y, q.z); boat.n.push(n.x, n.y, n.z); boat.c.push(...col) } }
    for (let i = 0; i < N; i++) for (let j = 0; j < 4; j++) { const c = j === 0 || j === 3 ? WHITE : [0.05, 0.28, 0.42]; tri(hull[i][j], hull[i + 1][j], hull[i][j + 1], c); tri(hull[i][j + 1], hull[i + 1][j], hull[i + 1][j + 1], c) }
    box(boat, 0, 3.4, -0.3, 0.10, 6.4, 0.10, TEAK); box(boat, 0, 1.15, 1.1, 0.07, 0.07, 2.9, TEAK)
    const cl = [[0.92, 0.88, 0.78], [0.95, 0.42, 0.10], [0.92, 0.88, 0.78], [0.10, 0.45, 0.62]]; for (let i = 0; i < 8; i++) { const a = i / 8, b = (i + 1) / 8, P = (t, e) => V(0.35 * Math.sin(Math.PI * t) * e, 1.3 + 5.1 * t, -0.2 + e * 2.7 * (1 - t)), c = cl[Math.floor(i / 2)]; for (let j = 0; j < 3; j++) { const e = j / 3, f = (j + 1) / 3; tri(P(a, e), P(a, f), P(b, e), c); tri(P(b, e), P(a, f), P(b, f), c) } }
    tri(V(0, 5.6, -0.4), V(0.15, 1.2, -0.5), V(0, 1.0, -3.2), [0.92, 0.88, 0.78]) }
  const G = { hut: geo(hut), roof: geo(roof), walk: geo(walk), shade: geo(shade), boat: geo(boat) }
  const put = (g, geoName, mat, x, y, z, r, s = 1) => { const m = new T.Mesh(G[geoName], mat); m.position.set(x, y, z); m.rotation.y = r; m.scale.setScalar(s); m.castShadow = m.receiveShadow = true; m.layers.enable(3); g.add(m); return m }
  return { fill(slice, g, s0, { beside, rnd }) {
    const k = slice.k, z = (s) => -(s - s0)
    if ([4, 5, 11, 12, 18, 19].includes(k)) for (let q = 0; q < 2; q++) { const s = s0 + 9 + q * 20, side = -1, x = Math.min(beside(s, side, -5.5), pathX(s) - 12.5), r = Math.PI / 2 - 0.12; put(g, 'hut', wood, x, 0, z(s), r); put(g, 'roof', thatch, x, 0, z(s), r); const far = beside(s, side, 4), len = Math.abs(x - far); for (let e = 0; e * 20 < len; e++) put(g, 'walk', wood, x - 4 - 9.75 - e * 20, 0.05, z(s), Math.PI / 2) }
    for (let q = 0; q < 3; q++) { const s = s0 + 6 + q * 13 + rnd() * 4, side = rnd() < 0.5 ? -1 : 1, x = beside(s, side, 3.5 + rnd() * 2); if (Math.abs(x - pathX(s)) > 9 && rnd() < 0.75) put(g, 'shade', wood, x, ground(x, s) - 0.05, z(s), rnd() * TAU) }
    if (k % 3 === 1) { const s = s0 + rnd() * SLICE, room = bankR(s), x = pathX(s) + (room > 40 ? 18 + rnd() * 20 : Math.max(9.5, room - 4)); put(g, 'boat', wood, x, 0.05, z(s), rnd() * TAU, 1 + rnd() * 0.3) }
  } }
}
