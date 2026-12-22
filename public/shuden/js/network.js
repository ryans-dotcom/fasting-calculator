// The rail network: a compressed but geographically honest Tokyo.
// +x is east, +z is south, units are metres. Trains keep left, as in Japan.
import { clamp, lerp, smooth } from './util.js';

export const TRAIN_LEN = 121, PLATFORM = 142, GAUGE_OFF = 2.15, ZONE = 88, DS = 2.5, TUNNEL_CEIL = 5.6;

const J = {
  A: [-1350, -1200], B: [-300, -1700], C: [-1750, -620], D: [-1650, 130], E: [-1500, 740],
  F: [-1420, 1380], G: [-650, 1850], H: [200, 1520], I: [120, 830], J: [430, 290],
  K: [500, -300], L: [690, -860], M: [470, -1420], P: [-720, -720], Q: [-760, 130],
  R: [-600, 830], W: [-2400, 260], U: [1650, -1080], T: [1500, -260], V: [1560, 620], S: [1560, 1680],
};

// line -> colour used on maps, signs and the platform band
export const LINES = {
  loop: ['Loop Line', '環状線', '#8ec31f'], cross: ['Crosstown Line', '中央線', '#f15a22'], sky: ['Skytree Line', '東線', '#ffd400'],
  bay: ['Bay Line', '臨海線', '#00a7db'], metro: ['Metro Line', '地下鉄線', '#b28dcf'], west: ['West Line', '西線', '#e85298'],
};

// [from, to, line, station?, via points, options]
const L = [
  ['A', 'B', 'loop', ['Ikebukuro', '池袋', 'いけぶくろ'], [[-1130, -1500], [-650, -1700]]],
  ['A', 'C', 'loop', ['Takadanobaba', '高田馬場', 'たかだのばば'], []],
  ['C', 'D', 'loop', ['Shinjuku', '新宿', 'しんじゅく'], []],
  ['D', 'E', 'loop', ['Harajuku', '原宿', 'はらじゅく'], []],
  ['E', 'F', 'loop', ['Shibuya', '渋谷', 'しぶや'], []],
  ['F', 'G', 'loop', ['Meguro', '目黒', 'めぐろ'], [[-1210, 1720]]],
  ['G', 'H', 'loop', ['Shinagawa', '品川', 'しながわ'], [[-280, 1900]]],
  ['H', 'I', 'loop', ['Hamamatsucho', '浜松町', 'はままつちょう'], []],
  ['I', 'J', 'loop', ['Shimbashi', '新橋', 'しんばし'], []],
  ['J', 'K', 'loop', ['Tokyo', '東京', 'とうきょう'], []],
  ['K', 'L', 'loop', ['Akihabara', '秋葉原', 'あきはばら'], []],
  ['L', 'M', 'loop', ['Ueno', '上野', 'うえの'], []],
  ['M', 'B', 'loop', ['Nippori', '日暮里', 'にっぽり'], [[250, -1680]]],
  ['C', 'W', 'west', ['Nakano', '中野', 'なかの'], [[-2180, -480]]],
  ['W', 'F', 'west', ['Shimokitazawa', '下北沢', 'しもきたざわ'], [[-2330, 780], [-1930, 1180]]],
  ['D', 'W', 'west', null, []],
  ['A', 'P', 'cross', ['Mejiro', '目白', 'めじろ'], []],
  ['B', 'P', 'metro', ['Kagurazaka', '神楽坂', 'かぐらざか'], [[-420, -1200]]],
  ['P', 'K', 'cross', ['Iidabashi', '飯田橋', 'いいだばし'], [[-250, -740], [200, -440]]],
  ['P', 'Q', 'metro', ['Ichigaya', '市ヶ谷', 'いちがや'], []],
  ['D', 'Q', 'cross', ['Yotsuya', '四ツ谷', 'よつや'], []],
  ['Q', 'J', 'cross', ['Kasumigaseki', '霞ケ関', 'かすみがせき'], [[-330, 370], [130, 370]]],
  ['Q', 'R', 'metro', ['Akasaka', '赤坂', 'あかさか'], []],
  ['E', 'R', 'metro', ['Omotesando', '表参道', 'おもてさんどう'], [], { depth: -7.2 }],
  ['R', 'I', 'metro', ['Roppongi', '六本木', 'ろっぽんぎ'], []],
  ['R', 'G', 'metro', ['Hiroo', '広尾', 'ひろお'], []],
  ['L', 'U', 'sky', ['Asakusa', '浅草', 'あさくさ'], [], { at: 0.32 }],
  ['M', 'U', 'sky', ['Minami-Senju', '南千住', 'みなみせんじゅ'], [[850, -1560], [1370, -1430]], { at: 0.36 }],
  ['U', 'T', 'sky', ['Oshiage', '押上', 'おしあげ'], []],
  ['K', 'T', 'sky', ['Ryogoku', '両国', 'りょうごく'], [], { at: 0.62 }],
  ['T', 'V', 'bay', ['Kiba', '木場', 'きば'], []],
  ['J', 'V', 'bay', ['Tsukishima', '月島', 'つきしま'], [[1180, 430]], { at: 0.62 }],
  ['V', 'S', 'bay', ['Toyosu', '豊洲', 'とよす'], [], { at: 0.28 }],
  ['H', 'S', 'bay', ['Odaiba', 'お台場', 'おだいば'], [[620, 1420], [1080, 1720]], { at: 0.8, bridge: 25 }],
  ['S', 'T', 'bay', ['Shin-Kiba', '新木場', 'しんきば'], [[2080, 1390], [2180, 640], [2000, 40]], { at: 0.6 }],
];

const V = (x, y) => [x, y], sub = (a, b) => [a[0] - b[0], a[1] - b[1]], len = a => Math.hypot(a[0], a[1]);
const unit = a => { const l = len(a) || 1; return [a[0] / l, a[1] / l]; };

function fillet(pts, rmax) {
  // round every interior corner with a quadratic curve; straights stay straight
  const out = [pts[0]];
  for (let i = 1; i < pts.length - 1; i++) {
    const a = pts[i - 1], b = pts[i], c = pts[i + 1], u = unit(sub(a, b)), v = unit(sub(c, b));
    const cut = Math.min(rmax, len(sub(a, b)) * 0.49, len(sub(c, b)) * 0.49);
    const p = [b[0] + u[0] * cut, b[1] + u[1] * cut], q = [b[0] + v[0] * cut, b[1] + v[1] * cut];
    for (let k = 0; k <= 24; k++) { const t = k / 24, s = 1 - t; out.push([s * s * p[0] + 2 * s * t * b[0] + t * t * q[0], s * s * p[1] + 2 * s * t * b[1] + t * t * q[1]]); }
  }
  out.push(pts[pts.length - 1]);
  return out;
}
function resample(pts, ds) {
  const cum = [0];
  for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + len(sub(pts[i], pts[i - 1])));
  const total = cum[cum.length - 1], n = Math.max(2, Math.round(total / ds)), out = [];
  for (let i = 0, k = 0; i <= n; i++) {
    const s = total * i / n;
    while (k < cum.length - 2 && cum[k + 1] < s) k++;
    const t = clamp((s - cum[k]) / (cum[k + 1] - cum[k] || 1));
    out.push([lerp(pts[k][0], pts[k + 1][0], t), lerp(pts[k][1], pts[k + 1][1], t)]);
  }
  return { pts: out, total };
}
const alongAt = (pts, f) => { const r = resample(pts, 5), i = Math.round(f * (r.pts.length - 1)); return r.pts[clamp(i, 1, r.pts.length - 2)]; };

class Seg {
  constructor(kind, pts, ys) {
    this.kind = kind; this.next = [];
    const n = pts.length; this.n = n;
    this.p = new Float32Array(n * 3); this.t = new Float32Array(n * 3); this.s = new Float32Array(n);
    for (let i = 0; i < n; i++) { this.p[i * 3] = pts[i][0]; this.p[i * 3 + 1] = ys[i]; this.p[i * 3 + 2] = pts[i][1]; }
    for (let i = 1; i < n; i++) this.s[i] = this.s[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    this.len = this.s[n - 1];
    for (let i = 0; i < n; i++) {
      const a = Math.max(0, i - 1) * 3, b = Math.min(n - 1, i + 1) * 3;
      const d = [this.p[b] - this.p[a], this.p[b + 1] - this.p[a + 1], this.p[b + 2] - this.p[a + 2]], l = Math.hypot(...d);
      for (let k = 0; k < 3; k++) this.t[i * 3 + k] = d[k] / l;
    }
    // curve radius -> speed limit (m/s); generous, because this is a game
    this.limit = 36;
    if (kind === 'conn') {
      const h0 = Math.atan2(this.t[0], this.t[2]), h1 = Math.atan2(this.t[n * 3 - 3], this.t[n * 3 - 1]);
      let dh = h1 - h0; while (dh > Math.PI) dh -= 2 * Math.PI; while (dh < -Math.PI) dh += 2 * Math.PI;
      this.turn = dh;                                        // + = left (anticlockwise from above)
      const r = this.len / Math.max(0.02, Math.abs(dh));
      this.limit = clamp(Math.sqrt(r * 2.6), 15, 36);
    }
  }
  // writes position + tangent at distance s into o
  at(s, o) {
    s = clamp(s, 0, this.len);
    let i = Math.min(this.n - 2, Math.floor(s / this.len * (this.n - 1)));
    while (i > 0 && this.s[i] > s) i--; while (i < this.n - 2 && this.s[i + 1] < s) i++;
    const f = (s - this.s[i]) / (this.s[i + 1] - this.s[i]), a = i * 3, b = a + 3, p = this.p, t = this.t;
    o.x = lerp(p[a], p[b], f); o.y = lerp(p[a + 1], p[b + 1], f); o.z = lerp(p[a + 2], p[b + 2], f);
    o.tx = lerp(t[a], t[b], f); o.ty = lerp(t[a + 1], t[b + 1], f); o.tz = lerp(t[a + 2], t[b + 2], f);
    return o;
  }
}

function offsetPts(pts, off) {           // off > 0 -> to the left of travel
  return pts.map((p, i) => {
    const d = unit(sub(pts[Math.min(pts.length - 1, i + 1)], pts[Math.max(0, i - 1)]));
    return [p[0] + d[1] * off, p[1] - d[0] * off];
  });
}

export function buildNetwork() {
  const net = { junctions: {}, links: [], stations: [], segs: [], conns: [] };
  for (const k in J) net.junctions[k] = { id: k, x: J[k][0], z: J[k][1], links: [] };

  for (const [a, b, line, st, via, opt = {}] of L) {
    let pts = [J[a], ...via, J[b]];
    const link = { id: net.links.length, a, b, line, opt, station: null };
    let centre = null;
    if (st) {
      const rough = fillet(pts, 160), f = opt.at ?? 0.5;
      // choose the polyline leg that hosts the platform so it is dead straight
      const c = alongAt(rough, f); let best = 0, bd = 1e9, proj = null;
      for (let i = 0; i < pts.length - 1; i++) {
        const d = sub(pts[i + 1], pts[i]), l = len(d), u = unit(d), half = PLATFORM / 2 + 18;
        if (l < PLATFORM + 60) continue;
        const lo = i === 0 ? ZONE + half : half + 40, hi = i === pts.length - 2 ? l - ZONE - half : l - half - 40;
        const t = clamp((c[0] - pts[i][0]) * u[0] + (c[1] - pts[i][1]) * u[1], Math.min(lo, l / 2), Math.max(hi, l / 2));
        const q = [pts[i][0] + u[0] * t, pts[i][1] + u[1] * t], dd = len(sub(q, c));
        if (dd < bd) { bd = dd; best = i; proj = { q, u, t, l }; }
      }
      centre = proj;
    }
    const cl = resample(fillet(pts, 230), DS); // centreline
    // trim to the junction zones
    const cut = Math.round(ZONE / (cl.total / (cl.pts.length - 1)));
    const c = cl.pts.slice(cut, cl.pts.length - cut), n = c.length, step = cl.total / (cl.pts.length - 1), length = step * (n - 1);
    let sc = length / 2;
    if (centre) { let bd = 1e9; c.forEach((p, i) => { const d = len(sub(p, centre.q)); if (d < bd) { bd = d; sc = i * step; } }); }
    // elevation profile
    const ys = c.map((_, i) => {
      const s = i * step;
      if (opt.depth !== undefined) { const h = PLATFORM / 2 + 14, r1 = sc - h, r2 = length - sc - h; return lerp(8, opt.depth, smooth(0, r1, s) * smooth(0, r2, length - s)); }
      if (opt.bridge) { const e = sc - PLATFORM / 2 - 20; return 8 + (opt.bridge - 8) * smooth(0, e * 0.4, s) * smooth(0, e * 0.4, e - s); }
      return 8;
    });
    link.centre = c; link.ys = ys; link.len = length; link.step = step;
    const fwd = new Seg('link', offsetPts(c, GAUGE_OFF), ys), rc = [...c].reverse(), back = new Seg('link', offsetPts(rc, GAUGE_OFF), [...ys].reverse());
    Object.assign(fwd, { link, from: a, to: b, dir: 1 }); Object.assign(back, { link, from: b, to: a, dir: -1 });
    link.fwd = fwd; link.back = back; fwd.twin = back; back.twin = fwd;
    if (st) {
      const u = centre.u, i = Math.round(sc / step), y = ys[i];
      const S = { id: net.stations.length, name: st[0], jp: st[1], kana: st[2], link, line, x: c[i][0], z: c[i][1], y, ux: u[0], uz: u[1], waiting: 0, under: y < 0 };
      link.station = S; net.stations.push(S);
      // where the nose of the train should stop, per direction
      fwd.stop = (sc / length) * fwd.len + TRAIN_LEN / 2; back.stop = (1 - sc / length) * back.len + TRAIN_LEN / 2;
      fwd.station = back.station = S;
    }
    net.links.push(link); net.segs.push(fwd, back);
    net.junctions[a].links.push(link); net.junctions[b].links.push(link);
  }

  // connect every pair of links at each junction that a train could physically take
  for (const k in net.junctions) {
    const jn = net.junctions[k];
    for (const li of jn.links) for (const lo of jn.links) {
      if (li === lo) continue;
      const i = li.b === k ? li.fwd : li.back, o = lo.a === k ? lo.fwd : lo.back, e = i.n - 1;
      const p0 = [i.p[e * 3], i.p[e * 3 + 2]], t0 = unit([i.t[e * 3], i.t[e * 3 + 2]]), p3 = [o.p[0], o.p[2]], t3 = unit([o.t[0], o.t[2]]);
      const cos = t0[0] * t3[0] + t0[1] * t3[1], ang = Math.acos(clamp(cos, -1, 1));
      if (ang > 2.05) continue;                               // no hairpins
      const chord = len(sub(p3, p0)), h = chord * (ang < 0.05 ? 1 / 3 : (4 / 3 * Math.tan(ang / 4)) / (2 * Math.sin(ang / 2)));
      const p1 = [p0[0] + t0[0] * h, p0[1] + t0[1] * h], p2 = [p3[0] - t3[0] * h, p3[1] - t3[1] * h], raw = [];
      for (let q = 0; q <= 60; q++) { const t = q / 60, s = 1 - t; raw.push([0, 1].map(d => s ** 3 * p0[d] + 3 * s * s * t * p1[d] + 3 * s * t * t * p2[d] + t ** 3 * p3[d])); }
      const r = resample(raw, DS), y0 = i.p[e * 3 + 1], y1 = o.p[1];
      const c = new Seg('conn', r.pts, r.pts.map((_, q) => lerp(y0, y1, q / (r.pts.length - 1))));
      Object.assign(c, { junction: k, inSeg: i, outSeg: o, next: [o] });
      i.next.push(c); net.conns.push(c);
    }
  }
  for (const s of net.segs) s.next.sort((a, b) => b.turn - a.turn);      // left-most first
  net.all = [...net.segs, ...net.conns]; net.all.forEach((s, i) => s.id = i);

  // spatial hash of track points for clearance queries
  const cell = 40, grid = new Map();
  for (const s of net.all) for (let i = 0; i < s.n; i += 2) {
    const x = s.p[i * 3], z = s.p[i * 3 + 2], key = Math.floor(x / cell) * 10007 + Math.floor(z / cell);
    let g = grid.get(key); if (!g) grid.set(key, g = []); g.push(x, z, s.p[i * 3 + 1], s.id);
  }
  net.trackDist = (x, z, r = 60, test) => {
    const n = Math.ceil(r / cell), cx = Math.floor(x / cell), cz = Math.floor(z / cell); let best = r * r;
    for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) {
      const g = grid.get((cx + i) * 10007 + cz + j); if (!g) continue;
      for (let k = 0; k < g.length; k += 4) { const d = (g[k] - x) ** 2 + (g[k + 1] - z) ** 2; if (d < best && (!test || test(net.all[g[k + 3]], g[k + 2]))) best = d; }
    }
    return Math.sqrt(best);
  };

  // Dijkstra over directed links: distance from the end of `seg` to each station's platform
  net.route = (seg, target) => {
    const dist = new Map([[seg, 0]]), prev = new Map(), open = [seg], done = new Set();
    while (open.length) {
      open.sort((a, b) => dist.get(a) - dist.get(b)); const s = open.shift(); if (done.has(s)) continue; done.add(s);
      if (s !== seg && s.station === target) {
        const path = []; let c = s; while (c !== seg) { const cn = prev.get(c); path.unshift(cn); c = cn.inSeg; }
        return { conns: path, dist: dist.get(s) - s.len + s.stop };
      }
      for (const cn of s.next) { const d = dist.get(s) + cn.len + cn.outSeg.len; if (d < (dist.get(cn.outSeg) ?? 1e9)) { dist.set(cn.outSeg, d); prev.set(cn.outSeg, cn); open.push(cn.outSeg); } }
    }
    return null;
  };
  return net;
}

// ---- Coastline: three landmasses (west bank, east bank, Odaiba) with the Sumida between them
export const WEST = [[-7000, -7000], [1330, -7000], [1330, -2200], [1240, -1600], [1190, -1060], [960, -560], [790, -240], [745, 260], [700, 640], [560, 900], [480, 1240], [400, 1640], [330, 2050], [60, 2600], [-300, 3400], [-400, 7000], [-7000, 7000]];
export const EAST = [[1440, -7000], [7000, -7000], [7000, 900], [2700, 1000], [2420, 1180], [1900, 1250], [1300, 1220], [980, 1020], [860, 660], [880, 270], [905, -210], [1070, -500], [1300, -1030], [1350, -1600], [1440, -2200]];
export const ODAIBA = [[1020, 1500], [1500, 1430], [2060, 1480], [2150, 1800], [1880, 2120], [1300, 2100], [980, 1880]];
export function inside(poly, x, z) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) if ((poly[i][1] > z) !== (poly[j][1] > z) && x < (poly[j][0] - poly[i][0]) * (z - poly[i][1]) / (poly[j][1] - poly[i][1]) + poly[i][0]) c = !c;
  return c;
}
export const isLand = (x, z) => inside(WEST, x, z) || inside(EAST, x, z) || inside(ODAIBA, x, z);
