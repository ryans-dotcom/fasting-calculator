// Procedural PBR textures and the shared material set. Nothing is downloaded:
// every surface is synthesised from tileable noise at start-up.
import { THREE, noise, fbm, hash, clamp, smooth, lerp } from './util.js';

export const U = {
  uTime: { value: 0 }, uSunView: { value: new THREE.Vector3() }, uSunDir: { value: new THREE.Vector3(0, 1, 0) }, uSunCol: { value: new THREE.Color() },
  uSunAmt: { value: .6 }, uWind: { value: 1 }, uNoise: { value: null },
};

function bake(n, fn, scale = 1, srgb = true) {
  const c = new Uint8Array(n * n * 4), H = new Float32Array(n * n), N = new Uint8Array(n * n * 4);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const i = y * n + x, r = fn(x / n, y / n); H[i] = r[3]; for (let k = 0; k < 3; k++) c[i * 4 + k] = clamp(r[k]) * 255; c[i * 4 + 3] = clamp(r[4] ?? r[3]) * 255;
  }
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const i = y * n + x, dx = (H[y * n + (x + 1) % n] - H[y * n + (x + n - 1) % n]) * scale * n / 64, dy = (H[((y + 1) % n) * n + x] - H[((y + n - 1) % n) * n + x]) * scale * n / 64;
    const l = Math.hypot(dx, dy, 1); N[i * 4] = (-dx / l * .5 + .5) * 255; N[i * 4 + 1] = (-dy / l * .5 + .5) * 255; N[i * 4 + 2] = (1 / l * .5 + .5) * 255; N[i * 4 + 3] = 255;
  }
  const mk = (d, s) => { const t = new THREE.DataTexture(d, n, n, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; if (s) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t; };
  return { map: mk(c, srgb), normal: mk(N, false) };
}
const g3 = (v, h, a) => [v, v, v, h, a];

function voronoi(u, v, n, s) { // returns distance to edge and cell id
  const x = u * n, y = v * n, xi = Math.floor(x), yi = Math.floor(y); let a = 9, b = 9, id = 0;
  for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) {
    const cx = ((xi + i) % n + n) % n, cy = ((yi + j) % n + n) % n, d = Math.hypot(xi + i + .15 + .7 * hash(cx, cy, s) - x, yi + j + .15 + .7 * hash(cx, cy, s + 1) - y);
    if (d < a) { b = a; a = d; id = hash(cx, cy, s + 2); } else if (d < b) b = d;
  }
  return [b - a, id];
}
const PAVE = {
  cobble: (u, v) => { const [e, id] = voronoi(u, v, 9, 3), k = smooth(.02, .16, e), n = fbm(u * 24, v * 24, 3, 24, 5); return g3(lerp(.34, .62 + id * .25, k) * (.82 + n * .3), k * (.7 + .3 * n) * .5, k); },
  brick: (u, v) => {
    const N = 8, x = u * N, y = v * N, xi = Math.floor(x), yi = Math.floor(y), w = ((xi - yi) % 4 + 4) % 4; // herringbone
    let lx, ly, id; if (w < 2) { lx = (x - xi + w) / 2; ly = y - yi; id = hash((xi - w + N) % N, yi, 1); lx = Math.min(lx, 1 - lx) * 2; ly = Math.min(ly, 1 - ly); }
    else { const q = 3 - w; ly = (y - yi + q) / 2; lx = x - xi; id = hash(xi + 50, (yi - q + N) % N, 1); ly = Math.min(ly, 1 - ly) * 2; lx = Math.min(lx, 1 - lx); }
    const k = smooth(.02, .09, Math.min(lx, ly)), n = fbm(u * 32, v * 32, 3, 32, 5); return g3(lerp(.36, .6 + id * .28, k) * (.8 + n * .35), k * .4 + n * .1, k);
  },
  slab: (u, v) => { const N = 4, r = Math.floor(v * N), x = u * N + (r % 2) * .5, id = hash(Math.floor(x) % N, r, 2), fx = x % 1, fy = (v * N) % 1, e = Math.min(fx, 1 - fx, fy, 1 - fy), k = smooth(.008, .035, e), n = fbm(u * 20, v * 20, 4, 20, 5); return g3(lerp(.35, .68 + id * .18, k) * (.78 + n * .4), k * .35 + n * .12, k); },
  plank: (u, v) => { const N = 10, r = Math.floor(v * N), fy = (v * N) % 1, id = hash(r, 0, 4), k = smooth(.02, .08, Math.min(fy, 1 - fy)), n = fbm(u * 4 + id * 4, v * 80, 3, 0, 5) * smooth(0, .1, Math.min(u, 1 - u)) + .5 * (1 - smooth(0, .1, Math.min(u, 1 - u))); return g3(lerp(.2, .55 + id * .25, k) * (.65 + n * .6), k * .4 + n * .15, k); },
};

let T;
export function textures() {
  if (T) return T;
  T = {};
  const n4 = new Uint8Array(256 * 256 * 4);
  for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) { const i = (y * 256 + x) * 4, u = x / 256, v = y / 256; n4[i] = fbm(u * 4, v * 4, 6, 4, 1) * 255; n4[i + 1] = fbm(u * 8, v * 8, 5, 8, 9) * 255; n4[i + 2] = fbm(u * 16, v * 16, 4, 16, 19) * 255; n4[i + 3] = hash(x, y, 7) * 255; }
  const nt = new THREE.DataTexture(n4, 256, 256, THREE.RGBAFormat); nt.wrapS = nt.wrapT = THREE.RepeatWrapping; nt.magFilter = THREE.LinearFilter; nt.minFilter = THREE.LinearMipmapLinearFilter; nt.generateMipmaps = true; nt.needsUpdate = true; T.noise = U.uNoise.value = nt;
  T.ground = bake(512, (u, v) => { const a = fbm(u * 8, v * 8, 5, 8, 2), b = noise(u * 128, v * 64, 128, 3), c = noise(u * 64, v * 128, 128, 4), s = Math.max(b, c); return g3(.45 + a * .35 + s * .28, a * .4 + s * .35); }, 1.6);
  T.rock = bake(512, (u, v) => { const a = fbm(u * 5, v * 5, 6, 5, 6), r = 1 - Math.abs(fbm(u * 4, v * 8, 5, 4, 12) * 2 - 1); return g3(.3 + a * .5 + r * .22, a * .8 + r * r * .5); }, 2.2);
  T.wood = bake(512, (u, v) => { const g = noise(u * 64, v * 4, 64, 8) * .5 + noise(u * 128, v * 8, 128, 9) * .5, w = Math.sin((u * 12 + fbm(u * 4, v * 2, 3, 4, 11) * 2) * 6.283) * .5 + .5; return g3(.62 + g * .3 + w * .12, g * .4 + w * .15); }, .7);
  T.fine = bake(256, (u, v) => { const a = fbm(u * 8, v * 8, 5, 8, 22), h = hash(u * 256 | 0, v * 256 | 0, 5); return g3(.84 + a * .2, a * .3 + h * .05); }, .5);
  T.grime = bake(256, (u, v) => { const a = fbm(u * 6, v * 6, 5, 6, 31), s = noise(u * 128, v * 6, 128, 14); return g3(.5 + a * .55 + s * .12, a); }, .3, false);
  return T;
}
export const pave = kind => bake(512, PAVE[kind], 1.5);

// Patch a built-in material: sun-tinted aerial fog plus optional GLSL hooks.
export function patch(m, key, o = {}) {
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U, o.uniforms);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime,uWind;uniform sampler2D uNoise;\n' + (o.vpars || ''));
    for (const [k, v] of Object.entries(o.v || {})) s.vertexShader = s.vertexShader.replace(`#include <${k}>`, v);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uTime,uSunAmt;uniform vec3 uSunView,uSunCol,uSunDir;uniform sampler2D uNoise;\n' + (o.fpars || ''));
    for (const [k, v] of Object.entries(o.f || {})) s.fragmentShader = s.fragmentShader.replace(`#include <${k}>`, v);
    s.fragmentShader = s.fragmentShader.replace('#include <fog_fragment>', `
    #ifdef USE_FOG
      float fD=vFogDepth*fogDensity; float fF=1.-exp(-fD*fD-fD*.35);
      float fS=pow(max(dot(normalize(-vViewPosition),uSunView),0.),6.);
      gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(fogColor,uSunCol,fS*uSunAmt),fF);
    #endif`);
  };
  m.customProgramCacheKey = () => key; return m;
}

export function materials() {
  const t = textures(), std = (k, o) => patch(new THREE.MeshStandardMaterial({ vertexColors: true, ...o }), k), phy = (k, o) => patch(new THREE.MeshPhysicalMaterial({ vertexColors: true, ...o }), k);
  return {
    paint: phy('paint', { roughness: .55, roughnessMap: t.grime.map, metalness: 0, clearcoat: .7, clearcoatRoughness: .18 }),
    metal: std('metal', { roughness: .55, roughnessMap: t.grime.map, metalness: .92 }),
    wood: std('wood', { map: t.wood.map, normalMap: t.wood.normal, roughness: .82 }),
    matte: std('matte', { map: t.fine.map, normalMap: t.fine.normal, roughness: .85 }),
    stone: std('stone', { map: t.rock.map, normalMap: t.rock.normal, roughness: .92 }),
    fabric: patch(new THREE.MeshStandardMaterial({ vertexColors: true, map: t.fine.map, roughness: .9, side: THREE.DoubleSide }), 'fabric'),
    glow: new THREE.MeshBasicMaterial({ vertexColors: true }),
    glass: phy('glass', { roughness: .06, metalness: 0, transparent: true, opacity: .28, depthWrite: false, side: THREE.DoubleSide }),
  };
}
