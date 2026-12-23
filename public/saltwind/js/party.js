// Games for two or more: against friends online, someone on the same sofa, or the club regulars.
import * as THREE from '../vendor/three.module.min.js';
import { Flight } from './physics.js';
import { Brain } from './brain.js';
import { Shade } from './player.js';
import { PILOTS } from './pilots.js';
import { Rng, TAU } from './math.js';
import { clock, GLIDERS } from './lessons.js';
import { now } from './net.js';

const V3 = THREE.Vector3, v = new V3(), w = new V3();
export const GAMES = {
  rally: { name: 'Ring Rally', line: 'First through every hoop', blurb: 'One lap, every hoop, elbows out.', secs: 300 },
  pop: { name: 'Balloon Scramble', line: 'Pop the most balloons', blurb: 'Forty balloons. Each pops once. Be there first.', secs: 150 },
  scarf: { name: 'Golden Scarf', line: 'Hold the golden scarf the longest', blurb: 'Brush past whoever is wearing it and it is yours. The longer they keep it, the longer it trails.', secs: 180 },
  splash: { name: 'Splash War', line: 'Soak everybody else', blurb: 'Unlimited water balloons. Aim ahead of your friends.', secs: 180 },
};
export const VENUES = [
  { name: 'Pellin', hour: 10, weather: 'fair', at: [-250, 640, 90], face: 0.7, loop: [[60, 900, 60], [330, 1180, 48], [560, 1560, 40], [820, 1760, 34], [1100, 1500, 46], [1250, 1000, 78], [950, 660, 80], [520, 430, 85], [60, 260, 75], [-380, 330, 80], [-800, 650, 70], [-700, 1050, 40]] },
  { name: 'Glassport', hour: 18.2, weather: 'haze', at: [2350, 3480, 110], face: 0.9, loop: [[2560, 3330, 95], [2860, 3420, 85], [3260, 3400, 70], [3400, 3080, 60], [3150, 2700, 120], [2900, 2480, 120], [2560, 2480, 85], [2200, 2660, 58], [1980, 2820, 16], [2080, 3140, 26]] },
  { name: 'Rusk Canyon', hour: 16.8, weather: 'clear', at: [-4960, -420, 90], face: 1.95, loop: [[-4560, -262, 45], [-4300, -60, 50], [-4270, 300, 50], [-4060, 500, 55], [-3820, 424, 60], [-3590, 210, 60], [-3310, 230, 60], [-3240, 480, 80], [-3560, 800, 100], [-3950, 900, 90], [-4350, 620, 90], [-4600, 150, 90]] },
  { name: 'Floating islands', hour: 17.7, weather: 'fair', at: [1550, -2150, 540], face: -0.8, loop: [[1330, -2380, { y: 600 }], [1010, -2560, { y: 560 }], [720, -2720, { y: 560 }], [820, -2980, { y: 520 }], [1080, -3080, { y: 600 }], [1330, -3000, { y: 700 }], [1560, -2700, { y: 640 }], [1300, -2680, { y: 480 }], [1180, -2470, { y: 420 }]] },
];
export const COLS = ['#ff8a6b', '#7fe0d6', '#ffd66b', '#f7a6c4', '#9cc4ff', '#c9b0f0', '#b9e07a', '#ffb37a'];

/** A computer pilot who has to obey the same physics as everyone else. */
export class Bot {
  constructor(world, look, skill) { this.world = world; this.look = look; this.name = PILOTS[look.pilot].name; this.shade = new Shade(world, look); this.flight = new Flight(look.craft, look.pilot, world, this.shade.craft.stand, this.shade.craft.radius); this.brain = new Brain(world, skill); this.skill = skill; this.pos = this.flight.pos; this.p0 = new V3(); this.t = 0; this.acc = 0; this.n = 0; }
  spawn(o) { this.flight.reset(o); this.shade.buf.length = 0; this.brain.reset(); }
  update(dt, goal, live = true) { const f = this.flight; this.p0.copy(f.pos); this.t += dt; if (live) { if (f.crashed && f.crashT > 2.2) this.spawn({ x: f.pos.x, y: Math.max(0, this.world.terrain.at(f.pos.x, f.pos.z)) + 60, z: f.pos.z, heading: f.headingNow }); this.acc = Math.min(this.acc + dt, 0.1); let inp = this.last; if (this.n++ % 2 === 0 || !inp) inp = this.last = this.brain.fly(f, goal, dt * 2); const lazy = 1 - (1 - this.skill) * 0.4; while (this.acc >= 1 / 90) { this.acc -= 1 / 90; f.step(1 / 90, { ...inp, power: inp.power * lazy }); f.events.length = 0; } } this.shade.push(this.t, { s: [f.pos.x, f.pos.y, f.pos.z, f.q.x, f.q.y, f.q.z, f.q.w, f.vel.x, f.vel.y, f.vel.z], c: [f.pitchIn, f.rollIn, f.power, f.chute, f.brake], g: (f.ground ? 2 : 0) | (f.crashed ? 4 : 0) }); this.shade.at(this.t, dt); }
  dispose() { this.shade.dispose(); }
}

export class Party {
  /** spec: { id, k: game, v: venue, c: craft, at: start time on this machine's clock, by } */
  constructor(game, spec, bots = 0) {
    this.game = game; this.w = game.world; this.spec = spec; this.kind = 'party'; this.G = GAMES[spec.k]; this.V = VENUES[spec.v % VENUES.length]; this.rng = Rng(Math.floor(spec.id) % 1e9 + 11); this.over = null; this.live = false; this.secs = spec.k === 'rally' && spec.c !== 'puddle' ? 420 : this.G.secs; const a = this.w.atmos; a.setWeather(this.V.weather, true); a.weather.gust = Math.min(a.weather.gust, 0.15); a.target = { ...a.target, gust: 0.15 }; a.hour = this.V.hour; a.update(0, this.w.life.sky.position); game.props.clear(); game.shots.clear(); this.me = [];
    this.ents = game.players.map((P, i) => ({ id: 'me' + i, P, name: game.players.length > 1 ? `Player ${i + 1}` : P.name, local: true, pos: P.flight.pos, prev: new V3(), n: 0, t: 0, done: false, claims: [], col: COLS[i] })); const cast = Object.keys(PILOTS).filter((p) => !game.players.some((P) => P.look.pilot === p)); for (let i = 0; i < bots; i++) { const b = new Bot(this.w, { craft: spec.c, pilot: cast[i % cast.length], paint: ['lagoon', 'plum', 'butter', 'sky', 'moss'][i % 5], smoke: 'white' }, [0.98, 0.9, 0.8, 0.86][i % 4]); this.ents.push({ id: 'bot' + i, bot: b, name: b.name, local: true, pos: b.pos, prev: new V3(), n: 0, t: 0, done: false, claims: [], col: COLS[(i + game.players.length) % 8] }); }
    this.build(); this.line(); this.t = -(spec.at - now()); this.last = Math.ceil(-this.t); game.shots.onAir = (s) => this.shotAir(s); game.shots.onLand = null;
  }
  spot(p) { const [x, z, h] = p; return new V3(x, typeof h === 'object' ? h.y : Math.max(0, this.w.terrain.at(x, z)) + h, z); }
  build() {
    const { V, w: W, game } = this, P = game.props, k = this.spec.k, r = this.rng; if (k === 'rally') { const L = V.loop.map((p) => this.spot(p)), slow = !['puddle', 'gadabout'].includes(this.spec.c); this.gates = L.map((p, i) => { const a = L[(i + L.length - 1) % L.length], b = L[(i + 1) % L.length], d = new V3().subVectors(b, a); d.y *= 0.4; d.normalize(); const g = P.gate({ x: p.x, y: p.y, z: p.z, r: slow ? 13 : 16, dir: d.toArray() }); g.p = p; g.dir = d; return g; }); }
    if (k === 'pop') { this.balls = []; const c = this.spot(V.at); for (let i = 0; i < 40; i++) { const a = r() * TAU, q = 90 + Math.sqrt(r()) * 520, x = c.x + Math.cos(a) * q, z = c.z + Math.sin(a) * q, g = Math.max(0, W.terrain.at(x, z), W.solids.floor(x, z, 1e4)), y = Math.max(g + 14, (typeof V.at[2] === 'object' ? V.at[2].y : g) + r.range(12, 110)); this.balls.push(Object.assign(P.balloon({ x, y, z, r: 3.4, color: [0xff5a3c, 0xffc93c, 0x1fb5a8, 0xf07ba8, 0x5a8fe0][i % 5] }), { i, owner: null, at: 1e9 })); } }
  }
  line() { const { V } = this, o = this.spot(V.at), L = this.ents, h = V.face, f = new V3(Math.sin(h), 0, -Math.cos(h)), s = new V3(-f.z, 0, f.x), base = this.game.net?.on ? [...this.game.net.peers.keys(), '~me'].sort().indexOf('~me') : 0; const slot = this.game.net?.on ? this.mySlot() : base; L.forEach((e, i) => { const k = slot + i, side = (k % 2 ? 1 : -1) * Math.ceil(k / 2) * 17, x = o.x + s.x * side - f.x * k * 3, z = o.z + s.z * side - f.z * k * 3, y = Math.max(o.y, Math.max(0, this.w.terrain.at(x, z)) + 30) + (['bellows', 'gadabout'].includes(this.spec.c) ? 260 : 0) + (k % 3) * 3; const q = { x, y, z, heading: h }; (e.P || e.bot).spawn(q); e.prev.set(x, y, z); e.start = q; }); }
  mySlot() { const n = this.game.net; return [...n.peers.values()].filter((p) => p.data.u < n.me.u).length; }

  others() { const n = this.game.net; if (!n?.on) return []; const out = []; for (const q of n.peers.values()) { const s = q.data?.s; if (s && s.id === this.spec.id) out.push({ id: q.id, name: q.name, net: q, pos: q.shade?.pos, n: s.n, t: s.t, done: s.d, claims: s.c, h: s.h, x: s.x, col: q.col }); } return out; }
  get all() { return [...this.ents, ...this.others()]; }

  step(dt) {
    // Alone, the clock waits for you while the game is paused. In a room it belongs to everybody.
    const T = now(); if (!this.game.net?.on && this.seen && T - this.seen > 0.3) this.spec.at += T - this.seen - dt; this.seen = T;
    this.t = T - this.spec.at; if (this.paused) return; const c = Math.ceil(-this.t); if (c !== this.last && c >= 0 && c < 4) this.game.cue(c > 0 ? 'count' : 'go'); this.last = c; this.live = this.t >= 0 && !this.over; for (const e of this.ents) if (e.bot) e.bot.update(dt, this.live ? this.plan(e) : null, this.live); if (!this.live) return;
    for (const e of this.ents) { const f = e.P?.flight || e.bot.flight; if (e.P && ((f.crashed && f.crashT > 2) || (f.rested && GLIDERS[f.kind]))) { const g = Math.max(0, this.w.terrain.at(f.pos.x, f.pos.z)) + (GLIDERS[f.kind] ? 180 : 70); const back = this.spec.k === 'rally' && e.n ? this.gates[e.n - 1] : null; e.P.spawn(back ? { x: back.p.x, y: back.p.y, z: back.p.z, heading: Math.atan2(back.dir.x, -back.dir.z) } : { x: f.pos.x, y: g, z: f.pos.z, heading: f.headingNow }); e.prev.copy(f.pos); } if (!f.crashed) this[this.spec.k](e, f, dt); e.prev.copy(f.pos); }
    if (this.spec.k === 'pop') this.claims(); this.share(); const list = this.all, end = this.t > this.secs || (this.spec.k === 'rally' && list.every((e) => e.done)) || (this.spec.k === 'pop' && this.balls.every((b) => b.owner)); if (end) this.finish();
  }
  rally(e, f) {
    if (e.done) return; const g = this.gates[e.n % this.gates.length]; if (e.bot && this.t - (e.t || 0) > (e.stuck || 40)) { e.stuck = this.t - e.t + 30; e.bot.spawn({ x: g.p.x - g.dir.x * 90, y: g.p.y - g.dir.y * 90 + 2, z: g.p.z - g.dir.z * 90, heading: Math.atan2(g.dir.x, -g.dir.z) }); e.prev.copy(f.pos); return; }
    const c = g.crossed(e.prev, f.pos); if (c >= 0) { e.n++; e.t = this.t; e.stuck = 0; if (e.P) { this.game.cue('gate', (e.n - 1) % 8); this.w.fx.spark(g.x, g.y, g.z, 0xffd35c, 24, 12); if (this.game.players.length === 1) this.lit(e.n); } if (e.n > this.gates.length) { e.done = true; if (e.P) { this.game.cue('big'); this.game.toastTo(e.P, 'Finished!', clock(this.t)); } } } if (e.P && this.game.players.length === 1 && this.litN !== e.n) this.lit(e.n); }
  lit(n) { this.litN = n; this.gates.forEach((g, i) => { g.o.visible = true; g.gone = 0; g.set(i === n % this.gates.length && n <= this.gates.length ? 'next' : 'wait'); }); }
  pop(e, f) { const pad = f.kind === 'marrow' ? 5 : f.kind === 'puddle' ? 3 : 2; for (const b of this.balls) if (!b.owner && b.touch(f.pos, pad)) { b.owner = e; b.at = this.t; e.claims.push([b.i, Math.round(this.t * 100) / 100]); b.pop(); if (e.P) this.game.cue('pop'); e.n++; e.t = this.t; if (e.P) this.game.toastTo(e.P, String(e.n)); } }
  claims() { for (const o of this.others()) for (const [i, t] of o.claims) { const b = this.balls[i]; if (b && t < b.at - 1e-6 && !(b.owner && b.owner.id === o.id)) { if (b.owner && this.ents.includes(b.owner)) b.owner.n--; if (b.alive) b.pop(); b.owner = o; b.at = t; } } }
  /** Whoever took the scarf most recently has it. */
  holder() { let b = null, B = -1; for (const e of this.all) if ((e.h ?? -1) > B) { B = e.h; b = e; } return b; }
  scarf(e, f, dt) { const H = this.holder(); if (!H) { this.scarfAt ||= this.spot(this.V.at).add(new V3(0, 40, 0)); if (!this.beam) { this.beam = this.game.props.beam({ x: this.scarfAt.x, y: this.scarfAt.y - 100, z: this.scarfAt.z, r: 9, color: 0xffc93c }); this.lett = this.game.props.balloon({ x: this.scarfAt.x, y: this.scarfAt.y, z: this.scarfAt.z, r: 4, color: 0xffc93c }); } if (f.pos.distanceTo(this.scarfAt) < 14) this.steal(e); } else if (H === e) { e.n += dt; e.t = this.t; if (Math.random() < dt * 24) this.w.fx.emit({ x: f.pos.x, y: f.pos.y, z: f.pos.z, size: 0.5, life: 1.6, color: 0xffd35c, boost: 2, sprite: 0, glow: 1, add: 1 }); } else if (H.pos && this.t - H.h > 2 && f.pos.distanceTo(H.pos) < 15 + (f.kind === 'puddle' ? 5 : 0) + Math.min(45, (this.t - H.h) * 0.7)) this.steal(e); if (this.beam && H) { this.game.props.remove(this.beam); this.lett?.pop(); this.beam = null; this.lett = null; } }
  steal(e) { e.h = Math.round(this.t * 100) / 100; this.game.cue(e.P ? 'big' : 'whoosh'); if (e.P) this.game.toastTo(e.P, 'You have the scarf!', 'Run away'); this.w.fx.spark(e.pos.x, e.pos.y, e.pos.z, 0xffd35c, 40, 14); }
  splash(e) { if (e.bot && this.t > (e.fire || 3)) { const q = this.near(e, 130); if (q) { e.fire = this.t + 0.9 + Math.random() * 1.2; this.throw(e, q.pos); } } e.n = this.soaked(e); e.t = -e.n; }
  soaked(e) { let n = 0; for (const o of this.all) n += (o.x || {})[this.tag(e)] || 0; return n; }
  tag(e) { return this.ents.includes(e) && this.game.net?.on ? this.game.net.me.u : e.net ? e.net.data.u : e.id; }
  near(e, R) { let b = null, B = R; for (const o of this.all) if (o !== e && o.pos) { const d = o.pos.distanceTo(e.pos); if (d < B) { B = d; b = o; } } return b; }
  throw(e, at) { const f = e.P?.flight || e.bot.flight; if (at) { v.subVectors(at, f.pos); const t = v.length() / 48; v.divideScalar(Math.max(t, 0.2)); v.y += 4.9 * t; v.x += (Math.random() - 0.5) * 9; v.z += (Math.random() - 0.5) * 9; v.addScaledVector(f.vel, 0.6); } else { f.axes?.(); v.set(0, -0.02, -1).applyQuaternion(f.q).multiplyScalar(44).add(f.vel); } w.set(0, -1.1, -2.6).applyQuaternion(f.q).add(f.pos); this.game.shots.fire('balloon', w, v, this.tag(e)); if (e.P) this.game.cue('drop'); if (e.P && this.game.net?.on) this.game.net.event('ball', [w.x, w.y, w.z, v.x, v.y, v.z].map((q) => Math.round(q * 10) / 10)); }
  shotAir(s) { if (s.kind !== 'balloon' || !this.live) return null; for (const e of this.ents) { if (this.tag(e) === s.owner) continue; const f = e.P?.flight || e.bot.flight; if (!f.crashed && s.p.distanceTo(f.pos) < 4.2 + (f.kind === 'puddle' ? 1.6 : 0)) { e.x ||= {}; e.x[s.owner] = (e.x[s.owner] || 0) + 1; if (e.P) { this.game.cue('hit'); this.game.toastTo(e.P, 'Soaked!'); e.P.rig.shake = 1; f.w.z += (Math.random() - 0.5) * 3; } else this.game.cue('hit'); return 'hit'; } } return null; }
  act(on, P) { if (this.spec.k !== 'splash' || !on) return false; const e = this.ents.find((q) => q.P === P); if (this.live && this.t > (e.fire || 0)) { e.fire = this.t + 0.38; this.throw(e); } return true; }
  event() {}

  /** What a computer pilot should do about all this. */
  plan(e) { const f = e.bot.flight, k = this.spec.k; if (k === 'rally') { const g = this.gates[e.n % this.gates.length]; return e.done ? { p: v.set(g.p.x, g.p.y + 60, g.p.z).clone(), r: 30, key: 'x' } : { p: g.p, dir: g.dir, r: g.r, key: e.n }; } if (k === 'pop') { if (!e.tgt?.alive || Math.random() < 0.002) { let b = null, B = 1e9; f.axes(); for (const q of this.balls) if (!q.owner) { v.set(q.x, q.y, q.z); const d = v.distanceTo(f.pos) * (1.5 - 0.5 * v.sub(f.pos).normalize().dot(w.copy(f.vel).normalize())); if (d < B) { B = d; b = q; } } e.tgt = b; } return e.tgt && { p: e.tgt.o.position, r: 3, key: e.tgt.i, low: true }; } const H = k === 'scarf' ? this.holder() : this.near(e, 5000); const c = this.spot(this.V.at); if (!H && k === 'scarf') return { p: this.scarfAt || c, r: 5, key: 's' }; if (H && H !== e && H.pos) { v.copy(H.pos); return { p: v.clone(), r: 8, key: H.id, low: true }; } const a = Math.floor(this.t / 6) * 2.1 + e.name.length; return { p: new V3(c.x + Math.cos(a) * 420, c.y + 30 + Math.sin(a * 3) * 30, c.z + Math.sin(a) * 420), r: 20, key: a }; }

  share() { const n = this.game.net; if (!n?.on) return; const e = this.ents[0]; n.me.s = { id: this.spec.id, n: Math.round(e.n * 10) / 10, t: Math.round(e.t * 100) / 100, c: e.claims, h: e.h ?? -1, x: e.x || {}, d: e.done }; }
  rank() { const L = this.all; return L.sort((a, b) => (this.spec.k === 'rally' ? b.n - a.n || a.t - b.t : b.n - a.n)); }
  worth(e) { const k = this.spec.k; return k === 'rally' ? (e.done ? clock(e.t) : `${Math.min(e.n, this.gates.length)}/${this.gates.length}`) : k === 'scarf' ? `${Math.floor(e.n)} s` : String(e.n); }
  finish() { if (this.over) return; this.share(); this.game.net?.on && this.game.net.flush(); const L = this.rank(); this.over = { game: this.G.name, list: L.map((e) => ({ name: e.name, worth: this.worth(e), me: !!e.P, col: e.col })), won: !!L[0]?.P }; this.game.finished(this); }
  tags() { return this.all.filter((e) => !e.P && e.pos).map((e) => ({ p: e.pos, name: e.name, col: e === this.holder?.() && this.spec.k === 'scarf' ? '#ffc93c' : e.col })); }
  hud(P) { const e = this.ents.find((q) => q.P === P), m = [], k = this.spec.k; if (this.live) { if (k === 'rally' && !e.done) { const g = this.gates[e.n % this.gates.length], n = this.gates[(e.n + 1) % this.gates.length]; m.push({ p: g.p, next: true }); if (e.n < this.gates.length) m.push({ p: n.p }); } if (k === 'pop') { const L = this.balls.filter((b) => !b.owner).sort((a, b) => a.o.position.distanceToSquared(e.pos) - b.o.position.distanceToSquared(e.pos)).slice(0, 6); L.forEach((b, i) => m.push({ p: b.o.position, next: !i, dot: true })); } if (k === 'scarf') { const H = this.holder(); if (H && H !== e && H.pos) m.push({ p: H.pos, next: true }); else if (!H && this.scarfAt) m.push({ p: this.scarfAt, next: true }); } } const L = this.rank().slice(0, 6); return { title: `${this.G.name}, ${this.V.name}`, line: this.live ? this.G.line : '', time: Math.max(0, k === 'rally' ? this.t : this.secs - Math.max(0, this.t)), tally: '', count: this.t < 0 ? Math.min(9, Math.ceil(-this.t)) : 0, go: this.t >= 0 && this.t < 0.9, markers: m, board: L.map((q, i) => `${i + 1}  ${q.name}  ${this.worth(q)}`) }; }
  dispose() { for (const e of this.ents) e.bot?.dispose(); this.game.props.clear(); this.game.shots.clear(); this.game.shots.onAir = null; if (this.game.net) this.game.net.me.s = null; }
}
