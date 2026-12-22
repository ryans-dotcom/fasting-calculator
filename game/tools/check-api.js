// node game/tools/check-api.js : the score server against an in-memory stand-in for Redis
process.env.KV_REST_API_URL = 'http://fake'; process.env.KV_REST_API_TOKEN = 'k';
const Z = {}, H = {}, N = {}, assert = require('assert'), real = globalThis.fetch;
const sorted = k => Object.entries(Z[k] || {}).sort((a, b) => a[1] - b[1]);
const run = ([c, k, ...a]) => ({ INCR: () => (N[k] = (N[k] || 0) + 1), EXPIRE: () => 1, HSET: () => (H[a[0]] = a[1], 1), HMGET: () => a.map(x => H[x] ?? null),
  ZADD: () => { const z = (Z[k] = Z[k] || {}), [m, v, w] = a; if (z[w] === undefined || (m === 'LT' ? v < z[w] : v > z[w])) z[w] = v; return 1; }, ZCARD: () => sorted(k).length,
  ZRANK: () => sorted(k).findIndex(e => e[0] === a[0]), ZREVRANK: () => sorted(k).reverse().findIndex(e => e[0] === a[0]), ZRANGE: () => (a.includes('REV') ? sorted(k).reverse() : sorted(k)).flat().map(String) }[c]());
globalThis.fetch = async (u, o) => (String(u).startsWith('http://fake') ? { ok: true, json: async () => JSON.parse(o.body).map(c => ({ result: run(c) })) } : real(u, o));
const api = require('../api/scores.js'); module.exports = api;
const hit = (body, ip = '1') => new Promise(done => { const r = { setHeader() {}, end: t => done([r.statusCode, JSON.parse(t)]) }; api(typeof body === 'string' ? { method: 'GET', url: '/api/scores?board=' + body, headers: {} } : { method: 'POST', body, headers: { 'x-forwarded-for': ip } }, r); });
if (require.main === module) (async () => {
  const now = Date.now, id = 'a'.repeat(32), id2 = 'b'.repeat(32); const { ticket } = (await hit({ a: 'start', mode: 'climb' }))[1];
  const post = o => hit({ a: 'post', board: 'climb_time', value: 90000, ticket, id, name: 'Ana', ...o });
  assert.equal((await post())[0], 403, 'faster than the clock'); assert.equal((await post({ board: 'climb_height', value: 8000 }))[0], 403);
  Date.now = () => now() + 200000;
  assert.deepEqual((await post())[1].rank, 1); assert.equal((await post({ id: id2, value: 80000, name: '<b>Bo</b>' }))[1].rank, 1); assert.equal((await post({ value: 150000 }))[1].rank, 2);
  for (const o of [{ ticket: ticket + 'x' }, { ticket: 'climb.1.x' }, { board: 'birds_time' }, { value: 5 }, { value: '90000' }, { value: 300000 }]) assert.equal((await post(o))[0], 403, JSON.stringify(o));
  assert.equal((await post({ board: 'names' }))[0], 400); assert.equal((await post({ id: 'x' }))[0], 400); assert.equal((await hit('names'))[0], 400);
  const rows = (await hit('climb_time'))[1].rows; assert.deepEqual(rows.map(r => [r.name, r.value]), [['bBob', 80000], ['Ana', 90000]]); assert(!JSON.stringify(rows).includes(id));
  assert.equal((await hit({ a: 'name', id, name: 'f.u.c.k' }))[1].name, 'A climber');
  let last; for (let i = 0; i < 61; i++) last = await hit({ a: 'start', mode: 'climb' }, '9'); assert.equal(last[0], 429); console.log('score server ok');
})().catch(e => { console.error(e.message); process.exit(1); });
