// Everything built by paws and hooves: towns, airfields, landmarks and the floating gardens.
import * as THREE from '../vendor/three.module.min.js';
import { Geo, roughen } from './geo.js';
import { U, patch, pickU, SKY_GLSL, SKY_UNIFORMS } from './atmos.js';
import { Solids } from './solids.js';
import { RUNWAYS, ROADS, DRIFTS, CRATER, WORLD, PAD } from './layout.js';
import { Rng, noise, lerp, clamp, TAU, smoothPath, smooth } from './math.js';

export const builtMaterial = () => patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, metalness: 0 }), {
  key: 'built',
  vPars: 'attribute float aFx; varying float vFx; varying vec2 vF;',
  vBegin: 'vFx = aFx; vF = uv; vColor.rgb = color * color;',
  fPars: `varying float vFx; varying vec2 vF; float fxLit; float bh(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }`,
  fColor: `fxLit = 0.0; int fx = int(vFx + 0.5); float grime = texture2D(uDetail, vWP.xz * 0.13 + vWP.y * 0.09).r; vec3 warmL = vec3(1.0, 0.72, 0.36); float glassK = 0.0;
  if (fx == 0) diffuseColor.rgb *= 0.86 + 0.28 * grime;
  if (fx == 1) { float r = bh(floor(vWP.xz * 0.21) + floor(vWP.y * 0.33)); fxLit = step(0.3, r) * uNight * 0.75; diffuseColor.rgb = mix(diffuseColor.rgb, warmL, fxLit * 0.4); glassK = 0.5; }
  if (fx == 2) fxLit = uNight * 2.6 + 0.12;
  if (fx == 5) fxLit = 1.6;
  if (fx == 3) { vec2 c = vF / vec2(3.1, 3.7), id = floor(c), f = fract(c); vec3 fw = fwidth(vec3(c, 0.0)); float aa = clamp(1.4 - max(fw.x, fw.y) * 1.3, 0.0, 1.0);
    float w = smoothstep(0.1, 0.1 + fw.x + 0.02, f.x) * smoothstep(0.92, 0.9 - fw.x, f.x) * smoothstep(0.2, 0.2 + fw.y + 0.02, f.y) * smoothstep(0.9, 0.88 - fw.y, f.y); w = mix(0.52, w, aa);
    float r = bh(id + floor(vWP.xz * 0.012)); vec3 gl = mix(vec3(0.05, 0.09, 0.12), vec3(0.12, 0.2, 0.25), r); diffuseColor.rgb = mix(diffuseColor.rgb * (0.9 + 0.2 * grime), gl, w); glassK = w; fxLit = w * step(0.52, bh(id * 1.7 + 3.0)) * uNight * (0.28 + r * 0.55); warmL = mix(vec3(1.0, 0.7, 0.38), vec3(0.75, 0.9, 1.0), step(0.8, r)); }`,
  fNormal: 'roughnessFactor = mix(roughnessFactor, 0.12, glassK); if (fx == 4) { metalnessFactor = 0.75; roughnessFactor = 0.38; } roughnessFactor *= 1.0 - uWet * 0.35;',
  fEmissive: 'totalEmissiveRadiance += warmL * fxLit; if (fx == 5) totalEmissiveRadiance = vColor * fxLit;',
  fOut: '{ vec3 V = normalize(cameraPosition - vWP), N = normalize((vec4(normal, 0.0) * viewMatrix).xyz), R = reflect(-V, N); float F = 0.05 + 0.95 * pow(1.0 - max(dot(N, V), 0.0), 5.0); outgoingLight = mix(outgoingLight, skyBase(vec3(R.x, abs(R.y), R.z)), glassK * clamp(F + 0.14, 0.0, 1.0)); }',
});

const WALLS = [0xfff7e8, 0xfbe9cf, 0xf6cfae, 0xf3dc95, 0xcfe3df, 0xd9e6c6, 0xf0b79c, 0xffffff, 0xe7dccb], TILES = [0xc9603f, 0xb8503a, 0xd07a4c, 0x9d4a3a, 0x5f7280, 0x4d6470], DOORS = [0x2f6f73, 0xb4432f, 0x3b5d8c, 0xd9a032, 0x4f7a48, 0x6b3f4f];

/** A storybook house: base at the origin, front door facing +z. */
function house(g, r, { w = 7, d = 6, floors = 2, wall, roof, snow = false, wood = false, porch = r() < 0.25 } = {}) {
  const H = floors * 2.9 + 0.3, rh = d * 0.42 + r() * 0.6, W = wall ?? r.pick(WALLS), R = roof ?? r.pick(TILES), D = r.pick(DOORS);
  g.fx(0).colour(0x8f8577).box(w + 0.3, 1.8, d + 0.3, 0, -1.5, 0);
  g.colour(W).box(w, H, d, 0, 0, 0, 1, 'tu'); g.gableWall(w, rh, d, 0, H, 0);
  if (wood) { g.colour(0x6b4b33); for (const x of [-w / 2, w / 2]) for (const z of [-d / 2, d / 2]) g.box(0.28, H, 0.28, x, 0, z); g.box(w + 0.1, 0.22, d + 0.1, 0, 2.85, 0); }
  g.colour(R).gable(w, rh, d, 0, H, 0, 0.55); if (snow) g.colour(0xf4f8ff).gable(w, rh + 0.12, d, 0, H + 0.24, 0, 0.5, 0.26);
  else { g.colour(R, 0.8); g.bar([-w / 2 - 0.5, H + rh, 0], [w / 2 + 0.5, H + rh, 0], 0.13, 5); }
  const cx = w * 0.28 * r.sign(); g.colour(wood ? 0x7d746a : 0xb9998a).box(0.75, 1.9, 0.75, cx, H + rh * 0.5, -d * 0.16); g.colour(0x5a4d46).box(0.95, 0.2, 0.95, cx, H + rh * 0.5 + 1.9, -d * 0.16);
  const win = (x, y, z, ry, ww = 0.95, hh = 1.25) => { g.push(x, y, z, 0, ry, 0); g.fx(0).colour(0xfffdf5).box(ww + 0.24, hh + 0.24, 0.1, 0, -0.12, 0); g.fx(1).colour(0x6f8c98).box(ww, hh, 0.14, 0, 0, 0); g.fx(0).colour(0xfffdf5).box(0.07, hh, 0.17, 0, 0, 0).box(ww, 0.07, 0.17, 0, hh / 2, 0); g.colour(D); for (const s of [-1, 1]) g.box(0.36, hh + 0.1, 0.09, s * (ww / 2 + 0.34), -0.05, 0.03); if (r() < 0.45) { g.colour(0x7a5a3c).box(ww + 0.3, 0.2, 0.3, 0, -0.32, 0.18); g.colour(r.pick([0xe0567a, 0xf2b134, 0xd9422f, 0xffffff])); for (let i = -1; i <= 1; i++) g.sphere(0.15, i * 0.35, -0.06, 0.2, 5, 3); } g.pop(); };
  const nx = w > 7.5 ? 3 : 2, door = r.int(0, nx - 1);
  for (let f = 0; f < floors; f++) for (let i = 0; i < nx; i++) { const x = (i - (nx - 1) / 2) * (w / nx); if (f === 0 && i === door) { g.colour(0xfffdf5).box(1.35, 2.3, 0.12, x, 0, d / 2); g.colour(D).box(1.05, 2.1, 0.18, x, 0, d / 2); g.colour(0xe8c55a).sphere(0.07, x + 0.36, 1, d / 2 + 0.12, 5, 3); g.colour(0x9d9384).box(1.7, 0.22, 1, x, -0.05, d / 2 + 0.5); if (porch) { g.colour(R).quad([x - 1.2, 2.45, d / 2 + 1.5], [x + 1.2, 2.45, d / 2 + 1.5], [x + 1.2, 3, d / 2], [x - 1.2, 3, d / 2]); g.colour(0xfffdf5).box(0.1, 2.5, 0.1, x - 1.1, 0, d / 2 + 1.4).box(0.1, 2.5, 0.1, x + 1.1, 0, d / 2 + 1.4); } g.fx(2).colour(0xffd58a).box(0.2, 0.3, 0.2, x + 0.95, 1.9, d / 2 + 0.14).fx(0); } else win(x, f * 2.9 + 1, d / 2 + 0.02, 0); win(x, f * 2.9 + 1, -d / 2 - 0.02, Math.PI); }
  for (let f = 0; f < floors; f++) for (const s of [-1, 1]) win(s * (w / 2 + 0.02), f * 2.9 + 1, 0, (s * Math.PI) / 2);
  g.fx(0); return H + rh;
}
function lampPost(g, x, y, z, h = 3.4) { g.fx(0).colour(0x39444a).cyl(0.07, h, x, y, z, 6, 0.05).cyl(0.16, 0.4, x, y, z, 6); g.fx(2).colour(0xffe0a0).sphere(0.2, x, y + h + 0.12, z, 7, 5); g.fx(0).colour(0x39444a).cone(0.26, 0.2, x, y + h + 0.28, z, 7); }
function barrel(g, x, y, z) { g.colour(0x8a5f38).lathe([[0, 0], [0.3, 0], [0.38, 0.45], [0.3, 0.9], [0, 0.9]], 9, x, y, z); g.colour(0x444a4d).torus(0.36, 0.03, x, y + 0.25, z, 9, 4, TAU, Math.PI / 2).torus(0.36, 0.03, x, y + 0.65, z, 9, 4, TAU, Math.PI / 2); }
function crate(g, x, y, z, s = 0.9, ry = 0) { g.push(x, y, z, 0, ry, 0).colour(0xb48a56).box(s, s, s).colour(0x8c673c).box(s + 0.05, 0.1, s + 0.05).box(s + 0.05, 0.1, s + 0.05, 0, s - 0.08, 0).pop(); }
function fence(g, a, b, y) { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(L / 2.4); g.fx(0).colour(0xf7f2e6); for (let i = 0; i <= n; i++) { const t = i / n, x = lerp(a[0], b[0], t), z = lerp(a[1], b[1], t); g.box(0.14, 1.2, 0.14, x, y, z); } for (const h of [0.45, 0.95]) g.bar([a[0], y + h, a[1]], [b[0], y + h, b[1]], 0.05, 4); }

/** A hull for anything from a dinghy to a wreck: bow towards +z. */
export function hull(g, L, W, D, col, trim = 0xfffaf0, deck = 0xc49a64) {
  const prof = (t) => Math.pow(Math.sin(Math.PI * clamp(0.16 + t * 0.84, 0, 1)), 0.6) * (t > 0.6 ? 1 - ((t - 0.6) / 0.4) ** 2.2 : 1), sheer = (t) => D * (0.75 + 0.45 * (t - 0.35) ** 2 * 2.4);
  g.fx(0).colour(col).sheet((u, v) => { const a = (u - 0.5) * Math.PI, w = (W / 2) * prof(v); return [Math.sin(a) * w * (Math.abs(Math.sin(a)) > 0.98 ? 1.04 : 1), lerp(-D * 0.45, sheer(v), 1 - Math.pow(Math.cos(a), 0.7)), (v - 0.5) * L * (1 - 0.06 * Math.cos(a) * (v > 0.5 ? 1 : -1))]; }, 12, 14);
  g.colour(deck).sheet((u, v) => [(0.5 - u) * W * prof(v) * 0.98, sheer(v) * 0.8, (v - 0.5) * L * 0.985], 4, 14);
  g.colour(trim); for (const s of [-1, 1]) { const p = []; for (let i = 0; i <= 14; i++) { const v = i / 14; p.push([(s * W * prof(v)) / 2, sheer(v), (v - 0.5) * L]); } g.tube(p, 0.05 + L * 0.004, 5); }
  return (t) => sheer(t);
}

export class Isles {
  constructor(scene, terrain) {
    this.scene = scene; this.t = terrain; this.solids = new Solids(); this.anim = []; this.groups = []; this.lamps = [];
    this.mat = builtMaterial(); this.matTwo = builtMaterial(); this.matTwo.side = THREE.DoubleSide;
    this.decal = builtMaterial(); this.decal.polygonOffset = true; this.decal.polygonOffsetFactor = -2; this.decal.polygonOffsetUnits = -10;
    this.root = new THREE.Group(); this.root.name = 'built'; scene.add(this.root);
    this.roads(); this.airfields(); this.club(); this.pellin(); this.farms(); this.mills(); this.lighthouse();
    this.ember(); this.frost(); this.rusk(); this.city(); this.lantern(); this.cays(); this.drifts();
  }
  y(x, z) { return this.t.at(x, z); }
  put(g, { range = 5200, shadow = true, mat = this.mat, parent = this.root } = {}) { const m = new THREE.Mesh(g.build(), mat); m.castShadow = shadow; m.receiveShadow = true; m.userData.range = range; parent.add(m); this.groups.push(m); return m; }
  /** A moving part: returns a group whose update function runs each frame. */
  part(g, x, y, z, fn, range = 3000) { const o = new THREE.Group(); o.position.set(x, y, z); const m = new THREE.Mesh(g.build(), this.matTwo); m.castShadow = true; m.receiveShadow = true; o.add(m); this.root.add(o); this.anim.push({ o, fn, range }); return o; }

  roads() {
    const g = new Geo();
    for (const r of ROADS) {
      const P = smoothPath(r.pts, 7), side = (i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1; return [-dz / l, dx / l]; };
      const h = r.w / 2; for (let i = 0; i < P.length - 1; i++) {
        const s0 = side(i), s1 = side(i + 1), q = (p, s, k) => { const x = p[0] + s[0] * k, z = p[1] + s[1] * k; return [x, this.y(x, z) + 0.16, z]; };
        g.colour(0xc9b48c).quad(q(P[i], s0, h * 0.8), q(P[i + 1], s1, h * 0.8), q(P[i + 1], s1, -h * 0.8), q(P[i], s0, -h * 0.8), [0, 1, 0]);
        g.colour(0x9c8a66); for (const k of [-1, 1]) { const a = q(P[i], s0, k * h * 0.8), b = q(P[i + 1], s1, k * h * 0.8), c = q(P[i + 1], s1, k * h), d = q(P[i], s0, k * h); c[1] -= 0.12; d[1] -= 0.12; k > 0 ? g.quad(d, c, b, a, [0, 1, 0]) : g.quad(a, b, c, d, [0, 1, 0]); }
      }
    }
    this.put(g, { mat: this.decal, shadow: false, range: 2600 });
  }

  airfields() {
    for (const r of RUNWAYS) {
      const g = new Geo(), L = r.len, W = r.w, y = r.h; g.push(r.x, y, r.z, 0, -r.rot, 0);
      const flat = (w, l, x, z, c, e = 0.06) => g.colour(c).quad([x - w / 2, e, z + l / 2], [x + w / 2, e, z + l / 2], [x + w / 2, e, z - l / 2], [x - w / 2, e, z - l / 2]);
      const base = r.kind === 'tarmac' ? 0x5c6066 : r.kind === 'snow' ? 0xdfe8f2 : 0xb08a5c, ink = r.kind === 'tarmac' ? 0xf6f3ea : r.kind === 'snow' ? 0xd9482f : 0xf2e6c8;
      flat(W + 4, L + 8, 0, 0, r.kind === 'tarmac' ? 0x75787a : base, 0.04); flat(W, L, 0, 0, base, 0.07);
      for (let z = -L / 2 + 55; z < L / 2 - 50; z += 24) flat(0.9, 12, 0, z, ink, 0.1);
      for (const s of [-1, 1]) { flat(0.5, L - 8, s * (W / 2 - 0.9), 0, ink, 0.1); for (let i = 0; i < 4; i++) for (const k of [-1, 1]) flat(1.4, 16, k * (2.2 + i * 2.5), s * (L / 2 - 13), ink, 0.1); for (const k of [-1, 1]) flat(3, 12, k * 5.5, s * (L / 2 - 80), ink, 0.1); }
      // Runway numbers from seven little strokes.
      const seg = { 0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abfgcd' }, st = { a: [0, -4, 3, 0.7], b: [1.4, -2, 0.7, 4], c: [1.4, 2, 0.7, 4], d: [0, 4, 3, 0.7], e: [-1.4, 2, 0.7, 4], f: [-1.4, -2, 0.7, 4], g: [0, 0, 3, 0.7] };
      r.num.forEach((n, e) => { const s = e ? -1 : 1; [...n].forEach((c, i) => { for (const k of seg[c]) { const [x, z, w, l] = st[k]; flat(w, l, s * ((i - 0.5) * 5 + x), s * (L / 2 - 33 + z), ink, 0.1); } }); });
      for (let z = -L / 2; z <= L / 2; z += 27) for (const s of [-1, 1]) { g.fx(0).colour(0x33393d).cyl(0.12, 0.25, s * (W / 2 + 1.4), 0, z, 5); g.fx(2).colour(Math.abs(z) > L / 2 - 5 ? 0x7dffb0 : 0xffe9b0).sphere(0.17, s * (W / 2 + 1.4), 0.33, z, 6, 4); } g.fx(0); g.pop();
      this.put(g, { mat: this.decal, shadow: false, range: 4200 });
      this.windsock(r.x + Math.cos(r.rot) * (W / 2 + 13) + Math.sin(r.rot) * L * 0.36, y, r.z + Math.sin(r.rot) * (W / 2 + 13) - Math.cos(r.rot) * L * 0.36);
    }
  }
  windsock(x, y, z) {
    const g = new Geo(); g.colour(0xf5f1e6).cyl(0.09, 7, x, y, z, 7, 0.06); this.put(g, { range: 900 });
    const s = new Geo(); for (let i = 0; i < 5; i++) s.colour(i % 2 ? 0xfff8ec : 0xff5b34).cyl(0.52 - i * 0.07, 0.72, 0, i * 0.7, 0, 10, 0.45 - i * 0.07, false); const o = this.part(s, x, y + 6.8, z, (t, dt, atm) => { const w = U.uWind.value, v = w.length(); o.rotation.set(0, -Math.atan2(w.y, w.x), 0); o.children[0].rotation.z = -clamp(2.9 - v * 0.14 - Math.sin(t * 5 + x) * 0.06, 1.62, 2.9); }, 900);
  }

  club() {
    const g = new Geo(), c = PAD.airstrip, rot = c.rot, at = (u, v) => [c.x + Math.cos(rot) * u + Math.sin(rot) * v, c.z + Math.sin(rot) * u - Math.cos(rot) * v], S = this.solids, r = Rng(12), y = c.h;
    // The clubhouse: long, white, verandah'd, with a lookout tower and a very large kettle weathervane.
    const [hx, hz] = at(-62, 110), ry = -rot + Math.PI / 2; this.clubAt = [hx, y, hz];
    g.push(hx, y, hz, 0, ry, 0);
    g.colour(0x9a9082).box(31, 0.8, 15, 0, -0.4, 1); g.colour(0xfff9ec).box(26, 4, 9, 0, 0.4, -0.5, 1, 'tu').gableWall(26, 3.6, 9, 0, 4.4, -0.5); g.colour(0x2f7d7a).gable(26, 3.6, 9, 0, 4.4, -0.5, 0.8, 0.25);
    g.colour(0xc99d64).box(28, 0.2, 5, 0, 0.42, 6.2); g.colour(0x2f7d7a).quad([-14.2, 3.5, 9], [14.2, 3.5, 9], [14.2, 4.6, 4], [-14.2, 4.6, 4]).quad([14.2, 3.42, 9], [-14.2, 3.42, 9], [-14.2, 4.5, 4], [14.2, 4.5, 4]);
    g.colour(0xfffdf4); for (let i = 0; i <= 7; i++) { const x = -13.6 + i * 3.88; g.box(0.22, 3.05, 0.22, x, 0.5, 8.6); if (i < 7 && i !== 3) { g.box(3.7, 0.1, 0.1, x + 1.94, 1.45, 8.6); for (let k = 1; k < 6; k++) g.box(0.07, 0.85, 0.07, x + k * 0.65, 0.6, 8.6); } }
    for (let i = 0; i < 7; i++) { const x = -11.4 + i * 3.8; if (i === 3) { g.colour(0xff6a42).box(1.9, 2.7, 0.2, x, 0.5, 4.05); g.fx(1).colour(0x88aab0).box(0.6, 0.9, 0.24, x - 0.42, 1.8, 4.05).box(0.6, 0.9, 0.24, x + 0.42, 1.8, 4.05).fx(0); } else { g.colour(0x2f7d7a).box(1.9, 1.9, 0.14, x, 1.25, 4.02); g.fx(1).colour(0x7d9ca4).box(1.6, 1.6, 0.18, x, 1.4, 4.03).fx(0).colour(0xfffdf4).box(0.09, 1.6, 0.22, x, 1.4, 4.03).box(1.6, 0.09, 0.22, x, 2.15, 4.03); } }
    for (const x of [-9, -5, 5.2, 9.4]) { g.colour(0xe7d3a8).box(1.1, 0.12, 1, x, 0.85, 6.6).colour(0xff6a42).push(x, 1, 6.2, -0.3).box(1.1, 1.2, 0.1).pop(); g.colour(0xc99d64).cyl(0.4, 0.7, x + 1.4, 0.6, 6.6, 8); }
    g.colour(0xfff9ec).box(5.4, 11, 5.4, -9.5, 0.4, -1); g.colour(0x2f7d7a).box(6.6, 0.3, 6.6, -9.5, 11.4, -1); g.fx(1).colour(0x86a8b2).box(5, 2.2, 5, -9.5, 11.7, -1).fx(0); g.colour(0xfffdf4); for (const a of [-1, 1]) for (const b of [-1, 1]) g.box(0.25, 2.3, 0.25, -9.5 + a * 2.5, 11.7, -1 + b * 2.5); g.colour(0xff6a42).hip(5.4, 2.4, 5.4, -9.5, 14, -1, 0.8, 0.02);
    g.fx(1).colour(0x7d9ca4); for (const h of [4.6, 7.9]) g.box(1.4, 1.7, 5.5, -9.5, h, -1).box(5.5, 1.7, 1.4, -9.5, h, -1); g.fx(0);
    g.fx(4).colour(0xd98a4b).cyl(0.05, 1.2, -9.5, 16.3, -1, 5).sphere(0.55, -9.5, 17.9, -1, 10, 7, 1, 0.8, 1).bar([-9.05, 17.8, -1], [-8.4, 18.3, -1], 0.09, 5).torus(0.4, 0.05, -9.5, 18.3, -1, 10, 5, Math.PI).fx(0);
    g.pop(); S.box(hx, hz, 14.5, 7.5, y - 1, y + 5.6, -ry); { const a = [-9.5, -1], cs = Math.cos(ry), sn = Math.sin(ry); S.box(hx + a[0] * cs + a[1] * sn, hz - a[0] * sn + a[1] * cs, 2.9, 2.9, y, y + 14, -ry); }
    // Two hangars with open mouths.
    [[-62, 30, 0x3f8f8a], [-62, -28, 0xe88a3c]].forEach(([u, v, col], k) => {
      const [x, z] = at(u, v); g.push(x, y, z, 0, ry, 0); const f = (a) => [Math.cos(a) * 12, Math.sin(a) * 8.5 + 0.6];
      g.colour(col).sheet((s, t) => { const [a, b] = f(s * Math.PI); return [a, b, (t - 0.5) * 24]; }, 18, 6, { two: true, thick: 0.25, shade: (s, t) => (Math.floor(t * 6) % 2 ? 1 : 0.93) }); g.colour(0xfff6e4); for (let i = 0; i < 18; i++) { const a = f((i / 18) * Math.PI), b = f(((i + 1) / 18) * Math.PI); g.quad([a[0], a[1], 12.1], [a[0] * 0.92, a[1] * 0.92, 12.1], [b[0] * 0.92, b[1] * 0.92, 12.1], [b[0], b[1], 12.1]); g.tri([0, 0, -11.9], [b[0], b[1], -11.9], [a[0], a[1], -11.9]).tri([0, 0, -11.9], [a[0], a[1], -11.9], [b[0], b[1], -11.9]); }
      g.colour(0x8b8a85).box(24, 0.15, 26, 0, -0.05, 0); g.fx(2).colour(0xffe0a0); for (const q of [-5, 5]) g.sphere(0.35, q, 7, 0, 7, 5); g.fx(0); for (let i = 0; i < 5; i++) crate(g, -9 + r() * 3, 0.1, -9 + i * 2.2, 0.8 + r() * 0.5, r()); for (let i = 0; i < 4; i++) barrel(g, 9 - r(), 0.1, -9 + i * 1.1); g.pop();
      for (const s of [-1, 1]) { const w = at(u, v + s * 11.6); S.box(w[0], w[1], 12, 0.6, y, y + 5, rot); } { const w = at(u, v); S.box(w[0], w[1], 12, 9, y + 7, y + 9.1, rot); }
    });
    // Control tower.
    const [tx, tz] = at(-58, -78); g.colour(0xfff6e4).cyl(2.6, 14, tx, y, tz, 12, 2); g.colour(0xff6a42).cyl(2.75, 1.2, tx, y + 4, tz, 12, 2.65).cyl(2.4, 1.2, tx, y + 9, tz, 12, 2.3); g.colour(0x55616a).cyl(3.6, 0.5, tx, y + 14, tz, 12); g.fx(1).colour(0x7fa3ad).cyl(3, 2.6, tx, y + 14.5, tz, 12, 3.5).fx(0); g.colour(0x2f7d7a).cyl(4, 0.4, tx, y + 17.1, tz, 12).cone(3.9, 1.6, tx, y + 17.5, tz, 12); g.fx(2).colour(0xff5a44).sphere(0.3, tx, y + 20.2, tz, 6, 4).fx(0).colour(0x444).cyl(0.06, 1.2, tx, y + 19, tz, 5); S.cyl(tx, tz, 3.4, y, y + 19);
    // Fence, picnic lawn, lamps.
    for (let k = 0; k < 9; k++) { const p = at(-40, 150 - k * 34); lampPost(g, p[0], y, p[1]); }
    { const a = at(-46, 92), b = at(-46, 62); fence(g, a, b, y); } for (const [u, v] of [[-44, 126], [-40, 134], [-49, 138]]) { const [x, z] = at(u, v); g.colour(0xb98a55).box(2.4, 0.12, 1.1, x, y + 0.8, z).box(2.4, 0.1, 0.4, x, y + 0.45, z + 1).box(2.4, 0.1, 0.4, x, y + 0.45, z - 1).box(0.2, 0.8, 1.6, x - 0.8, y, z).box(0.2, 0.8, 1.6, x + 0.8, y, z); g.colour(0xfff6e4).cyl(0.05, 2.7, x, y, z, 5); for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU, b = ((i + 1) / 8) * TAU; g.colour(i % 2 ? 0xfff6e4 : 0xff6a42).tri([x, y + 3.1, z], [x + Math.sin(a) * 1.7, y + 2.4, z + Math.cos(a) * 1.7], [x + Math.sin(b) * 1.7, y + 2.4, z + Math.cos(b) * 1.7]); } }
    this.put(g, { range: 3600 });
  }

  pellin() {
    const S = this.solids, r = Rng(404), bay = [860, 1660]; let g = new Geo(), n = 0;
    for (const [R, step] of [[352, 0.034], [384, 0.034], [418, 0.036], [456, 0.038], [498, 0.044], [545, 0.055]]) for (let a = 2.62; a < 4.5; a += step * (0.9 + r() * 0.4)) {
      const x = bay[0] + Math.cos(a) * R + r.range(-3, 3), z = bay[1] + Math.sin(a) * R + r.range(-3, 3), y = this.y(x, z);
      if (y < 2.4 || y > 60 || this.t.slope(x, z) > 0.42 || S.blocked(x, z, 8) || (R > 450 && r() < 0.35)) continue; let near = false; for (const q of ROADS) for (const p of smoothPath(q.pts, 12)) if (Math.hypot(p[0] - x, p[1] - z) < 8.5) near = true; if (near) continue;
      const face = Math.atan2(bay[0] - x, bay[1] - z) + r.range(-0.12, 0.12), w = r.range(6.4, 9), d = r.range(5.6, 7), fl = R < 400 ? r.int(2, 3) : r.int(1, 2);
      g.push(x, y, z, 0, face, 0); const H = house(g, r, { w, d, floors: fl }); g.pop(); S.box(x, z, w / 2, d / 2, y - 1, y + H - 1, -face); n++;
      if (r() < 0.3) { const lx = x + Math.sin(face) * 7, lz = z + Math.cos(face) * 7; lampPost(g, lx, this.y(lx, lz), lz, 3); }
      if (g.tris > 9000) { this.put(g, { range: 3800 }); g = new Geo(); }
    }
    this.put(g, { range: 3800 }); this.houses = n;
    // Clock tower on the square.
    g = new Geo(); { const x = 470, z = 1425, y = this.y(x, z); g.colour(0xd8cbb2).cyl(15, 0.6, x, y - 0.4, z, 20); g.colour(0xfff3dc).box(5.4, 17, 5.4, x, y, z); g.colour(0xc9603f).box(6.2, 0.5, 6.2, x, y + 17, z).hip(5.2, 6.5, 5.2, x, y + 17.5, z, 0.5, 0.01); for (let k = 0; k < 4; k++) { const a = (k * Math.PI) / 2; g.push(x, y + 13.6, z, 0, a, 0); g.colour(0x2f5560).cyl(0.01, 0.01, 0, 0, 0, 3); g.push(0, 0, 2.75, Math.PI / 2).fx(2).colour(0xfff8e0).cyl(1.75, 0.12, 0, 0, 0, 20).fx(0).colour(0x2f5560).box(0.16, 0.18, 1.3, 0, 0, -0.55).box(0.9, 0.18, 0.16, 0.38, 0, 0).pop(); g.fx(1).colour(0x7d9ca4).box(1.1, 2, 0.1, 0, -6, 2.72).fx(0); g.pop(); } S.box(x, z, 2.8, 2.8, y, y + 22);
      for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU, sx = x + Math.sin(a) * 11, sz = z + Math.cos(a) * 11, c = r.pick([0xff6a42, 0x2f7d7a, 0xf2b63c, 0x6d8fc4]); if (i === 2) continue; g.push(sx, y + 0.2, sz, 0, a, 0); g.colour(0xb98a55).box(2.6, 0.9, 1.2); for (let k = 0; k < 4; k++) g.colour(k % 2 ? 0xfffaf0 : c).quad([-1.5 + k * 0.75, 2.2, 1], [-0.75 + k * 0.75, 2.2, 1], [-0.75 + k * 0.75, 2.8, -0.8], [-1.5 + k * 0.75, 2.8, -0.8]).quad([-0.75 + k * 0.75, 2.18, 1], [-1.5 + k * 0.75, 2.18, 1], [-1.5 + k * 0.75, 2.78, -0.8], [-0.75 + k * 0.75, 2.78, -0.8]); g.colour(0xe8dcc4); for (const q of [-1.4, 1.4]) g.box(0.09, 2.3, 0.09, q, 0, 0.9).box(0.09, 2.8, 0.09, q, 0, -0.7); for (let k = 0; k < 9; k++) g.colour(r.pick([0xe2572f, 0xf2b63c, 0x7fae3f, 0xc43b52])).sphere(0.16, -1 + (k % 5) * 0.5, 1, -0.2 + Math.floor(k / 5) * 0.45, 6, 4); g.pop(); } }
    // Piers reach into the bay, with boats alongside.
    this.moor = []; for (const a of [2.85, 3.12, 3.4, 3.7]) {
      let R0 = 350; while (R0 > 250 && this.y(bay[0] + Math.cos(a) * R0, bay[1] + Math.sin(a) * R0) > 1.6) R0 -= 4; const R1 = R0 - 86, c = Math.cos(a), s = Math.sin(a), ry = Math.atan2(-c, -s), mx = bay[0] + c * (R0 + R1) / 2, mz = bay[1] + s * (R0 + R1) / 2, L = R0 - R1 + 12;
      g.push(mx, 0, mz, 0, ry, 0); for (let z = -L / 2; z < L / 2; z += 1.1) g.colour(0xb08b5e, 0.85 + r() * 0.3).box(4, 0.16, 1, 0, 1.9, z); g.colour(0x6d5136); for (let z = -L / 2 + 2; z <= L / 2; z += 8) for (const q of [-1.9, 1.9]) g.cyl(0.2, 7, q, -4.6, z, 6); for (let k = 0; k < 3; k++) lampPost(g, 1.6, 2, -L / 2 + 14 + k * 28, 2.6); barrel(g, -1.3, 2, 20); crate(g, -1.2, 2, 12, 0.9, 0.4); crate(g, -1.1, 2, 10.6, 0.7, 0.1); g.pop(); S.box(mx, mz, 2, L / 2, 1, 2.1, -ry, 'pier');
      for (const q of [-1, 1]) for (let k = 0; k < 4; k++) this.moor.push([mx + Math.cos(ry) * q * 5 + Math.sin(ry) * (-L / 2 + 34 + k * 17), mz - Math.sin(ry) * q * 5 + Math.cos(ry) * (-L / 2 + 34 + k * 17), ry + (q > 0 ? 0 : Math.PI)]);
    }
    this.put(g, { range: 3000 });
  }

  farms() {
    const g = new Geo(), r = Rng(31), S = this.solids;
    for (const [x, z, a] of [[-210, 900, 0.4], [150, 1080, 2.2], [250, 800, -0.6], [-20, 1010, 1.3], [-330, 1230, 3], [400, 620, 1.9], [560, 470, 0.3]]) {
      const y = this.y(x, z); if (this.t.slope(x, z) > 0.3) continue; g.push(x, y, z, 0, a, 0); house(g, r, { w: 9, d: 6.5, floors: 2, wall: 0xfff4de });
      g.push(17, 0, -4, 0, 0.3, 0); g.colour(0xb6452f).box(10, 5, 14, 0, -1, 0, 1, 'tu'); g.push(0, 0, 0, 0, Math.PI / 2).gableWall(14, 4.4, 10, 0, 4, 0).colour(0x5a6470).gable(14, 4.4, 10, 0, 4, 0, 0.6).pop(); g.colour(0xfff8ea).box(3.6, 3.6, 0.2, 0, 0, 7).colour(0x9c3524).box(3.1, 3.2, 0.26, 0, 0.1, 7); g.colour(0xfff8ea).bar([-1.5, 0.2, 7.18], [1.5, 3.2, 7.18], 0.09, 4).bar([1.5, 0.2, 7.18], [-1.5, 3.2, 7.18], 0.09, 4); g.pop();
      g.colour(0xc9ced2).cyl(2.1, 9, 26, -1, 5, 12).sphere(2.1, 26, 8, 5, 12, 6, 1, 0.7, 1); g.colour(0xe2c15f); for (let i = 0; i < 7; i++) { const u = -14 + (i % 4) * 3, v = 12 + Math.floor(i / 4) * 3; g.push(u, 0.75, v, 0, i, Math.PI / 2).cyl(0.8, 1.3, 0, -0.65, 0, 10).pop(); } g.pop();
      const w = (u, v) => [x + Math.cos(a) * u + Math.sin(a) * v, z - Math.sin(a) * u + Math.cos(a) * v]; S.box(x, z, 4.6, 3.4, y, y + 8, -a); { const p = w(17, -4); S.box(p[0], p[1], 5.2, 7.2, y, y + 8, -a - 0.3); } { const p = w(26, 5); S.cyl(p[0], p[1], 2.2, y, y + 9); }
      { const p = w(-16, -10), q = w(9, -14), o = w(-18, 9); fence(g, p, q, this.y(...p) - 0.2); fence(g, p, o, this.y(...p) - 0.2); }
    }
    this.put(g, { range: 2800 });
  }

  mills() {
    this.millAt = [[-220, 378], [-165, 322], [-100, 280]];
    const g = new Geo(); this.millAt.forEach(([x, z], k) => {
      const y = this.y(x, z) - 0.6; g.colour(0xfff8ea).cyl(5.2, 17, x, y, z, 14, 3.4); g.colour(0x9c8d78).cyl(5.6, 1.6, x, y, z, 14, 5.2); g.colour([0xc9603f, 0x2f7d7a, 0xd9a032][k]).lathe([[3.9, 0], [3.7, 1.2], [2.4, 3.1], [0, 3.9]], 14, x, y + 17, z); g.colour(0x7a5a3c).cyl(6.6, 0.35, x, y + 6.4, z, 14); for (let i = 0; i < 14; i++) { const a = (i / 14) * TAU; g.box(0.12, 1.1, 0.12, x + Math.sin(a) * 6.4, y + 6.7, z + Math.cos(a) * 6.4).bar([x + Math.sin(a) * 6.4, y + 6.2, z + Math.cos(a) * 6.4], [x + Math.sin(a) * 4.6, y + 4, z + Math.cos(a) * 4.6], 0.1, 4); } g.colour(0x7a5a3c).torus(6.4, 0.07, x, y + 7.8, z, 24, 4, TAU, Math.PI / 2);
      g.push(x, y, z, 0, 0.7, 0); g.colour(0x2f6f73).box(1.6, 2.6, 0.5, 0, 1.4, 5); g.fx(1).colour(0x7d9ca4); for (const h of [8, 12]) g.box(1.1, 1.5, 0.4, 0, h, 4.35 - (h - 8) * 0.11); g.fx(0).pop(); this.solids.cyl(x, z, 4.6, y, y + 20.6);
      const s = new Geo(); s.colour(0x6b4b33).cyl(0.35, 3.6, 0, -1.8, 0, 8); s.push(0, 1.7, 0); for (let b = 0; b < 4; b++) { s.push(0, 0, 0, 0, (b * Math.PI) / 2, 0); s.colour(0x6b4b33).box(0.3, 0.25, 11, 0, 0, 5.6); s.colour(0xfff3d8).quad([0.2, 0.18, 1.8], [0.2, 0.18, 11], [2.3, 0.45, 11], [2.3, 0.45, 1.8]).quad([2.3, 0.43, 1.8], [2.3, 0.43, 11], [0.2, 0.16, 11], [0.2, 0.16, 1.8]); s.colour(0x8a6a48); for (let i = 0; i < 7; i++) s.box(2.1, 0.08, 0.12, 1.2, 0.32, 2 + i * 1.5); s.pop(); } s.pop();
      const o = this.part(s, x + Math.sin(0.7) * 4.6, y + 17.6, z + Math.cos(0.7) * 4.6, (t) => { o.children[0].rotation.y = t * (0.32 + U.uWind.value.length() * 0.045) + k; }, 4000); o.rotation.set(Math.PI / 2, 0, -0.7, 'YXZ'); o.rotation.y = 0.7; o.rotation.z = 0;
    });
    this.put(g, { range: 5200 });
  }

  lighthouse() {
    const x = 1255, z = 850, y = this.y(x, z), g = new Geo(), r = Rng(9); g.colour(0xb9ae9c).cyl(8, 1.6, x, y - 1, z, 18, 7.4); for (let i = 0; i < 6; i++) g.colour(i % 2 ? 0xff6a42 : 0xfffaf0).cyl(4.2 - i * 0.28, 4.8, x, y + 0.6 + i * 4.8, z, 18, 4.2 - (i + 1) * 0.28, false);
    g.colour(0x37454c).cyl(3.7, 0.5, x, y + 29.4, z, 18); for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU; g.box(0.08, 1.1, 0.08, x + Math.sin(a) * 3.5, y + 29.9, z + Math.cos(a) * 3.5); } g.torus(3.5, 0.06, x, y + 31, z, 20, 4, TAU, Math.PI / 2); g.fx(2).colour(0xffefb8).cyl(1.8, 3, x, y + 29.9, z, 12).fx(0).colour(0x37454c).lathe([[2.4, 0], [2.2, 0.5], [0.5, 2], [0.2, 2.8], [0, 3]], 14, x, y + 32.9, z);
    g.push(x - 13, y, z + 3, 0, -0.4, 0); house(g, r, { w: 8, d: 6, floors: 1, wall: 0xfffaf0, roof: 0xc9603f }); g.pop(); this.solids.cyl(x, z, 4.2, y, y + 35); this.solids.box(x - 13, z + 3, 4, 3, y, y + 5, 0.4); this.put(g, { range: 6000 });
    const bm = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: pickU('uNight'), vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: 'varying vec2 vU; uniform float uNight; void main(){ float e = sin(vU.x * 3.14159); gl_FragColor = vec4(vec3(1.0, 0.92, 0.7) * uNight * 0.5 * pow(1.0 - vU.y, 1.6) * e, 1.0); }' });
    const o = new THREE.Group(); o.position.set(x, y + 31.4, z); for (const s of [0, Math.PI]) for (const tilt of [0, Math.PI / 2]) { const w = new THREE.PlaneGeometry(1, 1, 1, 1), p = w.attributes.position; for (let i = 0; i < 4; i++) { const far = p.getY(i) > 0; p.setXYZ(i, p.getX(i) * (far ? 90 : 2), 0, far ? 900 : 0); w.attributes.uv.setY(i, far ? 1 : 0); } const m = new THREE.Mesh(w, bm); m.rotation.set(0, s, tilt, 'YXZ'); m.frustumCulled = false; o.add(m); }
    this.root.add(o); this.anim.push({ o, range: 1e9, fn: (t) => { o.rotation.y = t * 0.55; o.visible = U.uNight.value > 0.02; } });
  }

  ember() {
    const S = this.solids, g = new Geo(), r = Rng(66), pad = PAD.emberpad;
    this.helipad(g, pad.x, pad.h, pad.z, 15); for (let i = 0; i < 7; i++) { const a = 0.5 + i * 0.75, x = pad.x + Math.cos(a) * (26 + (i % 2) * 10), z = pad.z + Math.sin(a) * (26 + (i % 2) * 10), y = this.y(x, z); if (y < 2.5) continue; this.hut(g, x, y, z, a + 2, r); }
    // Soaker Terraces: stacked travertine pools.
    const c = PAD.springs; this.pools = []; for (let i = 0; i < 13; i++) { const a = i * 2.4, R = 8 + Math.sqrt(i) * 14, x = c.x + Math.cos(a) * R, z = c.z + Math.sin(a) * R * 0.8, y = this.y(x, z) + 0.4 + (13 - i) * 0.35, q = r.range(5, 9); g.colour(0xf0dfbf).lathe([[q + 2.2, -4], [q + 1.4, -1], [q + 0.9, 0.35], [q + 0.3, 0.5], [q, 0.1]], 18, x, y, z); g.colour(0xd9a06a).torus(q + 1.2, 0.35, x, y - 0.5, z, 18, 5, TAU, Math.PI / 2); g.fx(0).colour(0x58d0c8).cyl(q + 0.1, 0.1, x, y + 0.1, z, 18); this.pools.push([x, y, z, q]); S.cyl(x, z, q + 1.6, y - 4, y + 0.3, 'pool'); }
    this.put(g, { range: 3000 });
    // The lava lake.
    this.lava = new THREE.ShaderMaterial({ uniforms: pickU('uTime', 'uDetail'), vertexShader: 'varying vec2 vP; void main(){ vP = position.xz; vec3 p = position; p.y += sin(position.x * 0.08) * 0.5; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }', fragmentShader: `varying vec2 vP; uniform float uTime; uniform sampler2D uDetail;
void main(){ vec2 p = vP / 90.0; vec2 w = vec2(texture2D(uDetail, p * 0.7 + uTime * 0.004).r, texture2D(uDetail, p * 0.7 - uTime * 0.003 + 0.4).r); float c = texture2D(uDetail, p + w * 0.22 + uTime * 0.0035).g, d = texture2D(uDetail, p * 2.3 - w * 0.3).g; float hot = smoothstep(0.55, 0.95, c * 0.75 + d * 0.35 + 0.08 * sin(uTime * 0.7 + p.x * 3.0));
  gl_FragColor = vec4(mix(vec3(0.03, 0.012, 0.01), mix(vec3(1.6, 0.16, 0.02), vec3(7.0, 2.6, 0.45), hot), smoothstep(0.02, 0.4, hot)), 1.0); }` });
    const disc = new THREE.CircleGeometry(CRATER.lavaR + 34, 48).rotateX(-Math.PI / 2), m = new THREE.Mesh(disc, this.lava); m.position.set(CRATER.x, CRATER.lava, CRATER.z); this.root.add(m); S.cyl(CRATER.x, CRATER.z, CRATER.lavaR + 30, 400, CRATER.lava, 'lava');
  }
  hut(g, x, y, z, ry, r, stilts = 0) {
    g.push(x, y, z, 0, ry, 0); g.fx(0).colour(0x8a6a46); if (stilts) for (const a of [-2.2, 2.2]) for (const b of [-2.2, 2.6]) g.cyl(0.16, stilts + 1, a, -stilts, b, 6); g.colour(0xc49a64).box(6, 0.3, 7, 0, 0.8, 0.4); g.colour(0xe6cf9c).box(4.6, 2.5, 4.4, 0, 1.1, -0.6); g.colour(0x8a6a46); for (const a of [-2.7, 2.7]) g.cyl(0.1, 2.6, a, 1, 3.6, 5); g.colour(0xd2b170).lathe([[4.7, 0], [4.4, 0.15], [2.4, 1.9], [0.6, 3.4], [0, 3.6]], 12, 0, 3.4, 0.2); g.colour(0xb8945a).lathe([[4.75, -0.2], [4.7, 0]], 12, 0, 3.4, 0.2);
    g.colour(r.pick([0x2f7d7a, 0xff6a42, 0xf2b63c])).box(1.1, 2, 0.1, 0, 1.1, 1.64); g.fx(1).colour(0x8fb0b0).box(0.9, 0.8, 0.12, -1.5, 1.9, 1.62).box(0.9, 0.8, 0.12, 1.5, 1.9, 1.62); g.fx(2).colour(0xffd28a).sphere(0.18, 2.6, 3.1, 3.6, 6, 4).fx(0); g.pop(); this.solids.box(x, z, 3, 3.4, y - 1, y + 5, -ry);
  }
  helipad(g, x, y, z, R, col = 0x6d7378) { g.fx(0).colour(col).cyl(R, 0.5, x, y - 0.25, z, 28); for (const [a, b, c] of [[R - 0.7, 0.35, 0xfff8ea], [R * 0.6, 0.45, 0xff6a42], [R * 0.24, 0.5, 0xfff8ea]]) g.colour(c).torus(a, b * 0.6, x, y + 0.06, z, 32, 4, TAU, Math.PI / 2); for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; g.fx(2).colour(0xffe9b0).sphere(0.2, x + Math.sin(a) * (R - 0.1), y + 0.35, z + Math.cos(a) * (R - 0.1), 6, 4); } g.fx(0); this.solids.cyl(x, z, R, y - 1, y + 0.25, 'pad'); }

  frost() {
    const S = this.solids, r = Rng(81), c = PAD.frostvillage; let g = new Geo();
    for (let i = 0; i < 34; i++) { const a = i * 2.4, R = 16 + Math.sqrt(i) * 17, x = c.x + Math.cos(a) * R * 1.15, z = c.z + Math.sin(a) * R * 0.75, y = this.y(x, z); if (S.blocked(x, z, 7) || this.t.slope(x, z) > 0.35 || y < 3) continue; const ry = a + 1.6, w = r.range(7, 9.5), d = r.range(6.5, 8); g.push(x, y, z, 0, ry, 0); const H = house(g, r, { w, d, floors: r.int(1, 2), wall: r.pick([0xb98256, 0xa6714a, 0xc99a6a, 0xe8dcc6]), roof: 0x6a4a3a, snow: true, wood: true }); g.pop(); S.box(x, z, w / 2, d / 2, y, y + H - 1, -ry); lampPost(g, x + Math.sin(ry) * 7, this.y(x + Math.sin(ry) * 7, z + Math.cos(ry) * 7), z + Math.cos(ry) * 7, 3); }
    // A very tall mitten on a pole, for which the village is named.
    { const y = this.y(c.x, c.z); g.colour(0x6b4b33).cyl(0.25, 9, c.x, y, c.z, 7); g.colour(0xe0463c).sphere(1.7, c.x, y + 10.6, c.z, 12, 8, 0.85, 1.25, 0.5).sphere(0.75, c.x + 1.5, y + 10.1, c.z, 9, 6, 1, 0.75, 0.6); g.colour(0xfffaf0).cyl(1.35, 0.9, c.x, y + 8.4, c.z, 12); S.cyl(c.x, c.z, 1.4, y, y + 12); }
    this.put(g, { range: 3400 }); g = new Geo();
    // The Star Kennel.
    const o = PAD.observatory, y = o.h; g.colour(0x7d828a).cyl(24, 6, o.x, y - 5.6, o.z, 26, 22); g.colour(0xf2ede2).cyl(9, 7.5, o.x, y + 0.4, o.z, 24); g.colour(0x2f6f73).cyl(9.4, 0.7, o.x, y + 7.8, o.z, 24); g.fx(1).colour(0x7d9ca4); for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; g.push(o.x, y, o.z, 0, a, 0).box(1.6, 2.4, 0.3, 0, 2.6, 8.95).pop(); } g.fx(0); g.colour(0xf2ede2).box(8, 4.4, 12, o.x + 13, y + 0.4, o.z + 1); g.colour(0xf4f8ff).box(8.8, 0.6, 12.8, o.x + 13, y + 4.8, o.z + 1); S.cyl(o.x, o.z, 9.4, y, y + 16); S.cyl(o.x, o.z, 22, y - 6, y + 0.4, 'pad'); S.box(o.x + 13, o.z + 1, 4, 6, y, y + 5.4); this.put(g, { range: 6000 });
    const dm = new Geo(); dm.colour(0xe9edf2).lathe([[9, 0], [8.8, 2], [7.4, 5.2], [4.4, 7.9], [0, 9]], 26, 0, 0, 0, { arc: TAU * 0.9, start: TAU * 0.05 }); dm.colour(0x30353c).lathe([[8.6, 0], [8.4, 2], [7, 5], [4, 7.5], [0, 8.6]], 8, 0, 0, 0, { arc: TAU * 0.12, start: -TAU * 0.06 }); dm.fx(4).colour(0xd98a4b).bar([0, 2, 0], [0, 7.4, 8.6], 1.05, 14, 1.25).fx(0).colour(0x37454c).bar([0, 7.2, 8.4], [0, 7.6, 8.9], 1.35, 14); const D = this.part(dm, o.x, y + 8.5, o.z, (t) => { D.rotation.y = t * 0.02; }, 6000);
    // Cable cars from village to observatory.
    g = new Geo(); const A = [c.x - 60, this.y(c.x - 60, c.z - 50) + 9, c.z - 50], B = [o.x + 8, y + 10, o.z + 16], P = [A]; for (let i = 1; i < 6; i++) { const t = i / 6, x = lerp(A[0], B[0], t), z = lerp(A[2], B[2], t), gy = this.y(x, z), h = Math.max(lerp(A[1], B[1], t), gy + 24); P.push([x, h, z]); g.colour(0x5d6870); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) g.bar([x + a * 2.4, gy - 2, z + b * 2.4], [x + a * 0.5, h, z + b * 0.5], 0.16, 4); for (let q = gy + 5; q < h - 2; q += 7) { const k = lerp(2.4, 0.5, (q - gy) / (h - gy)); g.box(k * 2, 0.16, k * 2, x, q, z); } g.colour(0xff6a42).box(6.4, 0.5, 0.8, x, h, z); S.cyl(x, z, 1.6, gy, h); }
    P.push(B); const cable = (off) => { const pts = []; for (let i = 0; i < P.length - 1; i++) for (let k = 0; k < 8; k++) { const t = k / 8, a = P[i], b = P[i + 1]; pts.push([lerp(a[0], b[0], t) + off, lerp(a[1], b[1], t) - Math.sin(t * Math.PI) * 5, lerp(a[2], b[2], t)]); } pts.push([B[0] + off, B[1], B[2]]); return pts; };
    const cabs = [cable(-2.6), cable(2.6)]; g.colour(0x2c3338); for (const q of cabs) g.tube(q, 0.07, 3); g.colour(0xb98256).box(12, 9, 9, A[0], A[1] - 9, A[2] + 6).colour(0xf4f8ff).box(13, 0.7, 10, A[0], A[1], A[2] + 6); S.box(A[0], A[2] + 6, 6, 4.5, A[1] - 9, A[1] + 0.7); this.put(g, { range: 3600 });
    for (let k = 0; k < 6; k++) { const e = new Geo(); e.colour(k % 2 ? 0xff6a42 : 0xf2b63c).box(2.6, 1.3, 3.4, 0, -4.4, 0).box(2.6, 0.4, 3.4, 0, -1.7, 0); e.fx(1).colour(0x8fb4bf).box(2.4, 1.5, 3.2, 0, -3.2, 0).fx(0).colour(0x37454c).bar([0, -1.4, 0], [0, 0.1, 0], 0.08, 5).box(0.3, 0.3, 1.2, 0, 0, 0); const line = cabs[k % 2], cab = this.part(e, 0, 0, 0, (t) => { let u = (t * 0.0075 + k / 6) % 1; if (k % 2) u = 1 - u; const f = u * (line.length - 1), i = Math.min(line.length - 2, Math.floor(f)), a = line[i], b = line[i + 1], q = f - i; cab.position.set(lerp(a[0], b[0], q), lerp(a[1], b[1], q), lerp(a[2], b[2], q)); cab.rotation.set(0, Math.atan2(B[0] - A[0], B[2] - A[2]), 0); }, 2600); }
  }

  rusk() {
    const S = this.solids, r = Rng(17); let g = new Geo(); const strata = [0xa5492c, 0xc96a3b, 0xe09a62, 0xb7552f, 0xd98149, 0xefc08c, 0xa84e33].map((h) => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; });
    const rocky = (from) => { roughen(g, from, (x, y, z) => { const n = noise(x / 9 + y / 14, z / 9) * 2.6 + noise(x / 3.5, z / 3.5 + y / 3) * 0.8; return [n * 0.8, n * 0.3, n * 0.8]; }); g.tint((x, y, z) => { const k = (y + 6 * noise(x / 60, z / 60)) / 9, i = Math.floor(k), a = strata[((i % 7) + 7) % 7]; return a.map((v) => v * (0.85 + 0.3 * (k - i))); }, from); };
    // Needle's Eye, spanning the canyon.
    const ax = -3820, az = 424, ry = Math.atan2(-0.85, 0.53) , m0 = g.mark; g.colour(0xffffff); g.push(ax, 44, az, 0, 0, 0); const dir = [0.53, 0.85]; const arc = []; for (let i = 0; i <= 22; i++) { const a = (i / 22) * Math.PI; arc.push([Math.cos(a) * 84 * dir[0], Math.sin(a) * 58, Math.cos(a) * 84 * dir[1]]); } for (let i = 0; i < 22; i++) { const t = Math.abs(i - 10.5) / 11, q = lerp(9.5, 21, t * t); g.bar(arc[i], arc[i + 1], q, 11, lerp(9.5, 21, (Math.abs(i - 9.5) / 11) ** 2)); g.sphere(q * 1.02, ...arc[i], 9, 6); } g.pop(); rocky(m0); for (let i = 0; i <= 22; i++) { const t = Math.abs(i - 11) / 11; S.ball(ax + arc[i][0], 44 + arc[i][1], az + arc[i][2], lerp(9.5, 21, t * t) * 1.05); } this.archAxis = ry;
    // Hoodoos: capped stone chimneys on the flats.
    for (let i = 0; i < 26; i++) { const a = r() * TAU, R = Math.sqrt(r()) * 230, x = -3000 + Math.cos(a) * R, z = 540 + Math.sin(a) * R, y = this.y(x, z), h = r.range(14, 46); if (y < 4 || S.blocked(x, z, 9)) continue; const m = g.mark, w = h * 0.11 + 1.4; g.colour(0xffffff).lathe([[w * 1.9, -5], [w * 1.3, h * 0.12], [w * 0.8, h * 0.45], [w * 0.95, h * 0.6], [w * 0.62, h * 0.85], [w * 1.25, h * 0.9], [w * 1.3, h * 0.97], [w * 0.7, h * 1.04], [0, h * 1.05]], 10, x, y, z); rocky(m); S.cyl(x, z, w * 1.35, y - 3, y + h); }
    this.put(g, { range: 6000 }); g = new Geo();
    // Dustbowl: adobe blocks and a water tower.
    for (let i = 0; i < 16; i++) { const a = i * 2.4, R = 12 + Math.sqrt(i) * 15, x = -3160 + Math.cos(a) * R, z = 830 + Math.sin(a) * R, y = this.y(x, z); if (this.t.slope(x, z) > 0.35 || S.blocked(x, z, 5) || y < 5) continue; const w = r.range(6, 10), d = r.range(6, 9), h = r.range(3.4, 5), q = r.int(0, 5) * 0.26; g.push(x, y, z, 0, q, 0); const col = r.pick([0xe0a877, 0xd99a68, 0xecc094]); g.colour(col).box(w, h + 1, d, 0, -1, 0, 0.94).box(w * 0.96, 0.5, d * 0.96, 0, h, 0, 1.02); if (r() < 0.55) g.colour(col, 1.06).box(w * 0.55, 3, d * 0.6, -w * 0.15, h + 0.3, 0, 0.94); g.colour(0x6b4b33); for (let k = -2; k <= 2; k++) g.push(k * w * 0.18, h - 0.4, d / 2, Math.PI / 2).cyl(0.12, 0.7, 0, 0, 0, 5).pop(); g.colour(0x3a8a86).box(1.1, 2.1, 0.2, w * 0.15, 0, d / 2 - 0.02); g.fx(1).colour(0x8fa8a4).box(0.9, 0.9, 0.2, -w * 0.22, 1.3, d / 2 - 0.06).fx(0); g.pop(); S.box(x, z, w / 2, d / 2, y, y + h + 0.5, -q); }
    { const x = -3075, z = 850, y = this.y(x, z); g.colour(0x7a5a3c); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) g.bar([x + a * 3, y - 1, z + b * 3], [x + a * 2, y + 11, z + b * 2], 0.22, 5); g.colour(0xa5744a).cyl(3.6, 5, x, y + 11, z, 14); g.colour(0x5d6870).cone(4, 2.2, x, y + 16, z, 14); S.cyl(x, z, 3.7, y, y + 17); }
    // Tabletop: a checked cloth and a permanent picnic.
    { const p = PAD.ruskmesa, y = p.h + 0.06; this.helipad(g, p.x + 24, p.h + 0.2, p.z + 12, 12, 0xb8714a); for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) g.colour((i + j) % 2 ? 0xfffaf0 : 0xe2523a).quad([p.x - 22 + i * 1.5, y, p.z + j * 1.5 + 1.5], [p.x - 20.5 + i * 1.5, y, p.z + j * 1.5 + 1.5], [p.x - 20.5 + i * 1.5, y, p.z + j * 1.5], [p.x - 22 + i * 1.5, y, p.z + j * 1.5]); g.colour(0xb98a55).box(2.6, 1.6, 1.8, p.x - 18, y, p.z + 4); g.colour(0xf2b63c).sphere(0.9, p.x - 14, y + 0.8, p.z + 7, 10, 7, 1.3, 0.8, 1); g.colour(0x7fae3f).sphere(1.1, p.x - 20, y + 0.9, p.z + 9, 12, 8, 1.4, 1, 1); }
    this.put(g, { range: 3400 });
  }

  city() {
    const S = this.solids, r = Rng(2024), c = PAD.city, y = c.h, B = 76, road = 18; let g = new Geo(); const d = new Geo();
    const flat = (w, l, x, z, col, e) => d.colour(col).quad([x - w / 2, y + e, z + l / 2], [x + w / 2, y + e, z + l / 2], [x + w / 2, y + e, z - l / 2], [x - w / 2, y + e, z - l / 2]);
    flat(784, 860, c.x, c.z - 2, 0x767c80, 0.05); this.tram = [];
    for (let i = 0; i < 10; i++) for (let j = 0; j < 11; j++) { const x = c.x - 380 + i * B + 38, z = c.z - 418 + j * B + 38; if (i < 9 && j < 10) { flat(0.4, B - road - 6, x + B / 2, z, 0xf0e6c4, 0.09); flat(B - road - 6, 0.4, x, z + B / 2, 0xf0e6c4, 0.09); for (let k = 0; k < 6; k++) flat(1.1, 4, x + B / 2 - 6 + k * 2.4, z + B / 2 - road / 2 - 2.5, 0xf0e6c4, 0.09); } }
    const park = (i, j) => i >= 6 && i <= 7 && j >= 5 && j <= 7; const GL = [0x9fb4bb, 0xc9c2b2, 0xd8b99a, 0xb0a79c, 0x8fa0aa, 0xe4ddcd, 0xb98d74, 0x7f9196], TOP = [2760, 2790];
    for (let i = 0; i < 10; i++) for (let j = 0; j < 11; j++) {
      const x = c.x - 380 + i * B + 38, z = c.z - 418 + j * B + 38, w = B - road; if (Math.abs(x - c.x) > 400 || Math.abs(z - c.z) > 440) continue;
      if (park(i, j)) { d.colour(0x86a355).box(w + (i === 6 ? road + 2 : 0), 0.18, w + (j < 7 ? road + 2 : 0), x + (i === 6 ? road / 2 + 1 : 0), y, z + (j < 7 ? road / 2 + 1 : 0)); if (i === 6 && j === 6) { d.fx(0).colour(0xd8cbb2).cyl(17, 0.4, x + 38, y + 0.1, z, 24); d.colour(0x58b8c8).cyl(15.4, 0.1, x + 38, y + 0.46, z, 24); } continue; }
      if (i >= 8 && j >= 8) continue;                       // left open for the fairground
      d.colour(0xb9b4a8).box(w, 0.28, w, x, y, z); const core = Math.exp(-(((x - TOP[0]) / 210) ** 2) - ((z - TOP[1]) / 230) ** 2), near = Math.hypot(x - TOP[0], z - TOP[1]) < 45; if (near) continue;
      const lots = core > 0.45 ? 1 : 2; for (let a = 0; a < lots; a++) for (let b = 0; b < lots; b++) {
        const lw = w / lots - 4, lx = x + (a - (lots - 1) / 2) * (w / lots), lz = z + (b - (lots - 1) / 2) * (w / lots), bw = lw * r.range(0.72, 0.95), bd = lw * r.range(0.72, 0.95), h = (14 + r() * 26 + core * (70 + r() * 110)) * (lots === 1 ? 1 : 0.8), col = r.pick(GL), style = r(); if (r() < 0.05) continue;
        g.fx(3).colour(col); let top = y + h;
        if (style < 0.24 && core > 0.2) { g.cyl(bw * 0.5, h, lx, y, lz, 18); S.cyl(lx, lz, bw * 0.5, y, y + h); g.fx(0).colour(col, 0.7).cyl(bw * 0.53, 1.2, lx, y + h, lz, 18); top += 1.2; }
        else if (style < 0.6 && h > 40) { let q = y, W = bw, D = bd, hh = h * 0.55; for (let k = 0; k < 3; k++) { g.fx(3).colour(col).box(W, hh, D, lx, q, lz); g.fx(0).colour(col, 0.72).box(W + 0.7, 0.8, D + 0.7, lx, q + hh, lz); S.box(lx, lz, W / 2, D / 2, q, q + hh + 0.8); q += hh; W *= 0.74; D *= 0.74; hh *= 0.52; } top = q + 0.8; }
        else { g.box(bw, h, bd, lx, y, lz); S.box(lx, lz, bw / 2, bd / 2, y, y + h + 0.9); g.fx(0).colour(col, 0.7).box(bw + 0.6, 0.9, bd + 0.6, lx, y + h, lz); top += 0.9; }
        g.fx(0).colour(0x8a8f92); for (let k = 0; k < 3; k++) g.box(r.range(1.5, 4), r.range(1, 2.6), r.range(1.5, 4), lx + r.range(-0.22, 0.22) * bw, top, lz + r.range(-0.22, 0.22) * bd); if (r() < 0.3) g.colour(0x6f9a4a).box(bw * 0.4, 0.5, bd * 0.5, lx - bw * 0.12, top, lz + bd * 0.1); if (h > 95) { g.colour(0x5d6870).cyl(0.35, 16, lx, top, lz, 6, 0.1); g.fx(2).colour(0xff4a3a).sphere(0.5, lx, top + 16, lz, 6, 4).fx(0); }
        g.fx(1).colour(0xc8d6d2).box(bw * 0.92, 3.1, bd + 0.24, lx, y + 0.3, lz); if (r() < 0.6) { g.fx(0).colour(r.pick([0xff6a42, 0x2f7d7a, 0xf2b63c, 0xc43b52])).box(bw * 0.8, 0.3, 1.8, lx, y + 3.5, lz + bd / 2 + 0.8); } g.fx(0);
      }
      for (let k = 0; k < 4; k++) lampPost(d, x + (k % 2 ? 1 : -1) * (w / 2 - 1), y + 0.2, z + (k < 2 ? 1 : -1) * (w / 2 - 1), 5); if (g.tris > 11000) { this.put(g, { range: 9000 }); g = new Geo(); }
    }
    // Tallow Tower: a tapering candle with a pad where the flame should be.
    { const [x, z] = TOP; g.fx(3).colour(0xf0e2c4); let q = y, R = 25; for (let k = 0; k < 6; k++) { const h = 40, R2 = R - 2.1; g.fx(3).colour(k % 2 ? 0xf0e2c4 : 0xe6cfa2).cyl(R, h, x, q, z, 20, R2); g.fx(0).colour(0xd98a4b).cyl(R2 + 1.2, 1.3, x, q + h - 0.6, z, 20); S.cyl(x, z, R, q, q + h); q += h; R = R2; } g.fx(0).colour(0xf0e2c4).cyl(R, 4, x, q, z, 20, 17); S.cyl(x, z, 17, q, q + 3.8); this.spireTop = [x, q + 4.2, z]; this.helipad(g, x, q + 4.2, z, 17.5, 0x5b666c); }
    this.put(g, { range: 9000 }); this.put(d, { range: 5200, shadow: false }); g = new Geo();
    // Halfpenny Bridge, out to its little island.
    { const x0 = 2390, x1 = 1660, z = 2660, dy = 30; g.colour(0x8c5b4a); const n = 40; for (let i = 0; i < n; i++) { const a = lerp(x0, x1, i / n), b = lerp(x0, x1, (i + 1) / n), ya = lerp(9, dy, smooth(0, 0.22, i / n) * smooth(1, 0.78, i / n)), yb = lerp(9, dy, smooth(0, 0.22, (i + 1) / n) * smooth(1, 0.78, (i + 1) / n)); g.colour(0x5a5f63).quad([a, ya, z - 6], [b, yb, z - 6], [b, yb, z + 6], [a, ya, z + 6], [0, 1, 0]).quad([a, ya - 1.6, z + 6], [b, yb - 1.6, z + 6], [b, yb - 1.6, z - 6], [a, ya - 1.6, z - 6], [0, -1, 0]); g.colour(0xd9573a).quad([b, yb - 1.6, z + 6], [a, ya - 1.6, z + 6], [a, ya + 1, z + 6], [b, yb + 1, z + 6]).quad([a, ya - 1.6, z - 6], [b, yb - 1.6, z - 6], [b, yb + 1, z - 6], [a, ya + 1, z - 6]); S.box((a + b) / 2, z, Math.abs(b - a) / 2 + 0.2, 6, Math.min(ya, yb) - 1.6, Math.max(ya, yb) + 0.1, 0, 'bridge'); }
      const T = [2205, 1845]; for (const tx of T) for (const s of [-1, 1]) { g.colour(0xd9573a).box(4, 92, 3.4, tx, -12, z + s * 7.6, 0.72); S.box(tx, z + s * 7.6, 2, 1.7, -5, 80); } for (const tx of T) for (const h of [50, 66, 78]) g.colour(0xd9573a).box(3, 2.6, 15, tx, h, z);
      for (const s of [-1, 1]) { const cab = (xa, ya, xb, yb, sag) => { const p = []; for (let i = 0; i <= 18; i++) { const t = i / 18, x = lerp(xa, xb, t), h = lerp(ya, yb, t) - sag * 4 * t * (1 - t); p.push([x, h, z + s * 6.8]); if (i && i < 18 && h > dy + 2) g.colour(0xe8e0d0).bar([x, dy, z + s * 6.4], [x, h, z + s * 6.8], 0.09, 3); } g.colour(0xb5452e).tube(p, 0.42, 6); }; cab(T[0], 79, T[1], 79, 41); cab(T[0], 79, 2380, 14, 10); cab(T[1], 79, 1670, 14, 10); }
      g.colour(0x9b9488).box(44, 22, 34, 1650, -12, z); S.box(1650, z, 22, 17, -5, 10); g.colour(0xfff3dc).box(8, 7, 8, 1640, 10, z - 8); g.colour(0xc9603f).hip(8, 3, 8, 1640, 17, z - 8, 0.8, 0.02); S.box(1640, z - 8, 4, 4, 10, 18); }
    // The Big Yawn.
    const W = [3215, 3230]; g.colour(0xb9b4a8).box(130, 0.3, 130, W[0] - 20, y, W[1] - 10); for (const s of [-1, 1]) for (const k of [-1, 1]) g.colour(0xfffaf0).bar([W[0] + k * 19, y, W[1] + s * 8], [W[0], y + 53, W[1] + s * 3.4], 1.1, 8, 0.8); g.colour(0xff6a42).push(W[0], y + 53, W[1] - 5, Math.PI / 2).cyl(2.2, 10, 0, 0, 0, 14).pop(); S.ball(W[0], y + 53, W[1], 8, 'wheel'); for (let i = 0; i < 9; i++) { const a = i * 0.7, x = W[0] - 58 + (i % 3) * 14, z = W[1] - 52 + Math.floor(i / 3) * 15; g.colour(0xfffaf0).cyl(3.6, 3, x, y, z, 8); for (let k = 0; k < 8; k++) { const p = (k / 8) * TAU, q = ((k + 1) / 8) * TAU; g.colour(k % 2 ? 0xfffaf0 : [0xff6a42, 0x2f7d7a, 0xf2b63c][i % 3]).tri([x, y + 6, z], [x + Math.sin(p) * 4.4, y + 3, z + Math.cos(p) * 4.4], [x + Math.sin(q) * 4.4, y + 3, z + Math.cos(q) * 4.4]); } }
    this.put(g, { range: 7000 }); const w = new Geo(); for (const s of [-2.6, 2.6]) { w.colour(0xfffaf0).torus(46, 0.55, 0, 0, s, 48, 6).torus(30, 0.3, 0, 0, s, 36, 5); for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU; w.bar([0, 0, s], [Math.cos(a) * 46, Math.sin(a) * 46, s], 0.17, 4); } } for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU; w.colour(0xff6a42).bar([Math.cos(a) * 46, Math.sin(a) * 46, -2.6], [Math.cos(a) * 46, Math.sin(a) * 46, 2.6], 0.3, 5); for (let k = 0; k < 3; k++) { const b = a + (k / 3) * (TAU / 16); w.fx(2).colour([0xffd28a, 0xff8fa8, 0x9fe0ff][i % 3]).sphere(0.5, Math.cos(b) * 46.4, Math.sin(b) * 46.4, 3.2, 6, 4); } w.fx(0); }
    const o = this.part(w, W[0], y + 53, W[1], (t) => { o.children[0].rotation.z = t * 0.05; for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU + t * 0.05; o.children[i + 1].position.set(Math.cos(a) * 46, Math.sin(a) * 46 - 2.2, 0); } }, 7000); const cg = new Geo(); cg.colour(0x2f7d7a).lathe([[0, -1.6], [1.5, -1.4], [1.9, -0.4], [1.9, 0.1]], 10); cg.fx(1).colour(0x9fc4cc).cyl(1.75, 1.3, 0, 0.1, 0, 10).fx(0).colour(0xff6a42).lathe([[2, 0], [1.4, 0.7], [0, 1]], 10, 0, 1.4, 0); const cb = cg.build(); for (let i = 0; i < 16; i++) { const m = new THREE.Mesh(cb, this.mat); m.castShadow = true; o.add(m); }
  }

  lantern() {
    const S = this.solids, r = Rng(55); let g = new Geo(); const p = PAD.tarn, y = p.h;
    // The Moonhouse: seven curved roofs on a round tower.
    g.colour(0xb9ae9c).cyl(20, 3, p.x, y - 2.4, p.z, 24, 18.6); S.cyl(p.x, p.z, 19, y - 3, y + 0.6, 'pad'); let q = y + 0.6; for (let k = 0; k < 7; k++) { const R = 9.4 - k * 0.95, h = 4.5 - k * 0.14; g.colour(k % 2 ? 0xf5ead6 : 0xe8d6bd).cyl(R * 0.78, h, p.x, q, p.z, 12); g.colour(0x7c3f43); for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; g.cyl(0.2, h, p.x + Math.sin(a) * R * 0.84, q, p.z + Math.cos(a) * R * 0.84, 5); } g.fx(1).colour(0xe8c98a); for (let i = 0; i < 6; i++) { const a = ((i + 0.5) / 6) * TAU; g.push(p.x, q + 1.1, p.z, 0, a, 0).box(1.5, 2, 0.2, 0, 0, R * 0.78).pop(); } g.fx(0).colour([0x39597a, 0x456a8c][k % 2]).lathe([[R * 1.62, 0.5], [R * 1.5, 0.35], [R * 1.12, 0.95], [R * 0.7, 2.1]], 12, p.x, q + h - 0.3, p.z).lathe([[R * 0.7, -0.1], [R * 1.62, 0.42]], 12, p.x, q + h - 0.3, p.z); g.fx(2).colour(0xff9a4a); for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU; g.sphere(0.34, p.x + Math.sin(a) * R * 1.52, q + h - 0.65, p.z + Math.cos(a) * R * 1.52, 7, 5, 1, 1.25, 1); } g.fx(0); S.cyl(p.x, p.z, R * 1.1, q, q + h + 1.6); q += h + 1.2; } g.fx(4).colour(0xe9c25c).cyl(0.16, 5, p.x, q + 0.8, p.z, 6).torus(1.4, 0.26, p.x, q + 7, p.z, 18, 6, TAU * 0.72).fx(0); this.put(g, { range: 6500 }); g = new Geo();
    // Lantern Vale.
    const c = PAD.lanterntown; for (let i = 0; i < 30; i++) { const a = i * 2.4, R = 12 + Math.sqrt(i) * 17, x = c.x + Math.cos(a) * R * 1.2, z = c.z + Math.sin(a) * R * 0.8, h = this.y(x, z); if (h < 2.5 || S.blocked(x, z, 7) || this.t.slope(x, z) > 0.4) continue; const ry = a + 1.2, w = r.range(7, 9), d = r.range(6, 7.5); g.push(x, h, z, 0, ry, 0); g.colour(0x9a9082).box(w + 1.6, 1.8, d + 1.6, 0, -1.2, 0); g.colour(r.pick([0xf5ead6, 0xe9dcc4, 0xf0d9c8])).box(w, 3.4, d, 0, 0.6, 0); g.colour(0x7c3f43); for (const s of [-1, 1]) for (const k of [-1, 0, 1]) g.box(0.24, 3.4, 0.24, (k * w) / 2, 0.6, (s * d) / 2 + s * 0.05); g.fx(1).colour(0xe8c98a).box(1.8, 1.6, 0.16, -w * 0.25, 1.5, d / 2).box(1.8, 1.6, 0.16, w * 0.25, 1.5, d / 2).fx(0); g.colour(r.pick([0x39597a, 0x4c6d5e, 0x7a4a52])); g.sheet((u, v) => { const X = (v - 0.5) * (w + 2.6), Z = (u - 0.5) * (d + 2.8), k = Math.abs(u - 0.5) * 2; return [X, 4 + 2.6 * Math.pow(1 - k, 1.5) + 0.5 * Math.pow(Math.abs(v - 0.5) * 2, 3), -Z]; }, 10, 8, { two: true, thick: 0.2 }); g.fx(2).colour(0xff9a4a).sphere(0.32, -w / 2 - 0.7, 3.5, d / 2 + 0.9, 7, 5, 1, 1.25, 1).sphere(0.32, w / 2 + 0.7, 3.5, d / 2 + 0.9, 7, 5, 1, 1.25, 1).fx(0); g.pop(); S.box(x, z, w / 2, d / 2, h, h + 6, -ry); }
    // Strings of lanterns criss-crossing the lane.
    for (let i = 0; i < 9; i++) { const a = [c.x - 70 + i * 17, c.z - 26], b = [c.x - 62 + i * 17, c.z + 30], ya = this.y(...a) + 7, yb = this.y(...b) + 7; g.colour(0x4a3a36).cyl(0.12, 7, a[0], ya - 7, a[1], 5).cyl(0.12, 7, b[0], yb - 7, b[1], 5); for (let k = 0; k <= 8; k++) { const t = k / 8, h = lerp(ya, yb, t) - Math.sin(t * Math.PI) * 1.8, x = lerp(a[0], b[0], t), z = lerp(a[1], b[1], t); if (k) { const s = (k - 1) / 8; g.fx(0).colour(0x4a3a36).bar([lerp(a[0], b[0], s), lerp(ya, yb, s) - Math.sin(s * Math.PI) * 1.8, lerp(a[1], b[1], s)], [x, h, z], 0.03, 3); } if (k && k < 8) g.fx(2).colour([0xff9a4a, 0xff7a6a, 0xffd07a][k % 3]).sphere(0.3, x, h - 0.35, z, 6, 5, 1, 1.25, 1).fx(0); } }
    this.put(g, { range: 3600 });
  }

  cays() {
    const g = new Geo(), r = Rng(71), S = this.solids;
    // Ringlet: huts on stilts round the lagoon, joined by a boardwalk.
    const c = [420, 3900]; const P = []; for (let i = 0; i < 11; i++) { const a = 2.1 + i * 0.19, R = 318, x = c[0] + Math.cos(a) * R, z = c[1] + Math.sin(a) * R; this.hut(g, x, 1.6, z, -a - Math.PI / 2 + Math.PI, r, 6); P.push([c[0] + Math.cos(a) * (R + 12), c[1] + Math.sin(a) * (R + 12)]); } P.push([c[0] + Math.cos(4.2) * 385, c[1] + Math.sin(4.2) * 385]); const Q = smoothPath(P, 1.4); for (let i = 0; i < Q.length - 1; i++) { const a = Q[i], b = Q[i + 1], ry = Math.atan2(b[0] - a[0], b[1] - a[1]); g.push(a[0], 1.9, a[1], 0, ry, 0).colour(0xc49a64, 0.85 + r() * 0.3).box(2.6, 0.14, 1.25); if (i % 7 === 0) g.colour(0x8a6a46).cyl(0.13, 8, -1.2, -6.5, 0, 5).cyl(0.13, 8, 1.2, -6.5, 0, 5); g.pop(); }
    this.helipad(g, c[0], 1.6, c[1], 13, 0xc49a64); for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; g.colour(0x8a6a46).cyl(0.3, 8, c[0] + Math.sin(a) * 11, -6.6, c[1] + Math.cos(a) * 11, 6); }
    // The Marguerite: aground, listing, and quite happy about it.
    { const x = 4445, z = 905, y = Math.max(0, this.y(x, z)); g.push(x, y + 1.6, z, 0.06, 0.9, 0.24); hull(g, 46, 13, 7, 0x4d5b63, 0xd9573a, 0x9c7a50); g.colour(0xf0e2c4).box(8, 6, 10, 0, 4, -12); g.fx(1).colour(0x5a6a70).box(8.2, 1.6, 10.2, 0, 7, -12).fx(0); g.colour(0xd9573a).cyl(1.6, 8, 0, 9.6, -14, 12, 1.4); g.colour(0x6b4b33).cyl(0.35, 22, 0, 4, 6, 7, 0.16).bar([-5, 19, 6], [5, 18, 6], 0.18, 5); g.colour(0xe8dcc4).sheet((u, v) => [(u - 0.5) * 9 * (1 - v * 0.2), 18.4 - v * 9, 6.2 + Math.sin(u * 3) * 0.8 + v * 1.2], 5, 5, { two: true, shade: (u, v) => (Math.floor(u * 5) % 2 ? 1 : 0.7) }); g.pop(); S.box(x, z, 7, 21, y - 2, y + 7, -0.9); }
    this.put(g, { range: 3200 });
    // Channel buoys.
    const b = new Geo(); for (const [x, z, col] of [[1000, 1880, 0xe0463c], [1130, 1800, 0x3f8f58], [760, 4210, 0xe0463c], [3500, 2300, 0x3f8f58], [-1700, 3900, 0xf2b63c], [2250, 380, 0xe0463c]]) b.colour(col).lathe([[0, -1], [1.5, -0.6], [1.6, 0.4], [0.7, 0.8], [0.45, 3.4], [0, 3.6]], 10, x, 0, z).fx(2).colour(0xffe0a0).sphere(0.32, x, 3.9, z, 6, 4).fx(0); this.put(b, { range: 1800 });
  }

  drifts() {
    const S = this.solids, r = Rng(1201), fall = new Geo();
    const mat = this.fallMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: pickU(SKY_UNIFORMS, 'uDetail'), vertexShader: 'varying vec2 vU; varying vec3 vW; void main(){ vU = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }', fragmentShader: `varying vec2 vU; varying vec3 vW; uniform sampler2D uDetail; ${SKY_GLSL}
void main(){ float s = texture2D(uDetail, vec2(vU.x * 0.55, vU.y * 0.16 + uTime * 0.16)).r * 0.6 + texture2D(uDetail, vec2(vU.x * 1.7, vU.y * 0.4 + uTime * 0.3)).b * 0.5; float len = vU.y; float a = smoothstep(0.3, 0.75, s) * smoothstep(0.0, 0.25, vU.x) * smoothstep(1.0, 0.75, vU.x) * exp(-len * 0.32); gl_FragColor = vec4(haze(uSunCol * 0.3 + uAmbSky * 0.8, vW, cameraPosition), a * 0.9); }` });
    DRIFTS.forEach((d, k) => {
      const g = new Geo(); g.push(d.x, d.y, d.z); let m = g.mark; const seg = d.r > 80 ? 40 : 26; g.colour(0xffffff).lathe([[0, -d.d], [d.r * 0.1, -d.d * 0.92], [d.r * 0.22, -d.d * 0.7], [d.r * 0.42, -d.d * 0.45], [d.r * 0.72, -d.d * 0.2], [d.r * 0.97, -d.d * 0.06], [d.r, -2.5]], seg);
      roughen(g, m, (x, y, z) => { const X = x - d.x, Z = z - d.z, l = Math.hypot(X, Z) || 1, n = (noise(x / 24 + k, z / 24 + y / 19) * 0.24 + noise(x / 9, y / 8 + z / 9) * 0.13 * smooth(0, 9, d.y - y)) * l; return [(X / l) * n, noise(x / 13, z / 13) * 5 * (y < d.y - 4 ? 1 : 0), (Z / l) * n]; }); g.tint((x, y, z) => { const t = (d.y - y) / d.d, n = 0.75 + 0.5 * (0.5 + 0.5 * noise(x / 14, y / 6 + z / 14)); const band = 0.85 + 0.3 * (0.5 + 0.5 * Math.sin(y * 0.55 + 3 * noise(x / 20, z / 20))); return [0.78 * n * band * (1 - t * 0.3), 0.66 * n * band * (1 - t * 0.25), 0.55 * n * band]; }, m);
      m = g.mark; g.colour(0xa9b660).lathe([[d.r, -2.6], [d.r * 1.02, -0.7], [d.r * 0.93, 0], [d.r * 0.5, 0.12], [0, 0.2]], seg); roughen(g, m, (x, y, z) => { const X = x - d.x, Z = z - d.z, l = Math.hypot(X, Z) || 1, n = (noise(x / 24 + k, z / 24 + (d.y - 2) / 19) * 0.24) * l * smooth(d.r * 0.4, d.r, l); return [(X / l) * n, 0, (Z / l) * n]; }); g.tint((x, y, z) => 0.8 + 0.35 * noise(x / 17, z / 17), m);
      const tree = (x, z, s, col, fruit) => { g.push(x, 0, z, 0, x, 0, s); g.colour(0x6b4f38).cyl(0.3, 2.6, 0, -0.2, 0, 6, 0.2); const t = g.mark; g.colour(col).sphere(1.9, 0, 3.6, 0, 9, 6, 1, 0.85, 1).sphere(1.3, 1.1, 3.1, 0.5, 8, 5).sphere(1.3, -0.9, 3.2, -0.6, 8, 5); g.tint((a, b) => 0.7 + 0.4 * clamp((b - d.y - 2 * s) / (3 * s), 0, 1), t); if (fruit) { g.colour(0xe2412f); for (let i = 0; i < 9; i++) { const a = i * 2.4, u = Math.sin(i * 1.3) * 0.7; g.sphere(0.2, Math.cos(a) * 1.85 * Math.sqrt(1 - u * u), 3.6 + u * 1.55, Math.sin(a) * 1.85 * Math.sqrt(1 - u * u), 5, 4); } } g.pop(); };
      if (k === 0) { for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) { const x = i * 17 + 4, z = j * 17; if (Math.hypot(x, z) > d.r * 0.8 || (Math.abs(x) < 26 && Math.abs(z) < 26)) continue; tree(x, z, 1.5, 0x8fb050, true); } this.helipad(g, 0, 0.5, 0, 13, 0xb9ae9c); this.solids.list.pop(); S.cyl(d.x, d.z, 13, d.y - 1, d.y + 0.75, 'pad'); }
      else if (k === 5) { this.helipad(g, 28, 0.5, 14, 12, 0xb9ae9c); g.push(-24, 0.1, -12, 0, 0.6, 0); house(g, Rng(3), { w: 9, d: 7, floors: 2, wall: 0xf6cfae, roof: 0x4d6470 }); g.pop(); S.box(d.x - 24, d.z - 12, 4.5, 3.5, d.y, d.y + 8, -0.6); S.cyl(d.x + 28, d.z + 14, 12, d.y - 1, d.y + 0.75, 'pad'); for (let i = 0; i < 10; i++) { const a = i * 0.63; tree(Math.cos(a) * d.r * 0.72, Math.sin(a) * d.r * 0.72, 1.3, 0xffc0d2); } for (let i = 0; i < 5; i++) for (let j = 0; j < 9; j++) g.colour([0x7fae3f, 0xc9a24a, 0x6d9a48, 0xd0573f, 0x9c80b4][i]).sphere(0.55, -40 + j * 2, 0.3, 14 + i * 3, 6, 4); }
      else for (let i = 0; i < Math.round(d.r / 7); i++) { const a = r() * TAU, q = Math.sqrt(r()) * d.r * 0.75; tree(Math.cos(a) * q, Math.sin(a) * q, r.range(0.9, 1.7), r.pick([0x86ad4c, 0x9cbf5a, 0xffc0d2])); }
      g.pop(); this.put(g, { range: 9000 }); S.cyl(d.x, d.z, d.r * 0.93, d.y - d.d * 0.18, d.y + 0.15, 'drift'); S.cyl(d.x, d.z, d.r * 0.6, d.y - d.d * 0.42, d.y - d.d * 0.18, 'drift'); S.cyl(d.x, d.z, d.r * 0.3, d.y - d.d * 0.8, d.y - d.d * 0.4, 'drift');
      if (k % 2 === 0 && k < 7) { const a = k * 1.3 + 0.6, w = d.r * 0.14, x = d.x + Math.cos(a) * d.r * 1.0, z = d.z + Math.sin(a) * d.r * 1.0, L = 210, tx = -Math.sin(a), tz = Math.cos(a); for (const o of [0, 1.6]) for (let i = 0; i < 10; i++) { const y0 = -Math.pow(i / 10, 1.2) * L, y1 = -Math.pow((i + 1) / 10, 1.2) * L, out = (q) => 3 + o + q * 0.05, f = (y, s) => { const e = w * (1 + -y * 0.006), O = out(-y); return [x + tx * s * e + Math.cos(a) * O, d.y - 0.6 + y, z + tz * s * e + Math.sin(a) * O]; }; fall.quad(f(y0, -1), f(y1, -1), f(y1, 1), f(y0, 1), null, [[0, -y0 / 30], [0, -y1 / 30], [1, -y1 / 30], [1, -y0 / 30]]); } }
    });
    const m = new THREE.Mesh(fall.build(), mat); m.renderOrder = 55; this.root.add(m);
  }

  update(t, dt, atmos, cam) {
    for (const m of this.groups) { const s = m.geometry.boundingSphere; m.visible = s.center.distanceTo(cam) - s.radius < m.userData.range; }
    for (const a of this.anim) { if (a.range < 1e8) { a.o.visible = a.o.position.distanceTo(cam) < a.range; if (!a.o.visible && !a.always) { if (a.range < 5000) { a.fn(t, dt, atmos); } continue; } } a.fn(t, dt, atmos); }
  }
}
