// Every texture in the game is generated here at load: there are no image files.
import * as THREE from '../vendor/three.module.min.js';
import { tileNoise, sat, smooth, clamp, Rng, TAU } from './math.js';

const tfbm = (u, v, per, oct, seed, gain = 0.5) => {
  let a = 1, s = 0, n = 0, p = per;
  for (let i = 0; i < oct; i++) { s += a * tileNoise(u * p, v * p, p, seed + i * 13); n += a; a *= gain; p *= 2; }
  return s / n;
};
const tridge = (u, v, per, oct, seed) => {
  let a = 1, s = 0, n = 0, p = per;
  for (let i = 0; i < oct; i++) { const k = 1 - Math.abs(tileNoise(u * p, v * p, p, seed + i * 13)); s += a * k * k; n += a; a *= 0.5; p *= 2; }
  return s / n;
};

function dataTex(data, size, { repeat = true, srgb = false, aniso = 8 } = {}) {
  const t = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  t.wrapS = t.wrapT = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true; t.anisotropy = aniso;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.needsUpdate = true;
  return t;
}

const normalsInto = (h, S, scale, out, off) => {
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const l = h[y * S + ((x + S - 1) % S)], r = h[y * S + ((x + 1) % S)];
    const u = h[((y + S - 1) % S) * S + x], d = h[((y + 1) % S) * S + x];
    const gx = (l - r) * scale, gy = (u - d) * scale, i = 1 / Math.hypot(gx, gy, 1);
    out[(y * S + x) * 4 + off] = 127.5 + 127.5 * gx * i;
    out[(y * S + x) * 4 + off + 1] = 127.5 + 127.5 * gy * i;
  }
};

/** R: soft fbm, G: cracked rock, B: fine grain, A: broad blotches. Plus matching normals. */
export function groundTextures(S = 512) {
  const a = new Uint8Array(S * S * 4), n = new Uint8Array(S * S * 4);
  const hs = new Float32Array(S * S), hr = new Float32Array(S * S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const u = x / S, v = y / S, i = y * S + x;
    const soft = tfbm(u, v, 8, 5, 3, 0.6), rock = tridge(u, v, 5, 5, 41), grain = tfbm(u, v, 64, 2, 91), broad = tfbm(u, v, 3, 3, 120);
    hs[i] = soft + grain * 0.35; hr[i] = rock * 1.6 + grain * 0.08;
    a[i * 4] = clamp(128 + 127 * soft * 1.5, 0, 255); a[i * 4 + 1] = clamp(rock * 300 - 40, 0, 255);
    a[i * 4 + 2] = clamp(128 + 127 * grain * 1.3, 0, 255); a[i * 4 + 3] = clamp(128 + 127 * broad * 1.5, 0, 255);
  }
  normalsInto(hs, S, 5, n, 0); normalsInto(hr, S, 7, n, 2);
  return { detail: dataTex(a, S), detailN: dataTex(n, S) };
}

/** Water: RG small-ripple normal, B foam cells, A height. */
export function waterTexture(S = 512) {
  const h = new Float32Array(S * S), d = new Uint8Array(S * S * 4), rng = Rng(77), waves = [];
  for (let i = 0; i < 34; i++) {
    const kx = rng.int(-13, 13), ky = rng.int(-13, 13), k = Math.hypot(kx, ky); if (k < 2) continue;
    waves.push([kx * TAU / S, ky * TAU / S, rng() * TAU, 1 / Math.pow(k, 1.1)]);
  }
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    let s = 0; for (const w of waves) s += w[3] * Math.pow(0.5 + 0.5 * Math.sin(x * w[0] + y * w[1] + w[2]), 2);
    h[y * S + x] = s * 0.55 + 0.5 * tfbm(x / S, y / S, 12, 4, 7);
  }
  normalsInto(h, S, 2.6, d, 0);
  // Worley cells make convincing foam lace.
  const cells = 26, pts = Array.from({ length: cells * cells }, () => [rng(), rng()]);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const u = x / S * cells, v = y / S * cells, iu = Math.floor(u), iv = Math.floor(v); let f1 = 9, f2 = 9;
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
      const p = pts[((iv + j + cells) % cells) * cells + ((iu + i + cells) % cells)];
      const q = Math.hypot(iu + i + p[0] - u, iv + j + p[1] - v);
      if (q < f1) { f2 = f1; f1 = q; } else if (q < f2) f2 = q;
    }
    const k = y * S + x;
    d[k * 4 + 2] = 255 * sat(1 - (f2 - f1) * 2.6);
    d[k * 4 + 3] = 255 * sat(0.5 + 0.35 * tfbm(x / S, y / S, 5, 4, 200));
  }
  return dataTex(d, S);
}

/** Four cauliflower cloud puffs in a 2x2 atlas: RGB is a normal, A is density. */
export function puffTexture(S = 512) {
  const d = new Uint8Array(S * S * 4), H = S / 2, rng = Rng(5);
  for (let q = 0; q < 4; q++) {
    const ox = (q & 1) * H, oy = (q >> 1) * H, blobs = [];
    for (let i = 0; i < 26; i++) { const a = rng() * TAU, r = Math.sqrt(rng()) * 0.5; blobs.push([Math.cos(a) * r, Math.sin(a) * r * 0.85, rng.range(0.16, 0.4) * (1.15 - r)]); }
    const h = new Float32Array(H * H), al = new Float32Array(H * H);
    for (let y = 0; y < H; y++) for (let x = 0; x < H; x++) {
      const u = (x + 0.5) / H * 2 - 1, v = (y + 0.5) / H * 2 - 1, i = y * H + x;
      const w1 = tfbm(x / H, y / H, 5, 5, q * 31, 0.62), w2 = tfbm(x / H, y / H, 5, 5, q * 31 + 9, 0.62);
      const wu = u + 0.13 * w1, wv = v + 0.13 * w2; let m = 0;
      // Soft-union of blobs, so lobes flow into one another like vapour.
      for (const b of blobs) { const e = 1 - ((wu - b[0]) ** 2 + (wv - b[1]) ** 2) / (b[2] * b[2] * 1.7); if (e > 0) m += e * e * b[2] * 1.5; }
      m = m / (1 + m * 0.55);
      const curl = tridge(x / H, y / H, 4, 4, q * 17 + 3) - 0.5;
      h[i] = Math.sqrt(m) * 0.72 + curl * 0.09 * sat(m * 4);
      al[i] = smooth(0.03, 0.5, m + 0.2 * w1 * sat(m * 5) + 0.1 * curl) * smooth(1, 0.62, Math.hypot(u, v));
    }
    for (let y = 0; y < H; y++) for (let x = 0; x < H; x++) {
      const i = y * H + x, k = ((oy + y) * S + ox + x) * 4;
      const gx = (h[Math.max(i - 2, y * H)] - h[Math.min(i + 2, y * H + H - 1)]) * H * 0.2, gy = (h[Math.max(i - 2 * H, x)] - h[Math.min(i + 2 * H, (H - 1) * H + x)]) * H * 0.2;
      const u = (x + 0.5) / H * 2 - 1, v = (y + 0.5) / H * 2 - 1;
      const nx = gx * 0.5 + u * 0.95, ny = gy * 0.5 + v * 0.95, inv = 1 / Math.hypot(nx, ny, 0.8);
      d[k] = 127.5 + 127.5 * nx * inv; d[k + 1] = 127.5 + 127.5 * ny * inv; d[k + 2] = 127.5 + 127.5 * 0.8 * inv; d[k + 3] = 255 * al[i];
    }
  }
  return dataTex(d, S, { repeat: false, aniso: 4 });
}

/** Soft particle sprites in a 2x2 atlas: glow, smoke, spark-ring, droplet. */
export function spriteTexture(S = 256) {
  const d = new Uint8Array(S * S * 4), H = S / 2;
  for (let q = 0; q < 4; q++) for (let y = 0; y < H; y++) for (let x = 0; x < H; x++) {
    const u = (x + 0.5) / H * 2 - 1, v = (y + 0.5) / H * 2 - 1, r = Math.hypot(u, v); let a;
    if (q === 0) a = Math.pow(sat(1 - r), 2.2);
    else if (q === 1) a = sat(1 - r) * sat(0.62 + 0.75 * tfbm(x / H, y / H, 4, 4, 8)) * 1.2;
    else if (q === 2) a = smooth(0.2, 0.05, Math.abs(r - 0.72)) * 0.9 + 0.12 * sat(1 - r);
    else a = smooth(1, 0.75, r) * (0.55 + 0.45 * sat(v * 0.7 + 0.5));
    const k = ((q >> 1) * H + y) * S * 4 + ((q & 1) * H + x) * 4;
    d[k] = d[k + 1] = d[k + 2] = 255; d[k + 3] = 255 * sat(a * smooth(1, 0.93, r));
  }
  return dataTex(d, S, { repeat: false, aniso: 1 });
}
