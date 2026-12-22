// Remove or rename someone on the boards. Needs the two database values from Vercel (Settings, Environment Variables):
//   KV_REST_API_URL=... KV_REST_API_TOKEN=... node site/moderate.js list climb_time
//   ... node site/moderate.js ban <player>      off every board, for good
//   ... node site/moderate.js rename <player>   back to "A climber"
const [, , what, arg] = process.argv, U = process.env.KV_REST_API_URL, K = process.env.KV_REST_API_TOKEN, B = ['climb', 'birds', 'duo'].flatMap(m => [m + '_time', m + '_height']);
const go = async c => (await (await fetch(U + '/pipeline', { method: 'POST', headers: { Authorization: 'Bearer ' + K }, body: JSON.stringify(c) })).json()).map(x => x.result);
(async () => {
  if (!U || !K || !arg || (what !== 'list' && !/^[0-9a-f]{20}$/.test(arg))) return console.log('See the top of site/moderate.js');
  if (what === 'list') { const [f] = await go([['ZRANGE', 'z:' + arg, 0, 99, ...(arg.endsWith('height') ? ['REV'] : []), 'WITHSCORES']]), w = f.filter((_, i) => !(i % 2)); if (!w.length) return console.log('empty'); const [n] = await go([['HMGET', 'names', ...w]]); w.forEach((x, i) => console.log(i + 1, x, f[i * 2 + 1], n[i])); }
  if (what === 'ban') { await go([['SADD', 'bans', arg], ['HDEL', 'names', arg], ...B.map(b => ['ZREM', 'z:' + b, arg])]); console.log('Gone within a minute or so.'); }
  if (what === 'rename') { await go([['HSET', 'names', arg, 'A climber']]); console.log('Renamed.'); }
})();
