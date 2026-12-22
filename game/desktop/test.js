// node test.js : checks scores.js against a stand-in for Steam
const assert = require('assert'), made = [], store = {};
const steam = { getStatus: () => ({ steamId: '7' }), friends: { getFriendPersonaName: id => 'P' + id }, leaderboards: {
  findOrCreateLeaderboard: async (n, s, d) => { made.push([n, s, d]); store[n] = store[n] || Array.from({ length: 150 }, (_, i) => ({ steamId: String(1000 + i), globalRank: i + 1, score: 70000 + i })); return { handle: n }; },
  uploadScore: async (h, v) => { store[h].push({ steamId: '7', globalRank: 151, score: v }); return { success: true }; },
  downloadLeaderboardEntries: async (h, req, a, b) => (req === 0 ? store[h].slice(a - 1, b) : store[h].slice(-3)) } };
(async () => {
  const s = require('./scores.js')(steam);
  assert.equal(await s.post('climb_time', 5), false, 'impossible time refused');
  assert.equal(await s.post('climb_time', 90000), true);
  await assert.rejects(s.post('practice_time', 90000)); await assert.rejects(s.top('__proto__'));
  const t = await s.top('climb_time'); assert.equal(t.length, 103); assert.deepEqual(t.at(-1), { rank: 151, name: 'P7', value: 90000, me: true });
  await s.top('duo_height'); assert.deepEqual(made, [['climb_time', 1, 3], ['duo_height', 2, 1]]); console.log('scores ok');
})().catch(e => { console.error(e); process.exit(1); });
