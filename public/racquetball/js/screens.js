// Every menu: title, career ladder, chaos, locker, settings, online lobby, pause and results.
import { el } from './hud.js'
import { ROSTER, CIRCUITS, COACH, TRAINING, ITEMS, byId } from './roster.js'
import { COURTS } from './arena.js'
import { GEAR, COLORS, locked, spoils, cleanLook, cleanName, shuffle } from './gear.js'
import { save, store, reset, rec, beaten, open, nextUp, medals } from './save.js'
import { play, music } from './audio.js'
import { stunt } from './ai.js'
import { ONLINE } from './build.js'
import { newCode, cleanCode, connect, claudeRoom } from './net.js'

const ui = document.getElementById('ui'), shade = document.getElementById('shade'), wipe = document.getElementById('wipe'), line = document.getElementById('load')
const pick = (a) => a[Math.floor(Math.random() * a.length)]
const TRIVIA = ['Stand on the ring. Swing when it closes.', 'A ball may bounce once. Never twice.', 'The ceiling is in play. So are the side walls.', 'Three perfect hits earn a star.', 'Every opponent has a tell. Watch their face.', 'Every opponent has one weak spot.', 'Get back to the middle after every shot.', 'Hold the button longer for more power.', 'Press T after a point to celebrate.', 'Knock them down three times and it is over.']

/** Builds an element: h('div.cls', {props}, ...children). */
export function h(spec, props, ...kids) {
  const [tag, ...c] = spec.split('.'), e = el(tag || 'div', c.join(' '))
  if (props) for (const k in props) { const v = props[k]; if (k === 'on') e.addEventListener('click', (ev) => { play.click(); v(ev) }); else if (k === 'c') e.style.setProperty('--c', v); else if (k in e && k !== 'list') e[k] = v; else e.setAttribute(k, v) }
  for (const q of kids.flat()) if (q !== null && q !== undefined && q !== false) e.append(q)
  return e
}
const btn = (label, on, cls = '', small = '', more = {}) => { const b = h('button.btn' + cls, { type: 'button', on, ...more }, h('span', null, label), small && h('small', null, small)); b.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && play.hover()); return b }
const back = (on, label = 'Back') => h('button.back', { type: 'button', on }, label)
const src = (id) => window.FACES?.[`img/${id}.webp`] || `img/${id}.webp`
const face = (r) => h('img', { src: src(r.id), alt: '', draggable: false })
const seg = (options, value, on) => { const box = h('div.seg', { role: 'group' }); for (const [v, label, off] of options) { const b = h('button', { type: 'button', disabled: !!off, on: () => { for (const q of box.children) { q.classList.toggle('on', q === b); q.setAttribute('aria-pressed', q === b) } on(v) } }, label); b.classList.toggle('on', v === value); b.setAttribute('aria-pressed', v === value); box.append(b) } return box }
const field = (label, control, note) => h('div.field', null, h('span', null, label), control, note && h('small', null, note))
const slider = (label, k, on) => { const i = h('input', { type: 'range', min: 0, max: 1, step: 0.05, value: save.set[k] }); i.setAttribute('aria-label', label); i.addEventListener('input', () => { save.set[k] = +i.value; store(); on() }); return field(label, i) }

const post = (n) => { try { window.postHighScore?.(Math.round(n)) } catch { /* only some sites keep a leaderboard */ } }
const tally = (t, stat) => [[t.perfect, 'perfect hit'], [t.longest, 'shots in the longest rally'], [t.winners, 'winner'], [t.dives, 'dive'], stat && [stat.countered, 'counter']].filter(Boolean).map(([n, s]) => h('span', null, h('b', null, String(n)), ' ' + s + (n === 1 || s.startsWith('shots') ? '' : 's')))

export class Screens {
  constructor(game) {
    this.g = game; game.onend = (r) => this.after(r); game.onpause = () => this.pause(); this.link = null; this.run = null
    addEventListener('keydown', (e) => { if (e.code === 'Escape' && this.esc && !e.target.closest?.('input')) { e.stopImmediatePropagation(); this.esc() } }, true)
  }
  show(node, how = 'full', esc = null) { this.esc = esc; ui.replaceChildren(...(node ? [node] : [])); this.g.hudEl.style.visibility = node ? 'hidden' : ''; shade.className = node ? how : ''; if (node && !matchMedia('(pointer: coarse)').matches && navigator.userActivation?.hasBeenActive !== false) node.querySelector('[data-first]')?.focus({ preventScroll: true }) }
  /** Slides a panel across while something heavy is built behind it. */
  async cover(text, f) {
    line.textContent = text || pick(TRIVIA); wipe.className = 'on'; play.whoosh(0.6)
    await new Promise((r) => setTimeout(r, 430)); let err
    try { await f(); this.g.frame(0.001) } catch (e) { err = e; console.error(e) }
    await new Promise((r) => setTimeout(r, 160)); this.lift()
    if (err) throw err
  }

  lift() { wipe.className = 'off'; setTimeout(() => { if (wipe.className === 'off') { wipe.style.transition = 'none'; wipe.className = ''; void wipe.offsetWidth; wipe.style.transition = '' } }, 480) }

  /* ---------- title ---------- */
  home(fresh) {
    const go = () => { if (!this.g.demo || !this.g.m || this.g.m.target !== 9999) this.g.attract(); this.g.stage.shot = { kind: 'title', cut: true }; this.title() }
    this.bank(); this.run = null; return fresh ? go() : this.cover('', go)
  }
  title() {
    const n = nextUp(), started = Object.keys(save.record).length > 0; music('menu'); this.g.stage.shot.kind !== 'title' && (this.g.stage.shot = { kind: 'title' })
    this.show(h('div.title', null,
      h('h1', null, h('span', null, 'Knockout'), h('span', null, 'Racquetball')),
      h('nav.menu', null,
        btn('The Gauntlet', () => this.ladder(), '.hot', save.champion ? 'Defend your title' : started && n ? `Next: ${n.name}` : 'Beat all ten', { 'data-first': '' }),
        btn('Chaos Mode', () => this.chaos(), '', 'Power-ups and nonsense'),
        (ONLINE || !this.g.input.touch) && btn('Play a Friend', () => (ONLINE ? this.friend() : this.versus()), '', ONLINE ? 'Two computers or one' : 'Two players, one screen'),
        h('div.sub', null, btn('Practice', () => this.practice(), '.ghost'), btn('Locker', () => this.locker(), '.ghost'), btn('Settings', () => this.settings(() => this.title()), '.ghost'))),
      h('p.foot', null, save.trained || started ? `Playing as ${save.name}` : 'New here? Practice takes two minutes.')), 'left')
  }
  practice() {
    this.cover('Coach Marge is stretching', () => { this.show(null); this.g.begin({ practice: true, target: 999, court: 'gym', foe: { ...COACH, court: 'gym', pitch: 180, nick: 'Your coach', pace: 0.86, weak: { kind: 'none' }, special: {}, acts: { win: 'pump', point: 'pump', tell: 'pump' }, say: { intro: '', win: '', lose: '', point: [''], hurt: [''] }, ai: stunt({ speed: 6.4, react: 0.16, skill: 0.75, err: 0.004, ease: 1, spread: 0.16, power: 0, grit: 1 }) } }) })
  }

  /* ---------- the ladder ---------- */
  ladder(id) {
    const now = byId(id) || nextUp() || ROSTER[0], list = ROSTER.filter((r) => !r.secret || save.champion)
    const file = h('aside.file'), cards = new Map()
    const draw = (r) => {
      for (const [k, c] of cards) c.classList.toggle('sel', k === r.id)
      const can = open(r.id), md = medals(r.id), s = save.record[r.id], known = s && s.w + s.l > 0, title = save.champion && beaten(r.id)
      file.style.setProperty('--c', COLORS[r.id])
      file.replaceChildren(
        h('header', null, face(r), h('div', null, h('h3', null, r.name), h('p', null, r.nick))),
        h('div.in', null,
          h('dl', null, ...[['From', r.from], ['Age', r.age], ['Record', r.record], ['Court', COURTS[r.court].name]].flatMap(([a, b]) => [h('dt', null, a), h('dd', null, String(b))])),
          h('p', null, r.fact),
          known ? h('div.tip', null, h('b', null, `Watch for ${r.special.name}`), r.special.tip) : null,
          s?.l || beaten(r.id) ? h('div.tip', null, h('b', null, 'Weak spot'), r.weak.tip) : known ? null : h('div.tip', null, h('b', null, 'Weak spot'), 'Nobody knows yet. Play them and find out.'),
          h('div.goals', null, ...['Win the match', 'Win by knockout', `Counter ${r.special.name}`].map((t, i) => h('div', null, h('span.medal' + (md[i] ? '.on' : '')), t))),
          can ? btn(title ? 'Defend your title' : 'Fight', () => this.fight(r, title), '.hot', title ? 'Faster and meaner' : `First to ${r.target}`, { 'data-first': '' }) : h('p', null, `Beat ${ROSTER[ROSTER.indexOf(r) - 1].name} to unlock.`),
          title ? btn('Friendly rematch', () => this.fight(r, false), '') : null))
    }
    const tiers = CIRCUITS.map((c) => h('section.tier', null, h('h3', null, c.name), h('div.cards', null, ...list.filter((r) => r.circuit === c.id).map((r) => {
      const can = open(r.id), b = h('button.card' + (can ? '' : '.lock'), { type: 'button', c: COLORS[r.id], on: () => { draw(r); if (innerWidth <= 860) file.scrollIntoView({ behavior: 'smooth', block: 'start' }) } }, face(r), h('span.medals', null, ...medals(r.id).map((m) => m && h('span.medal.on'))), nextUp()?.id === r.id && h('span.next', null, 'Next'), h('b', null, can ? r.name : '?'))
      if (!can) b.setAttribute('aria-label', r.name + ', locked'); b.addEventListener('dblclick', () => can && this.fight(r, save.champion && beaten(r.id))); cards.set(r.id, b); return b
    }))))
    const got = list.reduce((a, r) => a + medals(r.id).filter(Boolean).length, 0)
    this.show(h('div.screen', null, h('div.top', null, back(() => this.title()), h('h2', null, 'The Gauntlet'), h('span', null, `${got} of ${list.length * 3} medals`), save.points > 0 && btn(`Train (${save.points})`, () => this.train(() => this.ladder(id)), '')), h('div.ladder', null, h('div.tiers', null, ...tiers), file)), 'full', () => this.title())
    draw(open(now.id) ? now : ROSTER[0])
  }
  fight(foe, title, more = {}) {
    const s = save.record[foe.id]; this.cover(`${foe.name}, ${foe.nick}`, () => { this.show(null); this.g.begin({ foe, title, mercy: title || more.chaos ? 0 : Math.min(4, Math.max(0, (s?.streak || 0))), ...more }) })
  }

  /* ---------- chaos ---------- */
  chaos() {
    const list = ROSTER.filter((r) => !r.secret || save.champion); let foe = null, court = '', target = 5
    const cards = h('div.cards', null, ...[null, ...list].map((r) => { const b = h('button.card' + (r === foe ? '.sel' : ''), { type: 'button', c: r ? COLORS[r.id] : '#e2391f', on: () => { foe = r; for (const q of cards.children) q.classList.toggle('sel', q === b) } }, r ? face(r) : h('span.any', null, '?'), h('b', null, r ? r.name : 'Surprise me')); return b }))
    const orbs = h('div.keys', null, ...Object.values(ITEMS).flatMap((i) => [h('kbd', { c: i.color, style: `background:${i.color};color:#1b1620` }, i.name), h('span', null, i.text)]))
    this.show(h('div.screen', null, h('div.top', null, back(() => this.title()), h('h2', null, 'Chaos Mode')),
      h('div.split', null,
        h('div.panel', null, h('h3', null, 'Chaos Run'), h('p', null, 'One life. Every opponent in a row, on a random court, until somebody stops you.'), h('p', null, save.run ? `Your best run: ${save.run} beaten, score ${save.runScore}` : 'How many can you beat?'), btn('Start a run', () => { this.run = { n: 0 }; this.nextRun() }, '.hot', '', { 'data-first': '' }), h('h3', null, 'Orbs'), h('p', null, 'Run into an orb to grab it. Use it with Q.'), orbs),
        h('div.panel', null, h('h3', null, 'Single match'), cards,
          field('Court', seg([['', 'Random'], ...Object.entries(COURTS).filter(([k]) => k !== 'void' || save.champion).map(([k, c]) => [k, c.name])], court, (v) => { court = v })),
          field('First to', seg([[3, '3'], [5, '5'], [7, '7'], [11, '11']], target, (v) => { target = v })),
          btn('Play', () => { const r = foe || pick(list); this.fight(r, false, { chaos: true, court: court || this.anyCourt(), target }) }, '.hot')))), 'full', () => this.title())
  }
  bank() { const r = this.run; if (!r || r.done || !r.pts) return; r.done = true; if (r.pts > save.runScore) save.runScore = r.pts; store(); post(r.pts) }
  anyCourt() { return pick(Object.keys(COURTS).filter((k) => k !== 'void')) }
  nextRun() { const r = ROSTER.filter((q) => !q.secret)[this.run.n % 10]; this.fight(r, this.run.n >= 10, { chaos: true, court: this.anyCourt(), points: this.run.pts || 0, target: 3 + Math.min(4, Math.floor(this.run.n / 3)) }) }

  /* ---------- after a match ---------- */
  after(r) {
    this.g.hudEl.hidden = true; if (r.m?.winner !== undefined) this.g.stage.shot = { kind: 'face', i: r.m.winner, side: 1, d: 1.15, off: 2 }
    if (r.practice) { this.home(); return }
    if (r.opt.local) { this.afterLocal(r); return }
    if (r.opt.link) { this.afterOnline(r); return }
    const { won, how, foe, opt, stat, m } = r, me = m.players[0], them = m.players[1], first = won && !opt.chaos && !beaten(foe.id), lines = []
    const chaosRun = this.run, pts = r.pts || 0, s0 = rec(foe.id), top = !chaosRun && pts > (s0.best || 0); if (top) s0.best = pts
    // A run counts as one round on the leaderboard, however many opponents it lasts.
    if (chaosRun) { chaosRun.pts = pts; if (!won) this.bank() } else post(pts)
    if (!opt.chaos) {
      const s = rec(foe.id); if (won) { s.w++; s.streak = 0; if (how !== 'points') s.ko++; if (stat.countered) s.counter++; if (opt.title) s.title++ } else { s.l++; s.streak = (s.streak || 0) + 1 }
      if (first) save.points += foe.id === 'titania' ? 3 : 2
    } else if (chaosRun && won) { chaosRun.n++; if (chaosRun.n > save.run) { save.run = chaosRun.n; lines.push('A new personal best run.') } }
    const crown = first && foe.id === 'titania'; if (crown) save.champion = true
    store()
    const LOSE = ['SO CLOSE', 'BACK TO THE GYM', 'OUCH', 'ROOKIE ROCKED', 'THAT ONE STINGS']
    const story = won ? (how === 'points' ? `${save.name} outlasted ${foe.name}, ${me.score} to ${them.score}.` : `${save.name} put ${foe.name} on the floor and they stayed there.`) : `${foe.name} beat ${save.name}, ${them.score} to ${me.score}.${how === 'points' ? '' : ' The floor was reported to be comfortable.'}`
    if (won) lines.unshift(`“${foe.say.lose}”`); else lines.unshift(`“${foe.say.win}”`)
    const gear = first ? spoils(foe.id) : []
    const next = nextUp(), buttons = []
    if (chaosRun) { if (won) buttons.push(btn('Next opponent', () => this.nextRun(), '.hot', '', { 'data-first': '' })); else { buttons.push(btn('Start over', () => { this.run = { n: 0 }; this.nextRun() }, '.hot', '', { 'data-first': '' })) } buttons.push(btn('Quit run', () => this.home().then(() => this.chaos()), '.ghost')) } else {
      if (first) buttons.push(btn('Go train', () => this.train(() => this.home().then(() => this.ladder(next?.id))), '.hot', `${save.points} points`, { 'data-first': '' })); else if (won && next && !opt.chaos) buttons.push(btn(`Fight ${next.name}`, () => this.fight(next), '.hot', '', { 'data-first': '' }))
      buttons.push(btn('Rematch', () => this.fight(foe, opt.title, opt.chaos ? { chaos: true, court: opt.court, target: opt.target } : {}), won ? '.ghost' : '.hot', '', won ? {} : { 'data-first': '' }), btn(opt.chaos ? 'Chaos menu' : 'The ladder', () => this.home().then(() => (opt.chaos ? this.chaos() : this.ladder(foe.id))), '.ghost'))
    }
    const t = me.tally
    this.show(h('div.screen.after.beside', null,
      crown && h('p.big', null, 'You are the champion of the world'),
      h('article.paper', { c: COLORS[foe.id] }, h('div.mast', null, h('span', null, 'The Daily Bounce'), h('span', null, chaosRun ? `Run: ${chaosRun.n}` : how === 'ko' ? 'Knockout' : how === 'tko' ? 'Technical knockout' : `${m.players[0].score} to ${m.players[1].score}`)),
        h('h2', null, crown ? 'All hail the new champ' : won ? foe.head : pick(LOSE)),
        h('div.cols', null, face(foe), h('div', null, h('p', null, h('b.pt', null, `Score: ${pts}`), top ? ' New personal best!' : chaosRun ? ` Best run: ${Math.max(save.runScore, pts)}` : ` Your best against them: ${s0.best}`), h('p', null, story), ...lines.map((s) => h('p', null, s)),
          h('div.stats', null, ...tally(t, stat)))) ),
      gear.length > 0 && h('div.tip', { style: 'color:#1b1620' }, h('b', null, 'New in your locker'), gear.join(', ')),
      crown && h('div.tip', { style: 'color:#1b1620' }, h('b', null, 'Something is watching'), 'Title defenses are open, and a stranger has joined the ladder.'),
      !won && !opt.chaos && h('div.tip', { style: 'color:#1b1620;max-width:720px' }, h('b', null, COACH.name), [foe.weak.tip, foe.special.tip, 'Get back to the middle after every shot. You were caught leaning.', 'Wait for gold. Three perfect hits make a star, and a star wins points.'][((save.record[foe.id]?.l || 1) - 1) % 4]),
      h('div.row', null, ...buttons)), 'full')
    if (crown) this.g.fx.party(['#f6b42c', '#fff0d4', '#e2391f', '#1f6f9c'], 260)
  }
  train(done) {
    const go = () => {
      const row = h('div.gym', null, ...TRAINING.map((t, i) => { const n = save.up[t.id] || 0; return h('button', { type: 'button', disabled: n >= t.max || save.points < 1, on: () => { save.up[t.id] = n + 1; save.points--; store(); play.confirm(); go() }, ...(i ? {} : { 'data-first': '' }) }, h('b', null, t.name), h('span', null, t.text), h('span.pips', null, ...Array.from({ length: t.max }, (_, k) => h('i' + (k < n ? '.on' : ''))))) }))
      const full = TRAINING.every((t) => (save.up[t.id] || 0) >= t.max); if (full) save.points = 0
      this.show(h('div.screen.after', null, h('p.big', null, save.points ? `Pick your training: ${save.points} left` : 'Training done'), row, btn(save.points ? 'Save for later' : 'Continue', done, save.points ? '.ghost' : '.hot')), 'full')
    }
    go()
  }

  /* ---------- pause and settings ---------- */
  pause() {
    const g = this.g; if (g.demo || this.esc || !g.m || g.m.state === 'over') return
    const live = !!g.link; if (!live) g.paused = true; g.input.enabled = false; g.canvas.classList.remove('play')
    const resume = () => { this.show(null); g.paused = false; if (g.m && g.stage.shot.kind !== 'title') { g.input.enabled = !g.skippable; g.input.keys.clear(); g.canvas.classList.toggle('play', !g.input.touch) } }
    const menu = () => this.show(h('div.screen.after', null, h('p.big', null, live ? 'The match is still going' : 'Paused'), h('div.menu', null, btn('Resume', resume, '.hot', '', { 'data-first': '' }), !live && !g.practice && btn('Restart match', () => this.cover('', () => { this.show(null); g.begin(g.opt) }), '.ghost'), btn('Settings', () => this.settings(menu), '.ghost'), btn(live ? 'Leave match' : 'Quit', () => { this.drop(); this.home() }, '.ghost')), this.controls()), 'full', resume)
    menu()
  }
  controls() {
    return h('div.panel', null, h('h3', null, 'Controls'), h('div.keys', null, ...(this.g.input.touch ? [['Left thumb', 'Run, and aim as you hit'], ['Drive, Lob, Kill', 'Hold for power'], ['Dive', 'Leap for a far ball'], ['Star', 'Arm a Star Smash'], ['Item', 'Use a power-up']] : [['W A S D', 'Run (or arrow keys)'], ['Mouse', 'Aim at the front wall'], ['Left click / J', 'Drive. Hold for power'], ['Right click / K', 'Lob, high and deep'], ['Shift + click / L', 'Kill shot, low and risky'], ['Space', 'Dive'], ['E', 'Arm a Star Smash'], ['Q', 'Use a power-up'], ['V', 'First or third person'], ['T', 'Celebrate after a point'], ['Gamepad', 'Works too. A, X and Y hit']]).flatMap(([a, b]) => [h('kbd', null, a), h('span', null, b)])))
  }
  settings(done) {
    const s = save.set, set = (k) => (v) => { s[k] = v; store(); if (k === 'quality') this.g.stage.setQuality(v); this.g.apply() }, on = [[true, 'On'], [false, 'Off']]
    let sure = false; const wipeB = btn('Erase my progress', () => { if (!sure) { sure = true; wipeB.firstChild.textContent = 'Really erase everything?'; return } reset(); this.settings(done) }, '.ghost')
    this.show(h('div.screen', null, h('div.top', null, back(done), h('h2', null, 'Settings')), h('div.split', null,
      h('div.panel', null, h('h3', null, 'Playing'),
        field('View', seg([['third', 'Third person'], ['first', 'First person']], s.view, set('view')), 'Press V to switch any time during a match.'),
        field('Footwork help', seg([['off', 'Off'], ['some', 'Some'], ['lots', 'Lots'], ['auto', 'Automatic']], s.help, set('help')), 'Nudges you toward the ball. Automatic runs for you, so you only aim and swing.'),
        field('Game speed', seg([[0.8, 'Slow'], [0.9, 'Relaxed'], [1, 'Normal'], [1.1, 'Fast']], s.pace, set('pace')), 'Online matches always run at normal speed.'),
        field('Timing and landing rings', seg(on, s.ring, set('ring'))),
        field('Ball color', seg([['', 'Matches the court'], ['#ffe21f', 'Yellow'], ['#ff4fa3', 'Pink'], ['#4dfcff', 'Cyan'], ['#ffffff', 'White']], s.ball, set('ball')))),
      h('div.panel', null, h('h3', null, 'Picture and sound'),
        field('Graphics', seg([['auto', 'Automatic'], ['low', 'Low'], ['medium', 'Medium'], ['high', 'High']], s.quality, set('quality')), 'Automatic lowers the detail if the game runs slowly.'),
        field('Camera shake', seg(on, s.shake, set('shake'))), field('Flashes', seg(on, s.flash, set('flash')), 'Quick flashes of light on big moments and in the crowd.'), slider('Sound effects', 'sfx', () => { this.g.apply(); play.wall(14, 0) }), slider('Music', 'music', () => this.g.apply()), this.g.demo && wipeB),
      this.controls())), 'full', done)
  }

  /* ---------- locker ---------- */
  locker(tab = 0) {
    const g = this.g, st = g.stage
    const enter = () => {
      g.leave(); g.m = null; g.brains = []; g.demo = true; g.hudEl.hidden = true; st.setAvatar(1, null); st.shot = { kind: 'locker', cut: true }; dress()
      const box = h('div.panel.locker'), draw = () => {
        const name = h('input', { type: 'text', value: save.name, maxLength: 14, autocomplete: 'off', spellcheck: false }); name.setAttribute('aria-label', 'Your name'); name.addEventListener('input', () => { save.name = cleanName(name.value); store() }); name.addEventListener('change', () => { name.value = save.name; dress() })
        box.replaceChildren(field('Your name', name), seg(GEAR.map((q, i) => [i, q.tab]), tab, (v) => { tab = v; draw() }), ...GEAR[tab].items.map((q) => {
          const use = (v) => { save.look[q.k] = v; store(); dress(); draw(); act() }
          if (locked(q.by)) return h('div.field', null, h('span', null, q.label), h('small', null, `Beat ${byId(q.by).name} to unlock.`))
          if (q.colors) { const sw = h('div.swatches', null, ...q.colors.map((c) => { const b = h('button' + ((save.look[q.k] || '') === c ? '.on' : ''), { type: 'button', title: c ? '' : 'None', style: c ? `background:${c}` : 'background:repeating-linear-gradient(45deg,#fff 0 5px,#d9c9a4 5px 10px)', on: () => use(c) }); b.setAttribute('aria-label', q.label + ' ' + (c || 'none')); return b })); return field(q.label, sw) }
          const left = q.pick.filter((o) => locked(o[2])).length
          return field(q.label, seg(q.pick.filter((o) => !locked(o[2])), save.look[q.k] ?? q.pick[0][0], use), left ? `${left} more to win on the ladder` : '')
        }))
      }
      draw(); this.show(h('div.screen.locker-wrap', null, h('div.top', null, back(() => this.home()), h('h2', null, 'Locker'), btn('Surprise me', () => { save.look = shuffle(); store(); dress(); draw(); act() }, '')), box), '', () => this.home())
    }
    const act = () => { const a = st.avatars[0]; a.pose.act = pick(['pump', 'flex', 'jump', 'dance', 'bow', 'kiss']); clearTimeout(this.lt); this.lt = setTimeout(() => { if (a.pose) a.pose.act = 'idle' }, 1700) }
    const dress = () => { const a = st.setAvatar(0, { ...save.look }, save.name); a.pose = { act: a.pose?.act || 'idle', face: 0.15, x: 0, z: 7 }; g.arm.body = null }
    this.cover('', enter)
  }

  /* ---------- playing a friend ---------- */
  friend() {
    if (this.g.input.touch) { this.online(); return }
    this.show(h('div.screen', null, h('div.top', null, back(() => this.title()), h('h2', null, 'Play a Friend')), h('div.split', null,
      h('div.panel', null, h('h3', null, 'Two computers'), h('p', null, 'Each of you plays on your own screen, anywhere in the world. You swap a four letter code.'), btn('Play online', () => this.online(), '.hot', '', { 'data-first': '' })),
      h('div.panel', null, h('h3', null, 'One computer'), h('p', null, 'Sit side by side and share the keyboard, or plug in a gamepad.'), btn('Same screen', () => this.versus(), '.hot')))), 'full', () => this.title())
  }
  versus() {
    const o = (this.vsOpt ||= { chaos: true, target: 5, court: 'arena', who: 'dj', name: 'Player 2' }), list = ROSTER.filter((r) => !r.secret || save.champion), leave = () => (ONLINE ? this.friend() : this.title())
    if (this.g.input.touch) { this.show(h('div.screen.after', null, h('div.panel', null, h('h3', null, 'Two players, one screen'), h('p', null, 'This needs a keyboard or a gamepad, so it only works on a computer.'), btn('Back', leave, '.hot'))), 'full', leave); return }
    const cards = h('div.cards', null, ...list.map((r) => { const b = h('button.card' + (r.id === o.who ? '.sel' : ''), { type: 'button', c: COLORS[r.id], on: () => { o.who = r.id; for (const q of cards.children) q.classList.toggle('sel', q === b) } }, face(r), h('b', null, r.name)); return b }))
    const keys = (l) => h('div.keys', null, ...l.flatMap(([a, b]) => [h('kbd', null, a), h('span', null, b)]))
    this.show(h('div.screen', null, h('div.top', null, back(leave), h('h2', null, 'Same Screen'), btn('Start match', () => this.duel(), '.hot', '', { 'data-first': '' })), h('div.split', null,
      h('div.panel', null, h('h3', null, `Player one: ${save.name}`), keys([['W A S D', 'Run, and aim as you hit'], ['F  G  H', 'Drive, lob, kill'], ['Space', 'Dive'], ['E', 'Arm a Star Smash'], ['Q', 'Use a power-up']]), h('h3', null, 'Player two'), keys([['Arrow keys', 'Run, and aim as you hit'], [',  .  /', 'Drive, lob, kill'], ['Right Shift', 'Dive'], ['Enter', 'Arm a Star Smash'], ["'", 'Use a power-up'], ['Gamepad', 'Works for either of you']])),
      h('div.panel', null, h('h3', null, 'Who is player two?'), cards),
      h('div.panel', null, h('h3', null, 'Match'), field('Rules', seg([[false, 'Classic'], [true, 'Chaos']], o.chaos, (v) => { o.chaos = v }), 'Chaos adds power-ups and court surprises.'), field('First to', seg([[3, '3'], [5, '5'], [7, '7'], [11, '11']], o.target, (v) => { o.target = v })), field('Court', seg(Object.entries(COURTS).map(([k, c]) => [k, c.name]), o.court, (v) => { o.court = v }))))), 'full', leave)
  }
  duel() { const o = this.vsOpt, r = byId(o.who); this.cover(`${save.name} against ${r.name}`, () => { this.show(null); this.g.begin({ local: true, chaos: o.chaos, target: o.target, court: o.court, them: { name: r.name, look: r.look } }) }) }
  afterLocal({ m }) {
    const [a, b] = m.players, w = a.score > b.score || b.down ? a : b, l = w === a ? b : a
    this.show(h('div.screen.after.beside', null, h('p.big', null, `${w.name} wins`), h('article.paper', null, h('div.mast', null, h('span', null, 'The Daily Bounce'), h('span', null, 'Bragging rights')), h('h2', null, `${w.score} to ${l.score}`), ...m.players.map((p) => h('div', null, h('p', null, p.name), h('div.stats', null, ...tally(p.tally))))), h('div.row', null, btn('Rematch', () => this.duel(), '.hot', '', { 'data-first': '' }), btn('Change match', () => this.home().then(() => this.versus()), '.ghost'), btn('Main menu', () => this.home(), '.ghost'))), 'full')
  }
  drop() { const l = this.link; this.link = null; if (l) { l.onlost = () => {}; l.close() } this.advert?.(); this.advert = null; if (location.hash.startsWith('#join-')) history.replaceState(null, '', location.pathname + location.search) }
  async online(code) {
    this.drop(); const err = h('p.err', { role: 'alert' }), input = h('input', { type: 'text', maxLength: 4, placeholder: 'ABCD', autocomplete: 'off', spellcheck: false, value: code || '' }); input.setAttribute('aria-label', 'Game code'); input.style.textTransform = 'uppercase'
    const join = (c) => { c = cleanCode(c); if (c.length !== 4) { err.textContent = 'A code has four letters or numbers.'; return } this.enter(c, false, err) }
    input.addEventListener('keydown', (e) => e.key === 'Enter' && join(input.value))
    const open_ = h('div.field'), leave = () => { off?.(); this.title() }; let off = null
    this.show(h('div.screen', null, h('div.top', null, back(leave), h('h2', null, 'Play Online')), h('div.split', null,
      h('div.panel', null, h('h3', null, 'Start a game'), h('p', null, 'You get a four letter code. Send it to your friend, wherever they are.'), btn('Create a game', () => { off?.(); this.enter(newCode(), true, err) }, '.hot', '', code ? {} : { 'data-first': '' })),
      h('div.panel', null, h('h3', null, 'Join a game'), field('Code from your friend', input), btn('Join', () => { off?.(); join(input.value) }, '.hot', '', code ? { 'data-first': '' } : {}), open_), h('div.panel', null, h('h3', null, 'How it works'), h('p', null, 'Each of you plays on your own screen, in the view you like. Matches are even: training from the Gauntlet does not count here.'), err))), 'full', leave)
    if (code) { join(code); return }
    if (window.claude?.use) { const room = await claudeRoom(); if (room && ui.contains(open_)) off = room.onPeers((c) => { const l = c.peers.filter((p) => !p.sameTab && p.presence?.open); open_.replaceChildren(...(l.length ? [h('span', null, 'Open games'), ...l.slice(0, 6).map((p) => btn(cleanName(p.presence.name) + "'s game", () => { off?.(); join(p.presence.open) }, '', cleanCode(p.presence.open)))] : [])) }) }
  }
  async enter(code, host, err) {
    if (this.busy) return; this.busy = true; err.textContent = ''; const wait = h('p', null, 'Connecting…'); err.after(wait); let link
    try { link = await connect(code, host) } catch (e) { err.textContent = e.message; return } finally { this.busy = false; wait.remove() }
    this.link = link; this.them = null; this.opts = { chaos: false, target: 7, court: 'arena' }; this.again = [false, false]; this.queue = []
    link.send('hello', { name: save.name, look: save.look, champ: save.champion })
    link.on = (t, d) => this.hear(t, d); link.onlost = () => this.lost()
    if (host && window.claude?.use) { const room = await claudeRoom(); room?.presence({ open: code, name: save.name }).catch(() => {}); this.advert = () => room?.presence({ open: null }).catch(() => {}) }
    if (this.link === link) this.lobby()
  }
  hear(t, d) {
    const l = this.link; if (!l || !d) return
    if (t.startsWith('m.')) { if (this.g.net) this.g.net.handle(t, d); else this.queue.push([t, d]) } else if (t === 'full') { this.drop(); this.notice('That game already has two players.') } else if (t === 'hello') { this.them = { name: cleanName(d.name), look: cleanLook(d.look), champ: !!d.champ }; if (this.them.name === save.name) this.them.name += ' 2'; play.confirm(); if (l.host) { this.advert?.(); this.advert = null; l.send('setup', this.opts) } this.lobby() } else if (t === 'setup' && !l.host) { this.opts = this.cleanOpts(d); if (!this.g.link) this.lobby() } else if (t === 'start' && !l.host) { this.opts = this.cleanOpts(d); this.startOnline() } else if (t === 'loaded') this.g.peerReady = true; else if (t === 'again') { this.again[1] = true; this.rematch() }
  }
  cleanOpts(d) { return { chaos: !!d.chaos, target: [3, 5, 7, 11, 15].includes(d.target) ? d.target : 7, court: COURTS[d.court] ? d.court : 'arena' } }
  lobby() {
    const l = this.link; if (!l) return
    const o = this.opts, leave = () => { this.drop(); this.title() }, set = (k) => (v) => { o[k] = v; l.send('setup', o) }
    const url = window.claude?.use ? '' : `${location.origin}${location.pathname}${location.search}#join-${l.code}`
    const copy = btn(url ? 'Copy invite link' : 'Copy code', () => { navigator.clipboard?.writeText(url || l.code).then(() => { copy.firstChild.textContent = 'Copied' }, () => { copy.firstChild.textContent = 'Could not copy' }) }, '')
    this.show(h('div.screen', null, h('div.top', null, back(leave, 'Leave'), h('h2', null, 'Play a Friend')), h('div.split', null,
      h('div.panel', null, h('p', null, 'Game code'), h('div.code', null, l.code), l.host && !this.them && copy, h('div.vs', null, h('span', null, h('span.dot.on'), save.name), h('i', null, 'against'), h('span', null, h('span.dot' + (this.them ? '.on' : '')), this.them ? this.them.name : 'Waiting…')), !this.them && h('p', null, l.host ? 'Your friend opens this same game, picks Play a Friend, and types the code. Keep this page open.' : 'Looking for the host. If nothing happens, check the code.')),
      h('div.panel', null, h('h3', null, 'Match'), ...(l.host ? [field('Rules', seg([[false, 'Classic'], [true, 'Chaos']], o.chaos, set('chaos')), 'Chaos adds power-ups and court surprises.'), field('First to', seg([[3, '3'], [5, '5'], [7, '7'], [11, '11'], [15, '15']], o.target, set('target'))), field('Court', seg(Object.entries(COURTS).map(([k, c]) => [k, c.name]), o.court, set('court'))), btn('Start match', () => { this.link.send('start', o); this.startOnline() }, '.hot', '', { disabled: !this.them, 'data-first': '' })] : [h('p', null, `${o.chaos ? 'Chaos' : 'Classic'} rules, first to ${o.target}, at ${COURTS[o.court].name}.`), h('p', null, this.them ? `${this.them.name} starts the match.` : '')])))), 'full', leave)
  }
  startOnline() {
    this.queue = []; this.again = [false, false]; this.g.peerReady = false; this.g.net = null; this.g.link = null
    this.cover(`${save.name} against ${this.them.name}`, () => { if (!this.link) return; this.show(null); this.g.begin({ ...this.opts, link: this.link, me: this.link.host ? 0 : 1, them: this.them }); const q = this.queue; this.queue = []; for (const [t, d] of q) this.g.net.handle(t, d); this.link.send('loaded') })
  }
  afterOnline({ won, how, m }) {
    const me = m.players[this.g.me], q = m.players[1 - this.g.me], leave = () => { this.drop(); this.home() }, wait = h('p', null, ''); this.waitLine = wait; const t = me.tally
    const b = btn('Rematch', () => { if (this.again[0] || !this.link) return; this.again[0] = true; this.link.send('again'); b.disabled = true; wait.textContent = `Waiting for ${q.name}…`; this.rematch() }, '.hot', '', { 'data-first': '' })
    this.show(h('div.screen.after.beside', null, h('p.big', null, won ? 'You win' : `${q.name} wins`), h('article.paper', null, h('div.mast', null, h('span', null, 'The Daily Bounce'), h('span', null, how === 'points' ? 'Full distance' : 'Knockout')), h('h2', null, `${me.score} to ${q.score}`), h('p', null, won ? `${me.name} beat ${q.name}. Screenshots were taken.` : `${q.name} beat ${me.name}. A rematch was demanded.`), h('div.stats', null, ...tally(t))), wait, h('div.row', null, b, btn('Leave', leave, '.ghost'))), 'full')
    this.rematch()
  }
  rematch() { if (this.again[1] && !this.again[0] && this.waitLine) this.waitLine.textContent = `${this.them.name} wants a rematch.`; if (this.again[0] && this.again[1] && this.link?.host) { this.link.send('start', this.opts); this.startOnline() } }
  lost() { this.link = null; const g = this.g; g.net = null; if (g.link || !g.demo) this.cover('', () => { g.attract(); this.notice('The other player left, or their connection dropped.') }); else this.notice('The other player left, or their connection dropped.') }
  notice(text) { this.show(h('div.screen.after', null, h('p.big', null, 'Game over'), h('div.panel', null, h('p', null, text), h('div.row', null, btn('Play a Friend', () => this.online(), '.hot', '', { 'data-first': '' }), btn('Main menu', () => this.home(), '')))), 'full') }
}
