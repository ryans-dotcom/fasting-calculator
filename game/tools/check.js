// node game/tools/check.js
// 1. No single dimension reaches the top, even with generous jumps and a gale behind you.
// 2. A bot climbs the whole tower using ordinary inputs, with wind and birds on.
// 3. The two-player tower: its high ledges can't be jumped, and rope throws get both players up.
const M = require('../sim.js'), { C } = M; let L = M.L;
// the version must change whenever the rules do, or old replays would be judged by new physics
const fs = require('fs'), src = fs.readFileSync(__dirname + '/../sim.js', 'utf8'), want = require('crypto').createHash('sha256').update(src.replace(/VERSION = '\w+'/, '')).digest('hex').slice(0, 8);
if (M.VERSION !== want) { if (process.argv.includes('--stamp')) { fs.writeFileSync(__dirname + '/../sim.js', src.replace(/VERSION = '\w+'/, `VERSION = '${want}'`)); console.log('stamped', want); process.exit(0); } console.log('sim.js changed: run node game/tools/check.js --stamp'); process.exit(1); }
{ // bots play through the same rounding and tape as people do
  const { step, flip, turn } = M, log = (S, e) => { if (S.log) S.log.push(e); };
  M.step = (S, i) => { const c = M.inputCode(i); log(S, c); return step(S, M.inputFrom(c)); };
  M.flip = S => { log(S, 'flip'); return flip(S); }; M.turn = (S, d) => { log(S, d < 0 ? 'left' : 'right'); return turn(S, d); };
}
const clone = o => { const e = o.ev; o.ev = []; const c = structuredClone(o); o.ev = e; return c; };

function reach(axes) { // flood fill with an over-generous jump
  const seen = new Set([0]), todo = [0]; let top = 0;
  while (todo.length) {
    const p = L.P[todo.pop()]; top = Math.max(top, p.y);
    for (const q of L.P) {
      const dy = q.y - p.y, disc = C.jump ** 2 - 2 * C.g * dy;
      if (seen.has(q.id) || disc < 0) continue;
      const t = (C.jump + Math.sqrt(disc)) / C.g + C.coyote, W = M.windPower(q.y + 1), far = (C.run + 0.3 * W) * t + W * t * t / 2 + 2 * C.foot;
      const gap = Math.hypot(...axes.map(a => Math.max(0, Math.abs(p[a] - q[a]) - (M.size(p, a) + M.size(q, a)) / 2 - (p.axis === a ? p.amp : 0) - (q.axis === a ? q.amp : 0))));
      const can = r => !(r.type === 'paper' && axes.length === 2) && !(r.type === 'glass' && axes.length === 1);
      if (gap <= far && can(q)) { seen.add(q.id); todo.push(q.id); }
    }
  }
  return top;
}
const only3 = reach(['x', 'z']), onlyF = reach(['x']), onlyS = reach(['z']);
console.log(`summit ${L.top.toFixed(1)} m, ${L.path.length} jumps, ${L.P.length} slabs`);
console.log(`highest reachable: 3D only ${only3.toFixed(1)} m, 2D north only ${onlyF.toFixed(1)} m, 2D east only ${onlyS.toFixed(1)} m`);
let bad = [only3, onlyF, onlyS].some(y => y > L.top / 2);

const MODE = { 3: [null, 0, 0], F: [0, 1, 1], S: [1, 1, 1], '3F': [0, 0, 1], F3: [0, 1, 0], '3S': [1, 0, 1], S3: [1, 1, 0] };
// Drive toward world point (wx, wz) with prediction, so it brakes over the target
function steer(S, wx, wz, k, dead) {
  let dx = wx - S.x - S.vx * k, dz = wz - S.z - S.vz * k;
  const R = M.RIGHT[S.yaw], F = M.FWD[S.yaw];
  let r = dx * R[0] + dz * R[1], f = dx * F[0] + dz * F[1];
  if (S.flat) f = 0;
  const m = Math.hypot(r, f); return m < dead ? { r: 0, f: 0 } : { r: r / m, f: f / m };
}
function setMode(S, yaw, flat) {
  if (S.flat && ((yaw !== null && S.yaw % 2 !== yaw) || !flat)) if (!M.flip(S)) return false;
  if (yaw !== null) while (S.yaw % 2 !== yaw) M.turn(S, 1);
  if (S.flat !== !!flat) return M.flip(S);
  return true;
}
function attempt(S0, leg, pol) {
  const S = clone(S0), a = L.P[leg.from], b = L.P[leg.to], [yaw, f0, f1] = MODE[leg.kind], hp = S.hp;
  const A = a.base ? { x: 0, z: 4, w: 4, d: 3 } : a;
  const alongX = Math.abs(b.x - A.x) - (b.w + A.w) / 2 > 0 && leg.kind !== 'S' && leg.kind !== '3S' && leg.kind !== 'S3';
  const ax = alongX ? 'x' : 'z', ox = alongX ? 'z' : 'x', dir = Math.sign(b[ax] - A[ax]);
  const pos = (p, k) => (p === A ? A[k] + (a.axis === k ? M.at(a, k, S.t) - a[k] : 0) : M.at(p, k, S.t));
  const dead = () => S.hp < hp || S.down > 0;
  const tick = i => { M.step(S, i); return !dead(); };
  const fromEdge = () => (pos(A, ax) + dir * M.size(A, ax) / 2 - S[ax]) * dir;
  if (!pol.quick) { // walk to a run-up spot; in 3D unless the slab is paper
    if (!setMode(S, a.type === 'paper' ? yaw : null, a.type === 'paper')) return null;
    let i = 0;
    for (; i < 900; i++) {
      const spot = {}; spot[ax] = pos(A, ax) + dir * (M.size(A, ax) / 2 - Math.min(M.size(A, ax) - 0.3, pol.back)); spot[ox] = f0 || f1 ? S[ox] : Math.max(pos(A, ox) - M.size(A, ox) / 2 + .2, Math.min(pos(A, ox) + M.size(A, ox) / 2 - .2, pos(b, ox)));
      if (Math.hypot(S.flat && ax !== M.axis(S) ? 0 : spot[ax] - S[ax], S.flat ? 0 : spot[ox] - S[ox]) < 0.12) break;
      if (!tick({ ...steer(S, spot.x, spot.z, 0.05, 0.05), run: false, jump: false }) || S.ground !== a.id) return null;
    }
    if (i === 900) return null;
    for (let w = 0; w < pol.wait * 120; w++) if (!tick({ r: 0, f: 0, run: false, jump: false }) || S.ground !== a.id) return null;
  }
  if (!setMode(S, yaw, f0)) return null;
  for (let i = 0; i < 400 && fromEdge() > pol.edge; i++) {
    const tgt = { x: S.x, z: S.z }; tgt[ax] += dir * 3; if (!f0 && !f1) tgt[ox] = pos(b, ox);
    if (!tick({ ...steer(S, tgt.x, tgt.z, 0, 0), run: pol.run, jump: false }) || S.ground !== a.id) return null;
  }
  let flipped = f0 === f1;
  for (let i = 0; i < 130; i++) {
    if (!flipped && i >= pol.flipAt) { if (!M.flip(S)) return null; flipped = true; }
    const tgt = { x: S.x, z: S.z }; tgt[ax] = pos(b, ax); if (!S.flat) tgt[ox] = f0 !== f1 ? S[ox] : pos(b, ox);
    if (!tick({ ...steer(S, tgt.x, tgt.z, 0.08, 0.04), run: pol.run, jump: i < pol.hold })) return null;
    if (i > 5 && S.ground !== null) {
      if (S.ground !== b.id) return null;
      if (b.type !== 'crumble') for (let j = 0; j < 14; j++) if (!tick({ ...steer(S, pos(b, 'x'), pos(b, 'z'), .05, .1), run: false, jump: false }) || S.ground !== b.id) return null;
      return S;
    }
  }
  return null;
}
function* policies(leg) {
  const quick = L.P[leg.from].type === 'crumble', air = MODE[leg.kind][1] !== MODE[leg.kind][2];
  for (const wait of quick ? [0] : [0, .3, .8, 1.4, 2.2, 3, 4, 5, 6.5, 8, 10])
    for (const run of [true, false]) for (const edge of [-.05, .1, .3, .6]) for (const back of quick ? [0] : [1.4, 2.2])
      for (const flipAt of air ? [12, 30, 45] : [0]) for (const hold of [60, 16])
        yield { quick, wait, run, edge, back, flipAt, hold };
}
function climb(S, i, limit) {
  if (i === L.path.length || L.path[i].kind === 'Y') return S;
  let tried = 0, ok = 0;
  for (const pol of policies(L.path[i])) {
    const n = attempt(S, L.path[i], pol); tried++;
    if (!n) continue;
    ok++;
    const crumble = L.P[L.path[i].to].type === 'crumble';
    if (crumble) { const r = climb(n, i + 1, 1); if (r) return r; if (ok > 25) return null; continue; }
    if (process.argv.includes('-v')) console.log(i, L.path[i].kind, 'to', n.y.toFixed(1), 'after', tried, JSON.stringify(pol));
    return climb(n, i + 1);
  }
  if (!limit) { const p = L.path[i]; console.log('STUCK on jump', i, p.kind, JSON.stringify(L.P[p.from]), JSON.stringify(L.P[p.to])); }
  return null;
}
for (const seed of [1, 2, 3, 4]) {
  const S = climb(Object.assign(M.begin('climb', seed)[0], { log: [] }), 0);
  console.log(`seed ${seed}:`, S && S.won ? `bot reached the summit in ${S.t.toFixed(0)} s, hp ${S.hp}` : 'FAILED');
  if (!S || !S.won) { bad = true; continue; }
  const tape = new M.Tape(); for (const e of S.log) { if (typeof e === 'string') tape.act(0, e); else { tape.inputs([M.inputFrom(e)]); tape.n++; } }
  const R = M.replay('climb', seed, tape.bytes(), 1e7);
  if (Math.abs(R.time - (S.t - 14 / 120) * 1000) > 2 || R.top !== Math.round(L.top * 100) /* the bot idles 14 ticks after landing */) { bad = true; console.log('REPLAY DIFFERS', R, S.t); }
  if (seed === 1 && process.env.TAPE) fs.writeFileSync(process.env.TAPE, JSON.stringify({ seed, tape: Buffer.from(tape.bytes()).toString('base64'), ...R }));
}

/* ---------- Two players ---------- */
function gate(S0, leg) {
  const a = L.P[leg.from], b = L.P[leg.to], dir = Math.sign(b.x - a.x), idle = { r: 0, f: 0, run: false, jump: false, rope: false };
  const A = clone(S0), B = clone(S0); A.coop = B.coop = true; B.crumbled = A.crumbled;
  for (const S of [A, B]) { if (S.flat) M.flip(S); while (S.yaw) M.turn(S, 1); S.x = a.x + dir * (a.w / 2 - (S === A ? 0.5 : 1.2)); S.z = a.z; S.vx = S.vz = 0; S.wind.phase = 'calm'; S.wind.left = 9; S.wind.s = 0; }
  M.flip(A);
  const go = (n, ia, ib) => { for (let i = 0; i < n; i++) M.stepPair(A, B, ia(), ib()); };
  const still = () => idle, hold = () => ({ ...idle, r: dir, rope: true });
  go(20, hold, still); go(110, hold, () => ({ ...idle, rope: true, ...(B.pull ? {} : steer(B, b.x, b.z, .08, .05)) })); go(60, still, still);
  if (B.ground !== b.id) return 'first throw landed on ' + B.ground;
  M.flip(B); go(200, still, () => steer(B, b.x - dir * (b.w / 2 - 0.4), b.z, .05, .05)); go(10, still, still);
  const back = () => ({ ...idle, r: dir, rope: true }); // the one above hauls
  go(20, still, back); go(110, () => ({ ...idle, rope: true, ...(A.pull ? {} : steer(A, b.x, b.z, .08, .05)) }), back); go(60, still, still);
  return A.ground === b.id && B.ground === b.id ? A : 'haul landed on ' + A.ground;
}
L = M.use(true);
{
  L.path.filter(p => p.kind === 'Y').forEach(p => { // nothing below a gate comes within jump height of anything above it
    const y = L.P[p.to].y, i = p.to, low = Math.max(...L.P.filter(q => q.id < i).map(q => q.y));
    if (y - low < C.jump ** 2 / 2 / C.g + 0.1) { bad = true; console.log('gate can be jumped', y, low); }
  });
  let S = M.create({ seed: 5, wseed: 5 }), gates = 0;
  for (let i = 0; S && i < L.path.length;) {
    if (L.path[i].kind === 'Y') { const r = gate(S, L.path[i]); if (typeof r === 'string') { console.log('gate', gates, r); bad = true; break; } S = r; S.coop = false; gates++; i++; }
    else { S = climb(S, i); while (i < L.path.length && L.path[i].kind !== 'Y') i++; }
  }
  if (!S || !S.won) bad = true;
  console.log(`two players: ${L.top.toFixed(1)} m, ${gates} rope ledges,`, S && S.won ? 'bots reached the summit' : 'FAILED');
}
for (const L of [M.solo, M.pair]) {
const xs = L.P.slice(1).flatMap(p => [p.x, p.z]); console.log('extent', Math.min(...xs).toFixed(1), Math.max(...xs).toFixed(1));
L.walls.forEach(w => L.P.slice(1).forEach(p => { if (Math.abs(p.x - w.x) < (p.w + w.w) / 2 && Math.abs(p.z - w.z) < (p.d + w.d) / 2 && p.y > w.y0 && p.y < w.y1) console.log('slab in wall', p.id); }));
}
process.exit(bad ? 1 : 0);
