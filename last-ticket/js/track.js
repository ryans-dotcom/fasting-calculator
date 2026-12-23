// Tracked rides: layout splines, banking, inversions, energy-based physics, structure and trains.
import { THREE, V, TAU, clamp, smooth, lerp, Builder, mat4, damp } from './util.js';
import { Ride, Inst, loft } from './ride.js';

const DS = .5, Y = V(0, 1, 0);
export class Coaster extends Ride {
  constructor(...a) { super(...a); const f = this.flume = this.kind === 'flume'; this.wood = this.kind === 'wood'; this.wait = 8; this.layout(); this.structure(); this.train(); this.station(); this.s = this.s0; this.v = 0; this.place(); this.big = true; }
  layout() {
    const r = this.r, k = this.kind, H = { looper: 32, hyper: 43, wood: 26, flume: 15 }[k], hl = (a, b) => H * r.r(a, b); let C, lift, loops = [], rolls = [];
    if (this.flume) { C = [[-14, 28, 1.1], [0, 28, 1.1], [18, 28, 1.1], [40, 27, 1.1], [55, 17, 1.1], [58, 0, 1.1], [54, -18, 1.1], [40, -28, 1.6], [18, -29, 9], [-4, -29, 15], [-22, -27, 15.3], [-46, -21, 15], [-59, -5, 14.8], [-50, 7, 14.6], [-31, 5, 14.4], [-17, -7, 14.2], [0, -11, 14], [18, -8, 13.8], [36, -4, 13.6], [41, 7, 13.4], [33, 16, 13.2], [22, 17, 12.6], [11, 17, 5.4], [2, 17, 1.05], [-16, 17, 1], [-40, 16, 1], [-60, 17, 1], [-64, 24, 1], [-54, 29.5, 1], [-34, 28.4, 1.05]]; lift = [7, 9.4]; }
    else {
      const loop = k === 'looper', mid = loop ? [[-22, 15, 2.4], [0, 15, 2.4], [22, 14.5, 2.6]] : [[-24, 15, 2.4], [-3, 15, hl(.45, .58)], [20, 14.5, 2.6]];
      C = [[-14, 28, 1.6], [0, 28, 1.6], [18, 28, 1.6], [40, 27, 1.7], [57, 18, 2], [63, 0, 2.2], [59, -20, 2.4], [45, -29.5, 3.2], [21, -30, H * .47], [-4, -30, H * .82], [-27, -29.5, H], [-46, -26, H * .985], [-60, -14, H * .86], [-63.5, 0, H * .55], [-56, 12, H * .24], [-41, 15, 2.6], ...mid, [38, 10, hl(.24, .32)], [45, -2, hl(.3, .38)], [37, -13, 6], [19, -16.5, 2.8], [0, -16, loop ? 5 : hl(.25, .34)], [-18, -14.5, loop ? 5 : 3], [-34, -11, 5], [-52, -8, 4.4], [-66, 1, 3.8], [-68.5, 15, 3], [-57, 26.5, 2], [-36, 28.4, 1.7]]; lift = [7.2, 10.1];
      if (loop) { loops = r.chance(.5) ? [[-12, 15]] : [[-20, 15], [6, 15]]; rolls = [[4, -16]]; }
    }
    const mir = this.r.chance(.5) ? -1 : 1; this.mir = mir; const crv = new THREE.CatmullRomCurve3(C.map(c => V(c[0], c[2], c[1])), true, 'centripetal'), n = 4000, raw = [], L = [0]; for (let i = 0; i <= n; i++) { raw.push(crv.getPoint(i / n)); if (i) L.push(L[i - 1] + raw[i].distanceTo(raw[i - 1])); }
    let N = Math.round(L[n] / DS), P = [], K = []; for (let i = 0, j = 0; i < N; i++) { const s = i / N * L[n]; while (L[j + 1] < s) j++; const f = (s - L[j]) / (L[j + 1] - L[j]); P.push(raw[j].clone().lerp(raw[j + 1], f)); K.push((j + f) / n * C.length); }
    for (let it = 0; it < (this.flume ? 3 : 6); it++) P = P.map((p, i) => { const q = V(); for (let k = -3; k <= 3; k++) q.add(P[(i + k + N) % N]); return q.divideScalar(7); }); P.forEach(p => p.y = Math.max(p.y, this.flume ? 1 : 1.5));
    if (mir < 0) P.forEach(p => p.x = -p.x); // station is straight, so mirroring keeps it in place
    const T = i => P[(i + 1) % N].clone().sub(P[(i - 1 + N) % N]).normalize(); let up = P.map((p, i) => { const a = T((i + 3) % N).sub(T((i - 3 + N) % N)).divideScalar(6 * DS), v2 = K[i] < lift[1] ? 20 : Math.max(20, 2 * 9.8 * (H - p.y) * .72); a.y = 0; a.multiplyScalar(v2 * (this.flume ? .05 : .085)); if (a.length() > 1.9) a.setLength(1.9); return Y.clone().add(a).normalize(); });
    for (let it = 0; it < 5; it++) up = up.map((u, i) => { const q = V(); for (let k = -4; k <= 4; k++) q.add(up[(i + k + N) % N]); return q.normalize(); });
    // inversions
    let kind = K.map(k => k >= lift[0] && k < lift[1] ? 1 : k > C.length - 1.6 ? 2 : k < 5.5 ? 3 : 0);
    const near = (x, z) => { let b = 0, d = 1e9; P.forEach((p, i) => { const q = Math.hypot(p.x - x * mir, p.z - z); if (q < d && kind[i] === 0) { d = q; b = i; } }); return b; };
    for (const [x, z] of rolls) { const c = near(x, z), W = 30; for (let i = -W; i <= W; i++) { const j = (c + i + N) % N, u = up[j], a = TAU * smooth(-W, W, i), t = T(j), u2 = u.clone().applyAxisAngle(t, a); P[j].addScaledVector(u, 1.2).addScaledVector(u2, -1.2); up[j] = u2; } }
    for (const [x, z] of loops) {
      const c = near(x, z), w = 1.7, t = T(c).setY(0).normalize(), sd = V().crossVectors(Y, t), E = 30; const NP = [], NU = [];
      let q = P[c].clone().addScaledVector(sd, -w), th = 0; const tot = TAU; while (th < tot) { NP.push(q.clone().addScaledVector(sd, 2 * w * smooth(.1, .9, th / tot))); NU.push(Y.clone().multiplyScalar(Math.cos(th)).addScaledVector(t, -Math.sin(th))); q.addScaledVector(t, Math.cos(th) * DS).addScaledVector(Y, Math.sin(th) * DS); th += DS / (8.4 + 2.9 * Math.cos(th)); }
      const adv = q.clone().sub(P[c]).dot(t), sk = Math.round(adv / DS);
      const PA = P.slice(0, c).map((p, i) => i > c - E ? p.clone().addScaledVector(sd, -w * smooth(c - E, c, i)) : p), PB = P.slice(c + sk).map((p, i) => i < E ? p.clone().addScaledVector(sd, w * smooth(E, 0, i)) : p);
      P = [...PA, ...NP, ...PB]; up = [...up.slice(0, c), ...NU, ...up.slice(c + sk)]; kind = [...kind.slice(0, c), ...NP.map(() => 4), ...kind.slice(c + sk)]; N = P.length;
      const a = c + NP.length; for (let it = 0; it < 4; it++) for (const e of [c, a]) for (let i = e - 5; i <= e + 5; i++) P[i] = P[i - 1].clone().add(P[i]).add(P[i + 1]).divideScalar(3);
    }
    this.P = P; this.N = N; this.kindA = kind; this.len = 0; this.S = [0]; for (let i = 1; i <= N; i++) this.S.push(this.len += P[i % N].distanceTo(P[i - 1]));
    this.Tn = P.map((p, i) => P[(i + 1) % N].clone().sub(P[(i - 1 + N) % N]).normalize()); this.Un = up.map((u, i) => u.clone().addScaledVector(this.Tn[i], -u.dot(this.Tn[i])).normalize()); this.H = H;
    this.s0 = this.S[this.nearest(4 * mir, 28)]; this.lift = [kind.indexOf(1), kind.lastIndexOf(1)]; this.liftS = this.lift.map(i => this.S[i]);
  }
  nearest(x, z) { let b = 0, d = 1e9; this.P.forEach((p, i) => { if (this.kindA[i] !== 3 && this.kindA[i] !== 2) return; const q = Math.hypot(p.x - x, p.z - z); if (q < d) { d = q; b = i; } }); return b; }
  idx(s) { s = ((s % this.len) + this.len) % this.len; let a = 0, b = this.N; while (b - a > 1) { const m = a + b >> 1; this.S[m] <= s ? a = m : b = m; } return [a, (s - this.S[a]) / (this.S[a + 1] - this.S[a])]; }
  frame(s, m = new THREE.Matrix4()) { const [i, f] = this.idx(s), j = (i + 1) % this.N; const p = this.P[i].clone().lerp(this.P[j], f), t = this.Tn[i].clone().lerp(this.Tn[j], f).normalize(), u = this.Un[i].clone().lerp(this.Un[j], f), x = V().crossVectors(u, t).normalize(); u.crossVectors(t, x); return m.makeBasis(x, u, t).setPosition(p); }
  sweep(b, mat, col, prof, i0, i1, step = 2, round = true) {
    const p = [], ix = []; let rows = 0; const pr = round ? prof : prof.flatMap((q, i) => [q, prof[(i + 1) % prof.length]]), n = pr.length;
    for (let i = i0; ; i += step) { const e = Math.min(i, i1), k = ((e % this.N) + this.N) % this.N, P = this.P[k], U = this.Un[k], X = V().crossVectors(U, this.Tn[k]); pr.forEach(q => p.push(P.x + X.x * q[0] + U.x * q[1], P.y + X.y * q[0] + U.y * q[1], P.z + X.z * q[0] + U.z * q[1])); rows++; if (e >= i1) break; }
    for (let r = 0; r < rows - 1; r++) for (let j = 0; j < n; j += round ? 1 : 2) { const a = r * n + j, c = r * n + (j + 1) % n; ix.push(a, c, a + n, c, c + n, a + n); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); b.add(g, mat, col);
  }
  pt(i, x, y) { i = ((i % this.N) + this.N) % this.N; return this.P[i].clone().addScaledVector(V().crossVectors(this.Un[i], this.Tn[i]), x).addScaledVector(this.Un[i], y); }
  clear(i, rad, drop = 2) { const p = this.P[i]; for (let j = 0; j < this.N; j += 2) { const d = Math.min(Math.abs(i - j), this.N - Math.abs(i - j)); if (d < 14) continue; const q = this.P[j]; if (q.y < p.y - drop && Math.hypot(p.x - q.x, p.z - q.z) < rad) return false; } return true; }
  structure() {
    const [a, c, d, e] = this.pal, M = this.M, circ = (x, y, r, n = 8) => Array.from({ length: n }, (_, i) => [x + Math.cos(i / n * TAU) * r, y + Math.sin(i / n * TAU) * r]), CH = 32; this.chunks = [];
    const rail = this.r.pick([a, d, e]), sup = this.r.pick([c, c, d, a].filter(q => q !== rail)); this.railC = rail;
    for (let i = 0; i < this.N; i += CH) {
      const b = new Builder(), i1 = Math.min(i + CH, this.N);
      if (this.flume) {
        this.sweep(b, 'paint', '#3f8fc4', [[-.98, .62], [-.8, .62], [-.72, -.02], [.72, -.02], [.8, .62], [.98, .62], [.86, -.2], [-.86, -.2]], i, i1, 2, false);
        for (let j = i; j < i1; j += 6) { const p = [[-.92, .6], [-.86, -.24], [.86, -.24], [.92, .6]].map(q => this.pt(j, ...q)); for (let k = 0; k < 3; k++) b.beam(p[k], p[k + 1], .06, 'paint', c, 6); }
      } else if (this.wood) {
        for (const s of [-1, 1]) { this.sweep(b, 'wood', '#b78a5c', [[s * .55 - .14, -.36], [s * .55 + .14, -.36], [s * .55 + .14, -.05], [s * .55 - .14, -.05]], i, i1, 2, false); this.sweep(b, 'metal', '#c9ccd0', [[s * .55 - .1, -.05], [s * .55 + .1, -.05], [s * .55 + .1, 0], [s * .55 - .1, 0]], i, i1, 2, false); this.sweep(b, 'wood', c, circ(s * 1.45, .75, .045, 5), i, i1, 4); }
        for (let j = i; j < i1; j += 2) { b.beam(this.pt(j, -1.55, -.44), this.pt(j, 1.55, -.44), .07, 'wood', '#a87b50', 4, true); if (j % 6 === 0) for (const s of [-1, 1]) b.beam(this.pt(j, s * 1.45, -.44), this.pt(j, s * 1.45, .78), .045, 'wood', c, 4, true); }
      } else {
        for (const s of [-1, 1]) this.sweep(b, 'paint', rail, circ(s * .55, 0, .08), i, i1, 1); this.sweep(b, 'paint', rail, this.kind === 'hyper' ? circ(0, -.72, .3, 12) : circ(0, -.6, .19, 10), i, i1, 1);
        for (let j = i; j < i1; j += 2) { const s = this.pt(j, 0, -.55), l = this.pt(j, -.55, 0), q = this.pt(j, .55, 0); b.beam(l, s, .05, 'paint', rail, 6); b.beam(q, s, .05, 'paint', rail, 6); b.beam(l, q, .04, 'paint', rail, 6); }
      }
      if (i1 > this.lift[0] && i < this.lift[1]) { const p = Math.max(i, this.lift[0]), q = Math.min(i1, this.lift[1]); this.sweep(b, 'metal', '#4b4b4f', [[-.06, -.1], [.06, -.1], [.06, -.03], [-.06, -.03]], p, q, 4, false); if (!this.flume && !this.wood) { this.sweep(b, 'metal', '#8b8f96', [[1.05, -.28], [1.65, -.28], [1.65, -.22], [1.05, -.22]], p, q, 4, false); this.sweep(b, 'paint', c, circ(1.65, .75, .03, 5), p, q, 4); for (let j = p; j < q; j += 6) b.beam(this.pt(j, 1.65, -.25), this.pt(j, 1.65, .75), .025, 'paint', c, 5); } }
      const g = b.build(M); this.g.add(g); this.chunks.push({ g, i0: i, i1 });
    }
    if (this.flume) this.makeWater();
    const b = new Builder(); this.bents = [];
    if (this.wood) this.trestle(c); else for (let i = 0; i < this.N; i += this.flume ? 10 : 15) {
      const p = this.P[i], u = this.Un[i]; if (p.y < 2 || u.y < .35 || !this.clear(i, 2.2)) continue; const x = V().crossVectors(u, this.Tn[i]).setY(0).normalize(), top = this.pt(i, 0, this.flume ? -.24 : -.62);
      const foot = (q) => { b.cyl(.42, .5, .36, q.x, .1, q.z, 'stone', '#a9a59c', null, 12); };
      if (this.flume) { for (const s of [-1, 1]) { const f = top.clone().addScaledVector(x, s * (1 + p.y * .05)).setY(0); b.beam(f, this.pt(i, s * .8, -.2), .11, 'paint', c, 8); foot(f); } for (let y = 3; y < p.y - 1; y += 4) b.beam(top.clone().addScaledVector(x, -1.1).setY(y), top.clone().addScaledVector(x, 1.1).setY(y + 1.8), .05, 'paint', c, 6); continue; }
      if (p.y > 9) { const sp = p.y * .2; for (const s of [-1, 1]) { const f = top.clone().addScaledVector(x, s * sp).setY(0); b.beam(f, top, .2, 'paint', sup, 12); foot(f); } for (let y = 6; y < p.y - 5; y += 7) { const w = sp * (1 - y / p.y); b.beam(top.clone().addScaledVector(x, -w).setY(y), top.clone().addScaledVector(x, w).setY(y), .1, 'paint', sup, 8); } }
      else { const f = top.clone().setY(0); b.beam(f, top, .17, 'paint', sup, 12); foot(f); }
    }
    // braces that reach the top of each vertical loop
    const K = this.kindA; for (let i = 1; i < this.N; i++) if (K[i] === 4 && this.Un[i].y < -.995 && this.Un[i - 1].y >= -.995) { const t = this.pt(i + 2, 0, -.6), x = V().crossVectors(Y, this.Tn[i]).setY(0).normalize(); for (const s of [-1, 1]) { const f = t.clone().addScaledVector(x, s * 5.5).setY(0); b.beam(f, t.clone().addScaledVector(x, s * 1.4).add(V(0, .9, 0)), .2, 'paint', sup, 12); b.cyl(.42, .5, .36, f.x, .1, f.z, 'stone', '#a9a59c', null, 12); } b.beam(t.clone().addScaledVector(x, -1.5).add(V(0, .9, 0)), t.clone().addScaledVector(x, 1.5).add(V(0, .9, 0)), .2, 'paint', sup, 12); b.beam(t, t.clone().add(V(0, .9, 0)), .16, 'paint', sup, 8); }
    this.g.add(this.sup = b.build(M));
  }
  trestle(col) {
    const mats = [], meta = [], q = new THREE.Quaternion(), add = (a, b, r, i) => { const d = b.clone().sub(a), L = d.length(); if (L < .05) return; q.setFromUnitVectors(Y, d.divideScalar(L)); mats.push(new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(.5), q, V(r * 2, L, r * 2))); meta.push(i); };
    let prev = null; const LV = 2.6;
    for (let i = 0; i < this.N; i += 5) {
      const p = this.P[i]; if (p.y < 2 || !this.clear(i, 3)) { prev = null; continue; } const x = V().crossVectors(Y, this.Tn[i]).setY(0).normalize(), T = p.y - .5, w = y => 1.45 + (T - y) * .055, at = (s, y) => p.clone().addScaledVector(x, s * w(y)).setY(y);
      const top = [-1, 1].map(s => this.pt(i, s * 1.45, -.5)); top.forEach((t, k) => { const s = k ? 1 : -1; add(at(s, -.2), t, .11, i); if (T > 12) add(at(s * 1.9, -.2), at(s, T * .66), .1, i); });
      let lv = 0; for (let y = LV; y < T - .6; y += LV, lv++) { add(at(-1, y).addScaledVector(x, -.2), at(1, y).addScaledVector(x, .2), .07, i); lv % 2 ? add(at(-1, y - LV), at(1, y), .055, i) : add(at(1, y - LV), at(-1, y), .055, i); if (prev && y < prev.T - .4) for (const s of [-1, 1]) add(prev.at(s, y), at(s, y), .055, i); if (prev && lv % 2 === (i / 5) % 2 && y < prev.T - .4) for (const s of [-1, 1]) add(prev.at(s, y - LV), at(s, y), .045, i); }
      prev = { at, T };
    }
    const g = new THREE.BoxGeometry(1, 1, 1), uv = g.attributes.uv; const C = new Float32Array(72).fill(1); g.setAttribute('color', new THREE.BufferAttribute(C, 3)); for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * .15, uv.getY(i));
    const m = this.beams = new THREE.InstancedMesh(g, this.M.wood, mats.length), c0 = new THREE.Color(col).lerp(new THREE.Color('#c79d6c'), .35), c = new THREE.Color(); mats.forEach((x, i) => { m.setMatrixAt(i, x); c.copy(c0).multiplyScalar(this.r.r(.72, 1.05)); m.setColorAt(i, c); }); m.castShadow = m.receiveShadow = true; m.computeBoundingSphere(); this.g.add(m); this.beamM = mats; this.beamI = meta;
  }
  makeWater() {
    const p = [], ix = [], u = []; for (let i = 0; i <= this.N; i++) { const a = this.pt(i, -.78, .36), b = this.pt(i, .78, .36); p.push(a.x, a.y, a.z, b.x, b.y, b.z); u.push(0, this.S[i], 1, this.S[i]); if (i) { const k = i * 2; ix.push(k - 2, k, k - 1, k - 1, k, k + 1); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setIndex(ix); g.computeVertexNormals(); const m = new THREE.Mesh(g, this.M.flow); m.receiveShadow = true; this.g.add(m); this.stream = m;
    const i = this.nearest2(2, 17); this.pool = this.P[i].clone(); const b = new Builder(), z = this.pool; b.torus(9, .5, z.x - 3 * this.mir, .25, z.z, 'stone', '#b5aea0', [Math.PI / 2, 0, 0], 48); this.g.add(b.build(this.M)); const w = new THREE.Mesh(new THREE.CircleGeometry(9, 48).rotateX(-Math.PI / 2), this.M.pool); w.position.set(z.x - 3 * this.mir, .42, z.z); w.receiveShadow = true; this.g.add(w); this.poolMesh = w;
  }
  nearest2(x, z) { let b = 0, d = 1e9; this.P.forEach((p, i) => { const q = Math.hypot(p.x - x * this.mir, p.z - z) + (p.y > 6 ? 9 : 0); if (q < d) { d = q; b = i; } }); return b; }
  train() {
    const [a, c, d, e] = this.pal, b = new Builder(), sh = this.railC === a ? d : a; this.nc = this.flume ? 1 : 5; this.gap = this.wood ? 3 : 2.75; this.carO = []; const rows = this.flume ? [1.1, 0, -1.1] : [.62, -.62], xs = this.flume ? [0] : [-.37, .37], sy = this.flume ? .52 : .62;
    if (this.flume) { const ring = (z, s, y0 = 0) => Array.from({ length: 16 }, (_, i) => { const t = Math.PI + i / 15 * Math.PI; return V(Math.cos(t) * .62 * s, .82 + y0 + Math.sin(t) * .5 * s, z); }), inn = (z, s) => Array.from({ length: 16 }, (_, i) => { const t = TAU - i / 15 * Math.PI; return V(Math.cos(t) * .52 * s, .82 + Math.sin(t) * .4 * s, z); }); const full = (z, s, y) => [...ring(z, s, y), ...inn(z, s)]; b.add(loft([full(-2, .75, 0), full(-1.8, 1, 0), full(1.7, 1, 0), full(2.2, .72, .06), full(2.45, .3, .2)]), 'wood', '#8a5a33'); for (const z of [-1.5, 0, 1.5]) b.torus(.63, .035, 0, .82, z, 'metal', '#555', [0, 0, Math.PI], 20, Math.PI); rows.forEach(z => b.box(.8, .1, .4, 0, sy - .06, z, 'wood', '#b98a58')); b.ball(.2, 0, .92, 2.25, 'paint', e, [1, 1, .6]); }
    else {
      const w = 1.5; b.box(1.1, .22, 2.3, 0, .14, 0, 'metal', '#3c3f45'); b.box(w, .1, 2.45, 0, .3, 0, 'paint', sh);
      for (const s of [-1, 1]) { b.extrude([[-1.22, .3], [1.2, .3], [1.24, .72], [1.02, .98], [.82, .74], [.2, .66], [-.1, .95], [-.38, .72], [-1.02, .7], [-1.24, 1]], .05, 'paint', sh, mat4([s * w / 2, 0, 0], [0, -Math.PI / 2, 0]), .03); b.box(.06, .07, 2.2, s * (w / 2 + .04), .45, 0, 'paint', e); for (const z of [-.85, .85]) { b.cyl(.15, .15, .09, s * .55, .1, z, 'matte', '#1c1c1e', [0, 0, Math.PI / 2], 16); b.cyl(.09, .09, .09, s * .55, -.17, z, 'matte', '#1c1c1e', [0, 0, Math.PI / 2], 12); b.box(.07, .38, .3, s * .69, 0, z, 'metal', '#6a6d73'); } }
      b.box(w, .55, .07, 0, .58, 1.2, 'paint', sh, [-.18, 0, 0]);
      rows.forEach(z => { for (const x of xs) { b.box(.56, .14, .5, x, .56, z, 'fabric', '#26272c'); b.box(.56, .74, .13, x, .95, z - .3, 'fabric', '#26272c', [-.14, 0, 0]); b.box(.3, .2, .11, x, 1.4, z - .37, 'fabric', c, [-.14, 0, 0]); } b.beam([-.62, .82, z + .34], [.62, .82, z + .34], .038, 'metal', '#d5d8dc'); for (const s of [-1, 1]) b.beam([s * .62, .82, z + .34], [s * .66, .45, z + .52], .032, 'metal', '#d5d8dc'); });
    }
    this.cars = new Inst(b, this.M, this.nc, this.g); this.cars.g.children.forEach(m => m.frustumCulled = false);
    for (let i = 0; i < this.nc; i++) { const o = new THREE.Object3D(); o.matrixAutoUpdate = false; this.g.add(o); this.carO.push(o); rows.forEach(z => xs.forEach(x => this.seat(o, x, sy + (this.flume ? 0 : .02), z))); }
    if (!this.flume) { const n = new Builder(); n.ball(1, 0, .52, 1.2, 'paint', sh, [.76, .34, .95], null, 24); n.ball(.42, 0, .62, 1.72, 'paint', e, [1.1, .5, .7], null, 16); for (const s of [-1, 1]) n.ball(.1, s * .45, .58, 1.95, 'glow', '#fff3d0'); const m = n.build(this.M); m.traverse(q => { if (q.isMesh) q.castShadow = true; }); this.carO[0].add(m); }
    this.playerSeat = this.seats[this.flume ? 0 : 0];
  }
  station() {
    const [a, c, d, e] = this.pal, b = new Builder(), L = 30, z0 = 28; const wd = this.w.pave === 'plank' || this.wood ? 'wood' : 'stone', dc = wd === 'wood' ? '#b58d63' : '#b9b4aa';
    b.box(L, 1.1, 4.6, 0, .55, z0 + 3.55, wd, dc); b.box(L, 1.1, 2.2, 0, .55, z0 - 2.3, wd, dc); b.box(L, .06, .28, 0, 1.12, z0 + 1.45, 'paint', e); for (let i = 0; i < 4; i++) b.box(4.4, .28, .42, 0, .14 + i * .27, z0 + 7.5 - i * .42, 'stone', '#a8a298');
    for (let x = -14; x <= 14; x += 7) for (const z of [z0 - 3, z0 + 5.4]) { b.cyl(.13, .16, 4.4, x, 3.2, z, 'paint', c, null, 14); b.torus(.17, .05, x, 1.25, z, 'paint', a, [Math.PI / 2, 0, 0], 16); b.box(.5, .18, .5, x, 5.4, z, 'paint', a); if (Math.abs(x) < 14) for (const s of [-1, 1]) b.beam([x, 4.5, z], [x + s * 1, 5.4, z], .05, 'paint', c, 6); }
    // gently barrelled roof with scalloped valance
    const R = 9.2, half = Math.asin(6 / R), roof = []; for (let i = 0; i <= 14; i++) { const t = -half + i / 14 * half * 2; roof.push([Math.sin(t) * R, Math.cos(t) * R - R * Math.cos(half)]); }
    for (let k = 0; k < 10; k++) b.extrude([...roof, ...roof.slice().reverse().map(p => [p[0], p[1] - .12])], L / 10 + .12, 'paint', k % 2 ? c : a, mat4([-L / 2 - .1 + (k + .5) * (L + .4) / 10, 5.5, z0 + 1.2], [0, -Math.PI / 2, 0]), 0);
    for (let x = -14.6; x < 15; x += .9) b.cyl(.44, .44, .05, x, 5.42, z0 + 7.25, 'paint', Math.round((x + 15) / .9) % 2 ? c : a, [Math.PI / 2, 0, 0], 14);
    for (const s of [-1, 1]) for (let x = 3; x < 15; x += 1.9) b.beam([s * x, 1.1, z0 + 5.5], [s * x, 2.05, z0 + 5.5], .035, 'metal', '#c9ccd0', 6); for (const s of [-1, 1]) for (const y of [1.6, 2.05]) b.beam([s * 2.6, y, z0 + 5.5], [s * 14.6, y, z0 + 5.5], .035, 'metal', '#c9ccd0', 6);
    for (let x = -13; x <= 13; x += 2) b.ball(.09, x, 5.2, z0 + 6.9, 'glow', '#ffdf9a', null, null, 8);
    this.g.add(b.build(this.M)); this.signAt = [0, 7.1, z0 + 7.5];
  }
  place() { let lead = this.s + (this.nc - 1) / 2 * this.gap; for (let i = 0; i < this.nc; i++) { const o = this.carO[i]; if (o.userData.free) continue; this.frame(lead - i * this.gap, o.matrix); if (this.flume) o.matrix.multiply(_t.makeTranslation(0, .02 + Math.sin(performance.now() * .004) * .015, 0)); o.matrixWorldNeedsUpdate = true; this.cars.set(i, o.matrix); } }
  begin() { this.v = .5; this.gone = 0; }
  reset() { this.s = this.s0; this.v = 0; this.gone = 0; this.place(); }
  // advance physics; returns true when back in the station
  sim(dt) {
    const st = Math.max(1, Math.ceil(dt / .02)); let h = dt / st; for (let q = 0; q < st; q++) {
      let g = 0; for (let i = 0; i < this.nc; i++) g += this.Tn[this.idx(this.s + ((this.nc - 1) / 2 - i) * this.gap)[0]].y; g /= this.nc; const i = this.idx(this.s)[0], k = this.kindA[i]; this.zone = k;
      this.v += (-9.81 * g - this.v * this.v * (this.flume ? .004 : .0011) - .06) * h;
      if (k === 1 && this.v < 4.4) this.v = Math.min(4.4, this.v + 3 * h); else if (k === 3 && this.gone < 200) this.v = damp(this.v, 6, 1, h); else if (k === 2) { const left = (this.s0 - this.s + this.len) % this.len; const t = this.flume ? 2.6 : Math.min(8, .8 + left * .16); if (this.v > t) this.v = Math.max(t, this.v - 8 * h); }
      if (this.flume && this.P[i].y < 1.4 && this.v > 4.2) { this.v -= 9 * h; }
      this.v = Math.max(this.v, this.flume ? 3.4 : 2.6); this.s += this.v * h; this.gone += this.v * h; if (this.gone > this.len - 2) { this.s = this.s0; this.v = 0; return true; }
    } this.s %= this.len; return false;
  }
  motion(t, dt) { if (this.state !== 'run') { if (this.v) { this.v = 0; this.s = this.s0; } this.place(); return; } this.dur = 999; const e = this.sim(dt); this.speed = this.v; const i = this.idx(this.s)[0]; this.arms = damp(this.arms, this.Tn[i].y < -.35 ? .95 : this.zone === 1 ? .1 : .3, 3, dt); this.seats.forEach(s => s.userData.arms = this.arms); this.place(); return e; }
}
const _t = new THREE.Matrix4();
