// Vegetation, buildings, boats and weather. All modelled in code, merged per prop, lit like the rest.
import { THREE, SH } from './gfx.js';
import { COMMON, ENV, FOG } from './glsl.js';
import { rng, lerp, clamp, smooth, TAU } from './util.js';

/** Adds the shared aerial haze (and optional extra vertex motion) to a standard material. */
export function hazed(mat, key = '', vert = '') {
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { fEnv: SH.uEnv, fMax: SH.uEnvMax, fD: SH.uFogD, fT: SH.uFogTint, fTime: SH.uTime, fFlash: SH.uFlash });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vFogP;uniform float fTime;').replace('#include <begin_vertex>', '#include <begin_vertex>\n' + vert)
      .replace('#include <fog_vertex>', `vec4 fw=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nfw=instanceMatrix*fw;\n#endif\nvFogP=(modelMatrix*fw).xyz;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vFogP;uniform sampler2D fEnv;uniform float fMax,fD,fFlash;uniform vec3 fT;')
      .replace('#include <opaque_fragment>', `outgoingLight+=fFlash*diffuseColor.rgb*vec3(.6,.7,1.)*.4;{vec3 d=vFogP-cameraPosition;float l=length(d);d/=max(l,.001);float f=1.-exp(-l*fD*exp(-max(vFogP.y,0.)*.0022));vec3 q=normalize(vec3(d.x,max(d.y,0.)*.5+.035,d.z));outgoingLight=mix(outgoingLight,textureLod(fEnv,vec2(atan(q.z,q.x)*.15915494+.5,asin(q.y)*.31830989+.5),fMax-5.).rgb*fT,f);}\n#include <opaque_fragment>`);
  };
  mat.customProgramCacheKey = () => 'haze' + key; return mat;
}

const col = new THREE.Color(), M4 = () => new THREE.Matrix4();
export class Kit {
  constructor() { this.p = []; this.n = []; this.c = []; this.e = []; }
  add(g, color, o = {}) {
    g = g.index ? g.toNonIndexed() : g; const m = M4().compose(new THREE.Vector3(...(o.at || [0, 0, 0])), new THREE.Quaternion().setFromEuler(new THREE.Euler(...(o.rot || [0, 0, 0]))), new THREE.Vector3(...(o.scale || [1, 1, 1])));
    if (o.m) m.premultiply(o.m); g.applyMatrix4(m); if (o.flat !== false) g.computeVertexNormals();
    const P = g.attributes.position.array, N = g.attributes.normal.array; col.set(color); const t = o.glow ? this.e : this.p;
    if (o.glow) { for (let i = 0; i < P.length; i += 3) this.e.push(P[i], P[i + 1], P[i + 2], col.r * o.glow, col.g * o.glow, col.b * o.glow); return this; }
    for (let i = 0; i < P.length; i++) { this.p.push(P[i]); this.n.push(N[i]); }
    for (let i = 0; i < P.length; i += 3) { const k = o.shade ? o.shade(P[i], P[i + 1], P[i + 2]) : 1; this.c.push(col.r * k, col.g * k, col.b * k); }
    return this;
  }
  box(w, h, d, c, o) { return this.add(new THREE.BoxGeometry(w, h, d), c, o); }
  cyl(r0, r1, h, c, o, s = 12) { return this.add(new THREE.CylinderGeometry(r0, r1, h, s), c, { flat: false, ...o }); }
  ball(r, c, o, s = 12) { return this.add(new THREE.SphereGeometry(r, s, Math.max(6, s >> 1)), c, { flat: false, ...o }); }
  build(rough = .8) {
    const G = new THREE.Group();
    if (this.p.length) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); G.add(new THREE.Mesh(g, hazed(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: rough, side: THREE.DoubleSide }), 'kit'))); }
    if (this.e.length) { const n = this.e.length / 6, p = new Float32Array(n * 3), c = new Float32Array(n * 3); for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) { p[i * 3 + k] = this.e[i * 6 + k]; c[i * 3 + k] = this.e[i * 6 + 3 + k]; } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); G.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide }))); }
    return G;
  }
}

// ------------------------------------------------------------------ plants
function palmGeo(seed) {
  const r = rng(seed), k = new Kit(), H = 9.5, bend = 1.5 + r() * 2; const at = (t) => [bend * t * t, H * t, 0];
  for (let i = 0; i < 7; i++) { const a = at(i / 7), b = at((i + 1) / 7), dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); k.cyl(lerp(.20, .13, (i + 1) / 7), lerp(.30, .15, i / 7), l * 1.03, i % 2 ? '#6b5a47' : '#7a6852', { at: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0], rot: [0, 0, -Math.atan2(dx, dy)] }, 7); }
  const top = at(1), n = 15;
  for (let i = 0; i < n; i++) {
    const a = i / n * TAU + r() * .5, L = 3.7 + r() * 1.1, rise = i % 3 === 0 ? 1.7 : .7 + r() * .7, seg = 9, P = [], C = []; const pt = (t) => [L * t * (1 - .13 * t), rise * t * 1.7 - (2.1 + rise) * t * t];
    for (let j = 0; j < seg; j++) {
      const t0 = j / seg, t1 = (j + 1) / seg, A = pt(t0), B = pt(t1), w = (t) => .80 * Math.pow(Math.sin(Math.PI * Math.min(.97, t * .9 + .08)), .6);
      for (const s of [-1, 1]) { const w0 = w(t0) * .55, w1 = w(t1); // drooping leaflets, serrated
        P.push(A[0], A[1], 0, B[0], B[1], 0, B[0] + .18, B[1] - w1 * .55, s * w1, A[0], A[1], 0, B[0] + .18, B[1] - w1 * .55, s * w1, A[0] + .05, A[1] - w0 * .45, s * w0); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.computeVertexNormals();
    const dead = i % 7 === 3; k.add(g, dead ? '#8a7a3c' : i % 2 ? '#3f6a22' : '#527f2a', { at: top, rot: [0, a, dead ? -.5 : 0] });
  }
  for (let i = 0; i < 5; i++) k.ball(.16, '#6e5a2c', { at: [top[0] + Math.cos(i * 1.3) * .25, top[1] - .2, Math.sin(i * 1.3) * .25] }, 6);
  return k;
}
function firGeo(seed) {
  const r = rng(seed), k = new Kit(); k.cyl(.12, .2, 1.6, '#3a2c22', { at: [0, .8, 0] }, 6);
  for (let i = 0; i < 7; i++) { const t = i / 6, y = 1.2 + t * 6.6, R = 1.9 * (1 - t * .86), n = 9, P = [], h = 1.7 * (1 - t * .4); for (let j = 0; j < n; j++) { const a = (j / n + i * .06) * TAU, b = ((j + 1) / n + i * .06) * TAU, m = (a + b) / 2, r1 = R * (.86 + r() * .3), r2 = R * .55; P.push(0, h, 0, Math.cos(m) * r1, -.35 * R * .5, Math.sin(m) * r1, Math.cos(a) * r2, .1, Math.sin(a) * r2, 0, h, 0, Math.cos(b) * r2, .1, Math.sin(b) * r2, Math.cos(m) * r1, -.35 * R * .5, Math.sin(m) * r1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); k.add(g, '#24382b', { at: [0, y, 0], shade: (x, yy) => 1 + 5.5 * smooth(.25, .9, (yy - y) / h + (x > 0 ? .12 : -.05)) * (.6 + .4 * t) }); }
  return k;
}
function bushGeo(seed) { const r = rng(seed), k = new Kit(); for (let i = 0; i < 3; i++) k.add(new THREE.IcosahedronGeometry(.9 + r() * .5, 1), i % 2 ? '#4a5a28' : '#5d6a30', { at: [(r() - .5) * 1.4, .6 + r() * .4, (r() - .5) * 1.4], scale: [1, .75, 1] }); return k; }

export function plant(terrain, def, seed = 5) {
  const G = new THREE.Group(), r = rng(seed), builders = { palm: palmGeo, fir: firGeo, bush: bushGeo };
  for (const [kind, d] of Object.entries(def || {})) {
    const vars = kind === 'bush' ? 1 : 2, per = Math.ceil(d.n / vars);
    for (let v = 0; v < vars; v++) {
      const src = builders[kind](seed + v * 7).build(.9).children[0]; const sway = kind === 'palm' ? .055 : .012;
      hazed(src.material, 'plant' + kind, `float ph=instanceMatrix[3][0]*.05+instanceMatrix[3][2]*.03;float sw=pow(max(position.y,0.)*.1,1.6)*${(sway * 10).toFixed(2)};transformed.x+=sw*(.45+.55*sin(fTime*1.3+ph))+sw*.12*sin(fTime*4.1+ph*3.+position.x*2.);transformed.z+=sw*.5*sin(fTime*.9+ph*1.7);`);
      const im = new THREE.InstancedMesh(src.geometry, src.material, per); let k = 0; const m = M4(), q = new THREE.Quaternion(), e = new THREE.Euler();
      for (let t = 0; t < per * 60 && k < per; t++) {
        const a = lerp(terrain.a0 + .1, terrain.a1 - .1, r()), R = 160 + 2100 * Math.pow(r(), 1.7), x = Math.cos(a) * R, z = Math.sin(a) * R, y = terrain.height(x, z);
        if (y < d.h[0] || y > d.h[1]) continue; const s = Math.abs(terrain.height(x + 6, z) - y) + Math.abs(terrain.height(x, z + 6) - y); if (s > (kind === 'fir' ? 11 : 3.2)) continue;
        const sc = lerp(d.size[0], d.size[1], r()); e.set((r() - .5) * .12, r() * TAU, (r() - .5) * .12); m.compose(new THREE.Vector3(x, y - .15, z), q.setFromEuler(e), new THREE.Vector3(sc, sc * lerp(.85, 1.15, r()), sc)); im.setMatrixAt(k++, m);
      }
      im.count = k; im.frustumCulled = false; G.add(im);
    }
  }
  return G;
}

// ------------------------------------------------------------------ boats and buildings
const hull = (k, L, W, H, c, c2, o = {}) => { // lofted hull along +x
  const seg = 14, P = [], ring = (t) => { const w = W * .5 * Math.pow(Math.sin(Math.PI * clamp(.5 + t * .5 * (o.full ?? .92), 0, 1)), .55) * (1 - Math.pow(Math.abs(t), 6) * .6), sheer = H * (.72 + .28 * t * t + (o.bow || 0) * Math.pow(Math.max(0, t), 4)); return [[t * L / 2, sheer, w], [t * L / 2 * .985, sheer * .45, w * .86], [t * L / 2 * .95, -H * .18, w * .34], [t * L / 2 * .95, -H * .25, 0]]; };
  for (let i = 0; i < seg; i++) { const A = ring(-1 + 2 * i / seg), B = ring(-1 + 2 * (i + 1) / seg); for (let j = 0; j < 3; j++) for (const s of [1, -1]) { const f = (p) => [p[0], p[1], p[2] * s]; const a = f(A[j]), b = f(B[j]), c = f(B[j + 1]), d = f(A[j + 1]); P.push(...a, ...b, ...c, ...a, ...c, ...d); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); k.add(g, c, { flat: false, m: o.m });
  const D = []; for (let i = 0; i < seg; i++) { const a = ring(-1 + 2 * i / seg)[0], b = ring(-1 + 2 * (i + 1) / seg)[0], y = o.deck ?? H * .55; D.push(a[0], y, a[2] * .95, b[0], y, b[2] * .95, b[0], y, -b[2] * .95, a[0], y, a[2] * .95, b[0], y, -b[2] * .95, a[0], y, -a[2] * .95); }
  const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.Float32BufferAttribute(D, 3)); dg.computeVertexNormals(); k.add(dg, c2, { m: o.m });
};
const person = (k, x, y, z, c, m, sit) => { const s = sit ? .62 : 1; k.cyl(.11, .13, .72 * s, '#2b3240', { at: [x, y + .36 * s, z], m }, 6); k.cyl(.17, .14, .62, c, { at: [x, y + .72 * s + .3, z], m }, 7); k.ball(.12, '#a87a5c', { at: [x, y + .72 * s + .76, z], m }, 7); };
const sail = (k, a, b, c, color, belly = .5) => { const P = [], n = 7, A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), C = new THREE.Vector3(...c), at = (u, v) => { const p = A.clone().multiplyScalar(1 - u - v).addScaledVector(B, u).addScaledVector(C, v); p.z += belly * 9 * u * v * (1 - u - v) + belly * .8 * (1 - u) * u; return [p.x, p.y, p.z]; }; for (let i = 0; i < n; i++) for (let j = 0; j < n - i; j++) { const u = i / n, v = j / n, d = 1 / n; P.push(...at(u, v), ...at(u + d, v), ...at(u, v + d)); if (i + j < n - 1) P.push(...at(u + d, v), ...at(u + d, v + d), ...at(u, v + d)); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); k.add(g, color, { flat: false }); };

const MODELS = {
  hut(r) { const k = new Kit(), w = 5 + r() * 2; for (const x of [-1, 1]) for (const z of [-1, 0, 1]) k.cyl(.12, .14, 2.4, '#5b4630', { at: [x * w * .42, .6, z * w * .36] }, 6); k.box(w, .22, w * .9, '#8a6c48', { at: [0, 1.6, 0] }); k.box(w * .8, 2.3, w * .66, '#b08d5e', { at: [0, 2.8, 0] }); k.box(.9, 1.8, .1, '#3d2c1d', { at: [0, 2.6, -w * .335] }); k.box(1.1, .8, .08, '#ffd9a0', { at: [w * .25, 2.9, -w * .335], glow: r() < .5 ? 1.4 : .2 }); k.add(new THREE.ConeGeometry(w * .86, 2.9, 4, 3), '#9c8354', { at: [0, 5.3, 0], rot: [0, Math.PI / 4, 0], shade: (x, y) => .8 + .25 * Math.sin(y * 9) }); return k; },
  sailboat() { const k = new Kit(); hull(k, 11, 3.2, 1.5, '#f2f0ea', '#b58f5e', { bow: .15 }); k.box(3.6, .7, 1.7, '#e8e6df', { at: [-.4, 1.2, 0] }); k.box(2.8, .28, 1.74, '#1d2c3a', { at: [-.4, 1.28, 0] }); k.cyl(.06, .09, 14, '#d9dde0', { at: [.9, 7.8, 0] }, 8); k.cyl(.05, .05, 4.6, '#d9dde0', { at: [-1.4, 2.2, 0], rot: [0, 0, Math.PI / 2] }, 6); sail(k, [.8, 2.4, 0], [-3.6, 2.35, 0], [.86, 14.2, 0], '#fbf8ef', .55); sail(k, [5.2, 1.5, 0], [1.1, 2.0, 0], [.95, 12.6, 0], '#f6f2e6', .75); return k; },
  outrigger(r) { const k = new Kit(); hull(k, 8.5, .75, .8, '#c94f2f', '#d8a45a', { bow: .9 }); hull(k, 5.5, .32, .35, '#e0b46a', '#e0b46a', { m: M4().makeTranslation(0, 0, 2.2) }); for (const x of [-1.6, 1.6]) k.cyl(.045, .045, 2.6, '#6a4a2c', { at: [x, .72, 1.1], rot: [Math.PI / 2 + .12, 0, 0] }, 5); for (let i = 0; i < 4; i++) person(k, -2.6 + i * 1.6, .35, 0, ['#f0c64a', '#3c8fb5', '#e8e2d2', '#c5403a'][i], null, 1); return k; },
  jukung(r) { const k = new Kit(); hull(k, 7.6, .8, .75, '#f3efe4', '#c49355', { bow: 1.1 }); for (const s of [-1, 1]) hull(k, 6, .2, .22, '#e6d8b6', '#e6d8b6', { m: M4().makeTranslation(0, 0, s * 2.1) }); for (const x of [-1.4, 1.7]) k.cyl(.04, .04, 4.3, '#7a5a36', { at: [x, .7, 0], rot: [Math.PI / 2, 0, 0] }, 5); const c = ['#f0603c', '#f5b93d', '#2e9c9c'][(r() * 3) | 0]; sail(k, [2.2, .9, 0], [-2.4, 6.6, 0], [1.6, 7.6, 0], c, .5); k.cyl(.05, .06, 5.6, '#7a5a36', { at: [.9, 3.2, 0], rot: [0, 0, .12] }, 6); return k; },
  panga(r) { const k = new Kit(), c = ['#e9eef0', '#f2c23e', '#2f8fb0', '#d9563b'][(r() * 4) | 0]; hull(k, 8.2, 2.5, 1.3, c, '#cfc9bb', { bow: .45, deck: .45 }); k.box(1.3, 1.0, 1.0, '#e4e2da', { at: [-.6, 1.0, 0] }); k.box(.06, .5, 1.0, '#26343f', { at: [.08, 1.7, 0] }); k.box(2.6, .08, 2.0, '#f4f2ea', { at: [-.8, 2.9, 0] }); for (const x of [-1.9, .3]) for (const z of [-.8, .8]) k.cyl(.03, .03, 2.0, '#c8ccd0', { at: [x, 1.9, z] }, 5); k.box(.5, 1.1, .4, '#23282e', { at: [-4.1, .9, 0] }); const cs = ['#e2493d', '#f1e9d8', '#2f6db0', '#efb23c', '#3b9c74']; for (let i = 0; i < 5; i++) person(k, 1.2 + i * .5 - (i > 2 ? 3.4 : 0), .5, (r() - .5) * 1.3, cs[i], null, r() < .4); return k; },
  longtail(r) { const k = new Kit(); hull(k, 11, 1.7, 1.0, '#7a4b2a', '#9c6b3f', { bow: 1.7 }); k.box(4.6, .1, 1.7, '#3b5f7a', { at: [-1.2, 2.5, 0] }); for (const x of [-3.3, .9]) for (const z of [-.7, .7]) k.cyl(.035, .035, 1.9, '#5a3d24', { at: [x, 1.6, z] }, 5); for (const [i, c] of ['#e8437a', '#f3c23c', '#36b3a6'].entries()) k.cyl(.12, .16, .35, c, { at: [5.1, 1.9 + i * .28, 0], rot: [0, 0, -.35] }, 7); k.ball(.13, '#ffb45c', { at: [-1.2, 2.25, 0], glow: 9 }, 8); return k; },
  temple() { // stepped base, pillared hall and a many-tiered shrine tower
    const k = new Kit(), stone = '#b9a488', dark = '#54402f', thatch = '#2f2822', gold = '#e0a63c'; k.box(46, 3, 30, stone, { at: [0, 1.5, 0] }); k.box(38, 2.4, 24, '#c6b296', { at: [0, 4, 0] });
    for (let i = 0; i < 9; i++) k.box(5, .5, 1.0, '#a8947a', { at: [0, 5 - i * .55, -12.5 - i * .9] });
    const tower = (x, z, n, s) => { k.box(6 * s, 5 * s, 6 * s, stone, { at: [x, 5 + 2.5 * s, z] }); k.box(4.4 * s, 3 * s, 4.4 * s, '#8e3b2a', { at: [x, 5 + 6.4 * s, z] }); let y = 5 + 8 * s; for (let i = 0; i < n; i++) { const w = lerp(6.2, 2.0, i / (n - 1)) * s; k.add(new THREE.ConeGeometry(w * .92, 1.75 * s, 4), thatch, { at: [x, y + .85 * s, z], rot: [0, Math.PI / 4, 0], shade: (a, b) => .85 + .3 * Math.sin(b * 11) }); k.box(w * .5, .75 * s, w * .5, dark, { at: [x, y + 1.8 * s, z] }); y += 1.72 * s; } k.cyl(.06 * s, .3 * s, 2 * s, gold, { at: [x, y + 1 * s, z] }, 8); };
    tower(8, 2, 9, 1.25); tower(-9, 4, 5, .95); tower(-17, -3, 3, .7);
    for (const s of [-1, 1]) { for (let i = 0; i < 6; i++) k.box(2.6 - i * .36, 1.7, 1.7, i % 2 ? '#a9937a' : stone, { at: [s * (4.4 + i * .20), 6 + i * 1.7, -10] }); k.ball(.35, '#ffb050', { at: [s * 3.0, 6.6, -11.4], glow: 14 }, 8); k.cyl(.10, .12, 1.5, dark, { at: [s * 3.0, 5.8, -11.4] }, 6); }
    k.box(12, .3, 8, dark, { at: [15, 9.4, -5] }); for (const x of [-1, 1]) for (const z of [-1, 1]) k.cyl(.24, .28, 4.2, dark, { at: [15 + x * 5.2, 7.2, -5 + z * 3.2] }, 8); k.add(new THREE.ConeGeometry(9.4, 4.4, 4), thatch, { at: [15, 11.6, -5], rot: [0, Math.PI / 4, 0], scale: [1.1, 1, .8] });
    for (let i = 0; i < 9; i++) k.ball(.28, '#ffb050', { at: [-20 + i * 5, 5.9, -14.4], glow: 11 }, 7);
    return k; },
  cabin(r) { const k = new Kit(), c = r() < .7 ? '#8e2a21' : '#c08a2c', w = 6.5, d = 8; k.box(w, 3.4, d, c, { at: [0, 2.2, 0], shade: (x, y) => .9 + .12 * Math.sin((x + y * 0) * 14) }); k.box(w + .1, .5, d + .1, '#5a5a5e', { at: [0, .4, 0] }); for (const s of [-1, 1]) { k.box(.24, 3.4, .24, '#ebe8df', { at: [s * w / 2, 2.2, -d / 2] }); k.box(w * .72, .22, d + 1.2, '#eef2f6', { at: [s * w * .29, 5.05, 0], rot: [0, 0, -s * .72] }); k.box(1.05, 1.15, .1, '#ffc06a', { at: [s * 1.7, 2.5, -d / 2 - .04], glow: 5 }); } const T = new THREE.BufferGeometry(); T.setAttribute('position', new THREE.Float32BufferAttribute([-w / 2, 3.9, -d / 2, w / 2, 3.9, -d / 2, 0, 6.5, -d / 2, -w / 2, 3.9, d / 2, w / 2, 3.9, d / 2, 0, 6.5, d / 2], 3)); T.computeVertexNormals(); k.add(T, c); k.box(1, 1, .1, '#ffc06a', { at: [w / 2 + .05, 2.5, -1], rot: [0, Math.PI / 2, 0], glow: 4 }); k.box(.8, 1.6, .8, '#77706c', { at: [1.6, 6.3, 1.5] }); return k; },
  trawler() { const k = new Kit(); hull(k, 24, 6.4, 3.4, '#1e4a6b', '#7d6a55', { bow: .45 }); k.box(6, 4.2, 4.2, '#eceae2', { at: [4.4, 4.6, 0] }); k.box(6.05, .9, 4.25, '#ffcf87', { at: [4.4, 5.7, 0], glow: 1.4 }); k.box(6.6, .3, 4.8, '#b2402e', { at: [4.4, 6.85, 0] }); k.cyl(.14, .18, 9, '#d8d4c8', { at: [-3, 6.5, 0] }, 8); k.cyl(.09, .09, 8, '#d8d4c8', { at: [-6, 7, 0], rot: [0, 0, .9] }, 6); k.cyl(.12, .14, 5, '#d8d4c8', { at: [4.4, 9.2, 0] }, 6); k.ball(.2, '#fff2d0', { at: [4.4, 11.8, 0], glow: 26 }, 8); k.ball(.16, '#ff4a3a', { at: [4.4, 8, -2.5], glow: 14 }, 8); k.ball(.16, '#ffe6b0', { at: [-3, 11, 0], glow: 22 }, 8); return k; },
  lighthouse() { const k = new Kit(); const y0 = 0; k.cyl(6.2, 7.2, 3, '#8f8b84', { at: [0, 1.5, 0] }, 20); for (let i = 0; i < 6; i++) { const a = lerp(5, 3.3, i / 6), b = lerp(5, 3.3, (i + 1) / 6); k.cyl(b, a, 5.6, i % 2 ? '#a82f26' : '#e9e6de', { at: [0, 3 + 2.8 + i * 5.6, 0] }, 24); } k.cyl(4.6, 4.2, .7, '#33363a', { at: [0, 37, 0] }, 20); for (let i = 0; i < 14; i++) k.cyl(.05, .05, 1.2, '#33363a', { at: [Math.cos(i / 14 * TAU) * 4.3, 37.9, Math.sin(i / 14 * TAU) * 4.3] }, 4); k.cyl(2.3, 2.3, 3.4, '#ffe9bd', { at: [0, 39.2, 0], glow: 3.5 }, 16); k.cyl(.2, 3.1, 2.2, '#a82f26', { at: [0, 42, 0] }, 16); k.box(10, 5, 8, '#d9d6cc', { at: [12, 2.5, 3] }); k.add(new THREE.ConeGeometry(7.6, 3, 4), '#7c3027', { at: [12, 6.4, 3], rot: [0, Math.PI / 4, 0] }); k.box(1.2, 1.4, .1, '#ffcf87', { at: [10, 2.8, -1.05], glow: 5 }); k.box(1.2, 1.4, .1, '#ffcf87', { at: [14, 2.8, -1.05], glow: 5 }); return k; },
  helicopter() { const k = new Kit(); k.ball(1.5, '#d5402c', { scale: [1.75, 1, .95] }, 18); k.ball(1.3, '#141b22', { at: [1.35, .12, 0], scale: [1.15, .85, .93] }, 14); k.cyl(.18, .42, 6.2, '#d5402c', { at: [-4.8, .45, 0], rot: [0, 0, Math.PI / 2] }, 10); k.box(1.1, 1.8, .12, '#f2efe6', { at: [-7.7, 1.2, 0], rot: [0, 0, .35] }); k.cyl(.12, .16, .9, '#2a2e33', { at: [0, 1.7, 0] }, 8); for (const s of [-1, 1]) { k.cyl(.06, .06, 4.2, '#2a2e33', { at: [.2, -1.75, s * 1.05], rot: [0, 0, Math.PI / 2] }, 6); for (const x of [-.9, 1.2]) k.cyl(.05, .05, .9, '#2a2e33', { at: [x, -1.4, s * .95], rot: [s * .25, 0, 0] }, 5); } k.ball(.22, '#fff4dc', { at: [2.2, -1.1, 0], glow: 30 }, 8); k.ball(.12, '#ff3b30', { at: [-7.9, 2.1, 0], glow: 18 }, 6); return k; },
};

/** Places a level's props and animates them. Everything sits in the scenery group. */
export class Props {
  constructor(list, terrain, plants, seed = 11) {
    this.group = new THREE.Group(); this.float = []; this.anim = []; const r = rng(seed), t = terrain, G = this.group;
    if (plants) G.add(plant(t, plants, seed));
    const put = (kit, x, y, z, ry, s = 1, rough) => { const g = kit.build(rough); g.position.set(x, y, z); g.rotation.y = ry; g.scale.setScalar(s); G.add(g); return g; };
    const boat = (name, x, z, ry, s = 1, amp = 1) => { const g = put(MODELS[name](r), x, 0, z, ry, s, .55); this.float.push({ g, x, z, ry, ph: r() * 9, amp }); return g; };
    // walk along the beach at a given height, first hit from the sea
    const beach = (a, y) => { for (let R = 130; R < 2600; R += 3) { const x = Math.cos(a) * R, z = Math.sin(a) * R; if (t.height(x, z) > y) return [x, t.height(x, z), z, a]; } return null; };
    for (const p of list || []) {
      if (p === 'huts') for (let i = 0; i < 11; i++) { const b = beach(.18 + i * .115 + r() * .05, 2.7 + r() * .4); if (b) put(MODELS.hut(r), b[0], b[1] - .4, b[2], Math.PI / 2 - b[3] + (r() - .5) * .5, 1.05); }
      if (p === 'sailboat') { boat('sailboat', 620, 40, .5, 1.1); boat('sailboat', 980, -210, 2.6, 1.2); boat('sailboat', 420, -520, 1.4, 1.1); }
      if (p === 'outrigger') { boat('outrigger', 260, 96, -.5); boat('panga', 330, 130, .9); }
      if (p === 'jukung') { for (const [x, z, a] of [[330, 70, .3], [420, 100, 2.4], [560, 20, .9], [760, -160, 2.8], [900, -40, .2], [520, -300, 1.2]]) boat('jukung', x, z, a, 1.15); }
      if (p === 'channelBoats') { for (const [n, x, z, a] of [['panga', 250, 62, .4], ['panga', 268, 80, .9], ['panga', 300, 52, -.3], ['outrigger', 285, 104, .6], ['panga', 345, 92, 2.7], ['sailboat', 520, 170, 2.2], ['panga', 390, 40, .2]]) boat(n, x, z, a, 1.1); }
      if (p === 'trawler') { boat('trawler', 640, -60, 2.5, 1, .8); boat('panga', 300, 105, .7); }
      if (p === 'longtails') { for (const [x, z, a] of [[210, 88, .4], [250, 110, .9], [360, 70, 2.5], [480, 20, .3], [700, -80, 2.2]]) boat('longtail', x, z, a, 1.05); }
      if (p === 'temple') { let best = null; for (let a = .02; a < .55; a += .012) for (let R = 380; R < 900; R += 6) { const x = Math.cos(a) * R, z = Math.sin(a) * R, h = t.height(x, z); if (h > 45) { const v = h - R * .05; if (!best || v > best.v) best = { v, x, z, h, a }; break; } } if (best) { const dx = best.x + Math.cos(best.a) * 26, dz = best.z + Math.sin(best.a) * 26; put(MODELS.temple(), dx, Math.max(t.height(dx, dz), best.h) - 1.5, dz, Math.PI / 2 - best.a, 1.35, .9); this.focus = [dx, best.h + 14, dz]; } }
      if (p === 'cabins') for (let i = 0; i < 9; i++) { const b = beach(.10 + i * .11 + r() * .04, 3.4 + r() * 2.2); if (b) put(MODELS.cabin(r), b[0], b[1] - .8, b[2], Math.PI / 2 - b[3] + (r() - .5) * .6, 1.2, .9); }
      if (p === 'lanterns') { const k = new Kit(); this.lanterns = []; for (let i = 0; i < 46; i++) { const g = new Kit().cyl(.42, .34, .95, '#ff9a48', { glow: 3.2 }, 8).build(); const a = -.35 + r() * 1.5, R = 160 + r() * 700; g.position.set(Math.cos(a) * R, 14 + r() * 130, Math.sin(a) * R); G.add(g); this.lanterns.push({ g, y: g.position.y, ph: r() * 9, v: .5 + r() * .7 }); } }
      if (p === 'bonfire') { const b = beach(.62, 2.2); if (b) { const k = new Kit(); for (let i = 0; i < 7; i++) k.cyl(.12, .14, 2.4, '#3a2a1e', { at: [0, .7, 0], rot: [.7, i * .9, 0] }, 5); for (let i = 0; i < 9; i++) person(k, Math.cos(i * .7) * 3.6, 0, Math.sin(i * .7) * 3.6, ['#e0553d', '#e9d7a8', '#3d86b0'][i % 3], null, i % 2); put(k, b[0], b[1], b[2], 0, 1.2); const f = new Kit().add(new THREE.ConeGeometry(.9, 2.8, 7), '#ff8a2c', { glow: 14 }).add(new THREE.ConeGeometry(.5, 1.9, 7), '#ffe08a', { glow: 22 }).build(); f.position.set(b[0], b[1] + 1.6, b[2]); G.add(f); const L = new THREE.PointLight(0xff8a3c, 900, 90, 1.7); L.position.set(b[0], b[1] + 3, b[2]); G.add(L); this.anim.push((T) => { const k = 1 + .12 * Math.sin(T * 13) + .09 * Math.sin(T * 21.3); f.scale.set(k, 1.1 * k + .1 * Math.sin(T * 17), k); L.intensity = 800 * k; }); } }
      if (p === 'lighthouse') { const x = 1180, z = 330, h = Math.max(t.height(x, z), 40); put(MODELS.lighthouse(), x, h - 3, z, -.6, 1.25, .7); this.focus = [x, h + 40, z];
        const mk = () => { const g = new THREE.CylinderGeometry(60, 2, 1300, 18, 1, true); g.translate(0, 650, 0); g.rotateZ(-Math.PI / 2); return new THREE.Mesh(g, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, vertexShader: 'out float l;out vec3 n,v;void main(){l=position.x/1300.;vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-p.xyz;gl_Position=projectionMatrix*p;}', fragmentShader: 'precision highp float;in float l;in vec3 n,v;layout(location=0) out vec4 o;void main(){float f=pow(abs(dot(normalize(n),normalize(v))),1.6)*pow(1.-l,1.7)*.55;o=vec4(vec3(1.,.93,.78)*f,f);}' })); };
        const beam = new THREE.Group(); for (const s of [0, Math.PI]) { const b = mk(); b.rotation.y = s; beam.add(b); } beam.position.set(x, h - 3 + 39.2 * 1.25, z); G.add(beam); this.anim.push((T) => { beam.rotation.y = T * .75; }); }
      if (p === 'helicopter') { const g = put(MODELS.helicopter(), 0, 0, 0, 0, 1.15, .4); const bl = new THREE.Mesh(new THREE.CircleGeometry(6.4, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x11151a, transparent: true, opacity: .20, side: THREE.DoubleSide, depthWrite: false })); bl.position.y = 2.2; g.add(bl); const rb = new THREE.Mesh(new THREE.BoxGeometry(12.6, .05, .34), new THREE.MeshStandardMaterial({ color: 0x1b1f24 })); rb.position.y = 2.18; g.add(rb); this.heli = g; this.anim.push((T, dt, foc) => { rb.rotation.y = T * 31; const q = this._h ||= { x: 150, y: 46, z: 90 }; const tx = foc.x + 95 + 20 * Math.sin(T * .21), ty = 42 + 6 * Math.sin(T * .4), tz = 74 + 16 * Math.sin(T * .17); q.x += (tx - q.x) * Math.min(1, dt * .9); q.y += (ty - q.y) * dt; q.z += (tz - q.z) * Math.min(1, dt * .9); g.position.set(q.x, q.y, q.z); g.rotation.set(0, Math.atan2(q.z - 0, foc.x - q.x) * 1 + Math.PI * 0, -.10); }); }
    }
  }

  /** foc: focus point in scenery space */
  update(t, dt, foc, windage = 1) {
    for (const f of this.float) { f.g.position.y = (.18 * Math.sin(t * .8 + f.ph) + .10 * Math.sin(t * 1.37 + f.ph * 2)) * f.amp * windage; f.g.rotation.set(.05 * Math.sin(t * .9 + f.ph) * windage, f.ry + .06 * Math.sin(t * .13 + f.ph), .035 * Math.sin(t * .77 + f.ph * 1.7) * windage); }
    for (const l of this.lanterns || []) { l.g.position.y = l.y + ((t * l.v + l.ph * 20) % 60); l.g.position.x += dt * .5; }
    for (const a of this.anim) a(t, dt, foc);
  }
  dispose() { this.group.traverse((o) => { o.geometry?.dispose(); if (o.material) o.material.dispose(); }); }
}

/** Banks of cloud and spray haze hanging in front of the mountains. */
export function mistBanks(list) {
  const G = new THREE.Group(); if (!list) return G;
  const mat = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { ...SH, uFoamTex: SH.uFoamTex },
    vertexShader: 'in vec4 aB;out vec2 vU;out vec3 vP;out vec2 vS;uniform vec3 uCam;void main(){vec4 c=modelMatrix*vec4(aB.xyz,1.);vec3 r=normalize(cross(vec3(0,1,0),cameraPosition-c.xyz));vec3 p=c.xyz+r*position.x+vec3(0,1,0)*position.y;vU=uv;vS=vec2(position.x,aB.w);vP=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',
    fragmentShader: `precision highp float;precision highp sampler2D;in vec2 vU,vS;in vec3 vP;layout(location=0) out vec4 o;${COMMON}${ENV}${FOG}uniform sampler2D uFoamTex;uniform float uTime;void main(){vec2 q=vec2(vS.x/2400.+fract(vS.y*7.)+uTime*.0009,vU.y*.13+vS.y);float n=texture(uFoamTex,q).a*.62+texture(uFoamTex,q*vec2(2.7,2.1)-uTime*.0006).a*.38;float e=smoothstep(0.,.32,vU.x)*smoothstep(1.,.68,vU.x)*smoothstep(0.,.18,vU.y)*smoothstep(1.,.45,vU.y);float a=smoothstep(.36,.68,n+e*.16-.10)*e*vS.y;vec3 d=normalize(vP-cameraPosition);vec3 c=irradiance(vec3(0,1,0))*.62+uSunCol*(.07+.12*pow(saturate(dot(d,uSunDir)),4.))+uFlash*vec3(.5,.55,.8)*.6;o=vec4(c*a,a);}`,
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor });
  for (const [x, y, z, w, h, a] of list) { const g = new THREE.PlaneGeometry(w, h), n = g.attributes.position.count, b = new Float32Array(n * 4); for (let i = 0; i < n; i++) b.set([x, y, z, a], i * 4); g.setAttribute('aB', new THREE.BufferAttribute(b, 4)); const m = new THREE.Mesh(g, mat); m.frustumCulled = false; m.renderOrder = 2000 - Math.hypot(x, z) * .1; G.add(m); }
  return G;
}

/** Rain, snow or drifting glow-motes in a box that follows the camera. */
export class Weather {
  constructor(kind, density = 1) {
    this.kind = kind; const n = Math.round({ rain: 5200, snow: 3200, motes: 420 }[kind] * density), g = new THREE.InstancedBufferGeometry(), q = new THREE.PlaneGeometry(1, 1); g.index = q.index; g.setAttribute('position', q.attributes.position); const s = new Float32Array(n * 4); for (let i = 0; i < s.length; i++) s[i] = Math.random(); g.setAttribute('aS', new THREE.InstancedBufferAttribute(s, 4)); g.instanceCount = n;
    const box = { rain: [34, 20, 34], snow: [30, 18, 30], motes: [60, 9, 60] }[kind], vel = { rain: [-5, -19, -8], snow: [-1.0, -1.5, -1.6], motes: [.2, .12, .1] }[kind];
    this.u = { ...SH, uVel: { value: new THREE.Vector3(...vel) }, uBox: { value: new THREE.Vector3(...box) }, uDrift: { value: new THREE.Vector3() }, uK: { value: 1 } };
    const streak = kind === 'rain';
    this.mat = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, uniforms: this.u, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: kind === 'motes' ? THREE.OneFactor : THREE.OneMinusSrcAlphaFactor,
      vertexShader: `in vec4 aS;uniform vec3 uVel,uBox,uDrift;uniform float uTime;out vec2 vU;out float vA;void main(){vec3 w=vec3(sin(uTime*(.6+aS.w)+aS.x*40.),sin(uTime*.9+aS.z*50.)*.4,cos(uTime*(.5+aS.w)+aS.y*40.))*${kind === 'rain' ? '0.' : kind === 'snow' ? '.5' : '1.4'};
        vec3 p=aS.xyz*uBox+uVel*(.75+.5*aS.w)*uTime+uDrift+w;p=mod(p-cameraPosition,uBox)-uBox*.5;float d=length(p);vec3 c=p+cameraPosition;vec4 v=viewMatrix*vec4(c,1.);vU=position.xy*2.;
        ${streak ? 'vec3 sv=(viewMatrix*vec4(uVel*.030*(.8+.6*aS.w),0.)).xyz;vec2 dir=normalize(sv.xy+1e-4);v.xyz+=sv*position.y;v.xy+=vec2(-dir.y,dir.x)*position.x*.008*(1.+d*.10);' : kind === 'snow' ? 'v.xy+=position.xy*(.022+.035*aS.w);' : 'v.xy+=position.xy*(.05+.06*aS.w);'}
        vA=smoothstep(.6,2.,d)*(1.-smoothstep(uBox.x*.32,uBox.x*.5,d))*smoothstep(0.,.8,c.y);${kind === 'motes' ? 'vA*=.5+.5*sin(uTime*(1.+2.*aS.w)+aS.x*60.);' : ''}gl_Position=projectionMatrix*v;}`,
      fragmentShader: `precision highp float;precision highp sampler2D;in vec2 vU;in float vA;uniform float uK;layout(location=0) out vec4 o;${COMMON}${ENV}uniform float uFlash;void main(){${streak ? 'float a=(1.-abs(vU.x))*(1.-vU.y*vU.y)*.30*vA*uK;vec3 c=irradiance(vec3(0,1,0))*.95+uSunCol*.1+uFlash*.5;' : kind === 'snow' ? 'float a=smoothstep(1.,.25,length(vU))*.85*vA*uK;vec3 c=irradiance(vec3(0,1,0))*.9+uSunCol*.22;' : 'float a=pow(smoothstep(1.,0.,length(vU)),2.)*vA*uK;vec3 c=vec3(.25,.95,.85)*1.2;'}o=vec4(c*a,a);}` });
    this.mesh = new THREE.Mesh(g, this.mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = 20;
  }
  dispose() { this.mesh.geometry.dispose(); this.mat.dispose(); }
}
