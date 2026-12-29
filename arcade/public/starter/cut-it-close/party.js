// Everything the party games share: a ladder of rivals, a lobby, playing online, rounds and score. Needs kit.js and fx.js.
//
// A game describes itself once, with party({...}). One simulation runs on every player's computer.
// Hazards follow the shared clock and a shared seed, so they are the same for everybody. Each
// player is the judge of their own character, so moving never waits for the network.
(() => {
  const { TAU, clamp, lerp } = kit, D = document
  const H = 1 / 60
  const SEATS = ['#ff5d5d', '#4db4ff', '#ffc93c', '#63d471']
  const wait = (ms) => new Promise((r) => setTimeout(r, ms))
  const uid = Math.random().toString(36).slice(2, 10)

  window.party = (def) => {
    const cast = def.cast, need = def.need ?? 2
    const save = Object.assign({ rung: 0, hard: 0, best: {}, lost: {}, pick: 0 }, kit.load(def.slug, {}))
    const keep = () => kit.store(def.slug, save)
    const P = { time: 0, me: -1, M: null, S: null, save, cast, seats: SEATS, H }
    const V = (P.V = fx.canvas(() => def.size?.(P)))
    P.fx = fx.parts(def.parts ?? 420)
    let screen = null, slow = 1, slowT = 0, shout = null, vs = null, paused = false

    /* ---------- how the cast is unlocked ---------- */
    P.top = () => (save.hard ? 2 : 0) + 0
    const beaten = (i) => save.hard > 0 || i < save.rung
    const usable = (i) => i < (def.starters ?? 4) || beaten(i)
    P.total = () => Object.values(save.best).reduce((a, b) => a + b, 0)

    /* ---------- pictures of the cast ---------- */
    const small = () => (V.h < 760 ? 58 : 84)
    const thumb = (i, size, pose = 'idle', dark = false) => {
      const c = fx.sheet(size, size, (x) => { x.translate(size / 2, size * 0.93); const k = size / 128; x.scale(k, k); def.portrait(x, cast[i], { t: 0.6, pose, me: false }) }, 2)
      c.style.cssText = `width:${size}px;height:${size}px;display:block${dark ? ';filter:brightness(0) opacity(.45)' : ''}`
      return c
    }
    const el = (tag, cls, ...kids) => { const e = D.createElement(tag); if (cls) e.className = cls; e.append(...kids); return e }

    /* ---------- input: one stick, one button, on anything ---------- */
    const I = (P.input = { x: 0, y: 0, hit: 0, held: false, px: 0, py: 0, down: false, stick: null, taps: [] })
    let btn = null
    const press = () => { I.hit = 0.14; I.held = true }
    addEventListener('keydown', (e) => {
      if (kit.open() || e.repeat || paused) return
      if (['Space', 'Enter', 'KeyX', 'ShiftLeft'].includes(e.code)) { e.preventDefault(); press() }
      def.key?.(P, e.code, true)
      if (e.code === 'Escape' || e.code === 'KeyP') pause()
    })
    addEventListener('keyup', (e) => { if (['Space', 'Enter', 'KeyX', 'ShiftLeft'].includes(e.code)) I.held = false; def.key?.(P, e.code, false) })
    V.c.addEventListener('pointerdown', (e) => {
      if (kit.open()) return
      e.preventDefault(); try { V.c.setPointerCapture(e.pointerId) } catch { /* gone */ }
      I.px = e.clientX; I.py = e.clientY; I.taps.push({ x: e.clientX, y: e.clientY })
      if (def.stick === false) { I.down = true; if (def.button !== false && !def.pointer) press(); def.touch?.(P, 'down', e.clientX, e.clientY); return }
      if (e.pointerType === 'mouse') { I.down = true; return }
      if (I.stick) { press(); return }
      I.stick = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, dy: 0, at: performance.now(), far: 0 }
    })
    V.c.addEventListener('pointermove', (e) => {
      I.px = e.clientX; I.py = e.clientY
      if (def.stick === false) { def.touch?.(P, 'move', e.clientX, e.clientY); return }
      const s = I.stick; if (s?.id !== e.pointerId) return
      const R = 56; let dx = e.clientX - s.x, dy = e.clientY - s.y; const d = Math.hypot(dx, dy); s.far = Math.max(s.far, d)
      if (d > R) { s.x += dx * (1 - R / d); s.y += dy * (1 - R / d); dx *= R / d; dy *= R / d }
      s.dx = dx / R; s.dy = dy / R
    })
    for (const t of ['pointerup', 'pointercancel']) V.c.addEventListener(t, (e) => {
      I.down = false
      if (def.stick === false) { I.held = false; def.touch?.(P, 'up', e.clientX, e.clientY); return }
      if (I.stick?.id === e.pointerId) { if (def.button && I.stick.far < 10 && performance.now() - I.stick.at < 220) press(); I.stick = null }
      I.held = false
    })
    /** Which way the player wants to go, from keys, a thumb, or the mouse held down. from = where they stand on the screen. */
    P.stick = (from) => {
      const k = kit.axis(); let { x, y } = k
      if (x && y) { x *= 0.707; y *= 0.707 }
      if (I.stick && !x && !y) { x = I.stick.dx; y = I.stick.dy; if (Math.hypot(x, y) < 0.18) x = y = 0 }
      if (I.down && from && !x && !y) { const dx = I.px - from[0], dy = I.py - from[1], d = Math.hypot(dx, dy); if (d > 14) { const q = Math.min(1, d / 90); x = (dx / d) * q; y = (dy / d) * q } }
      return { x, y }
    }
    /** True once for each press, remembered for a moment so an early press still counts. */
    P.hit = () => { if (I.hit > 0) { I.hit = 0; return true } return false }

    /* ---------- a round ---------- */
    P.mine = (i) => owner(i) === 'me'
    const owner = (i) => {
      const M = P.M; if (!M) return 'me'
      const q = M.players[i]
      if (!net.room) return 'me'
      if (q.uid === uid) return 'me'
      const boss = net.boss()
      if (!q.uid || !net.here(q.uid)) return boss ? 'me' : 'boss'
      return 'peer'
    }
    const botted = (i) => { const q = P.M.players[i]; return !q.uid || (q.uid !== uid && !!net.room && !net.here(q.uid)) }
    P.alive = (S = P.S) => S.p.filter((p) => p.out === undefined)
    /** Takes one of our own characters out of the round. */
    P.out = (S, i, why = '') => {
      const p = S.p[i]; if (p.out !== undefined || !P.mine(i) || S.done || S.demo) { if (S.demo && p.out === undefined) { p.out = S.t; p.why = why; def.onOut?.(P, S, i, why) } return }
      p.out = S.t; p.why = why; net.send({ k: 'out', i, t: S.t, why, n: S.round, x: Math.round(p.x), y: Math.round(p.y) }); def.onOut?.(P, S, i, why)
    }
    /** Tells the other computers about something that happened to one of our characters. */
    P.emit = (name, data) => { if (!P.S?.demo) net.send({ k: 'ev', name, data, n: P.S?.round }) }
    P.draws = (S, i) => { const p = S.p[i]; return [p.x + (p._x ?? 0), p.y + (p._y ?? 0)] }
    P.slow = (k, t) => { if (!net.room) { slow = k; slowT = t } }
    P.shout = (text, o = {}) => { shout = { text, t: 0, life: 1.3, c: '#ffffff', ...o } }

    function begin(M, demo) {
      const S = { t: demo ? 0 : -2.9, seed: M.seed + M.round * 977, round: M.round, demo, n: M.players.length, players: M.players, limit: def.limit ?? 60, hard: !!M.hard, p: M.players.map((q, i) => ({ i, cast: q.cast, c: cast[q.cast], in: { x: 0, y: 0, a: 0 }, pts: 0, ai: {} })) }
      S.rnd = kit.seeded(S.seed); P.S = S; P.M = M; P.fx.list.length = 0; I.hit = 0; I.taps.length = 0; I.stick = null; I.down = false
      P.me = demo ? -1 : M.players.findIndex((q) => q.uid === uid || q.me)
      def.make(S, P, M)
      if (!demo) { shout = null; count = 4 }
      return S
    }
    let count = 0
    function advance(dt) {
      const S = P.S, M = P.M; if (!S || !M || paused) return
      let n
      if (net.room && !S.demo) n = Math.floor(((net.clock() - M.at) / 1000 - 2.9 - S.t) / H)
      else { S.left = (S.left ?? 0) + dt; n = Math.floor(S.left / H); S.left -= n * H }
      n = Math.min(n, 90)
      for (let q = 0; q < n; q++) {
        if (S.t < 0) { const c = Math.ceil(-S.t); S.t += H; if (c !== count && c <= 3 && c > 0) { count = c; P.shout(String(c), { life: 0.85 }); kit.tone({ f: 330, d: 0.12, type: 'triangle', v: 0.22 }) } if (S.t >= 0) { S.t = 0; P.shout(def.go ?? 'Go!', { life: 0.9, c: def.accent ?? '#ffd94a' }); kit.tone({ f: 660, to: 880, d: 0.3, type: 'triangle', v: 0.26 }); bell() } continue }
        for (let i = 0; i < S.n; i++) {
          const p = S.p[i]
          if (p._x) { p._x *= 0.86; p._y *= 0.86; if (Math.abs(p._x) + Math.abs(p._y) < 0.3) p._x = p._y = 0 }
          if (p.out !== undefined || S.done !== undefined) { p.in = { x: 0, y: 0, a: 0 }; continue }
          if (i === P.me) p.in = def.read(P, S, i)
          else if (S.demo || (P.mine(i) && botted(i))) p.in = def.think(P, S, i, M.players[i], H) ?? p.in
        }
        def.step(S, H, P); S.t += H
      }
      if (S.demo) { if (P.alive().length <= 1 || S.t > S.limit) { S.end = (S.end ?? 0) + dt; if (S.end > 2.2) demo() } return }
      if (S.done !== undefined) return
      judge(S, M)
    }

    /* ---------- who won ---------- */
    function judge(S, M) {
      if (S.t <= 0 || !net.boss()) return
      const left = P.alive(S).length
      const over = def.over ? def.over(S, P) : left <= (S.n > 1 ? 1 : 0) || S.t >= S.limit
      if (!over) { S.grace = 0; return }
      S.grace = (S.grace ?? 0) + 1 / 60
      if (S.grace < (net.room ? 0.45 : 0.2)) return
      const rank = def.rank ? def.rank(S, P) : S.p.map((p) => p.i).sort((a, b) => (S.p[b].out ?? 1e9) - (S.p[a].out ?? 1e9) || S.p[b].pts - S.p[a].pts)
      const same = def.tie ? def.tie(S, rank[0], rank[1]) : S.n > 1 && Math.abs((S.p[rank[0]].out ?? 1e9) - (S.p[rank[1]].out ?? 1e9)) < 0.02 && S.p[rank[0]].pts === S.p[rank[1]].pts
      const msg = { k: 'end', rank, win: same ? -1 : rank[0], n: S.round, pts: S.p.map((p) => p.pts) }
      net.send(msg); finish(msg)
    }
    function finish(m) {
      const S = P.S, M = P.M; if (!S || !M || S.done !== undefined || m.n !== M.round) return
      S.done = S.t; S.rank = m.rank; S.win = m.win; m.pts?.forEach((v, i) => { if (!P.mine(i)) S.p[i].pts = v })
      M.log.push({ win: m.win, t: S.t, mine: P.me >= 0 ? { out: S.p[P.me].out, pts: S.p[P.me].pts, extra: def.extra?.(S, P.me) ?? 0 } : null })
      if (m.win >= 0) M.wins[m.win]++
      const me = m.win === P.me, name = m.win < 0 ? '' : cast[M.players[m.win].cast].name
      setTimeout(() => { if (P.S !== S) return; P.shout(m.win < 0 ? 'Even! Go again' : me ? 'You win the round' : `${name} wins the round`, { life: 2, size: 0.8, c: m.win < 0 ? '#ffffff' : SEATS[m.win] }); (me || (P.me < 0 && m.win >= 0) ? cheer : sigh)() }, 350)
      def.onEnd?.(P, S, m.win)
      M.next = performance.now() + 2900
    }
    function afterRound() {
      const M = P.M, S = P.S; if (!M || !S || S.demo || S.done === undefined || !M.next || performance.now() < M.next) return
      if (net.room && !net.boss()) { if (performance.now() > M.next + 6000) M.next = 0; return }
      M.next = 0
      const winner = M.wins.findIndex((w) => w >= need)
      const m = winner >= 0 || M.round > need * 2 * S.n + 4 ? { k: 'over', winner: winner >= 0 ? winner : M.wins.indexOf(Math.max(...M.wins)), wins: M.wins } : { k: 'round', at: net.clock() + (net.room ? 250 : 0), round: M.round + 1, wins: M.wins }
      net.send(m); if (m.k === 'round') nextRound(m); else matchOver(m)
    }
    function nextRound(m) { const M = P.M; if (!M) return; M.round = m.round; M.at = m.at; M.wins = m.wins.slice(); begin(M) }
    function startMatch(M) {
      M.round = 1; M.wins = M.players.map(() => 0); M.log = []; M.next = 0
      closeAll(); tools.hidden = false; paused = false; begin(M); P.shout('Round 1', { life: 0.9 })
    }

    /* ---------- sounds everyone shares ---------- */
    const bell = () => { for (const [f, v] of [[1180, 0.1], [1770, 0.05], [2650, 0.03]]) kit.tone({ f, d: 0.7, type: 'sine', v }) }
    const cheer = () => { [0, 4, 7, 12].forEach((n, i) => kit.tone({ f: fx.hz(n), d: 0.22, type: 'triangle', v: 0.16, at: i * 0.09 })); kit.noise({ d: 1.1, v: 0.05, f: 900, to: 2400, type: 'bandpass' }) }
    const sigh = () => { [5, 3, 0].forEach((n, i) => kit.tone({ f: fx.hz(n - 5), d: 0.26, type: 'triangle', v: 0.13, at: i * 0.14 })) }
    P.tell = (hard) => { kit.tone({ f: hard ? 880 : 990, d: 0.07, type: 'square', v: 0.06 }); kit.tone({ f: hard ? 880 : 990, d: 0.09, type: 'square', v: 0.06, at: 0.1 }) }

    /* ---------- playing with people on other computers ---------- */
    const net = (P.net = { room: null, peers: new Map(), off: 0, rtt: 1e9, sent: 0, sync: 0 })
    net.clock = () => performance.now() + net.off
    net.send = (m, to) => { if (net.room) { net.room.send(m, to); net.sent = performance.now() } }
    net.fresh = (q) => performance.now() - q.seen < 3200
    net.here = (u) => u === uid || [...net.peers.values()].some((q) => q.uid === u && net.fresh(q))
    net.boss = () => { if (!net.room) return true; let least = net.room.me; for (const [id, q] of net.peers) if (net.fresh(q)) least = Math.min(least, id); return least === net.room.me }
    const bossId = () => { let least = net.room.me; for (const [id, q] of net.peers) if (net.fresh(q)) least = Math.min(least, id); return least }
    const hello = () => ({ k: 'hi', uid, cast: save.pick, busy: !!(P.M && !P.S?.demo) })
    /** Everyone in the room in the order they came, us included. */
    const people = () => [...net.peers].filter(([, q]) => q.uid && net.fresh(q)).map(([id, q]) => ({ id, uid: q.uid, cast: q.cast, busy: q.busy })).concat({ id: net.room.me, uid, cast: save.pick, me: true }).sort((a, b) => a.id - b.id)

    async function enter(want, code) {
      const old = net.room; net.room = null; old?.leave()
      const room = await window.gameRooms.open({ want, code, seats: 4 })
      net.room = room; net.peers.clear(); net.rtt = 1e9; if (want !== 'back') net.off = 0
      net.stranger = want === 'find' || (want === 'back' && net.stranger)
      room.onmessage = (m, from) => { let q = net.peers.get(from); if (!q) net.peers.set(from, (q = { cast: 0 })); q.seen = performance.now(); take(m, from, q) }
      room.onpeople = (who) => { for (const id of net.peers.keys()) if (!who.includes(id)) net.peers.delete(id); net.send(hello()); lobbyDraw?.() }
      room.onend = async () => {
        if (net.room !== room) return
        for (let i = 0; i < 5; i++) { try { await enter('back', room.code); lobbyDraw?.(); return } catch (e) { if (e.message === 'full') break; await wait(1200 * (i + 1)) } }
        net.room = null; note('The connection was lost', 'Check your internet and try again.')
      }
      net.send(hello()); return room
    }
    function leave() { const r = net.room; net.room = null; r?.leave(); net.peers.clear(); lobbyDraw = null }

    function take(m, from, q) {
      const S = P.S, M = P.M, live = S && !S.demo && M?.id
      switch (m.k) {
        case 'hi': { const fresh = q.uid !== m.uid; q.uid = m.uid; q.cast = clamp(m.cast | 0, 0, cast.length - 1); q.busy = m.busy; if (fresh) net.send(hello(), from); lobbyDraw?.(); break }
        case 'ping': net.send({ k: 'pong', a: m.a, b: net.clock() }, from); break
        case 'pong': { const now = performance.now(), rtt = now - m.a; if (from === bossId() && rtt < net.rtt * 1.25) { net.rtt = Math.min(net.rtt * 1.05, rtt); const off = m.b + rtt / 2 - now; net.off = Math.abs(off - net.off) > 60 ? off : lerp(net.off, off, 0.4) } break }
        case 'match': if (Array.isArray(m.players) && !live) { net.off = m.b + Math.min(net.rtt, 200) / 2 - performance.now(); if (net.rtt < 1e8) net.off = m.b + net.rtt / 2 - performance.now(); startMatch({ id: m.id, kind: 'online', players: m.players.slice(0, 4).map((z) => ({ uid: z.uid, cast: clamp(z.cast | 0, 0, cast.length - 1) })), seed: m.seed, at: m.at }) } break
        case 'round': if (live && m.round > M.round) nextRound(m); break
        case 'over': if (live) matchOver(m); break
        case 'end': if (live) { if (S.done === undefined) finish(m) } break
        case 'out': if (live && m.n === S.round && S.p[m.i] && S.p[m.i].out === undefined && !P.mine(m.i)) { S.p[m.i].out = m.t; S.p[m.i].why = m.why; if (Number.isFinite(m.x + m.y)) { S.p[m.i].x = m.x; S.p[m.i].y = m.y } def.onOut?.(P, S, m.i, m.why) } break
        case 'ev': if (live && m.n === S.round) def.on?.(P, S, m.name, m.data, from); break
        case 's': if (live && m.n === S.round && S.t >= 0) for (const [i, ...v] of m.q) { if (P.mine(i) || !S.p[i] || S.p[i].out !== undefined) continue; correct(S, S.p[i], v, clamp(S.t - m.t, 0, 0.35)) } break
        case 'wave': q.wave = P.time; lobbyDraw?.(); break
      }
    }
    // The first four of a game's shared values are place and speed: x, y, vx, vy.
    const fields = ['x', 'y', 'vx', 'vy', ...(def.sync ?? [])]
    const pack = (p) => [p.i, ...fields.map((f) => { const v = p[f]; return typeof v === 'number' ? Math.round(v * 1000) / 1000 : v }), Math.round(p.in.x * 100) / 100, Math.round(p.in.y * 100) / 100]
    function correct(S, p, v, age) {
      const from = P.draws(S, p.i), n = fields.length
      if (fields.some((f, j) => typeof p[f] === 'number' && !Number.isFinite(v[j]))) return
      fields.forEach((f, j) => { p[f] = v[j] }); def.got?.(S, p); p.in = { x: v[n] || 0, y: v[n + 1] || 0, a: 0 }
      p.x += p.vx * age; p.y += p.vy * age
      p._x = from[0] - p.x; p._y = from[1] - p.y; if (Math.hypot(p._x, p._y) > (def.jump ?? 160)) p._x = p._y = 0
    }
    setInterval(() => {
      if (!net.room) return
      const now = performance.now(), S = P.S
      if (!net.boss()) net.send({ k: 'ping', a: now }, bossId())
      if (now - net.sent > 700 || !P.hello || now - P.hello > 2000) { P.hello = now; net.send(hello()) }
      void S
    }, 600)
    function sync() {
      const S = P.S; if (!net.room || !S || S.demo || S.t < 0 || S.done !== undefined) return
      const now = performance.now(); if (now - net.sync < 62) return; net.sync = now
      const q = S.p.filter((p) => p.out === undefined && P.mine(p.i)).map(pack)
      if (q.length) net.send({ k: 's', n: S.round, t: Math.round(S.t * 1000) / 1000, q })
    }

    /* ---------- screens ---------- */
    let lobbyDraw = null
    const closeAll = () => { if (screen) { screen.remove(); kit.shut(); screen = null } vs = null; lobbyDraw = null; tools.hidden = true; D.body.classList.remove('vs') }
    const menu = (o) => { if (screen) { screen.remove(); kit.shut() } return (screen = fx.menu(o)) }
    const tools = el('div', 'tools'); tools.hidden = true
    const stop = el('button', '', 'Pause'); stop.type = 'button'; stop.tabIndex = -1; tools.append(stop); D.body.append(tools)
    stop.addEventListener('click', () => pause())
    function pause() {
      if (!P.M || P.S?.demo || kit.open()) return
      paused = !net.room; const M = P.M
      menu({ title: net.room ? 'Leave the game?' : 'Paused', lines: net.room ? ['The others keep playing. A bot takes your place.'] : [], buttons: [{ text: 'Keep playing', go: () => { paused = false; screen = null } }, { text: M.kind === 'ladder' ? 'Back to the ladder' : 'Leave', go: () => { paused = false; screen = null; const l = M.kind === 'ladder'; leave(); P.M = null; demo(); l ? ladder() : title() } }] })
    }
    const note = (t, line, go = title) => { P.M = null; demo(); closeAll(); menu({ title: t, lines: [line], buttons: [{ text: 'OK', go }] }) }

    function demo() {
      const pool = cast.map((_, i) => i).sort(() => Math.random() - 0.5).slice(0, def.demoSeats ?? 4)
      begin({ players: pool.map((c) => ({ cast: c, lvl: 0.6 })), seed: Math.floor(Math.random() * 1e6), round: 1, wins: pool.map(() => 0), log: [], kind: 'demo' }, true)
    }

    function title() {
      closeAll(); leave(); P.M = null; demo(); D.body.classList.add('home')
      const on = !!window.gameRooms, done = save.rung >= cast.length || save.hard > 0
      const s = menu({
        title: def.title, cls: 'title', lines: [def.tagline],
        buttons: [
          { text: save.rung || save.hard ? (done && !save.hard ? 'Defend your title' : `Next: ${cast[Math.min(save.rung, cast.length - 1)].name}`) : def.cup, go: () => { D.body.classList.remove('home'); ladder() } },
          { text: 'Play online', id: 'online', go: () => { D.body.classList.remove('home'); on ? online() : note('Online play is not switched on here', 'It works on the site where this game lives. You can still take on the rivals, or play a party with bots.') } },
          { text: 'Party with bots', go: () => { D.body.classList.remove('home'); choose('Who are you?', () => botsParty(), title) } },
          { text: 'How to play', go: () => { D.body.classList.remove('home'); help() } },
        ],
      })
      s.append(el('p', 'small', P.total() ? `Score: ${P.total().toLocaleString('en-US')}` : 'For one to four players'))
    }
    function help() { menu({ title: 'How to play', cls: 'long', lines: def.how, buttons: [{ text: 'Got it', go: title }] }) }

    /** Pick a character. */
    function choose(head, go, back) {
      const grid = el('div', 'cast')
      cast.forEach((c, i) => {
        const ok = usable(i), b = el('button', `who${i === save.pick ? ' on' : ''}`, thumb(i, small(), 'idle', !ok), el('b', '', ok ? c.name : '?')); b.type = 'button'
        b.setAttribute('aria-label', ok ? c.name : `Beat ${c.name} to play as them`); b.disabled = !ok
        b.addEventListener('click', () => { save.pick = i; keep(); for (const o of grid.children) o.classList.toggle('on', o === b); kit.tone({ f: 420 + i * 40, d: 0.09, type: 'triangle', v: 0.18 }) })
        b.addEventListener('keydown', (e) => { if (e.code === 'Space' || e.code === 'Enter') e.stopPropagation() }); grid.append(b)
      })
      menu({ title: head, cls: 'long', body: grid, lines: [cast.every((_, i) => usable(i)) ? '' : 'Beat a rival to play as them.'].filter(Boolean), buttons: [{ text: 'Play', go }, { text: 'Back', go: back }] })
    }
    function botsParty() {
      const pool = cast.map((_, i) => i).filter((i) => i !== save.pick).sort(() => Math.random() - 0.5).slice(0, 3)
      startMatch({ kind: 'party', seed: Math.floor(Math.random() * 1e6), players: [{ me: true, cast: save.pick }, ...pool.map((c) => ({ cast: c, lvl: clamp(0.35 + save.rung * 0.06 + (save.hard ? 0.2 : 0), 0, 0.95) }))] })
    }

    /* ---------- the ladder ---------- */
    const tier = (i) => def.tiers.findLast((t) => i >= t.from)
    function ladder() {
      closeAll(); if (!P.S?.demo) { P.M = null; demo() }
      if (save.rung >= cast.length && !save.hard) { save.hard = 1; save.rung = 0; keep() }
      const all = save.rung >= cast.length, now = Math.min(save.rung, cast.length - 1), box = el('div', 'ladder')
      for (const t of def.tiers) {
        const row = el('div', 'tier', el('h2', '', t.name)), line = el('div', 'cast')
        cast.forEach((c, i) => {
          if (tier(i) !== t) return
          const open = i <= save.rung, b = el('button', `who${i === now ? ' on' : ''}${i < save.rung ? ' won' : ''}`, thumb(i, small(), i < save.rung ? 'sad' : 'idle', !open && !save.hard), el('b', '', open || save.hard ? c.name : '?'), el('i', '', save.best[(save.hard ? 'h' : '') + i] ? save.best[(save.hard ? 'h' : '') + i].toLocaleString('en-US') : i === now ? 'Next' : ''))
          b.type = 'button'; b.disabled = !open; b.setAttribute('aria-label', open ? `Play ${c.name}` : 'Locked')
          b.addEventListener('click', () => fx.close(screen, () => { screen = null; fight(i) })); b.addEventListener('keydown', (e) => { if (e.code === 'Space' || e.code === 'Enter') e.stopPropagation() }); line.append(b)
        })
        row.append(line); box.append(row)
      }
      menu({ title: save.hard ? def.cup2 ?? 'Title defense' : def.cup, cls: 'long', body: box, lines: all ? ['Nobody left to beat. You can still improve any score.'] : [], buttons: [{ text: all ? 'Back' : `Play ${cast[now].name}`, go: () => (all ? title() : fight(now)) }, { text: `You: ${cast[save.pick].name}`, go: () => choose('Who are you?', ladder, ladder) }, ...(all ? [] : [{ text: 'Back', go: title }])] })
    }
    function fight(i) {
      closeAll(); const c = cast[i], lost = save.lost[i] ?? 0
      const me = save.pick === i ? (i + 1) % (def.starters ?? 4) : save.pick
      vs = { a: me, b: i, t: 0 }; D.body.classList.add('vs'); drum()
      const info = el('div', 'bill', el('b', '', c.name), el('span', '', `${tier(i).name}, ${i + 1} of ${cast.length}`), el('span', '', c.from), el('q', '', save.hard ? c.again ?? c.say : c.say))
      if (lost) info.append(el('span', 'coach', `${def.coach}: ${c.tips[Math.min(lost, c.tips.length) - 1]}`))
      menu({ body: info, cls: 'vsmenu', buttons: [{ text: 'Begin', go: () => { D.body.classList.remove('vs'); startMatch({ kind: 'ladder', rung: i, hard: save.hard, seed: Math.floor(Math.random() * 1e6), players: [{ me: true, cast: me }, { cast: i, rival: true, lvl: (i + 1) / cast.length }] }) } }, { text: 'Back', go: ladder }] })
    }
    const drum = () => { for (let i = 0; i < 9; i++) kit.noise({ d: 0.07, v: 0.05 + i * 0.012, f: 420, at: i * 0.055 }); kit.noise({ d: 0.5, v: 0.28, f: 2600, to: 300, at: 0.55 }); kit.tone({ f: 110, to: 55, d: 0.5, type: 'triangle', v: 0.35, at: 0.55 }) }

    function matchOver(m) {
      const M = P.M; if (!M || M.closed) return; M.closed = true; M.wins = m.wins
      const won = m.winner === P.me; tools.hidden = true
      if (M.kind === 'ladder') return ladderResult(M, won)
      const order = M.players.map((_, i) => i).sort((a, b) => M.wins[b] - M.wins[a] || (b === m.winner) - (a === m.winner)), list = el('div', 'cast podium')
      order.forEach((i, r) => { const d = el('div', `who${i === P.me ? ' on' : ''}`, thumb(M.players[i].cast, r ? small() : small() * 1.35, r ? 'sad' : 'cheer'), el('b', '', i === P.me ? 'You' : cast[M.players[i].cast].name), el('i', '', `${M.wins[i]} ${M.wins[i] === 1 ? 'round' : 'rounds'}`)); d.style.setProperty('--seat', SEATS[i]); list.append(d) })
      ;(won ? cheer : sigh)()
      const online = !!net.room, back = () => { P.M = null; if (net.room) { demo(); lobby() } else title() }
      if (M.kind === 'party' && won) { const b = 400; if (b > (save.best.party ?? 0)) { save.best.party = b; keep() } fx.post(P.total()) }
      if (online && won) { save.best.online = Math.min(3000, (save.best.online ?? 0) + 150); keep(); fx.post(P.total()) }
      menu({ title: won ? 'You win the match' : `${cast[M.players[m.winner].cast].name} wins`, body: list, buttons: online ? [{ text: 'Back to the room', go: back }] : [{ text: 'Play again', go: () => { P.M = null; botsParty() } }, { text: 'Menu', go: back }] })
      confetti()
    }
    function ladderResult(M, won) {
      const i = M.rung, c = cast[i], key = (M.hard ? 'h' : '') + i
      vs = { a: M.players[0].cast, b: i, t: 9, won }; D.body.classList.add('vs')
      if (!won) {
        save.lost[i] = (save.lost[i] ?? 0) + 1; keep(); sigh()
        menu({ title: `${c.name} wins`, body: el('div', 'bill', el('q', '', c.win), el('span', 'coach', `${def.coach}: ${c.tips[Math.min(save.lost[i], c.tips.length) - 1]}`)), cls: 'vsmenu', buttons: [{ text: 'Rematch', go: () => fight(i) }, { text: 'Ladder', go: () => { P.M = null; demo(); ladder() } }] })
        return
      }
      const lostRounds = M.log.filter((r) => r.win === 1).length, extra = Math.round(M.log.reduce((a, r) => a + (r.mine?.extra ?? 0), 0) / M.log.length)
      const pts = (i + 1) * 500 * (M.hard ? 2 : 1) + (lostRounds ? 0 : 1000) + clamp(extra, 0, 1000), first = i === save.rung
      const better = pts > (save.best[key] ?? 0); if (better) save.best[key] = pts
      if (first) save.rung++
      delete save.lost[i]; keep(); fx.post(P.total()); cheer(); confetti()
      const lines = el('div', 'bill', el('q', '', c.lose), el('span', '', `${lostRounds ? '' : 'Not a round lost. '}${pts.toLocaleString('en-US')} points${better ? '' : `, your best is ${save.best[key].toLocaleString('en-US')}`}`))
      if (first && !M.hard && i >= (def.starters ?? 4)) lines.append(el('span', 'coach', `${c.name} joins your team`))
      const last = first && save.rung >= cast.length
      menu({ title: last ? (M.hard ? 'Undefeated' : 'You are the champion') : `You beat ${c.name}`, body: lines, cls: 'vsmenu', buttons: last ? [{ text: 'Take a bow', go: () => crown(M.hard) }] : [{ text: save.rung < cast.length && first ? `Next: ${cast[save.rung].name}` : 'Ladder', go: () => { if (first) fight(save.rung); else { P.M = null; demo(); ladder() } } }, { text: 'Menu', go: title }] })
    }
    function crown(hard) {
      closeAll(); const all = el('div', 'cast podium'); cast.forEach((_, i) => all.append(el('div', 'who', thumb(i, 72, 'cheer'))))
      confetti(); setTimeout(confetti, 900); setTimeout(confetti, 1900); cheer()
      menu({ title: hard ? def.prize2 ?? def.prize : def.prize, lines: [hard ? 'You beat everyone twice. There is nothing left to prove.' : def.ending, hard ? '' : 'They all want a rematch, and they have learned something new.'].filter(Boolean), body: all, buttons: [{ text: 'Menu', go: title }] })
    }
    function confetti() { const w = V.w, h = V.h; for (let i = 0; i < 90; i++) P.over.add({ k: 'bit', x: kit.rand(0, w), y: kit.rand(-h * 0.4, 0), vx: kit.rand(-40, 40), vy: kit.rand(60, 260), g: 90, r: kit.rand(4, 8), spin: kit.rand(-7, 7), life: kit.rand(2, 3.6), c: kit.pick([...SEATS, '#ffffff', def.accent ?? '#ffd94a']) }) }
    P.over = fx.parts(300)

    /* ---------- the lobby ---------- */
    function online() {
      const code = D.createElement('input'); Object.assign(code, { maxLength: 4, autocomplete: 'off', autocapitalize: 'characters', spellcheck: false, placeholder: 'Code', id: 'code' }); code.setAttribute('aria-label', 'Room code')
      const go = el('button', 'alt', 'Join'); go.type = 'button'
      const join = () => { const c = code.value.toUpperCase().replace(/[^A-Z]/g, ''); if (c.length === 4) connect('join', c); else code.focus() }
      go.addEventListener('click', join); code.addEventListener('keydown', (e) => { e.stopPropagation(); if (e.code === 'Enter') join() }); code.addEventListener('keyup', (e) => e.stopPropagation()); go.addEventListener('keydown', (e) => e.stopPropagation())
      menu({ title: 'Play online', lines: ['Everyone plays on their own computer or phone. Nobody can chat.'], after: el('div', 'row', el('span', '', 'Got a code?'), code, go), buttons: [{ text: 'Play with friends', go: () => connect('make') }, { text: 'Find other players', go: () => connect('find') }, { text: 'Back', go: title }] })
    }
    async function connect(want, code) {
      closeAll(); if (!P.S?.demo) demo()
      const box = fx.menu({ title: 'Connecting', lines: ['One moment'], buttons: [{ text: 'Cancel', go: () => { leave(); trip++; title() } }] }); screen = box; const me = ++trip
      try { await enter(want, code); if (me !== trip) return leave(); lobby() }
      catch (e) { if (me === trip) note({ full: 'That room is full', gone: 'No room has that code' }[e.message] ?? 'Could not connect', { full: 'Four people are already in it.', gone: 'Check the four letters with your friend.' }[e.message] ?? 'Check your internet and try again.', online) }
    }
    let trip = 0, since = 0
    function lobby() {
      closeAll(); since = performance.now(); net.send(hello())
      const seats = el('div', 'cast seats'), info = el('p', 'small'), copy = el('button', 'alt', 'Copy invitation link'), wave = el('button', 'alt', 'Wave'); copy.type = wave.type = 'button'; copy.id = 'copy'
      for (const b of [copy, wave]) b.addEventListener('keydown', (e) => e.stopPropagation())
      copy.addEventListener('click', async () => { try { await navigator.clipboard.writeText(net.room.link); copy.textContent = 'Copied' } catch { copy.textContent = 'Tell them the code instead' } setTimeout(() => (copy.textContent = 'Copy invitation link'), 2200) })
      let mine = -9; wave.addEventListener('click', () => { mine = P.time; net.send({ k: 'wave' }); kit.tone({ f: 520, to: 780, d: 0.14, type: 'triangle', v: 0.2 }); lobbyDraw?.() })
      const s = menu({ title: 'Room', cls: 'long lobby', body: el('div', '', el('div', 'code'), seats), after: el('div', 'row', copy, wave), buttons: [{ text: 'Start', go: () => { if (net.boss()) launch(); else lobby() } }, { text: 'Change character', go: () => choose('Who are you?', lobby, lobby) }, { text: 'Leave', go: title }] })
      const start = s.querySelector('button:not(.alt)'); s.querySelector('.row').before(info); s.querySelector('.code').textContent = net.room?.code ?? ''
      s.querySelector('h1').textContent = net.stranger ? 'Looking for players' : 'Give your friends this code'
      let was = ''
      lobbyDraw = () => {
        if (!net.room) return
        const all = people(), boss = net.boss(), busy = all.some((q) => q.busy)
        start.hidden = !boss || busy; info.textContent = busy ? 'They are in the middle of a match. You are in the next one.' : !boss ? 'Waiting for the first player to start' : all.length < 4 ? 'Bots take the empty places' : 'Everyone is here'
        const key = JSON.stringify(all.map((q) => [q.uid, q.cast, waving(q)])); if (key === was) return; was = key
        seats.replaceChildren(...[0, 1, 2, 3].map((i) => { const q = all[i], d = el('div', `who${q?.me ? ' on' : ''}${q ? '' : ' empty'}`, ...(q ? [thumb(q.cast, small(), waving(q) ? 'cheer' : 'idle'), el('b', '', q.me ? 'You' : `Player ${i + 1}`)] : [el('b', '', 'Bot')])); d.style.setProperty('--seat', SEATS[i]); return d }))
      }
      const waving = (q) => P.time - (q.me ? mine : net.peers.get(q.id)?.wave ?? -9) < 1.2
      lobbyDraw(); net.room?.list(true && net.stranger)
    }
    function launch() {
      const all = people().slice(0, 4), used = new Set(all.map((q) => q.cast)), spare = cast.map((_, i) => i).filter((i) => !used.has(i)).sort(() => Math.random() - 0.5)
      const players = all.map((q) => ({ uid: q.uid, cast: q.cast })); while (players.length < 4) players.push({ cast: spare.pop() })
      const m = { k: 'match', id: uid + Date.now(), players, seed: Math.floor(Math.random() * 1e6), at: net.clock() + 600, b: net.clock() }
      net.room.list(false); net.send(m); startMatch({ id: m.id, kind: 'online', players: players.map((q) => ({ ...q, lvl: 0.55 })), seed: m.seed, at: m.at })
    }

    /* ---------- drawing ---------- */
    /** Fits a stage of w by h into the window, leaving room for the names at the top. Returns [scale, left, top]. */
    /** Characters on foot: running, dashing into each other, being pushed. o: speed, grip(p), dash, cd, r, pace(p), push, keep(p), bumped(a,b,x,y,force), dashed(p) */
    P.run = (S, dt, o) => {
      const top = o.speed ?? 215, R = o.r ?? 21
      for (const p of S.p) {
        p.cd = Math.max(0, (p.cd ?? 0) - dt); p.stun = Math.max(0, (p.stun ?? 0) - dt); p.nudge = Math.max(0, (p.nudge ?? 0) - dt); p.dash = Math.max(0, (p.dash ?? 0) - dt)
        if (p.out !== undefined) continue
        const grip = (o.grip?.(p) ?? 1) * (p.stun > 0 ? 0.12 : p.dash > 0 ? 0.3 : 1), pace = top * (o.pace?.(p) ?? 1), k = 1 - Math.exp(-dt * 11 * grip)
        p.vx += (p.in.x * pace - p.vx) * k; p.vy += (p.in.y * pace - p.vy) * k
        if (p.in.a && p.cd <= 0 && p.stun <= 0) { let dx = p.in.dx ?? p.in.x, dy = p.in.dy ?? p.in.y; if (!dx && !dy) { dx = p.face ?? 1; dy = 0 } const q = Math.hypot(dx, dy) || 1, f = (o.dash ?? 430) * (p.in.p ?? 1); p.vx = (dx / q) * f; p.vy = (dy / q) * f; p.dash = 0.26; p.cd = p.in.cd ?? o.cd ?? 1.1; o.dashed?.(p); if (P.mine(p.i)) P.emit('dash', p.i) }
        p.x += p.vx * dt; p.y += p.vy * dt; if (Math.abs(p.vx) > 12) p.face = Math.sign(p.vx); p.step = (p.step ?? 0) + Math.hypot(p.vx, p.vy) * dt; o.keep?.(p)
      }
      // Whoever is sorted out first in a crowd gets pushed about the most, so take turns.
      const from = Math.round(S.t / H) % S.n
      for (let g = 0; g < S.n; g++) for (let h = g + 1; h < S.n; h++) {
        const i = (g + from) % S.n, j = (h + from) % S.n, a = S.p[i], b = S.p[j]; if (a.out !== undefined || b.out !== undefined || a.air > 14 || b.air > 14) continue
        const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, r = R * (a.big ?? 1) + R * (b.big ?? 1); if (d >= r) continue
        const nx = dx / d, ny = dy / d, half = (r - d) / 2; a.x -= nx * half; a.y -= ny * half; b.x += nx * half; b.y += ny * half
        const shove = (q, n, by) => { const f = (o.push ?? 400) * (o.power?.(by) ?? 1); q.vx = nx * f * n; q.vy = ny * f * n; q.stun = o.daze ?? 0.42; q.nudge = 0.3; q.hitBy = by.i; if (P.mine(by.i) && !P.mine(q.i)) P.emit('hit', [q.i, by.i, q.vx, q.vy]) }
        const da = a.dash > 0, db = b.dash > 0; if (!da && !db) { o.touch?.(a, b, nx, ny); continue }
        if (da && b.nudge <= 0) { shove(b, 1, a); if (!db) { a.vx *= 0.25; a.vy *= 0.25; a.dash = 0 } o.bumped?.(a, b, (a.x + b.x) / 2, (a.y + b.y) / 2) } if (db && a.nudge <= 0) { shove(a, -1, b); if (!da) { b.vx *= 0.25; b.vy *= 0.25; b.dash = 0 } o.bumped?.(b, a, (a.x + b.x) / 2, (a.y + b.y) / 2) }
      }
    }
    /** Everyone else still playing, nearest first, so that bots do not always pick on the same seat. */
    P.near = (S, p) => S.p.filter((q) => q !== p && q.out === undefined).sort((a, b) => Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b.x - p.x, b.y - p.y))
    /** What the others' computers saw. Returns true if it was about running or shoving. */
    P.runOn = (S, name, d, o) => {
      if (name === 'dash') { const p = S.p[d]; if (p && !P.mine(d)) { p.dash = 0.26; o.dashed?.(p) } return true }
      if (name === 'hit') { const [i, j, vx, vy] = d, p = S.p[i], q = S.p[j]; if (p && q && P.mine(i) && p.out === undefined && p.nudge <= 0 && Number.isFinite(vx + vy)) { p.vx = clamp(vx, -900, 900); p.vy = clamp(vy, -900, 900); p.stun = o.daze ?? 0.42; p.nudge = 0.3; p.hitBy = j; o.bumped?.(q, p, (p.x + q.x) / 2, (p.y + q.y) / 2) } return true }
    }
    P.fit = (w, h, padTop = 74, padBottom = 14) => { const k = Math.min(V.w / w, (V.h - padTop - padBottom) / h); return [k, (V.w - w * k) / 2, padTop + (V.h - padTop - padBottom - h * k) / 2] }
    const faces = new Map()
    const face = (c, sad) => { const k = `${c}${sad}`; let s = faces.get(k); if (!s) { s = fx.sheet(56, 56, (x) => { x.save(); x.beginPath(); x.arc(28, 28, 28, 0, TAU); x.clip(); x.translate(28, 62); x.scale(0.56, 0.56); def.portrait(x, cast[c], { t: 0, pose: sad ? 'sad' : 'idle' }); x.restore() }, 3); faces.set(k, s) } return s }
    function bar(x) {
      const S = P.S, M = P.M; if (!S || S.demo || kit.open()) return
      const n = S.n, w = V.w, tight = w < 560, side = tight ? 6 : 14, each = Math.min((w - side * 2 - (tight ? 0 : 90)) / n, 260), r = tight ? 17 : 23
      for (let i = 0; i < n; i++) {
        const px = n === 2 ? (i ? w - side - each - (tight ? 0 : 0) : side) : side + (w - side * 2 - each * n) / 2 + each * i, p = S.p[i], q = M.players[i]
        const flip = n === 2 && i === 1, cx = flip ? px + each - r - 4 : px + r + 4, cy = r + 10
        x.globalAlpha = p.out !== undefined ? 0.5 : 1
        x.fillStyle = fx.a(def.barColor ?? '#1a1030', 0.72); fx.round(x, px + 2, 7, each - 4, r * 2 + 6, r + 3); x.fill()
        fx.disc(x, SEATS[i], cx, cy, r + 2); fx.disc(x, '#fff6e4', cx, cy, r - 0.5); x.drawImage(face(p.cast, p.out !== undefined), cx - r, cy - r, r * 2, r * 2)
        const tx = flip ? cx - r - 9 : cx + r + 8, name = q.uid === uid || q.me ? 'You' : tight && n > 2 ? cast[p.cast].name.split(' ').pop() : cast[p.cast].name
        x.textAlign = flip ? 'right' : 'left'; x.textBaseline = 'alphabetic'; x.fillStyle = '#ffffff'
        let fs = tight ? 13 : 18; x.font = `${fs}px GameFont, sans-serif`; const room = each - r * 2 - 22; while (x.measureText(name).width > room && fs > 9) { fs--; x.font = `${fs}px GameFont, sans-serif` }
        x.fillText(name, tx, cy - 2)
        for (let k = 0; k < need; k++) { const dx = tx + (flip ? -1 : 1) * (6 + k * (tight ? 13 : 17)); fx.disc(x, M.wins[i] > k ? '#ffe066' : 'rgba(255,255,255,.25)', dx, cy + (tight ? 10 : 12), tight ? 4.5 : 6) }
        const note = def.status?.(S, i); if (note !== undefined) { x.font = `${tight ? 12 : 17}px GameFont, sans-serif`; x.fillStyle = '#ffffff'; x.textAlign = flip ? 'left' : 'right'; x.fillText(note, flip ? px + 14 : px + each - 12, cy + (tight ? 14 : 17)) }
        x.globalAlpha = 1
      }
    }
    function big(x) {
      if (!shout || shout.t > shout.life) return
      const { text, t, life } = shout, w = V.w, h = V.h; let s = Math.min(w * 0.15, h * 0.17, 130) * (shout.size ?? 1); x.font = `${s}px GameFont, sans-serif`; const m = x.measureText(text).width; if (m > w * 0.9) { s *= (w * 0.9) / m; x.font = `${s}px GameFont, sans-serif` }
      const q = Math.min(1, t / 0.22), k = fx.pop(q), a = clamp((life - t) / 0.25, 0, 1)
      x.save(); x.globalAlpha = a; x.translate(w / 2, h * 0.4); x.scale(k, k); x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round'; x.strokeStyle = def.ink ?? '#1a1030'; x.lineWidth = s * 0.24; x.strokeText(text, 0, s * 0.05); x.fillStyle = shout.c; x.fillText(text, 0, 0); x.restore(); x.textBaseline = 'alphabetic'
    }
    function drawVs(x) {
      const { a, b, t } = vs, w = V.w, h = V.h, A = cast[a], B = cast[b], q = fx.out(clamp(t / 0.55, 0, 1)), up = h > w, res = vs.won !== undefined
      const ca = def.sides?.[0] ?? A.c1, cb = def.sides?.[1] ?? B.c1
      const half = (c, one) => { x.save(); x.beginPath(); if (up) { const y0 = h * 0.4 + h * 0.05, y1 = h * 0.4 - h * 0.05; if (one) { x.moveTo(0, 0); x.lineTo(w, 0); x.lineTo(w, y1); x.lineTo(0, y0) } else { x.moveTo(0, y0); x.lineTo(w, y1); x.lineTo(w, h); x.lineTo(0, h) } } else { const o = w * 0.06; if (one) { x.moveTo(0, 0); x.lineTo(w / 2 + o, 0); x.lineTo(w / 2 - o, h); x.lineTo(0, h) } else { x.moveTo(w / 2 + o, 0); x.lineTo(w, 0); x.lineTo(w, h); x.lineTo(w / 2 - o, h) } } x.closePath(); x.clip()
        const cx = up ? w * (one ? 0.3 : 0.7) : w * (one ? 0.24 : 0.76), cy = up ? h * (one ? 0.24 : 0.52) : h * 0.42, g = x.createRadialGradient(cx, cy, 10, cx, cy, Math.max(w, h) * 0.6); g.addColorStop(0, fx.mix(c, '#ffffff', 0.45)); g.addColorStop(0.5, c); g.addColorStop(1, fx.mix(c, '#000000', 0.45)); x.fillStyle = g; x.fillRect(0, 0, w, h)
        x.fillStyle = 'rgba(255,255,255,.1)'; for (let i = 0; i < 12; i++) { const an = (i / 12) * TAU + P.time * 0.12 * (one ? 1 : -1), R = w + h; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(an) * R, cy + Math.sin(an) * R); x.lineTo(cx + Math.cos(an + 0.26) * R, cy + Math.sin(an + 0.26) * R); x.fill() }
        x.fillStyle = 'rgba(0,0,0,.13)'; for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) { const r = 2 + i * 1.1; x.beginPath(); x.arc(one ? w * 0.02 + j * 22 + (i % 2) * 11 : w * 0.98 - j * 22 - (i % 2) * 11, h * (up ? (one ? 0.3 : 0.8) : 0.98) - (8 - i) * 18, r, 0, TAU); x.fill() }
        x.restore() }
      half(cb, false); half(ca, true)
      const size = up ? Math.min(w * 0.0058, h * 0.0028) : Math.min(w * 0.0034, h * 0.0052), bob = Math.sin(P.time * 2.4) * 4
      const guy = (c, one) => { x.save(); const off = (1 - q) * w * 0.6; x.translate(up ? w * (one ? 0.27 : 0.73) + (one ? -off : off) : w * (one ? 0.2 : 0.8) + (one ? -off : off), up ? h * (one ? 0.37 : 0.63) : h * 0.74); x.scale(size * (one ? 1 : -1), size); fx.oval(x, 'rgba(0,0,0,.28)', 0, 2, 46, 9); x.translate(0, res && vs.won === one ? -Math.abs(Math.sin(P.time * 6)) * 14 : 0); def.portrait(x, c, { t: P.time + (one ? 0 : 2), pose: res ? (vs.won === one ? 'cheer' : 'sad') : one ? 'idle' : 'taunt', bob }); x.restore() }
      guy(B, false); guy(A, true)
      if (!res && t > 0.45) { const k = fx.pop(clamp((t - 0.45) / 0.3, 0, 1)), s = Math.min(w, h) * 0.2; x.save(); x.translate(w / 2, h * (up ? 0.4 : 0.3)); x.rotate(-0.08); x.scale(k, k); x.fillStyle = '#ffffff'; fx.star(x, 0, 0, s * 0.95, 14, P.time * 0.2, 0.74); x.fill(); x.font = `${s * 0.75}px GameFont, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = def.ink ?? '#1a1030'; x.fillText('VS', 0, s * 0.04); x.restore(); x.textBaseline = 'alphabetic' }
      if (t < 0.7 && t > 0.5) { x.fillStyle = `rgba(255,255,255,${(0.7 - t) * 1.6})`; x.fillRect(0, 0, w, h) }
    }
    function pads(x) {
      if (!fx.touch || kit.open() || P.S?.demo || P.me < 0) return
      const s = I.stick; if (s && s.far > 6) { x.globalAlpha = 0.28; fx.disc(x, '#ffffff', s.x, s.y, 56); x.globalAlpha = 0.7; fx.disc(x, '#ffffff', s.x + s.dx * 40, s.y + s.dy * 40, 26); x.globalAlpha = 1 }
    }
    if (def.button) { btn = fx.el('button', 'act', def.button); btn.type = 'button'; btn.hidden = true; btn.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); btn.setPointerCapture?.(e.pointerId); press() }); for (const t of ['pointerup', 'pointercancel']) btn.addEventListener(t, () => { I.held = false }) }

    kit.loop((dt) => {
      P.time += dt; I.hit = Math.max(0, I.hit - dt); if (vs) vs.t += dt; if (shout) shout.t += dt
      if (slowT > 0) { slowT -= dt; if (slowT <= 0) slow = 1 }
      if (btn) btn.hidden = !(fx.touch && P.S && !P.S.demo && !kit.open() && P.me >= 0 && P.S.p[P.me].out === undefined)
      advance(dt * slow); afterRound(); sync(); if (!paused) { P.fx.step(dt * slow); def.tick?.(P, dt * slow) } P.over.step(dt)
      if (lobbyDraw && (P.poll = (P.poll ?? 0) + dt) > 0.4) { P.poll = 0; lobbyDraw() }
      if (lobbyDraw && net.stranger && net.boss() && people().length === 4 && performance.now() - since > 1500) launch()
    }, () => {
      V.pace?.(); const x = V.x
      if (vs) drawVs(x); else if (P.S) { x.save(); def.draw(x, P, P.S); x.restore(); bar(x); pads(x); big(x) }
      P.over.draw(x)
    })

    const css = D.createElement('style')
    css.textContent = `
      body .scr.long{background:var(--deep,var(--veil));gap:min(2.2vh,14px)}body .scr.long h1{font-size:clamp(28px,6.4vmin,60px)}body .scr button.alt{text-shadow:none}
      body .scr h2{font:400 clamp(16px,2.8vmin,22px)/1 GameFont,sans-serif;margin:0;opacity:.9}
      body .scr .cast{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
      body .scr .who,body .scr button.who{display:flex;flex-direction:column;align-items:center;gap:2px;width:112px;padding:8px 4px 9px;margin:0;border-radius:14px;background:var(--card,rgb(255 255 255/.16));color:var(--card-fg,#fff);border:3px solid transparent;font-size:16px;line-height:1.1;box-sizing:border-box}
      body .scr .who b{font:400 16px/1.1 GameFont,sans-serif}body .scr .who i{font:600 13px/1.2 system-ui,sans-serif;font-style:normal;opacity:.85;min-height:1em}
      body .scr .who.on{border-color:var(--title,#fff);background:var(--card-on,rgb(255 255 255/.3))}body .scr button.who:disabled{cursor:default;opacity:.6;filter:none}
      body .scr .who.won{opacity:.92}body .scr .podium .who,body .scr .seats .who{border-color:var(--seat,transparent)}body .scr .seats .who{min-height:126px;justify-content:flex-end}body .scr .seats .empty{opacity:.55;border-style:dashed;justify-content:center}
      body .scr .ladder{display:flex;flex-direction:column;gap:12px}body .scr .tier{display:flex;flex-direction:column;gap:7px;align-items:center}
      body .scr .small{font-size:15px;opacity:.9}
      body .scr .code{font:400 clamp(54px,15vmin,110px)/1.1 GameFont,sans-serif;letter-spacing:.12em;margin-right:-.12em;color:var(--title,#fff)}
      body .scr input{font:400 24px/1 GameFont,sans-serif;width:5.2em;text-align:center;text-transform:uppercase;padding:.5em;border-radius:12px;border:0;background:#fff;color:#111;user-select:text;-webkit-user-select:text}
      body .vsmenu{justify-content:flex-end;padding-bottom:max(18px,3vh);background:linear-gradient(transparent 38%,rgb(0 0 0/.62) 78%);gap:10px}
      body .vsmenu h1{font-size:clamp(30px,7.5vmin,72px);text-shadow:0 3px 0 rgb(0 0 0/.35)}
      body .vsmenu .bill{display:flex;flex-direction:column;gap:5px;align-items:center;max-width:34em;font-size:clamp(15px,2.4vmin,19px);text-shadow:0 1px 3px rgb(0 0 0/.6);color:#fff}
      body .vsmenu .bill b{font:400 clamp(30px,7vmin,64px)/1 GameFont,sans-serif}body .vsmenu .bill q{font-style:italic;quotes:'“' '”'}body .vsmenu .bill .coach{background:rgb(255 255 255/.92);color:#222;text-shadow:none;border-radius:12px;padding:8px 14px;font-weight:600}
      .tools{position:fixed;left:10px;bottom:10px;z-index:8}.tools[hidden]{display:none}.tools button{border:0;background:rgb(0 0 0/.28);color:#fff;border-radius:9px;font:600 12px/1 system-ui;padding:9px 11px;cursor:pointer}
      .act{position:fixed;right:22px;bottom:64px;z-index:7;width:96px;height:96px;border-radius:50%;border:4px solid #fff;background:var(--btn,#fff);color:var(--btn-fg,#111);font:400 20px/1 GameFont,sans-serif;touch-action:none;opacity:.92;padding:0}.act[hidden]{display:none}.act:active{transform:scale(.93)}
      @media(max-height:480px){body .scr{gap:8px;padding:10px}body .vsmenu .bill b{font-size:30px}body .scr button{padding:.55em 1.2em}.act{bottom:46px;width:82px;height:82px}body .vsmenu .bill{gap:2px}}
      @media(max-width:480px){body .scr .who,body .scr button.who{width:81px;padding:6px 2px}body .scr .who b{font-size:14px}}`
    D.head.append(css)
    if (def.beat) fx.music(def.bpm ?? 120, (s, t, play) => def.beat(s, t, play, P))
    window.P = P // for tests
    Object.assign(P, { begin, def, title, fight, startMatch, ladder, choose, lobby, connect, crown, online, uid, wait, bell })
    D.fonts.load('40px GameFont').finally(() => { const c = window.gameRooms?.invited; if (c) { demo(); choose('Who are you?', () => connect('back', c), title) } else title() })
    return P
  }
})()
