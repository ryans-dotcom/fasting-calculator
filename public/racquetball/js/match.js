// The rules, the players and the fight. No graphics here: this runs the same in the browser,
// on both computers of an online game, and in the balance test.
import { W, L, H, SHORT, SERVICE, clamp, lerp, hyp, baseEnv, simulate, at, aimAt, SHOTS, solveServe } from './physics.js'
import { ITEMS, COURT_EVENTS } from './roster.js'

const LEAD = 0.09                       // seconds between pressing the button and strings meeting ball
const DIVE = { dur: 0.34, speed: 9, rest: 0.42, reach: 0.6 }
const other = (i) => 1 - i

export const gauss = (r) => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(6.283185 * r())

export function makePlayer(id, o) {
  return {
    id, ctrl: o.ctrl, name: o.name, foe: o.foe || null, stats: o.stats, assist: o.assist ?? 1,
    x: 0, z: 9, vx: 0, vz: 0, input: { x: 0, z: 0 },
    health: 100, score: 0, stars: 0, armed: false, downs: 0, perfects: 0,
    hold: null, buffer: null, swing: null, dive: null, recoverUntil: 0, staggerUntil: 0, frozenUntil: 0, slipUntil: 0,
    fx: {}, item: null, nextBall: null, history: [], side: 1, tell: null, mash: 0, lastSwing: null,
    weakCool: 0, weakCount: 0, tally: { perfect: 0, winners: 0, aces: 0, longest: 0, dives: 0 },
  }
}

export class Match {
  constructor(o) {
    this.o = o
    this.t = 0
    this.role = o.role || 'solo'
    this.chaos = !!o.chaos
    this.target = o.target || 7
    this.pace = o.pace || 1
    this.rng = o.rng || Math.random
    this.players = o.players.map((p, i) => makePlayer(i, p))
    this.state = 'idle'; this.since = 0; this.server = o.server ?? 0
    this.ball = null; this.turn = 0; this.hits = 0; this.rally = 0
    this.items = []; this.traps = []; this.nextItem = 4; this.itemId = 1
    this.court = null; this.points = 0
    this.listeners = []
    this.send = null                    // set by the online layer
    this.tmp = {}
  }

  on(f) { this.listeners.push(f) }
  emit(type, d = {}) { for (const f of this.listeners) f(type, d) }
  go(state) { this.state = state; this.since = this.t }
  mine(p) { return p.ctrl !== 'remote' }
  get lead() { return this.role !== 'guest' }

  /* ---------- between points ---------- */
  start() { this.beginServe(this.server) }

  beginServe(server) {
    if (!this.lead) return
    this.applyServe(server)
    this.send?.('serve', { server })
  }

  applyServe(server) {
    this.server = this.turn = server
    this.ball = null; this.hits = 0; this.rally++; this.pending = null
    this.traps = []
    for (const p of this.players) {
      p.swing = p.hold = p.buffer = p.dive = p.tell = p.plan = null
      p.recoverUntil = p.staggerUntil = p.slipUntil = p.frozenUntil = 0
      p.history = []; p.weakCount = 0; p.weakCool = 0; p.back = 0; p.down = false
      p.spot = p.id === server ? { x: 0, z: 6.25 } : { x: 0.6, z: 10.6 }
    }
    if (this.chaos && this.lead) this.maybeCourt()
    this.go('reset')
    this.emit('reset', { server })
  }

  maybeCourt() {
    this.points++
    if (this.points % 2 === 0) {
      const keys = Object.keys(COURT_EVENTS).filter((k) => k !== this.court)
      this.setCourt(keys[Math.floor(this.rng() * keys.length)])
      this.send?.('court', { k: this.court })
    } else if (this.court) { this.setCourt(null); this.send?.('court', { k: null }) }
  }
  setCourt(k) { this.court = k; this.emit('court', { k }) }

  /* ---------- helpers ---------- */
  env() {
    const e = baseEnv()
    if (this.court === 'moon') e.g = 5
    if (this.court === 'bouncy') e.floor = 0.93
    if (this.court === 'bumpers') e.bumpers = BUMPERS
    return e
  }
  speedOf(p) {
    let s = p.stats.speed
    if (p.foe) { s *= 1 - 0.035 * (this.o.mercy || 0); if (p.foe.ai.rage && (p.downs || p.health < 45)) s *= 1.05 }
    if (p.fx.rocket > this.t || this.court === 'disco') s *= 1.4
    if (p.fx.chicken > this.t) s *= 0.8
    if (p.fx.shrink > this.t) s *= 0.9
    if (p.staggerUntil > this.t) s *= 0.32
    if (p.hold || p.buffer) s *= 0.86
    return s
  }
  reachOf(p) {
    let r = p.stats.reach || 1.25
    if (p.fx.big > this.t) r += 0.75
    if (p.fx.chicken > this.t) r -= 0.3
    if (p.fx.shrink > this.t) r -= 0.35
    if (p.dive && this.t < p.dive.t0 + DIVE.dur + 0.12) r += DIVE.reach
    return r
  }
  /** Rallies heat up: every shot after the fifth is a little faster, and marathons get out of hand. */
  get heat() { return 1 + clamp((this.hits - 5) * 0.014, 0, 0.22) + clamp((this.hits - 24) * 0.012, 0, 0.6) }
  stuck(p) { return p.frozenUntil > this.t || p.slipUntil > this.t || p.down }
  ballAt(t = this.t, out = {}) { return this.ball ? at(this.ball.path, t - this.ball.t0, out) : null }

  /** The best place to stand, and when, for p to play the ball now in flight. */
  intercept(p, react = 0) {
    const b = this.ball
    if (!b || b.path.front < 0) return null
    const { path } = b, now = this.t - b.t0, speed = this.speedOf(p), reach = this.reachOf(p), pos = this.tmp
    let best = null, low = Infinity
    for (let s = Math.max(now + 0.08, path.front + 0.05); s < path.end.t - 0.02; s += 1 / 30) {
      at(path, s, pos)
      if (pos.y > 2.35 || pos.y < 0.07) continue
      for (const side of [1, -1]) {
        const want = pos.x - side * 0.72, sx = clamp(want, -W / 2 + 0.35, W / 2 - 0.35), sz = clamp(pos.z + 0.12, 0.5, L - 0.4)
        const off = Math.abs(pos.x - sx)
        if (off < 0.3 && Math.abs(want - sx) > 0.1) continue
        const d = hyp(sx - p.x, sz - p.z), slack = s - now - react - Math.max(0, d - (reach - 0.8)) / speed
        let c = Math.abs(pos.y - 0.95) * 0.5 + (s - now) * 0.16 + (side < 0 ? 0.12 : 0) + d * 0.05
        if (slack < 0) c += 10 - slack * 20
        else c += Math.max(0, 0.22 - slack) * 2.4
        if (p.spotT !== undefined && p.spotRally === b.id) c += Math.abs(s - p.spotT) * 0.45 + (p.spotSide !== side ? 0.12 : 0)
        if (c < low) { low = c; best = { s, t: b.t0 + s, x: sx, z: sz, side, slack, bx: pos.x, by: pos.y, bz: pos.z } }
      }
    }
    if (best) { p.spotT = best.s; p.spotRally = b.id; p.spotSide = best.side }
    return best
  }

  /** When the ball will be in p's strike zone if they keep doing what they are doing. */
  contact(p, horizon = 1.2) {
    const b = this.ball
    if (!b || this.turn !== p.id || b.path.front < 0) return null
    const { path } = b, now = this.t - b.t0, reach = this.reachOf(p), pos = this.tmp
    let tin = -1, tout = -1, low = Infinity, best = null
    for (let s = Math.max(now, path.front + 0.03); s < Math.min(path.end.t, now + horizon); s += 1 / 60) {
      at(path, s, pos)
      const k = Math.min(s - now, 0.22) * 0.6
      const px = clamp(p.x + p.vx * k, -W / 2, W / 2), pz = clamp(p.z + p.vz * k, 0, L)
      const d = hyp(pos.x - px, pos.z - pz)
      if (d > reach || pos.y > 2.5) { if (tin >= 0) break; continue }
      if (tin < 0) tin = s
      tout = s
      const c = Math.abs(d - 0.72) + Math.abs(pos.y - 0.95) * 0.35 + (s - now) * 0.1
      if (c < low) { low = c; best = { t: s + b.t0, x: pos.x, y: pos.y, z: pos.z } }
    }
    if (!best) return null
    best.tin = tin + b.t0; best.tout = tout + b.t0
    return best
  }

  /* ---------- what a person's buttons do ---------- */
  press(p, type) {
    if (this.stuck(p)) return
    if (this.state === 'serve' && p.id === this.server) { if (!p.hold) p.hold = { type, t0: this.t }; return }
    if (this.state !== 'rally' || p.swing || p.recoverUntil > this.t) return
    p.hold = { type, t0: this.t }
    p.buffer = null
  }

  serveMeter(p) {
    if (!p.hold) return 0
    const k = ((this.t - p.hold.t0) / 0.75) % 2
    return k < 1 ? k : 2 - k
  }

  release(p, aim) {
    const h = p.hold
    if (!h) return
    p.hold = null
    if (this.state === 'serve' && p.id === this.server) {
      const m = Math.max(0.12, h.t0 + 0.09 > this.t ? 0.5 : 1 - Math.abs(1 - (this.t - h.t0) / 0.75 % 2))
      const q = m > 0.86 ? 1 : m > 0.6 ? 0.75 : 0.5
      this.doServe(p, h.type, aim, q)
      return
    }
    if (this.state !== 'rally' || this.turn !== p.id) { if (this.turn !== p.id && this.t - h.t0 < 0.25) this.whiff(p, 0.12); return }
    const c = this.contact(p), charge = clamp((this.t - h.t0 - 0.12) / 0.75, 0, 1), left = c ? c.t - LEAD - this.t : 9
    if (!c || left > 0.42) { p.buffer = { type: h.type, aim, charge, until: this.t + 0.42 }; return }
    const win = 1 + p.stats.control * 0.12, e = Math.abs(left)
    const q = e < 0.062 * win ? 1 : e < 0.135 * win ? 0.82 : e < 0.24 ? 0.62 : 0.42
    const t = left < 0 ? this.t + 0.055 : left > 0.24 ? Math.max(this.t + LEAD, (c.tin + c.t) / 2) : c.t
    this.schedule(p, { t, type: h.type, aim, q, charge, late: left < 0 })
  }

  serveAsHuman(p, type, aim, q) { this.doServe(p, type, aim, q) }

  toggleStar(p) { if (p.stars > 0 && this.state !== 'over') { p.armed = !p.armed; this.emit('arm', { p }) } }

  startDive(p, dx, dz) {
    if (this.stuck(p) || p.dive || p.recoverUntil > this.t || this.state !== 'rally') return
    let d = hyp(dx, dz)
    if (d < 0.2) {
      const s = this.turn === p.id && this.intercept(p)
      if (!s) return
      dx = s.x - p.x; dz = s.z - p.z; d = hyp(dx, dz) || 1
    }
    p.dive = { t0: this.t, dx: dx / d, dz: dz / d }
    p.tally.dives++
    this.emit('dive', { p })
    if (this.mine(p)) this.send?.('dive', { p: p.id, dx: p.dive.dx, dz: p.dive.dz })
  }

  whiff(p, rest = 0.28) {
    p.swing = { t0: this.t, t: this.t + 0.1, miss: true, pos: { x: p.x + p.side * 0.8, y: 1, z: p.z - 0.2 } }
    p.recoverUntil = this.t + rest + 0.1
    this.emit('whiff', { p })
  }

  schedule(p, s) {
    const pos = this.ballAt(s.t, {})
    p.side = pos.x >= p.x ? 1 : -1
    p.swing = { t0: this.t, pos, ...s }
    p.buffer = null; p.hold = null
  }

  /* ---------- hitting ---------- */
  doServe(p, type, aim, q) {
    if (this.state !== 'serve' || p.swing) return
    p.hold = null
    p.side = 1
    const pos = { x: p.x + 0.62, y: 0.95, z: p.z - 0.15 }
    p.swing = { t0: this.t, t: this.t + 0.2, pos, type, aim, q, charge: q, serve: true }
    this.emit('toss', { p, pos })
  }

  strike(p) {
    const s = p.swing, now = s.t, foe = this.players[other(p.id)], env = this.env()
    let pos
    if (s.serve) pos = s.pos
    else {
      pos = this.ballAt(now, {})
      const d = hyp(pos.x - p.x, pos.z - p.z)
      if (d > this.reachOf(p) + 0.3 || this.turn !== p.id) { p.swing = null; this.whiff(p, 0.2); return }
    }
    if (this.ball && !s.serve && now - this.ball.t0 >= this.ball.path.end.t) return
    const prev = this.ball, c = { x: clamp(pos.x, -W / 2 + 0.1, W / 2 - 0.1), y: clamp(pos.y, 0.12, 3), z: pos.z }
    const st = p.stats, ai = !!p.foe
    let { type, q } = s, special = null, star = false, speedK = this.pace * (s.serve ? 1 : this.heat), view = null, y = null
    const starBall = prev && prev.star && !s.serve
    if (starBall) q = Math.min(q, ai ? 0.55 : 0.82)
    if (s.special) { special = p.foe.special; type = special.type; Object.assign(env, special.env); speedK *= special.speed; view = special.view; y = special.y }
    if (p.armed && p.stars > 0) { star = true; p.stars--; p.armed = false; type = type === 'lob' ? 'drive' : type; q = 1 }
    const nb = p.nextBall
    if (nb) {
      p.nextBall = null
      if (nb === 'fire') { speedK *= 1.3; view = 'fire' }
      if (nb === 'curve') { env.curve = (this.rng() < 0.5 ? -1 : 1) * 24; view = 'curve' }
      if (nb === 'beach') { env.r = 0.3; env.g *= 0.42; speedK *= 0.62; view = 'beach' }
      if (nb === 'triple') view = 'decoys'
    }
    if (env.zig) env.zig *= s.aim < 0 ? -1 : 1
    if (special && env.curve) env.curve *= (foe.x > 0 ? -1 : 1)

    const stretch = s.serve ? 0 : clamp((hyp(c.x - p.x, c.z - p.z) - 0.85) / 0.7, 0, 1)
    let err = ((1 - q) * 0.72 + stretch * 0.22 + (p.dive ? 0.18 : 0)) * (1 - st.control * 0.09)
    if (ai) err *= 0.5
    if (star || special) err = 0
    const g1 = gauss(this.rng), g2 = gauss(this.rng), edge = W / 2 - env.r - 0.12
    let aimX = clamp(s.aim * edge + g1 * err * 1.1 + (s.late ? 0.35 * p.side : 0), -edge, edge)
    const S = SHOTS[type], charge = s.charge || 0
    let v
    if (s.serve) {
      // Serving from the middle, a corner aim would come straight back at the server, so aim for the gap.
      v = solveServe(c, type, aimX * 0.62, q + st.power * 0.12, { ...env })
    } else {
      let speed = S.speed * speedK
      if (type !== 'lob') speed += charge * 3.4 + q * 2 + st.power * 0.8 + (star ? 6 : 0) - stretch * 1.5
      let ty = y ?? S.y
      if (type === 'drive') ty = ty + (1 - q) * 0.75 + g2 * err * 0.25 - charge * 0.12
      if (type === 'lob') ty = clamp(ty + g2 * err * 0.7, 3, H - 0.5)
      if (type === 'kill') ty = ai ? ty + Math.abs(g2) * err * 0.5 + (1 - q) * 0.2 : ty + g2 * err * 0.24 + (1 - q) * 0.1
      if (star && type === 'kill') ty = 0.2
      if (star && type === 'drive') ty = 0.75
      if (s.botch === 'skip') ty = -0.5
      if (s.botch === 'sitter') { ty = 2.6; speed = 11 * this.pace; aimX *= 0.3 }
      if (ty < env.r + 0.02 && ty > -0.2 && !ai) ty = -0.35
      v = aimAt(c, aimX, ty, speed, env)
    }
    const data = {
      p: p.id, t: now, pos: c, v, env, type, q, charge, star, serve: !!s.serve, special: !!special, view,
      side: p.side, dive: !!p.dive, counter: !!(prev && prev.special && !s.serve && q >= 0.8 && !ai),
    }
    this.launch(data)
    this.send?.('hit', data)
    this.afterHit(p, foe, prev, data)
  }

  /** Puts a ball in flight. Both computers call this with the same data for every hit. */
  launch(d) {
    const p = this.players[d.p], path = simulate(d.pos, d.v, d.env)
    this.ball = { id: `${this.rally}-${this.hits}`, t0: d.t, path, next: 0, by: d.p, ...d }
    this.hits = d.serve ? 1 : this.hits + 1
    this.turn = other(d.p)
    this.pending = null
    p.lastSwing = { t: d.t, side: d.side, type: d.type, pos: d.pos, q: d.q, star: d.star }
    p.swing = null
    p.tell = null
    p.recoverUntil = Math.max(p.recoverUntil, d.t + 0.18)
    p.history.push(d.type)
    if (d.q === 1 && !d.star && !p.foe) p.tally.perfect++
    if (this.state === 'serve' || d.serve) this.go('rally')
    for (const q of this.players) { q.plan = null }
    this.emit('hit', { ...d, player: p, hits: this.hits })
  }

  star(p, why) {
    if (p.stars >= 3) return
    p.stars++
    this.emit('star', { p, why })
  }

  afterHit(p, foe, prev, d) {
    if (d.serve && d.q < 1) return
    if (!p.foe) {
      if (d.q === 1 && !d.star) { p.perfects++; if (p.perfects % 3 === 0) this.star(p, 'Three perfects') }
      if (d.counter) {
        this.star(p, 'Counter')
        if (foe.foe) { this.stagger(foe, 0.8, 6); this.emit('counter', { p, foe }) }
      }
    }
    if (foe.foe) this.checkWeak(p, foe, d)
  }

  stagger(foe, dur, chip) {
    foe.staggerUntil = this.t + dur
    foe.health = Math.max(1, foe.health - chip)
    foe.plan = null
  }

  checkWeak(p, foe, d) {
    const h = p.history, n = h.length
    if (foe.weakCool > 0) { foe.weakCool--; return }
    if (foe.weakCount >= 2) return
    let yes = false
    switch (foe.foe.weak.kind) {
      case 'lob': yes = d.type === 'lob' && d.q >= 0.6; break
      case 'middle': yes = d.type === 'drive' && Math.abs(d.pos.x + d.v.x * this.ball.path.front) < 0.75; break
      case 'power': yes = d.type === 'drive' && d.charge >= 0.75; break
      case 'variety': yes = n >= 3 && new Set(h.slice(-3)).size === 3; break
      case 'long': yes = this.hits >= 9; break
      case 'perfect': foe.dents = d.q === 1 ? (foe.dents || 0) + 1 : 0; yes = foe.dents >= 2; break
      case 'run': {
        const s = Math.sign(this.ball.path.first ? this.ball.path.first.x : 0)
        foe.zigs = s && s === -foe.lastSide ? (foe.zigs || 0) + 1 : 0
        foe.lastSide = s; yes = foe.zigs >= 2; break
      }
      case 'backhand': yes = foe.back >= 2; break
    }
    if (!yes) return
    foe.weakCool = 2; foe.weakCount++; foe.back = 0; foe.zigs = 0; foe.dents = 0
    this.stagger(foe, 0.95, 7)
    if (foe.weakCount === 1) this.star(p, 'Weak spot')
    this.emit('weak', { p, foe })
  }

  /* ---------- points, knockdowns, the count ---------- */
  damage(winner, loser, cause) {
    const b = this.ball
    let d = 14 + Math.min(this.hits, 12)
    if (cause === 'skip') d = 12
    else if (b) {
      if (b.star) d += 18
      if (b.serve) d += 5
      else if (b.type === 'kill') d += 6
      if (b.q === 1) d += 4
    }
    d *= 1 + winner.stats.power * 0.08
    d *= loser.foe ? 1.05 - loser.foe.ai.grit * 0.2 : 0.9 * (1 - (loser.stats.heart || 0) * 0.07)
    return Math.round(d)
  }

  decide(loser, cause) {
    if (cause !== 'skip' && loser.fx.bubble > this.t && this.saveWithBubble(loser)) return
    const winner = this.players[other(loser.id)]
    const data = { w: winner.id, cause, dmg: this.damage(winner, loser, cause) }
    this.point(data)
    this.send?.('point', data)
  }

  saveWithBubble(p) {
    const e = this.ball.path.end
    p.fx.bubble = 0
    const d = { p: p.id, t: this.t, pos: { x: e.x, y: 0.2, z: e.z }, v: { x: (p.x - e.x) * 0.4, y: 9.5, z: (p.z - e.z) * 0.4 } }
    this.applyBubble(d)
    this.send?.('bubble', d)
    return true
  }
  applyBubble(d) {
    const path = simulate(d.pos, d.v, { ...this.env() })
    // It has already been to the front wall, so the next bounce is the one that counts.
    const floor = path.events.filter((e) => e.type === 'floor')
    path.front = 0.01
    path.first = { t: 0, x: d.pos.x, z: d.pos.z }
    if (floor[0]) path.end = { t: floor[0].t, type: 'double', x: floor[0].x, z: floor[0].z }
    this.ball = { ...this.ball, id: this.ball.id + 'b', t0: d.t, path, next: 0, special: false }
    for (const q of this.players) q.plan = null
    this.pending = null
    this.emit('bubble', { p: this.players[d.p], pos: d.pos })
  }

  point(d) {
    if (this.state !== 'rally') return
    const w = this.players[d.w], l = this.players[other(d.w)], b = this.ball
    w.score++
    w.tally.longest = l.tally.longest = Math.max(w.tally.longest, this.hits)
    let cause = d.cause
    if (cause === 'double') cause = b?.serve ? 'ace' : b?.star ? 'star' : b?.type === 'kill' ? 'kill' : 'winner'
    if (cause === 'ace') w.tally.aces++
    if (cause !== 'skip') w.tally.winners++
    l.health = Math.max(0, l.health - d.dmg)
    for (const p of this.players) p.swing = p.hold = p.buffer = p.tell = null
    this.lastWinner = d.w
    this.go('point')
    this.emit('point', { winner: w, loser: l, cause, dmg: d.dmg, hits: this.hits, down: l.health <= 0 })
  }

  finish(w, how) {
    if (this.state === 'over') return
    this.winner = w
    this.go('over')
    this.emit('over', { winner: this.players[w], loser: this.players[other(w)], how })
  }

  knockdown(p) {
    p.down = true; p.downs++; p.mash = 0; p.health = 0
    this.downed = p.id; this.count = 0
    this.go('down')
    this.emit('down', { p })
    if (p.downs >= 3) return
    if (p.foe) {
      const stay = clamp(0.62 - p.foe.ai.grit * 0.75 + (p.downs - 1) * 0.3 + (p.score < this.players[other(p.id)].score ? 0.05 : -0.1), 0.02, 0.92)
      p.upAt = this.rng() < stay ? 99 : 4 + Math.floor(this.rng() * 5.9)
    }
  }
  get mashNeed() { return 9 + this.players[this.downed].downs * 6 - (this.players[this.downed].stats.heart || 0) * 1.2 }
  mashUp(p) { if (this.state === 'down' && p.down && p.downs < 3 && this.mine(p)) { p.mash++; this.emit('mash', { p }) } }
  getUp(p, h) {
    p.down = false; p.health = h
    this.emit('up', { p })
    this.go('point')
    this.since = this.t - 0.9
    this.risen = true
  }

  /* ---------- party tricks ---------- */
  takeItem(p, it) {
    this.items = this.items.filter((x) => x.id !== it.id)
    p.item = it.kind
    this.emit('pick', { p, kind: it.kind, x: it.x, z: it.z })
  }
  useItem(p) {
    if (!p.item || this.stuck(p) || (this.state !== 'rally' && this.state !== 'serve')) return
    const d = { p: p.id, k: p.item, x: p.x, z: p.z }
    this.applyItem(d)
    this.send?.('use', d)
  }
  applyItem(d) {
    const p = this.players[d.p], foe = this.players[other(d.p)], it = ITEMS[d.k]
    p.item = null
    if (it.kind === 'self') p.fx[d.k] = this.t + it.dur
    if (it.kind === 'ball') p.nextBall = d.k
    if (it.kind === 'trap') this.traps.push({ x: d.x, z: d.z, by: d.p, t: this.t })
    if (it.kind === 'foe') {
      if (d.k === 'freeze') { foe.frozenUntil = this.t + it.dur; foe.swing = foe.hold = foe.buffer = null; foe.vx = foe.vz = 0 } else foe.fx[d.k] = this.t + it.dur
      foe.plan = null
    }
    this.emit('use', { p, foe, kind: d.k })
  }
  slip(p) {
    p.slipUntil = this.t + 0.95
    p.swing = p.hold = p.buffer = p.plan = null
    this.emit('slip', { p })
  }

  /* ---------- the clock ---------- */
  step(dt) {
    this.t += dt
    const el = this.t - this.since
    for (const p of this.players) this.move(p, dt)
    this.separate(dt)
    if (this.ball) this.runEvents()

    if (this.state === 'reset') {
      const ready = this.players.every((p) => hyp(p.x - p.spot.x, p.z - p.spot.z) < 0.25)
      if ((ready && el > 0.5) || el > 2.6) { this.go('serve'); this.emit('serve', { p: this.players[this.server] }) }
    } else if (this.state === 'rally') this.rallyStep(dt)
    else if (this.state === 'point') {
      const l = this.players[other(this.lastWinner)], w = this.players[this.lastWinner]
      if (w.score >= this.target && el > 0.8) this.finish(w.id, 'points')
      else if (l.health <= 0 && el > 0.55) this.knockdown(l)
      else if (el > 2.1 && this.lead) this.beginServe(this.lastWinner)
    } else if (this.state === 'down') this.downStep(el)
    for (const p of this.players) if (p.swing && !p.swing.miss && this.t >= p.swing.t && this.mine(p)) this.strike(p)
      else if (p.swing && p.swing.miss && this.t > p.swing.t + 0.2) p.swing = null
  }

  downStep(el) {
    const p = this.players[this.downed], n = Math.min(10, Math.floor((el - 0.7) / 0.85))
    if (n > this.count) { this.count = n; this.emit('count', { n, p }) }
    if (p.downs >= 3) { if (el > 1.8) this.finish(other(p.id), 'tko'); return }
    if (!this.mine(p)) { if (n >= 10 && el > 13) this.finish(other(p.id), 'ko'); return }
    const up = p.foe ? this.count >= p.upAt : p.mash >= this.mashNeed && this.count >= 1
    if (up) {
      const h = (p.downs === 1 ? 55 : 38) + (p.stats.heart || 0) * 3
      this.getUp(p, h); this.send?.('up', { p: p.id, h })
    } else if (this.count >= 10) { this.send?.('out', { p: p.id }); this.finish(other(p.id), 'ko') }
  }

  runEvents() {
    const b = this.ball, evs = b.path.events
    while (b.next < evs.length && evs[b.next].t <= this.t - b.t0) this.emit('wall', { ...evs[b.next++], ball: b })
  }

  rallyStep() {
    const b = this.ball, s = this.t - b.t0
    for (const p of this.players) if (!p.foe && this.mine(p)) this.humanStep(p)
    if (s >= b.path.end.t && !this.pending) {
      const loser = this.players[b.path.end.type === 'skip' ? b.by : this.turn], cause = b.path.end.type
      if (this.mine(loser)) this.decide(loser, cause)
      else { this.pending = { loser, cause, t: this.t } }
    }
    if (this.pending && this.t - this.pending.t > 2.5) { const q = this.pending; this.pending = null; this.decide(q.loser, q.cause) }
    if (this.chaos) this.chaosStep()
  }

  humanStep(p) {
    if (this.stuck(p) || this.turn !== p.id || p.swing) return
    const h = p.hold || p.buffer
    if (!h) return
    const c = this.contact(p, 0.4)
    const held = !!p.hold
    if (c && c.t - LEAD <= this.t) {
      const charge = held ? clamp((this.t - h.t0 - 0.12) / 0.75, 0, 1) : h.charge
      this.schedule(p, { t: Math.max(c.t, this.t + 0.05), type: h.type, aim: held ? p.aim || 0 : h.aim, q: held ? 0.66 : 0.55, charge })
    } else if (!held && this.t > h.until) { p.buffer = null; this.whiff(p) }
  }

  chaosStep() {
    if (this.lead) {
      this.nextItem -= 1 / 60
      if (this.t > (this.itemAt || 0) && this.items.length < 2) {
        this.itemAt = this.t + 3.2 + this.rng() * 2.5
        const kinds = Object.keys(ITEMS)
        const it = { id: this.itemId++, kind: kinds[Math.floor(this.rng() * kinds.length)], x: (this.rng() - 0.5) * (W - 1.8), z: 3.5 + this.rng() * 8.5 }
        this.addItem(it); this.send?.('item', it)
      }
    }
    for (const p of this.players) {
      if (!this.mine(p)) continue
      for (const it of this.items) if (hyp(p.x - it.x, p.z - it.z) < 0.75) { this.takeItem(p, it); this.send?.('pick', { p: p.id, id: it.id }); break }
      for (const tr of this.traps) {
        if (this.t - tr.t > (tr.by === p.id ? 1.2 : 0.2) && hyp(p.x - tr.x, p.z - tr.z) < 0.42 && p.slipUntil < this.t) {
          this.traps = this.traps.filter((x) => x !== tr)
          this.slip(p); this.send?.('slip', { p: p.id }); break
        }
      }
    }
    const b = this.ball, me = this.players[b.by], s = this.t - b.t0
    if (this.mine(me) && !b.bonked && s > 0.35 && s < b.path.end.t && b.path.front > 0 && s > b.path.front) {
      const q = this.ballAt()
      if (q.y < 1.85 && hyp(q.x - me.x, q.z - me.z) < 0.26 + b.env.r) {
        b.bonked = true
        me.staggerUntil = this.t + 0.7
        this.emit('bonk', { p: me, pos: q }); this.send?.('bonk', { p: me.id, pos: q })
      }
    }
  }
  addItem(it) { this.items.push(it); this.emit('item', it) }

  move(p, dt) {
    const t = this.t
    if (p.ctrl === 'remote') { p.remote?.(dt); return }
    let ix = p.input.x, iz = p.input.z, speed = this.speedOf(p), accel = 34
    if (this.state === 'reset' && p.spot) { const dx = p.spot.x - p.x, dz = p.spot.z - p.z, d = hyp(dx, dz); ix = d > 0.12 ? dx / Math.max(d, 0.5) : 0; iz = d > 0.12 ? dz / Math.max(d, 0.5) : 0; speed = 5.2 }
    if (['down', 'over', 'idle'].includes(this.state) || this.stuck(p)) ix = iz = 0
    if (this.state === 'point') speed *= 0.55
    if (this.court === 'ice') accel = 7
    if (p.dive) {
      const k = t - p.dive.t0
      if (k < DIVE.dur) { ix = p.dive.dx; iz = p.dive.dz; speed = DIVE.speed; accel = 200 } else if (k < DIVE.dur + DIVE.rest) { speed *= 0.12; accel = 22 } else p.dive = null
    }
    const n = hyp(ix, iz)
    if (n > 1) { ix /= n; iz /= n }
    const tx = ix * speed, tz = iz * speed, dx = tx - p.vx, dz = tz - p.vz, d = hyp(dx, dz), m = accel * dt
    if (d <= m) { p.vx = tx; p.vz = tz } else { p.vx += dx / d * m; p.vz += dz / d * m }
    if (p.slipUntil > t) { p.vx *= 1 - dt * 1.5; p.vz *= 1 - dt * 1.5 }
    p.x += p.vx * dt; p.z += p.vz * dt
    const X = W / 2 - 0.32, serving = this.state === 'serve'
    if (p.x > X) { p.x = X; p.vx = Math.min(0, p.vx) } else if (p.x < -X) { p.x = -X; p.vx = Math.max(0, p.vx) }
    let z0 = 0.45, z1 = L - 0.35
    if (serving && p.id === this.server) { z0 = SERVICE + 0.25; z1 = SHORT - 0.2 } else if (serving || (this.ball?.serve && this.ball.by !== p.id && this.t - this.ball.t0 < this.ball.path.front)) z0 = 8.2
    if (p.z > z1) { p.z = z1; p.vz = Math.min(0, p.vz) } else if (p.z < z0) { p.z = Math.min(z0, p.z + 5 * dt); p.vz = Math.max(0, p.vz) }
  }

  separate() {
    const [a, b] = this.players, dx = b.x - a.x, dz = b.z - a.z, d = hyp(dx, dz) || 0.01
    if (d >= 0.62 || this.state === 'reset') return
    const push = (0.62 - d) * 0.3, nx = dx / d, nz = dz / d
    // Whoever has to play the ball has right of way, like in the real rules.
    const ka = this.turn === a.id ? 0.35 : 1.65, kb = 2 - ka
    if (this.mine(a)) { a.x -= nx * push * ka; a.z -= nz * push * ka }
    if (this.mine(b)) { b.x += nx * push * kb; b.z += nz * push * kb }
  }
}

export const BUMPERS = [
  { x: -1.9, y: 1.7, z: 0.35, r: 0.42 }, { x: 1.9, y: 1.7, z: 0.35, r: 0.42 }, { x: 0, y: 2.9, z: 0.35, r: 0.5 },
  { x: -3.2, y: 1.1, z: 5.2, r: 0.4 }, { x: 3.2, y: 1.1, z: 5.2, r: 0.4 },
]
