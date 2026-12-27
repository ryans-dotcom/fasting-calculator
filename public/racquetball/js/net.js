// Two players on two computers.
//
// Each computer runs the whole match. Whoever hits the ball tells the other exactly how, and both
// fly the same path from it. Whoever should have reached the ball decides whether they did, so what
// you see on your own screen is always what counts for you.
//
// Pipes carry small packets both ways and may drop some. Link adds what games need on top: events
// that always arrive once and in order, the other player's latest position, and a shared clock.
const secs = () => performance.now() / 1000
const tidy = (k, v) => (typeof v === 'number' && !Number.isInteger(v) ? Math.round(v * 1e4) / 1e4 : v)
const LETTERS = 'ABCDEFGHJKMNPQRSTVWXYZ23456789'
export const newCode = () => Array.from({ length: 4 }, () => LETTERS[Math.floor(Math.random() * LETTERS.length)]).join('')
export const cleanCode = (s) => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 4)

/* ---------- pipes ---------- */
// A pipe has send(packet), close(), rate (packets a second) and calls onpacket / onlost.

let lobby
/** The live room of a Claude artifact, or null anywhere else. */
export const claudeRoom = () => (lobby ??= window.claude?.use ? Promise.race([window.claude.use('room').catch(() => null), new Promise((r) => setTimeout(() => r(null), 20000))]) : Promise.resolve(null))

async function roomPipe(code) {
  const base = await claudeRoom()
  if (!base) throw new Error('Live play is not available in this view. Sign in to Claude and open the shared game there.')
  const room = await base.join('kr-' + code.toLowerCase())
  const pipe = { rate: 28, onpacket() {}, onlost() {}, send: (p) => room.presence({ p }).catch(() => {}), close() { off(); room.leave().catch(() => {}) } }
  const off = room.onPeers((c) => {
    for (const q of c.peers) if (!q.sameTab && q.kind !== 'agent' && q.presence?.p) pipe.onpacket(q.presence.p)
    for (const q of c.left) if (q.presence?.p) pipe.onlost(q.presence.p.i)
  }, () => pipe.onlost())
  return pipe
}

let peerLib
const loadPeer = () => (peerLib ??= new Promise((ok, no) => { const s = document.createElement('script'); s.src = new URL('../vendor/peerjs.min.js', import.meta.url).href; s.onload = () => ok(window.Peer); s.onerror = () => { peerLib = null; no(new Error('Could not load the online part of the game.')) }; document.head.append(s) }))
const PEER_ERRORS = { 'unavailable-id': 'That code is taken. Try again.', 'peer-unavailable': 'No game found with that code. Check it with your friend, and make sure their game is still open.', network: 'Lost the connection to the matchmaking server.', 'browser-incompatible': 'This browser cannot play online.' }

async function peerPipe(code, host) {
  const Peer = await loadPeer(), id = 'knockout-racquetball-' + code.toLowerCase(), opts = window.PEER_OPTIONS || {}
  const peer = host ? new Peer(id, opts) : new Peer(opts), conns = new Map()
  const pipe = { rate: 40, onpacket() {}, onlost() {}, send(p) { for (const c of conns.values()) if (c.open && (c.dataChannel?.bufferedAmount || 0) < 40000) c.send(p) }, close() { peer.destroy() } }
  const wire = (c) => { conns.set(c.peer, c); c.on('data', (p) => { c.who = p.i; pipe.onpacket(p) }); c.on('close', () => { conns.delete(c.peer); pipe.onlost(c.who) }) }
  await new Promise((ok, no) => {
    const slow = setTimeout(() => no(new Error(host ? 'Could not reach the matchmaking server. Check your connection and try again.' : 'Could not connect. Some work and school networks block this.')), 15000)
    const good = () => { clearTimeout(slow); ok() }
    peer.on('error', (e) => { clearTimeout(slow); no(new Error(PEER_ERRORS[e.type] || 'Could not connect. Try again.')) })
    peer.on('open', () => { if (host) good(); else { const c = peer.connect(id, { reliable: false, serialization: 'json' }); c.on('open', () => { wire(c); good() }) } })
    peer.on('connection', (c) => c.on('open', () => wire(c)))
    peer.on('disconnected', () => { if (!peer.destroyed) peer.reconnect() })
  }).catch((e) => { peer.destroy(); throw e })
  return pipe
}

/** Two tabs of the same browser. Used for testing (?net=tabs), with an optional pretend delay and loss. */
async function tabPipe(code) {
  const q = new URLSearchParams(location.search), lag = +q.get('lag') || 0, loss = +q.get('loss') || 0, ch = new BroadcastChannel('kr-' + code)
  const pipe = { rate: 30, onpacket() {}, onlost() {}, send(p) { if (Math.random() < loss) return; const s = JSON.stringify(p, tidy); setTimeout(() => { try { ch.postMessage(s) } catch { /* closed meanwhile */ } }, lag * (0.8 + Math.random() * 0.4)) }, close() { ch.close() } }
  ch.onmessage = (e) => pipe.onpacket(JSON.parse(e.data))
  return pipe
}

export async function connect(code, host) {
  const kind = new URLSearchParams(location.search).get('net')
  const pipe = kind === 'tabs' ? await tabPipe(code) : (window.claude?.use && kind !== 'peer') ? await roomPipe(code) : await peerPipe(code, host)
  return new Link(pipe, code, host)
}

/* ---------- link ---------- */
export class Link {
  constructor(pipe, code, host) {
    this.pipe = pipe; this.code = code; this.host = host; this.id = Math.random().toString(36).slice(2, 8); this.other = null
    this.out = []; this.seq = 0; this.got = 0; this.n = 0; this.lastN = -1; this.state = {}; this.peerState = null; this.heard = 0; this.on = () => {}; this.onlost = () => {}; this.full = false
    this.rtt = 0.12; this.offset = 0; this.samples = []; this.echo = null; this.dead = false
    pipe.onpacket = (p) => this.receive(p)
    pipe.onlost = (who) => { if (!who || who === this.other) this.lose() }
    this.timer = setInterval(() => this.tick(), 1000 / pipe.rate)
  }
  /** Sends an event that is guaranteed to arrive, in order. */
  send(type, d = {}) { this.out.push([++this.seq, type, JSON.parse(JSON.stringify(d, tidy))]) }

  tick() {
    if (this.dead) return
    const t = secs()
    // If this computer itself was busy (loading a court, say), the silence was ours: give the other side time.
    if (this.ticked && t - this.ticked > 0.8) this.heard = Math.max(this.heard, t - 6)
    this.ticked = t
    if (this.other && this.heard && t - this.heard > 14) { this.lose(); return }
    this.pipe.send(JSON.parse(JSON.stringify({ i: this.id, h: this.host ? 1 : 0, w: this.other, n: ++this.n, t, a: this.got, s: this.state, e: this.out.slice(0, 7), k: this.echo ? [this.echo[0], t - this.echo[1]] : null }, tidy)))
  }
  receive(p) {
    if (this.dead || !p || typeof p !== 'object' || p.i === this.id || !!p.h === this.host) return
    if (this.other && p.i !== this.other) return
    if (p.w && p.w !== this.id) { if (!this.host && !this.other) { this.full = true; this.on('full', {}) } return }
    if (!this.other) { this.other = p.i; this.on('joined', {}) }
    if (p.n <= this.lastN) return
    const t = secs()
    this.lastN = p.n; this.heard = t; this.echo = [p.t, t]
    if (p.k) {
      const rtt = Math.max(0, t - p.k[0] - p.k[1])
      this.samples.push({ rtt, off: p.t + rtt / 2 - t }); if (this.samples.length > 40) this.samples.shift()
      const best = this.samples.reduce((a, b) => (b.rtt < a.rtt ? b : a)); this.offset = best.off; this.rtt += (rtt - this.rtt) * 0.1
    }
    this.out = this.out.filter((e) => e[0] > p.a)
    if (p.s) { this.peerState = p.s; this.peerAt = p.t }
    for (const [seq, type, d] of Array.isArray(p.e) ? p.e : []) if (seq === this.got + 1) { this.got = seq; this.on(type, d) }
  }
  /** Seconds since the other player was where their latest packet says. */
  get age() { return this.peerAt === undefined ? 0 : Math.max(0, secs() + this.offset - this.peerAt) }
  lose() { if (this.dead) return; this.close(); this.onlost() }
  close() { if (this.dead) return; this.dead = true; clearInterval(this.timer); this.pipe.close() }
}

/* ---------- a match over a link ---------- */
/** Connects a Match to the other computer. me is 0 for the host and 1 for the guest. */
export function wire(match, link, me) {
  const foe = match.players[1 - me], mine = match.players[me]
  match.send = (type, d) => link.send('m.' + type, d)
  // The two match clocks tick at the same speed but started at different moments.
  const toMine = (t) => { const s = link.peerState; return s?.m === undefined ? t : t - (s.m + link.age - match.t) }
  foe.remote = (dt) => {
    const s = link.peerState
    if (s?.x === undefined) return
    const a = Math.min(0.25, link.age), tx = s.x + s.vx * a, tz = s.z + s.vz * a, k = 1 - Math.exp(-dt * 14)
    foe.vx = s.vx; foe.vz = s.vz
    if (Math.hypot(tx - foe.x, tz - foe.z) > 2.5) { foe.x = tx; foe.z = tz } else { foe.x += s.vx * dt + (tx - foe.x) * k; foe.z += s.vz * dt + (tz - foe.z) * k }
    foe.hold = s.b ? { type: s.b, t0: match.t - 0.3 } : null
    if (foe.dive && match.t - foe.dive.t0 > 0.8) foe.dive = null
  }
  const share = () => { link.state = { m: match.t, x: mine.x, z: mine.z, vx: mine.vx, vz: mine.vz, b: mine.hold?.type || 0 } }
  const act = {
    serve: (d) => match.applyServe(d.server), court: (d) => match.setCourt(d.k),
    hit: (d) => { const t = toMine(d.t); d.late = match.t - t; match.launch({ ...d, t, p: foe.id }); if (d.star) foe.stars = Math.max(0, foe.stars - 1) },
    point: (d) => match.point(d), up: (d) => match.getUp(foe, d.h), out: () => match.finish(me, 'ko'),
    dive: (d) => { foe.dive = { t0: match.t, dx: d.dx, dz: d.dz }; match.emit('dive', { p: foe }) },
    item: (d) => match.addItem(d), pick: (d) => { const it = match.items.find((q) => q.id === d.id); if (it) match.takeItem(foe, it) },
    use: (d) => match.applyItem({ ...d, p: foe.id }), slip: () => match.slip(foe), bonk: (d) => { foe.staggerUntil = match.t + 0.7; match.emit('bonk', { p: foe, pos: d.pos }) },
    bubble: (d) => match.applyBubble({ ...d, t: toMine(d.t), p: foe.id }), taunt: (d) => match.emit('taunt', { p: foe, k: String(d.k) }),
  }
  return { share, handle(type, d) { if (type.startsWith('m.')) act[type.slice(2)]?.(d) } }
}
