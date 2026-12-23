// Small maths toolkit: seeded randomness, gradient noise and interpolation helpers.
// No dependency on three.js, so the terrain worker can import it too.

export const TAU = Math.PI * 2;
export const DEG = Math.PI / 180;
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const sat = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, v) => { const t = sat((v - a) / (b - a)); return t * t * (3 - 2 * t); };
export const remap = (v, a, b, c, d) => c + (d - c) * sat((v - a) / (b - a));
/** Frame-rate independent approach: the fraction to move this step. */
export const ease = (rate, dt) => 1 - Math.exp(-rate * dt);
export const wrapPi = (a) => { a = (a + Math.PI) % TAU; if (a < 0) a += TAU; return a - Math.PI; };

/** Deterministic random generator (mulberry32) with a few conveniences. */
export function Rng(seed) {
  let s = seed >>> 0;
  const f = () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  f.range = (a, b) => a + (b - a) * f();
  f.int = (a, b) => Math.floor(f.range(a, b + 1));
  f.pick = (arr) => arr[Math.floor(f() * arr.length)];
  f.sign = () => (f() < 0.5 ? -1 : 1);
  return f;
}

export const hash2 = (x, y) => {
  let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};

// --- gradient noise ---------------------------------------------------------
const P = new Uint8Array(512);
const GX = new Float32Array(256), GY = new Float32Array(256);
{
  const r = Rng(20261);
  const p = Array.from({ length: 256 }, (_, i) => i);
  for (let i = 255; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; }
  for (let i = 0; i < 512; i++) P[i] = p[i & 255];
  for (let i = 0; i < 256; i++) { const a = (i / 256) * TAU; GX[i] = Math.cos(a); GY[i] = Math.sin(a); }
}

/** 2D gradient noise, about -1..1. */
export function noise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const X = xi & 255, Y = yi & 255;
  const u = xf * xf * xf * (xf * (xf * 6 - 15) + 10);
  const v = yf * yf * yf * (yf * (yf * 6 - 15) + 10);
  const a = P[X] + Y, b = P[X + 1] + Y;
  const g0 = P[a], g1 = P[b], g2 = P[a + 1], g3 = P[b + 1];
  const n0 = GX[g0] * xf + GY[g0] * yf;
  const n1 = GX[g1] * (xf - 1) + GY[g1] * yf;
  const n2 = GX[g2] * xf + GY[g2] * (yf - 1);
  const n3 = GX[g3] * (xf - 1) + GY[g3] * (yf - 1);
  const l = n0 + (n1 - n0) * u;
  return (l + (n2 + (n3 - n2) * u - l) * v) * 1.5;
}

/** The same noise, tiling every `per` cells: used to bake seamless textures. */
export function tileNoise(x, y, per, seed = 0) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const w = (n) => ((n % per) + per) % per;
  const X0 = w(xi), X1 = w(xi + 1), Y0 = w(yi), Y1 = w(yi + 1);
  const u = xf * xf * xf * (xf * (xf * 6 - 15) + 10);
  const v = yf * yf * yf * (yf * (yf * 6 - 15) + 10);
  const g = (X, Y) => P[(P[(X + seed) & 255] + Y + seed * 7) & 255];
  const g0 = g(X0, Y0), g1 = g(X1, Y0), g2 = g(X0, Y1), g3 = g(X1, Y1);
  const n0 = GX[g0] * xf + GY[g0] * yf;
  const n1 = GX[g1] * (xf - 1) + GY[g1] * yf;
  const n2 = GX[g2] * xf + GY[g2] * (yf - 1);
  const n3 = GX[g3] * (xf - 1) + GY[g3] * (yf - 1);
  const l = n0 + (n1 - n0) * u;
  return (l + (n2 + (n3 - n2) * u - l) * v) * 1.5;
}

export function fbm(x, y, oct = 5, gain = 0.5, lac = 2.03) {
  let a = 1, s = 0, n = 0;
  for (let i = 0; i < oct; i++) {
    s += a * noise(x, y); n += a;
    a *= gain;
    const t = x * 0.8 - y * 0.6; y = (x * 0.6 + y * 0.8) * lac + 17.3; x = t * lac + 9.1;
  }
  return s / n;
}

/** Ridged multifractal, 0..1: sharp crests for the high mountains. */
export function ridged(x, y, oct = 5) {
  let a = 1, s = 0, n = 0, prev = 1;
  for (let i = 0; i < oct; i++) {
    let v = 1 - Math.abs(noise(x, y)); v *= v;
    s += v * a * prev; n += a; prev = v;
    a *= 0.5;
    const t = x * 0.8 - y * 0.6; y = (x * 0.6 + y * 0.8) * 2.07 + 31.7; x = t * 2.07 + 5.3;
  }
  return s / n;
}

/** Distance from a point to a polyline [[x,z],...]; also where along it (0..1). */
export function distToPath(x, z, pts, out) {
  let best = 1e9, along = 0, acc = 0, total = 0;
  for (let i = 0; i < pts.length - 1; i++) total += Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, az] = pts[i], [bx, bz] = pts[i + 1];
    const dx = bx - ax, dz = bz - az, L2 = dx * dx + dz * dz;
    const t = sat(((x - ax) * dx + (z - az) * dz) / L2);
    const d = Math.hypot(x - ax - dx * t, z - az - dz * t);
    const L = Math.sqrt(L2);
    if (d < best) { best = d; along = (acc + L * t) / total; }
    acc += L;
  }
  if (out) out.along = along;
  return best;
}

/** Catmull-Rom resample of a polyline so roads and routes curve gently. */
export function smoothPath(pts, step = 14, closed = false) {
  const out = [], n = pts.length, dim = pts[0].length;
  const at = (i) => (closed ? pts[((i % n) + n) % n] : pts[clamp(i, 0, n - 1)]);
  const segs = closed ? n : n - 1;
  for (let i = 0; i < segs; i++) {
    const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2);
    let len = 0; for (let k = 0; k < dim; k++) len += (p2[k] - p1[k]) ** 2;
    const m = Math.max(1, Math.round(Math.sqrt(len) / step));
    for (let j = 0; j < m; j++) {
      const t = j / m, t2 = t * t, t3 = t2 * t, q = [];
      for (let k = 0; k < dim; k++) {
        q.push(0.5 * (2 * p1[k] + (p2[k] - p0[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2
          + (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * t3));
      }
      out.push(q);
    }
  }
  if (!closed) out.push(pts[n - 1].slice());
  return out;
}
