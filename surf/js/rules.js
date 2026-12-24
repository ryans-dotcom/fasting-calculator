// Contest rules: how a wave becomes a score, what counts towards goals, what unlocks what.
// No rendering and no DOM in here, so it can be run and tested on its own.
import { clamp, lerp } from './util.js';
import { LEVELS } from './levels.js';

export const WAVES_PER_HEAT = 3;

/** Trick points to a judge's number: fast at the start, a perfect ten is always a long way off. */
export const toJudge = (pts) => Math.round(100 * 10 * (1 - Math.exp(-Math.pow(Math.max(0, pts) / 1700, .92)))) / 100;
export const verdict = (s) => (s >= 9.5 ? 'Perfect ride' : s >= 8 ? 'Excellent' : s >= 6 ? 'Very good' : s >= 4 ? 'Good' : s >= 2 ? 'Fair' : 'Warming up');

/** One wave: collects tricks, repetition fade, combos and tube time. */
export class WaveScore {
  constructor() { this.raw = 0; this.tricks = []; this.count = {}; this.combo = 0; this.bestCombo = 0; this.comboT = 0; this.tube = 0; this.tubeBest = 0; this.turns = 0; this.airs = 0; this.rot = 0; this.top = null; this.ride = 0; this.speed = 0; this.finished = false; this.wiped = null; }

  /** Returns { name, points, mult, combo, note } for the HUD, or null when the event is not a scoring one. */
  add(e) {
    if (e.type === 'takeoff' || e.type === 'bottomturn') { this.raw += e.points; return e.type === 'takeoff' ? { name: e.name, points: e.points, small: true } : null; }
    if (e.type !== 'trick') return null;
    const n = this.count[e.name] = (this.count[e.name] || 0) + 1, kinds = Object.keys(this.count).length;
    // judges reward variety: the same move again is worth less each time
    const fade = e.barrel ? 1 : Math.max(.07, Math.pow(.62, n - 1)), variety = 1 + .05 * Math.min(8, kinds - 1);
    // a combo needs a different move each time; repeating one only keeps it alive
    if (e.name !== this.last || !this.combo) this.combo++; this.last = e.name; this.comboT = 6.5; this.bestCombo = Math.max(this.bestCombo, this.combo);
    const mult = 1 + .1 * Math.min(10, this.combo - 1), points = Math.round(e.points * fade * variety * mult);
    this.raw += points; const t = { name: e.name, points, mult, combo: this.combo, repeat: n > 2 && !e.barrel, barrel: e.barrel, power: e.power };
    this.tricks.push(t); if (!this.top || points > this.top.points) this.top = t;
    if (e.barrel) { this.tube += e.barrel; this.tubeBest = Math.max(this.tubeBest, e.barrel); } else if (e.air) { this.airs++; this.rot = Math.max(this.rot, e.rot || 0); } else if (e.power > .5) this.turns++;
    return t;
  }

  update(dt, s) {
    const on = s.mode === 'ride' || s.mode === 'air'; if (on) this.ride += dt; this.speed = Math.max(this.speed, (s.maxSpeed || 0) * 3.6);
    // the combo clock stands still in the tube and in the air
    if (this.combo && s.inBarrel < .4 && s.mode === 'ride') { this.comboT -= dt; if (this.comboT <= 0) this.combo = 0; }
  }

  /** Finishing cleanly keeps everything; a wipeout costs a slice. */
  close(reason) { if (reason) { this.wiped = reason; this.raw *= .82; } this.combo = 0; this.score = toJudge(this.raw); return this.score; }
  get live() { return toJudge(this.raw); }
}

/** A heat is three waves, the best two count. */
export class Heat {
  constructor(def, waves = WAVES_PER_HEAT) { this.def = def; this.n = waves; this.waves = []; }
  push(w) { this.waves.push(w); }
  get over() { return this.waves.length >= this.n; }
  get counting() { return this.waves.map((w, i) => [w.score, i]).sort((a, b) => b[0] - a[0]).slice(0, 2).map((q) => q[1]); }
  get total() { return Math.round(100 * this.counting.reduce((a, i) => a + this.waves[i].score, 0)) / 100; }
  /** The heat total as a whole number for a host site's leaderboard: 19.70 is 1970. */
  get points() { return Math.round(this.total * 100); }
  /** Progress of one goal, optionally including the wave in progress. */
  value(goal, live) {
    const all = live ? [...this.waves, live] : this.waves, best = (f) => all.reduce((a, w) => Math.max(a, f(w)), 0);
    switch (goal.t) {
      case 'heat': { const s = all.map((w) => w.score ?? w.live).sort((a, b) => b - a); return Math.round(100 * ((s[0] || 0) + (s[1] || 0))) / 100; }
      case 'turns': return best((w) => w.turns);
      case 'barrel': return best((w) => w.tubeBest);
      case 'barrelTotal': return all.reduce((a, w) => a + w.tube, 0);
      case 'air': return best((w) => w.airs);
      case 'rot': return best((w) => w.rot);
      case 'combo': return best((w) => w.bestCombo);
      case 'ride': return best((w) => w.ride);
      case 'speed': return best((w) => w.speed);
      case 'finish': return best((w) => (w.finished ? 1 : 0));
    } return 0;
  }
  goals(live) { return this.def.goals.map((g) => { const v = this.value(g, live); return { ...g, value: v, done: v >= g.v - 1e-6 }; }); }
}

const KEY = 'swell.save.v1';
export class Save {
  constructor() { this.d = { stars: {}, best: {}, wave: {}, rider: 'kai', board: 'short', paint: 0, seen: {}, set: {}, waves: 0, tube: 0 }; try { const j = JSON.parse(localStorage.getItem(KEY)); if (j && typeof j === 'object') for (const k in this.d) if (typeof j[k] === typeof this.d[k]) this.d[k] = j[k]; } catch { /* storage is off: play on without saving */ } }
  write() { try { localStorage.setItem(KEY, JSON.stringify(this.d)); } catch { /* same */ } }
  stars(id) { return (this.d.stars[id] || []).filter(Boolean).length; }
  get total() { return LEVELS.reduce((a, l) => a + this.stars(l.id), 0); }
  unlocked(def) { return this.d.all || this.total >= (def.unlock || 0); }
  /** Store a finished heat. Returns what is new. */
  record(heat) {
    const id = heat.def.id, before = LEVELS.filter((l) => this.unlocked(l)).map((l) => l.id), s = this.d.stars[id] ||= [0, 0, 0], g = heat.goals(), fresh = [];
    g.forEach((q, i) => { if (q.done && !s[i]) { s[i] = 1; fresh.push(i); } });
    const best = heat.total > (this.d.best[id] || 0); if (best) this.d.best[id] = heat.total; const w = Math.max(0, ...heat.waves.map((x) => x.score)); this.d.wave[id] = Math.max(this.d.wave[id] || 0, w);
    this.d.waves += heat.waves.length; this.d.tube += heat.waves.reduce((a, x) => a + x.tube, 0); this.write();
    return { fresh, best, unlocked: LEVELS.filter((l) => this.unlocked(l) && !before.includes(l.id)) };
  }
}
export { clamp, lerp };
