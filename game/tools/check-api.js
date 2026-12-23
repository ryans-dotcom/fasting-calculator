// node game/tools/check-api.js : the score server against an in-memory stand-in for Redis
process.env.KV_REST_API_URL = 'http://fake'; process.env.KV_REST_API_TOKEN = 'k';
const Z = {}, H = {}, N = {}, assert = require('assert'), real = globalThis.fetch;
const HH = { names: H }, hash = k => (HH[k] = HH[k] || {}), SS = {}, X = {}, B = new Set(); let cmds = 0, down = false; const sorted = k => Object.entries(Z[k] || {}).sort((a, b) => a[1] - b[1]);
const run = ([c, k, ...a]) => (cmds++, { EXPIRE: () => 1, SET: () => (a.includes('NX') && X[k] ? null : (X[k] = a[0], 'OK')), GET: () => X[k], SISMEMBER: () => (B.has(a[0]) ? 1 : 0), SADD: () => { const s = (SS[k] = SS[k] || new Set()), had = s.has(a[0]); s.add(a[0]); return had ? 0 : 1; }, SCARD: () => (SS[k] ? SS[k].size : 0), HEXISTS: () => (a[0] in hash(k) ? 1 : 0), HGET: () => hash(k)[a[0]] ?? null, ZINCRBY: () => { const z = (Z[k] = Z[k] || {}); z[a[1]] = (z[a[1]] || 0) + a[0]; return 1; }, INCR: () => (N[k] = (N[k] || 0) + 1), HSET: () => (hash(k)[a[0]] = a[1], 1), HMGET: () => a.map(x => hash(k)[x] ?? null),
  ZADD: () => { const z = (Z[k] = Z[k] || {}), [m, v, w] = a.length === 2 ? ['', ...a] : a; if (!m) z[w] = v; else if (z[w] === undefined || (m === 'LT' ? v < z[w] : v > z[w])) z[w] = v; return 1; }, ZCARD: () => sorted(k).length,
  ZRANK: () => sorted(k).findIndex(e => e[0] === a[0]), ZREVRANK: () => sorted(k).reverse().findIndex(e => e[0] === a[0]), ZRANGE: () => (r => (a.includes('WITHSCORES') ? r.flat() : r.map(e => e[0])).map(String))((a.includes('REV') ? sorted(k).reverse() : sorted(k)).slice(a[0], a[1] + 1)) }[c]());
globalThis.fetch = async (u, o) => (down && String(u).startsWith('http://fake') ? { ok: false, status: 500 } : String(u).startsWith('http://fake') ? { ok: true, json: async () => JSON.parse(o.body).map(c => ({ result: run(c) })) } : real(u, o));
const api = require('../api/scores.js'); module.exports = api;
const hit = (body, ip = '1', headers = {}) => new Promise(done => { const r = { setHeader() {}, end: t => done([r.statusCode, JSON.parse(t)]) }; api(typeof body === 'string' ? { method: 'GET', url: '/api/scores?' + (body.includes('=') && !body.startsWith('climb') ? body : 'board=' + body), headers } : { method: 'POST', body, headers: { 'x-real-ip': ip, ...headers } }, r); });
module.exports.hit = hit; module.exports.fake = { HH, Z, SS, B, down: v => { down = v; }, count: () => cmds };
if (require.main === module) (async () => {
  Date.now = (t => () => t)(Math.floor(Date.now() / 60000) * 60000 + 1000); // a clock that stands still can't cross a minute mid-test
  const os = require('os'), f = require('path').join(os.tmpdir(), 'foldfall-run-' + process.pid + '.json'), Sim = require('../sim.js'), crypto = require('crypto');
  require('child_process').execFileSync(process.execPath, [__dirname + '/check.js'], { env: { ...process.env, TAPE: f } }); const win = JSON.parse(require('fs').readFileSync(f)); require('fs').unlinkSync(f);
  // tickets carry a random seed; force the one the bot played
  const ri = crypto.randomInt; crypto.randomInt = () => win.seed; const t1 = (await hit({ a: 'start' }))[1].ticket, spare = (await hit({ a: 'start' }))[1].ticket; crypto.randomInt = () => 2; const other = (await hit({ a: 'start' }))[1].ticket; crypto.randomInt = ri;
  const still = Date.now(), now = () => still, id = 'a'.repeat(32), id2 = 'b'.repeat(32), code = async (want, o, why) => { const r = await hit({ a: 'post', mode: 'climb', id, name: 'Ana', ticket: t1, tape: win.tape, ...o }, '1'); assert.equal(r[0], want, why + ' ' + JSON.stringify(r)); return r[1]; };
  await code(403, {}, 'an 78 s run posted at once');
  Date.now = () => now() + 200000;
  { const r = await code(200, { ticket: other, id: 'f'.repeat(32) }, 'copied presses, other weather'); assert(!r.time && r.height.value < 4000); } // they get what really happens: a fall
  for (const [o, c, why] of [[{ ticket: t1 + 'x' }, 403, 'forged ticket'], [{ ticket: t1.replace('.1.', '.2.') }, 403, 'edited seed'], [{ ticket: {} }, 403, 'odd ticket'], [{ mode: 'practice' }, 400, 'practice'], [{ mode: ['climb'] }, 400, 'array mode'], [{ tape: 'AAAA' }, 403, 'empty tape'], [{ tape: '<b>' }, 400, 'not base64'], [{ tape: 5 }, 400, 'number'], [{ tape: '////////' }, 403, 'huge count'], [{ id: 'x' }, 400, 'id'], [{ id: ['a'.repeat(32)] }, 400, 'array id'], [{ value: 1, tape: win.tape.slice(0, 400), ticket: other, id: 'e'.repeat(32) }, 200, 'a claimed value is ignored']]) { const r = await hit({ a: 'post', mode: 'climb', id, ticket: t1, tape: win.tape, ...o }, 'z' + Math.random()); assert(c === 200 ? r[0] === 200 || r[0] === 403 : r[0] === c, why + JSON.stringify(r)); if (r[0] === 200) assert(!r[1].time); }
  const a = await code(200, {}, 'the honest run'); assert.equal(a.time.value, win.time); assert.equal(a.height.value, 8080); assert.equal(a.time.rank, 1); assert.equal(a.height.rank, 1);
  await code(200, {}, 'sending twice is harmless'); await code(403, { id: id2 }, 'the same run under another name');
  assert.equal((await hit({ a: 'start' }, '1', { origin: 'https://evil.example', host: 'foldfall.app' }))[0], 403); assert.equal((await hit({ a: 'start' }, '1', { origin: 'https://foldfall.app', host: 'foldfall.app' }))[0], 200);
  assert.equal((await hit('names'))[0], 400); assert.equal((await hit('climb_time&x=1'))[0], 400);
  const rows = (await hit('climb_time'))[1].rows; assert.deepEqual(rows.map(r => [r.name, r.value]), [['Ana', win.time]]); assert(!JSON.stringify(rows).includes(id), 'secret id leaked');
  const c0 = cmds; for (let i = 0; i < 500; i++) await hit('climb_time'); assert.equal(cmds, c0, 'reads reach the database'); 
  Date.now = () => now() + 400000; down = true; assert.equal((await hit('climb_time'))[1].rows.length, 1, 'board survives a database outage'); assert.equal((await hit({ a: 'post', mode: 'climb', id, ticket: t1, tape: win.tape }, 'q'))[0], 500); assert.equal((await hit({ a: 'start' }))[0], 200); down = false;
  const nm = async n => (await hit({ a: 'name', id, name: n }, 'n' + Math.random()))[1].name;
  for (const [n, want] of [['f.u.c.k', 'A climber'], ['n1gg4', 'A climber'], ['Grapes', 'Grapes'], ['José 山田', 'José 山田'], ['<img onerror=x>', 'img onerrorx'], ['', 'A climber'], [{ x: 1 }, 'object Object']]) assert.equal(await nm(n), want);
  const h0 = Object.keys(H).length; await hit({ a: 'name', id: 'd'.repeat(32), name: 'Spam' }, 'k'); assert.equal(Object.keys(H).length, h0, 'strangers cannot store names');
  B.add(a.who); await (async () => assert.equal((await hit({ a: 'post', mode: 'climb', id, ticket: spare, tape: win.tape }, 'b'))[0], 403, 'banned'))();
  let last; for (let i = 0; i < 61; i++) last = await hit({ a: 'post', mode: 'climb', id: id2, ticket: spare, tape: 'AAAA' }, '9'); assert.equal(last[0], 429); for (let i = 0; i < 241; i++) last = await hit({ a: 'start' }, '8'); assert.equal(last[0], 429);
  Date.now = () => now() + 61 * 86400000; assert.equal((await hit({ a: 'post', mode: 'climb', id, ticket: t1, tape: win.tape }, 'o'))[0], 403, 'old ticket'); console.log('score server ok');
})().catch(e => { console.error(e.message); process.exit(1); });
