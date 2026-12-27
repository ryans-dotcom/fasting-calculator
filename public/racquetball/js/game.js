// Runs a match on the stage: turns what happens in the rules into sound, light, camera and words.
import * as T from 'three'
import { Stage, Arm } from './stage.js'
import { Hud } from './hud.js'
import { Match } from './match.js'
import { Brain, stunt } from './ai.js'
import { Input } from './input.js'
import { wire } from './net.js'
import { play, music, heat, setVolume } from './audio.js'
import { ROSTER, COACH, ITEMS, COURT_EVENTS, humanStats } from './roster.js'
import { W, L, H, SHOTS, at, clamp, lerp, hyp } from './physics.js'
import { COURTS } from './arena.js'
import { save, store, rec } from './save.js'

const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), pick = (a) => a[Math.floor(Math.random() * a.length)], { sin, min, max, abs } = Math
const N = { front: V(0, 0, 1), back: V(0, 0, -1), floor: V(0, 1, 0), ceiling: V(0, -1, 0) }, _s = V(), _p = V()
const CALLS = { ace: ['Ace!'], kill: ['Kill shot!', 'Rolled out!', 'Splat!'], star: ['Star smash!'], winner: ['Winner!', 'Too good!'], skip: ['Skipped it!', 'Into the floor!'] }

export class Game {
  constructor(canvas, hudEl, touchEl) {
    this.canvas = canvas; this.stage = new Stage(canvas, save.set.quality); this.fx = this.stage.fx; this.hud = new Hud(hudEl); this.hudEl = hudEl; this.touchEl = touchEl
    this.input = new Input(canvas); this.input.on = (k, d) => this.key(k, d); this.input.on2 = (k, d) => { if (this.local) this.key(k, d, this.q) }; this.input.buildTouch(touchEl)
    this.arm = new Arm(this.stage); this.m = null; this.me = 0; this.speed = 1; this.hold = 0; this.time = 0; this.crates = new Map(); this.peels = []; this.off = V(); this.view = save.set.view
    this.onend = () => {}; this.onpause = () => {}; this.script = []; this.demo = true; this.paused = false
    document.body.classList.toggle('touch', this.input.touch)
    this.hud.pauseBtn.addEventListener('click', () => this.onpause())
    this.apply()
  }
  apply() { setVolume(save.set.sfx, save.set.music); this.stage.shakeOn = save.set.shake; this.stage.flashOn = save.set.flash; if (this.stage.arena) this.stage.arena.flashOn = save.set.flash; this.view = save.set.view; this.stage.ballColor = save.set.ball || ''; if (this.stage.arena) this.fx.setBall(this.stage.ballColor || this.stage.arena.c.ball) }

  /* ---------- setting up ---------- */
  /** Two computer players in the background of the menus. */
  attract() {
    this.leave()
    const pool = ROSTER.filter((r) => !r.secret), a = pick(pool.slice(0, 5)), b = pick(pool.slice(5)), court = pick(['gym', 'club', 'arena', 'throne'])
    this.demo = true; this.stage.court(court); this.stage.setAvatar(0, a.look, a.name); this.stage.setAvatar(1, b.look, b.name)
    const fighter = (r) => ({ ctrl: 'ai', name: r.name, foe: { ...r, ai: stunt({ skill: 0.8, ease: 0.35, err: 0.03 }), weak: { kind: 'none' } }, stats: humanStats() })
    const m = this.m = new Match({ target: 9999, players: [fighter(a), fighter(b)] }); this.brains = m.players.map((p) => new Brain(m, p))
    m.on((e, d) => { if (e === 'point') for (const p of m.players) p.health = 100; if (e === 'hit' && this.stage.shot.kind === 'title') this.quiet = true; this.events(e, d) })
    this.stage.shot = { kind: 'title', cut: true }; this.hudEl.hidden = true; this.touchEl.hidden = true; music('menu'); heat(0); m.start()
  }

  leave() {
    this.input.enabled = false; this.canvas.classList.remove('play'); this.script = []; this.link = this.net = null; this.practice = null; this.paused = false; this.live = false; this.waited = 0; this.replay = null; this.tape = []; this.local = false; this.input.shared = false; this.pts = null; this.hold = 0; this.speed = 1
    for (const c of this.crates.values()) c.removeFromParent(); this.crates.clear(); for (const p of this.peels) p.removeFromParent(); this.peels = []
    if (this.stage.arena) { this.stage.arena.event(null); this.stage.arena.dark = 0 } this.dark = 0
    for (const a of this.stage.avatars) if (a) { a.pose = null; a.emote = null; a.emoteFace = undefined; a.wasDown = false; a.upT = 0 }
    this.fx.ball.visible = this.fx.shade.visible = false; this.fx.trail.pts = []; this.fx.trail.o.visible = false; this.hud.reset(); this.stage.cam.near = 0.05
  }

  /**
   * o: { foe (roster entry), chaos, target, court, mercy, title, practice }
   * or, online: { link, me, them: {name, look, up}, chaos, target, court }
   */
  begin(o) {
    this.leave(); this.opt = o; this.demo = false; this.local = this.input.shared = !!o.local
    const me = this.me = o.me || 0, st = this.stage, mine = { ctrl: 'human', name: save.name, stats: humanStats(o.link || o.local ? {} : save.up) }
    let foeR = o.foe
    if (foeR && o.title) foeR = { ...foeR, pace: foeR.pace + 0.06, ai: { ...foeR.ai, speed: foeR.ai.speed * 1.08 + 0.15, react: foeR.ai.react * 0.75, skill: min(0.96, foeR.ai.skill + 0.1), err: foeR.ai.err * 0.5, ease: foeR.ai.ease * 0.6, rate: min(0.45, foeR.ai.rate + 0.1), grit: min(0.95, foeR.ai.grit + 0.25) } }
    const them = foeR ? { ctrl: 'ai', name: foeR.name, foe: foeR, stats: { speed: foeR.ai.speed, power: foeR.ai.power, control: 4, reach: 1.25 } } : { ctrl: o.local ? 'human' : 'remote', name: o.them.name, stats: humanStats() }
    this.foe = foeR; const courtId = o.court || foeR?.court || 'gym'; st.court(courtId); st.arena.flashOn = save.set.flash; this.pts = foeR && !o.practice ? o.points || 0 : null; this.worth = foeR ? (1 + max(0, ROSTER.findIndex((r) => r.id === foeR.id)) * 0.25) * (o.title ? 1.5 : 1) * (save.set.help === 'auto' ? 0.6 : 1) * (save.set.pace < 1 ? save.set.pace : 1) : 0
    const looks = me ? [o.them?.look, save.look] : [save.look, foeR ? (foeR.id === 'shadow' ? { ...foeR.look, hair: save.look.hair, build: save.look.build, belly: save.look.belly, height: save.look.height } : foeR.look) : o.them.look], names = me ? [them.name, mine.name] : [mine.name, them.name]
    st.setAvatar(0, looks[0], names[0]); st.setAvatar(1, looks[1], names[1]); this.arm.dress(st.avatars[me].body)
    const m = this.m = new Match({ role: o.link ? (me ? 'guest' : 'host') : 'solo', target: o.target || foeR?.target || 7, pace: (foeR?.pace || 1), chaos: o.chaos, mercy: o.mercy || 0, players: me ? [them, mine] : [mine, them] })
    if (o.chaos && foeR) m.target = min(m.target, 7)
    this.p = m.players[me]; this.q = m.players[1 - me]; this.brains = foeR ? [new Brain(m, this.q)] : []; this.stat = { specials: 0, countered: 0, warned: false }
    m.on((e, d) => this.events(e, d))
    if (o.link) { this.link = o.link; this.net = wire(m, o.link, me) }
    this.hudEl.hidden = false; this.hud.update(m, me); music(COURTS[courtId].music); heat(0.1)
    this.hud.bars.hidden = !!o.practice; if (o.practice) this.startPractice(); else this.intro(o, courtId)
  }

  /** Career scoring: harder opponents are worth more. */
  earn(n) { if (this.pts !== null) this.pts += Math.round(n * this.worth) }
  /** Runs f after s seconds of real time. */
  at(s, f) { this.script.push({ t: this.time + s, f }) }

  intro(o, courtId) {
    const st = this.stage, foe = st.avatars[1 - this.me], me = st.avatars[this.me], h = this.hud; h.bars.style.visibility = 'hidden'
    foe.pose = { act: 'idle', face: 0.1, x: 1.1, z: 6.8 }; me.pose = { act: 'idle', face: -0.1, x: -1.1, z: 6.8 }
    st.shot = { kind: 'face', i: 1 - this.me, side: -1, cut: true }; play.bell(1); st.arena.hype = 0.9; play.cheer(0.8)
    h.card(this.q.name, this.foe ? this.foe.nick : this.local ? 'Player two' : 'Your challenger')
    this.at(0.5, () => { foe.pose.act = this.foe?.acts?.tell || 'point' })
    if (this.foe) this.at(1.1, () => { foe.pose.act = 'idle'; this.talk(this.foe.say.intro, 2.4) })
    this.at(this.foe ? 3.5 : 2.3, () => { st.shot = { kind: 'face', i: this.me, side: 1, cut: true }; h.say(''); h.card(this.p.name, this.local ? 'Player one' : o.title ? 'The defending champion' : save.champion ? 'The champion' : 'The challenger', true); me.pose.act = 'pump'; play.cheer(0.6) })
    this.at(this.foe ? 5.2 : 4, () => this.ready(o, courtId))
    this.skippable = !o.link; h.hint.textContent = o.link ? '' : 'Click to skip'; h.root.classList.add('intro')
  }
  ready(o, courtId) {
    if (!this.m || this.live) return
    if (this.link && this.m.lead && !this.peerReady) { this.waited = (this.waited || 0) + 0.2; if (this.waited < 12) { this.hud.hint.textContent = `Waiting for ${this.q.name}`; this.at(0.2, () => this.ready(o, courtId)); return } }
    this.live = true
    const st = this.stage, h = this.hud; this.script = []; this.skippable = false; h.root.classList.remove('intro'); h.noCard(); h.say(''); h.hint.textContent = ''; h.bars.style.visibility = ''
    for (const [i, a] of st.avatars.entries()) { a.pose = null; const p = this.m.players[i]; if (this.m.state === 'idle') { p.x = i === this.me ? -1.1 : 1.1; p.z = 6.8 } }
    st.shot = { kind: 'follow', cut: this.view === 'first' }; this.input.enabled = true; this.canvas.classList.toggle('play', !this.input.touch); this.touchEl.hidden = !this.input.touch
    h.shout(COURTS[courtId].name, o.chaos ? 'Chaos rules. Grab the orbs.' : `First to ${this.m.target}, or knock them out`, '', 1.7); play.bell(2)
    if (this.m.lead) this.m.start()
    if (this.foe && !o.practice) { const r = save.record[this.foe.id]; this.at(2.2, () => h.tip(r && r.l > r.w ? this.foe.weak.tip : this.foe.special.tip, COACH.name + ':', 6.5)) }
  }

  talk(text, sec = 2.2) { const a = this.stage.avatars[1 - this.me]; if (!text) return; this.hud.say(text, sec); if (this.foe && text.replace(/[ .!?]/g, '')) { const d = play.babble(text, this.foe.pitch); a.say(d) } }

  /* ---------- what the rules say just happened ---------- */
  events(e, d) {
    const { m, fx, stage: st, hud: h } = this, demo = this.demo, mine = (p) => !demo && p.id === this.me, pan = (x) => x / W * 1.4, loud = demo ? 0 : 1, av = (p) => st.avatars[p.id]
    const slow = (k, s) => { if (!this.link && !demo) { this.speed = k; this.slowT = s } }
    switch (e) {
      case 'reset': { this.dark = 0; if (!demo) { h.say(''); if (st.shot.kind !== 'follow' && this.input.enabled) st.shot = { kind: 'follow', cut: true }; for (const a of st.avatars) { a.emote = null } } for (const p of this.peels) p.removeFromParent(); this.peels = []; break }
      case 'serve': if (this.local) { h.hint.replaceChildren(); h.keys(h.hint, d.p === this.p ? `${d.p.name} serves. Hold [F], let go in the gold.` : `${d.p.name} serves. Hold [,], let go in the gold.`) } else if (mine(d.p)) { h.hint.replaceChildren(); h.keys(h.hint, this.input.touch ? '' : 'Your serve. Hold [Click], let go in the gold. [Right click] for a high one.') } break
      case 'toss': break
      case 'hit': {
        h.hint.textContent = ''
        const p = d.player, pos = _p.copy(d.pos); if (loud) play.hit(d.q, d.type, d.star, pan(pos.x)); else if (this.quiet) { /* the menu stays quiet */ }
        fx.trail.pts = []; fx.setView?.(d.view); this.ballView = d.view; this.ballStar = d.star; this.ballQ = d.q
        if (p.ctrl === 'remote' && this.lastBall) this.off.copy(this.lastBall).sub(m.ballAt(m.t, _s))
        const c = d.star ? '#ffb02e' : d.q === 1 ? '#ffd64a' : '#ffffff'
        fx.spray(pos, d.star ? 60 : d.q === 1 ? 26 : 9, { color: c, speed: d.star ? 7 : 3.6, size: d.star ? 0.13 : 0.075, life: 0.4 }); fx.ring(pos, V(0, 0, 1), c, d.star ? 2.2 : d.q === 1 ? 1.1 : 0.6)
        if (!demo) {
          if (mine(p) || this.local) {
            if (!d.serve) this.earn(10 + min(20, d.hits) + (d.q === 1 ? 25 + d.charge * 25 : 0) + (d.star ? 60 : 0))
            if (d.star) { fx.word('STAR SMASH!', _s.set(pos.x, 2.4, pos.z), '#ffb02e', 1.7, 1.1); st.punch = 1; st.kick(1); st.hitFlash('#ffb02e', 0.5); slow(0.22, 0.4); st.lines = 1; play.cheer(0.7) } else if (d.q === 1) { fx.word(d.charge > 0.7 ? 'PERFECT POWER!' : 'PERFECT!', _s.set(pos.x, 2.1, pos.z), '#ffd23f', 1.15); st.punch = 0.4; st.kick(0.45); slow(0.12, 0.05) } else { st.kick(0.2 + d.charge * 0.2); if (d.q < 0.5) fx.word('Early', _s.set(pos.x, 1.9, pos.z), '#ffffff', 0.7, 0.5) }
          } else if (d.special) { st.punch = 0.7; st.kick(0.7); st.hitFlash(this.foe?.look.trim || '#fff', 0.25); slow(0.35, 0.12) } else st.kick(0.12)
          heat(clamp(d.hits / 16 + (m.players.some((q) => q.score >= m.target - 1) ? 0.6 : 0), 0.1, 1))
          st.arena.hype = max(st.arena.hype, min(0.8, d.hits * 0.05)); if (d.hits > 0 && d.hits % 8 === 0) { play.cheer(0.5); st.arena.say(d.hits + ' shot rally'); h.shout(d.hits + ' shot rally!', 'The ball is heating up', '#f6b42c', 1.1) }
          if (d.view === 'dark') { this.dark = 1; play.dark() } else this.dark = 0
          if (d.view === 'decoys') fx.spray(pos, 40, { color: '#c99bff', speed: 3, glow: false, size: 0.3, life: 0.7, grav: -0.5 })
        }
        break
      }
      case 'wall': {
        const pos = _p.set(d.x, d.y, d.z), n = N[d.type] || (d.type === 'side' ? V(-Math.sign(d.x), 0, 0) : null), big = d.ball.star || d.ball.view === 'fire'
        if (d.type === 'freeze') { if (loud) play.freezeBall(); fx.ring(pos, _s.set(0, 0, 1).clone(), '#ff4fa3', 1.6, 0.6); break } if (d.type === 'thaw') { if (loud) play.thaw(); st.kick(0.8); fx.ring(pos, N.floor, '#ff4fa3', 2.4); break } if (d.type === 'bumper') { if (loud) play.bumper(); st.arena.hitBumper(pos); fx.spray(pos, 18, { color: '#ff5a5a', speed: 4 }); fx.ring(pos, _s.copy(st.cam.position).sub(pos).normalize().clone(), '#ffffff', 1); break }
        if (!n) break
        if (loud) d.type === 'floor' ? play.floor(d.speed, pan(d.x)) : play.wall(d.speed, pan(d.x))
        if (d.type !== 'floor') fx.mark(pos, n, min(1.6, d.speed / 14)); const col = big ? '#ff9a2e' : d.type === 'floor' ? '#fff0d4' : st.arena.c.trim
        fx.ring(pos, n, col, 0.25 + d.speed * 0.035, 0.34); fx.spray(pos, big ? 26 : 5, { color: big ? '#ffb02e' : '#efe3cf', glow: big, speed: big ? 5 : 1.6, dir: n, size: big ? 0.1 : 0.12, life: 0.4, grav: big ? 6 : -0.2 })
        if (d.type === 'front') { this.dark *= 1; if (d.ball.star) { st.kick(0.9); st.arena.hype = 1 } }
        break
      }
      case 'point': this.pointScored(d); break
      case 'tell': { const a = av(d.p); if (demo) break; this.stat.specials++; play.tell(); a.emoteFace = undefined; a.do(this.foe.acts.tell, this.foe.special.tell * 0.8); if (a.body.cape) a.body.flare = 1; fx.word('!', a.head(_s).add(V(0, 0.45, 0)), '#ff5a3c', 1.6, 0.6); st.hitFlash('#ffffff', 0.12); h.shout(this.foe.special.name, '', '#ffe2a6', 1); this.talk(pick(this.foe.say.point), 0.9); slow(0.55, 0.35); break }
      case 'weak': { this.earn(100); play.weak(); st.hitFlash('#ffd23f', 0.2); h.shout('Weak spot!', '+1 star', '#f6b42c', 1.1); this.talk(pick(this.foe.say.hurt), 1.6); st.arena.hype = 1; play.cheer(0.6); break }
      case 'counter': { this.earn(150); h.shout('Counter!', 'You read it perfectly', '#17d0b0', 1.1); this.stat.countered++; play.cheer(0.9); st.arena.hype = 1; break }
      case 'star': if (mine(d.p) || this.local) { play.star(); fx.spray(_s.set(d.p.x, 1.6, d.p.z), 30, { color: '#ffd23f', speed: 2.5, grav: -1, size: 0.1, life: 0.8 }); if (d.p.stars === 1 && !this.starTip) { this.starTip = true; h.tip(this.input.touch ? 'You earned a star. Tap Star, then hit.' : 'You earned a star. Press [E], then hit a Star Smash.', '', 5) } } break
      case 'arm': if (d.p.armed) { play.star(); fx.ring(_s.set(d.p.x, 0.1, d.p.z), N.floor, '#ffb02e', 1.6, 0.6) } break
      case 'whiff': if (loud) play.whoosh(0.8); break
      case 'dive': if (loud) play.dive(); break
      case 'down': this.knockedDown(d.p); break
      case 'count': if (demo) break; h.count(d.n); play.count(d.n); break
      case 'mash': play.mash(); break
      case 'up': if (demo) break; h.count(null); h.mashing(null); st.shot = { kind: 'follow', cut: true }; h.shout(mine(d.p) ? 'Back on your feet!' : 'They got up!', '', '', 1.2); play.cheer(0.8); if (this.foe && !mine(d.p)) { this.talk(pick(this.foe.say.hurt), 1.6); if (this.foe.ai.rage) h.shout('Second wind', this.foe.name + ' is angry now', '#ff5a3c', 1.6) } break
      case 'over': this.over(d); break
      case 'item': { const c = fx.crate(ITEMS[d.kind].color); c.position.set(d.x, 0.7, d.z); st.scene.add(c); this.crates.set(d.id, c); break }
      case 'pick': { play.pick(); fx.spray(_s.set(d.x, 0.8, d.z), 24, { color: ITEMS[d.kind].color, speed: 2.6 }); if (mine(d.p)) fx.word(ITEMS[d.kind].name, _s.set(d.p.x, 2.1, d.p.z), ITEMS[d.kind].color, 0.9, 0.9); break }
      case 'use': { if (mine(d.p)) this.earn(40);
        const it = ITEMS[d.kind]; play.use(d.kind); const who = it.kind === 'foe' ? d.foe : d.p; fx.ring(_s.set(who.x, 0.9, who.z), N.floor, it.color, 1.8, 0.5); fx.spray(_s.set(who.x, 1, who.z), 34, { color: it.color, speed: 3 })
        h.shout(it.name + '!', d.p.name, it.color, 1.1); if (it.kind === 'trap') { const o = fx.peel(); o.position.set(d.p.x, 0, d.p.z); st.scene.add(o); this.peels.push(o) } st.arena.hype = 0.9; break
      }
      case 'slip': play.slip(); fx.word('WHOOPS!', _s.set(d.p.x, 1.7, d.p.z), '#ffe14a', 1.3); st.kick(0.4); break
      case 'bonk': play.bonk(); fx.word('BONK!', _s.copy(d.pos).add(V(0, 0.4, 0)), '#ff7ac0', 1.4); st.kick(0.3); break
      case 'bubble': play.use('big'); fx.word('SAVED!', _s.set(d.pos.x, 1.6, d.pos.z), '#7fd8ff', 1.4); fx.spray(d.pos, 50, { color: '#9be8ff', speed: 4 }); break
      case 'court': st.arena.event(d.k); if (d.k) { this.at(0.5, () => { h.shout(COURT_EVENTS[d.k].name, COURT_EVENTS[d.k].text, '#ffe2a6', 1.7); play.use('triple') }) } break
      case 'taunt': av(d.p).emoteFace = undefined; av(d.p).do(d.k, 1.4); break
    }
    if (this.practice) this.practiceEvent(e, d)
  }

  pointScored(d) {
    const { m, stage: st, hud: h, fx } = this; this.dark = 0; if (this.demo) return
    const won = d.winner.id === this.me, w = st.avatars[d.winner.id], l = st.avatars[d.loser.id], lead = d.winner.score >= m.target
    if (won) this.earn(200 + d.hits * 15); play.point(won || this.local); st.arena.hype = 1; d.cause === 'skip' ? play.ooh() : play.cheer(0.5 + min(1, d.hits / 14)); st.kick(d.dmg / 60)
    if (!this.practice) h.shout(pick(CALLS[d.cause]), d.hits > 7 ? `${d.hits} shot rally` : won ? 'Your point' : `${d.winner.name} scores`, won ? '#f6b42c' : '', 1.5)
    fx.word('-' + d.dmg, _s.set(l.x, 1.9, l.z), '#ff5a3c', 1, 1.1)
    if (!this.link) { this.speed = d.down || lead ? 0.22 : 0.45; this.slowT = d.down || lead ? 0.55 : 0.3 }
    w.emoteFace = st.arena && this.view === 'first' && !won ? Math.atan2(st.cam.position.x - w.x, st.cam.position.z - w.z) : 0; l.emoteFace = undefined
    const foeA = this.foe?.acts; st.arena.say(d.winner.name + ' scores   ' + m.players.map((p) => p.score).join(' to '), 5)
    if (!d.down) { w.do(won ? pick(['pump', 'jump', 'flex']) : foeA?.point || 'pump', 1.9); if (d.cause !== 'skip' || Math.random() < 0.6) l.do(pick(['sad', 'shrug', 'rage']), 1.7) }
    if (this.foe && !this.practice && (Math.random() < 0.55 || lead)) this.at(0.4, () => this.talk(pick(won ? this.foe.say.hurt : this.foe.say.point), 1.7))
    const up = d.winner.score, tp = m.target - 1
    if (!lead && !d.down && up === tp) this.at(1.5, () => h.shout('Match point', d.winner.name, '#ff5a3c', 1.4))
    if ((this.local || this.view === 'third') && !d.down && !this.practice && d.hits > 5 && Math.random() < 0.45) this.at(0.55, () => { if (m.state === 'point') st.shot = { kind: 'face', i: d.winner.id, side: w.x > 0 ? -1 : 1, d: 1.25, cut: true } })
  }

  knockedDown(p) {
    const st = this.stage, h = this.hud; if (this.demo) { p.health = 100; return }
    const me = p.id === this.me; play.thud(); st.kick(1); st.punch = 1; play.cheer(1.2); st.arena.hype = 1; h.say(''); this.script = []
    st.avatars[p.id].emote = null; const w = st.avatars[1 - p.id]; w.emoteFace = 0; w.do(me ? this.foe?.acts.win || 'flex' : 'jump', 8)
    this.at(0.12, () => { st.shot = { kind: 'floor', i: p.id, cut: true }; this.fx.spray(_s.set(p.x, 0.2, p.z + 0.6), 26, { color: '#e8d8bc', glow: false, speed: 2.4, size: 0.26, life: 0.7, grav: -0.3 }) })
    h.shout(p.downs >= 3 ? 'Down for good!' : 'Knockdown!', me ? '' : p.name + ' hits the floor', '#ff5a3c', 1.5); if (!this.link) { this.speed = 0.3; this.slowT = 0.4 }
  }

  over(d) {
    if (this.demo) return
    if (this.replay) this.endReplay()
    const st = this.stage, h = this.hud, won = d.winner.id === this.me; if (won) this.earn(500 + d.winner.health * 5 + (d.how === 'points' ? 0 : 800)); this.input.enabled = false; this.touchEl.hidden = true; h.count(null); h.mashing(null); h.hint.textContent = ''; h.tip('')
    play.bell(3); play.cheer(1.6); heat(0.2); st.arena.say('Winner: ' + d.winner.name, 30); if (won || this.local) this.fx.party([save.look.shirt, save.look.racquet, '#ffffff', '#e2391f']); st.arena.hype = 1
    h.shout(d.how === 'ko' ? 'Knockout!' : d.how === 'tko' ? 'T.K.O.!' : this.local ? `${d.winner.name} wins!` : won ? 'You win!' : 'You lose', `${d.winner.name} takes it, ${d.winner.score} to ${d.loser.score}`, '#f6b42c', 2.6)
    const w = st.avatars[d.winner.id], l = st.avatars[d.loser.id]; w.emoteFace = 0; const cheer = this.overActs = () => { w.emoteFace = 0; w.do(won ? 'jump' : this.foe?.acts.win || 'dance', 30); if (d.how === 'points') { l.emoteFace = 0; l.do('sad', 30) } }; cheer()
    const tape = this.tape, show = !this.practice && tape.length > 40 && d.how === 'points', z = show ? 5.2 : 0; if (show) this.at(1.7, () => this.startReplay(tape, d.winner.id))
    this.at(1.5 + z, () => { this.endReplay(); st.shot = { kind: 'face', i: d.winner.id, side: w.x > 0 ? -1 : 1, d: 1.35, cut: true }; if (this.foe) this.talk(won ? this.foe.say.lose : this.foe.say.win, 2.6) })
    this.at(4.4 + z, () => { this.canvas.classList.remove('play'); this.onend({ pts: this.pts, won, how: d.how, m: this.m, stat: this.stat, foe: this.foe, opt: this.opt }) })
  }

  /* ---------- the instant replay ---------- */
  record(m) {
    if (!['rally', 'point'].includes(m.state) || (m.state === 'point' && m.t - m.since > 0.7)) return
    const st = this.stage, keep = ['id', 'name', 'x', 'z', 'vx', 'vz', 'health', 'down', 'downs', 'slipUntil', 'staggerUntil', 'frozenUntil', 'swing', 'lastSwing', 'hold', 'side', 'tell', 'armed', 'stars', 'stats']
    this.tape.push({ t: m.t, state: m.state, turn: m.turn, server: m.server, court: m.court, ball: this.fx.ball.position.clone(), r: this.fx.ball.scale.x, c: st.avatars.map((a) => a.lc || null), players: m.players.map((p) => { const o = { fx: { ...p.fx }, dive: p.dive && { ...p.dive } }; for (const k of keep) o[k] = p[k]; return o }) })
    while (this.tape.length && this.tape[0].t < m.t - 2.6) this.tape.shift()
  }
  startReplay(tape, i) {
    this.replay = { tape, i: 0, t: tape[0].t, end: tape[tape.length - 1].t }; const w = tape[tape.length - 1].players[i]; for (const a of this.stage.avatars) { a.emote = null; a.wasDown = false; a.upT = 0 }
    this.stage.shot = { kind: 'replay', i, side: w.x > 0 ? -1 : 1, cut: true }; this.hud.bars.style.visibility = 'hidden'; this.hud.call.classList.remove('on'); this.hud.skip.textContent = 'Replay'; this.fx.trail.pts = []; play.whoosh(0.8)
  }
  endReplay() { if (!this.replay) return; this.replay = null; this.hud.bars.style.visibility = ''; this.hud.skip.textContent = ''; const o = this.overActs; if (o) o() }
  playReplay(dt) {
    const r = this.replay, { fx, stage: st } = this; r.t = min(r.end, r.t + dt * 0.55); while (r.i < r.tape.length - 2 && r.tape[r.i + 1].t <= r.t) r.i++
    const a = r.tape[r.i], b = r.tape[min(r.i + 1, r.tape.length - 1)], k = clamp((r.t - a.t) / (b.t - a.t || 1), 0, 1), m = { t: r.t, state: a.state, turn: a.turn, server: a.server, court: a.court }
    fx.ball.position.lerpVectors(a.ball, b.ball, k); fx.ball.scale.setScalar(a.r); fx.ball.visible = fx.shade.visible = true; fx.shade.position.set(fx.ball.position.x, 0.013, fx.ball.position.z)
    const pts = fx.trail.pts; pts.unshift(fx.ball.position.clone()); if (pts.length > 26) pts.pop(); if (pts.length > 2) fx.ribbon(fx.trail, st.cam.position, a.r, '#ffd64a', 0.7)
    st.avatars.forEach((v, i) => { const p = { ...a.players[i], x: lerp(a.players[i].x, b.players[i].x, k), z: lerp(a.players[i].z, b.players[i].z, k) }; m.contact = () => a.c[i]; v.update(dt * 0.55, m, p, false) })
    for (const o of [fx.spot, fx.land, fx.timer, fx.aim]) o.visible = false; fx.fakes.forEach((f) => { f.visible = false }); this.hud.map.hidden = true
  }

  /* ---------- buttons ---------- */
  key(k, down, p = this.p) {
    const { m } = this
    if (this.demo || !m || this.paused) { if (k === 'pause' && down && !this.demo) this.onpause(); return }
    if (this.skippable && down && k !== 'pause') { this.ready(this.opt, this.opt.court || this.foe?.court || 'gym'); return }
    if (this.replay && down) { this.script.forEach((q) => { q.t -= max(0, this.replay.end - this.replay.t) / 0.55 }); this.endReplay(); return }
    if (k === 'pause') { if (down && m.state !== 'over') this.onpause(); return }
    if (!this.input.enabled) return
    if (down && m.state === 'down') { if (p.down) m.mashUp(p); return }
    if (k in SHOTS) { if (down) m.press(p, k); else m.release(p, p.aim || 0) } else if (down) {
      if (k === 'dive') { const w = p === this.p ? this.input.move() : this.input.move2(); m.startDive(p, w.x, w.z) }
      if (k === 'star') m.toggleStar(p)
      if (k === 'item') m.useItem(p)
      if (k === 'view' && !this.local) { this.view = save.set.view = this.view === 'first' ? 'third' : 'first'; store(); this.stage.shot = { kind: 'follow', cut: true }; this.hud.tip(this.view === 'first' ? 'First person. The map shows everything behind you.' : 'Third person', '', 2) }
      if (k === 'taunt' && m.state === 'point') { const e = pick(['dance', 'flex', 'laugh', 'bow']); const a = this.stage.avatars[p.id]; a.emoteFace = 0; a.do(e, 1.5); m.send?.('taunt', { k: e }) }
    }
  }

  /** Turns wishes into steps, with as much help finding the ball as the player asked for. */
  steer() {
    const { input, p, q } = this; input.poll()
    this.legs(p, input.move(), input.aimX((x, y) => this.stage.wallAim(x, y)))
    if (this.local) { const w = input.move2(); this.legs(q, w, clamp((input.pad2.ax || 0) * 1.1 || w.x, -1, 1)) }
  }
  legs(p, w, aim) {
    const { m } = this; p.aim = aim
    let x = w.x, z = w.z
    const help = { off: 0, some: 1, lots: 2, auto: 3 }[save.set.help], level = this.view === 'first' && !this.local ? max(help, help ? 2 : 0) : help
    const s = m.state === 'rally' && m.turn === p.id && !p.down ? m.intercept(p) : null; if (m.turn === p.id) this.spot = s
    if (s && level && !p.dive) {
      const dx = s.x - p.x, dz = s.z - p.z, d = hyp(dx, dz), n = hyp(x, z), ux = dx / (d || 1), uz = dz / (d || 1)
      if (n > 0.2) { const dot = (x * ux + z * uz) / n; if (dot > (level > 1 ? 0.1 : 0.45) && d > 0.1) { const k = level > 1 ? 0.75 : 0.42, close = d < 0.5 ? d / 0.5 : 1; x = lerp(x, ux * n, k) * (level > 1 ? close : 1); z = lerp(z, uz * n, k) * (level > 1 ? close : 1) } } else if (level === 3 || (level === 2 && d < 3.2) || (level === 1 && d < 1)) { const k = min(1, d / 0.35) * (level === 3 ? 1 : level === 2 ? 0.8 : 0.6); x = ux * k; z = uz * k }
    } else if (level === 3 && m.state === 'rally' && m.turn !== p.id) { const dx = -p.x, dz = 8.6 - p.z, d = hyp(dx, dz); if (d > 0.4 && hyp(x, z) < 0.2) { x = dx / d * 0.7; z = dz / d * 0.7 } }
    p.input.x = x; p.input.z = z
  }

  /* ---------- every frame ---------- */
  frame(dt) {
    this.time += dt; const { m, stage: st, fx } = this
    if (this.script.length && !this.paused) { const due = this.script.filter((s) => s.t <= this.time); if (due.length) { this.script = this.script.filter((s) => s.t > this.time); for (const s of due) s.f() } }
    if (this.paused) { this.script.forEach((s) => { s.t += dt }); st.aimCamera(dt, m, this.me, this.local ? 'shared' : this.view); st.render(dt * 0.0001); return }
    if (this.slowT > 0) { this.slowT -= dt; if (this.slowT <= 0) this.speed = 1 }
    if (m) {
      let g = this.link ? dt : dt * this.speed * (this.demo ? 0.92 : save.set.pace)
      if (!this.demo && this.input.enabled) this.steer(); else if (this.p && !this.demo) { this.p.input.x = this.p.input.z = 0; if (this.local) this.q.input.x = this.q.input.z = 0 }
      const n = max(1, Math.ceil(g / (1 / 90)))
      for (let i = 0; i < n; i++) { for (const b of this.brains) b.step(); m.step(g / n) }
      this.net?.share()
      if (this.replay) this.playReplay(dt); else {
      this.drawBall(dt, m)
      st.avatars.forEach((a, i) => a?.update(this.link ? dt : dt * (this.speed < 1 ? lerp(this.speed, 1, 0.15) : 1), m, m.players[i], !this.demo && i === this.me && !this.local && this.view === 'first' && st.shot.kind === 'follow'))
      if (!this.demo) { this.record(m); this.guides(dt, m) }
      }
      this.toys(dt, m)
    } else st.avatars.forEach((a) => a?.update(dt, null, null))
    st.arena.dark = lerp(st.arena.dark, this.dark || 0, 1 - Math.exp(-dt * (this.dark ? 14 : 5)))
    st.aimCamera(dt, m, this.me, this.demo ? 'third' : this.local ? 'shared' : this.view)
    if (m && !this.demo) this.arm.update(dt, m, this.p, !this.local && this.view === 'first' && st.shot.kind === 'follow'); else this.arm.g.visible = false
    if (!this.demo && m) { this.hud.update(m, this.me, this.pts); if (this.hud.bubble.classList.contains('on')) { const a = st.avatars[1 - this.me]; this.hud.moveBubble(st.project(a.head(_s).add(V(0, 0.2, 0)), _s)) } const dn = this.p.down ? this.p : this.local && this.q.down ? this.q : null; if (m.state === 'down' && dn && dn.downs < 3) this.hud.mashing(dn.mash / m.mashNeed, this.input.touch ? 'Tap Drive to get up!' : this.local ? `${dn.name}: mash your buttons!` : 'Mash any button to get up!') }
    st.render(dt); st.pace(dt)
  }

  drawBall(dt, m) {
    const { fx, stage: st } = this, b = fx.ball, p = m.players[m.server]
    let on = false, r = 0.105
    if (m.ball) { m.ballAt(m.t, _s); on = true; r = max(0.105, m.ball.env.r) } else if (m.state === 'serve' || m.state === 'reset') {
      // bounced and tossed by the server
      const a = st.avatars[m.server], s = p.swing
      if (s && s.serve) { const k = clamp((m.t - s.t0) / 0.2, 0, 1); _s.set(lerp(p.x + 0.42, s.pos.x, k), 0.95 + sin(k * Math.PI) * 0.16, lerp(p.z - 0.3, s.pos.z, k)); on = true } else if (a && m.state === 'serve') { const u = (m.t * 1.5) % 1; _s.set(p.x - 0.38, 0.1 + abs(sin(u * Math.PI)) * 0.85, p.z - 0.42); on = true }
    }
    b.visible = on; fx.shade.visible = on; if (!on) { fx.trail.o.visible = false; fx.glow.intensity = 0; fx.fakes.forEach((f) => { f.visible = false }); return }
    this.off.multiplyScalar(Math.exp(-dt * 11)); _s.add(this.off); _s.y = max(r, _s.y); this.lastBall = (this.lastBall || V()).copy(_s)
    const v = this.ballView, star = this.ballStar && m.ball, col = star || v === 'fire' ? '#ff7a1e' : v === 'curve' ? '#b6f04a' : fx.ballColor
    b.material = v === 'beach' && m.ball ? fx.beachMat : fx.ballMat; if (b.material === fx.ballMat) { fx.ballMat.emissive.set(col); fx.ballMat.color.set(col); fx.ballMat.emissiveIntensity = st.arena.dark > 0.3 ? 2.6 : star || v === 'fire' ? 2.2 : 0.62 }
    const d = b.position.distanceTo(_s), vis = r * (1 + clamp((st.cam.position.distanceTo(_s) - 6) * 0.028, 0, 0.45)); b.position.copy(_s); b.scale.setScalar(vis); b.rotation.x += d * 3; b.rotation.y += d
    fx.shade.position.set(_s.x, 0.013, _s.z); const sh = (0.42 + r * 2) * (1 + _s.y * 0.1); fx.shade.scale.setScalar(sh)
    const pts = fx.trail.pts; if (!pts.length || pts[0].distanceTo(_s) > 0.07) { pts.unshift(_s.clone()); if (pts.length > 34) pts.pop() } else pts[0].copy(_s)
    if (pts.length > 2 && m.ball) fx.ribbon(fx.trail, st.cam.position, vis * (star || v === 'fire' ? 1.5 : 0.85), star || v === 'fire' ? '#ff8a1e' : this.ballQ === 1 ? '#ffd64a' : v === 'curve' ? '#b6f04a' : '#cfe6ff', star || v === 'fire' ? 0.95 : 0.5); else fx.trail.o.visible = false
    if (star || v === 'fire') fx.spray(_s, 3, { color: '#ff8a2e', speed: 0.8, size: 0.15, life: 0.35, grav: -2 })
    fx.glow.position.copy(_s); fx.glow.color.set(col); fx.glow.intensity = st.arena.dark > 0.2 ? 9 : star || v === 'fire' ? 7 : 0
    // the magician's fakes drift apart from the real ball, and cast no shadow
    const fake = v === 'decoys' && m.ball && m.ball.path.front > 0 && m.t - m.ball.t0 > 0.12 && m.state === 'rally', k = fake ? min(1, (m.t - m.ball.t0 - 0.12) * 1.5) : 0
    fx.fakes.forEach((f, i) => { f.visible = fake; if (fake) { const s = i ? 1 : -1; f.position.set(clamp(_s.x + s * k * 1.5, -W / 2 + 0.1, W / 2 - 0.1), max(0.1, _s.y + sin(m.t * 6 + i * 2) * 0.35 * k), clamp(_s.z + s * k * 0.7, 0.1, L)); f.scale.setScalar(vis); f.material = fx.ballMat } })
  }

  guides(dt, m) {
    const { fx, stage: st } = this, p = this.local ? m.players[m.turn] : this.p, s = this.spot, t = m.t, play_ = m.state === 'rally', cd = st.cam.position
    // where to stand
    const show = save.set.ring && !!s && play_ && st.shot.kind === 'follow'
    fx.spot.visible = show
    if (show) { const u = fx.su, left = s.t - t, total = max(0.6, s.s), c = s.slack > 0.22 ? '#17e0b8' : s.slack > -0.02 ? '#ffc22e' : '#ff4a2e'; if (this.spotBall !== m.ball.id) { this.spotBall = m.ball.id; fx.spot.position.set(s.x, 0.016, s.z) } fx.spot.position.x = lerp(fx.spot.position.x, s.x, 1 - Math.exp(-dt * 12)); fx.spot.position.z = lerp(fx.spot.position.z, s.z, 1 - Math.exp(-dt * 12)); u.c.value.set(c); u.k.value = clamp(1 - left / total, 0, 1); u.a.value = 0.95; if (s.slack < -0.02 && s.slack > -0.4 && !p.dive && !this.diveTip && hyp(s.x - p.x, s.z - p.z) < 3) { this.diveTip = true; this.hud.tip(this.input.touch ? 'Too far? Tap Dive!' : 'Too far? Press [Space] to dive!', '', 2.5) } }
    // where it will bounce next
    let land = null; if (m.ball && play_) { const e = m.ball.path.events.find((q) => q.type === 'floor' && q.t > t - m.ball.t0); if (e && m.ball.path.front >= 0 && (t - m.ball.t0 > 0.05)) land = e }
    fx.land.visible = !!land && save.set.ring && st.shot.kind === 'follow'; if (land) { fx.land.position.set(land.x, 0.014, land.z); fx.lu.a.value = m.turn === p.id ? 0.75 : 0.25 }
    // when to swing
    const c = play_ && m.turn === p.id ? m.contact(p, 0.95) : null, tm = fx.timer; tm.visible = !!c && !p.swing && st.shot.kind === 'follow'
    if (tm.visible) { const left = c.t - 0.09 - t, gold = abs(left) < 0.062 * (1 + p.stats.control * 0.12); fx.tu.r.value = 0.3 + clamp(left, 0, 0.8) * 0.86; fx.tu.g.value = gold ? 1 : 0; fx.tu.c.value.set(gold ? '#ffd23f' : left < 0.16 ? '#ffe9a6' : '#ffffff'); fx.tu.a.value = clamp((0.95 - left) * 3, 0, 1); tm.position.copy(fx.ball.position); tm.quaternion.copy(st.cam.quaternion); tm.scale.setScalar(clamp(cd.distanceTo(tm.position) * 0.115, 0.42, 1.25)) }
    // where the shot will go
    const aiming = (play_ && m.turn === p.id) || (m.state === 'serve' && m.server === p.id); fx.aim.visible = aiming && st.shot.kind === 'follow'
    if (aiming) { const k = p.hold?.type || p.buffer?.type || 'drive', y = k === 'lob' ? 4.5 : k === 'kill' ? 0.42 : 1.35; fx.aim.position.x = lerp(fx.aim.position.x, (p.aim || 0) * (W / 2 - 0.3) * (m.state === 'serve' ? 0.62 : 1), 1 - Math.exp(-dt * 22)); fx.aim.position.y = lerp(fx.aim.position.y || 1.3, y, 1 - Math.exp(-dt * 18)); fx.aim.position.z = 0.03; const ch = p.hold ? clamp((t - p.hold.t0 - 0.12) / 0.75, 0, 1) : 0; fx.aim.scale.setScalar(0.62 - ch * 0.2); fx.au.c.value.set(p.armed ? '#ffb02e' : ch > 0.95 ? '#ff5a3c' : '#ffffff'); fx.au.a.value = 0.9 }
    // first person needs eyes in the back of its head
    const fp = !this.local && this.view === 'first' && st.shot.kind === 'follow'; this.hud.map.hidden = !fp
    if (fp) this.hud.drawMap(m, this.me, fx.ball.visible ? fx.ball.position : null, fx.ballColor, s)
    let ar = false; if (fp && play_ && m.turn === p.id && fx.ball.visible) { const v = st.project(fx.ball.position, _s), out = v.z > 1 || abs(v.x) > 0.96 || abs(v.y) > 0.96; if (out) { ar = true; const local = st.cam.worldToLocal(_p.copy(fx.ball.position)), a = Math.atan2(local.y, local.x), R = min(innerWidth, innerHeight) * 0.36; this.hud.arrow.style.transform = `translate(-50%,-50%) translate(${Math.cos(a) * R}px,${-Math.sin(a) * R}px) rotate(${-a}rad)` } } this.hud.arrow.hidden = !ar
    // charge glow
    if (p.hold && play_ && m.t - p.hold.t0 > 0.75 && Math.random() < 0.5) fx.spray(_s.set(p.x + p.side * 0.5, 1.2, p.z + 0.1), 1, { color: '#ffb02e', speed: 0.6, grav: -2, size: 0.08, life: 0.4 })
    if (this.touchEl && this.input.touch) { this.touchEl.querySelector('.p-star').classList.toggle('ready', p.stars > 0); this.touchEl.querySelector('.p-item').classList.toggle('ready', !!p.item) }
  }

  toys(dt, m) {
    const ids = new Set(m.items.map((i) => i.id)); for (const [id, c] of this.crates) { if (!ids.has(id)) { c.removeFromParent(); this.crates.delete(id); continue } c.position.y = 0.7 + sin(this.time * 3 + id) * 0.09; c.userData.core.rotation.y += dt * 2.6; c.userData.core.rotation.x += dt * 1.3 }
    while (this.peels.length > m.traps.length) this.peels.shift().removeFromParent()
  }

  /* ---------- practice with Coach Marge ---------- */
  startPractice() {
    const K = this.input.touch ? { m: 'the left stick', d: 'Drive', l: 'Lob', k: 'Kill', v: 'Dive', s: 'Star' } : { m: '[W] [A] [S] [D]', d: '[Click]', l: '[Right click]', k: '[Shift + click]', v: '[Space]', s: '[E]' }
    this.practice = { i: 0, n: 0, steps: [
      { t: 'Run to the ring', s: `The ring on the floor is where to stand. Run into it with ${K.m}. The ball will come to you.`, need: 2, on: (e, d) => e === 'hit' && d.p === this.me },
      { t: 'Hit it back 4 times', s: `A ring closes around the ball. Press ${K.d} as it closes. One bounce is fine, two is not.`, need: 4, on: (e, d) => e === 'hit' && d.p === this.me },
      { t: 'Aim to both sides', s: this.input.touch ? 'Push the stick left or right as you hit to aim. Send one each way.' : 'The target on the front wall follows your mouse. Send one left and one right.', need: 2, on: (e, d) => { if (e !== 'hit' || d.p !== this.me) return false; const x = d.pos.x + d.v.x * this.m.ball.path.front, s = x < -0.6 ? 'l' : x > 0.6 ? 'r' : ''; if (!s || this.practice[s]) return false; return (this.practice[s] = true) } },
      { t: 'Hit a lob', s: `${K.l} sends it high and deep. It buys you time to get back to the middle.`, need: 1, on: (e, d) => e === 'hit' && d.p === this.me && d.type === 'lob' },
      { t: 'Hit a kill shot', s: `${K.k} goes low, so it barely bounces. Great up close, risky from the back.`, need: 1, on: (e, d) => e === 'hit' && d.p === this.me && d.type === 'kill' },
      { t: '2 perfect hits', s: `Press ${K.d} exactly when the ring turns gold. Three perfects earn you a star.`, need: 2, on: (e, d) => e === 'hit' && d.p === this.me && d.q === 1 && !d.star },
      { t: 'Dive', s: `When the ring is red you will not make it on foot. Press ${K.v} to dive.`, need: 1, on: (e, d) => e === 'dive' && d.p.id === this.me },
      { t: 'Star Smash', s: `Have a star on me. Press ${K.s}, then hit the ball. Nobody likes being on the other end.`, need: 1, on: (e, d) => e === 'hit' && d.p === this.me && d.star },
    ] }
    const m = this.m; m.target = 999; this.p.x = -1; this.stage.shot = { kind: 'follow', cut: true }; this.input.enabled = true; this.canvas.classList.toggle('play', !this.input.touch); this.touchEl.hidden = !this.input.touch
    m.server = 1; m.start(); this.showStep()
  }
  showStep() { const q = this.practice, s = q.steps[q.i]; this.hud.list(q.steps.map((x) => x.t), q.i); if (s) this.hud.tip(s.s, COACH.name + ':', 0); if (q.i === 7) { this.p.stars = 1; this.events('star', { p: this.p }) } }
  practiceEvent(e, d) {
    const q = this.practice, s = q.steps[q.i]; if (e === 'point') { for (const p of this.m.players) p.health = 100; this.m.lastWinner = 1 } if (e === 'hit' && d.serve) return; if (!s) return
    if (s.on(e, d) && ++q.n >= s.need) { q.i++; q.n = 0; play.confirm(); if (q.i >= q.steps.length) { this.hud.list(q.steps.map((x) => x.t), 99); this.hud.tip('That is everything I know. Go and knock somebody out.', COACH.name + ':', 5); play.cheer(1.4); this.fx.party(); save.trained = true; store(); this.at(4.5, () => this.onend({ practice: true })) } else this.at(0.7, () => this.showStep()) }
  }
}
