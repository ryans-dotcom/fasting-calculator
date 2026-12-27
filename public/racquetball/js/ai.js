// How opponents think: see the ball late (react), run to the best spot, then pick a shot that
// leaves you a chosen amount of spare time (ease). Better opponents leave you less of it.
import { W, L, clamp, hyp, simulate, at, aimAt, SHOTS } from './physics.js'
import { gauss } from './match.js'

const AIMS = [-1, -0.7, -0.4, -0.12, 0.12, 0.4, 0.7, 1]
const EYE = 0.26, LEGS = 5.05, ARM = 1.05        // the everyday human that shots are judged against

/** Spare seconds the receiver would have at their best chance to play this path. */
export function ease(path, p) {
  if (path.end.type === 'skip') return 9
  let best = -9
  const pos = {}
  for (let s = path.front + 0.05; s < path.end.t; s += 1 / 20) {
    at(path, s, pos)
    if (pos.y > 2.3) continue
    const k = s - EYE - Math.max(0, hyp(pos.x - p.x, pos.z - p.z) - ARM) / LEGS
    if (k > best) best = k
  }
  return best
}

export class Brain {
  constructor(match, p) { this.m = match; this.p = p; this.c = p.foe.ai; this.cool = 2; this.serveAt = 0; this.home = { x: 0, z: 8.4 } }

  step() {
    const { m, p, c } = this, r = m.rng
    p.input.x = p.input.z = 0
    if (m.stuck(p)) return
    if (m.state === 'serve') {
      if (m.server !== p.id) return
      if (this.serveFor !== m.rally) { this.serveFor = m.rally; this.serveAt = m.t + 0.9 + r() * 0.7; this.sx = (r() - 0.5) * 2.4 }
      this.run(this.sx, 6.2, 0.6)
      if (m.t > this.serveAt) {
        const types = ['drive', 'drive', 'lob', 'kill'], hard = c.skill > 0.6
        m.doServe(p, types[Math.floor(r() * (hard ? 4 : 3))], (r() * 2 - 1) * (0.4 + c.skill * 0.6), clamp(c.skill * 0.85 + r() * 0.2, 0.3, 1))
      }
      return
    }
    if (m.state !== 'rally' || !m.ball) return
    if (m.chaos && p.item) this.useItem()
    if (p.swing) return
    if (m.turn !== p.id) { this.recover(); return }
    const b = m.ball, since = m.t - b.t0
    let react = c.react + (b.star ? 0.14 : 0)
    if (since < react || b.path.front < 0) { this.recover(); return }
    if (!p.plan || p.plan.ball !== b.id) this.think(b)
    const plan = p.plan
    if (!plan.stand) return
    if (p.tell && m.t - p.tell.t < 0.2) { /* the show comes first */ }
    this.run(plan.stand.x + plan.ox, plan.stand.z + plan.oz, 1)
    const left = plan.stand.t - m.t
    if (plan.dive && !p.dive && left < 0.42 && left > 0.1) m.startDive(p, plan.stand.x - p.x, plan.stand.z - p.z)
    if (plan.special && !p.tell && left < p.foe.special.tell) { p.tell = { t: m.t }; m.emit('tell', { p }) }
    if (left < 0.17 && p.staggerUntil < m.t) this.swing(b, plan)
    else if (left < 0.17 && left > 0) { if (r() < 0.25) this.swing(b, plan) }
  }

  run(x, z, k) {
    const { p } = this, dx = x - p.x, dz = z - p.z, d = hyp(dx, dz)
    if (d < 0.08) return
    const s = Math.min(1, d / 0.35) * k
    p.input.x = dx / d * s; p.input.z = dz / d * s
  }
  recover() {
    const { m, c } = this
    if (m.t - (this.p.lastSwing?.t ?? -9) < 0.3) return
    this.run(this.home.x, this.home.z, c.recover)
  }

  think(b) {
    const { m, p, c } = this, r = m.rng, s = m.intercept(p, 0)
    const pressure = s ? clamp((0.3 - s.slack) / 0.5, 0, 1) : 1
    const sloppy = (1 - c.skill) * 0.35
    p.plan = { ball: b.id, stand: s, pressure, ox: gauss(r) * sloppy, oz: gauss(r) * sloppy, dive: s && s.slack < 0.02 && s.slack > -0.4 && c.skill > 0.45 }
    if (s && s.side < 0) p.back = (p.back || 0) + 1
    this.cool--
    const sp = p.foe.special
    if (s && s.slack > 0.3 && this.cool <= 0 && m.hits > 1 && p.staggerUntil < m.t && r() < c.rate * 2 && s.t - m.t > sp.tell * 0.7) { p.plan.special = true; this.cool = 4 }
  }

  swing(b, plan) {
    const { m, p, c } = this, r = m.rng, s = plan.stand, foe = m.players[1 - p.id]
    const hurt = p.staggerUntil > m.t ? 0.3 : 0
    const q = clamp(c.skill + gauss(r) * 0.1 - plan.pressure * 0.3 - hurt, 0.2, 1)
    const slip = c.err * (1 + plan.pressure * 2.4 + (hurt ? 2.5 : 0) + (b.star ? 3 : 0) + (b.q === 1 ? 0.6 : 0)) * (1 + Math.max(0, m.hits - 10) * 0.12)
    const out = { t: Math.max(s.t, m.t + 0.05), q, charge: clamp(c.power * 0.3, 0, 1) }
    if (r() < slip) Object.assign(out, { type: r() < 0.5 ? 'kill' : 'drive', aim: r() * 1.4 - 0.7, botch: r() < 0.55 ? 'skip' : 'sitter' })
    else if (plan.special) {
      const pick = this.choose({ x: s.bx, y: s.by, z: s.bz }, foe, q, p.foe.special)
      Object.assign(out, { special: true, type: pick.type, aim: pick.aim })
    } else Object.assign(out, this.choose({ x: s.bx, y: s.by, z: s.bz }, foe, q, null))
    m.schedule(p, out)
  }

  /** Tries every sensible shot in its head and keeps the one that leaves the wanted amount of time. */
  choose(c, foe, q, special) {
    const { m } = this, a = this.c, r = m.rng, env = m.env(), edge = W / 2 - 0.2
    let want = a.ease + gauss(r) * a.spread - Math.max(0, m.hits - 6) * 0.015
    if (special) want = special.cruel ? 0.06 : Math.max(0.22, a.ease * 0.8)
    if (special) Object.assign(env, special.env)
    let best = null, low = Infinity
    for (const type of special ? [special.type] : ['drive', 'kill', 'lob']) {
      if (type === 'kill' && !special && (a.skill < 0.55 || c.z > 10.5)) continue
      const S = SHOTS[type]
      for (const aim of AIMS) {
        const e = { ...env, zig: env.zig * (aim < 0 ? -1 : 1), curve: env.curve * (foe.x > 0 ? -1 : 1) }
        const sp = S.speed * m.pace * m.heat * (special ? special.speed : 1) + (type === 'lob' ? 0 : q * 2 + this.p.stats.power * 0.8 + a.power * 1)
        const ty = special?.y ?? (type === 'drive' ? S.y + (1 - q) * 0.75 : type === 'kill' ? S.y + (1 - q) * 0.2 : S.y)
        const path = simulate(c, aimAt(c, aim * edge, ty, sp, e), e, 4.5), k = ease(path, foe)
        let score = Math.abs(k - want) + (k < want ? 0.12 : 0) + r() * 0.16
        score -= (a.love[type] || 0) * 0.35
        if (type === 'drive' && Math.abs(aim) > 0.6) score -= (a.love.wide || 0) * 0.35
        if (score < low) { low = score; best = { type, aim } }
      }
    }
    return best
  }

  useItem() {
    const { m, p } = this, foe = m.players[1 - p.id]
    if (this.itemWait === undefined || this.itemFor !== p.item) { this.itemFor = p.item; this.itemWait = m.t + 0.8 + m.rng() * 2.5 }
    if (m.t < this.itemWait) return
    if ((p.item === 'freeze' || p.item === 'peel') && (m.turn !== foe.id || hyp(p.x - foe.x, p.z - foe.z) > 6)) return
    m.useItem(p)
    this.itemWait = undefined
  }
}

/** Stands in for a person: used by the title screen and by the balance test. */
export const stunt = (over = {}) => ({ speed: LEGS, react: 0.26, skill: 0.62, err: 0.07, ease: 0.25, spread: 0.3, power: 0.3, grit: 0.6, recover: 0.9, rate: 0, love: {}, ...over })
