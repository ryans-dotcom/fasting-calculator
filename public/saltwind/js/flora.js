// Trees, bushes, rocks, grass and wildflowers.
import * as THREE from '../vendor/three.module.min.js';
import { Geo, roughen } from './geo.js';
import { U, patch, pickU, SKY_GLSL, SHADE_GLSL, SKY_UNIFORMS, SHADE_UNIFORMS } from './atmos.js';
import { WORLD, HALF, ISLES, RUNWAYS, CLEARINGS } from './layout.js';
import { Rng, noise, hash2, lerp, TAU, clamp } from './math.js';

const LEAF = 6, sq = (h) => { const c = new THREE.Color(h); return [Math.sqrt(c.r), Math.sqrt(c.g), Math.sqrt(c.b)]; };

function blob(g, r, x, y, z, sy, seg, rings, amp, seed) {
  const m = g.mark; g.sphere(r, x, y, z, seg, rings, 1, sy, 1);
  roughen(g, m, (a, b, c) => { const n = amp * r * noise(a * 1.7 / r + seed, (b * 1.3 + c * 1.7) / r - seed); const d = [a - x, (b - y) / sy, c - z], l = Math.hypot(...d) || 1; return d.map((q) => (q / l) * n); });
}
const crownShade = (lo, hi) => (x, y, z) => lerp(0.5, 1.12, clamp((y - lo) / (hi - lo), 0, 1));

const MAKE = {
  broad(near) {
    const g = new Geo();
    if (near) {
      g.colour(0x6b4f38).tube([[0, -0.6, 0], [0.12, 1.6, 0.05], [0.02, 3.4, -0.05]], (t) => 0.34 - t * 0.14, 7); g.bar([0, 2.4, 0], [1.3, 4, 0.4], 0.13, 5, 0.06).bar([0, 2.7, 0], [-1.1, 4.3, -0.6], 0.12, 5, 0.06);
      const m = g.mark; g.fx(LEAF).colour(0x86ad4c);
      for (const [r, x, y, z, s] of [[1.9, 0, 5.4, 0, 0.9], [1.5, 1.5, 4.5, 0.5, 0.8], [1.45, -1.4, 4.7, -0.6, 0.85], [1.25, 0.3, 4.3, -1.5, 0.8], [1.3, -0.4, 4.4, 1.5, 0.8], [1.1, 0.7, 6.4, 0.2, 0.85]]) blob(g, r, x, y, z, s, 9, 6, 0.32, r * 9 + x);
      g.tint(crownShade(3, 7), m);
    } else { g.fx(LEAF).colour(0x82a84a); const m = g.mark; blob(g, 2.5, 0, 4.9, 0, 0.88, 6, 4, 0.25, 3); g.fx(0).colour(0x5b4431).cyl(0.3, 3, 0, 0, 0, 3, 0.2, false); g.tint(crownShade(2, 7), m); }
    return g;
  },
  cypress(near) {
    const g = new Geo(); if (near) g.colour(0x5b4431).cyl(0.18, 1.3, 0, -0.4, 0, 6);
    const m = g.mark; g.fx(LEAF).colour(0x5f8a48).lathe([[0.25, 0.5], [0.8, 1.4], [0.95, 2.8], [0.8, 4.8], [0.45, 7], [0, 8.6]], near ? 10 : 5);
    if (near) roughen(g, m, (x, y, z) => { const n = noise(x * 1.6 + y * 1.1, z * 1.6 + y) * 0.22; return [x * n, 0, z * n]; }); g.tint(crownShade(0, 8), m); return g;
  },
  pine(near) {
    const g = new Geo(), tiers = near ? 6 : 2, seg = near ? 9 : 5; g.colour(0x5a4232).cyl(0.24, near ? 2.6 : 1.4, 0, -0.6, 0, near ? 6 : 3, 0.16, false);
    const m = g.mark; g.fx(LEAF).colour(0x557f54);
    for (let i = 0; i < tiers; i++) { const t = i / tiers, r = lerp(2.15, 0.65, t), y = lerp(1.1, 6.7, t), h = near ? 2.3 - t * 0.5 : 5.2 - i * 0.8; const k = g.mark; g.cyl(r, h, 0, y, 0, seg, 0, near, true); if (near) roughen(g, k, (a, b, c) => { const l = Math.hypot(a, c); if (l < 0.2) return [0, 0, 0]; const w = 0.24 * Math.sin(Math.atan2(c, a) * 4 + i * 1.7); return [(a / l) * w, -0.12 * w - 0.05 * l, (c / l) * w]; }); }
    g.tint((x, y, z) => lerp(0.62, 1.15, clamp(y / 8, 0, 1)) * lerp(0.75, 1.1, clamp(Math.hypot(x, z) / 1.6, 0, 1)), m); return g;
  },
  palm(near) {
    const g = new Geo(), top = [0.9, 6.6, 0.1]; g.colour(0x8d7355).tube(near ? [[0, -0.5, 0], [0.1, 1.6, 0], [0.32, 3.4, 0.03], [0.62, 5.2, 0.06], top] : [[0, 0, 0], top], (t) => 0.23 - t * 0.1, near ? 7 : 3);
    if (near) { g.colour(0x5a3c22); for (let i = 0; i < 4; i++) g.sphere(0.17, top[0] + Math.sin(i * 1.7) * 0.24, top[1] - 0.18, top[2] + Math.cos(i * 1.7) * 0.24, 6, 4); }
    const m = g.mark; g.fx(LEAF).colour(0x93b84e); const n = near ? 11 : 6;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU + (i % 2) * 0.2, L = 3 + (i % 3) * 0.35, lift = i % 2 ? 0.35 : 0.95, s = Math.sin(a), c = Math.cos(a), w = near ? 0.52 : 0.62, nv = near ? 5 : 2;
      for (const side of [-1, 1]) g.sheet((u, v) => { const q = v * L, y = lift * v * 1.9 - v * v * 2.7 * (0.8 + lift * 0.3), e = u * w * side * Math.sin(Math.min(1, v * 1.15 + 0.12) * Math.PI) ; return [top[0] + s * q + c * e, top[1] + y - u * 0.34, top[2] + c * q - s * e]; }, 1, nv, { two: near, shade: (u, v) => 0.72 + v * 0.45 });
    }
    return g;
  },
  blossom(near) {
    const g = new Geo();
    if (near) {
      g.colour(0x4e3a33).tube([[0, -0.5, 0], [0.3, 1.2, 0.1], [0.05, 2.3, 0]], (t) => 0.3 - t * 0.1, 7);
      for (const [x, y, z] of [[1.7, 3.8, 0.4], [-1.6, 3.9, 0.5], [0.4, 4.2, -1.6], [-0.2, 4, 1.7]]) g.bar([0.05, 2.1, 0], [x, y, z], 0.13, 5, 0.05);
      const m = g.mark; g.fx(LEAF).colour(0xffc0d2);
      for (const [r, x, y, z] of [[1.4, 1.7, 4, 0.4], [1.35, -1.6, 4.1, 0.5], [1.3, 0.4, 4.4, -1.6], [1.25, -0.2, 4.2, 1.7], [1.5, 0.1, 5, 0], [0.8, 2.4, 3.3, -0.7], [0.85, -2.2, 3.4, -0.6]]) blob(g, r, x, y, z, 0.7, 9, 6, 0.34, x * 7 + r);
      g.tint(crownShade(2.8, 5.8), m);
    } else { const m = g.mark; g.fx(LEAF).colour(0xfcbacd); blob(g, 2.6, 0, 4.2, 0, 0.58, 6, 4, 0.25, 5); g.fx(0).colour(0x4e3a33).cyl(0.25, 3, 0, 0, 0, 3, 0.15, false); g.tint(crownShade(2, 5.6), m); }
    return g;
  },
  bamboo(near) {
    const g = new Geo(), r = Rng(6), n = near ? 9 : 3;
    for (let i = 0; i < n; i++) { const x = r.range(-0.9, 0.9), z = r.range(-0.9, 0.9), h = r.range(5, 8), lx = x * 1.6 + r.range(-0.4, 0.4), lz = z * 1.6; g.fx(0).colour(0x9bb457).tube([[x, -0.3, z], [lerp(x, lx, 0.4), h * 0.55, lerp(z, lz, 0.4)], [lx, h, lz]], 0.07, near ? 5 : 3); g.fx(LEAF).colour(0xa6c660); const m = g.mark; for (let k = 0; k < (near ? 3 : 1); k++) blob(g, 0.62, lx * (0.8 + k * 0.1), h * (0.62 + k * 0.19), lz * (0.8 + k * 0.1), 1.05, near ? 6 : 4, near ? 4 : 3, 0.4, i + k); g.tint(crownShade(2, 8), m); }
    return g;
  },
  cactus(near) {
    const g = new Geo(), s = near ? 9 : 4; g.colour(0x74985e);
    const arm = (p, r) => { g.tube(p, r, s); g.sphere(r, ...p[p.length - 1], s, near ? 5 : 3); };
    arm([[0, -0.4, 0], [0, 4.4, 0]], 0.36); arm([[0, 1.7, 0], [1, 1.9, 0], [1.15, 3.4, 0]], 0.22); arm([[0, 2.3, 0], [-0.85, 2.45, 0.1], [-0.95, 3.7, 0.1]], 0.2);
    if (near) { g.tint((x, y, z) => 0.8 + 0.3 * Math.abs(Math.sin(Math.atan2(z, x) * 7))); g.colour(0xe8688a).sphere(0.13, 0, 4.78, 0, 6, 4); }
    return g;
  },
  acacia(near) {
    const g = new Geo(); g.colour(0x6a5240).tube([[0, -0.4, 0], [0.15, 1.5, 0], [0.5, 2.9, 0.1]], (t) => 0.2 - t * 0.07, near ? 6 : 3);
    if (near) g.bar([0.2, 1.8, 0], [-1, 3.2, 0.3], 0.1, 5, 0.05).bar([0.4, 2.4, 0], [1.5, 3.3, -0.5], 0.09, 5, 0.04);
    const m = g.mark; g.fx(LEAF).colour(0xacb468); if (near) { blob(g, 1.5, -0.9, 3.4, 0.3, 0.32, 9, 4, 0.3, 1); blob(g, 1.5, 1.3, 3.5, -0.5, 0.3, 9, 4, 0.3, 2); blob(g, 1.3, 0.4, 3.8, 0.7, 0.3, 9, 4, 0.3, 4); } else blob(g, 2.3, 0.2, 3.5, 0, 0.28, 6, 3, 0.2, 1); g.tint(crownShade(2.8, 4), m); return g;
  },
  bush(near) {
    const g = new Geo(), m = g.mark; g.fx(LEAF).colour(0x8fae58); if (near) { blob(g, 0.85, 0, 0.45, 0, 0.75, 8, 5, 0.35, 1); blob(g, 0.6, 0.7, 0.35, 0.3, 0.8, 7, 5, 0.35, 5); blob(g, 0.6, -0.55, 0.3, -0.45, 0.8, 7, 5, 0.35, 8); } else blob(g, 1, 0, 0.4, 0, 0.7, 5, 3, 0.2, 1);
    g.tint(crownShade(-0.4, 1), m); return g;
  },
  rock(near) {
    const g = new Geo(); g.colour(0xffffff); const m = g.mark; g.sphere(1, 0, 0.25, 0, near ? 9 : 5, near ? 6 : 3, 1.2, 0.75, 1);
    roughen(g, m, (x, y, z) => { const n = noise(x * 1.4 + 5, z * 1.4 + y * 1.9) * 0.42; return [x * n, y * n * 0.6, z * n]; });
    // Facet the rock by recomputing flat normals.
    for (let i = 0; i < g.p.length; i += 9) { const p = g.p, a = [p[i + 3] - p[i], p[i + 4] - p[i + 1], p[i + 5] - p[i + 2]], b = [p[i + 6] - p[i], p[i + 7] - p[i + 1], p[i + 8] - p[i + 2]], n = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], l = Math.hypot(...n) || 1; for (let k = 0; k < 9; k++) g.n[i + k] = n[k % 3] / l; }
    g.tint((x, y) => 0.62 + 0.45 * clamp(y, 0, 1)); return g;
  },
};
const TALL = { broad: 7, cypress: 8.6, pine: 8.6, palm: 7.4, blossom: 5.9, bamboo: 8, cactus: 4.8, acacia: 4.1, bush: 1.1, rock: 1 };
const WIDE = { broad: 2.6, cypress: 0.9, pine: 1.7, palm: 1.3, blossom: 2.6, bamboo: 1.2, cactus: 0.8, acacia: 2, bush: 0.7, rock: 1 };
const KINDS = Object.keys(MAKE);

const NEAR = { value: 260 };
function floraMaterial(near) {
  return patch(new THREE.MeshStandardMaterial({ roughness: 0.88, metalness: 0, vertexColors: true, side: THREE.FrontSide }), {
    key: near ? 'floraN' : 'floraF', uniforms: { uNear: NEAR },
    vPars: 'attribute float aFx; varying float vFx; uniform float uNear;',
    vBegin: `vFx = aFx; vColor.rgb = color * color;
#ifdef USE_INSTANCING_COLOR
 vColor.rgb *= instanceColor;
#endif
#ifdef USE_INSTANCING
 { vec3 ip = (modelMatrix * vec4(instanceMatrix[3].xyz, 1.0)).xyz; float cut = uNear * (0.86 + 0.14 * fract(ip.x * 0.713 + ip.z * 0.371)); float dd = distance(ip, cameraPosition);
   ${near ? 'if (dd > cut) transformed *= 0.0;' : 'if (dd < cut) transformed *= 0.0;'}
   float w = length(uWind), sway = position.y * position.y * 0.0011 * w; transformed.x += sway * (sin(uTime * 1.6 + ip.x * 0.05 + ip.z * 0.03) + 0.6); transformed.z += sway * cos(uTime * 1.3 + ip.z * 0.06) * 0.6;
   ${near ? 'if (aFx > 5.5) transformed += normal * sin(uTime * 3.1 + position.x * 5.0 + position.z * 4.0 + ip.x) * 0.012 * w;' : ''} }
#endif`,
    fPars: 'varying float vFx;',
    fColor: near ? `float leaf = step(5.5, vFx); vec3 lp = vWP * 0.62; float lt = texture2D(uDetail, lp.xz * 0.35 + lp.y * 0.21).b * 0.6 + texture2D(uDetail, lp.xy * 0.19 + lp.z * 0.13).r * 0.4;
  if (leaf > 0.5) { float rim = abs(dot(normalize(vNormal), normalize(vViewPosition))); if (rim < 0.42 * smoothstep(0.35, 0.72, lt) + 0.05) discard; diffuseColor.rgb *= 0.58 + lt * 0.86; }
  else diffuseColor.rgb *= 0.8 + 0.4 * lt;` : 'float leaf = step(5.5, vFx);',
    fNormal: near ? 'if (leaf > 0.5) normal = normalize(normal + (vec3(texture2D(uDetail, lp.xz * 0.5).b, texture2D(uDetail, lp.yz * 0.5).b, texture2D(uDetail, lp.xy * 0.5).b) - 0.5) * 1.1);' : '',
    fOut: `{ vec3 vv = normalize(vWP - cameraPosition); float thru = pow(max(dot(vv, uLightDir), 0.0), 4.0) * leaf; outgoingLight += diffuseColor.rgb * uSunCol * swSun * thru * 0.5; }`,
  });
}

export class Flora {
  constructor(scene, terrain, blocked) {
    this.t = terrain; this.group = new THREE.Group(); this.group.name = 'flora'; scene.add(this.group);
    const mN = this.matNear = floraMaterial(true), mF = this.matFar = floraMaterial(false);
    this.near = {}; this.farGeo = {}; this.last = new THREE.Vector3(1e9, 0, 0); this.density = 1;
    for (const k of KINDS) {
      this.farGeo[k] = MAKE[k](false).build();
      const m = new THREE.InstancedMesh(MAKE[k](true).build(), mN, 1700); m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(1700 * 3), 3);
      m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; m.count = 0; m.name = 'near-' + k; this.near[k] = m; this.group.add(m);
    }
    this.cells = new Map(); this.chunks = []; this.total = 0;
    this.scatter(blocked, mF); this.grass(scene);
  }

  scatter(blocked, mF) {
    const t = this.t, G = 10.5, M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P = new THREE.Vector3(), S = new THREE.Vector3();
    for (const c of t.chunks) {
      const by = {}, n = Math.ceil(640 / G);
      const order = []; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) order.push(j * n + i);
      const rng = Rng(c.cx * 97 + c.cz * 1013 + 7); for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); const v = order[i]; order[i] = order[j]; order[j] = v; }
      for (const o of order) {
        const x = c.x - 320 + (o % n + rng()) * G, z = c.z - 320 + (Math.floor(o / n) + rng()) * G, r1 = rng(), r2 = rng(), r3 = rng(), k = t.cellIndex(x, z), grow = t.d.grow[k] / 255;
        const y = t.at(x, z), isl = ISLES[t.d.ids[k]].id; if (y < 1.3) continue;
        const slope = t.d.nrm[k * 4 + 3] / 100; let kind = null, s = 0.8 + r3 * 0.7, tint = null;
        if (r1 > grow * 0.92) {                             // bare ground: the occasional boulder
          const p = isl === 'frost' ? 0.035 : isl === 'rusk' ? 0.03 : isl === 'ember' ? 0.025 : 0.006;
          if (r2 > p || grow === 0 && slope < 0.05) continue; kind = 'rock'; s = 0.5 + r3 * r3 * 3;
          tint = isl === 'rusk' ? 0xb8683c : isl === 'ember' ? 0x4c4441 : isl === 'frost' ? (y > 150 ? 0xaab2c0 : 0x767a82) : 0x9a948a;
        } else if (isl === 'pellin') { kind = r2 < 0.52 ? 'broad' : r2 < 0.66 ? 'cypress' : r2 < 0.74 ? 'pine' : 'bush'; tint = r3 < 0.06 ? 0xffc08a : [0xffffff, 0xe8f0c8, 0xc8dca8][Math.floor(r3 * 3)]; }
        else if (isl === 'ember') { kind = y < 45 ? (r2 < 0.6 ? 'palm' : r2 < 0.8 ? 'bush' : 'broad') : r2 < 0.66 ? 'broad' : r2 < 0.78 ? 'palm' : 'bush'; tint = kind === 'broad' ? 0xb4d49c : 0xc8e0b0; s *= 1.12; }
        else if (isl === 'frost') { kind = r2 < 0.9 ? 'pine' : 'bush'; tint = y > 125 + noise(x / 90, z / 90) * 40 ? 0xd6e6f4 : r3 < 0.5 ? 0xffffff : 0xd0e0d4; s *= 1.15; if (y > 125) tint = 0xffffff; }
        else if (isl === 'rusk') { kind = r2 < 0.3 ? 'cactus' : r2 < 0.42 ? 'acacia' : 'bush'; tint = kind === 'bush' ? 0xd8d4a0 : 0xffffff; }
        else if (isl === 'glass') { kind = r2 < 0.7 ? 'broad' : r2 < 0.85 ? 'cypress' : 'bush'; tint = 0xeaf4d8; }
        else if (isl === 'lantern') { kind = r2 < 0.62 ? 'blossom' : r2 < 0.76 ? 'bamboo' : r2 < 0.88 ? 'broad' : 'bush'; tint = kind === 'blossom' ? [0xffffff, 0xffe6ee, 0xffd0dc][Math.floor(r3 * 3)] : 0xffffff; }
        else { kind = z < -3900 ? 'pine' : x < -3600 ? (r2 < 0.5 ? 'cactus' : 'bush') : r2 < 0.72 ? 'palm' : 'bush'; tint = 0xffffff; }
        if ((blocked && blocked(x, z, 5)) || CLEARINGS.some((c) => Math.hypot(c[0] - x, c[1] - z) < c[2])) continue;
        E.set((r2 - 0.5) * 0.12, r3 * 40, (r1 - 0.5) * 0.12); P.set(x, y - 0.15, z); S.set(s, s * (0.88 + r1 * 0.3), s); M.compose(P, Q.setFromEuler(E), S);
        const col = new THREE.Color(tint); if (kind === 'pine' && isl === 'frost' && y > 125) col.setRGB(1.5, 1.75, 2.1);
        (by[kind] ||= { m: [], c: [] }).m.push(...M.elements); by[kind].c.push(col.r, col.g, col.b);
        if (kind !== 'bush') { const q = ((x + HALF) >> 5) * 400 + ((z + HALF) >> 5); let a = this.cells.get(q); if (!a) this.cells.set(q, (a = [])); a.push(x, z, y + TALL[kind] * s, WIDE[kind] * s, kind === 'rock' ? 1 : 0); }
        this.total++;
      }
      const rec = { c, sets: [] };
      for (const kind in by) {
        const n2 = by[kind].m.length / 16, im = new THREE.InstancedMesh(this.farGeo[kind], mF, n2); im.instanceMatrix.array.set(by[kind].m); im.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(by[kind].c), 3);
        im.receiveShadow = false; im.boundingSphere = new THREE.Sphere(new THREE.Vector3(c.x, (c.hi + Math.max(c.lo, 0)) / 2, c.z), Math.hypot(460, (c.hi - Math.max(0, c.lo)) / 2 + 12)); im.name = 'far-' + kind;
        rec.sets.push({ kind, im, n: n2 }); this.group.add(im);
      }
      this.chunks.push(rec);
    }
  }

  setQuality(q) { NEAR.value = q.near; this.density = q.trees; this.grassGeo.instanceCount = Math.floor(9000 * q.grass); this.blades.visible = q.grass > 0; this.last.x = 1e9; }

  update(cams) {
    const p = cams[0], R = NEAR.value;
    for (const r of this.chunks) { const d = r.c.dist ?? 0; for (const s of r.sets) { const small = s.kind === 'bush' || s.kind === 'rock'; const lim = small ? 1100 : 5200; s.im.visible = d < lim * (0.5 + this.density * 0.5); s.im.count = Math.floor(s.n * this.density * (d > 2600 ? 0.6 : 1)); } }
    let key = 0; for (const c of cams) key += Math.round(c.x / 28) * 7 + Math.round(c.z / 28) * 1301 + Math.round(c.y / 60) * 17; if (key === this.lastKey && this.last.x !== 1e9) return; this.lastKey = key; this.last.copy(p);
    const cnt = Object.fromEntries(KINDS.map((k) => [k, 0]));
    for (const r of this.chunks) {
      if (!cams.some((q) => Math.abs(q.x - r.c.x) < 320 + R + 30 && Math.abs(q.z - r.c.z) < 320 + R + 30 && q.y < r.c.hi + R + 30)) continue;
      for (const s of r.sets) {
        const m = s.im.instanceMatrix.array, c = s.im.instanceColor.array, N = this.near[s.kind], nm = N.instanceMatrix.array, nc = N.instanceColor.array;
        for (let i = 0; i < s.im.count; i++) {
          const x = m[i * 16 + 12], y = m[i * 16 + 13], z = m[i * 16 + 14]; if (!cams.some((q) => (x - q.x) ** 2 + (y - q.y) ** 2 + (z - q.z) ** 2 < (R + 30) ** 2)) continue;
          const j = cnt[s.kind]; if (j >= 1700) break; cnt[s.kind]++; for (let k = 0; k < 16; k++) nm[j * 16 + k] = m[i * 16 + k]; nc[j * 3] = c[i * 3]; nc[j * 3 + 1] = c[i * 3 + 1]; nc[j * 3 + 2] = c[i * 3 + 2];
        }
      }
    }
    for (const k of KINDS) { const N = this.near[k]; N.count = cnt[k]; N.visible = cnt[k] > 0; N.instanceMatrix.needsUpdate = true; N.instanceColor.needsUpdate = true; }
  }

  /** Does a sphere touch a tree or boulder? Returns 'tree', 'rock' or null. */
  hit(p, r) {
    const cx = (p.x + HALF) >> 5, cz = (p.z + HALF) >> 5;
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
      const a = this.cells.get((cx + i) * 400 + cz + j); if (!a) continue;
      for (let k = 0; k < a.length; k += 5) if (p.y - r < a[k + 2] && (p.x - a[k]) ** 2 + (p.z - a[k + 1]) ** 2 < (a[k + 3] * 0.72 + r * 0.6) ** 2) return a[k + 4] ? 'rock' : 'tree';
    }
    return null;
  }

  // Grass lives entirely on the GPU: a lattice that follows the camera and reads the maps.
  grass(scene) {
    const n = 12600, rng = Rng(88), g = new THREE.InstancedBufferGeometry(), s = new Float32Array(n * 4), pos = [], idx = [];
    for (let b = 0; b < 5; b++) { const a = b * 1.31, o = 0.1 + b * 0.055, x = Math.sin(a * 2.4) * o * 2, z = Math.cos(a * 2.4) * o * 2, c = Math.cos(a), q = Math.sin(a), w = 0.032, k = pos.length / 3; pos.push(x - c * w, 0, z - q * w, x + c * w, 0, z + q * w, x - c * w * 0.6 + q * 0.06, 0.5, z - q * w * 0.6 + c * 0.06, x + c * w * 0.6 + q * 0.06, 0.5, z + q * w * 0.6 + c * 0.06, x + q * 0.2, 0.95, z + c * 0.2); idx.push(k, k + 1, k + 2, k + 2, k + 1, k + 3, k + 2, k + 3, k + 4); }
    for (let i = 0; i < n * 4; i++) s[i] = rng();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.setAttribute('iS', new THREE.InstancedBufferAttribute(s, 4)); g.instanceCount = 9000; this.grassGeo = g;
    const m = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: pickU(SKY_UNIFORMS, SHADE_UNIFORMS, 'uHeight', 'uGround', 'uWind', 'uMown'),
      vertexShader: `attribute vec4 iS; uniform sampler2D uHeight, uGround, uDetail; uniform float uTime; uniform vec2 uWind; uniform vec3 uMown[6]; varying vec3 vWP, vC; varying float vT;
void main(){
  const float B = 96.0; vec2 q = mod(iS.xy * B - cameraPosition.xz, B) - B * 0.5 + cameraPosition.xz; float d = length(q - cameraPosition.xz);
  vec2 uv = q / ${WORLD.toFixed(1)} + 0.5; vec4 G = texture2D(uGround, uv); float y = texture2D(uHeight, uv).r;
  float green = smoothstep(0.0, 0.05, G.g - G.r * 0.86) * (1.0 - G.a) * step(1.8, y); float meadow = texture2D(uDetail, q / 90.0).a;
  ${RUNWAYS.map((r) => `{ vec2 k = q - vec2(${r.x.toFixed(1)}, ${r.z.toFixed(1)}); float u = abs(k.x * ${Math.sin(r.rot).toFixed(4)} - k.y * ${Math.cos(r.rot).toFixed(4)}), v = abs(k.x * ${Math.cos(r.rot).toFixed(4)} + k.y * ${Math.sin(r.rot).toFixed(4)}); green *= max(step(${(r.len / 2 + 4).toFixed(1)}, u), step(${(r.w / 2 + 1.4).toFixed(1)}, v)); }`).join(' ')}
  for (int i = 0; i < 6; i++) green *= step(uMown[i].z, distance(q, uMown[i].xy));
  float h = (0.42 + iS.z * 0.55) * green * smoothstep(46.0, 28.0, d) * (0.55 + meadow * 0.9) * smoothstep(60.0, 40.0, cameraPosition.y - y);
  float a = iS.w * 6.2832, c = cos(a), s = sin(a); vec3 p = position; p.xz = mat2(c, s, -s, c) * p.xz * (0.8 + iS.z);
  float gust = sin(uTime * 2.1 + q.x * 0.16 + q.y * 0.11) * 0.5 + 0.7; p.xz += uWind * 0.03 * gust * p.y * p.y; p.y *= h;
  vT = position.y; vec3 w = vec3(q.x, y - 0.03, q.y) + vec3(p.x, p.y, p.z); vWP = w;
  float fl = step(0.955, iS.z) * step(0.48, meadow) * step(0.9, position.y); vec3 fc = iS.w < 0.33 ? vec3(0.95, 0.75, 0.12) : iS.w < 0.66 ? vec3(0.9, 0.9, 0.95) : vec3(0.75, 0.25, 0.42);
  vC = mix(G.rgb * (0.62 + 0.75 * position.y) * vec3(1.02, 1.06, 0.9), fc, fl);
  gl_Position = h < 0.03 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * viewMatrix * vec4(w, 1.0);
}`,
      fragmentShader: `varying vec3 vWP, vC; varying float vT; ${SKY_GLSL} ${SHADE_GLSL}
void main(){ float sun = sunReach(vWP); vec3 v = normalize(vWP - cameraPosition); float thru = pow(max(dot(v, uLightDir), 0.0), 3.0) * vT;
  vec3 c = vC * (uSunCol * sun * (0.2 + 0.1 * uLightDir.y + thru * 0.35) + uAmbSky * 0.42); gl_FragColor = vec4(haze(c, vWP, cameraPosition), 1.0); }` });
    this.blades = new THREE.Mesh(g, m); this.blades.frustumCulled = false; this.blades.name = 'grass'; scene.add(this.blades);
  }
}
