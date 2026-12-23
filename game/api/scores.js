// Worldwide leaderboard for the website. Runs on Vercel, stores in Upstash Redis.
// Nobody can claim a score: the browser sends the button presses, and the climb is replayed
// here with the same rules to find out what really happened.
const crypto = require('crypto'), Sim = require('../sim.js');
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL, KEY = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const SECRET = KEY && crypto.createHmac('sha256', KEY).update('foldfall tickets v2').digest(); // the database key itself never signs anything public
const PRE = !process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production' ? '' : 'test:'; // preview deployments keep to themselves
const LETTERS = 'bcdfghjkmnpqrstvwxyz23456789', CODE = /^[b-df-hjkmnp-tv-z2-9]{5}$/, same = (a, b) => { a = Buffer.from(a); b = Buffer.from(b); return a.length === b.length && crypto.timingSafeEqual(a, b); };
const MAPID = /^m[0-9a-f]{10}$/, BOARD = /^(climb|birds|duo|m[0-9a-f]{10})_(time|height)$/, MODE = /^(climb|birds|duo)$/, SORT = { new: 'maps:new', hot: 'maps:hot', hard: 'maps:hard' }, DAY = 86400000;
const MAX_TAPE = 3200000, MAX_TICKS = 8 * 3600 * 120, FRESH = 60000;

async function redis(cmds) {
  const r = await fetch(URL_ + '/pipeline', { method: 'POST', headers: { Authorization: 'Bearer ' + KEY }, body: JSON.stringify(cmds.map(([c, k, ...a]) => [c, PRE + k, ...a])), signal: AbortSignal.timeout(5000) });
  if (!r.ok) throw new Error('redis ' + r.status);
  return (await r.json()).map(x => { if (x.error) throw new Error('redis command'); return x.result; });
}
const sign = s => crypto.createHmac('sha256', SECRET).update(s).digest('base64url');
function ticket() { const s = Date.now() + '.' + crypto.randomInt(1, 2147483647) + '.' + Sim.VERSION; return s + '.' + sign(s); }
function openTicket(t) {
  if (typeof t !== 'string' || t.length > 120) return null;
  const p = t.split('.'); if (p.length !== 4) return null;
  const a = Buffer.from(p[3]), b = Buffer.from(sign(p.slice(0, 3).join('.')));
  return a.length === b.length && crypto.timingSafeEqual(a, b) ? { age: Date.now() - p[0], seed: +p[1], version: p[2], key: p[3].slice(0, 22) } : null;
}
const ANYWHERE = /fuck|shit|cunt|n[i1]gg|fagg|hitler|porn|pussy|whore|k[i1]ke|tranny|retard/, WORD = /(^| )(rape|rapist|nazi|cum|dick|cock|fag|spic|chink|jew|coon|isis|kkk)s?( |$)/;
function clean(n, max = 16, plainName = 'A climber') {
  const s = String(n || '').slice(0, 160).normalize('NFKC').replace(/[^\p{L}\p{M}\p{N} _.\-]/gu, '').replace(/\p{M}{2,}/gu, '').replace(/\s+/g, ' ').trim().slice(0, max).trim();
  const low = s.toLowerCase().replace(/[_.\-]/g, ' '), plain = low.replace(/0/g, 'o').replace(/3/g, 'e').replace(/4/g, 'a').replace(/5/g, 's').replace(/7/g, 't');
  return s.length < 2 || [low, plain].some(x => ANYWHERE.test(x.replace(/ /g, '')) || WORD.test(x.replace(/1/g, 'i'))) ? plainName : s;
}
// First line of defence, per server instance and free. Redis then counts across all of them.
let seen = new Map(), minute = 0;
function busy(ip, cap) { const m = Math.floor(Date.now() / 60000); if (m !== minute || seen.size > 50000) { minute = m; seen = new Map(); } const n = (seen.get(ip) || 0) + 1; seen.set(ip, n); return n > cap; }
let memo = {}; // the last good copy of each board: absorbs cache-busting, and outlives a database hiccup

const board = id => cached(id, async () => {
    const [flat] = await redis([['ZRANGE', 'z:' + id, 0, 99, ...(id.endsWith('height') ? ['REV'] : []), 'WITHSCORES']]);
    const who = flat.filter((_, i) => i % 2 === 0), names = who.length ? (await redis([['HMGET', 'names', ...who]]))[0] : [];
    return who.map((w, i) => ({ who: w, name: names[i] || 'A climber', value: +flat[i * 2 + 1] }));
});
// Each map keeps one small card (title, maker, tried, made it, record), so a whole list is three commands
async function cards(ids) {
  if (!ids.length) return [];
  const c = (await redis([['HMGET', 'mi', ...ids]]))[0].map(x => x && JSON.parse(x)), who = [...new Set(c.flatMap(x => (x ? [x.w, x.bw] : [])))];
  const n = who.length ? (await redis([['HMGET', 'names', ...who]]))[0] : [], name = w => n[who.indexOf(w)] || 'A climber';
  return c.map((x, i) => x && { id: ids[i], t: x.t, by: name(x.w), who: x.w, n: x.n, k: x.k, b: x.b, bb: name(x.bw), at: x.at }).filter(Boolean);
}
const list = sort => cached('list ' + sort, async () => cards((await redis([['ZRANGE', SORT[sort], 0, 59, 'REV']]))[0]));
const oneMap = id => cached('map ' + id, async () => { const [d] = await redis([['HGET', 'md', id]]); return d ? { d, card: (await cards([id]))[0] } : null; });
async function recount(id, card) { // after a run on a map: refresh its card and its place in the lists
  const [n, k, best] = await redis([['ZCARD', 'z:' + id + '_height'], ['ZCARD', 'z:' + id + '_time'], ['ZRANGE', 'z:' + id + '_time', 0, 0, 'WITHSCORES']]);
  Object.assign(card, { n, k, b: +best[1] || 0, bw: best[0] || '' });
  await redis([['HSET', 'mi', id, JSON.stringify(card)], ['ZADD', 'maps:hot', n, id], ...(n >= 5 ? [['ZADD', 'maps:hard', Math.round(n / Math.max(1, k) * 100), id]] : [])]);
}

async function cached(id, load) {
  if (Object.keys(memo).length > 3000) memo = {};
  const m = memo[id]; if (m && Date.now() - m.at < FRESH) return m.rows;
  if (m && m.wait) return m.wait;
  const wait = load();
  memo[id] = { at: m ? m.at : 0, rows: m && m.rows, wait };
  try { const rows = await wait; memo[id] = { at: Date.now(), rows }; return rows; }
  catch (e) { memo[id] = m && m.rows ? { at: Date.now() - FRESH + 10000, rows: m.rows } : undefined; if (m && m.rows) return m.rows; throw e; }
}

const where = req => String(req.headers['x-vercel-forwarded-for'] || req.headers['x-real-ip'] || req.headers['x-forwarded-for'] || '').split(',')[0].trim();

module.exports = async (req, res) => {
  const send = (code, o, cache) => { res.statusCode = code; res.setHeader('Content-Type', 'application/json'); res.setHeader('Cache-Control', cache || 'no-store'); res.end(JSON.stringify(o)); };
  if (!URL_ || !KEY) return send(503, { error: 'no database' });
  try {
    if (req.method === 'GET') {
      const q = new URL(req.url, 'http://x').searchParams, id = q.get('board'), sort = q.get('maps'), one = q.get('map'), share = 'public, max-age=0, s-maxage=60, stale-while-revalidate=300';
      if ([...q].length !== 1 || !(BOARD.test(id) || MAPID.test(one) || Object.keys(SORT).includes(sort))) return send(400, { error: 'request' }, 'public, s-maxage=3600');
      // there are endless map ids to ask for, so asking about ones not in memory is limited
      if ((one || id && id[0] === 'm') && !memo[one ? 'map ' + one : id] && busy(where(req), 240)) return send(429, { error: 'slow down' });
      if (sort) return send(200, { maps: await list(sort) }, share);
      if (one) { const m = await oneMap(one); return m && m.card ? send(200, m, share) : send(404, { error: 'no such map' }); }
      return send(200, { rows: await board(id) }, share);
    }
    if (req.method !== 'POST') return send(405, { error: 'method' });
    // other websites may not spend our visitors' requests
    const from = req.headers.origin; if (from) { let h = ''; try { h = new URL(from).host; } catch {} if (h !== (req.headers['x-forwarded-host'] || req.headers.host)) return send(403, { error: 'origin' }); }
    if (+req.headers['content-length'] > MAX_TAPE + 2000) return send(413, { error: 'too long' });
    const ip = where(req);
    let b; try { b = typeof req.body === 'string' ? JSON.parse(req.body) : req.body; } catch { return send(400, { error: 'json' }); }
    if (!b || typeof b !== 'object') return send(400, { error: 'json' });
    const polling = b.a === 'race' && b.op === 'poll'; if (busy((polling ? 'poll ' : '') + ip, polling ? 1500 : 240)) return send(429, { error: 'slow down' }); // roomy: a phone network can put many people behind one address
    if (polling) { // a race before the two devices talk directly, or when they can't: one box each, latest letter only
      const role = b.role === 'h' ? 'h' : 'g', [exp, sig] = String(b.key || '').split('.');
      if (typeof b.code !== 'string' || !CODE.test(b.code) || !(+exp > Date.now()) || !same(sig || '', sign('race ' + b.code + role + exp))) return send(403, { error: 'key' });
      if (typeof b.m !== 'string' || b.m.length > 16000) return send(400, { error: 'message' }); if (busy('room ' + b.code + role, 200)) return send(429, { error: 'slow down' });
      const [, m] = await redis([['SET', 'rm:' + b.code + role, b.m, 'EX', 120], ['GET', 'rm:' + b.code + (role === 'h' ? 'g' : 'h')]]); return send(200, { m: m || '' });
    }
    if (b.a === 'start') return send(200, { ticket: ticket() });

    if (typeof b.id !== 'string' || !/^[0-9a-f]{32}$/.test(b.id)) return send(400, { error: 'id' });
    const who = crypto.createHash('sha256').update('foldfall ' + b.id).digest('hex').slice(0, 20), name = clean(b.name); // the id stays secret, only its hash is shown
    const rl = 'rl:' + sign(ip).slice(0, 16) + ':' + Math.floor(Date.now() / 60000);
    if (b.a === 'race') {
      const [n] = await redis([['INCR', rl]]), room = 10800, pass = (code, role) => { const exp = Date.now() + room * 1000; return send(200, { code, key: exp + '.' + sign('race ' + code + role + exp) }); };
      if (n === 1) await redis([['EXPIRE', rl, 120]]); if (n > 30) return send(429, { error: 'slow down' });
      if (b.op === 'open') for (let i = 0; i < 4; i++) { const code = Array.from({ length: 5 }, () => LETTERS[crypto.randomInt(LETTERS.length)]).join(''); if ((await redis([['SET', 'rc:' + code, who, 'NX', 'EX', room]]))[0]) return pass(code, 'h'); }
      if (b.op !== 'join' || typeof b.code !== 'string' || !CODE.test(b.code)) return send(404, { error: 'no such race' });
      const [host] = await redis([['GET', 'rc:' + b.code]]); if (!host) return send(404, { error: 'no such race' });
      const [, guest] = await redis([['SET', 'rg:' + b.code, who, 'NX', 'EX', room], ['GET', 'rg:' + b.code]]); return guest === who ? pass(b.code, 'g') : send(409, { error: 'full' });
    }
    if (b.a === 'name') { // only for people already on a board, or anyone could fill the database with names
      const [n, has] = await redis([['INCR', rl], ['HEXISTS', 'names', who]]); if (n > 60) return send(429, { error: 'slow down' });
      await redis([...(n === 1 ? [['EXPIRE', rl, 120]] : []), ...(has ? [['HSET', 'names', who, name]] : [['HEXISTS', 'names', who]])]); return send(200, { who, name });
    }
    if (b.a === 'report') { // counted once per player; site/moderate.js lists them
      if (typeof b.map !== 'string' || !MAPID.test(b.map)) return send(400, { error: 'request' });
      const [n, has] = await redis([['INCR', rl], ['HEXISTS', 'mi', b.map]]); if (n > 20) return send(429, { error: 'slow down' });
      const [, first] = await redis([['EXPIRE', rl, 120], has ? ['SADD', 'rp:' + b.map, who] : ['HEXISTS', 'mi', b.map]]); if (has && first) await redis([['ZINCRBY', 'maps:reports', 1, b.map]]);
      return send(200, { ok: true });
    }
    const posting = b.a === 'publish', onMap = typeof b.mode === 'string' && MAPID.test(b.mode);
    if (!posting && (b.a !== 'post' || typeof b.mode !== 'string' || !(onMap || MODE.test(b.mode)))) return send(400, { error: 'request' });
    const t = openTicket(b.ticket); if (!t || t.age < 0 || t.age > 60 * DAY) return send(403, { error: 'ticket' });
    if (t.version !== Sim.VERSION) return send(409, { error: 'the game was updated' });
    if (typeof b.tape !== 'string' || !b.tape || b.tape.length > MAX_TAPE || /[^A-Za-z0-9+/=]/.test(b.tape)) return send(400, { error: 'tape' });

    let map = null, raw = null;
    if (posting) {
      if (typeof b.map !== 'string' || b.map.length > 700 || /[^A-Za-z0-9+/=]/.test(b.map)) return send(400, { error: 'map' });
      raw = Buffer.from(b.map, 'base64'); map = Sim.readMap(raw); if (!map || Sim.mapProblem(map)) return send(400, { error: 'map' });
    }
    const mapId = posting ? 'm' + crypto.createHash('sha256').update(raw).digest('hex').slice(0, 10) : onMap ? b.mode : null; // the same map is the same id, so nobody can post a copy
    // one ticket, one player: a great run can't be posted again under other names
    const [n, banned, , owner, data, info] = await redis([['INCR', rl], ['SISMEMBER', 'bans', who], ['SET', 'tk:' + t.key, who, 'NX', 'EX', 61 * 86400], ['GET', 'tk:' + t.key], ...(mapId ? [['HGET', 'md', mapId], ['HGET', 'mi', mapId]] : [])]);
    if (n > 60) return send(429, { error: 'slow down' });
    if (banned || owner !== who) return send(403, { error: 'refused' });
    const card = info ? JSON.parse(info) : null;
    if (posting && card && card.w !== who) return send(409, { error: 'copy' });
    if (onMap) { map = data && card && Sim.readMap(Buffer.from(data, 'base64')); if (!map) return send(404, { error: 'no such map' }); }
    // and no run holds more play than time has passed since its ticket
    const run = Sim.replay(b.mode, t.seed, Buffer.from(b.tape, 'base64'), Math.min(MAX_TICKS, Math.floor((t.age + 5000) * 0.12)), map && Sim.mapLevel(map));
    if (!run || run.top < 100) return send(403, { error: 'not a run' });
    let title;
    if (posting) { // a map goes up only with a climb of it, from the ground to the flag, that the replay agrees with
      if (!run.time) return send(403, { error: 'unproven' });
      title = clean(b.title, 24, 'Untitled map');
      if (!card) {
        const day = 'pub:' + sign(ip).slice(0, 16) + ':' + Math.floor(Date.now() / DAY), [today, , live] = await redis([['INCR', day], ['EXPIRE', day, 90000], ['SCARD', 'mb:' + who]]);
        if (today > 30 || live >= 50) return send(429, { error: 'enough maps' });
        await redis([['HSET', 'md', mapId, raw.toString('base64')], ['HSET', 'mi', mapId, JSON.stringify({ t: title, w: who, at: Date.now(), n: 1, k: 1, b: run.time, bw: who })], ['ZADD', 'maps:new', Date.now(), mapId], ['SADD', 'mb:' + who, mapId]]);
        delete memo['list new']; delete memo['map ' + mapId];
      }
    }
    const put = [['height', run.top, 'GT', 'ZREVRANK'], ...(run.time ? [['time', run.time, 'LT', 'ZRANK']] : [])], out = { who, name };
    const r = await redis([...(n === 1 ? [['EXPIRE', rl, 120]] : []), ['HSET', 'names', who, name], ...put.flatMap(([k, v, d, rank]) => { const z = 'z:' + (mapId || b.mode) + '_' + k; return [['ZADD', z, d, v, who], [rank, z, who], ['ZCARD', z]]; })]);
    const at = r.length - put.length * 3; put.forEach(([k, v], i) => { out[k] = { value: v, rank: r[at + i * 3 + 1] + 1, of: r[at + i * 3 + 2] }; });
    if (mapId) await recount(mapId, card || { t: title, w: who, at: Date.now() });
    if (posting) { out.map = mapId; out.title = card ? card.t : title; }
    return send(200, out);
  } catch (e) { console.error('scores:', e && e.message); return send(500, { error: 'server' }); }
};
