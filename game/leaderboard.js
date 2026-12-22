// Foldfall leaderboards. One interface, three homes for the scores:
//   Steam     the desktop build talks to Steam's own global leaderboards (desktop/main.js)
//   the page  the web version keeps one row per signed-in player in the page's shared database
//   nowhere   opened any other way, only your own bests on this device are shown
(function (root) {
  // Times are whole milliseconds, heights whole centimetres. Practice runs never count.
  const RULES = { time: { low: true, min: 60000, max: 360000000 }, height: { low: false, min: 100, max: 9500 } };
  const MODES = ['climb', 'birds', 'duo'], KINDS = ['time', 'height'];
  const BOARDS = MODES.flatMap(m => KINDS.map(k => m + '_' + k));
  const kind = id => RULES[id.split('_')[1]];
  const ok = (id, v) => BOARDS.includes(id) && Number.isInteger(v) && v >= kind(id).min && v <= kind(id).max;
  const better = (id, a, b) => b === undefined || b === null || (kind(id).low ? a < b : a > b);
  const show = (id, v) => { if (!kind(id).low) return (v / 100).toFixed(1) + ' m'; const s = v / 1000, h = Math.floor(s / 3600); return (h ? h + ':' : '') + String(Math.floor(s / 60) % 60).padStart(h ? 2 : 1, '0') + ':' + (s % 60).toFixed(2).padStart(5, '0'); };

  const KEY = 'foldfall.mine';
  const mine = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
  const keep = m => { try { localStorage.setItem(KEY, JSON.stringify(m)); } catch {} };

  function local(note) {
    return { note, canPost: false, post() {}, watch(id, cb) { const v = mine()[id]; cb({ rows: ok(id, v) ? [{ rank: 1, name: 'You', value: v, me: true }] : [] }); return () => {}; } };
  }
  function steam(api) {
    return {
      note: 'Worldwide, through Steam.', canPost: true, post: (id, v) => api.post(id, v),
      watch(id, cb) { let on = true; api.top(id).then(rows => on && cb({ rows }), () => on && cb({ error: 'Steam did not answer. Try again in a moment.' })); return () => { on = false; }; },
    };
  }
  function page(db, user, uid) {
    let docs = null, late = false, error = '', all = new Set(), queue = Promise.resolve(), known = null;
    const names = {};
    const rowsFor = id => (docs || []).map(d => ({ uid: d.id, value: (d.data() || {})[id] })).filter(r => ok(id, r.value))
      .sort((a, b) => (kind(id).low ? a.value - b.value : b.value - a.value)).slice(0, 100)
      .map((r, i) => ({ rank: i + 1, name: names[r.uid] || 'A climber', value: r.value, me: r.uid === uid }));
    const tell = w => w.cb(docs ? { rows: rowsFor(w.id) } : error ? { error } : late ? { error: 'The leaderboard is slow to answer. Still trying.' } : { loading: true });
    const tellAll = () => all.forEach(tell);
    const timer = setTimeout(() => { late = true; tellAll(); }, 10000);
    db.collection('scores').limit(1000).onSnapshot(async s => {
      if (!s.metadata.fromCache) clearTimeout(timer);
      docs = s.docs; tellAll();
      try { const ps = await user.profiles(docs.map(d => d.id)); for (const d of docs) names[d.id] = (ps[d.id] && ps[d.id].name) || ''; tellAll(); } catch {}
    }, () => { clearTimeout(timer); error = 'The leaderboard is not available right now.'; tellAll(); });
    const P = {
      note: 'Shared with everyone who can open this page.', canPost: !!uid,
      watch(id, cb) { const w = { id, cb }; all.add(w); tell(w); return () => all.delete(w); },
      post(id, v) { // one write at a time, and only when it beats what is stored
        queue = queue.then(async () => {
          if (!P.canPost) return;
          const ref = db.doc('scores/' + uid);
          if (!known) { const s = await ref.get(); if (s.metadata.fromCache) return; known = Object.assign({}, s.data()); }
          if (!better(id, v, known[id])) return;
          const next = Object.assign({}, known, { [id]: v }); await ref.set(next); known = next;
        }).catch(e => { if (e && e.code === 'invalid_argument') { P.canPost = false; P.note = 'You can see this board but not post to it. Your bests stay on this device.'; } });
        return queue;
      },
    };
    return P;
  }

  function site(url) { // the public website: anonymous players, a name of their choosing
    let me = {}; try { me = JSON.parse(localStorage.getItem('foldfall.me')) || {}; } catch {}
    const save = () => { try { localStorage.setItem('foldfall.me', JSON.stringify(me)); } catch {} };
    if (!me.id) { me.id = Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, '0')).join(''); me.name = ''; save(); }
    const call = async o => { const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(o) }); if (!r.ok) throw new Error(r.status); return r.json(); };
    const P = {
      note: 'Worldwide. Anyone can play.', canPost: true, name: () => me.name, rank: {},
      start: (run, mode) => call({ a: 'start', mode }).then(d => { run.ticket = d.ticket; }).catch(() => {}),
      rename(n) { me.name = n.slice(0, 16); save(); return call({ a: 'name', id: me.id, name: me.name }).then(d => { me.who = d.who; me.name = d.name === 'A climber' ? '' : d.name; save(); Board.changed(); }).catch(() => {}); },
      post(id, v, run) { if (!run || !run.ticket) return; return call({ a: 'post', board: id, value: v, ticket: run.ticket, id: me.id, name: me.name }).then(d => { me.who = d.who; save(); P.rank[id] = d; Board.changed(id); }).catch(() => {}); },
      watch(id, cb) {
        let on = true; cb({ loading: true });
        fetch(url + '?board=' + id).then(r => { if (!r.ok) throw 0; return r.json(); }).then(d => on && cb({ rank: P.rank[id], rows: d.rows.filter(r => ok(id, r.value)).map((r, i) => ({ rank: i + 1, name: String(r.name), value: r.value, me: r.who === me.who })) }))
          .catch(() => on && cb({ error: 'The leaderboard did not answer. Your bests are safe on this device.' }));
        return () => { on = false; };
      },
    };
    return P;
  }

  const Board = {
    MODES, KINDS, BOARDS, ok, show, better, home: local('Your bests on this device.'), changed() {},
    watch: (id, cb) => Board.home.watch(id, cb),
    start(run, mode) { if (Board.home.start && !mode.startsWith('practice') && mode !== 'duop') Board.home.start(run, mode); },
    post(id, value, run) { // call as often as you like: only personal bests go anywhere
      value = Math.round(value); if (!ok(id, value)) return;
      const m = mine(); if (better(id, value, m[id])) { m[id] = value; keep(m); Board.home.post(id, value, run); }
    },
  };
  const move = home => { Board.home = home; const m = mine(); for (const id of BOARDS) if (ok(id, m[id])) home.post(id, m[id]); Board.changed(); };
  (async () => {
    if (root.foldfallSteam) { if (await root.foldfallSteam.ready()) move(steam(root.foldfallSteam)); else { Board.home = local('Steam is not connected, so these are your bests on this device.'); Board.changed(); } return; }
    const api = document.querySelector('meta[name=foldfall-api]'); if (api) { Board.home = site(api.content); Board.changed(); return; }
    if (!root.claude || !root.claude.use) return;
    const [db, user] = await Promise.all([root.claude.use('db'), root.claude.use('user')]);
    if (!db || !user) { Board.home = local('Sign in to see everyone. These are your bests on this device.'); Board.changed(); return; }
    move(page(db, user, await user.id()));
  })().catch(() => {});
  root.Board = Board;
})(window);
