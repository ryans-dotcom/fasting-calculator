// Worldwide leaderboard for the website. Runs on Vercel, stores in Upstash Redis.
// A run gets a signed ticket when it starts. A score is refused if it claims more playing
// time, or more height, than has passed since the ticket was issued.
const crypto = require('crypto');
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL, KEY = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const LIMIT = { time: [60000, 360000000], height: [100, 9500] }; // same limits as ../leaderboard.js
const BOARD = /^(climb|birds|duo)_(time|height)$/, BLOCK = /fuck|shit|cunt|nigg|fagg|rape|nazi|hitler|porn/i;

async function redis(cmds) {
  const r = await fetch(URL_ + '/pipeline', { method: 'POST', headers: { Authorization: 'Bearer ' + KEY }, body: JSON.stringify(cmds) });
  if (!r.ok) throw new Error('redis ' + r.status);
  return (await r.json()).map(x => { if (x.error) throw new Error(x.error); return x.result; });
}
const sign = s => crypto.createHmac('sha256', KEY).update(s).digest('base64url');
const ticket = mode => { const s = mode + '.' + Date.now(); return s + '.' + sign(s); };
function age(t, mode) { // ms since the run began, or -1
  const p = String(t).split('.'); if (p.length !== 3 || p[0] !== mode) return -1;
  const a = Buffer.from(p[2]), b = Buffer.from(sign(p[0] + '.' + p[1])); return a.length === b.length && crypto.timingSafeEqual(a, b) ? Date.now() - p[1] : -1;
}
const clean = n => { const s = String(n || '').normalize('NFKC').replace(/[^\p{L}\p{N} _.\-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 16); return s.length < 2 || BLOCK.test(s.replace(/[ _.\-]/g, '')) ? 'A climber' : s; };

module.exports = async (req, res) => {
  const send = (code, o) => { res.statusCode = code; res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(o)); };
  if (!URL_ || !KEY) return send(503, { error: 'no database' });
  try {
    if (req.method === 'GET') {
      const id = new URL(req.url, 'http://x').searchParams.get('board'); if (!BOARD.test(id)) return send(400, { error: 'board' });
      const [flat] = await redis([['ZRANGE', 'z:' + id, 0, 99, ...(id.endsWith('height') ? ['REV'] : []), 'WITHSCORES']]);
      const who = flat.filter((_, i) => i % 2 === 0), names = who.length ? (await redis([['HMGET', 'names', ...who]]))[0] : [];
      res.setHeader('Cache-Control', 'public, s-maxage=10, stale-while-revalidate=30');
      return send(200, { rows: who.map((w, i) => ({ who: w, name: names[i] || 'A climber', value: +flat[i * 2 + 1] })) });
    }
    if (req.method !== 'POST') return send(405, { error: 'method' });
    const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0], rl = 'rl:' + sign(ip).slice(0, 16) + ':' + Math.floor(Date.now() / 60000);
    const [n] = await redis([['INCR', rl], ['EXPIRE', rl, 120]]); if (n > 60) return send(429, { error: 'slow down' });
    const b = (typeof req.body === 'string' ? JSON.parse(req.body) : req.body) || {};
    if (b.a === 'start') return /^(climb|birds|duo)$/.test(b.mode) ? send(200, { ticket: ticket(b.mode) }) : send(400, { error: 'mode' });
    if (!/^[\w-]{20,64}$/.test(b.id)) return send(400, { error: 'id' });
    const who = crypto.createHash('sha256').update(b.id).digest('hex').slice(0, 16); // the id stays secret, only its hash is shown
    if (b.a === 'name') { await redis([['HSET', 'names', who, clean(b.name)]]); return send(200, { who, name: clean(b.name) }); }
    if (b.a !== 'post' || !BOARD.test(b.board)) return send(400, { error: 'request' });
    const [mode, kind] = b.board.split('_'), v = b.value, gone = age(b.ticket, mode), low = kind === 'time';
    if (!Number.isInteger(v) || v < LIMIT[kind][0] || v > LIMIT[kind][1] || gone < 0 || gone + 3000 < (low ? v : v * 8)) return send(403, { error: 'not possible' });
    const z = 'z:' + b.board;
    const r = await redis([['ZADD', z, low ? 'LT' : 'GT', v, who], ['HSET', 'names', who, clean(b.name)], [low ? 'ZRANK' : 'ZREVRANK', z, who], ['ZCARD', z]]);
    return send(200, { who, rank: r[2] + 1, of: r[3] });
  } catch (e) { console.error(e); return send(500, { error: 'server' }); }
};
