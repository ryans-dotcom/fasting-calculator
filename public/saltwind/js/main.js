// The front door: loads the isles, runs the clock and hands control between the menus and the sky.
import * as THREE from '../vendor/three.module.min.js';
import { World } from './world.js';
import { Input } from './input.js';
import { Player, Shade } from './player.js';
import { Props, Shots } from './props.js';
import { Lesson, LESSON } from './lessons.js';
import { Free } from './free.js';
import { Party, GAMES, VENUES, COLS } from './party.js';
import { Brain, Tour } from './brain.js';
import { Hud, makeChart } from './hud.js';
import { Audio } from './audio.js';
import { Net, now, cleanCode } from './net.js';
import { UI } from './ui.js';
import { load, store, saveGhost, loadGhost } from './save.js';
import { Craft, CRAFT } from './craft.js';
import { RUNWAYS } from './layout.js';
import { clamp, sat } from './math.js';

const V3 = THREE.Vector3, $ = (s) => document.querySelector(s), a = new V3(), b = new V3();
const EMOTES = ['Hello!', 'This way!', 'Lovely flying', 'Help!', 'Ha!', 'Tea?'];

class Game {
  constructor() {
    this.save = load(); this.players = []; this.mode = null; this.state = 'load'; this.time = 0; this.stage = 'title'; this.shades = new Map(); this.audio = new Audio(); this.net = new Net(); this.input = new Input($('#touch')); this.ui = new UI(this); this.photo = null; this.hudOn = true; this.sayT = 0; this.demo = null; this.want = null; this.bestQuality(); this.applySettings();
  }
  bestQuality() { const s = this.save.set; if (s.quality !== 'auto') return (this.qual = s.quality); const small = Math.min(screen.width, screen.height) < 520, mob = matchMedia('(pointer: coarse)').matches; this.qual = small ? 'low' : mob || (navigator.hardwareConcurrency || 4) <= 4 ? 'medium' : 'high'; return this.qual; }
  applySettings() { const s = this.save.set; this.input.invert = s.invert; this.audio.vol.music = s.music; this.audio.vol.sound = s.sound; this.audio.volumes(); this.hudOn = s.hud; }
  keep() { this.saved = store(this.save); }

  async boot() {
    const bar = $('.bar'), fill = $('.bar i'), line = $('.load-say'), say = (k, t) => { fill.style.width = `${Math.round(k * 100)}%`; bar.setAttribute('aria-valuenow', Math.round(k * 100)); line.textContent = t; };
    try { this.world = new World($('#view')); } catch { line.textContent = 'This browser could not start 3D graphics (WebGL 2). Try another browser, or turn on hardware acceleration.'; return; }
    this.resize(true); await this.world.load(say, this.qual); const w = this.world; this.props = new Props(w); this.shots = new Shots(w); w.atmos.onBolt = () => this.audio.cue('thunder'); w.life.onBang = () => this.audio.cue('bang'); w.life.onSplash = () => this.state === 'play' && this.audio.cue('splash'); this.chart = makeChart(w); this.hud = new Hud($('#hud'), this.chart); this.stageCam = new THREE.PerspectiveCamera(46, 1.6, 0.35, 15000); this.resize(true); document.fonts?.load?.('800 20px Figtree').then(() => { if (this.hud) this.hud.faces = {}; }).catch(() => {});
    const first = { craft: 'puddle', pilot: 'juno', paint: 'coral', smoke: 'white' }; this.tour = new Tour(w, new Shade(w, first), [[-1500, 1500, 90], [-700, 1500, 120], [150, 1750, 80], [900, 1850, 60], [1500, 1300, 80], [1150, 500, 130], [300, 260, 160], [-600, 300, 150], [-1400, 700, 110]], 33); this.menu('title'); w.terrain.update([this.stageCam.position], 99);
    say(1, 'Ready'); this.wire(); this.last = performance.now(); this.loop = this.loop.bind(this); requestAnimationFrame(this.loop); setTimeout(() => { $('#load').classList.add('gone'); setTimeout(() => $('#load').remove(), 900); }, 250);
    const code = cleanCode(new URLSearchParams(location.search).get('fly')); if (code) this.ui.show('friends', { code });
  }

  wire() {
    addEventListener('resize', () => this.resize()); const wake = () => this.audio.start(); addEventListener('pointerdown', wake); addEventListener('keydown', wake); document.addEventListener('visibilitychange', () => { if (document.hidden) { if (this.state === 'play' && !this.net.on && !this.party) this.pause(); this.audio.c?.suspend?.(); } else { this.last = performance.now(); this.audio.c?.resume?.(); } });
    const v = $('#view'); let id = null, x = 0, y = 0; v.addEventListener('pointerdown', (e) => { id = e.pointerId; x = e.clientX; y = e.clientY; v.setPointerCapture(id); }); v.addEventListener('pointermove', (e) => { if (e.pointerId !== id) return; const dx = e.clientX - x, dy = e.clientY - y; x = e.clientX; y = e.clientY; if (this.state === 'menu') this.spin = (this.spin || 0) - dx * 0.008; else this.players[this.players.length > 1 && x > innerWidth / 2 ? 1 : 0]?.rig.drag(dx, dy); }); const up = () => (id = null); v.addEventListener('pointerup', up); v.addEventListener('pointercancel', up); v.addEventListener('wheel', (e) => { if (this.photo) { this.photo.dist = clamp(this.photo.dist * Math.exp(e.deltaY * 0.001), 0.35, 4); e.preventDefault(); } }, { passive: false });
    $('#pausebtn').addEventListener('click', () => this.pause()); addEventListener('keydown', (e) => { if (this.state === 'play' && this.net.on && /^Digit[1-6]$/.test(e.code) && !e.target.closest?.('input')) this.emote(+e.code.slice(5) - 1); }); this.input.onDevice = () => this.layout(); this.layout();
    const n = this.net; n.onJoin = (q) => { q.col = COLS[(this.net.peers.size + 1) % COLS.length]; q.shade = new Shade(this.world, q.data.l); q.onMotion = (t, m) => q.shade.push(t, m); this.toast(`${q.name} is here`); }; n.onLeave = (q, quiet) => { q.shade?.dispose(); if (!quiet) this.toast(`${q.name} has gone`); }; n.onChange = () => this.ui.refresh(); n.onLost = (why) => { this.say(why, 6); if (this.party) this.menu('title'); else this.ui.refresh(); };
    n.onEvent = (q, k, d) => { if (k === 'emote') { q.emote = EMOTES[d | 0] || null; q.emoteT = now() + 4; this.audio.cue('emote'); } if (k === 'ball' && Array.isArray(d) && d.length === 6 && d.every((v) => Number.isFinite(v) && Math.abs(v) < 2e4) && this.state === 'play') this.shots.fire('balloon', a.set(d[0], d[1], d[2]), b.set(d[3], d[4], d[5]), q.data.u); };
  }
  resize(force) { const w = innerWidth, h = innerHeight, d = devicePixelRatio || 1; if (!force && w === this.W && h === this.H && d === this.D) return; this.W = w; this.H = h; this.D = d; this.world.gfx.resize(w, h, d, this.players.length || 1); this.hud?.resize(w, h, d); }
  layout() { const t = this.input.device === 'touch', fly = this.state === 'play'; $('#touch').hidden = !(t && fly && !this.demo); $('#pausebtn').hidden = !(fly && t); if (this.players[0]) { const k = this.players[0].look.craft, K = CRAFT[k].keys, L = { puddle: ['Power', 'Slow', 'Splash'], bellows: ['Bar', 'Brake', 'Drop'], kettle: ['Steam', 'Hover', 'Hose'], damsel: ['Up', 'Down', 'Dart'], gadabout: ['Tuck', 'Brake', 'Open'], marrow: ['Burn', 'Vent', 'Drop'] }[k] || K; const cam = this.mode?.hud(this.players[0]).camera; $('[data-hold="power"] span').textContent = L[0]; $('[data-hold="ease"] span').textContent = L[1]; $('[data-hold="act"] span').textContent = cam ? 'Snap' : L[2]; $('.pads').classList.toggle('plane', k === 'puddle'); } }

  // --- words on the screen ---
  say(t, secs = 4) { const e = $('#say'); if (this.state !== 'play' && this.state !== 'menu') return; e.textContent = ''; const n = document.createElement('b'); n.textContent = 'Hob: '; e.append(n, t); e.classList.add('on'); this.sayT = secs; }
  toast(t) { if (t) this.toastTo(this.players[0], t); }
  toastTo(P, t, n = '') { if (!P) return; P.toast = t; P.toastN = n; P.toastT = 1.6; }
  card(s, t, body) { const c = document.createElement('div'); c.className = 'card'; const A = document.createElement('small'); A.textContent = s; c.append(A); if (t) { const h = document.createElement('h4'); h.textContent = t; c.append(h); } const p = document.createElement('p'); p.textContent = body; c.append(p); $('#cards').append(c); while ($('#cards').children.length > 3) $('#cards').firstChild.remove(); setTimeout(() => { c.classList.add('out'); setTimeout(() => c.remove(), 450); }, 6500); }
  cue(k, n) { this.audio.cue(k, n); }
  shutter() { this.cue('shutter'); const f = $('#flash'); f.classList.remove('on'); void f.offsetWidth; f.classList.add('on'); }

  // --- starting and stopping ---
  clearMode() { this.mode?.dispose(); this.mode = null; this.party = null; this.demo = null; this.photo = null; this.ghost?.dispose(); this.ghost = null; this.players.forEach((p) => p.dispose()); this.players = []; this.input.split = false; this.world.showAir = false; this.fade = 0; }
  pilots(looks) { this.players = looks.map((l, i) => new Player(this, i, l)); this.input.split = looks.length > 1; this.resize(true); this.net.me.n = this.save.look.name || this.players[0].name; this.net.me.l = { craft: looks[0].craft, pilot: looks[0].pilot, paint: looks[0].paint, smoke: looks[0].smoke }; }
  begin() { this.state = 'play'; this.input.flush(); this.ui.show(null); this.stageCraft(null); this.tour.shade.hide(); this.layout(); this.sayT = 0; $('#say').classList.remove('on'); document.activeElement?.blur?.(); const w = this.world; w.terrain.update(this.players.map((p) => p.flight.pos), 60); this.audio.forCraft(this.players[0].look.craft, w.atmos.isNight || w.atmos.hour > 19.5 || w.atmos.hour < 5); }
  lesson(id, demo = false) { const d = LESSON[id]; this.again = () => this.lesson(id, demo); this.clearMode(); this.pilots([{ ...this.save.look, craft: d.craft }]); this.mode = new Lesson(this, d, { demo }); if (demo) this.demo = new Brain(this.world); const g = !demo && loadGhost(id); if (g) { this.ghost = new Shade(this.world, { ...this.save.look, craft: d.craft }, true); this.ghostLog = g; this.ghostI = 0; } this.begin(); this.say(demo ? 'Watch the hands, not the face.' : d.brief, 7); if (d.craft === 'bellows') this.world.showAir = true; }
  free(o = {}) { this.again = () => this.mode.place?.(this.players[0], this.mode.start); this.clearMode(); this.lastFree = o; const L = [this.save.look]; if (o.split) L.push(this.save.look2); this.pilots(L); this.mode = new Free(this, o); this.world.showAir = L.some((l) => l.craft === 'bellows'); this.begin(); this.resize(true); }
  /** Start a party game here, and for everyone in the room. */
  startParty({ k, v, c, bots = 0, split = false }) { const s = { id: Math.floor(Date.now() / 100) % 1e9, k, v, c, at: now() + (this.net.on ? 7 : 4.5) }; if (this.net.on) { this.net.me.g = { ...s, by: '' }; this.net.flush(); } this.runParty(s, bots, split); }
  runParty(spec, bots, split) { this.seenParty = spec.id; this.again = () => this.startParty({ ...spec, bots, split }); this.clearMode(); const L = [{ ...this.save.look, craft: spec.c }]; if (split) L.push({ ...this.save.look2, craft: spec.c }); this.pilots(L); this.party = this.mode = new Party(this, spec, bots); this.begin(); this.resize(true); this.say(this.mode.G.blurb, 5); }
  menu(stage = 'title', screen = stage) { this.clearMode(); this.state = 'menu'; this.stage = stage; $('#say').classList.remove('on'); this.resize(true); this.net.me.s = null; this.layout(); const at = this.world.atmos; at.veer = 0.0011; at.windDir = 2.2; if (stage === 'title') { at.setWeather('fair', true); at.hour = 16.9; this.stageCraft(null); } this.audio.tune('tea'); this.ui.show(screen); }
  pause() { if (this.state !== 'play') return; this.state = 'pause'; this.ui.show('pause'); this.layout(); this.cue('back'); this.audio.duck = 0.45; this.audio.volumes(); }
  resume() { this.photo = null; for (const p of this.players) p.rig.cam.clearViewOffset(); this.state = 'play'; this.input.flush(); this.ui.show(null); this.layout(); this.audio.duck = 1; this.audio.volumes(); }
  finished(m) {
    const r = m.over; if (m.kind === 'lesson') { if (m.demo) { this.say('And that is all there is to it.', 4); setTimeout(() => { if (this.mode === m) this.ui.show('lessons', { id: m.def.id }), (this.state = 'menu'), this.menuFromFlight(m.def); }, 3200); return; } const S = this.save, id = m.def.id, old = S.best[id]; r.old = old?.score ?? null; r.record = !old || r.score > old.score; if (r.record) { S.best[id] = { score: r.score, time: Math.round(r.time * 10) / 10 }; if (r.score >= 70) saveGhost(id, r.log); } this.keep(); /* some games sites keep a leaderboard, and offer this to report to it */ try { window.postHighScore?.(this.total()); } catch { /* their loss */ } }
    else if (r.won) { this.save.wins[m.spec.k] = (this.save.wins[m.spec.k] || 0) + 1; this.keep(); }
    this.cue(m.kind === 'party' ? (r.won ? 'fanfare' : 'big') : 'ready'); setTimeout(() => { if (this.mode !== m) return; this.state = 'result'; $('#say').classList.remove('on'); this.layout(); this.ui.show('result', { m }); if (m.kind === 'lesson') { setTimeout(() => this.cue('stamp'), 620); if (r.score >= 85) setTimeout(() => this.cue('fanfare'), 1000); } }, m.kind === 'party' ? 1200 : 2100);
  }
  menuFromFlight(d) { this.menu('title', null); this.ui.show('lessons', { id: d.id }); }
  restart() { if (!this.again) return; this.audio.duck = 1; this.audio.volumes(); if (this.mode?.kind === 'free') { this.resume(); this.mode.place(this.players[0], this.mode.start, 0); if (this.players[1]) this.mode.place(this.players[1], this.mode.start, 1); } else this.again(); }
  emote(i) { this.net.event('emote', i); this.toast(EMOTES[i]); this.cue('emote'); }

  // --- craft on show in the hangar ---
  stageCraft(look) { const k = look && JSON.stringify([look.craft, look.pilot, look.paint]); if (k === this.stageKey) return; this.stageKey = k; this.shown?.dispose(); this.shown = null; if (!look) return; const r = RUNWAYS[0], u = -60, q = -62, x = r.x + Math.sin(r.rot) * u + Math.cos(r.rot) * q, z = r.z - Math.cos(r.rot) * u + Math.sin(r.rot) * q; const c = (this.shown = new Craft(this.world.scene, look.craft, { pilot: look.pilot, paint: look.paint })); const y = this.world.terrain.at(x, z); c.root.position.set(x, y + c.stand + 0.05, z); c.base = [x, y, z]; if (this.stage !== 'hangar') { this.stage = 'hangar'; this.world.atmos.hour = 9.4; this.world.atmos.setWeather('clear', true); } }
  /** Water from the Kettle's hose. */
  hose(P, dt, ahead) { const f = P.flight; if (f.water <= 0 || f.crashed) return; P.hoseT = (P.hoseT || 0) + dt; while (P.hoseT > 0.045) { P.hoseT -= 0.045; f.water = Math.max(0, f.water - 0.08); b.set((Math.random() - 0.5) * 0.12, ahead ? 0.06 : -1, ahead ? -1 : -0.32).applyQuaternion(f.q).multiplyScalar(ahead ? 24 : 17).add(f.vel); a.set(0, ahead ? 0.2 : -0.6, -0.7).applyQuaternion(f.q).add(f.pos); this.shots.fire('water', a, b); this.world.fx.emit({ x: a.x, y: a.y, z: a.z, vx: b.x, vy: b.y, vz: b.z, size: 0.16, grow: 0.8, life: ahead ? 0.8 : 1.5, alpha: 0.75, color: 0xd6f0fa, g: 9.8, sprite: 1 }); if (Math.random() < 0.5) this.cue('hiss'); } }
  /** What the action button does when the lesson has no use for it. */
  action(P) { const f = P.flight; if (f.crashed || f.ground) return; if (f.kind === 'puddle') { b.set(0, -3, 0).add(f.vel); a.copy(f.pos).y -= 2.2; this.shots.fire('balloon', a, b, P.name); this.cue('drop'); if (this.net.on) this.net.event('ball', [a.x, a.y, a.z, b.x, b.y, b.z].map((q) => Math.round(q * 10) / 10)); } else if (f.kind === 'bellows' || f.kind === 'marrow') { a.copy(f.pos).y -= 1.4; this.shots.fire('parcel', a, f.vel, P.name); this.cue('drop'); } }

  /** Every lesson's best marks, added up. */
  total() { return Object.values(this.save.best).reduce((a, b) => a + (b?.score || 0), 0); }
  friends() { const out = []; for (const q of this.net.peers.values()) if (q.live) out.push({ p: q.shade.pos, name: q.name, col: q.col, emote: q.emoteT > now() ? q.emote : null }); return out; }

  /** One slice of flying. Used by the frame loop and by the tests. */
  fly(dt) {
    const inp = this.input, M = this.mode, P = this.players; const idle = M.kind !== 'free' && !M.live && !M.over; for (let i = 0; i < P.length; i++) {
      const p = P[i]; let s = inp.state[i]; if (this.demo) { s = this.demo.fly(p.flight, M.aim(), dt); this.demoTricks(s, p); if (M.goal?.auto) { M.goal.auto = false; if (M.goal.g.t === 'douse') s.act = true; else if (this.t0 !== Math.floor(this.time * 0.7)) { this.t0 = Math.floor(this.time * 0.7); M.act(true); } } }
      else { if (inp.tapped(i, 'smoke')) { p.smoke = !p.smoke; this.cue('ui'); } if (inp.tapped(i, 'cam')) this.toastTo(p, p.rig.next()); if (inp.tapped(i, 'act') && !idle && !M.over) { if (!M.act(true, p)) this.action(p); } if (inp.tapped(i, 'emote') && this.net.on) this.emote(Math.floor(Math.random() * 3)); if (inp.tapped(i, 'again')) { if (M.kind === 'lesson') { this.restart(); return; } if (M.kind === 'free') M.place(p, M.start, i); } }
      if (M.kind === 'lesson' && M.goal?.camera) s = { ...s, act: false }; if (M.over || this.pausedOnline) s = { pitch: 0, roll: 0, yaw: 0, power: M.over && p.flight.kind !== 'puddle' ? 0 : 0.0, ease: 0 }; if (idle) { p.inp = s; continue; }
      if (p.flight.kind === 'kettle' && s.act) this.hose(p, dt, M.goal?.g?.soot); const ev = p.step(dt, s); p.density = p.density || 0; if (this.n % 6 === i) p.density = this.world.clouds.density(p.pos); p.rough = p.flight.ground ? 0 : this.world.rough(p.flight.pos, p.density);
      for (const e of ev) { if (e.type === 'crash') { const water = e.why === 'splash'; this.cue(water ? 'splash' : 'crash'); p.rig.shake = 1.4; const q = p.flight.pos; if (water || p.flight.surf.kind === 'water') this.world.fx.splash(q.x, q.z, 2.2); else this.world.fx.burst(30, () => ({ x: q.x, y: q.y, z: q.z, vx: (Math.random() - 0.5) * 15, vz: (Math.random() - 0.5) * 15, vy: Math.random() * 9, size: 0.7, grow: 2.2, life: 1.4, alpha: 0.5, color: 0xd9ccb4, drag: 1 })); for (let k = 0; k < 14; k++) this.world.fx.emit({ x: q.x, y: q.y + 1, z: q.z, vx: (Math.random() - 0.5) * 16, vy: 5 + Math.random() * 9, vz: (Math.random() - 0.5) * 16, size: 0.3, sprite: 3, life: 2.4, g: 9, spin: 8, color: [0xff5a3c, 0xfffdf4, 0x9a6a3c][k % 3], glow: 0.3 }); } else if (e.type === 'chute') this.cue('chute'); else if (e.type === 'dart') this.cue('dart'); else if (e.type === 'refill') this.cue('refill'); else if (e.type === 'touch' && e.surface === 'water') this.world.fx.splash(p.flight.pos.x, p.flight.pos.z, 1.3); if (M.kind === 'free') M.event(e, p); else M.event(e); }
    }
    M.step(dt); this.shots.update(dt); this.props.update(dt); this.n = (this.n || 0) + 1;
  }
  demoTricks(s, p) { const t = this.mode.aim?.()?.tricks; if (!t) return; const f = p.flight; this.trick = this.trick || 0; if (f.pos.y < 260 && !this.tricking) { return; } this.tricking = true; if (t.includes('loop')) { s.power = 1; s.ease = 0; if (f.airspeed > 48 || this.looping) { this.looping = true; s.pitch = 1; s.roll = 0; } else s.pitch = -0.15; } else { this.looping = false; if (t.includes('roll')) { s.yaw = 1; s.pitch = 0.1; s.power = 1; } else if (t.includes('invert')) { s.power = 1; f.axes(); s.yaw = Math.cos(f.bank) > -0.9 ? 1 : 0; s.roll = 0; s.pitch = Math.cos(f.bank) < -0.6 ? -0.35 : 0; } } }

  loop(t) {
    requestAnimationFrame(this.loop); const raw = (t - this.last) / 1000; this.last = t; const dt = clamp(raw, 0, 0.05); if (raw > 0 && raw < 0.5) this.world.gfx.adapt(raw * 1000); this.frame(dt);
  }
  frame(dt) {
    this.time += dt; const inp = this.input, w = this.world; inp.poll(dt); this.keys(); const live = this.state === 'play' || this.state === 'result', online = this.net.on && !!this.mode && this.state === 'pause'; this.pausedOnline = online; const run = (live || online || (this.party && this.state === 'pause' && this.net.on)) && !this.photo; if (run && this.mode) this.fly(dt); if (!this.mode && this.state !== 'menu') return;
    this.peersIn(dt); const wdt = run || this.state === 'menu' ? dt : 0; const cams = []; let focus, vel;
    if (this.state === 'menu') { this.stageView(dt); cams.push(this.stageCam); focus = this.stageAt; } else { for (const p of this.players) { p.show(run ? dt : 0); if (this.photo) this.photoCam(p); else p.camera(dt, inp.state[p.slot].look && !this.demo); cams.push(p.rig.cam); } const p = this.players[0]; focus = this.players.length > 1 ? a.lerpVectors(p.pos, this.players[1].pos, 0.5).clone() : p.pos; vel = p.flight.vel; if (this.ghost) this.ghostShow(dt); if (this.players.length > 1 && this.players[0].pos.distanceTo(this.players[1].pos) > 300) focus = this.players[Math.floor(this.time * 30) % 2].pos; }
    if (focus) { const cp = cams[0].position; b.subVectors(focus, cp); const l = b.length(); a.copy(focus); if (l > 1) a.addScaledVector(b, Math.min(1, (this.world.atmos.extent * 0.45) / l)); w.update(wdt, cams, a.clone(), vel); } else w.update(wdt, cams, cams[0].position, vel);
    this.draw(cams); this.net.update(dt, this.mode && this.players[0] ? this.players[0].pack() : null); this.audio.frame(this.players, w, !(this.state === 'play') || !!this.photo); if (this.sayT > 0 && (this.sayT -= dt) <= 0) $('#say').classList.remove('on'); if (this.n && this.time - (this.layT || 0) > 1) { this.layT = this.time; if (this.state === 'play' && inp.device === 'touch') this.layout(); }
  }
  keys() {
    const m = this.input.menu; if (this.state === 'play') { if (m.has('pause')) return this.pause(); if (m.has('map')) { this.state = 'pause'; this.ui.show('map'); this.layout(); return; } if (m.has('photo') && this.mode.kind !== 'party' && !this.net.on) return this.openPhoto(); if (m.has('hud')) this.hudOn = !this.hudOn; } else { this.input.taps.forEach((t) => t.clear()); this.ui.nav(m); }
  }
  openPhoto() { this.state = 'pause'; this.photo = { dist: 1, fov: 46, roll: 0, look: 'natural' }; const r = this.players[0].rig; r.orbitX = r.orbitY = 0; this.ui.show('photo'); this.layout(); }
  photoCam(p) { const q = this.photo, r = p.rig; r.hold = 5; const v = r.view; if (v === 2 || v === 3) r.view = 0; const D = p.craft.camera; p.craft.camera = [D[0] * q.dist, D[1] * Math.min(1, q.dist)]; r.snap = true; r.update(0, p.craft, p.pos, p.quat, p.flight, false, 0); p.craft.camera = D; r.view = v; const c = r.cam; c.fov = q.fov; c.rotateZ(q.roll); if (this.grab) c.clearViewOffset(); else c.setViewOffset(this.W, this.H, 0, this.H * 0.15, this.W, this.H); c.updateProjectionMatrix(); c.updateMatrixWorld(); }
  ghostShow(dt) { const L = this.ghostLog, t = this.mode.t || 0; while (this.ghostI < L.length && L[this.ghostI][0] < t + 1) { const [T, s, c] = L[this.ghostI++]; if (Array.isArray(s) && s.length === 10) this.ghost.push(T, { s, c, g: 0 }); } if (t < 0.05) { this.ghostI = 0; this.ghost.buf.length = 0; } this.ghost.at(t, dt); }
  peersIn(dt) {
    let newest = null; for (const q of this.net.peers.values()) { q.live = false; if (!q.shade) continue; q.shade.dress(q.data.l); if (q.data.m && this.mode) q.live = q.shade.at(this.net.time(q), dt); else q.shade.hide(); if (q.live) q.shade.craft.setVisible(!q.shade.crashed || Math.sin(this.time * 20) > 0); const g = q.data.g; if (g && GAMES[g.k] && CRAFT[g.c] && (!newest || g.id > newest.g.id)) newest = { g, q }; }
    if (newest && newest.g.id > (this.seenParty || 0)) { const at = newest.g.at + newest.q.off, late = now() - at; this.seenParty = newest.g.id; if (late < 25 && !this.photo) { this.net.me.g = null; this.runParty({ ...newest.g, v: clamp(newest.g.v, 0, VENUES.length - 1), at }, 0, false); this.toast(`${newest.q.name} has started ${GAMES[newest.g.k].name}`); } }
  }
  stageView(dt) {
    const c = this.stageCam, wide = this.W > 860 || this.W > this.H * 1.4; c.aspect = this.W / this.H; if (this.stage === 'hangar' && this.shown) {
      const s = this.shown, [x, y, z] = s.base, H = s.head || 1.6, D = 5.6 + H * 1.35 + (s.kind === 'puddle' ? 4.5 : s.kind === 'damsel' ? 2.5 : 0); this.spin = (this.spin ?? 0.5) + dt * 0.12; const A = this.spin + 2.4; s.root.rotation.y = 0.4; s.root.updateMatrixWorld(true); s.animate(dt, { vel: a.set(-4, 0, 3), power: 0.08, ground: true, brake: 0, chute: 0, pitchIn: 0, rollIn: Math.sin(this.time * 0.5) * 0.3 }); const mid = y + s.stand + H * 0.42; c.position.set(x + Math.sin(A) * D * (wide ? 1 : 1.25), mid + D * 0.16, z + Math.cos(A) * D * (wide ? 1 : 1.25)); c.position.y = Math.max(c.position.y, this.world.terrain.at(c.position.x, c.position.z) + 0.9); c.lookAt(x, mid, z); c.fov = 40; if (wide) c.setViewOffset(this.W, this.H, -this.W * 0.2, 0, this.W, this.H); else c.setViewOffset(this.W, this.H, 0, this.H * 0.25, this.W, this.H); this.stageAt = a.set(x, y, z).clone();
    } else { this.stage = 'title'; const T = this.tour, s = T.shade; T.update(dt, this.time); const A = this.time * 0.07 + (this.spin || 0) + 0.8, D = 15; c.position.set(s.pos.x + Math.sin(A) * D, s.pos.y + 3 + Math.sin(this.time * 0.13) * 2.5, s.pos.z + Math.cos(A) * D); c.position.y = Math.max(c.position.y, Math.max(0, this.world.terrain.at(c.position.x, c.position.z)) + 2); c.lookAt(s.pos.x, s.pos.y + 0.6, s.pos.z); c.fov = 44; if (wide) c.setViewOffset(this.W, this.H, -this.W * 0.16, 0, this.W, this.H); else c.setViewOffset(this.W, this.H, 0, this.H * 0.18, this.W, this.H); this.stageAt = s.pos; }
    c.updateProjectionMatrix(); c.updateMatrixWorld();
  }
  draw(cams) {
    const w = this.world, two = cams.length > 1, side = this.W >= this.H; cams.forEach((c, i) => {
      const rect = !two ? [0, 0, 1, 1] : side ? [i * 0.5, 0, 0.5, 1] : [0, i ? 0 : 0.5, 1, 0.5]; const p = this.players[i], f = p?.flight; if (this.state !== 'menu') { c.aspect = (this.W * rect[2]) / (this.H * rect[3]); c.updateProjectionMatrix(); } const fx = { speed: 0, white: 0, fade: 1 }; if (p) { fx.speed = p.rig.reduced ? 0 : sat((f.airspeed - 42) / 45) * 0.8; p.white += ((p.density || 0) * 0.85 - p.white) * 0.08; fx.white = p.white; const t = f.crashed ? f.crashT : 0; fx.fade = t > 1.7 ? sat((2.5 - t) / 0.7) : sat((this.time - (p.bornT ||= this.time)) * 2.5); if (f.crashed) p.bornT = 0; fx.lens = w.atmos.weather.rain * (p.rig.view === 2 ? 1 : 0.5); } if (this.photo) { Object.assign(fx, { natural: {}, postcard: { sat: 1.5, vig: 0.25 }, faded: { sat: 0.62, vig: 0.7 }, ink: { sat: 0, vig: 0.6 } }[this.photo.look]); fx.speed = 0; }
      // Rebuild the ground shadow box around each half of a split screen so both pilots keep their shadow.
      w.draw(c, rect, fx);
    });
    if (this.want) { const cb = this.want; this.want = null; try { const s = $('#view'), q = document.createElement('canvas'); q.width = 480; q.height = 320; const W = s.width, H = s.height, h = Math.min(H * 0.72, W * 0.48), wd = h * 1.5; q.getContext('2d').drawImage(s, (W - wd) / 2, (H - h) / 2, wd, h, 0, 0, 480, 320); cb(q.toDataURL('image/jpeg', 0.8)); } catch { /* no picture, still marked */ } } if (this.grab) { const g = this.grab; this.grab = null; $('#view').toBlob((blob) => g(blob), 'image/png'); }
    const h = this.hud; h.clear(); if (!['play', 'result'].includes(this.state) || !this.hudOn && this.mode?.kind === 'free') return; this.players.forEach((p, i) => { if (this.state === 'result') return; const box = !two ? [0, 0, this.W, this.H] : side ? [(i * this.W) / 2, 0, this.W / 2, this.H] : [0, i * this.H / 2, this.W, this.H / 2]; const tags = [...(this.mode.tags?.() || []), ...(this.party ? [] : this.friends()), ...(two ? [{ p: this.players[1 - i].pos, name: `Player ${2 - i}`, col: COLS[1 - i] }] : [])]; h.draw(i, box, p, this.mode.hud(p), { dt: 1 / 60, touch: this.input.device === 'touch' && !two, tags, sights: this.mode.kind === 'free' ? new Set(this.save.sights) : null, name: two ? `Player ${i + 1}` : this.demo ? 'Demonstration' : '' }); });
    if (two) { const x = h.x; x.setTransform(h.dpr, 0, 0, h.dpr, 0, 0); x.fillStyle = '#12343b'; if (side) x.fillRect(this.W / 2 - 2, 0, 4, this.H); else x.fillRect(0, this.H / 2 - 2, this.W, 4); }
  }
}
const game = new Game(); window.saltwind = game; game.boot().catch((e) => { console.error(e); const l = $('.load-say'); if (l) l.textContent = 'Something went wrong while loading. Reload the page to try again.'; });
