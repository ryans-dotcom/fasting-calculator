// Foldfall leaderboards. One interface, three homes for the scores:
//   Steam     the desktop build talks to Steam's own global leaderboards (desktop/main.js)
//   the page  the web version keeps one row per signed-in player in the page's shared database
//   nowhere   opened any other way, only your own bests on this device are shown
(function (root) {
  // Times are whole milliseconds, heights whole centimetres. Practice runs never count.
  const RULES = { time: { low: true, min: 60000, max: 360000000 }, height: { low: false, min: 100, max: 9500 } };
  const MODES = ['climb', 'birds', 'duo'], KINDS = ['time', 'height'];
  const BOARDS = MODES.flatMap(m => KINDS.map(k => m + '_' + k));
  const isMap = id => /^m[0-9a-z]{10}_(time|height)$/.test(id); // player maps have boards of their own
  const kind = id => RULES[id.split('_')[1]];
  const ok = (id, v) => (BOARDS.includes(id) || isMap(id)) && Number.isInteger(v) && v >= (isMap(id) ? 1 : kind(id).min) && v <= kind(id).max;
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
    let docs = null, posted = null, late = false, error = '', all = new Set(), queue = Promise.resolve(), known = null;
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
    const readMaps = s => { posted = s.docs; for (const w of waitMaps.splice(0)) w(); user.profiles(posted.map(d => d.id)).then(ps => { for (const d of posted) names[d.id] = (ps[d.id] && ps[d.id].name) || ''; }).catch(() => {}); }, waitMaps = [];
    let mapsBad = false; db.collection('maps').limit(500).onSnapshot(readMaps, () => { mapsBad = true; for (const w of waitMaps.splice(0)) w(); });
    const mapsReady = () => new Promise((yes, no) => { if (posted) return yes(); if (mapsBad) return no(new Error('maps')); waitMaps.push(() => (posted ? yes() : no(new Error('maps')))); setTimeout(() => no(new Error('slow')), 10000); });
    const bin = s => Array.from(atob(s), c => c.charCodeAt(0)), good = {};
    // No server here, so every reader checks a map's proof by replaying it
    const proven = m => { if (good[m.id] === undefined) { try { const l = Sim.readMap(bin(m.d)); good[m.id] = m.id === mapId(m.d) && !Sim.mapProblem(l) && m.v === Sim.VERSION && Sim.replay('map', m.seed, bin(m.tape), 1200000, Sim.mapLevel(l)).time > 0; } catch { good[m.id] = false; } } return good[m.id]; };
    const mapId = d => { let a = 0x9dc5811c, b = 0x1b873593; for (let i = 0; i < d.length; i++) { a = Math.imul(a ^ d.charCodeAt(i), 0x01000193); b = Math.imul(b ^ d.charCodeAt(i), 0x5bd1e995) ^ b >>> 13; } return 'm' + ((a >>> 0).toString(16).padStart(8, '0') + (b >>> 0).toString(16).padStart(8, '0')).slice(0, 10); };
    const allMaps = () => posted.flatMap(p => { const l = (p.data() || {}).list; return (Array.isArray(l) ? l.slice(0, 8) : []).filter(m => m && typeof m.id === 'string' && typeof m.d === 'string' && m.d.length < 700 && typeof m.tape === 'string' && m.tape.length < 60000).map(m => Object.assign({}, m, { who: p.id })); });
    const mapCard = m => { const t = rowsFor(m.id + '_time'), n = (docs || []).filter(d => ok(m.id + '_height', (d.data() || {})[m.id + '_height'])).length; return { src: m, id: m.id, t: String(m.t).slice(0, 24) || 'Untitled map', by: names[m.who] || 'A climber', n: Math.max(n, t.length), k: t.length, b: t[0] && t[0].value, bb: t[0] && t[0].name, at: +m.at || 0 }; };
    const maps = {
      list: sort => mapsReady().then(() => { const c = allMaps().map(mapCard).filter(m => sort !== 'hard' || m.n >= 5); return c.sort((a, b) => (sort === 'new' ? b.at - a.at : sort === 'hot' ? b.n - a.n : b.n / (b.k || 1) - a.n / (a.k || 1))).filter(m => proven(m.src)).slice(0, 60); }),
      get: id => mapsReady().then(() => { const m = allMaps().find(m => m.id === id && proven(m)); return m && { d: m.d, card: mapCard(m) }; }),
      async publish(o) {
        const no = t => Object.assign(new Error(t), { friendly: t }); await mapsReady(); const id = mapId(o.map); if (!P.canPost) throw no('Sign in to post maps. This one is saved on this device.');
        if (allMaps().some(m => m.id === id && m.who !== uid)) throw Object.assign(new Error('copy'), { why: 'copy' }); if (o.tape.length > 59000) throw no('That run was too long to send. Beat it again a little quicker.');
        const ref = db.doc('maps/' + uid), s = await ref.get(); if (s.metadata.fromCache) throw new Error('offline'); const list = ((s.data() || {}).list || []).filter(m => m.id !== id); if (list.length >= 8) throw no('This page holds eight maps from each person, and you have posted eight.');
        const title = o.title.trim().slice(0, 24) || 'Untitled map';
        try { await ref.set({ list: [{ id, t: title, d: o.map, seed: o.seed, tape: o.tape, v: Sim.VERSION, at: Date.now() }, ...list] }); } catch (e) { throw e && e.code === 'invalid_argument' ? no('You can climb maps here but not post them. This one is saved on this device.') : e; }
        return { id, title };
      },
    };
    const P = {
      maps, name: null, note: 'Shared with everyone who can open this page.', canPost: !!uid,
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
    const load = (k, d) => { try { return JSON.parse(localStorage.getItem('foldfall.' + k)) || d; } catch { return d; } }, put = (k, v) => { try { localStorage.setItem('foldfall.' + k, JSON.stringify(v)); return true; } catch { return false; } };
    const me = load('me', {}), waiting = load('waiting', {}), rank = {}, busy = {};
    if (!/^[0-9a-f]{32}$/.test(me.id)) { me.id = Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, '0')).join(''); me.name = ''; }
    me.best = me.best || {}; put('me', me);
    const call = async o => {
      const body = JSON.stringify(o), r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body, keepalive: body.length < 60000 });
      if (!r.ok) { const e = new Error('score server ' + r.status); e.code = r.status; try { e.why = (await r.json()).error; } catch {} throw e; } return r.json();
    };
    let next = null, asking = false; // a ticket is fetched ahead of time, so pressing play never waits
    const fetchTicket = () => { if (next || asking) return; asking = true; call({ a: 'start' }).then(d => { next = d.ticket; }).catch(() => {}).then(() => { asking = false; }); };
    async function push(mode) {
      const w = waiting[mode]; if (!w || busy[mode]) return; busy[mode] = true;
      try {
        const d = await call({ a: 'post', mode, ticket: w.ticket, tape: w.tape, id: me.id, name: me.name });
        me.who = d.who; for (const k of KINDS) if (d[k]) { const id = mode + '_' + k; rank[id] = d[k]; if (better(id, d[k].value, me.best[id])) me.best[id] = d[k].value; }
        put('me', me); if (waiting[mode] === w) { delete waiting[mode]; put('waiting', waiting); } Board.changed();
      } catch (e) { if (e.code >= 400 && e.code < 429) { if (waiting[mode] === w) { delete waiting[mode]; put('waiting', waiting); } } } // anything else is kept and tried again
      busy[mode] = false; if (waiting[mode] && waiting[mode] !== w) push(mode);
    }
    const retry = () => { Object.keys(waiting).forEach(push); fetchTicket(); };
    addEventListener('online', retry); setTimeout(retry, 400);
    const ask = q => fetch(url + '?' + q).then(r => { if (!r.ok) throw new Error('map server ' + r.status); return r.json(); }), fresh = []; // fresh: just posted, before the shared copy of the list catches up
    const maps = {
      list: sort => ask('maps=' + sort).then(d => (sort === 'new' ? [...fresh.filter(f => !d.maps.some(m => m.id === f.id)), ...d.maps] : d.maps)),
      get: id => ask('map=' + id),
      report: id => call({ a: 'report', map: id, id: me.id }),
      publish: o => (o.ticket ? call({ a: 'publish', title: o.title, map: o.map, ticket: o.ticket, tape: o.tape, id: me.id, name: me.name }).then(d => {
        me.who = d.who; for (const k of KINDS) if (d[k]) me.best[d.map + '_' + k] = d[k].value; put('me', me);
        fresh.unshift({ id: d.map, t: d.title, by: d.name, n: 1, k: 1, b: d.time.value, bb: d.name, at: Date.now() }); return { id: d.map, title: d.title };
      }) : Promise.reject(Object.assign(new Error('no ticket'), { friendly: 'The map server was out of reach when you started that run. Beat it once more, then post it.' }))),
    };
    return {
      maps,
      note: 'Worldwide. Every climb is replayed and checked.', canPost: true, name: () => me.name, call: o => call(Object.assign({ id: me.id }, o)),
      take() { const t = next; next = null; fetchTicket(); return t; },
      rename(n) { me.name = n.slice(0, 16); put('me', me); return call({ a: 'name', id: me.id, name: me.name }).then(d => { me.name = d.name === 'A climber' ? '' : d.name; put('me', me); Board.changed(); }).catch(() => {}); },
      post() {},
      submit(mode, height, time, ticket, tape) { // only a personal best is worth sending
        const h = mode + '_height', t = mode + '_time'; if (height < 100 || !(better(h, height, me.best[h]) || (time && better(t, time, me.best[t])))) return;
        waiting[mode] = { ticket, tape: tape() }; put('waiting', waiting); push(mode);
      },
      watch(id, cb) {
        let on = true; cb({ loading: true });
        fetch(url + '?board=' + id).then(r => { if (!r.ok) throw 0; return r.json(); }).then(d => {
          if (!on) return;
          const rows = d.rows.filter(r => ok(id, r.value)).map(r => ({ who: r.who, name: String(r.name), value: r.value })), mine = me.best[id]; // the shared copy can be a minute old: show your own best at once
          const old = rows.findIndex(r => r.who === me.who); if (old >= 0 && !better(id, mine, rows[old].value)) rows[old].name = me.name || rows[old].name; else if (me.who && ok(id, mine)) { if (old >= 0) rows.splice(old, 1); if (rows.length < 100 || better(id, mine, rows[rows.length - 1].value)) rows.push({ who: me.who, name: me.name || 'A climber', value: mine }); }
          rows.sort((a, b) => (kind(id).low ? a.value - b.value : b.value - a.value));
          cb({ rank: rank[id], rows: rows.slice(0, 100).map((r, i) => ({ rank: i + 1, name: r.name, value: r.value, me: r.who === me.who })) });
        }).catch(() => on && cb({ error: 'The leaderboard did not answer. Your bests are safe on this device.' }));
        return () => { on = false; };
      },
    };
  }

  const Board = {
    MODES, KINDS, BOARDS, ok, show, better, home: local('Your bests on this device.'), changed() {},
    watch: (id, cb) => Board.home.watch(id, cb),
    post(id, value) { // call as often as you like: only personal bests go anywhere
      value = Math.round(value); if (!ok(id, value)) return;
      const m = mine(); if (better(id, value, m[id])) { m[id] = value; keep(m); if (!isMap(id) || Board.home.maps) Board.home.post(id, value); }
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
