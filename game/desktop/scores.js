// Steam leaderboards. Takes the Steam object as an argument so test.js can pass a fake one.
const ASC = 1, DESC = 2, NUMERIC = 1, MILLISECONDS = 3, KEEP_BEST = 1, GLOBAL = 0, AROUND_ME = 1;
const LIMIT = { time: [60000, 360000000], height: [100, 9500] }; // same limits as ../leaderboard.js
module.exports = function scores(steam) {
  const found = {};
  const board = id => {
    const m = /^(climb|birds|duo)_(time|height)$/.exec(String(id)); if (!m) return Promise.reject(new Error('unknown board'));
    return (found[id] = found[id] || steam.leaderboards.findOrCreateLeaderboard(id, m[2] === 'time' ? ASC : DESC, m[2] === 'time' ? MILLISECONDS : NUMERIC)
      .then(b => { if (!b) throw new Error('no board'); return b.handle; }).catch(e => { delete found[id]; throw e; }));
  };
  return {
    async post(id, value) {
      const h = await board(id), [lo, hi] = LIMIT[id.split('_')[1]];
      if (!Number.isInteger(value) || value < lo || value > hi) return false;
      const r = await steam.leaderboards.uploadScore(h, value, KEEP_BEST); return !!(r && r.success);
    },
    async top(id) { // the best 100, plus your own neighbourhood if you are further down
      const h = await board(id), me = String(steam.getStatus().steamId), all = new Map();
      for (const e of await steam.leaderboards.downloadLeaderboardEntries(h, GLOBAL, 1, 100)) all.set(e.steamId, e);
      if (!all.has(me)) for (const e of await steam.leaderboards.downloadLeaderboardEntries(h, AROUND_ME, -2, 2)) all.set(e.steamId, e);
      return [...all.values()].sort((a, b) => a.globalRank - b.globalRank).map(e => ({ rank: e.globalRank, name: steam.friends.getFriendPersonaName(e.steamId) || 'A climber', value: e.score, me: String(e.steamId) === me }));
    },
  };
};
