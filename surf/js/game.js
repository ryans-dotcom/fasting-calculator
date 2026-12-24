// The game around the water: menus, heats, cameras, replays, sound cues and frame pacing.
import { World } from './world.js';
import { LEVELS, levelById } from './levels.js';
import { pace } from './physics.js';
import { Rig, CAMERAS, CAMERA_NAMES } from './cameras.js';
import { Heat, WaveScore, Save } from './rules.js';
import { Replay } from './replay.js';
import { Autopilot } from './autopilot.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
import { UI } from './ui.js';
import { TIERS } from './gfx.js';
import { clamp, damp, lerp, smooth } from './util.js';

const STEP = 1 / 120, INTRO = 7.2, SETS = { quality: 'auto', camera: 'chase', master: .9, sfx: 1, music: .55, auto: true, shake: true, all: false };
const ATTRACT = [['side', 6], ['boat', 6], ['water', 5], ['drone', 6], ['chase', 6], ['orbit', 7]];
const REEL = [['boat', 2.6], ['water', 2.4], ['side', 2.6], ['drone', 2.6]];

export class Game {
  constructor(tier) {
    this.save = new Save(); this.set = { ...SETS, ...this.save.d.set }; this.save.d.all = this.set.all; this.autoTier = tier; this.tier = this.set.quality === 'auto' ? tier : this.set.quality;
    this.ui = new UI((a, x) => this.act(a, x), this.save); this.audio = new Audio(); for (const k of ['master', 'sfx', 'music']) this.audio.vol[k] = this.set[k];
    this.input = new Input(document.getElementById('touch')); this.input.bindDrag(document.getElementById('stage')); this.ui.dev = this.input.device;
    this.input.onDevice = (d) => { this.ui.dev = d; this.ui.cache.ringon = this.ui.cache.hint = undefined; this.ui.touch(d === 'touch' && this.playing); };
    this.state = 'boot'; this.screen = null; this.acc = 0; this.ts = 1; this.flow = 0; this.dyn = 1; this.stillness = matchMedia('(prefers-reduced-motion:reduce)').matches;
    this.replay = new Replay(); this.pick = Math.max(0, LEVELS.findIndex((l) => l.id === this.save.d.last)); this.nogl = false;
    const wake = () => this.audio.start(); addEventListener('pointerdown', wake); addEventListener('keydown', wake);
    addEventListener('resize', () => this.resize()); document.addEventListener('visibilitychange', () => { this.audio.suspend(document.hidden); if (document.hidden) { this.input.release(); if (this.state === 'wave' || this.state === 'intro') this.pause(); } });
  }

  // ------------------------------------------------------------ set-up
  makeWorld() {
    if (this.world) { const r = this.world.gfx.renderer, old = document.getElementById('view'), c = old.cloneNode(); old.replaceWith(c); r.dispose(); r.forceContextLoss(); this.world = null; }
    const canvas = document.getElementById('view'); this.world = new World(canvas, this.tier); this.rig = new Rig(this.world.cam); this.dyn = this.tier === 'low' && this.soft ? .5 : 1; this.resize();
    canvas.addEventListener('webglcontextlost', (e) => { if (this.world?.gfx.renderer.domElement !== canvas) return; e.preventDefault(); this.nogl = true; this.ui.toast('The graphics driver stopped. Reload the page to go on.'); });
  }
  resize() { if (!this.world) return; const w = innerWidth, h = innerHeight; this.world.resize(w, h, this.dyn); this.portrait = w < h ? lerp(1, 1.42, clamp((h / w - 1) / 1.1)) : 1; this.rig?.snap(); }
  sel() { const d = this.save.d; return { rider: d.rider, board: d.board, paint: d.paint }; }

  async start() {
    const def = LEVELS[this.pick]; this.makeWorld(); await this.world.load(def, this.sel(), (p, t) => this.ui.progress(p, t)); this.audio.setLevel(def.music);
    this.attract(); this.show('title', { def }); this.ui.bootDone(); this.last = performance.now(); this.loop = this.loop.bind(this); requestAnimationFrame(this.loop);
  }

  /** Bring a break into memory, rebuilding the renderer when the graphics level changed. */
  async loadLevel(def) {
    this.state = 'loading'; this.show('load', { def }); this.ui.hud(false); this.ui.touch(false); await new Promise((r) => setTimeout(r, 60));
    const want = this.set.quality === 'auto' ? this.autoTier : this.set.quality; if (want !== this.tier) { this.tier = want; this.makeWorld(); }
    await this.world.load(def, this.sel(), (p, t) => this.ui.progress(p, t)); this.audio.setLevel(def.music); this.save.d.last = def.id; this.save.write(); this.rig.snap(); this.settle = 1.5;
  }

  show(name, d) { this.screen = name; this.ui.show(name, d); this.input.enabled = !name || name === 'name' || name === 'replay' || name === 'photo'; }
  get playing() { return this.state === 'wave' || this.state === 'intro'; }
  get def() { return this.world.def; }

  attract(calm = false) { this.state = 'attract'; this.pilot = new Autopilot(calm); this.world.newWave(1 + (Math.random() * 900 | 0), this.sel()); this.quick(); this.shots = ATTRACT; this.shot = Math.random() * ATTRACT.length | 0; this.shotT = 0; this.rig.snap(); this.flow = 0; this.ts = 1; this.rig.shake = 0; }
  /** skip the paddling so a menu never opens on flat water */
  quick() { const w = this.world, s = w.s, f = w.field; for (let i = 0; i < 1300 && !(s.mode === 'ride' && s.popT > 1.4); i++) { const p = this.pilot.read(s); f.step(STEP, pace(s, .3)); s.inputTrick = p.trick; s.step(STEP, p); s.events.length = 0; } }

  // ------------------------------------------------------------ actions from the interface
  async act(a, x) {
    if (a === 'hover') return this.audio.play('hover'); if (a !== 'set') this.audio.play(a === 'back' || a === 'title' ? 'back' : 'click');
    const S = this.save, d = S.d;
    switch (a) {
      case 'title': if (this.state !== 'attract') this.attract(); else if (this.pilot.calm) this.attract(); return this.show('title', { def: this.def });
      case 'breaks': if (this.state !== 'attract') this.attract(); this.pick = Math.max(0, LEVELS.indexOf(this.heat?.def ?? LEVELS[this.pick])); this.heat = null; return this.show('breaks', { sel: this.pick });
      case 'pick': this.pick = +x; this.show('breaks', { sel: this.pick }); return this.ui.refocus(`[data-act=pick][data-arg="${x}"]`);
      case 'openall': this.change('all', true); return this.show('breaks', { sel: this.pick });
      case 'surf': return this.startHeat(LEVELS[this.pick]);
      case 'go': this.pick = +x; return this.startHeat(LEVELS[this.pick]);
      case 'again': return this.startHeat(this.def);
      case 'gear': this.gearBack = x; this.attract(true); return this.show('gear', { back: x });
      case 'rider': case 'board': case 'paint': {
        d[a] = a === 'paint' ? +x : x; S.write(); this.show('gear', { back: this.gearBack }); this.ui.refocus(`[data-act=${a}][data-arg="${x}"]`); const w = this.world, n = this.gearN = (this.gearN || 0) + 1;
        await w.loadRider(d.rider, d.board, d.paint, w.def.flip); if (n === this.gearN && this.state === 'attract') { w.sel = this.sel(); w.rider.first = true; if (a === 'board') this.attract(true); } return;
      }
      case 'settings': case 'how': case 'credits': this.from = this.screen; return this.show(a, a === 'settings' ? { s: this.set, tier: TIERS[this.autoTier].name, fs: document.fullscreenEnabled } : { flip: this.playing || this.state === 'paused' ? this.def.flip : 0 });
      case 'back': return this.from === 'pause' && this.state === 'paused' ? this.show('pause') : this.show('title', { def: this.def });
      case 'set': return this.change(x.key, x.value);
      case 'full': try { await (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()); } catch { this.ui.toast('Full screen is not available here.'); } return;
      case 'skip': return this.skipIntro();
      case 'next': return this.state !== 'card' ? undefined : this.heat.over ? this.endHeat() : this.startWave();
      case 'replay': return this.state === 'card' ? this.startReplay() : undefined;
      case 'replayend': return this.waveCard();
      case 'resume': return this.resume();
      case 'photo': return this.startPhoto();
      case 'photoend': return this.endPhoto();
      case 'restart': return this.startHeat(this.def);
      case 'leave': this.audio.suspend(false); this.attract(); this.heat = null; this.ui.hud(false); this.ui.touch(false); return this.show('breaks', { sel: this.pick });
    }
  }
  change(k, v) { this.set[k] = v; const s = {}; for (const q in SETS) s[q] = this.set[q]; this.save.d.set = s; if (k === 'all') this.save.d.all = v; this.save.write(); if (k === 'master' || k === 'sfx' || k === 'music') this.audio.setVol(k, v); if (k === 'camera') this.rig?.snap(); }

  // ------------------------------------------------------------ heats and waves
  async startHeat(def) {
    this.audio.suspend(false); if (this.world.def !== def || (this.set.quality === 'auto' ? this.autoTier : this.set.quality) !== this.tier || this.world.boardId !== this.save.d.board) await this.loadLevel(def);
    this.heat = new Heat(def); this.had = [...(this.save.d.stars[def.id] || [0, 0, 0])]; this.seed = 1 + (Math.random() * 9000 | 0); this.flow = .25; this.startWave(true);
  }

  startWave(first) {
    const i = this.heat.waves.length, w = this.world, size = [1, 1.05, 1.13][i] || 1; this.score = new WaveScore(); this.done = new Set(this.heat.goals().map((g, k) => (g.done ? k : -1))); w.newWave(this.seed + i, this.sel(), size); this.replay.clear(); this.acc = 0; this.ts = 1; this.slowT = 0; this.endT = 0; this.waveT = 0; this.hintT = 0; this.hinted = null; this.rig.snap(); this.rig.shake = 0;
    this.ui.hud(true); this.ui.sheet(this.heat, i); this.ui.goals(this.heat.goals()); this.ui.blink(); this.input.release(); this.pops = 0;
    if (first) { this.state = 'intro'; this.introT = 0; w.field.xc -= w.field.V0 * (INTRO - 1.1); document.getElementById('hud').hidden = true; this.show('name', { def: this.def }); this.audio.play('whale', this.def.wave.height > 3 ? .5 : 0); } else { this.state = 'wave'; this.show(null); if (i === 2) this.ui.toast('Last wave, and the biggest of the set.'); }
    this.ui.touch(this.input.device === 'touch'); if (this.state === 'intro') document.getElementById('touch').hidden = true;
  }
  skipIntro() { if (this.state !== 'intro') return; const w = this.world, left = Math.max(0, INTRO - 1.1 - this.introT); w.field.xc += w.field.V0 * left; this.beginRide(); }
  beginRide() { this.state = 'wave'; this.show(null); document.getElementById('hud').hidden = false; this.ui.touch(this.input.device === 'touch'); this.rig.snap(); this.ui.blink(180); }

  endWave() {
    const s = this.world.s, w = this.score; w.close(s.mode === 'wipe' ? s.wipeReason : null); this.heat.push(w); this.state = 'card'; this.ui.hud(false); this.ui.touch(false); this.waveCard(); this.audio.play(w.score >= 6 ? 'score' : w.wiped ? 'fail' : 'score', .8); if (w.score >= 7) this.audio.play('crowd');
  }
  /** the card sits over a slow replay of the best moment */
  waveCard() { const w = this.score; this.state = 'card'; const best = w.top?.at ?? Math.max(0, this.replay.seconds - 5), len = w.top?.barrel ? Math.min(4, w.top.barrel + 1) : 2.4; this.from0 = Math.max(0, Math.min(best - len, this.replay.seconds - 3)); this.to0 = Math.min(this.replay.seconds - .05, best + 1.7); this.rate = .6; this.beginPlay(REEL); this.show('wave', { heat: this.heat, w, had: this.had }); }
  beginPlay(reel) { const w = this.world; w.boardFree = null; w.wake.clear(); this.shots = reel; this.shot = 0; this.shotT = 0; this.playT = this.from0; this.replay.apply(this.playT, w.field); this.replay.ghost.stiff = this.def.difficulty; this.replay.ghost.fr = w.s.fr; w.s = this.replay.ghost; w.rider.first = true; this.rig.snap(); this.ts = 1; this.ui.blink(200); this.wrap = 0; }
  startReplay() { this.state = 'replay'; this.from0 = Math.max(0, this.replay.seconds > 8 ? 2.5 : 0); this.to0 = this.replay.seconds - .05; this.rate = 1; this.beginPlay([...ATTRACT.slice(0, 5)]); this.show('replay'); }

  endHeat() {
    const out = this.save.record(this.heat); this.state = 'card'; this.show('heat', { heat: this.heat, out, had: this.save.d.stars[this.def.id] }); if (out.fresh.length) this.audio.play('star'); else this.audio.play('score');
    if (this.def.wave.height > 3 || out.best) this.audio.play('horn', .7);
    try { window.postHighScore?.(this.heat.points); } catch (e) { console.warn('The leaderboard did not take the score.', e); }
  }

  pause() { if (!this.playing) return; this.was = this.state; this.state = 'paused'; this.input.release(); this.ui.touch(false); this.show('pause'); this.audio.suspend(true); }
  resume() { if (this.state !== 'paused') return; this.audio.suspend(false); this.state = this.was; this.show(this.state === 'intro' ? 'name' : null, { def: this.def }); this.ui.touch(this.input.device === 'touch' && this.state === 'wave'); this.settle = .3; }
  startPhoto() { this.state = 'photo'; this.show('photo'); this.ui.hud(false); this.ui.touch(false); const p = this.world.cam.position, s = this.world.s.pos; this.ph = { a: Math.atan2(p.z - s[2], p.x - s[0]), e: .18, r: clamp(Math.hypot(p.x - s[0], p.z - s[2]), 3, 9) }; this.input.drag = { x: 0, y: 0, z: 0 }; }
  endPhoto() { this.state = 'paused'; this.ui.hud(true); this.ui.sheet(this.heat, this.heat.waves.length); this.ui.goals(this.heat.goals(this.score)); this.show('pause'); this.audio.suspend(true); this.rig.snap(); }

  // ------------------------------------------------------------ frame
  loop(now) {
    requestAnimationFrame(this.loop); if (this.nogl) return; const raw = Math.min(.25, (now - this.last) / 1000); this.last = now; if (this.state === 'loading' || this.state === 'boot' || document.hidden) return;
    this.pacing(raw); const dt = this.simDt ?? Math.min(raw, this.soft ? .1 : .05); this.frame(dt);
  }

  frame(dt) {
    const w = this.world, inp = this.input.read(dt), taps = inp.taps, st = this.state; this.nav(taps);
    if (st === 'paused') return this.still(dt); if (st === 'photo') return this.photo(dt);
    if (st === 'card' || st === 'replay') return this.playback(dt, inp);
    if (st === 'attract') return this.runAttract(dt);
    // slow motion: chosen (flow) or earned (a beat at the lip, in the air, at the wipeout)
    const s = w.s; const flowing = inp.flow && this.flow > .01 && s.mode !== 'paddle' && s.mode !== 'wipe'; if (flowing) this.flow = Math.max(0, this.flow - dt * .24); this.slowT = Math.max(0, this.slowT - dt); const want = flowing ? .42 : this.slowT > 0 ? this.slowK : 1; this.ts = damp(this.ts, want, 11, dt); const g = dt * this.ts; w.post.u.uSlow.value = damp(w.post.u.uSlow.value, flowing ? 1 : 0, 8, dt);
    this.acc += g; const lefts = this.def.flip ? 1 : -1, cmd = { steer: inp.x * lefts, pump: inp.pump, stall: inp.stall, trick: inp.trick, trickPress: st === 'intro' ? 0 : inp.trickPress };
    if (s.mode === 'air') cmd.steer = Math.abs(inp.x) > .1 ? Math.abs(inp.x) * Math.sign(inp.x * lefts) : 0;
    if (st === 'wave' && s.mode === 'paddle' && this.set.auto && s.takeoff > -.75) cmd.trickPress = 1;
    if (st === 'wave' && (s.mode === 'ride' || s.mode === 'air')) this.waveT += g;
    while (this.acc >= STEP) { this.acc -= STEP; w.field.step(STEP, pace(s, this.def.difficulty)); s.inputTrick = cmd.trick; s.step(STEP, cmd); cmd.trickPress = 0; if (st === 'wave') this.replay.record(STEP, s, w.field); if (s.events.length) this.events(s.events.splice(0)); }
    this.score.update(g, s);
    if (st === 'intro') this.intro(dt, taps); else { if (taps.has('camera')) { this.change('camera', CAMERAS[(CAMERAS.indexOf(this.set.camera) + 1) % CAMERAS.length]); this.ui.toast(CAMERA_NAMES[this.set.camera]); this.ui.blink(120); } if (taps.has('photo')) { this.was = 'wave'; this.startPhoto(); return; } if (taps.has('pause')) { this.pause(); return; } }
    this.rig.update(g, w, st === 'intro' ? this.introCam() : { mode: s.mode === 'wipe' ? undefined : this.set.camera, still: this.stillness || !this.set.shake, portrait: this.portrait });
    this.present(g, dt); if (st === 'wave') this.hudFrame(dt, inp);
    if (s.mode === 'wipe' || s.mode === 'kickout') { this.endT += dt; w.cheer = s.mode === 'kickout' && this.score.raw > 350 ? 1 : 0; const lim = s.mode === 'wipe' ? 4.4 : 2.8; if (st === 'wave' && (this.endT > lim || (this.endT > 1.1 && (taps.has('trickPress') || taps.has('any'))))) this.endWave(); }
  }

  present(g, dt) { const w = this.world; w.frame(Math.max(g, 1e-4)); w.render(); this.worldEvents(); this.sound(dt); }

  still(dt) { this.world.render(); this.sound(dt); }
  photo(dt) { const p = this.ph, d = this.input.drag; p.a += d.x * .006 * (this.def.flip ? -1 : 1); p.e = clamp(p.e + d.y * .005, -.5, 1.4); p.r = clamp(p.r * (1 + d.z * .6), 1.6, 26); d.x = d.y = d.z = 0; this.rig.update(dt, this.world, { mode: 'orbit', a: p.a, e: p.e, r: p.r, fov: 46, still: true, portrait: this.portrait, clear: p.e > -.05 }); this.world.frame(1e-5); this.world.render(); }

  cycle(dt, extra) { this.shotT += dt; const q = this.shots[this.shot % this.shots.length]; if (this.shotT > q[1]) { this.shotT = 0; this.shot++; this.rig.snap(); } const m = this.shots[this.shot % this.shots.length][0]; return { mode: m, still: true, portrait: this.portrait, ...(m === 'orbit' ? { r: 5.2 * clamp(.8 + this.world.field.H0 * .06, 1, 1.7), a: 1.2 + this.shotT * .16, e: .10 } : 0), ...extra }; }

  runAttract(dt) {
    const w = this.world, s = w.s; this.ts = 1; this.acc += dt; const p = this.pilot.read(s); while (this.acc >= STEP) { this.acc -= STEP; w.field.step(STEP, pace(s, .3)); s.inputTrick = p.trick; s.step(STEP, p); this.effects(s.events.splice(0), .35); }
    if ((s.mode === 'wipe' && s.modeT > 2.6) || (s.mode === 'kickout' && s.modeT > 1.8)) { this.ui.blink(420); this.attract(this.pilot.calm); return; }
    const gear = this.pilot.calm, t = this.gearT = (this.gearT || 0) + dt, o = gear ? { mode: 'orbit', r: this.portrait > 1.1 ? 5.6 : 4.4, a: 1.05 + Math.sin(t * .22) * .55, e: .08, fov: 40, still: true, portrait: this.portrait } : s.mode === 'wipe' ? { still: true, portrait: this.portrait } : this.cycle(dt);
    this.rig.update(dt, w, o); if (gear) this.shift(); this.present(dt, dt);
  }
  /** nudge the picture so the subject clears the panel */
  shift() { const c = this.world.cam, W = innerWidth, H = innerHeight, k = this.def.flip ? 1 : -1; if (W > 820) c.setViewOffset(W, H, k * W * .16, 0, W, H); else c.setViewOffset(W, H, 0, H * .24, W, H); this.shifted = true; }
  unshift() { if (this.shifted) { this.world.cam.clearViewOffset(); this.shifted = false; } }

  playback(dt, inp) {
    const w = this.world, R = this.replay, st = this.state; if (R.n < 30) { w.render(); return; } if (st === 'replay' && (inp.taps.has('pause') || inp.taps.has('trickPress'))) return this.waveCard();
    const o = this.cycle(dt), was = this.playT; const g = w.s; this.playT += dt * this.rate; if (this.playT > this.to0) { if (st === 'replay') return this.waveCard(); this.shot++; const keep = this.shot; this.beginPlay(this.shots); this.shot = keep; return; }
    R.apply(this.playT, w.field); this.effects(R.between(was, this.playT), st === 'replay' ? .8 : .25); this.rig.update(dt * this.rate, w, g.mode === 'wipe' ? { still: true, portrait: this.portrait } : o); if (st === 'card' && (innerWidth > 820 || innerHeight > innerWidth)) this.shift(); this.present(dt * this.rate, dt);
  }

  // ------------------------------------------------------------ intro
  intro(dt, taps) { this.introT += dt; if (this.introT > INTRO || taps.has('trickPress') || taps.has('any')) { if (this.introT > INTRO) this.beginRide(); else if (this.introT > .5) this.skipIntro(); } }
  introCam() {
    const t = this.introT, P = this.world.s.pos, big = clamp(this.world.field.H0 / 4, .8, 2.2), base = { still: true, portrait: this.portrait }, cut = t < 2.9 ? 0 : t < 4.9 ? 1 : 2; if (cut !== this.introCut) { this.rig.snap(); this.introCut = cut; }
    const e = (a) => smooth(0, 1, a);
    if (cut === 0) { const q = e(t / 3.4), y = lerp(15, 5.5, q) * big; return { ...base, at: { pos: [P[0] - lerp(34, 20, q), y, P[2] - lerp(30, 17, q)], look: [P[0] + 22, 3.5, P[2] + 60], fov: 52, stiff: 9, clear: true } }; }
    const deep = -Math.min(1.9, (this.def.floor.depth || 3) * .62), q = (t - 2.9) / 2; if (cut === 1) return { ...base, at: { pos: [P[0] + 2.6 - q * 1.2, P[1] + deep, P[2] + 2.6 - q * .5], look: [P[0] + .2, P[1] + .15, P[2]], fov: 70, stiff: 9 } };
    return { ...base, mode: 'chase' };
  }

  // ------------------------------------------------------------ events
  /** picture and sound for physics events */
  effects(list, vol = 1) {
    const w = this.world, s = w.s, H = Math.sqrt(w.field.H0 / 2.5), A = this.audio, base = s.vw;
    for (const e of list) switch (e.type) {
      case 'takeoff': A.play('pop', vol); break;
      case 'lip': w.spray.burst(s.pos, 46 + 60 * e.power, 5.5 * H, .5 * H, 1.1, [base[0] * .5, 0, -1]); A.play('lip', vol * clamp(.4 + e.power)); break;
      case 'trick': if (!e.barrel && !e.air) { w.spray.burst(s.pos, 34 * (e.power || 1), 4.5 * H, .4 * H, 1, [base[0] * .6, 0, 0]); A.play('turn', vol * clamp(e.power || .6)); } break;
      case 'bottomturn': A.play('turn', vol * .5); break;
      case 'launch': w.spray.burst(s.pos, 70, 5 * H, .45 * H, 1.2, [base[0] * .6, 1, 0]); A.play('launch', vol); break;
      case 'land': w.spray.burst(s.pos, 70 * (.4 + e.power), 4.5 * H, .6, .9, [base[0] * .6, 0, 0]); A.play('land', vol * clamp(.35 + e.power)); break;
      case 'spit': w.spray.spit(w.field, s.x, 1 + e.power); if (s.mode === 'ride') w.lensWet = Math.max(w.lensWet, .8); A.play('spit', vol); break;
      case 'wipeout': w.spray.burst(s.pos, 150, 6 * H, .9 * H, 1, [base[0] * .4, 0, 1]); A.play('wipe', vol); break;
    }
  }
  events(list) {
    this.effects(list, 1);
    for (const e of list) {
      this.replay.event(e); const t = this.score.add(e); if (t) { t.at = this.replay.seconds; this.ui.trick(t); }
      switch (e.type) {
        case 'trick': this.flow = clamp(this.flow + .05 + (e.points || 0) / 2600); if (e.power > .9) this.rig.shake = Math.max(this.rig.shake, .5); if (e.barrel > 2) this.audio.play('crowd', .7); break;
        case 'lip': this.beat(.5, .16); this.rig.shake = Math.max(this.rig.shake, .55); this.buzz(60, .5); break;
        case 'launch': this.beat(.55, .55); break;
        case 'land': this.rig.shake = Math.max(this.rig.shake, .4 + e.power * .5); this.buzz(120, .8); break;
        case 'wipeout': this.beat(.35, .5); this.rig.shake = 1; this.buzz(300, 1); this.ui.hint(null); break;
        case 'finish': this.score.finished = true; break;
      }
    }
  }
  beat(k, t) { if (!this.stillness) { this.slowK = k; this.slowT = t; } }
  buzz(ms, v) { if (this.input.device === 'touch') { try { navigator.vibrate?.(ms * .4); } catch { /* not allowed */ } } else if (this.input.device === 'pad') { const p = [...navigator.getGamepads()].find((q) => q?.connected); p?.vibrationActuator?.playEffect?.('dual-rumble', { duration: ms, strongMagnitude: v, weakMagnitude: v * .6 })?.catch?.(() => {}); } }

  worldEvents() { const w = this.world, k = this.state === 'attract' ? .5 : 1; for (const e of w.events.splice(0)) switch (e.type) { case 'thunder': this.audio.play('thunder', .8 * k * (e.v || 1)); break; case 'splash': this.audio.play('splash', k); break; case 'breach': this.audio.play('breach', k); break; case 'submerge': this.audio.play('bubbles', k); break; case 'surface': this.audio.play('surface', .7 * k); break; } }

  sound(dt) {
    const w = this.world, s = w.s, f = w.field, near = Math.abs((s.T ?? -3)), a = this.audio; if (!a.ctx) return; this.gull = (this.gull ?? 4) - dt; if (this.gull < 0) { this.gull = 6 + Math.random() * 16; if (this.def.music.mood !== 'night' && w.cam.position.y > 0) a.play('gull', .8, Math.random() * 1.6 - .8); }
    const menu = !this.playing, crash = 1 - smooth(8, 70, Math.abs(f.xc - w.cam.position.x) - 6); if (s.mode === 'paddle' && this.playing) { this.pad = (this.pad ?? 0) - dt; if (this.pad < 0) { this.pad = .58; a.play('paddle', 1, Math.random() - .5); } }
    a.update(dt, { speed: clamp(s.speed / (9 + f.H0 * 1.2)), slide: s.slide || 0, barrel: s.mode === 'ride' ? s.inBarrel : 0, crash, height: clamp((f.H0 - 1.5) / 9), under: w.cam.position.y < 0 && w.submerged(w.cam.position), air: s.mode === 'air' ? 1 : 0, rain: this.def.weather === 'rain' ? 1 : 0, wind: this.def.storm ? 1 : this.def.weather === 'snow' ? .4 : .1, active: this.playing, energy: menu ? .34 : s.mode === 'ride' || s.mode === 'air' ? .45 + .35 * smooth(6, 0, near) + .2 * this.flow : .16 });
  }

  // ------------------------------------------------------------ hud
  hudFrame(dt, inp) {
    const u = this.ui, s = this.world.s, q = this.score, T = s.takeoff ?? -9; u.live(q.live, q.combo, clamp(q.comboT / 6.5)); u.flow(this.flow, inp.flow && this.flow > .01); u.speed(s.mode === 'paddle' || s.mode === 'wipe' ? 0 : Math.round(s.speed * 3.6)); u.tube(s.mode === 'ride' && s.inBarrel > .4 ? s.barrelT : 0);
    u.ring(s.mode === 'paddle' && T > -4.2 ? { r: (-1.45 - T) / 2.75, go: Math.abs(T + 1.45) < .75 } : null);
    const g = this.heat.goals(q); u.goals(g); g.forEach((x, i) => { if (x.done && !this.done.has(i)) { this.done.add(i); if (!this.had[i]) { u.toast(`Goal reached: ${x.label}`); this.audio.play('star', .7); } } }); u.goalsQuiet(this.waveT > 6);
    this.hints(dt, inp);
  }

  hints(dt, inp) {
    const s = this.world.s, u = this.ui, seen = this.save.d.seen, F = this.def.flip, k = (n) => u.key(n, F), ride = s.mode === 'ride', t = this.waveT, fy = s.fr.p.fy;
    const L = [
      ['pop', () => s.mode === 'paddle', () => (s.takeoff > -4.2 ? `Press ${k('trick')} when the ring closes` : 'The wave is coming. Get ready.'), () => s.mode !== 'paddle'],
      ['carve', () => ride && t > .5, () => (fy > .5 ? `Steer away from the wave with ${k('down')} to drop down the face` : `Now steer into the wave with ${k('up')} to climb`), (h) => { if (Math.abs(inp.x) > .5) h.n = (h.n || 0) + dt; return h.n > 1.6; }],
      ['snap', () => ride && t > 4 && s.T > -5 && !s.inBarrel, () => `Climb with ${k('up')}, then turn back with ${k('down')} at the lip to score`, () => this.score.turns > 0],
      ['pump', () => ride && s.T > -.9 && s.inBarrel < .2 && t > 3, () => `The curl is close. Pump with ${k('pump')} for speed`, () => inp.pump],
      ['stall', () => ride && s.fr.p.h > .55 && s.T < -1.4 && t > 5, () => `Hollow section. Slow down with ${k('stall')} and let the lip pass you`, () => inp.stall],
      ['tube', () => s.inBarrel > .6, () => 'You are in the tube. Steer gently to hold your height.', (h) => (h.n = (h.n || 0) + dt) > 3],
      ['air', () => ride && t > 9 && this.score.turns > 1 && s.T > -3.5 && s.inBarrel < .2, () => `Hold ${k('trick')} while you climb and you launch off the lip`, () => s.mode === 'air'],
      ['spin', () => s.mode === 'air', () => 'Steer to spin. Let go to land straight.', (h) => (h.n = (h.n || 0) + dt) > .9],
      ['flow', () => ride && this.flow > .55 && t > 6, () => `Your flow bar is up. Hold ${k('flow')} to slow time`, () => inp.flow],
      ['camera', () => ride && this.heat.waves.length > 0 && t > 7 && this.input.device === 'keys', () => 'Press <kbd>C</kbd> to change the camera', () => this.set.camera !== 'chase'],
    ];
    const H = this.hinted; if (H) { H.t += dt; if (H.def[3](H)) { seen[H.id] = 1; this.save.write(); this.hinted = null; this.hintT = 1.1; u.hint(null); } else if (!H.def[1]() && H.t > .4) { this.hinted = null; this.hintT = .4; u.hint(null); } else if (H.t > 9) { seen[H.id] = (seen[H.id] || 0) + .5; this.hinted = null; this.hintT = 3; u.hint(null); } else { const txt = L.find((q) => q[0] === H.id)[2](); u.hint(txt); } return; }
    this.hintT -= dt; if (this.hintT > 0) return; const n = L.find((q) => !(seen[q[0]] >= 1) && q[1]()); if (n) { this.hinted = { id: n[0], def: n, t: 0 }; u.hint(n[2]()); }
  }

  /** gamepad and Esc in menus */
  nav(taps) {
    if (this.screen && this.screen !== 'name') {
      if (taps.has('padDown') || taps.has('padRight')) this.ui.move(1); if (taps.has('padUp') || taps.has('padLeft')) this.ui.move(-1); if (taps.has('padA')) { this.ui.press(); taps.clear(); }
      if (taps.has('pause') || taps.has('padB')) { taps.clear(); const go = { pause: 'resume', settings: 'back', how: 'back', credits: 'back', breaks: 'title', gear: this.gearBack || 'title', photo: 'photoend', replay: 'replayend' }[this.screen]; if (go) this.act(go); }
      if (this.screen === 'photo' && taps.has('hide')) this.ui.root.hidden = !this.ui.root.hidden; else if (this.screen !== 'photo') this.ui.root.hidden = false;
    }
    if (this.state !== 'attract' && this.state !== 'card') this.unshift(); else if (this.state === 'attract' && !this.pilot.calm) this.unshift();
  }

  // ------------------------------------------------------------ resolution follows the frame rate
  pacing(raw) {
    if (this.settle > 0) { this.settle -= raw; return; } if (raw > .2 && !this.soft) return; const P = this.pf ||= { t: 0, n: 0, slow: 0 }; P.t += raw; P.n++; if (P.t < 1.2) return; const ms = 1000 * P.t / P.n; P.t = P.n = 0; this.ms = ms; if (this.simDt || this.soft) return;
    let d = this.dyn; if (ms > 19.5) d -= ms > 28 ? .14 : .07; else if (ms < 17.4 && d < 1) d += .035; d = clamp(d, .5, 1);
    if (Math.abs(d - this.dyn) > .01) { this.dyn = d; const w = this.world; w.resize(innerWidth, innerHeight, d); }
    // still too slow at half resolution: use a lighter level from the next load on
    if (ms > 30 && d <= .52) { if (++P.slow > 3 && this.set.quality === 'auto') { const o = Object.keys(TIERS), i = o.indexOf(this.autoTier); if (i > 0) { this.autoTier = o[i - 1]; P.slow = -6; try { localStorage.setItem('swell.tier', this.autoTier); } catch { /* private mode */ } } } } else P.slow = Math.min(P.slow, 0);
  }
}
export { levelById };
