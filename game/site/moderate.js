// Remove or rename someone on the boards. Needs the two database values from Vercel (Settings, Environment Variables):
//   KV_REST_API_URL=... KV_REST_API_TOKEN=... node site/moderate.js list climb_time
//   ... node site/moderate.js ban <player>      off every board, their maps too, for good
//   ... node site/moderate.js maps all          newest maps, with reports; remove <map> takes one down
//   ... node site/moderate.js rename <player>   back to "A climber"
const [, , what, arg] = process.argv, U = process.env.KV_REST_API_URL, K = process.env.KV_REST_API_TOKEN, B = ['climb', 'birds', 'duo'].flatMap(m => [m + '_time', m + '_height']);
const go = async c => (await (await fetch(U + '/pipeline', { method: 'POST', headers: { Authorization: 'Bearer ' + K }, body: JSON.stringify(c) })).json()).map(x => x.result);
(async () => {
  if (!U || !K || !arg || (/ban|rename/.test(what) && !/^[0-9a-f]{20}$/.test(arg)) || (what === 'remove' && !/^m[0-9a-f]{10}$/.test(arg))) return console.log('See the top of site/moderate.js');
  if (what === 'list') { const [f] = await go([['ZRANGE', 'z:' + arg, 0, 99, ...(arg.endsWith('height') ? ['REV'] : []), 'WITHSCORES']]), w = f.filter((_, i) => !(i % 2)); if (!w.length) return console.log('empty'); const [n] = await go([['HMGET', 'names', ...w]]); w.forEach((x, i) => console.log(i + 1, x, f[i * 2 + 1], n[i])); }
  const drop = m => [['HDEL', 'md', m], ['HDEL', 'mi', m], ...['new', 'hot', 'hard', 'reports'].map(k => ['ZREM', 'maps:' + k, m]), ['DEL', 'z:' + m + '_time', 'z:' + m + '_height', 'rp:' + m]];
  if (what === 'maps') { const [ids, bad] = await go([['ZRANGE', 'maps:new', 0, 199, 'REV'], ['ZRANGE', 'maps:reports', 0, 199, 'REV', 'WITHSCORES']]), all = [...new Set([...bad.filter((_, i) => !(i % 2)), ...ids])]; if (!all.length) return console.log('empty'); const [c] = await go([['HMGET', 'mi', ...all]]); all.forEach((m, i) => { const x = JSON.parse(c[i] || '{}'), r = bad.indexOf(m); console.log(m, 'reports', r < 0 ? 0 : bad[r + 1], 'tried', x.n, 'maker', x.w, x.t); }); }
  if (what === 'remove') { const [c] = await go([['HGET', 'mi', arg]]); await go([...drop(arg), ...(c ? [['SREM', 'mb:' + JSON.parse(c).w, arg]] : [])]); console.log('Gone within a minute or so.'); }
  if (what === 'ban') { const [own] = await go([['SMEMBERS', 'mb:' + arg]]); if (own.length) await go([...own.flatMap(drop), ['DEL', 'mb:' + arg]]); await go([['SADD', 'bans', arg], ['HDEL', 'names', arg], ...B.map(b => ['ZREM', 'z:' + b, arg])]); console.log('Gone within a minute or so.'); }
  if (what === 'rename') { await go([['HSET', 'names', arg, 'A climber']]); console.log('Renamed.'); }
})();
