// node game/tools/check-maps.js : a bot beats a player map, posts it, and then tries to cheat
const M = require('../sim.js'), assert = require('assert'), crypto = require('crypto'), { C } = M;
const b64 = b => Buffer.from(b).toString('base64'), copy = S => { const c = structuredClone(S); c.ev = []; return c; };
const slab = (x, y, z, w = 2.5, k = 'slab', d = w) => ({ k, x, y, z, w, d });
const STAIRS = { wind: false, birds: false, e: [slab(0, 1.25, 0, 3), slab(4, 2.5, 0), slab(8, 3.75, -9), slab(4, 5, -9, 3, 'flag')] };
// Try simple jumps toward the next piece, flat or not, until one lands. Returns inputs and flips, or null.
function solve(map, seed = 1) {
  const L = M.mapLevel(map); let S = M.begin('map', seed, L)[0]; const out = [], N = M.inputCode, legs = L.P.slice(1);
  const play = (S, e, log) => { if (typeof e === 'string') M.act(S, e); else M.tick([S], [M.inputFrom(e)]); S.ev.length = 0; log.push(e); };
  for (const q of legs) {
    let done = null;
    for (const flat of [false, true]) for (const yaw of [0, 1]) for (const sprint of [false, true]) for (let wait = 0; wait < 160 && !done; wait += 6) {
      const T = copy(S), log = []; if (T.flat) play(T, 'flip', log); if (T.yaw % 2 !== yaw) play(T, yaw ? 'right' : 'left', log); if (flat) play(T, 'flip', log); if (T.flat !== flat) continue;
      const go = jump => { const R = M.RIGHT[T.yaw], F = M.FWD[T.yaw], tx = M.at(q, 'x', T.t) - T.x - T.vx * 0.12, tz = M.at(q, 'z', T.t) - T.z - T.vz * 0.12; let r = tx * R[0] + tz * R[1], f = T.flat ? 0 : tx * F[0] + tz * F[1]; const m = Math.hypot(r, f); if (m < 0.15) r = f = 0; else { r /= m; f /= m; } play(T, N({ r, f, run: sprint, jump }), log); };
      let i = 0; while (i++ < wait && T.ground !== null) go(false); if (T.ground === null) continue;
      go(true); for (let k = 0; k < 170 && T.ground === null; k++) go(true); if (T.ground !== q.id && !T.won) continue; for (let k = 0; k < 40 && !T.won; k++) go(false); if (T.ground === q.id || T.won) done = [T, log];
    }
    if (!done) return null; S = done[0]; for (const e of done[1]) out.push(e); if (S.won) break;
  }
  return S.won ? out : null;
}
function tapeOf(log) { const t = new M.Tape(); for (const e of log) if (typeof e === 'string') t.act(0, e); else { t.inputs([M.inputFrom(e)]); t.n++; } return b64(t.bytes()); }
module.exports = { solve, tapeOf, STAIRS };
if (require.main === module) (async () => {
  // format: what goes in comes out, and nothing odd gets in
  const all = { wind: true, birds: true, e: M.KINDS.map((k, i) => ({ k, x: i * 2.5 - 20, y: 0.25 + i * 8.5, z: 20 - i * 5, w: 1 + i, d: 8 - i })) };
  assert.deepEqual(M.readMap(M.packMap(all)), all); for (const b of [[], [2, 0], [1, 4], [1, 0, 1], [1, 0, 8, 40, 9, 40, 4, 4], [1, 0, 0, 81, 9, 40, 4, 4], [1, 0, 0, 40, 0, 40, 4, 4], [1, 0, 0, 40, 9, 40, 4, 17], [1, 0, 0, 40, 9, 40, 1, 4], [1, 0, ...Array(486).fill(9)]]) assert.equal(M.readMap(b), null, b.join());
  for (let i = 0; i < 20000; i++) { const b = [1, 0, ...Array.from({ length: 6 * (i % 5) }, () => Math.random() * 256 | 0)], m = M.readMap(b); if (m) assert.deepEqual(M.packMap(m), b); }
  assert(M.mapProblem({ e: [] }) && M.mapProblem({ e: STAIRS.e.slice(1) }) && M.mapProblem({ e: [...STAIRS.e, STAIRS.e[3]] }) && !M.mapProblem(STAIRS));
  const log = solve(STAIRS); assert(log, 'bot could not climb the stairs'); const tape = tapeOf(log), data = b64(M.packMap(STAIRS));
  const before = M.L; assert(M.replay('map', 1, [...Buffer.from(tape, 'base64')], 1e6, M.mapLevel(STAIRS)).time > 0); assert.equal(M.L, before, 'replay must put the level back');
  { const w = M.mapLevel({ ...STAIRS, wind: true }); M.use(w); assert(M.windPower(5) > 0 && M.windPower(1) === 0); M.use(false); assert(M.windPower(5) === 0 && M.windPower(20) > 0); }

  const { hit, fake } = require('./check-api.js'), now = Date.now; let ahead = 0, ip = 0; Date.now = () => now() + ahead;
  const ticket = async () => (await hit({ a: 'start' }, 't' + ip++))[1].ticket, id = c => c.repeat(32), quick = o => hit(o, 'q' + ip++), pub = async o => quick({ a: 'publish', id: id('a'), name: 'Ana', title: 'Stairs of Doom', map: data, tape, ticket: await ticket(), ...o });
  const old = []; for (let i = 0; i < 80; i++) { ahead = 0; old.push(await ticket()); } ahead = 60000; const t = () => old.pop();
  for (const [o, c, why] of [[{ tape: tapeOf(log.slice(0, log.length >> 1)) }, 403, 'half a climb'], [{ tape: tapeOf([264]) }, 403, 'no climb'], [{ map: 'AAAA' }, 400, 'junk map'], [{ map: data + '<' }, 400, 'bad letters'], [{ map: { a: 1 } }, 400, 'odd type'], [{ ticket: 'x.1.y.z' }, 403, 'forged ticket'],
    [{ map: b64(M.packMap({ ...STAIRS, e: STAIRS.e.map(p => (p.k === 'flag' ? { ...p, y: 6.75 } : p)) })) }, 403, 'an impossible map with a climb of another'], [{ map: b64(M.packMap({ ...STAIRS, e: STAIRS.e.slice(1) })) }, 400, 'too few pieces']]) { const r = await pub({ ticket: t(), ...o }); assert.equal(r[0], c, why + JSON.stringify(r)); }
  assert.equal(Object.keys(fake.HH.md || {}).length, 0, 'nothing bad was stored');
  const mine = t(), r = await pub({ ticket: mine }); assert.equal(r[0], 200, JSON.stringify(r)); const m = r[1].map, ms = r[1].time.value; assert.equal(r[1].title, 'Stairs of Doom');
  assert.equal((await pub({ id: id('b'), ticket: t() }))[1].error, 'copy'); assert.equal((await pub({ ticket: t() }))[0], 200, 'posting your own again is harmless'); assert.equal((await pub({ id: id('b'), ticket: mine, map: b64(M.packMap({ ...STAIRS, birds: true })) }))[0], 403, 'someone else\'s run');
  // others climb it
  const post = o => quick({ a: 'post', mode: m, tape, ...o }); assert.equal((await post({ id: id('c'), name: 'Cy', ticket: t() }))[1].time.value, ms); assert.equal((await post({ id: id('d'), name: 'Di', ticket: t(), tape: tapeOf(log.slice(0, -60)) }))[1].time, undefined, 'fell short');
  assert.equal((await post({ id: id('d'), ticket: t(), mode: 'm0000000000' }))[0], 404);
  ahead += 70000; const one = (await hit('map=' + m))[1]; assert.equal(one.d, data); assert.deepEqual([one.card.t, one.card.by, one.card.n, one.card.k, one.card.b, one.card.bb], ['Stairs of Doom', 'Ana', 3, 2, ms, 'Ana']);
  for (const s of ['new', 'hot']) assert.equal((await hit('maps=' + s))[1].maps[0].id, m); assert.equal((await hit('maps=hard'))[1].maps.length, 0);
  for (const c of ['e', 'f']) await post({ id: id(c), ticket: t(), tape: tapeOf(log.slice(0, -60)) }); ahead += 70000; assert.equal((await hit('maps=hard'))[1].maps[0].id, m);
  assert.equal((await hit('board=' + m + '_time'))[1].rows.length, 2); assert.equal((await hit('map=mffffffffff'))[0], 404); assert.equal((await hit('maps=constructor'))[0], 400);
  assert(!JSON.stringify([one, (await hit('maps=new'))[1]]).includes(id('a')), 'secret id leaked');
  // reports count once each; titles are cleaned; there is a daily limit
  for (const c of ['c', 'c', 'd']) await quick({ a: 'report', id: id(c), map: m }); assert.equal(fake.Z['maps:reports'][m], 2); await quick({ a: 'report', id: id('c'), map: 'm1111111111' }); assert.equal(Object.keys(fake.Z['maps:reports']).length, 1);
  const vary = i => b64(M.packMap({ ...STAIRS, e: [...STAIRS.e, slab(-15, 1.25 + i * 0.25, 15)] })); assert.equal((await pub({ ticket: t(), map: vary(40), title: 'f.u.c.k' }))[1].title, 'Untitled map');
  let last; for (let i = 0; i < 31; i++) last = await hit({ a: 'publish', id: id('9'), title: 'x' + i, map: vary(i), tape, ticket: t() }, 'same'); assert.equal(last[0], 429, 'daily limit');
  const c0 = fake.count(); for (let i = 0; i < 200; i++) await hit('maps=new'); assert(fake.count() - c0 <= 3, 'list reads reach the database'); last = 0; for (let i = 0; i < 241; i++) last = (await hit('map=m' + String(i).padStart(10, '0'), 0, { 'x-real-ip': 'probe' }))[0]; assert.equal(last, 429, 'guessing map ids');
  console.log('player maps ok');
})().catch(e => { console.error(e.stack.split('\n').slice(0, 4).join('\n')); process.exit(1); });
