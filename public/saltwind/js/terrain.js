// Ground: baking in workers, height queries, level-of-detail chunks and mountain shadows.
import * as THREE from '../vendor/three.module.min.js';
import { WORLD, HALF, HN, CELL } from './layout.js';
import { bakeBand } from './heights.js';
import { U, patch } from './atmos.js';
import { clamp } from './math.js';

const CH = 16, CS = WORLD / CH, CQ = (HN - 1) / CH;        // 16x16 chunks, each 640 m and 100 cells wide
const STEP = [1, 2, 5, 10, 20];                            // cells skipped at each detail level

/** Bake the whole map, spread over workers where they are available. */
export async function bakeWorld(onProgress) {
  const out = {
    h: new Float32Array(HN * HN), nrm: new Uint8Array(HN * HN * 4), col: new Uint8Array(HN * HN * 4),
    grow: new Uint8Array(HN * HN), ids: new Uint8Array(HN * HN),
  };
  const put = (b) => { const a = b.z0 * HN; out.h.set(b.h, a); out.nrm.set(b.nrm, a * 4); out.col.set(b.col, a * 4); out.grow.set(b.grow, a); out.ids.set(b.ids, a); };
  const jobs = []; const band = 58; for (let z = 0; z < HN; z += band) jobs.push([z, Math.min(HN, z + band)]);
  const total = jobs.length; let done = 0;
  const step = () => onProgress?.(++done / total);
  const inline = async () => { while (jobs.length) { const [a, b] = jobs.pop(); put(bakeBand(HN, CELL, HALF, a, b)); step(); await new Promise((r) => setTimeout(r)); } };
  const lanes = clamp((navigator.hardwareConcurrency || 4) - 1, 1, 7);
  await Promise.all(Array.from({ length: lanes }, () => new Promise((resolve) => {
    let w, cur, alive = false;
    const giveUp = () => { w?.terminate(); if (cur) jobs.push(cur); cur = null; resolve(); };
    try { w = self.SALTWIND_WORKER ? new Worker(URL.createObjectURL(new Blob([self.SALTWIND_WORKER], { type: 'text/javascript' }))) : new Worker(new URL('./worker.js', import.meta.url), { type: 'module' }); } catch { return resolve(); }
    const next = () => { cur = jobs.pop(); if (!cur) { w.terminate(); return resolve(); } w.postMessage({ HN, CELL, HALF, z0: cur[0], z1: cur[1] }); };
    w.onmessage = (e) => { alive = true; put(e.data); cur = null; step(); next(); };
    w.onerror = giveUp;
    setTimeout(() => { if (!alive) giveUp(); }, 25000);
    next();
  })));
  await inline();                                           // whatever the workers could not take
  return out;
}

export class Terrain {
  constructor(scene, data, renderer) {
    this.d = data; this.h = data.h; this.renderer = renderer;
    const tex = (arr, fmt, type, srgb) => {
      const t = new THREE.DataTexture(arr, HN, HN, fmt, type); t.magFilter = t.minFilter = THREE.LinearFilter;
      if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t;
    };
    const half = new Uint16Array(HN * HN); for (let i = 0; i < half.length; i++) half[i] = THREE.DataUtils.toHalfFloat(this.h[i]);
    U.uHeight.value = tex(half, THREE.RedFormat, THREE.HalfFloatType);
    U.uNormalMap.value = tex(data.nrm, THREE.RGBAFormat, THREE.UnsignedByteType);
    const g = U.uGround.value = tex(data.col, THREE.RGBAFormat, THREE.UnsignedByteType, true);
    g.generateMipmaps = true; g.minFilter = THREE.LinearMipmapLinearFilter; g.anisotropy = 8;
    U.uNormalMap.value.generateMipmaps = true; U.uNormalMap.value.minFilter = THREE.LinearMipmapLinearFilter; U.uNormalMap.value.anisotropy = 4;
    this.group = new THREE.Group(); this.group.name = 'terrain'; scene.add(this.group);
    this.mat = groundMaterial(); this.chunks = []; this.indices = {}; this.queue = [];
    for (let cz = 0; cz < CH; cz++) for (let cx = 0; cx < CH; cx++) {
      let hi = -99, lo = 999;
      for (let z = cz * CQ; z <= (cz + 1) * CQ; z += 2) for (let x = cx * CQ; x <= (cx + 1) * CQ; x += 2) { const v = this.h[z * HN + x]; if (v > hi) hi = v; if (v < lo) lo = v; }
      if (hi < -2) continue;                               // open sea needs no ground mesh
      const c = { cx, cz, x: (cx + 0.5) * CS - HALF, z: (cz + 0.5) * CS - HALF, hi, lo, lod: -1, geo: [], mesh: new THREE.Mesh(undefined, this.mat) };
      c.mesh.receiveShadow = true; c.mesh.matrixAutoUpdate = false; c.mesh.frustumCulled = true; c.mesh.name = 'ground';
      this.build(c, 4); c.mesh.geometry = c.geo[4]; c.lod = 4;
      this.group.add(c.mesh); this.chunks.push(c);
    }
    this.initShade();
    this.lodScale = 1;
  }

  index(level) {
    if (this.indices[level]) return this.indices[level];
    const n = CQ / STEP[level], w = n + 1, idx = [];
    for (let z = 0; z < n; z++) for (let x = 0; x < n; x++) {
      const a = z * w + x, b = a + 1, c = a + w, d = c + 1;
      if ((x + z) & 1) idx.push(a, c, b, b, c, d); else idx.push(a, c, d, a, d, b);
    }
    // Skirts hang below each edge to hide cracks between detail levels.
    const base = w * w; let s = base;
    const edge = (get, flip) => { for (let i = 0; i < n; i++) { const a = get(i), b = get(i + 1), c = s + i, d = s + i + 1; flip ? idx.push(a, b, c, b, d, c) : idx.push(a, c, b, b, c, d); } s += w; };
    edge((i) => i, true); edge((i) => n * w + i, false); edge((i) => i * w, false); edge((i) => i * w + n, true);
    return (this.indices[level] = new THREE.BufferAttribute(new (s > 65535 ? Uint32Array : Uint16Array)(idx), 1));
  }

  build(c, level) {
    if (c.geo[level]) return c.geo[level];
    const st = STEP[level], n = CQ / st, w = n + 1, count = w * w + w * 4, P = new Float32Array(count * 3);
    let k = 0; const ox = c.cx * CQ, oz = c.cz * CQ, drop = 6 + st * 5;
    const put = (gx, gz, dy) => { P[k++] = gx * CELL - HALF; P[k++] = this.h[gz * HN + gx] - dy; P[k++] = gz * CELL - HALF; };
    for (let z = 0; z < w; z++) for (let x = 0; x < w; x++) put(ox + x * st, oz + z * st, 0);
    for (let i = 0; i < w; i++) put(ox + i * st, oz, drop);
    for (let i = 0; i < w; i++) put(ox + i * st, oz + CQ, drop);
    for (let i = 0; i < w; i++) put(ox, oz + i * st, drop);
    for (let i = 0; i < w; i++) put(ox + CQ, oz + i * st, drop);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(P, 3));
    // Normals come from the baked map in the shader; three.js still wants the attribute.
    const N = new Int8Array(count * 3); for (let i = 1; i < N.length; i += 3) N[i] = 127;
    g.setAttribute('normal', new THREE.BufferAttribute(N, 3, true));
    g.setIndex(this.index(level));
    g.boundingBox = new THREE.Box3(new THREE.Vector3(c.x - CS / 2, c.lo, c.z - CS / 2), new THREE.Vector3(c.x + CS / 2, c.hi, c.z + CS / 2));
    g.boundingSphere = g.boundingBox.getBoundingSphere(new THREE.Sphere());
    return (c.geo[level] = g);
  }

  /** Choose detail for every chunk from the nearest camera; builds at most a few per frame. */
  update(cams, budget = 1) {
    const S = this.lodScale; let left = budget;
    for (const c of this.chunks) {
      let d = 1e9;
      for (const p of cams) { const dx = Math.max(0, Math.abs(p.x - c.x) - CS / 2), dz = Math.max(0, Math.abs(p.z - c.z) - CS / 2), dy = Math.max(0, p.y - c.hi); d = Math.min(d, Math.hypot(dx, dy, dz)); }
      c.dist = d;
      const want = d < 260 * S ? 0 : d < 1000 * S ? 1 : d < 2400 * S ? 2 : d < 4600 * S ? 3 : 4;
      if (want === c.lod) continue;
      if (!c.geo[want]) { if (left <= 0) continue; left--; this.build(c, want); }
      c.lod = want; c.mesh.geometry = c.geo[want];
    }
  }

  /** Bilinear ground height; the sea floor counts as ground. */
  at(x, z) {
    const u = clamp((x + HALF) / CELL, 0, HN - 1.001), v = clamp((z + HALF) / CELL, 0, HN - 1.001);
    const i = u | 0, j = v | 0, a = u - i, b = v - j, k = j * HN + i, h = this.h;
    return (h[k] * (1 - a) + h[k + 1] * a) * (1 - b) + (h[k + HN] * (1 - a) + h[k + HN + 1] * a) * b;
  }
  normal(x, z, out) { const e = CELL; return out.set(this.at(x - e, z) - this.at(x + e, z), 2 * e, this.at(x, z - e) - this.at(x, z + e)).normalize(); }
  slope(x, z) { const e = CELL; return Math.hypot(this.at(x + e, z) - this.at(x - e, z), this.at(x, z + e) - this.at(x, z - e)) / (2 * e); }
  cellIndex(x, z) { return clamp(Math.round((z + HALF) / CELL), 0, HN - 1) * HN + clamp(Math.round((x + HALF) / CELL), 0, HN - 1); }

  // --- mountain shadows: for every map point, the height below which it is in shade
  initShade() {
    this.shadeRT = new THREE.WebGLRenderTarget(1024, 1024, { type: THREE.HalfFloatType, format: THREE.RedFormat, depthBuffer: false });
    U.uShadeTex.value = this.shadeRT.texture; this.shadeDir = new THREE.Vector3();
    this.shadeMat = new THREE.ShaderMaterial({
      uniforms: { uHeight: U.uHeight, uD: { value: new THREE.Vector3() } }, depthTest: false, depthWrite: false,
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: `varying vec2 vUv; uniform sampler2D uHeight; uniform vec3 uD;
void main(){ float H = -200.0, t = 14.0; vec2 dir = uD.xz / max(length(uD.xz), 0.001); float tn = uD.y / max(length(uD.xz), 0.001);
  for (int i = 0; i < 72; i++) { vec2 q = vUv + dir * t / ${WORLD.toFixed(1)}; if (q.x < 0.0 || q.x > 1.0 || q.y < 0.0 || q.y > 1.0) break;
    H = max(H, texture2D(uHeight, q).r - t * tn); t *= 1.075; if (t * tn > 1300.0) break; }
  gl_FragColor = vec4(H, 0.0, 0.0, 1.0); }`,
    });
    this.shadeScene = new THREE.Scene(); this.shadeScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.shadeMat));
    this.shadeCam = new THREE.Camera();
  }
  updateShade(force) {
    const d = U.uLightDir.value; if (!force && this.shadeDir.dot(d) > 0.99996) return;
    this.shadeDir.copy(d); this.shadeMat.uniforms.uD.value.copy(d);
    const r = this.renderer, old = r.getRenderTarget(); r.setRenderTarget(this.shadeRT); r.render(this.shadeScene, this.shadeCam); r.setRenderTarget(old);
  }
}

function groundMaterial() {
  return patch(new THREE.MeshStandardMaterial({ roughness: 0.96, metalness: 0 }), {
    key: 'ground',
    uniforms: { uGround: U.uGround, uNormalMap: U.uNormalMap, uDetailN: U.uDetailN },
    fPars: `uniform sampler2D uGround, uNormalMap, uDetailN; float gRock, gSlope, gNear; vec4 gN;
vec3 triN(vec3 p, vec3 n, float s) { vec3 b = pow(abs(n), vec3(5.0)); b /= b.x + b.y + b.z;
  vec2 x = texture2D(uDetailN, p.zy * s).ba * 2.0 - 1.0, y = texture2D(uDetailN, p.xz * s).ba * 2.0 - 1.0, z = texture2D(uDetailN, p.xy * s).ba * 2.0 - 1.0;
  return vec3(0.0, x.y, x.x) * b.x + vec3(y.x, 0.0, y.y) * b.y + vec3(z.x, z.y, 0.0) * b.z; }
float triD(vec3 p, vec3 n, float s) { vec3 b = pow(abs(n), vec3(5.0)); b /= b.x + b.y + b.z;
  return texture2D(uDetail, p.zy * s).g * b.x + texture2D(uDetail, p.xz * s).g * b.y + texture2D(uDetail, p.xy * s).g * b.z; }`,
    fColor: `
  float gd = distance(vWP, cameraPosition); gNear = smoothstep(420.0, 60.0, gd); float mid = smoothstep(2600.0, 500.0, gd);
  vec2 guv = vWP.xz / ${WORLD.toFixed(1)} + 0.5;
  // Warp the lookup a little so the painted map never shows its pixels.
  vec4 dA = texture2D(uDetail, vWP.xz / 61.0), dB = texture2D(uDetail, vWP.xz / 9.0);
  vec2 warp = (vec2(dA.r, dB.r) - 0.5) * 0.0011 * mid;
  vec4 paintC = texture2D(uGround, guv + warp); gRock = paintC.a;
  gN = texture2D(uNormalMap, guv); gSlope = gN.a * 2.55;
  vec3 bn = vec3(gN.x * 2.0 - 1.0, 0.0, gN.y * 2.0 - 1.0); bn.y = sqrt(max(0.05, 1.0 - dot(bn, bn)));
  vec3 base = paintC.rgb;
  float lum = dot(base, vec3(0.3, 0.6, 0.1)), snowy = smoothstep(0.62, 0.8, lum) * (1.0 - gRock);
  float rockT = mix(triD(vWP, bn, 1.0 / 46.0), triD(vWP, bn, 1.0 / 11.0), 0.45 * gNear);
  float rk = gRock * (1.0 - snowy);
  base *= mix(1.0, 0.45 + rockT * 0.95, rk * mix(0.55, 1.0, mid));
  float turf = (dA.r - 0.5) * 0.55 + (dB.r - 0.5) * 0.5 * gNear + (texture2D(uDetail, vWP.xz / 2.3).b - 0.5) * 0.55 * smoothstep(120.0, 10.0, gd);
  base *= 1.0 + turf * (1.0 - rk) * mix(0.85, 0.12, snowy);
  base *= 0.8 + 0.42 * texture2D(uDetail, vWP.xz / 890.0).a;
  base *= 0.52 + 0.8 * gN.b;                                     // baked occlusion
  float shoreWet = smoothstep(1.5, 0.2, vWP.y + (dB.r - 0.5) * 0.7);
  base *= mix(1.0, 0.72, max(shoreWet, uWet * 0.55));
  diffuseColor.rgb = base;`,
    fNormal: `
  vec3 wn = bn;
  vec2 tn = (texture2D(uDetailN, vWP.xz / 7.0).rg * 2.0 - 1.0) * gNear * 0.45 + (texture2D(uDetailN, vWP.xz / 53.0).rg * 2.0 - 1.0) * 0.4 * mid;
  wn += vec3(tn.x, 0.0, tn.y) * (1.0 - rk) * mix(1.0, 0.45, snowy);
  wn += (triN(vWP, bn, 1.0 / 42.0) * 0.95 * mid + triN(vWP, bn, 1.0 / 10.0) * 0.6 * gNear) * rk;
  wn = normalize(wn);
  normal = normalize((viewMatrix * vec4(wn, 0.0)).xyz);
  roughnessFactor = mix(0.97, 0.45, max(shoreWet * 0.8, uWet * 0.5 * (1.0 - rk * 0.4)));
  roughnessFactor = mix(roughnessFactor, 0.62, snowy);`,
    fOut: `
  // Sunlit snow glitters.
  float gl = texture2D(uDetail, vWP.xz / 1.7).b; vec3 hv = normalize(uLightDir + normalize(cameraPosition - vWP));
  outgoingLight += uSunCol * snowy * swSun * smoothstep(0.93, 0.97, fract(gl * 7.0 + dot(hv, vec3(9.0, 13.0, 7.0)))) * smoothstep(90.0, 15.0, gd) * 0.22;`,
  });
}
