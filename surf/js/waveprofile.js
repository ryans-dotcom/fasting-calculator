// Cross-section model of a breaking wave.
//
// Everything is in units of the local face height (H = 1) with sea level at y = 0.
//   f : horizontal distance towards the shore, measured from the crest
//   y : height
//   u : position along the water surface, 0 = far behind the wave, 1 = flat water in front
//   T : age of the section in units of sqrt(H/g). T < 0 is unbroken shoulder, T = 0 is the
//       instant the lip pitches, the lip lands at about T = 1.4, the tube shuts near T = 4.5,
//       and everything after that is whitewater.
//
// The thrown lip is a ballistic sheet (f = v a, y = y0 - a^2 / 2), which is what makes the
// barrel opening the right shape when the section peels along the wave.
//
// The same tables drive the vertex shader and the physics, so the surfer always rides exactly
// the surface that is drawn.

export const NU = 208;          // samples along the surface
export const NT = 176;          // samples along the breaking stage
export const T_MIN = -16, T_MAX = 30;
const T0 = 1.4, TK = 1.2;
const Q_LO = Math.asinh((T_MIN - T0) / TK), Q_HI = Math.asinh((T_MAX - T0) / TK);
export const STAGE = { T0, TK, Q_LO, Q_SPAN: Q_HI - Q_LO };

export const stageToQ = (T) => Math.min(1, Math.max(0, (Math.asinh((T - T0) / TK) - Q_LO) / (Q_HI - Q_LO)));
export const qToStage = (q) => T0 + TK * Math.sinh(Q_LO + q * (Q_HI - Q_LO));

// Named positions on the surface.
export const U = { BACK: 0.24, CREST: 0.32, TIP: 0.46, CEIL: 0.58, WALL: 0.72, TROUGH: 0.88 };
const UKNOTS = [0, 0.06, 0.12, 0.18, 0.24, 0.30, 0.34, 0.38, 0.42, 0.46, 0.50, 0.54, 0.58, 0.63, 0.68, 0.73, 0.78, 0.83, 0.88, 0.93, 1];

const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

// Face nodes, ceiling -> flat water in front. [T, crest height, 9 points]
const HOLLOW = [
  [-16, 0.30, [[.30, .29], [.70, .25], [1.10, .19], [1.50, .13], [1.95, .06], [2.4, .01], [2.9, -.02], [3.5, -.02], [4.4, 0]]],
  [-8, 0.46, [[.18, .45], [.45, .41], [.78, .32], [1.12, .22], [1.5, .11], [1.9, .02], [2.35, -.03], [3.0, -.03], [4.2, 0]]],
  [-4, 0.64, [[.11, .62], [.30, .56], [.55, .45], [.84, .30], [1.15, .145], [1.5, .02], [1.9, -.05], [2.6, -.04], [4.0, 0]]],
  [-2, 0.79, [[.075, .76], [.19, .69], [.345, .54], [.55, .355], [.80, .165], [1.12, .02], [1.52, -.07], [2.3, -.055], [3.8, 0]]],
  [-1, 0.87, [[.055, .835], [.125, .755], [.215, .59], [.355, .38], [.56, .17], [.86, .01], [1.28, -.085], [2.1, -.065], [3.7, 0]]],
  [0, 0.90, [[.055, .85], [.055, .75], [.065, .58], [.135, .36], [.31, .135], [.62, -.02], [1.08, -.10], [1.95, -.075], [3.6, 0]]],
  [0.7, 0.905, [[.085, .805], [-.03, .72], [-.075, .54], [-.02, .32], [.165, .11], [.49, -.03], [.96, -.10], [1.9, -.075], [3.6, 0]]],
  [1.4, 0.90, [[.075, .785], [-.075, .69], [-.145, .50], [-.095, .28], [.09, .08], [.43, -.05], [.92, -.10], [1.9, -.07], [3.6, 0]]],
  [2.6, 0.88, [[.05, .755], [-.105, .655], [-.175, .465], [-.125, .25], [.06, .06], [.41, -.06], [.90, -.10], [1.9, -.06], [3.6, 0]]],
  [3.7, 0.83, [[.07, .68], [-.075, .58], [-.145, .41], [-.095, .215], [.08, .045], [.42, -.06], [.92, -.09], [1.9, -.05], [3.6, 0]]],
  [5.0, 0.72, [[.18, .36], [.06, .31], [.0, .22], [.05, .11], [.22, .01], [.55, -.06], [1.15, -.075], [2.0, -.04], [3.6, 0]]],
  [6.5, 0.62, [[.32, .10], [.22, .08], [.16, .04], [.22, -.01], [.44, -.05], [.85, -.08], [1.42, -.05], [2.1, -.03], [3.6, 0]]],
  [12, 0.46, [[.32, .04], [.22, .03], [.16, .0], [.22, -.03], [.44, -.05], [.85, -.07], [1.42, -.04], [2.1, -.02], [3.6, 0]]],
  [30, 0.36, [[.32, .02], [.22, .01], [.16, -.01], [.22, -.03], [.44, -.05], [.85, -.06], [1.42, -.03], [2.1, -.01], [3.6, 0]]],
];
const MELLOW = [
  [-16, 0.28, HOLLOW[0][2]],
  [-8, 0.42, [[.20, .41], [.50, .37], [.86, .285], [1.24, .19], [1.62, .10], [2.0, .02], [2.45, -.02], [3.1, -.02], [4.2, 0]]],
  [-4, 0.60, [[.13, .58], [.35, .515], [.63, .405], [.95, .265], [1.28, .125], [1.62, .015], [2.05, -.04], [2.75, -.03], [4.0, 0]]],
  [-2, 0.76, [[.10, .73], [.26, .645], [.46, .495], [.70, .315], [.98, .14], [1.32, .01], [1.75, -.055], [2.5, -.04], [3.8, 0]]],
  [-1, 0.84, [[.085, .80], [.205, .71], [.36, .545], [.555, .345], [.80, .155], [1.12, .005], [1.55, -.065], [2.35, -.045], [3.7, 0]]],
  [0, 0.88, [[.08, .83], [.17, .73], [.30, .55], [.47, .345], [.70, .15], [1.02, .0], [1.45, -.07], [2.25, -.05], [3.6, 0]]],
  [1.4, 0.86, [[.09, .79], [.18, .68], [.31, .51], [.48, .32], [.72, .135], [1.04, -.005], [1.46, -.07], [2.25, -.045], [3.6, 0]]],
  [2.6, 0.82, [[.10, .70], [.19, .59], [.32, .44], [.50, .27], [.75, .105], [1.08, -.01], [1.5, -.065], [2.25, -.04], [3.6, 0]]],
  [3.7, 0.77, [[.14, .56], [.22, .46], [.34, .34], [.52, .20], [.78, .07], [1.12, -.02], [1.55, -.06], [2.3, -.035], [3.6, 0]]],
  [5.0, 0.68, [[.22, .28], [.24, .24], [.30, .17], [.42, .09], [.62, .01], [.98, -.045], [1.5, -.055], [2.2, -.03], [3.6, 0]]],
  [6.5, 0.60, HOLLOW[11][2]],
  [12, 0.46, HOLLOW[12][2]],
  [30, 0.36, HOLLOW[13][2]],
];

// Monotone-ish cubic through the keyed stages.
function keyed(keys, T, pick) {
  let i = 0;
  while (i < keys.length - 2 && T > keys[i + 1][0]) i++;
  const k1 = keys[i], k2 = keys[i + 1], k0 = keys[Math.max(0, i - 1)], k3 = keys[Math.min(keys.length - 1, i + 2)];
  const h = k2[0] - k1[0], t = clamp((T - k1[0]) / h, 0, 1);
  const p1 = pick(k1), p2 = pick(k2);
  const m1 = i > 0 ? (p2 - pick(k0)) / (k2[0] - k0[0]) * h : 0;
  const m2 = i < keys.length - 2 ? (pick(k3) - p1) / (k3[0] - k1[0]) * h : 0;
  const lim = 3 * Math.abs(p2 - p1);
  const t2 = t * t, t3 = t2 * t;
  return (2 * t3 - 3 * t2 + 1) * p1 + (t3 - 2 * t2 + t) * clamp(m1, -lim, lim) + (-2 * t3 + 3 * t2) * p2 + (t3 - t2) * clamp(m2, -lim, lim);
}

const LAND = 1.42;

function nodesFor(kind, T) {
  const keys = kind ? HOLLOW : MELLOW;
  const yc = keyed(keys, T, (k) => k[1]);
  const face = [];
  for (let i = 0; i < 9; i++) face.push([keyed(keys, T, (k) => k[2][i][0]), keyed(keys, T, (k) => k[2][i][1])]);
  const n = new Array(21), foam = new Array(21).fill(0);

  // Back of the wave: broad on the shoulder, tighter at the peak, a long low hump behind a bore.
  const wide = lerp(1, 1.7, smooth(-1, -12, T)), old = smooth(4, 8, T);
  const bf = [-6.5, -3.4, -2.0, -1.15, -0.6], by = [0, .07, .23, .46, .71];
  for (let i = 0; i < 5; i++) n[i] = [bf[i] * wide, by[i] * yc * lerp(1, 0.8, old)];

  // Crest arc used before the lip exists.
  const c = face[0], cw = lerp(1, 2.2, smooth(-1, -10, T));
  const arc = [[-.27, .91], [-.17, .96], [-.09, .988], [-.03, .999], [.012, 1]].map(([f, y]) => [f * cw, y * yc]);
  arc.push([lerp(arc[4][0], c[0], .4), lerp(yc, c[1], .22)], [lerp(arc[4][0], c[0], .75), lerp(yc, c[1], .62)]);

  let lip;
  const a = clamp(T, 0, LAND);
  if (kind) {
    const v = 0.93, th = lerp(.105, .085, smooth(1, 3, T));
    const top = (s) => [v * s, yc + .06 * s - s * s / 2];
    const under = (s, k) => { const p = top(s), nx = s - .06, ny = v, l = Math.hypot(nx, ny); return [p[0] - nx / l * k, p[1] - ny / l * k]; };
    lip = [[-.25, yc * .925], top(0.02 * a), top(.36 * a), top(.70 * a), top(a), under(.74 * a, th * .55), under(.38 * a, th)];
  } else {
    // Crumbling lip: the roller slides down the face and piles up.
    const p = smooth(0, 3.4, T), pts = [face[0], face[1], face[2], face[3], face[4], face[5]];
    const on = (s) => { const x = clamp(s, 0, 4.999), i = x | 0; return [lerp(pts[i][0], pts[i + 1][0], x - i), lerp(pts[i][1], pts[i + 1][1], x - i)]; };
    const e = p * 4.8, b = .11 * smooth(0, .8, T);
    const off = (s, k) => { const q = on(s); return [q[0] + k * .75, q[1] + k * .8]; };
    lip = [[-.25, yc * .93], [-.05, yc], off(e * .3, b), off(e * .7, b * 1.15), off(e, b * .55), on(e * .72), on(e * .36)];
    lip[1] = [lerp(-.05, .02, p), yc]; 
  }
  const born = smooth(0, .55, T);
  for (let i = 0; i < 7; i++) n[5 + i] = [lerp(arc[i][0], lip[i][0], born), lerp(arc[i][1], lip[i][1], born)];
  for (let i = 0; i < 9; i++) n[12 + i] = face[i];

  // Tube collapse: the outside of the lip becomes the face of a bore, the inside is swallowed.
  const col = smooth(3.7, 6.3, T);
  if (col > 0) {
    const adv = lerp(1.18, 1.42, smooth(4, 9, T));
    const bore = [[-.42, .93], [-.12, 1.0], [.30, .965], [.80 * adv / 1.2, .66], [adv, -.09 / yc], [.75, .12], [.48, .14]];
    for (let i = 0; i < 7; i++) n[5 + i] = [lerp(n[5 + i][0], bore[i][0], col), lerp(n[5 + i][1], bore[i][1] * yc, col)];
  }

  // Foam coverage per node.
  const hollowAge = kind ? 0 : 1.2;
  const A = T + hollowAge;
  const feather = smooth(-1.1, .3, T);
  foam[6] = .12 * feather; foam[7] = .22 * feather; foam[8] = .42 * feather; foam[9] = .55 * feather;
  foam[10] = .30 * feather * (1 - .4 * smooth(.5, 1.4, T)); foam[11] = .06 * feather;
  const turb = smooth(kind ? 1.5 : .2, kind ? 4.2 : 2.4, T);
  for (const i of [6, 7, 8]) foam[i] = lerp(foam[i], 1, turb);
  foam[9] = lerp(foam[9], 1, smooth(kind ? .9 : .1, kind ? 1.6 : .9, T));
  foam[5] = smooth(kind ? 2.6 : 1.0, kind ? 5 : 3, T);
  foam[4] = .95 * smooth(kind ? 3.4 : 1.8, 6, T); foam[3] = .85 * smooth(4, 8, T); foam[2] = .68 * smooth(5, 10, T); foam[1] = .5 * smooth(7, 14, T); foam[0] = .35 * smooth(9, 18, T);
  const inside = smooth(kind ? 3.0 : 1.6, kind ? 4.8 : 3.6, T);
  for (let i = 12; i < 17; i++) foam[i] = inside;
  foam[10] = lerp(foam[10], 1, inside); foam[11] = lerp(foam[11], 1, inside);
  const splash = smooth(kind ? 1.15 : 2.4, kind ? 2.6 : 4.4, A);
  foam[17] = .55 * splash * (kind ? smooth(2.2, 4, T) : 1); foam[18] = .78 * splash * (kind ? smooth(1.6, 3, T) : 1); foam[19] = .42 * splash;
  return { n, foam };
}

const catmull = (p0, p1, p2, p3, u0, u1, u2, u3, u) => {
  const h = u2 - u1, t = (u - u1) / h, m1 = (p2 - p0) / (u2 - u0) * h, m2 = (p3 - p1) / (u3 - u1) * h, t2 = t * t, t3 = t2 * t;
  return (2 * t3 - 3 * t2 + 1) * p1 + (t3 - 2 * t2 + t) * m1 + (-2 * t3 + 3 * t2) * p2 + (t3 - t2) * m2;
};

/** Builds the tables. Layout: [kind][stage][u] -> f, y, foam, s (unrolled distance along the surface). */
export function buildProfile() {
  const data = new Float32Array(NU * NT * 2 * 4);
  for (let kind = 0; kind < 2; kind++) {
    const rows = [];
    for (let j = 0; j < NT; j++) {
      const { n, foam } = nodesFor(kind, qToStage(j / (NT - 1)));
      const row = new Float32Array(NU * 3);
      let k = 0;
      for (let i = 0; i < NU; i++) {
        const u = i / (NU - 1);
        while (k < 19 && u > UKNOTS[k + 1]) k++;
        const a = Math.max(0, k - 1), d = Math.min(20, k + 2);
        const u0 = k ? UKNOTS[a] : -UKNOTS[1], u3 = k < 19 ? UKNOTS[d] : 2 - UKNOTS[19];
        for (let c = 0; c < 2; c++) {
          const p1 = n[k][c], p2 = n[k + 1][c], p0 = k ? n[a][c] : 2 * p1 - p2, p3 = k < 19 ? n[d][c] : 2 * p2 - p1;
          row[i * 3 + c] = catmull(p0, p1, p2, p3, u0, UKNOTS[k], UKNOTS[k + 1], u3, u);
        }
        row[i * 3 + 2] = clamp(lerp(foam[k], foam[k + 1], (u - UKNOTS[k]) / (UKNOTS[k + 1] - UKNOTS[k])), 0, 1);
      }
      // One light pass along u rounds the spline knots without shrinking the lip.
      const src = row.slice();
      for (let pass = 0; pass < 2; pass++) {
        const s = pass ? row.slice() : src;
        for (let i = 1; i < NU - 1; i++) for (let c = 0; c < 3; c++) row[i * 3 + c] = s[i * 3 + c] * .5 + (s[i * 3 + c - 3] + s[i * 3 + c + 3]) * .25;
      }
      rows.push(row);
    }
    // Smooth across stages too, so keyed poses never show as creases along the wave.
    for (let j = 0; j < NT; j++) {
      const a = rows[Math.max(0, j - 1)], b = rows[j], c = rows[Math.min(NT - 1, j + 1)];
      const o = (kind * NT + j) * NU * 4;
      for (let i = 0; i < NU; i++) for (let k = 0; k < 3; k++) data[o + i * 4 + k] = b[i * 3 + k] * .5 + (a[i * 3 + k] + c[i * 3 + k]) * .25;
      // Unrolled coordinate: equals f on the flat in front, keeps growing up the face, and is
      // eased back to f behind the wave so foam trails stay put in the world.
      let s = data[o + (NU - 1) * 4];
      data[o + (NU - 1) * 4 + 3] = s;
      for (let i = NU - 2; i >= 0; i--) {
        const p = o + i * 4;
        s -= Math.hypot(data[p] - data[p + 4], data[p + 1] - data[p + 5]);
        data[p + 3] = s;
      }
      const iTip = Math.round(U.TIP * (NU - 1)), extra = data[o + iTip * 4] - data[o + iTip * 4 + 3];
      for (let i = 0; i < iTip; i++) { const p = o + i * 4, w = smooth(0, 1, i / iTip); data[p + 3] = data[p] - extra * w * w; }
    }
  }
  return data;
}

/**
 * How light reaches each point of the section, for a sun direction already projected on to the
 * section plane (sf towards shore, sy up, m = length lost by the projection).
 * Output per texel: sun visibility, sky visibility, water thickness towards the sun, water
 * thickness along a level line of sight through the wave.
 */
export function buildLight(profile, sf, sy, m) {
  const NUL = 104, NTL = 88, out = new Float32Array(NUL * NTL * 2 * 4);
  const px = new Float32Array(NUL), py = new Float32Array(NUL);
  const cast = (x, y, dx, dy, skip, startsInAir) => {
    // Collect crossings with the surface polyline, then add up the stretches inside the water.
    const hits = [];
    for (let k = 0; k < NUL - 1; k++) {
      if (Math.abs(k + .5 - skip) < 1.6) continue;
      const ex = px[k + 1] - px[k], ey = py[k + 1] - py[k], den = dx * ey - dy * ex;
      if (Math.abs(den) < 1e-9) continue;
      const rx = px[k] - x, ry = py[k] - y, t = (rx * ey - ry * ex) / den, w = (rx * dy - ry * dx) / den;
      if (t > 1e-4 && w >= 0 && w < 1) hits.push(t);
    }
    hits.sort((a, b) => a - b);
    let wet = 0, inside = !startsInAir, at = 0;
    for (const t of hits) { if (inside) wet += t - at; at = t; inside = !inside; }
    if (inside && dy < 0) wet += 4;
    return { wet, blocked: startsInAir ? hits.length > 0 : true, first: hits.length ? hits[0] : 99 };
  };
  const sl = Math.hypot(sf, sy) || 1, dx = sf / sl, dy = sy / sl;
  for (let kind = 0; kind < 2; kind++) for (let j = 0; j < NTL; j++) {
    const row = (kind * NT + Math.round(j / (NTL - 1) * (NT - 1))) * NU * 4;
    for (let i = 0; i < NUL; i++) { const p = row + Math.round(i / (NUL - 1) * (NU - 1)) * 4; px[i] = profile[p]; py[i] = profile[p + 1]; }
    for (let i = 0; i < NUL; i++) {
      const a = Math.max(0, i - 1), b = Math.min(NUL - 1, i + 1);
      const tx = px[b] - px[a], ty = py[b] - py[a], tl = Math.hypot(tx, ty) || 1, nx = -ty / tl, ny = tx / tl;
      const o = ((kind * NTL + j) * NUL + i) * 4, x = px[i] + nx * .004, y = py[i] + ny * .004;
      const lit = nx * dx + ny * dy;
      const r = cast(x, y, dx, dy, i, lit > 0);
      let sky = 0, w = 0;
      for (let k = 0; k < 20; k++) {
        const ang = Math.PI * (k + .5) / 20, qx = Math.cos(ang), qy = Math.sin(ang), c = nx * qx + ny * qy;
        if (c <= 0) continue;
        const h = cast(x, y, qx, qy, i, true);
        sky += c * (h.blocked ? Math.exp(-h.wet * 5) * .55 : 1); w += c;
      }
      // Water in the way when you look through the wave from the beach side.
      let vx = -.955, vy = .296; if (nx * vx + ny * vy > 0) { vx = -vx; vy = -vy; }
      const seg = cast(x, y, vx, vy, i, false), thin = vy < 0 && seg.first > 90 ? 6 : seg.first;
      out[o] = lit > 0 ? (r.blocked ? 0 : 1) : 0;
      out[o + 1] = w > 0 ? sky / w * lerp(.45, 1, clamp(w / 5, 0, 1)) : .3;
      out[o + 2] = Math.min(6, r.wet / Math.max(.25, m));
      out[o + 3] = Math.min(6, thin);
    }
  }
  // Soften so shadow edges in the tube read as penumbra, not texels.
  for (let pass = 0; pass < 2; pass++) {
    const s = out.slice();
    for (let kind = 0; kind < 2; kind++) for (let j = 0; j < NTL; j++) for (let i = 0; i < NUL; i++) for (let k = 0; k < 4; k++) {
      let v = 0, n = 0;
      for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) {
        const jj = j + b, ii = i + a; if (jj < 0 || ii < 0 || jj >= NTL || ii >= NUL) continue;
        const g = (a ? 1 : 2) * (b ? 1 : 2); v += s[((kind * NTL + jj) * NUL + ii) * 4 + k] * g; n += g;
      }
      out[((kind * NTL + j) * NUL + i) * 4 + k] = v / n;
    }
  }
  return { data: out, width: NUL, height: NTL * 2, rows: NTL };
}
