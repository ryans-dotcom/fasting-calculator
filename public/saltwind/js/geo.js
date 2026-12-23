// A tiny modelling kit: build detailed meshes out of coloured primitives and merge them.
// Every vertex carries a colour and an "fx" code that the building shader reads:
//   0 plain, 1 window (lit at night), 2 lamp, 3 glass facade (uv in metres), 4 metal, 5 glowing.
import * as THREE from '../vendor/three.module.min.js';
import { TAU, clamp } from './math.js';

const M4 = THREE.Matrix4, V3 = THREE.Vector3, col = new THREE.Color();
const _m = new M4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new V3(), _s = new V3();

export class Geo {
  constructor() { this.p = []; this.n = []; this.c = []; this.f = []; this.u = []; this.stack = [new M4()]; this.m = this.stack[0]; this.colour(0xffffff); this.code = 0; }
  colour(hex, k = 1) { col.set(hex); this.r = col.r * k; this.g = col.g * k; this.b = col.b * k; return this; }
  fx(code) { this.code = code; return this; }
  push(x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) {
    _m.compose(_p.set(x, y, z), _q.setFromEuler(_e.set(rx, ry, rz, 'YXZ')), _s.set(sx, sy, sz));
    this.m = this.m.clone().multiply(_m); this.stack.push(this.m); return this;
  }
  pop() { this.stack.pop(); this.m = this.stack[this.stack.length - 1]; return this; }
  at(x, y, z, fn, ry = 0, s = 1) { this.push(x, y, z, 0, ry, 0, s); fn(this); return this.pop(); }

  tri(a, b, c, na, nb, nc, ua, ub, uc) {
    const m = this.m.elements, flip = this.m.determinant() < 0;
    const P = flip ? [a, c, b] : [a, b, c]; let N = na ? (flip ? [na, nc || na, nb || na] : [na, nb || na, nc || na]) : null; const T = ua ? (flip ? [ua, uc, ub] : [ua, ub, uc]) : null;
    const w = P.map(([x, y, z]) => [m[0] * x + m[4] * y + m[8] * z + m[12], m[1] * x + m[5] * y + m[9] * z + m[13], m[2] * x + m[6] * y + m[10] * z + m[14]]);
    if (N) N = N.map(([x, y, z]) => { const X = m[0] * x + m[4] * y + m[8] * z, Y = m[1] * x + m[5] * y + m[9] * z, Z = m[2] * x + m[6] * y + m[10] * z, l = Math.hypot(X, Y, Z) || 1; return [X / l, Y / l, Z / l]; });
    else {
      const ux = w[1][0] - w[0][0], uy = w[1][1] - w[0][1], uz = w[1][2] - w[0][2], vx = w[2][0] - w[0][0], vy = w[2][1] - w[0][1], vz = w[2][2] - w[0][2];
      const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx, l = Math.hypot(x, y, z) || 1; N = [[x / l, y / l, z / l]]; N[1] = N[2] = N[0];
    }
    for (let i = 0; i < 3; i++) { this.p.push(...w[i]); this.n.push(...N[i]); this.c.push(this.r, this.g, this.b); this.f.push(this.code); T ? this.u.push(T[i][0], T[i][1]) : this.u.push(0, 0); }
    return this;
  }
  quad(a, b, c, d, n, uv) { this.tri(a, b, c, n, n, n, uv && uv[0], uv && uv[1], uv && uv[2]); return this.tri(a, c, d, n, n, n, uv && uv[0], uv && uv[2], uv && uv[3]); }

  /** Box centred on x/z with its base at y. `taper` shrinks the top; uv in metres for facades. */
  box(w, h, d, x = 0, y = 0, z = 0, taper = 1, skip = '') {
    const a = w / 2, b = d / 2, A = a * taper, B = b * taper, H = y + h;
    const v = [[x - a, y, z + b], [x + a, y, z + b], [x + a, y, z - b], [x - a, y, z - b], [x - A, H, z + B], [x + A, H, z + B], [x + A, H, z - B], [x - A, H, z - B]];
    const uv = (L) => [[0, 0], [L, 0], [L, h], [0, h]];
    if (!skip.includes('f')) this.quad(v[0], v[1], v[5], v[4], null, uv(w)); if (!skip.includes('r')) this.quad(v[1], v[2], v[6], v[5], null, uv(d));
    if (!skip.includes('b')) this.quad(v[2], v[3], v[7], v[6], null, uv(w)); if (!skip.includes('l')) this.quad(v[3], v[0], v[4], v[7], null, uv(d));
    const c = this.code; if (c === 3) this.code = 0;
    if (!skip.includes('t')) this.quad(v[4], v[5], v[6], v[7]); if (!skip.includes('u')) this.quad(v[3], v[2], v[1], v[0]);
    this.code = c; return this;
  }
  /** Gable roof along the x axis, with eaves. */
  gable(w, h, d, x, y, z, over = 0.4, thick = 0.18) {
    const a = w / 2 + over, b = d / 2 + over, y0 = y - (over * h) / (d / 2), t = thick;
    const R = [[x - a, y + h, z], [x + a, y + h, z]];
    this.quad([x - a, y0, z + b], [x + a, y0, z + b], R[1], R[0]); this.quad([x + a, y0, z - b], [x - a, y0, z - b], R[0], R[1]);
    this.quad([x - a, y0 - t, z + b], [x + a, y0 - t, z + b], [x + a, y0, z + b], [x - a, y0, z + b]); this.quad([x + a, y0 - t, z - b], [x - a, y0 - t, z - b], [x - a, y0, z - b], [x + a, y0, z - b]);
    for (const s of [-1, 1]) { const X = x + a * s; const P = [[X, y0 - t, z + b * s], [X, y0 - t, z - b * s], [X, y0, z - b * s], [X, y + h, z], [X, y0, z + b * s]]; this.tri(P[4], P[2], P[3]); this.quad(P[0], P[1], P[2], P[4]); }
    return this.quad([x + a, y0 - t, z + b], [x - a, y0 - t, z + b], [x - a, y0 - t, z - b], [x + a, y0 - t, z - b]);
  }
  /** The triangular wall under a gable. */
  gableWall(w, h, d, x, y, z) { for (const s of [-1, 1]) this.tri([x + (w / 2) * s, y, z + (d / 2) * s], [x + (w / 2) * s, y, z - (d / 2) * s], [x + (w / 2) * s, y + h, z]); return this; }
  hip(w, h, d, x, y, z, over = 0.4, ridge = 0.35) {
    const a = w / 2 + over, b = d / 2 + over, r = (w / 2) * ridge, T = y + h;
    this.quad([x - a, y, z + b], [x + a, y, z + b], [x + r, T, z], [x - r, T, z]); this.quad([x + a, y, z - b], [x - a, y, z - b], [x - r, T, z], [x + r, T, z]);
    this.tri([x + a, y, z + b], [x + a, y, z - b], [x + r, T, z]); this.tri([x - a, y, z - b], [x - a, y, z + b], [x - r, T, z]);
    return this.quad([x + a, y, z + b], [x - a, y, z + b], [x - a, y, z - b], [x + a, y, z - b]);
  }
  /** Surface of revolution from [[radius, y], ...]. `sm` smooths shading. */
  lathe(prof, seg = 12, x = 0, y = 0, z = 0, { sm = true, arc = TAU, start = 0, sx = 1, sz = 1, uvs = false } = {}) {
    const N = prof.map((p, i) => { const a = prof[Math.max(0, i - 1)], b = prof[Math.min(prof.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [dy / l, -dx / l]; });
    for (let j = 0; j < seg; j++) {
      const a0 = start + (j / seg) * arc, a1 = start + ((j + 1) / seg) * arc, c0 = Math.sin(a0) * sx, s0 = Math.cos(a0) * sz, c1 = Math.sin(a1) * sx, s1 = Math.cos(a1) * sz;
      for (let i = 0; i < prof.length - 1; i++) {
        const [r0, y0] = prof[i], [r1, y1] = prof[i + 1];
        const A = [x + c0 * r0, y + y0, z + s0 * r0], B = [x + c1 * r0, y + y0, z + s1 * r0], C = [x + c1 * r1, y + y1, z + s1 * r1], D = [x + c0 * r1, y + y1, z + s0 * r1];
        const nn = (k, c, s) => [N[k][0] * c, N[k][1], N[k][0] * s];
        const L = uvs ? [[a0 * r0, y0], [a1 * r0, y0], [a1 * r1, y1], [a0 * r1, y1]] : [];
        if (r0 > 1e-5) this.tri(A, B, C, sm && nn(i, c0, s0), sm && nn(i, c1, s1), sm && nn(i + 1, c1, s1), L[0], L[1], L[2]);
        if (r1 > 1e-5) this.tri(A, C, D, sm && nn(i, c0, s0), sm && nn(i + 1, c1, s1), sm && nn(i + 1, c0, s0), L[0], L[2], L[3]);
      }
    }
    return this;
  }
  cyl(r, h, x = 0, y = 0, z = 0, seg = 10, r2 = r, cap = true, sm = true) {
    const s = (r - r2) / h, l = Math.hypot(1, s), ny = s / l, nr = 1 / l;
    for (let j = 0; j < seg; j++) {
      const a0 = (j / seg) * TAU, a1 = ((j + 1) / seg) * TAU, c0 = Math.sin(a0), s0 = Math.cos(a0), c1 = Math.sin(a1), s1 = Math.cos(a1);
      const A = [x + c0 * r, y, z + s0 * r], B = [x + c1 * r, y, z + s1 * r], C = [x + c1 * r2, y + h, z + s1 * r2], D = [x + c0 * r2, y + h, z + s0 * r2];
      const n0 = sm && [c0 * nr, ny, s0 * nr], n1 = sm && [c1 * nr, ny, s1 * nr], U = this.code === 3 ? [[a0 * r, 0], [a1 * r, 0], [a1 * r, h], [a0 * r, h]] : [];
      this.tri(A, B, C, n0, n1, n1, U[0], U[1], U[2]); if (r2 > 1e-5) this.tri(A, C, D, n0, n1, n0, U[0], U[2], U[3]);
      if (cap) { const k = this.code; if (k === 3) this.code = 0; if (r2 > 1e-5) this.tri([x, y + h, z], D, C); if (r > 1e-5) this.tri([x, y, z], B, A); this.code = k; }
    }
    return this;
  }
  cone(r, h, x, y, z, seg = 10, sm = true) { return this.cyl(r, h, x, y, z, seg, 0, true, sm); }
  sphere(r, x = 0, y = 0, z = 0, seg = 12, rings = 8, sx = 1, sy = 1, sz = 1) {
    this.push(x, y, z, 0, 0, 0, r * sx, r * sy, r * sz); const pr = []; for (let i = 0; i <= rings; i++) { const a = (i / rings) * Math.PI - Math.PI / 2; pr.push([Math.max(0, Math.cos(a)), Math.sin(a)]); }
    // Normals of a unit sphere are its points; correct them for the squash.
    for (let j = 0; j < seg; j++) { const a0 = (j / seg) * TAU, a1 = ((j + 1) / seg) * TAU; for (let i = 0; i < rings; i++) {
      const P = (a, k) => [Math.sin(a) * pr[k][0], pr[k][1], Math.cos(a) * pr[k][0]], N = (p) => [p[0] / (sx * sx), p[1] / (sy * sy), p[2] / (sz * sz)];
      const A = P(a0, i), B = P(a1, i), C = P(a1, i + 1), D = P(a0, i + 1); if (i > 0) this.tri(A, B, C, N(A), N(B), N(C)); if (i < rings - 1) this.tri(A, C, D, N(A), N(C), N(D)); } }
    return this.pop();
  }
  /** Round bar between two points. */
  bar(a, b, r = 0.05, seg = 6, r2 = r) {
    const d = new V3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), L = d.length(); if (L < 1e-5) return this;
    const q = new THREE.Quaternion().setFromUnitVectors(new V3(0, 1, 0), d.divideScalar(L));
    this.m = this.m.clone().multiply(new M4().compose(new V3(...a), q, new V3(1, 1, 1))); this.stack.push(this.m); this.cyl(r, L, 0, 0, 0, seg, r2); return this.pop();
  }
  /** Tube through a list of points. */
  tube(pts, r = 0.05, seg = 6) { for (let i = 0; i < pts.length - 1; i++) { const f = typeof r === 'function' ? [r(i / (pts.length - 1)), r((i + 1) / (pts.length - 1))] : [r, r]; this.bar(pts[i], pts[i + 1], f[0], seg, f[1]); } return this; }
  torus(R, r, x, y, z, seg = 24, side = 8, arc = TAU, rx = 0, ry = 0, start = 0) {
    this.push(x, y, z, rx, ry, 0);
    for (let i = 0; i < seg; i++) for (let j = 0; j < side; j++) {
      const P = (a, b) => { const c = Math.cos(b) * r + R; return [Math.cos(a) * c, Math.sin(a) * c, Math.sin(b) * r]; }, N = (a, b) => [Math.cos(a) * Math.cos(b), Math.sin(a) * Math.cos(b), Math.sin(b)];
      const a0 = start + (i / seg) * arc, a1 = start + ((i + 1) / seg) * arc, b0 = (j / side) * TAU, b1 = ((j + 1) / side) * TAU;
      this.tri(P(a0, b0), P(a1, b0), P(a1, b1), N(a0, b0), N(a1, b0), N(a1, b1)); this.tri(P(a0, b0), P(a1, b1), P(a0, b1), N(a0, b0), N(a1, b1), N(a0, b1));
    }
    return this.pop();
  }
  /** Parametric sheet f(u, v) -> [x, y, z], drawn on both sides when `two`. */
  sheet(f, nu, nv, { two = false, shade = null, thick = 0, soft = false } = {}) {
    const P = [], N = []; for (let i = 0; i <= nu; i++) { P.push([]); for (let j = 0; j <= nv; j++) P[i].push(f(i / nu, j / nv)); }
    for (let i = 0; i <= nu; i++) { N.push([]); for (let j = 0; j <= nv; j++) { const a = P[Math.max(0, i - 1)][j], b = P[Math.min(nu, i + 1)][j], c = P[i][Math.max(0, j - 1)], d = P[i][Math.min(nv, j + 1)];
      const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [d[0] - c[0], d[1] - c[1], d[2] - c[2]], n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...n) || 1; N[i].push(l < 1e-9 || l === 1 && !n.some(Boolean) ? null : n.map((q) => q / l)); } }
    // Where a sheet closes to a point there is no slope to measure: borrow it from the next row along.
    for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) if (!N[i][j]) N[i][j] = (j < nv / 2 ? N[i][j + 1] : N[i][j - 1]) || N[Math.min(nu, i + 1)]?.[j] || N[Math.max(0, i - 1)][j] || [0, 1, 0];
    const r = this.r, g = this.g, b = this.b, neg = (n) => [-n[0], -n[1], -n[2]], off = (p, n) => [p[0] - n[0] * thick, p[1] - n[1] * thick, p[2] - n[2] * thick];
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
      if (shade) { const k = shade((i + 0.5) / nu, (j + 0.5) / nv); if (typeof k === 'number') { this.r = r * k; this.g = g * k; this.b = b * k; } else this.colour(k); }
      const I = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], p = I.map(([a, c]) => P[a][c]), n = I.map(([a, c]) => N[a][c]);
      this.tri(p[0], p[1], p[2], n[0], n[1], n[2]); this.tri(p[0], p[2], p[3], n[0], n[2], n[3]);
      if (soft) { const o = this.c.length - 18; [0, 1, 2, 0, 2, 3].forEach((q, k) => { const c = shade(I[q][0] / nu, I[q][1] / nv); this.c[o + k * 3] = c.r; this.c[o + k * 3 + 1] = c.g; this.c[o + k * 3 + 2] = c.b; }); }
      if (two) { const o = p.map((q, k) => off(q, n[k])), m = n.map(neg); this.tri(o[0], o[2], o[1], m[0], m[2], m[1]); this.tri(o[0], o[3], o[2], m[0], m[3], m[2]); }
    }
    this.r = r; this.g = g; this.b = b; return this;
  }
  /** Multiply colours by a function of position, for baked shading and grime. */
  tint(fn, from = 0) { for (let i = from; i < this.p.length; i += 3) { const k = fn(this.p[i], this.p[i + 1], this.p[i + 2], this.n[i], this.n[i + 1], this.n[i + 2]); if (Array.isArray(k)) { this.c[i] *= k[0]; this.c[i + 1] *= k[1]; this.c[i + 2] *= k[2]; } else { this.c[i] *= k; this.c[i + 1] *= k; this.c[i + 2] *= k; } } return this; }
  get mark() { return this.p.length; }
  get tris() { return this.p.length / 9; }
  build() {
    const g = new THREE.BufferGeometry(), n = this.p.length / 3;
    const N = new Int8Array(n * 3), C = new Uint8Array(n * 3), F = new Uint8Array(n);
    for (let i = 0; i < n * 3; i++) { N[i] = clamp(this.n[i], -1, 1) * 127; C[i] = clamp(Math.sqrt(clamp(this.c[i], 0, 1)), 0, 1) * 255; }
    for (let i = 0; i < n; i++) F[i] = this.f[i];
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3, true));
    // Colours are stored square-rooted to keep eight bits precise in the darks; shaders square them back.
    g.setAttribute('color', new THREE.BufferAttribute(C, 3, true)); g.setAttribute('aFx', new THREE.BufferAttribute(F, 1));
    if (this.u.some((v) => v)) g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2)); else g.setAttribute('uv', new THREE.BufferAttribute(new Uint8Array(n * 2), 2));
    g.computeBoundingSphere(); return g;
  }
}

/** Offset the vertices of a geometry-in-progress with noise, for organic shapes. */
export function roughen(geo, from, fn) { for (let i = from; i < geo.p.length; i += 3) { const d = fn(geo.p[i], geo.p[i + 1], geo.p[i + 2]); geo.p[i] += d[0]; geo.p[i + 1] += d[1]; geo.p[i + 2] += d[2]; } }
