// Worldwide leaderboard for the website. Runs on Vercel, stores in Upstash Redis.
// Nobody can claim a score: the browser sends the button presses, and the climb is replayed
// here with the same rules to find out what really happened.
const crypto = require('crypto'), Sim = require('../sim.js');
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL, KEY = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const SECRET = KEY && crypto.createHmac('sha256', KEY).update('foldfall tickets v2').digest(); // the database key itself never signs anything public
const PRE = !process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production' ? '' : 'test:'; // preview deployments keep to themselves
const BOARD = /^(climb|birds|duo)_(time|height)$/, MODE = /^(climb|birds|duo)$/, DAY = 86400000;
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
function clean(n) {
  const s = String(n || '').slice(0, 80).normalize('NFKC').replace(/[^\p{L}\p{M}\p{N} _.\-]/gu, '').replace(/\p{M}{2,}/gu, '').replace(/\s+/g, ' ').trim().slice(0, 16).trim();
  const low = s.toLowerCase().replace(/[_.\-]/g, ' '), plain = low.replace(/0/g, 'o').replace(/3/g, 'e').replace(/4/g, 'a').replace(/5/g, 's').replace(/7/g, 't');
  return s.length < 2 || [low, plain].some(x => ANYWHERE.test(x.replace(/ /g, '')) || WORD.test(x.replace(/1/g, 'i'))) ? 'A climber' : s;
}
// First line of defence, per server instance and free. Redis then counts across all of them.
let seen = new Map(), minute = 0;
function busy(ip, cap) { const m = Math.floor(Date.now() / 60000); if (m !== minute || seen.size > 50000) { minute = m; seen = new Map(); } const n = (seen.get(ip) || 0) + 1; seen.set(ip, n); return n > cap; }
const memo = {}; // the last good copy of each board: absorbs cache-busting, and outlives a database hiccup

async function board(id) {
  const m = memo[id]; if (m && Date.now() - m.at < FRESH) return m.rows;
  if (m && m.wait) return m.wait;
  const wait = (async () => {
    const [flat] = await redis([['ZRANGE', 'z:' + id, 0, 99, ...(id.endsWith('height') ? ['REV'] : []), 'WITHSCORES']]);
    const who = flat.filter((_, i) => i % 2 === 0), names = who.length ? (await redis([['HMGET', 'names', ...who]]))[0] : [];
    return who.map((w, i) => ({ who: w, name: names[i] || 'A climber', value: +flat[i * 2 + 1] }));
  })();
  memo[id] = { at: m ? m.at : 0, rows: m && m.rows, wait };
  try { const rows = await wait; memo[id] = { at: Date.now(), rows }; return rows; }
  catch (e) { memo[id] = m && m.rows ? { at: Date.now() - FRESH + 10000, rows: m.rows } : undefined; if (m && m.rows) return m.rows; throw e; }
}

module.exports = async (req, res) => {
  const send = (code, o, cache) => { res.statusCode = code; res.setHeader('Content-Type', 'application/json'); res.setHeader('Cache-Control', cache || 'no-store'); res.end(JSON.stringify(o)); };
  if (!URL_ || !KEY) return send(503, { error: 'no database' });
  try {
    if (req.method === 'GET') {
      const q = new URL(req.url, 'http://x').searchParams, id = q.get('board');
      if (!BOARD.test(id) || [...q].length > 1) return send(400, { error: 'board' }, 'public, s-maxage=3600');
      return send(200, { rows: await board(id) }, 'public, max-age=0, s-maxage=60, stale-while-revalidate=300');
    }
    if (req.method !== 'POST') return send(405, { error: 'method' });
    // other websites may not spend our visitors' requests
    const from = req.headers.origin; if (from) { let h = ''; try { h = new URL(from).host; } catch {} if (h !== (req.headers['x-forwarded-host'] || req.headers.host)) return send(403, { error: 'origin' }); }
    if (+req.headers['content-length'] > MAX_TAPE + 2000) return send(413, { error: 'too long' });
    const ip = String(req.headers['x-vercel-forwarded-for'] || req.headers['x-real-ip'] || req.headers['x-forwarded-for'] || '').split(',')[0].trim();
    if (busy(ip, 240)) return send(429, { error: 'slow down' }); // roomy: a phone network can put many people behind one address
    let b; try { b = typeof req.body === 'string' ? JSON.parse(req.body) : req.body; } catch { return send(400, { error: 'json' }); }
    if (!b || typeof b !== 'object') return send(400, { error: 'json' });
    if (b.a === 'start') return send(200, { ticket: ticket() });

    if (typeof b.id !== 'string' || !/^[0-9a-f]{32}$/.test(b.id)) return send(400, { error: 'id' });
    const who = crypto.createHash('sha256').update('foldfall ' + b.id).digest('hex').slice(0, 20), name = clean(b.name); // the id stays secret, only its hash is shown
    const rl = 'rl:' + sign(ip).slice(0, 16) + ':' + Math.floor(Date.now() / 60000);
    if (b.a === 'name') { // only for people already on a board, or anyone could fill the database with names
      const [n, has] = await redis([['INCR', rl], ['HEXISTS', 'names', who]]); if (n > 60) return send(429, { error: 'slow down' });
      await redis([...(n === 1 ? [['EXPIRE', rl, 120]] : []), ...(has ? [['HSET', 'names', who, name]] : [['HEXISTS', 'names', who]])]); return send(200, { who, name });
    }
    if (b.a !== 'post' || typeof b.mode !== 'string' || !MODE.test(b.mode)) return send(400, { error: 'request' });
    const t = openTicket(b.ticket); if (!t || t.age < 0 || t.age > 60 * DAY) return send(403, { error: 'ticket' });
    if (t.version !== Sim.VERSION) return send(409, { error: 'the game was updated' });
    if (typeof b.tape !== 'string' || !b.tape || b.tape.length > MAX_TAPE || /[^A-Za-z0-9+/=]/.test(b.tape)) return send(400, { error: 'tape' });

    // one ticket, one player: a great run can't be posted again under other names
    const [n, banned, , owner] = await redis([['INCR', rl], ['SISMEMBER', 'bans', who], ['SET', 'tk:' + t.key, who, 'NX', 'EX', 61 * 86400], ['GET', 'tk:' + t.key]]);
    if (n > 60) return send(429, { error: 'slow down' });
    if (banned || owner !== who) return send(403, { error: 'refused' });
    // and no run holds more play than time has passed since its ticket
    const run = Sim.replay(b.mode, t.seed, Buffer.from(b.tape, 'base64'), Math.min(MAX_TICKS, Math.floor((t.age + 5000) * 0.12)));
    if (!run || run.top < 100) return send(403, { error: 'not a run' });
    const put = [['height', run.top, 'GT', 'ZREVRANK'], ...(run.time ? [['time', run.time, 'LT', 'ZRANK']] : [])], out = { who, name };
    const r = await redis([...(n === 1 ? [['EXPIRE', rl, 120]] : []), ['HSET', 'names', who, name], ...put.flatMap(([k, v, d, rank]) => { const z = 'z:' + b.mode + '_' + k; return [['ZADD', z, d, v, who], [rank, z, who], ['ZCARD', z]]; })]);
    const at = r.length - put.length * 3; put.forEach(([k, v], i) => { out[k] = { value: v, rank: r[at + i * 3 + 1] + 1, of: r[at + i * 3 + 2] }; });
    return send(200, out);
  } catch (e) { console.error('scores:', e && e.message); return send(500, { error: 'server' }); }
};
