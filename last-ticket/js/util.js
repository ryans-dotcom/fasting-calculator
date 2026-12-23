// Shared helpers: seeded randomness, noise, and a geometry builder that
// merges many small parts into a few vertex-coloured meshes.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
export { THREE };

export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const TAU = Math.PI * 2;
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));

export class RNG {
  constructor(seed) { this.s = seed >>> 0; }
  f() { let t = this.s += 0x6D2B79F5; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }
  r(a, b) { return a + (b - a) * this.f(); }
  i(a, b) { return Math.floor(this.r(a, b + 1)); }
  pick(a) { return a[Math.floor(this.f() * a.length)]; }
  chance(p) { return this.f() < p; }
  shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = this.i(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; }
}

const h2 = (x, y, s) => { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(s, 1442695041); h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
export const hash = h2;
// value noise, optionally periodic (p cells) so textures tile
export function noise(x, y, p = 0, s = 0) {
  let xi = Math.floor(x), yi = Math.floor(y); const xf = x - xi, yf = y - yi;
  const u = xf * xf * xf * (xf * (xf * 6 - 15) + 10), v = yf * yf * yf * (yf * (yf * 6 - 15) + 10);
  let x1 = xi + 1, y1 = yi + 1;
  if (p) { xi = ((xi % p) + p) % p; yi = ((yi % p) + p) % p; x1 = ((x1 % p) + p) % p; y1 = ((y1 % p) + p) % p; }
  return lerp(lerp(h2(xi, yi, s), h2(x1, yi, s), u), lerp(h2(xi, y1, s), h2(x1, y1, s), u), v);
}
export function fbm(x, y, oct = 5, p = 0, s = 0) {
  let a = .5, t = 0, n = 0;
  for (let i = 0; i < oct; i++) { t += a * noise(x, y, p, s + i); n += a; a *= .5; x *= 2; y *= 2; if (p) p *= 2; }
  return t / n;
}
export const ridge = (x, y, oct, s) => { let a = .5, t = 0; for (let i = 0; i < oct; i++) { const n = 1 - Math.abs(noise(x, y, 0, s + i) * 2 - 1); t += a * n * n; a *= .5; x *= 2.03; y *= 2.03; } return t; };

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _n = new THREE.Matrix3(), _v = V(), _c = new THREE.Color();
export const mat4 = (p, r, s) => {
  const m = new THREE.Matrix4(); _q.setFromEuler(_e.set(...(r || [0, 0, 0])));
  return m.compose(V(...p), _q.clone(), s === undefined ? V(1, 1, 1) : typeof s === 'number' ? V(s, s, s) : V(...s));
};
const cache = new Map();
const geo = (k, f) => { if (!cache.has(k)) cache.set(k, f()); return cache.get(k); };

export class Builder {
  constructor() { this.b = {}; this.stack = [new THREE.Matrix4()]; }
  push(p, r, s) { this.stack.push(this.stack.at(-1).clone().multiply(mat4(p, r, s))); return this; }
  pop() { this.stack.pop(); return this; }
  add(g, mat, color, m) {
    const b = this.b[mat] ??= { p: [], n: [], u: [], c: [], i: [] };
    _m.copy(this.stack.at(-1)); if (m) _m.multiply(m);
    _n.getNormalMatrix(_m); _c.set(color);
    const P = g.attributes.position, N = g.attributes.normal, base = b.p.length / 3, C = g.attributes.color;
    for (let i = 0; i < P.count; i++) {
      _v.fromBufferAttribute(P, i).applyMatrix4(_m); const x = _v.x, y = _v.y, z = _v.z; b.p.push(x, y, z);
      _v.fromBufferAttribute(N, i).applyMatrix3(_n).normalize(); b.n.push(_v.x, _v.y, _v.z);
      const ax = Math.abs(_v.x), ay = Math.abs(_v.y), az = Math.abs(_v.z);
      if (ay > ax && ay > az) b.u.push(x, z); else if (ax > az) b.u.push(z, y); else b.u.push(x, y);
      if (C) b.c.push(C.getX(i), C.getY(i), C.getZ(i)); else b.c.push(_c.r, _c.g, _c.b);
    }
    const flip = _m.determinant() < 0;
    if (g.index) { const I = g.index.array; for (let i = 0; i < I.length; i += 3) flip ? b.i.push(base + I[i], base + I[i + 2], base + I[i + 1]) : b.i.push(base + I[i], base + I[i + 1], base + I[i + 2]); }
    else for (let i = 0; i < P.count; i += 3) flip ? b.i.push(base + i, base + i + 2, base + i + 1) : b.i.push(base + i, base + i + 1, base + i + 2);
    return this;
  }
  box(w, h, d, x, y, z, mat, c, r) { const k = Math.min(w, h, d); return this.add(geo(`rb${w},${h},${d}`, () => new RoundedBoxGeometry(w, h, d, 1, Math.min(.05, k * .2))), mat, c, mat4([x, y, z], r)); }
  cube(w, h, d, x, y, z, mat, c, r) { return this.add(geo('cube', () => new THREE.BoxGeometry(1, 1, 1)), mat, c, mat4([x, y, z], r, [w, h, d])); }
  cyl(r1, r2, h, x, y, z, mat, c, r, seg = 20) { return this.add(geo(`cy${r1},${r2},${h},${seg}`, () => new THREE.CylinderGeometry(r1, r2, h, seg)), mat, c, mat4([x, y, z], r)); }
  ball(r, x, y, z, mat, c, s, rot, seg = 16) { return this.add(geo('sp' + seg, () => new THREE.SphereGeometry(1, seg, Math.ceil(seg * .7))), mat, c, mat4([x, y, z], rot, s ? s.map(k => k * r) : r)); }
  cone(r, h, x, y, z, mat, c, rot, seg = 16) { return this.add(geo(`cn${r},${h},${seg}`, () => new THREE.ConeGeometry(r, h, seg)), mat, c, mat4([x, y, z], rot)); }
  torus(R, r, x, y, z, mat, c, rot, seg = 48, arc = TAU, rs = 8) { return this.add(geo(`to${R},${r},${seg},${arc},${rs}`, () => new THREE.TorusGeometry(R, r, rs, seg, arc)), mat, c, mat4([x, y, z], rot)); }
  lathe(pts, mat, c, m, seg = 28) { let w = 0; for (let i = 1; i < pts.length; i++) w += (pts[i][0] + pts[i - 1][0]) ** 2 * (pts[i][1] - pts[i - 1][1]); if (w < 0) pts = pts.slice().reverse(); /* keep the skin facing out */ return this.add(new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), seg), mat, c, m); }
  // strut between two points
  beam(a, b, r, mat, c, seg = 8, square = false) {
    a = a.isVector3 ? a : V(...a); b = b.isVector3 ? b : V(...b);
    const d = b.clone().sub(a), L = d.length(); if (L < 1e-4) return this;
    const q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.divideScalar(L));
    const g = square ? geo('cube', () => new THREE.BoxGeometry(1, 1, 1)) : geo('uc' + seg, () => new THREE.CylinderGeometry(1, 1, 1, seg));
    const k = square ? r * 2 : r;
    return this.add(g, mat, c, new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(.5), q, V(k, L, k)));
  }
  tube(pts, r, mat, c, seg = 40, rs = 8, closed = false) { return this.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => p.isVector3 ? p : V(...p)), closed), seg, r, rs, closed), mat, c); }
  extrude(shapePts, depth, mat, c, m, bevel = .04) {
    const s = new THREE.Shape(); shapePts.forEach((p, i) => i ? s.lineTo(...p) : s.moveTo(...p));
    const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2 });
    g.translate(0, 0, -depth / 2); return this.add(g, mat, c, m);
  }
  geoms() {
    const o = {};
    for (const k in this.b) {
      const b = this.b[k], g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(b.n, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(b.u, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(b.c, 3));
      g.setIndex(b.i); o[k] = g;
    }
    return o;
  }
  build(M) {
    const G = new THREE.Group(), gs = this.geoms();
    for (const k in gs) { const m = new THREE.Mesh(gs[k], M[k]); m.castShadow = k !== 'glass' && k !== 'glow'; m.receiveShadow = k !== 'glow'; G.add(m); }
    return G;
  }
  // instanced copies of the whole assembly
  instance(M, mats) {
    const G = new THREE.Group(), gs = this.geoms();
    for (const k in gs) {
      const m = new THREE.InstancedMesh(gs[k], M[k], mats.length); mats.forEach((x, i) => m.setMatrixAt(i, x));
      m.castShadow = k !== 'glass' && k !== 'glow'; m.receiveShadow = true; m.computeBoundingSphere(); G.add(m);
    }
    return G;
  }
}

export function disposeTree(o) { o.traverse(c => { if (c.geometry && !c.userData.keep) c.geometry.dispose(); if (c.isInstancedMesh) c.dispose(); }); }

export function signTexture(text, bg, fg, w = 1024, h = 256, sub) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(255,255,255,.22)'); gr.addColorStop(.5, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(0,0,0,.25)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.strokeStyle = fg; g.lineWidth = h * .03; g.strokeRect(h * .07, h * .07, w - h * .14, h - h * .14);
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  let s = h * (sub ? .46 : .56); do { g.font = `${s}px "Chango", "Arial Black", sans-serif`; s -= 4; } while (g.measureText(text).width > w * .86 && s > 12);
  g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowOffsetY = h * .02; g.shadowBlur = 4;
  g.fillText(text, w / 2, h * (sub ? .43 : .53));
  if (sub) { g.font = `${h * .16}px "Nunito Sans", sans-serif`; g.fillText(sub, w / 2, h * .77); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
