// Car bodies, lofted from a side profile and a plan profile. Nose points to -z.
import * as T from 'three'
import { dress, join, box, bar } from './gfx.js'

const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t
/** Smooth line through points that never overshoots. */
function curve(p) {
  const n = p.length, d = [], m = []
  for (let i = 0; i < n - 1; i++) d.push((p[i + 1][1] - p[i][1]) / (p[i + 1][0] - p[i][0]))
  m[0] = d[0]; m[n - 1] = d[n - 2]
  for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i])
  return (x) => {
    x = clamp(x, p[0][0], p[n - 1][0]); let i = 0; while (i < n - 2 && x > p[i + 1][0]) i++
    const h = p[i + 1][0] - p[i][0], t = (x - p[i][0]) / h, a = t * t * (3 - 2 * t), b = t * (1 - t) ** 2, c = t * t * (t - 1)
    return p[i][1] * (1 - a) + p[i + 1][1] * a + h * (m[i] * b + m[i + 1] * c)
  }
}

/** top: bonnet, waist and boot line. plan: half width. cab: glasshouse. ax: axles. */
const SPEC = {
  kaze: { L: 4.1, W: 0.82, yb: 0.22, top: [[-2.05, 0.6], [-1.9, 0.7], [-0.8, 0.84], [0.9, 0.9], [1.55, 0.95], [2.05, 0.9]], plan: [[-2.05, 0.88], [-1.6, 0.97], [0, 1], [1.6, 0.98], [2.05, 0.92]], cab: { fb: -0.85, rf: -0.12, rr: 1.0, rb: 1.8, y: 1.3, wb: 0.86, wr: 0.68, b: 0.62 }, ax: [-1.28, 1.2], r: 0.32, flare: 0.02, tail: 'block', nose: 'pop', wing: 'lip', two: 1 },
  suzume: { L: 3.85, W: 0.86, yb: 0.2, top: [[-1.92, 0.62], [-1.7, 0.76], [-0.95, 0.9], [0.9, 0.96], [1.92, 0.99]], plan: [[-1.92, 0.8], [-1.4, 0.98], [0, 0.98], [1.4, 1], [1.92, 0.9]], cab: { fb: -1.05, rf: -0.25, rr: 1.35, rb: 1.86, y: 1.46, wb: 0.87, wr: 0.7, b: 0.35 }, ax: [-1.22, 1.22], r: 0.34, flare: 0.05, tail: 'boomerang', nose: 'round', wing: 'roof' },
  ronin: { L: 4.55, W: 0.92, yb: 0.17, top: [[-2.27, 0.6], [-2.1, 0.74], [-0.9, 0.88], [0.9, 0.93], [1.6, 0.98], [2.27, 0.95]], plan: [[-2.27, 0.88], [-1.75, 0.98], [0, 0.97], [1.5, 1], [2.27, 0.92]], cab: { fb: -0.9, rf: -0.15, rr: 0.95, rb: 1.72, y: 1.34, wb: 0.84, wr: 0.66, b: 0.55 }, ax: [-1.4, 1.32], r: 0.35, flare: 0.05, tail: 'round4', nose: 'slim', wing: 'gt' },
  kitsune: { L: 4.3, W: 0.92, yb: 0.14, top: [[-2.15, 0.48], [-1.9, 0.6], [-1.1, 0.8], [-0.4, 0.84], [0.8, 0.88], [1.6, 0.94], [2.15, 0.88]], plan: [[-2.15, 0.7], [-1.75, 0.92], [-1.2, 1], [0, 0.93], [1.3, 1.02], [2.15, 0.82]], cab: { fb: -0.75, rf: 0, rr: 0.7, rb: 1.75, y: 1.2, wb: 0.82, wr: 0.58, b: 0.6 }, ax: [-1.3, 1.24], r: 0.34, flare: 0.07, tail: 'full', nose: 'slim', wing: 'lip', wide: 1 },
  shinobi: { L: 4.6, W: 0.93, yb: 0.15, top: [[-2.3, 0.5], [-2.05, 0.66], [-1, 0.84], [0, 0.87], [1.1, 0.92], [1.7, 0.98], [2.3, 0.88]], plan: [[-2.3, 0.74], [-1.8, 0.94], [-1.35, 1], [0, 0.93], [1.35, 1.03], [2.3, 0.84]], cab: { fb: -0.35, rf: 0.35, rr: 0.95, rb: 2.05, y: 1.25, wb: 0.82, wr: 0.6, b: 0.85 }, ax: [-1.48, 1.34], r: 0.36, flare: 0.07, tail: 'blades', nose: 'slant', wing: 'duck' },
  raijin: { L: 4.65, W: 0.97, yb: 0.13, top: [[-2.32, 0.6], [-2.15, 0.76], [-1, 0.9], [0.9, 0.95], [1.7, 1.02], [2.32, 0.98]], plan: [[-2.32, 0.9], [-1.8, 1], [-1.35, 1.02], [0, 0.95], [1.4, 1.04], [2.32, 0.94]], cab: { fb: -0.95, rf: -0.2, rr: 0.9, rb: 1.85, y: 1.34, wb: 0.84, wr: 0.65, b: 0.55 }, ax: [-1.42, 1.36], r: 0.37, flare: 0.08, tail: 'round4big', nose: 'mask', wing: 'gtbig', scoop: 1, wide: 1 },
  akuma: { L: 4.6, W: 1.0, yb: 0.11, top: [[-2.3, 0.36], [-2, 0.5], [-1.2, 0.76], [-0.5, 0.8], [0.7, 0.92], [1.6, 1], [2.3, 0.94]], plan: [[-2.3, 0.72], [-1.8, 0.96], [-1.35, 1.01], [-0.2, 0.9], [1.35, 1.05], [2.3, 0.95]], cab: { fb: -1.1, rf: 0, rr: 0.5, rb: 1.75, y: 1.14, wb: 0.78, wr: 0.54, b: 0.45 }, ax: [-1.4, 1.36], r: 0.37, flare: 0.09, tail: 'arrow', nose: 'blade', wing: 'swan', louvre: 1, wide: 1 },
  ryujin: { L: 4.75, W: 1.02, yb: 0.09, top: [[-2.37, 0.3], [-2, 0.46], [-1.35, 0.74], [-0.6, 0.76], [0.6, 0.86], [1.5, 0.98], [2.37, 0.8]], plan: [[-2.37, 0.62], [-1.9, 0.9], [-1.4, 1.02], [-0.1, 0.82], [1.4, 1.06], [2.37, 0.9]], cab: { fb: -1.25, rf: -0.1, rr: 0.45, rb: 1.95, y: 1.12, wb: 0.74, wr: 0.48, b: 0.5 }, ax: [-1.45, 1.42], r: 0.38, flare: 0.1, tail: 'dragon', nose: 'fang', wing: 'float', louvre: 1, wide: 1, lines: 1 },
}
export const specOf = (id) => SPEC[id]

/** Skins a grid of points. want(i, j) picks [colour, kind, value] or null to leave a hole. */
function skin(rows, want, split = []) {
  const parts = new Map(), nr = rows.length, nc = rows[0].length
  // Smooth normals over the whole sheet, except across the columns listed in split.
  const at = (i, j) => rows[i][j], N = rows.map((r) => r.map(() => [new T.Vector3(), new T.Vector3()])), a = new T.Vector3(), b = new T.Vector3()
  for (let i = 0; i < nr - 1; i++) for (let j = 0; j < nc - 1; j++) {
    a.subVectors(at(i + 1, j + 1), at(i, j)); b.subVectors(at(i, j + 1), at(i + 1, j)); const n = a.clone().cross(b)
    for (const [p, q, side] of [[i, j, 1], [i + 1, j, 1], [i, j + 1, 0], [i + 1, j + 1, 0]]) { if (split.includes(q)) N[p][q][side].add(n); else { N[p][q][0].add(n); N[p][q][1].add(n) } }
  }
  for (let i = 0; i < nr - 1; i++) for (let j = 0; j < nc - 1; j++) {
    const w = want(i, j); if (!w) continue
    const key = w.join(); if (!parts.has(key)) parts.set(key, { w, p: [], n: [] })
    const o = parts.get(key)
    for (const [x, y, s] of [[i, j, 1], [i + 1, j + 1, 0], [i + 1, j, 1], [i, j, 1], [i, j + 1, 0], [i + 1, j + 1, 0]]) { const v = at(x, y), m = N[x][y][s].clone().normalize(); o.p.push(v.x, v.y, v.z); o.n.push(-m.x, -m.y, -m.z) }
  }
  return [...parts.values()].map(({ w, p, n }) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(p), 3)); g.setAttribute('normal', new T.BufferAttribute(new Float32Array(n), 3)); return dress(g, ...w) })
}
const mirrored = (half) => [...half.map((p) => new T.Vector3(-p.x, p.y, p.z)), ...half.slice(0, -1).reverse()] // left sill, over the top, right sill
const DARK = '#07070c', RED = '#ff0a18', AMBER = '#ff7a10'

export function carBody(id) {
  const s = SPEC[id], H = s.L / 2, top = curve(s.top), plan = curve(s.plan), out = [], ra = s.r + 0.055, cy = s.r
  const width = (z) => s.W * plan(z) + s.ax.reduce((a, q) => a + s.flare * Math.exp(-(((z - q) / 0.4) ** 2)), 0)
  // Stations: even spacing, plus extra around the wheel arches so they come out round.
  const zs = new Set(); for (let i = 0; i <= 44; i++) zs.add(+(-H + (s.L * i) / 44).toFixed(3))
  for (const q of s.ax) for (let i = 0; i <= 14; i++) zs.add(+(q - Math.cos((i / 14) * Math.PI) * ra).toFixed(3))
  const Z = [...zs].sort((a, b) => a - b).filter((z, i, l) => !i || z - l[i - 1] > 0.012)
  const deep = curve([[-H, s.yb + 0.12], [-H + 0.25, s.yb], [H - 0.3, s.yb], [H, s.yb + 0.16]])
  const rows = Z.map((z) => {
    const w = width(z), t = top(z), y0 = deep(z); let arch = 0
    for (const q of s.ax) { const d = Math.abs(z - q); if (d <= ra) arch = Math.max(arch, cy + Math.sqrt(Math.max(0, ra * ra - d * d))) }
    const mid = lerp(y0, t, 0.52), P = [[w * 0.95, y0], [w * 0.985, lerp(y0, mid, 0.4)], [w, mid], [w * 0.985, lerp(mid, t, 0.62)], [w * 0.9, t - 0.025], [w * 0.62, t + 0.012], [0, t + 0.028]]
    return mirrored(P.map(([x, y], i) => new T.Vector3(x, Math.max(y, arch ? arch + i * 0.004 : 0), z)))
  })
  const two = s.two, crease = [3, 9]
  out.push(...skin(rows, (i, j) => { const side = Math.min(j, 11 - j); if (side < 1) return [s.wide ? DARK : two ? '#0b0b10' : '#ffffff', s.wide || two ? 0 : 1, 0]; if (two && side === 1) return ['#0b0b10', 1, 0]; return ['#ffffff', 1, 0] }, crease))
  // Nose and tail are closed with flat panels, which the lamps sit on.
  for (const [row, back] of [[rows[0], 0], [rows.at(-1), 1]]) {
    const c = new T.Vector3(0, (row[0].y + row[6].y) / 2, row[0].z), p = [], n = []
    for (let i = 0; i < row.length; i++) { const a = row[i], b = row[(i + 1) % row.length], t = back ? [c, b, a] : [c, a, b]; for (const v of t) { p.push(v.x, v.y, v.z); n.push(0, 0, back ? 1 : -1) } }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(p), 3)); g.setAttribute('normal', new T.BufferAttribute(new Float32Array(n), 3)); out.push(dress(g, '#ffffff', 1))
  }
  // Glasshouse.
  const c = s.cab, belt = (z) => top(z) - 0.03, cz = new Set([c.fb, c.rf, c.rr, c.rb, c.b - 0.045, c.b + 0.045]); for (let i = 0; i <= 34; i++) cz.add(+lerp(c.fb, c.rb, i / 34).toFixed(3))
  const roof = curve([[c.fb, belt(c.fb)], [lerp(c.fb, c.rf, 0.5), lerp(belt(c.fb), c.y, 0.56)], [c.rf, c.y - 0.03], [lerp(c.rf, c.rr, 0.45), c.y], [c.rr, c.y - 0.035], [lerp(c.rr, c.rb, 0.5), lerp(c.y, belt(c.rb), 0.42)], [c.rb, belt(c.rb)]])
  const CZ = [...cz].sort((a, b) => a - b), cab = CZ.map((z) => {
    const y = Math.max(roof(z), belt(z)), b = belt(z), f = clamp((y - b) / (c.y - b), 0, 1), wb = c.wb * plan(z) * (z > c.rr ? lerp(1, 0.9, (z - c.rr) / (c.rb - c.rr)) : 1) * (s.W / 0.92) * 0.98, wr = lerp(wb * 0.97, c.wr * (s.W / 0.92), f)
    return mirrored([[wb, b], [lerp(wb, wr, 0.55) + 0.02 * f, lerp(b, y, 0.6)], [wr, y - 0.055 * f], [wr * 0.88, y - 0.008], [0, y + 0.02 * f]].map(([x, h]) => new T.Vector3(x, h, z)))
  })
  out.push(...skin(cab, (i, j) => {
    const z = (CZ[i] + CZ[i + 1]) / 2, k = Math.min(j, 7 - j), y = roof(z) - belt(z), full = c.y - belt(z)
    if (k === 2) return ['#ffffff', 1, 0]
    if (k === 3) { if (z < c.rf) return ['#8fa8d0', 2, 0]; if (z < c.rr) return s.louvre ? ['#101018', 2, 0] : ['#ffffff', 1, 0]; return s.louvre && i % 3 === 0 ? ['#15151c', 0, 0] : ['#7088b0', 2, 0] }
    if (Math.abs(z - c.b) < 0.05) return ['#0a0a10', 0, 0]
    if (y < full * 0.2 || z > lerp(c.rr, c.rb, 0.36)) return ['#ffffff', 1, 0]
    return ['#7f98c4', 2, 0]
  }, [2, 6]))

  /* -- details -- */
  const t = H + 0.004, tw = s.W * plan(H), ty = top(H), nz = -H, nw = s.W * plan(-H), ny = top(-H), add = (...a) => out.push(box(...a)), pair = (f) => { f(1); f(-1) }
  // Tub under the body, so you never see through the arches.
  const slim = Math.min(...Z.filter((z) => Math.abs(z) < H * 0.8).map((z) => width(z))); add(slim * 1.5, 0.34, s.L * 0.8, 0, 0.36, 0, '#030306'); add(slim * 1.84, 0.3, s.ax[1] - s.ax[0] - s.r * 2.6, 0, s.yb + 0.17, (s.ax[0] + s.ax[1]) / 2, '#030306')
  const disc = (r, d, x, y, z, color, kind, v) => out.push(dress(new T.CylinderGeometry(r, r, d, 28).rotateX(Math.PI / 2).translate(x, y, z), color, kind, v))
  const ring = (r, w, x, y, z, color, kind, v) => out.push(dress(new T.TorusGeometry(r, w, 8, 32).translate(x, y, z), color, kind, v))
  // Rear: dark panel, lamps, plate, diffuser, pipes.
  const py = ty - 0.2
  if (s.tail !== 'blades') add(tw * 1.72, 0.2, 0.03, 0, py, t, '#060609', 2)
  const lamp = (w, h, x, y, z = t + 0.02, v = 1.5, color = RED) => add(w, h, 0.03, x, y, z, color, 5, v)
  if (s.tail === 'block') pair((d) => { lamp(0.34, 0.13, d * tw * 0.6, py + 0.01); add(0.1, 0.13, 0.03, d * tw * 0.82, py + 0.01, t + 0.02, AMBER, 4, 1.1) })
  if (s.tail === 'boomerang') pair((d) => { lamp(0.09, 0.36, d * tw * 0.86, py + 0.04); lamp(0.34, 0.06, d * tw * 0.66, py - 0.1); lamp(0.2, 0.04, d * tw * 0.7, py + 0.08) })
  if (s.tail === 'round4' || s.tail === 'round4big') { const big = s.tail === 'round4big' ? 1.14 : 1; pair((d) => { for (const [x, r] of [[0.77, 0.094], [0.44, 0.094]]) { ring(r * big, 0.021, d * tw * x, py, t + 0.02, RED, 5, 2); disc(r * big * 0.55, 0.03, d * tw * x, py, t + 0.015, RED, 5, 1.2) } }) }
  if (s.tail === 'full') { lamp(tw * 1.62, 0.05, 0, py + 0.05, t + 0.02, 2); pair((d) => { lamp(0.32, 0.05, d * tw * 0.64, py - 0.04, t + 0.02, 1.4) }) }
  if (s.tail === 'blades') { add(tw * 1.7, 0.26, 0.03, 0, py - 0.02, t, '#060609', 2); pair((d) => { for (const k of [0, 1, 2]) lamp(0.42 - k * 0.07, 0.035, d * tw * (0.64 + k * 0.03), py + 0.07 - k * 0.075, t + 0.02, 2) }) }
  if (s.tail === 'arrow') pair((d) => { for (const k of [0, 1, 2]) for (const m of [1, -1]) out.push(bar([d * tw * (0.42 + k * 0.17), py, t + 0.02], [d * tw * (0.53 + k * 0.17), py + m * 0.09, t + 0.02], 0.028, RED, 5, 2.2)) })
  if (s.tail === 'dragon') { const pts = []; for (let i = 0; i <= 40; i++) { const u = (i / 40) * 2 - 1; pts.push([u * tw * 0.9, py + 0.02 + Math.abs(u) ** 1.6 * 0.12 - Math.exp(-((u / 0.12) ** 2)) * 0.09, t + 0.02]) } for (let i = 0; i < 40; i++) out.push(bar(pts[i], pts[i + 1], 0.034, RED, 5, 2.4)); pair((d) => lamp(0.02, 0.24, d * tw * 0.93, py - 0.14, t + 0.01, 1.6)) }
  add(0.36, 0.115, 0.025, 0, py - 0.225, t + 0.012, '#d8ffe0', 4, 0.42); for (const x of [-0.12, -0.05, 0.03, 0.11]) add(0.035, 0.065, 0.01, x, py - 0.235, t + 0.028, '#04140a')
  add(tw * 1.55, 0.13, 0.12, 0, s.yb + 0.16, H - 0.02, '#08080c'); for (let i = -3; i <= 3; i++) add(0.02, 0.14, 0.3, i * 0.17, s.yb + 0.1, H - 0.08, '#111118')
  const pipes = s.wide ? [0.34, 0.5] : [0.52]
  pair((d) => { for (const x of pipes) { out.push(dress(new T.CylinderGeometry(0.062, 0.062, 0.2, 18, 1, true).rotateX(Math.PI / 2).translate(d * x, s.yb + 0.17, H + 0.03), '#c8d0e0', 3)); disc(0.05, 0.02, d * x, s.yb + 0.17, H + 0.02, '#ff5a1a', 4, 0.35) } })
  add(0.34, 0.022, 0.02, 0, c.y - 0.075, c.rr + 0.06, RED, 5, 1)
  // Front: grille, lamps, splitter.
  add(nw * 1.3, 0.13, 0.03, 0, s.yb + 0.17, nz - 0.005, '#050508'); add(nw * 1.9, 0.03, 0.34, 0, s.yb + 0.03, nz + 0.12, '#0a0a10')
  const white = '#dfeaff', hz = nz - 0.006, hy = ny - 0.075
  if (s.nose === 'pop') pair((d) => { add(0.34, 0.13, 0.05, d * nw * 0.68, hy, hz, white, 4, 3.2); add(0.2, 0.05, 0.03, d * nw * 0.7, hy - 0.14, hz, AMBER, 4, 1) })
  else if (s.nose === 'round') pair((d) => { disc(0.13, 0.05, d * nw * 0.72, hy - 0.04, hz, white, 4, 2.6); ring(0.15, 0.015, d * nw * 0.72, hy - 0.04, hz, white, 4, 4) })
  else if (s.nose === 'mask') { pair((d) => { add(0.36, 0.08, 0.04, d * nw * 0.7, hy, hz, white, 4, 3.4); add(0.05, 0.2, 0.04, d * nw * 0.93, hy - 0.1, hz, white, 4, 2) }); add(nw * 0.9, 0.2, 0.03, 0, hy - 0.1, hz, '#050508') }
  else pair((d) => { out.push(bar([d * nw * 0.36, hy - 0.03, hz], [d * nw * 0.96, hy + 0.05, hz + 0.05], 0.045, white, 4, 3.6)); if (s.nose === 'fang' || s.nose === 'blade') out.push(bar([d * nw * 0.92, hy, hz], [d * nw * 0.7, s.yb + 0.08, hz], 0.03, white, 4, 2.6)) })
  // Mirrors, door lines, side skirt.
  pair((d) => { add(0.17, 0.1, 0.12, d * (c.wb * s.W / 0.92 + 0.12), belt(c.rf) + 0.09, lerp(c.fb, c.rf, 0.6), '#ffffff', 1); add(0.03, 0.05, s.ax[1] - s.ax[0] - ra * 2.1, d * (width(0) * 0.965), s.yb + 0.02, (s.ax[0] + s.ax[1]) / 2, '#ffffff', 6, s.lines ? 2.6 : 1.1) })
  // Wings.
  const wing = (y, z, w, d, h) => { out.push(dress(new T.BoxGeometry(w * 2, 0.035, d).rotateX(-0.12).translate(0, y, z), '#0c0c12', 1)); pair((q) => add(0.02, 0.13, d + 0.04, q * w, y - 0.02, z, '#ffffff', 1)); pair((q) => add(0.03, h, 0.14, q * w * 0.55, y - h / 2, z - 0.04, '#0a0a10')); add(w * 1.9, 0.014, 0.012, 0, y + 0.02, z + d / 2 + 0.01, RED, 5, 1.2) }
  if (s.wing === 'lip') add(tw * 1.72, 0.05, 0.2, 0, ty + 0.045, H - 0.1, '#ffffff', 1)
  if (s.wing === 'duck') out.push(dress(new T.BoxGeometry(tw * 1.8, 0.045, 0.36).rotateX(0.34).translate(0, ty + 0.1, H - 0.12), '#ffffff', 1))
  if (s.wing === 'roof') out.push(dress(new T.BoxGeometry(c.wr * 2, 0.04, 0.34).rotateX(-0.08).translate(0, c.y + 0.02, c.rr + 0.16), '#ffffff', 1))
  if (s.wing === 'gt') wing(ty + 0.3, H - 0.18, 0.8, 0.3, 0.3)
  if (s.wing === 'gtbig') wing(ty + 0.42, H - 0.16, 0.92, 0.38, 0.42)
  if (s.wing === 'swan') wing(ty + 0.36, H - 0.1, 0.98, 0.34, 0.36)
  if (s.wing === 'float') { wing(ty + 0.42, H - 0.12, 1, 0.26, 0.38); out.push(dress(new T.BoxGeometry(1.3, 0.03, 0.2).translate(0, ty + 0.27, H - 0.16), '#ffffff', 6, 1.6)); for (const d of [1, -1]) out.push(bar([d * width(-1.4) * 0.9, top(-1.3) + 0.012, -1.3], [d * 0.42, top(-2.2) + 0.03, -2.2], 0.02, '#ffffff', 6, 3)) }
  if (s.scoop) { add(0.7, 0.08, 0.5, 0, top(-1.4) + 0.05, -1.4, '#ffffff', 1); add(0.6, 0.05, 0.02, 0, top(-1.65) + 0.05, -1.66, '#050508') }
  if (id === 'raijin') pair((d) => add(0.13, 0.008, 1.3, d * 0.16, top(-1.5) + 0.034, -1.6, '#111118', 1))
  if (id === 'kaze') pair((d) => add(0.02, 0.05, 2.0, d * (width(0) * 0.997), 0.62, 0, '#0b0b10', 1))
  return { geo: join(out), spec: s, tail: [tw * 0.7, py, H + 0.1], width: width(s.ax[1]), pipes: [pipes[0], s.yb + 0.17, H + 0.1] }
}

/** One wheel, radius 1, axle along x, outer face towards +x. */
export function wheelGeo() {
  const g = [dress(new T.CylinderGeometry(1, 1, 0.72, 34, 1, true).rotateZ(Math.PI / 2), '#0b0b0f')]
  g.push(dress(new T.RingGeometry(0.8, 1, 34).rotateY(Math.PI / 2).translate(0.36, 0, 0), '#101016'))
  g.push(dress(new T.CylinderGeometry(0.8, 0.8, 0.1, 34, 1, true).rotateZ(Math.PI / 2).translate(0.33, 0, 0), '#cfd6e6', 3))
  g.push(dress(new T.CircleGeometry(0.8, 34).rotateY(Math.PI / 2).translate(0.12, 0, 0), '#050507'))
  g.push(dress(new T.TorusGeometry(0.79, 0.017, 6, 40).rotateY(Math.PI / 2).translate(0.38, 0, 0), '#ffffff', 6, 1.3))
  for (let i = 0; i < 10; i++) g.push(dress(new T.BoxGeometry(0.1, 0.74, 0.085).translate(0.33, 0.41, 0).rotateX((i / 10) * Math.PI * 2 + (i % 2 ? 0.1 : -0.1)), '#8a90a4', 3))
  g.push(dress(new T.CylinderGeometry(0.12, 0.12, 0.16, 12).rotateZ(Math.PI / 2).translate(0.34, 0, 0), '#e8ecf6', 3))
  g.push(dress(new T.CylinderGeometry(0.5, 0.5, 0.05, 28).rotateZ(Math.PI / 2).translate(0.2, 0, 0), '#6a7084', 3), dress(new T.TorusGeometry(0.5, 0.018, 4, 28).rotateY(Math.PI / 2).translate(0.23, 0, 0), '#ff3a10', 4, 0.9))
  return join(g)
}

/* ---------- traffic ---------- */
export function trafficBody(kind) {
  const o = [], add = (...a) => o.push(box(...a)), pair = (f) => { f(1); f(-1) }
  const tyres = (w, zs, r = 0.33) => { for (const z of zs) pair((d) => o.push(dress(new T.CylinderGeometry(r, r, 0.24, 18).rotateZ(Math.PI / 2).translate(d * (w / 2 - 0.1), r, z), '#08080b'))) }
  const soft = (pts, w, color, k = 1) => { // rounded side profile
    const g = new T.ExtrudeGeometry(new T.Shape(pts.map(([z, y]) => new T.Vector2(z, y))), { depth: w - 0.16, bevelEnabled: true, bevelSize: 0.07, bevelThickness: 0.08, bevelSegments: 3 }).translate(0, 0, -(w - 0.16) / 2).rotateY(-Math.PI / 2)
    return o.push(dress(g, color, k))
  }
  if (kind === 'taxi') {
    soft([[-2.25, 0.32], [-2.25, 0.68], [-1.2, 0.86], [1.5, 0.92], [2.25, 0.86], [2.25, 0.32]], 1.76, '#ffffff'); soft([[-1.15, 0.86], [-0.5, 1.4], [0.9, 1.44], [1.6, 0.92]], 1.5, '#6f86b0', 2); add(1.36, 0.05, 1.3, 0, 1.5, 0.2, '#ffffff', 1)
    add(0.5, 0.17, 0.2, 0, 1.62, 0.1, '#fff0b0', 7, 2.6); tyres(1.76, [-1.35, 1.35])
    pair((d) => { add(0.34, 0.16, 0.04, d * 0.62, 0.72, 2.33, '#ff0a18', 5, 1.5); add(0.34, 0.13, 0.04, d * 0.6, 0.62, -2.33, '#dfeaff', 4, 2.6) }); add(0.36, 0.13, 0.03, 0, 0.6, 2.33, '#d8ffe0', 4, 0.5); add(1.6, 0.14, 0.06, 0, 0.36, 2.31, '#0a0a10')
  }
  if (kind === 'kei') {
    soft([[-1.65, 0.3], [-1.65, 0.8], [-1.3, 1.0], [-0.95, 1.62], [1.6, 1.68], [1.66, 0.3]], 1.5, '#ffffff'); add(1.32, 0.5, 0.03, 0, 1.3, 1.735, '#7f98c4', 2); pair((d) => add(0.03, 0.48, 2, d * 0.755, 1.28, 0.3, '#7f98c4', 2)); tyres(1.5, [-1.1, 1.1], 0.28)
    pair((d) => { add(0.1, 0.42, 0.04, d * 0.66, 0.92, 1.74, '#ff0a18', 5, 1.5); add(0.24, 0.18, 0.04, d * 0.52, 0.72, -1.73, '#dfeaff', 4, 2.6) }); add(0.34, 0.13, 0.03, 0, 0.6, 1.74, '#fff0a0', 4, 0.5)
  }
  if (kind === 'van') {
    soft([[-2.35, 0.32], [-2.35, 0.95], [-2.0, 1.15], [-1.5, 1.85], [2.3, 1.95], [2.36, 0.32]], 1.86, '#ffffff'); add(1.6, 0.6, 0.03, 0, 1.45, 2.44, '#7f98c4', 2); pair((d) => add(0.03, 0.5, 3, d * 0.935, 1.45, 0.3, '#7f98c4', 2)); tyres(1.86, [-1.5, 1.5])
    pair((d) => { add(0.14, 0.62, 0.04, d * 0.82, 1.05, 2.44, '#ff0a18', 5, 1.4); add(0.34, 0.16, 0.04, d * 0.66, 0.75, -2.43, '#dfeaff', 4, 2.6) }); add(0.36, 0.13, 0.03, 0, 0.72, 2.44, '#d8ffe0', 4, 0.5)
  }
  if (kind === 'truck') { // the kind of truck that wears its own light show
    add(2.4, 2.75, 5.9, 0, 2.05, 1.1, '#20222e', 1); soft([[-4.1, 0.5], [-4.1, 1.5], [-3.7, 2.6], [-2.1, 2.7], [-2.1, 0.5]], 2.3, '#ffffff'); add(2.02, 0.8, 0.05, 0, 2.1, -4.02, '#7f98c4', 2); add(2.2, 0.35, 7.6, 0, 0.62, 0, '#08080c'); tyres(2.4, [-3, 1.7, 2.8], 0.46)
    const e = 4.07; pair((d) => { add(0.05, 2.75, 0.05, d * 1.2, 2.05, e, '#ffffff', 6, 3); for (let i = 0; i < 5; i++) o.push(dress(new T.CylinderGeometry(0.1, 0.1, 0.06, 16).rotateX(Math.PI / 2).translate(d * (0.35 + i * 0.19), 0.72, e + 0.02), i % 2 ? '#ff7a10' : '#ff0a18', 5, 1.8)); for (let i = 0; i < 9; i++) add(0.05, 0.1, 0.3, d * 1.23, 0.62, -3 + i * 0.8, i % 2 ? '#ffb020' : '#ff2a90', 4, 2.4); add(0.05, 0.05, 5.9, d * 1.21, 3.42, 1.1, '#ffffff', 6, 2.6); add(0.3, 0.2, 0.05, d * 0.85, 0.85, -4.18, '#dfeaff', 4, 2.6) })
    add(2.4, 0.05, 0.05, 0, 3.42, e, '#ffffff', 6, 3); add(2.4, 0.05, 0.05, 0, 0.98, e, '#ffffff', 7, 2.4)
    for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2, b = ((i + 1) / 24) * Math.PI * 2; for (const r of [0.85, 0.6]) o.push(bar([Math.cos(a) * r, 2.2 + Math.sin(a) * r, e], [Math.cos(b) * r, 2.2 + Math.sin(b) * r, e], 0.045, '#ffffff', r > 0.7 ? 7 : 6, 2.6)) }
    for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; o.push(bar([Math.cos(a) * 0.12, 2.2 + Math.sin(a) * 0.12, e], [Math.cos(a) * 0.52, 2.2 + Math.sin(a) * 0.52, e], 0.04, i % 2 ? '#ffb020' : '#ff2a90', 4, 2.2)) }
  }
  if (kind === 'bus') {
    soft([[-5.4, 0.4], [-5.4, 1.4], [-5.2, 3], [5.35, 3.05], [5.4, 0.4]], 2.5, '#ffffff'); add(2.1, 0.8, 0.04, 0, 2.2, 5.49, '#ffe2b0', 4, 0.7); add(1.5, 0.28, 0.05, 0, 2.82, 5.49, '#ff9a1a', 4, 1.8)
    pair((d) => { for (let i = 0; i < 8; i++) add(0.03, 0.85, 1.05, d * 1.265, 2.05, -4.2 + i * 1.2, i % 3 ? '#ffe6bd' : '#d8ecff', 4, 0.9); add(0.03, 0.08, 10.4, d * 1.27, 1.3, 0, '#ffffff', 7, 1.6); add(0.26, 0.3, 0.05, d * 1, 1.05, 5.49, '#ff0a18', 5, 1.6); add(0.34, 0.2, 0.05, d * 0.92, 0.8, -5.48, '#dfeaff', 4, 2.6) }); tyres(2.5, [-3.6, 3.2], 0.48)
  }
  return join(o)
}
