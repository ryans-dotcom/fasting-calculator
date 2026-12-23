// node game/tools/check-race.js : the rival you see is the climb they made, and strangers stay out of rooms
const M = require('../sim.js'), { Runner } = require('../race.js'), assert = require('assert'), { solve, STAIRS } = require('./check-maps.js'), { hit, fake } = require('./check-api.js');
(async () => {
  const log = solve(STAIRS), level = M.mapLevel(STAIRS), t = new M.Tape(), r = new Runner('map', 1, level); let ticks = 0, sent = 0;
  // messages arrive cut anywhere, late, twice, or not at all
  const say = () => { const n = t.b.length, to = Math.min(n, sent + 1 + Math.floor(Math.random() * 9)); if (Math.random() < 0.6) { r.feed(sent, t.b.slice(sent, to), n, ticks); if (Math.random() < 0.3) r.feed(sent, t.b.slice(sent, to), n, ticks); sent = r.b.length; } r.run(Math.floor(Math.random() * 30)); assert(r.ticks <= ticks, 'the rival ran ahead of what they did'); };
  for (const e of log) { if (typeof e === 'string') t.act(0, e); else { t.inputs([M.inputFrom(e)]); t.n++; ticks++; } if (Math.random() < 0.1) say(); }
  while (sent < t.b.length || !r.all[0].won) { const w = r.ticks; say(); if (sent >= t.b.length && r.limit === ticks && r.ticks === w && r.ready === 0) break; }
  const full = M.replay('map', 1, t.bytes(), 1e6, level); assert(r.all[0].won, 'rival never won'); assert.deepEqual([[r.all[0].x, r.all[0].y, r.all[0].z], r.ticks], [full.end[0], full.ticks]);
  for (let i = 0; i < 3000; i++) { const q = new Runner('map', i, level), b = Array.from({ length: 40 }, () => Math.random() * 256 | 0); q.feed(0, b, 40, 500); q.run(500); }
  const id = c => c.repeat(32), go = (o, ip) => hit({ a: 'race', ...o }, ip || 'r' + Math.random()), a = (await go({ op: 'open', id: id('a') }))[1]; assert(/^[a-z0-9]{5}$/.test(a.code));
  const b = await go({ op: 'join', code: a.code, id: id('b') }); assert.equal(b[0], 200); assert.equal((await go({ op: 'join', code: a.code, id: id('b') }))[0], 200, 'a reload gets back in'); assert.equal((await go({ op: 'join', code: a.code, id: id('c') }))[0], 409); assert.equal((await go({ op: 'join', code: 'zzzzz', id: id('c') }))[0], 404);
  const h = { op: 'poll', code: a.code, role: 'h', key: a.key }, g = { op: 'poll', code: a.code, role: 'g', key: b[1].key }; assert.equal((await go({ ...h, m: 'hello' }))[1].m, ''); assert.equal((await go({ ...g, m: 'hi' }))[1].m, 'hello'); assert.equal((await go({ ...h, m: 'x' }))[1].m, 'hi');
  for (const o of [{ ...g, key: a.key }, { ...h, code: 'bbbbb' }, { ...h, key: 'x' }, { ...h, key: '9999999999999.x' }, { ...h, key: undefined }]) assert.equal((await go({ ...o, m: 'x' }))[0], 403, 'forged room key');
  assert.equal((await go({ ...h, m: 'x'.repeat(16001) }))[0], 400); let last; for (let i = 0; i < 31; i++) last = await go({ op: 'join', code: 'ccccc', id: id('d') }, 'guess'); assert.equal(last[0], 429, 'guessing codes');
  console.log('races ok');
})().catch(e => { console.error(e.stack.split('\n').slice(0, 4).join('\n')); process.exit(1); });
