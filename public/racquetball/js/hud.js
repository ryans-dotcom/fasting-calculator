// Everything drawn over the match: scores, energy bars, stars, calls, the count, tips.
import { W, L } from './physics.js'
import { ITEMS } from './roster.js'

export const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e }
const NAMES = { big: 'Mega Racquet', rocket: 'Rocket Shoes', bubble: 'Second Chance', chicken: 'Chicken', shrink: 'Shrunk' }

export class Hud {
  constructor(root) {
    this.root = root; root.innerHTML = ''
    const bars = el('div', 'bars'), side = (c) => { const s = el('div', 'side ' + c), nm = el('div', 'nm'), bar = el('div', 'bar'), u = el('u'), i = el('i'), un = el('div', 'under'); bar.append(u, i); const st = [0, 1, 2].map(() => el('span', 'st')), dn = el('span'); dn.style.display = 'flex'; dn.style.gap = '4px'; un.append(...st, dn); s.append(nm, bar, un); return { s, nm, i, u, st, dn } }
    this.l = side('l'); this.r = side('r')
    const sc = el('div', 'score'); this.a = el('b', '', '0'); this.b = el('b', '', '0'); this.mid = el('i'); sc.append(this.a, this.mid, this.b); bars.append(this.l.s, sc, this.r.s)
    this.call = el('div', 'call'); this.coach = el('div', 'coach'); this.bubble = el('div', 'bubble'); this.slot = el('div', 'slot'); this.fxs = el('div', 'fxs'); this.hint = el('div', 'hint'); this.cd = el('div', 'countdown'); this.cd.hidden = true
    this.map = el('canvas', 'map'); this.map.width = 208; this.map.height = 400; this.map.hidden = true
    this.meter = el('div', 'meter'); this.mi = el('i'); this.meter.append(el('u'), this.mi); this.meter.hidden = true
    this.mash = el('div', 'mash'); this.mash.hidden = true; this.mashT = el('span'); const md = el('div'); this.mashI = el('i'); md.append(this.mashI); this.mash.append(this.mashT, md)
    this.arrow = el('div', 'arrow'); this.arrow.hidden = true; this.vs = el('div'); this.steps = el('div', 'steps'); this.pts = el('div', 'pts'); this.slot2 = el('div', 'slot two'); this.skip = el('div', 'tag'); this.pauseBtn = el('button', 'pauseBtn'); this.pauseBtn.setAttribute('aria-label', 'Pause')
    root.append(bars, this.map, this.fxs, this.pts, this.slot, this.slot2, this.skip, this.meter, this.mash, this.arrow, this.bubble, this.call, this.cd, this.coach, this.hint, this.steps, this.vs, this.pauseBtn); this.bars = bars
    this.last = {}
  }
  set(k, v, f) { if (this.last[k] !== v) { const was = this.last[k]; this.last[k] = v; f(v, was) } }
  reset() { this.root.classList.remove('intro'); this.last = {}; this.say(''); this.tip(''); this.vs.className = ''; this.vs.replaceChildren(); this.steps.replaceChildren(); this.cd.hidden = this.mash.hidden = this.meter.hidden = this.arrow.hidden = true; this.call.classList.remove('on'); this.hint.textContent = ''; this.skip.textContent = ''; this.bars.style.visibility = '' }

  update(m, me, pts = null) {
    const p = m.players[me], q = m.players[1 - me], t = m.t
    for (const [s, o, k] of [[this.l, p, 'l'], [this.r, q, 'r']]) {
      this.set(k + 'n', o.name, (v) => { s.nm.textContent = v })
      this.set(k + 'h', Math.round(o.health), (v) => { const c = `scaleX(${v / 100})`; s.i.style.transform = c; s.u.style.transform = c; s.i.className = v < 28 ? 'low' : v < 55 ? 'mid' : '' })
      this.set(k + 's', o.stars + (o.armed ? 9 : 0), () => s.st.forEach((e, i) => { e.className = 'st' + (i < o.stars ? ' on' : '') + (i < o.stars && o.armed && i === o.stars - 1 ? ' armed' : '') }))
      this.set(k + 'd', o.downs, (v) => { s.dn.replaceChildren(...Array.from({ length: v }, () => el('span', 'dn'))) })
      s.st.forEach((e) => { e.hidden = !!o.foe })
    }
    const pop = (e) => (v, was) => { e.textContent = v; if (was !== undefined && v > was) { e.classList.remove('pop'); void e.offsetWidth; e.classList.add('pop') } }
    this.set('a', p.score, pop(this.a)); this.set('b', q.score, pop(this.b))
    this.set('mid', m.target > 90 ? '' : 'first to ' + m.target, (v) => { this.mid.textContent = v })
    const serving = m.state === 'serve' && m.server === me && p.hold
    this.meter.hidden = !serving; if (serving) this.mi.style.transform = `scaleX(${m.serveMeter(p)})`
    const pocket = (slot, o, key) => this.set('item' + key, m.chaos ? o.item || '-' : '', (v) => { const it = ITEMS[v]; slot.replaceChildren(); slot.classList.toggle('has', !!it); slot.style.setProperty('--c', it?.color || '#444'); if (!v) return; const d = el('div'); d.append(el('b', '', it ? it.name : 'No power-up'), el('span', '', it ? it.text : 'Run into a floating orb')); slot.append(d, el('div', 'orb', key)) })
    const two = q.ctrl === 'human'; this.slot.classList.toggle('left', two); this.fxs.classList.toggle('up', two); pocket(this.slot, p, 'Q'); if (two) pocket(this.slot2, q, "'"); else this.slot2.replaceChildren()
    this.set('pts', pts, (v) => { this.pts.textContent = v === null ? '' : 'Score: ' + v })
    if (m.chaos) { const on = Object.keys(NAMES).filter((k) => p.fx[k] > t).map((k) => k + '|' + Math.ceil(p.fx[k] - t)); if (p.nextBall) on.push(p.nextBall + '|next shot'); this.set('fx', on.join(), () => { this.fxs.replaceChildren(...on.map((o) => { const [k, n] = o.split('|'), d = el('div', '', `${ITEMS[k].name}  ${n}`); d.style.setProperty('--c', ITEMS[k].color); return d })) }) } else this.set('fx', '', () => this.fxs.replaceChildren())
  }
  shout(text, small = '', color = '', d = 1.4) { const c = this.call; c.classList.remove('on'); void c.offsetWidth; c.replaceChildren(document.createTextNode(text)); if (small) c.append(el('small', '', small)); c.style.color = color; c.style.setProperty('--d', d + 's'); c.classList.add('on') }
  /** Short message at the bottom. [Square brackets] become key caps. */
  tip(text, who = '', sec = 4) { clearTimeout(this.tt); this.coach.classList.toggle('on', !!text); if (!text) return; this.coach.replaceChildren(); if (who) this.coach.append(el('b', '', who + ' ')); this.keys(this.coach, text); if (sec) this.tt = setTimeout(() => this.coach.classList.remove('on'), sec * 1000) }
  keys(e, text) { for (const s of text.split(/(\[[^\]]+\])/)) if (s) e.append(s[0] === '[' ? el('kbd', '', s.slice(1, -1)) : document.createTextNode(s)) }
  say(text, sec = 2.2) { clearTimeout(this.bt); this.bubble.classList.toggle('on', !!text); if (text) { this.bubble.textContent = text; this.bt = setTimeout(() => this.bubble.classList.remove('on'), sec * 1000) } }
  moveBubble(v) { const x = Math.max(10, Math.min(innerWidth - 285, (v.x * 0.5 + 0.5) * innerWidth + 18)), y = Math.max(110, (0.5 - v.y * 0.5) * innerHeight - this.bubble.offsetHeight - 26); this.bubble.style.transform = `translate(${x}px,${y}px)`; this.bubble.style.visibility = v.z > 1 ? 'hidden' : '' }
  count(n) { this.cd.hidden = n === null; if (n !== null) { this.cd.textContent = n; this.cd.classList.remove('t'); void this.cd.offsetWidth; this.cd.classList.add('t') } }
  mashing(k, text) { this.mash.hidden = k === null; if (k !== null) { this.mashI.style.transform = `scaleX(${Math.min(1, k)})`; if (this.mashT.textContent !== text) this.mashT.textContent = text } }
  card(name, line, me) { this.vs.className = 'vsCard' + (me ? ' me' : ''); this.vs.replaceChildren(el('h2', '', name), el('p', '', line)); this.vs.style.animation = 'none'; void this.vs.offsetWidth; this.vs.style.animation = '' }
  noCard() { this.vs.className = ''; this.vs.replaceChildren() }
  list(items, now) { this.steps.replaceChildren(...items.map((s, i) => el('div', i < now ? 'done' : i === now ? 'now' : '', s))) }

  /** The little court map, for first person. */
  drawMap(m, me, ball, color, spot) {
    const c = this.map, x = c.getContext('2d'), k = c.width / (W + 0.6), X = (v) => (v + W / 2 + 0.3) * k, Z = (v) => 8 + v * (c.height - 16) / L
    x.clearRect(0, 0, c.width, c.height); x.strokeStyle = 'rgba(255,240,212,.5)'; x.lineWidth = 3; x.strokeRect(X(-W / 2), 8, W * k, c.height - 16); x.beginPath(); for (const z of [5.5, 7]) { x.moveTo(X(-W / 2), Z(z)); x.lineTo(X(W / 2), Z(z)) } x.stroke()
    const dot = (a, b, r, f) => { x.fillStyle = f; x.beginPath(); x.arc(X(a), Z(b), r, 0, 7); x.fill() }
    if (spot) { x.strokeStyle = '#17d0b0'; x.lineWidth = 5; x.beginPath(); x.arc(X(spot.x), Z(spot.z), 17, 0, 7); x.stroke() }
    const p = m.players[me], q = m.players[1 - me]; dot(q.x, q.z, 13, '#e2391f'); dot(p.x, p.z, 13, '#fff0d4'); if (ball) dot(ball.x, ball.z, 8 + ball.y * 1.6, color)
  }
}
