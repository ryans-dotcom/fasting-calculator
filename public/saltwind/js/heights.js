// Pure functions describing the ground: height and painted colour at any point.
// Runs inside the terrain workers, so nothing here may touch the DOM or three.js.
import { noise, fbm, ridged, clamp, sat, lerp, smooth, distToPath, hash2 } from './math.js';
import { ISLES, ISLETS, PADS, ROADS, CANYON, GLACIER, CRATER, I } from './layout.js';

const smin = (a, b, k) => { const h = sat(0.5 + (0.5 * (b - a)) / k); return lerp(b, a, h) - k * h * (1 - h); };
const smax = (a, b, k) => -smin(-a, -b, k);

/** Seabed and beach profile from the signed distance to the coast (positive is inland). */
function shore(s, beach = 34) {
  if (s < 0) { const x = -s / 430; return -46 * (x * x) / (x * x + 0.3) - 0.9 * sat(-s / 22); }
  return 2.6 * smooth(0, beach, s);
}

/** Rounded steps, used for mesas and rice terraces. `sharp` 0..1 sets how vertical the risers are. */
function steps(h, size, sharp) {
  const k = h / size, f = Math.floor(k), t = k - f;
  const w = lerp(0.5, 0.06, sharp);
  return (f + smooth(0.5 - w, 0.5 + w, t)) * size;
}

const coast = (lx, lz, R, seed, w1 = 0.2, w2 = 90, w3 = 26) => {
  const d = Math.hypot(lx, lz);
  const edge = R * (1 + w1 * noise(lx / R * 1.35 + seed, lz / R * 1.35 - seed) + w1 * 0.55 * noise(lx / R * 3.1 - seed, lz / R * 3.1 + seed));
  return edge - d + w2 * noise(lx / 330 + seed, lz / 330) + w3 * noise(lx / 95, lz / 95 + seed);
};

const SHAPES = {
  pellin(lx, lz) {
    let s = coast(lx, lz, 1270, 3.1, 0.34, 120, 30);
    s = smin(s, Math.hypot(lx - 860, lz - 760) - 330, 150);            // harbour bay
    s = smax(s, 165 - Math.hypot((lx - 1230) * 0.75, lz + 40), 160);  // the lighthouse point
    s = smin(s, Math.hypot(lx + 1230, lz + 260) - 210, 120);           // west cove
    let h = shore(s);
    if (s > 0) {
      const a = smooth(20, 520, s);
      const roll = Math.pow(0.5 + 0.5 * fbm(lx / 760 + 4, lz / 760, 5), 1.7);
      const ridge = Math.exp(-(((lx + 120) / 720) ** 2) - ((lz + 640 + lx * 0.16) / 260) ** 2);
      h += a * (roll * 128 + ridge * 96 + fbm(lx / 120, lz / 120, 3) * 5);
      const bluff = smooth(0.1, 0.5, noise(lx / 420 + 40, lz / 420));
      h += bluff * smooth(8, 42, s) * 17;                              // sea cliffs on some coasts
    }
    return [h, s];
  },

  ember(lx, lz) {
    const s = coast(lx, lz, 1230, 8.7, 0.26, 100);
    const d = Math.hypot(lx, lz);
    let h = shore(s, 44);
    if (s > 0) {
      const t = sat(1 - d / 1330);
      const ang = Math.atan2(lz, lx);
      const gully = ridged(Math.cos(ang) * 3.2 + d / 900, Math.sin(ang) * 3.2 - d / 900, 4);
      const cone = Math.pow(t, 2.15) * 905;
      h += smooth(0, 160, s) * (cone + (gully - 0.45) * 95 * smooth(0, 0.28, t) * smooth(210, 380, d) + fbm(lx / 90, lz / 90, 4) * 9);
      const { r, rim, floor } = CRATER;
      if (d < r * 1.7) {
        const rimH = rim + 26 * noise(ang * 1.7, 3) + 10 * noise(lx / 30, lz / 30);
        const outer = lerp(rimH, h, smooth(r, r * 1.7, d));
        const bowl = lerp(floor, rimH, Math.pow(smooth(r * 0.42, r, d), 0.8));
        h = d < r ? bowl : outer;
      }
      // A small sister cone on the south-east flank.
      const e = Math.hypot(lx - 620, lz - 520);
      if (e < 270) h = smax(h, 215 - e * 0.95 - 95 * Math.exp(-((e / 46) ** 2)), 30);
    }
    return [h, s];
  },

  frost(lx, lz) {
    const s = coast(lx, lz, 1540, 14.2, 0.34, 170, 40);
    let h = shore(s, 20);
    if (s > 0) {
      const wx = lx + 130 * noise(lx / 520, lz / 520 + 9), wz = lz + 130 * noise(lx / 520 + 5, lz / 520);
      const r = ridged(wx / 860 + 2.3, wz / 860 + 7.7, 6);
      const mass = smooth(60, 1150, s + 220 * noise(lx / 700, lz / 700 + 30));
      h += smooth(0, 90, s) * (26 + 22 * fbm(lx / 210, lz / 210, 4)) + mass * (r * 760 + 60);
      const horn = Math.hypot(lx - 60, (lz + 420) * 1.15);             // the Old Tooth
      h += 390 * Math.exp(-((horn / 230) ** 2)) * (0.75 + 0.5 * r);
      const horn2 = Math.hypot(lx + 640, lz + 240);
      h += 210 * Math.exp(-((horn2 / 190) ** 2));
      const o = {};
      const g = distToPath(lx + ISLES[I.frost].x, lz + ISLES[I.frost].z, GLACIER, o);
      if (g < 330) h = lerp(lerp(430, 98, Math.pow(o.along, 0.75)) + g * 0.1, h, smooth(70, 330, g));
    }
    return [h, s];
  },

  rusk(lx, lz) {
    let s = coast(lx, lz, 1230, 21.4, 0.3, 140, 32);
    let h = shore(s, 60);
    if (s > 0) {
      const a = smooth(30, 420, s);
      const n = 0.5 + 0.5 * fbm(lx / 640 + 11, lz / 640 - 4, 5, 0.46);
      const raw = a * (Math.pow(n, 1.15) * 360 + 10);
      const mesa = steps(raw + 8 * noise(lx / 60, lz / 60), 78, 0.74);
      h += lerp(raw, mesa, 0.9) + a * fbm(lx / 70, lz / 70, 3) * 4;
      // Hoodoo field on the southern flats.
      const hx = lx - 420, hz = lz - 250;
      if (hx * hx + hz * hz < 200 * 200) h += 0;
    }
    const X = lx + ISLES[I.rusk].x, Z = lz + ISLES[I.rusk].z;
    const c = distToPath(X, Z, CANYON);
    if (c < 190 && h > -7) {
      const w = 34 + 9 * noise(X / 120, Z / 120);
      const wall = smooth(w, w + 34, c + 6 * noise(X / 22, Z / 22));
      const bench = smooth(w + 34, w + 120, c);
      h = lerp(-6.5, Math.min(h, lerp(Math.max(74, h * 0.72), h, bench)), wall);
    }
    return [h, s];
  },

  glass(lx, lz) {
    let s = coast(lx, lz, 860, 31.9, 0.2, 60, 10);
    s = smax(s, 130 - Math.hypot(lx + 620, lz + 250), 80);
    let h = shore(s, 12) * 1.5;
    if (s > 0) h += smooth(20, 240, s) * (7 + 9 * fbm(lx / 300, lz / 300, 3));
    return [h, s];
  },

  lantern(lx, lz) {
    const s = coast(lx, lz, 990, 42.6, 0.36, 130, 30);
    let h = shore(s);
    if (s > 0) {
      const a = smooth(20, 520, s);
      const n = 0.5 + 0.5 * fbm(lx / 520 + 7, lz / 520 + 3, 4, 0.45);
      const dome = Math.exp(-((Math.hypot(lx - 120, lz + 100) / 470) ** 2));
      const raw = a * (n * 120 + dome * 150);
      h += lerp(raw, steps(raw, 8.5, 0.62), smooth(12, 34, raw));
    }
    return [h, s];
  },

  ringlet(lx, lz) {
    const d = Math.hypot(lx, lz), ang = Math.atan2(lz, lx);
    let s = 46 + 26 * noise(Math.cos(ang) * 2 + 3, Math.sin(ang) * 2) - Math.abs(d - 400 - 34 * noise(Math.cos(ang) * 1.4, Math.sin(ang) * 1.4 + 8));
    s = Math.min(s, 26 * (Math.abs(ang - 0.6) - 0.14) * 9);            // the way in for boats
    let h = shore(s, 26);
    if (s > 0) h += smooth(10, 40, s) * 1.6;
    else if (d < 400) h = Math.max(h, -4.6 + 1.6 * fbm(lx / 60, lz / 60, 3));
    return [h, s];
  },
};
const FN = ISLES.map((i) => SHAPES[i.id]);

const padW = (p, x, z) => {
  const c = Math.cos(p.rot), s = Math.sin(p.rot), dx = x - p.x, dz = z - p.z;
  // Local "length" axis points along heading rot (0 = north).
  const u = Math.abs(dx * c + dz * s) - p.hw, v = Math.abs(dx * s - dz * c) - p.hl;
  const d = Math.hypot(Math.max(u, 0), Math.max(v, 0));
  return d >= p.b ? 0 : (1 - smooth(0, p.b, d)) * (p.k || 1);
};

/** Ground height at a world position. `o` receives the island index and coast distance. */
export function height(x, z, o) {
  let h = -46 + 7 * noise(x / 900, z / 900) , isl = I.islet, sd = -1e3;
  for (let i = 0; i < FN.length; i++) {
    const f = FN[i]; if (!f) continue;
    const S = ISLES[i], lx = x - S.x, lz = z - S.z, lim = S.R * 1.35 + 560;
    if (lx > lim || lx < -lim || lz > lim || lz < -lim) continue;
    const [hi, s] = f(lx, lz);
    if (hi > h) { h = hi; isl = i; sd = s; }
  }
  for (const [ix, iz, r, top] of ISLETS) {
    const lx = x - ix, lz = z - iz, d = Math.hypot(lx, lz);
    if (d > r + 480) continue;
    const s = r * (1 + 0.26 * noise(lx / r * 1.4 + ix, lz / r * 1.4)) - d + 9 * noise(lx / 26, lz / 26 + iz);
    let hi = shore(s, 24);
    if (s > 0) hi += top > 25
      ? Math.pow(smooth(0, r * 0.62, s), 0.5) * top * (0.78 + 0.3 * noise(lx / 24 + 9, lz / 24)) + 3 * noise(lx / 11, lz / 11)
      : smooth(8, r * 0.8, s) * top + sat(s / 20) * noise(lx / 30, lz / 30);
    if (hi > h) { h = hi; isl = I.islet; sd = s; }
  }
  if (h > -12) for (const p of PADS) { const w = padW(p, x, z); if (w > 0) h = lerp(h, p.h, w); }
  if (o) { o.isl = isl; o.s = sd; }
  return h;
}

// --- painted ground colour ---------------------------------------------------
const C = (hex) => [(hex >> 16) / 255, ((hex >> 8) & 255) / 255, (hex & 255) / 255];
const mix = (a, b, t, o) => { o[0] = lerp(a[0], b[0], t); o[1] = lerp(a[1], b[1], t); o[2] = lerp(a[2], b[2], t); return o; };
const K = {
  grassA: C(0x7e9a48), grassB: C(0xa9b660), grassC: C(0x5d8040), moor: C(0xa39a5c),
  sand: C(0xe8d3a0), sandWet: C(0xb89d6c), rock: C(0x8b8478), rockD: C(0x5f5a52), chalk: C(0xd9d3c2),
  jungle: C(0x4c7038), jungleB: C(0x7a9448), basalt: C(0x3b3433), ash: C(0x55494a), rust: C(0x7a4230), sulphur: C(0xb5a14a), black: C(0x34323a),
  pine: C(0x667848), tundra: C(0x96935f), slate: C(0x878b94), slateD: C(0x666b76), snow: C(0xf0f5fb), snowB: C(0xd5e3f2), pebble: C(0x9b9a94),
  rsand: C(0xdb9f64), rtop: C(0xc9854c), sage: C(0x93935c),
  pave: C(0xa8a49b), lawn: C(0x86a355),
  moss: C(0x88a34c), mossB: C(0xb0bd66), bank: C(0x6c7f45), paddy: C(0x7fa9a0), petal: C(0xe6a9b9),
  sea: C(0xd9cc9c), reef: C(0x4f7f62), weed: C(0x5d7a55), coral: C(0xc98a76),
  road: C(0xb9a27c),
};
const STRATA = [0xa5492c, 0xc96a3b, 0xe09a62, 0xb7552f, 0xd98149, 0xefc08c, 0xa84e33, 0xcd7443, 0x8f4029, 0xe3a673].map(C);
const FIELDS = [0xd9b65c, 0x7fa644, 0x9c80b4, 0x9a7748, 0xe2c874, 0x5f9040, 0xb7bd58, 0xcf9d45].map(C);

const tmp = [0, 0, 0];
/**
 * Paint one ground sample. Writes rgb (sRGB 0..1) and rockiness to `c`;
 * returns how thickly plants may grow there (0..1).
 */
export function paint(x, z, h, slope, o, c) {
  const n1 = fbm(x / 190, z / 190, 3), n2 = noise(x / 37, z / 37), n3 = noise(x / 13, z / 13);
  const isl = ISLES[o.isl].id;
  let rock = 0, grow = 0;
  if (h < 0.3) {                                                        // seabed, visible through clear water
    mix(K.sea, K.sandWet, sat(0.3 + n2 * 0.4), c);
    const reef = smooth(0.12, 0.45, fbm(x / 70 + 31, z / 70, 4)) * smooth(-1.6, -3.4, h);
    mix(c, n3 > 0.1 ? K.coral : K.reef, reef * 0.85, c);
    mix(c, K.weed, smooth(0.1, 0.5, noise(x / 120 + 9, z / 120)) * smooth(-3, -9, h) * 0.6, c);
    if (isl === 'ember') mix(c, K.black, 0.72, c);
    if (isl === 'frost') mix(c, K.pebble, 0.6, c);
    if (isl === 'rusk') mix(c, K.rsand, 0.55, c);
    c[3] = reef * 0.5;
    return 0;
  }
  const beachTop = 3.1 + n2 * 0.9;
  switch (isl) {
    case 'pellin': {
      mix(K.grassA, K.grassB, sat(0.5 + n1 * 1.1 + n3 * 0.15), c);
      mix(c, K.grassC, sat(-n1 * 0.8 + 0.1) * 0.6, c);
      mix(c, K.moor, smooth(105, 180, h) * 0.6, c);
      grow = smooth(-0.05, 0.4, fbm(x / 260 + 60, z / 260, 3)) * 0.9 + 0.04;
      // Patchwork of fields between the airstrip and the town.
      const fw = smooth(0, 1, 1.35 - Math.hypot((x + 40) / 560, (z - 960) / 420)) * smooth(0.2, 0.1, slope) * smooth(5, 9, h);
      if (fw > 0.35) {
        const cs = 0.93, sn = 0.36, u = (x * cs + z * sn) / 118 + 0.12 * noise(x / 90, z / 90), v = (-x * sn + z * cs) / 86 + 0.12 * noise(x / 90 + 7, z / 90);
        const iu = Math.floor(u), iv = Math.floor(v), k = hash2(iu, iv), e = Math.min(u - iu, 1 - u + iu, (v - iv) * 0.73, (1 - v + iv) * 0.73);
        const col = FIELDS[Math.floor(k * FIELDS.length)];
        const row = 0.93 + 0.1 * Math.sin((k > 0.5 ? u * 118 : v * 86) * 0.9);
        mix(c, [col[0] * row, col[1] * row, col[2] * row], sat((fw - 0.35) * 4), c);
        const hedge = smooth(0.06, 0.02, e); mix(c, K.grassC, hedge * 0.8, c);
        grow = hedge * 0.55 * (k > 0.35 ? 1 : 0.2);
      }
      rock = smooth(0.62, 0.95, slope + n2 * 0.1);
      mix(c, mix(K.chalk, K.rock, sat(0.5 + n2), tmp), rock, c);
      break;
    }
    case 'ember': {
      const g = smooth(300, 120, h + n1 * 130);
      mix(K.ash, K.basalt, sat(0.5 + n2 + n1), c);
      mix(c, K.rust, smooth(0.05, 0.5, n1 + n3 * 0.2) * 0.8, c);
      mix(c, mix(K.jungle, K.jungleB, sat(0.5 + n2 * 0.9), tmp), g, c);
      const cr = Math.hypot(x - CRATER.x, z - CRATER.z);
      if (cr < 420) { mix(c, K.sulphur, smooth(0.15, 0.5, noise(x / 45, z / 45)) * smooth(420, 240, cr) * 0.7, c); mix(c, K.black, smooth(190, 140, cr) * 0.75, c); }
      rock = Math.max(smooth(0.7, 1.1, slope), 1 - g) * 0.9;
      mix(c, K.basalt, smooth(0.75, 1.15, slope) * 0.75, c);
      grow = g * 0.95 * smooth(1, 0.6, slope);
      break;
    }
    case 'frost': {
      const line = 118 + n1 * 90 + n2 * 14;
      mix(K.pine, K.tundra, sat(0.4 + n1 * 1.3 + n3 * 0.2), c);
      rock = smooth(0.6, 0.95, slope + n3 * 0.1);
      mix(c, mix(K.slate, K.slateD, sat(0.5 + n2), tmp), rock, c);
      const sn = smooth(line - 26, line + 34, h) * smooth(2.1 + n3 * 0.35, 1.15, slope);
      mix(c, mix(K.snow, K.snowB, sat(0.3 + n2 * 0.6), tmp), sn, c);
      rock *= 1 - sn;
      if (x > -1900 && x < -1300 && z > -3400 && z < -2540) {
        const g = distToPath(x, z, GLACIER), cre = smooth(0.25, 0.05, Math.abs(Math.sin(z / 13 + 2.2 * noise(x / 40, z / 40))));
        const gw = smooth(105, 60, g + 10 * n2);
        mix(c, mix(K.snow, [0.52, 0.76, 0.9], cre * 0.8, tmp), gw, c); rock *= 1 - gw;
      }
      grow = smooth(-0.1, 0.3, fbm(x / 230 + 3, z / 230 + 70, 3)) * smooth(330, 210, h) * smooth(0.85, 0.5, slope);
      break;
    }
    case 'rusk': {
      mix(K.rsand, K.rtop, sat(0.5 + n1 + n3 * 0.2), c);
      mix(c, K.sage, smooth(0.15, 0.5, noise(x / 55 + 3, z / 55)) * 0.45, c);
      rock = smooth(0.42, 0.8, slope);
      const b = (h + 7 * noise(x / 160, z / 160) + 2 * n3) / 11.5, bi = Math.floor(b), bt = smooth(0.35, 0.65, b - bi);
      const A = STRATA[((bi % 10) + 10) % 10], B = STRATA[(((bi + 1) % 10) + 10) % 10];
      mix(c, mix(A, B, bt, tmp), sat(rock + 0.1), c);
      grow = 0.16 * smooth(0.5, 0.25, slope);
      break;
    }
    case 'glass': {
      mix(K.lawn, K.grassB, sat(0.5 + n1), c);
      const pw = smooth(1.02, 0.96, Math.max(Math.abs(x - 2790) / 430, Math.abs(z - 2880) / 470));
      const park = smooth(1.05, 0.95, Math.max(Math.abs(x - 2960) / 95, Math.abs(z - 2960) / 130));
      mix(c, K.pave, pw * (1 - park) * 0.92, c);
      grow = pw > 0.5 ? park * 0.5 : 0.5;
      rock = smooth(0.7, 1, slope); mix(c, K.rock, rock, c);
      break;
    }
    case 'lantern': {
      mix(K.moss, K.mossB, sat(0.5 + n1 + n3 * 0.25), c);
      const flat = smooth(0.22, 0.08, slope) * smooth(14, 24, h);
      mix(c, K.paddy, flat * smooth(0.02, 0.2, noise(x / 85 + 50, z / 85)) * 0.85, c);
      mix(c, K.bank, smooth(0.35, 0.75, slope) * 0.85, c);
      const grove = smooth(-0.02, 0.32, fbm(x / 210 + 15, z / 210, 3));
      mix(c, K.petal, grove * smooth(0.05, 0.4, n2 + 0.2) * 0.5, c);
      rock = smooth(1.1, 1.6, slope); mix(c, K.rock, rock, c);
      grow = grove * 0.95 * smooth(0.95, 0.5, slope);
      break;
    }
    default: {
      mix(K.grassB, K.grassA, sat(0.5 + n2), c);
      rock = smooth(0.7, 1.1, slope); mix(c, K.rock, rock, c);
      if (z < -3900) { mix(c, K.slate, 0.5, c); mix(c, K.snow, smooth(30, 60, h) * smooth(1.1, 0.6, slope), c); }
      if (x < -3600) mix(c, K.rtop, 0.7, c);
      grow = 0.62 * smooth(0.9, 0.5, slope);
    }
  }
  // Beaches, wet sand and wave-cut rock.
  const beach = smooth(beachTop + 1.2, beachTop - 0.4, h) * (1 - rock * 0.8);
  if (beach > 0) {
    const s = isl === 'ember' ? K.black : isl === 'frost' ? K.pebble : isl === 'rusk' ? K.rsand : K.sand;
    mix(c, s, beach, c); mix(c, [s[0] * 0.66, s[1] * 0.64, s[2] * 0.6], smooth(1.1, 0.35, h) * 0.85, c);
    grow *= 1 - beach * (isl === 'islet' || isl === 'ringlet' ? 0.45 : 0.9);
  }
  // Roads, and clear ground around anything built.
  for (const r of ROADS) {
    const p = r.pts;
    if (x < Math.min(p[0][0], p[p.length - 1][0]) - 260 || x > Math.max(p[0][0], p[p.length - 1][0]) + 260) continue;
    const d = distToPath(x, z, p);
    if (d < 34) { mix(c, K.road, smooth(r.w + 3, r.w - 2, d + n3 * 1.6) * 0.5, c); grow *= smooth(r.w + 3, r.w + 14, d); }
  }
  for (const p of PADS) {
    const w = padW(p, x, z);
    if (w > 0.72 && p.id !== 'mill' && p.id !== 'tarn') grow = 0;
    if (p.id === 'frozenlake' && w > 0) {
      const q = Math.hypot((x - p.x) / 128, (z - p.z) / 158) + 0.1 * noise(x / 60, z / 60);
      mix(c, K.snow, smooth(1.35, 1.1, q), c);
      mix(c, [0.66, 0.82, 0.9], smooth(1.02, 0.97, q) * (0.75 + 0.25 * n2), c);
      if (q < 1.15) { rock = 0; grow = 0; }
    }
    if (p.id === 'froststrip' && w > 0.9) mix(c, K.snow, 0.85, c);
    if (p.id === 'frostvillage') mix(c, K.snow, w * smooth(-0.3, 0.3, n1 + n2 * 0.4) * 0.8, c);
  }
  c[3] = clamp(rock, 0, 1);
  return clamp(grow, 0, 1);
}

/** Bake rows z0..z1 of the world grid: heights, normals, colour, plant density and island ids. */
export function bakeBand(HN, CELL, HALF, z0, z1) {
  const rows = z1 - z0, W = HN;
  const ext = new Float32Array(W * (rows + 2)), ids = new Uint8Array(W * rows), sd = new Float32Array(W * rows);
  const o = { isl: 0, s: 0 };
  for (let j = -1; j <= rows; j++) {
    const z = (z0 + j) * CELL - HALF;
    for (let i = 0; i < W; i++) {
      ext[(j + 1) * W + i] = height(i * CELL - HALF, z, o);
      if (j >= 0 && j < rows) { ids[j * W + i] = o.isl; sd[j * W + i] = o.s; }
    }
  }
  const h = ext.slice(W, W * (rows + 1));
  const nrm = new Uint8Array(W * rows * 4), col = new Uint8Array(W * rows * 4), grow = new Uint8Array(W * rows);
  const c = [0, 0, 0, 0];
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < W; i++) {
      const k = (j + 1) * W + i, q = j * W + i;
      const l = ext[i ? k - 1 : k], r = ext[i < W - 1 ? k + 1 : k], u = ext[k - W], d = ext[k + W];
      const gx = (r - l) / (2 * CELL), gz = (d - u) / (2 * CELL);
      const inv = 1 / Math.hypot(gx, 1, gz);
      // Curvature stands in for ambient occlusion: valleys darken, crests brighten.
      const cv = (l + r + u + d - 4 * ext[k]) / CELL;
      nrm[q * 4] = 127.5 + 127.5 * -gx * inv; nrm[q * 4 + 1] = 127.5 + 127.5 * -gz * inv;
      nrm[q * 4 + 2] = clamp(150 - cv * 70, 0, 255); nrm[q * 4 + 3] = clamp(Math.hypot(gx, gz) * 100, 0, 255);
      const hh = ext[k];
      if (hh < -30) { col[q * 4] = 60; col[q * 4 + 1] = 90; col[q * 4 + 2] = 90; col[q * 4 + 3] = 0; continue; }
      o.isl = ids[q]; o.s = sd[q];
      grow[q] = 255 * paint(i * CELL - HALF, (z0 + j) * CELL - HALF, hh, Math.hypot(gx, gz), o, c);
      col[q * 4] = 255 * c[0]; col[q * 4 + 1] = 255 * c[1]; col[q * 4 + 2] = 255 * c[2]; col[q * 4 + 3] = 255 * c[3];
    }
  }
  return { z0, z1, h, nrm, col, grow, ids };
}
