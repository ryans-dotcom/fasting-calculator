// Clay. Shapes are described as distance functions that melt into each other, then turned into a
// smooth mesh, with bone weights and baked soft shadow taken from the same functions.
import * as T from 'three'

const { min, max, abs, sqrt, exp } = Math
export const smin = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k * 0.25 }
export const smax = (a, b, k) => -smin(-a, -b, k)

/* ---------- shapes ---------- */
export const ball = (cx, cy, cz, rx, ry = rx, rz = rx) => rx === ry && ry === rz
  ? (x, y, z) => sqrt((x - cx) ** 2 + (y - cy) ** 2 + (z - cz) ** 2) - rx
  : (x, y, z) => {
    x -= cx; y -= cy; z -= cz
    const a = x / rx, b = y / ry, c = z / rz, k0 = sqrt(a * a + b * b + c * c), k1 = sqrt((a / rx) ** 2 + (b / ry) ** 2 + (c / rz) ** 2)
    return k1 > 1e-6 ? k0 * (k0 - 1) / k1 : -min(rx, ry, rz)
  }
/** A tube from a to b whose radius changes along the way. */
export const tube = (a, b, ra, rb = ra) => {
  const [ax, ay, az] = a, dx = b[0] - ax, dy = b[1] - ay, dz = b[2] - az, q = 1 / (dx * dx + dy * dy + dz * dz || 1)
  return (x, y, z) => {
    x -= ax; y -= ay; z -= az
    const t = max(0, min(1, (x * dx + y * dy + z * dz) * q)), u = x - dx * t, v = y - dy * t, w = z - dz * t
    return sqrt(u * u + v * v + w * w) - (ra + (rb - ra) * t)
  }
}
export const box = (cx, cy, cz, hx, hy, hz, r) => (x, y, z) => {
  const a = abs(x - cx) - hx + r, b = abs(y - cy) - hy + r, c = abs(z - cz) - hz + r, A = max(a, 0), B = max(b, 0), C = max(c, 0)
  return sqrt(A * A + B * B + C * C) + min(max(a, b, c), 0) - r
}
/** Half space: keeps the side the normal points away from. */
export const plane = (px, py, pz, nx, ny, nz) => { const l = Math.hypot(nx, ny, nz); nx /= l; ny /= l; nz /= l; return (x, y, z) => (x - px) * nx + (y - py) * ny + (z - pz) * nz }

export class Clay {
  constructor() { this.parts = []; this.cuts = []; this.lo = [9, 9, 9]; this.hi = [-9, -9, -9] }
  /** Adds a shape, melted in by k, that follows a bone. */
  add(f, k = 0.03, bone = 0) { this.parts.push({ f, k, bone }); return this }
  dig(f, k = 0.02) { this.cuts.push({ f, k, dig: true }); return this }
  keep(f, k = 0.004) { this.cuts.push({ f, k }); return this }
  get d() {
    const P = this.parts, C = this.cuts
    return (x, y, z) => {
      let d = P[0].f(x, y, z)
      for (let i = 1; i < P.length; i++) d = smin(d, P[i].f(x, y, z), P[i].k)
      for (let i = 0; i < C.length; i++) { const c = C[i], q = c.f(x, y, z); d = smax(d, c.dig ? -q : q, c.k) }
      return d
    }
  }
}

function polygonize(f, lo, hi, h) {
  const nx = Math.ceil((hi[0] - lo[0]) / h) + 1, ny = Math.ceil((hi[1] - lo[1]) / h) + 1, nz = Math.ceil((hi[2] - lo[2]) / h) + 1
  const g = new Float32Array(nx * ny * nz), B = 6, I = (i, j, k) => i + nx * (j + ny * k)
  for (let k0 = 0; k0 < nz; k0 += B) for (let j0 = 0; j0 < ny; j0 += B) for (let i0 = 0; i0 < nx; i0 += B) {
    const c = f(lo[0] + (i0 + B / 2 - 0.5) * h, lo[1] + (j0 + B / 2 - 0.5) * h, lo[2] + (k0 + B / 2 - 0.5) * h), far = abs(c) > h * 9
    for (let k = k0; k < min(nz, k0 + B); k++) for (let j = j0; j < min(ny, j0 + B); j++) for (let i = i0; i < min(nx, i0 + B); i++) g[I(i, j, k)] = far ? c : f(lo[0] + i * h, lo[1] + j * h, lo[2] + k * h)
  }
  const id = new Int32Array(nx * ny * nz).fill(-1), pos = [], tri = []
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let n = 0, sx = 0, sy = 0, sz = 0, any = 0
    const v = [g[I(i, j, k)], g[I(i + 1, j, k)], g[I(i, j + 1, k)], g[I(i + 1, j + 1, k)], g[I(i, j, k + 1)], g[I(i + 1, j, k + 1)], g[I(i, j + 1, k + 1)], g[I(i + 1, j + 1, k + 1)]]
    for (const q of v) if (q < 0) any++
    if (!any || any === 8) continue
    for (let e = 0; e < 12; e++) {
      const a = EA[e], b = EB[e]
      if ((v[a] < 0) === (v[b] < 0)) continue
      const t = v[a] / (v[a] - v[b])
      sx += (a & 1) + t * ((b & 1) - (a & 1)); sy += (a >> 1 & 1) + t * ((b >> 1 & 1) - (a >> 1 & 1)); sz += (a >> 2) + t * ((b >> 2) - (a >> 2)); n++
    }
    id[I(i, j, k)] = pos.length / 3
    pos.push(lo[0] + (i + sx / n) * h, lo[1] + (j + sy / n) * h, lo[2] + (k + sz / n) * h)
  }
  const quad = (a, b, c, d, flip) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; flip ? tri.push(a, c, b, a, d, c) : tri.push(a, b, c, a, c, d) }
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const v = g[I(i, j, k)] < 0
    if (v !== g[I(i + 1, j, k)] < 0) quad(id[I(i, j - 1, k - 1)], id[I(i, j, k - 1)], id[I(i, j, k)], id[I(i, j - 1, k)], !v)
    if (v !== g[I(i, j + 1, k)] < 0) quad(id[I(i - 1, j, k - 1)], id[I(i - 1, j, k)], id[I(i, j, k)], id[I(i, j, k - 1)], !v)
    if (v !== g[I(i, j, k + 1)] < 0) quad(id[I(i - 1, j - 1, k)], id[I(i, j - 1, k)], id[I(i, j, k)], id[I(i - 1, j, k)], !v)
  }
  return { pos, tri }
}
const EA = [0, 2, 4, 6, 0, 1, 4, 5, 0, 1, 2, 3], EB = [1, 3, 5, 7, 2, 3, 6, 7, 4, 5, 6, 7]

/**
 * Turns clay into a geometry.
 * paint(x, y, z, n) gives a colour multiplier; uv maps the front and back of clothes to one picture.
 */
export function fire(clay, lo, hi, h, { paint, uv, bones = false, shade = clay.d, ao = 0.06, bump } = {}) {
  const f = clay.d, { pos, tri } = polygonize(f, lo, hi, h), n = pos.length / 3, e = h * 0.5
  const nor = new Float32Array(n * 3), col = new Float32Array(n * 3), si = new Uint16Array(n * 4), sw = new Float32Array(n * 4)
  const N = [0, 0, 0], P = clay.parts, sum = new Float32Array(32)
  for (let i = 0; i < n; i++) {
    let x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2]
    for (let it = 0; it < 2; it++) {
      N[0] = f(x + e, y, z) - f(x - e, y, z); N[1] = f(x, y + e, z) - f(x, y - e, z); N[2] = f(x, y, z + e) - f(x, y, z - e)
      const l = Math.hypot(...N) || 1
      N[0] /= l; N[1] /= l; N[2] /= l
      if (it === 0) { const d = max(-h * 0.6, min(h * 0.6, f(x, y, z))); x -= N[0] * d; y -= N[1] * d; z -= N[2] * d }
    }
    pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z
    if (bump) { // cloth folds: tilt the surface without moving it
      const q = 0.004, o = bump(x, y, z), gx = (bump(x + q, y, z) - o) / q, gy = (bump(x, y + q, z) - o) / q, gz = (bump(x, y, z + q) - o) / q, dn = gx * N[0] + gy * N[1] + gz * N[2]
      const a = N[0] - (gx - dn * N[0]), b = N[1] - (gy - dn * N[1]), c = N[2] - (gz - dn * N[2]), l = Math.hypot(a, b, c); nor.set([a / l, b / l, c / l], i * 3)
    } else nor.set(N, i * 3)
    const s1 = shade(x + N[0] * ao, y + N[1] * ao, z + N[2] * ao) / ao, s2 = shade(x + N[0] * ao * 0.4, y + N[1] * ao * 0.4, z + N[2] * ao * 0.4) / (ao * 0.4)
    const o = 0.45 + 0.55 * max(0, min(1, (s1 + s2) * 0.52)), c = paint ? paint(x, y, z, N) : null
    col[i * 3] = o * (c ? c[0] : 1); col[i * 3 + 1] = o * (c ? c[1] : 1); col[i * 3 + 2] = o * (c ? c[2] : 1)
    if (bones) {
      sum.fill(0)
      let near = 9
      const ds = P.map((p) => { const d = p.f(x, y, z); if (d < near) near = d; return d })
      ds.forEach((d, j) => { sum[P[j].bone] = max(sum[P[j].bone], exp(-(d - near) * 42)) })
      let tot = 0
      for (let k = 0; k < 4; k++) {
        let b = 0, w = 0
        for (let j = 0; j < 32; j++) if (sum[j] > w) { w = sum[j]; b = j }
        sum[b] = 0; si[i * 4 + k] = b; sw[i * 4 + k] = w; tot += w
      }
      for (let k = 0; k < 4; k++) sw[i * 4 + k] /= tot
    }
  }
  const geo = new T.BufferGeometry()
  let A = { position: [new Float32Array(pos), 3], normal: [nor, 3], color: [col, 3] }
  if (bones) { A.skinIndex = [si, 4]; A.skinWeight = [sw, 4] }
  let index = tri
  if (uv) {
    // Front triangles use the left half of the picture, back triangles the right half.
    const map = new Map(), src = [], uvs = [], out = []
    for (let t = 0; t < tri.length; t += 3) {
      const back = nor[tri[t] * 3 + 2] + nor[tri[t + 1] * 3 + 2] + nor[tri[t + 2] * 3 + 2] < 0 ? 1 : 0
      for (let c = 0; c < 3; c++) {
        const key = tri[t + c] * 2 + back
        let v = map.get(key)
        if (v === undefined) {
          map.set(key, v = src.length); src.push(tri[t + c])
          const x = pos[tri[t + c] * 3], y = pos[tri[t + c] * 3 + 1], u = max(0.005, min(0.995, (x - uv[0]) / (uv[2] - uv[0])))
          uvs.push(back ? 1 - u * 0.5 : u * 0.5, (y - uv[1]) / (uv[3] - uv[1]))
        }
        out.push(v)
      }
    }
    for (const k in A) { const [a, s] = A[k], b = new a.constructor(src.length * s); src.forEach((q, i) => { for (let j = 0; j < s; j++) b[i * s + j] = a[q * s + j] }); A[k] = [b, s] }
    A.uv = [new Float32Array(uvs), 2]; index = out
  }
  for (const k in A) geo.setAttribute(k, new T.BufferAttribute(...A[k]))
  geo.setIndex(index)
  return geo
}
