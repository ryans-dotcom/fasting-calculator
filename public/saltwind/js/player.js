// A pilot in an aircraft: joins the flight model, the model you can see, its smoke, spray and camera.
import * as THREE from '../vendor/three.module.min.js';
import { Craft, CRAFT, PAINTS } from './craft.js';
import { PILOTS } from './pilots.js';
import { Flight } from './physics.js';
import { Trail } from './particles.js';
import { Rig } from './camera.js';
import { clamp, ease, lerp, sat, smooth, TAU } from './math.js';

const V3 = THREE.Vector3, Q4 = THREE.Quaternion, a = new V3(), b = new V3(), STEP = 1 / 120;
export const SMOKES = { white: 0xffffff, coral: 0xff7a5c, lagoon: 0x46c9bd, butter: 0xffd35c, rose: 0xf79ab4, sky: 0x86b6ea, confetti: 0xffffff, rainbow: 0xffffff };
const RAINBOW = [0xff5a4a, 0xff9a3c, 0xffd84a, 0x63c96b, 0x4aa8e8, 0x8d6ad8];

export class Player {
  constructor(game, slot, look) {
    this.game = game; this.world = game.world; this.slot = slot; this.rig = new Rig(game.world); this.acc = 0; this.pos = new V3(); this.quat = new Q4(); this.p0 = new V3(); this.q0 = new Q4(); this.smoke = false; this.t = 0; this.trails = []; this.effects = 0; this.score = 0; this.rough = 0; this.white = 0; this.inp = null; this.locked = 0; this.dress(look);
  }
  dress({ craft, pilot, paint, smoke, name }) {
    this.look = { craft, pilot, paint, smoke: smoke || 'white', name }; const F = this.flight, keep = F && { x: F.pos.x, y: F.pos.y, z: F.pos.z, heading: F.headingNow }; this.craft?.dispose(); this.trails.forEach((t) => t.dispose()); this.craft = new Craft(this.world.scene, craft, { pilot, paint });
    this.flight = new Flight(craft, pilot, this.world, this.craft.stand, this.craft.radius); this.trail = new Trail(this.world.scene, { max: 320, width: 0.55, grow: 1.5, life: 11, alpha: 0.85, color: SMOKES[this.look.smoke] }); this.vap = this.craft.tips.map(() => new Trail(this.world.scene, { max: 60, width: 0.05, grow: 0.12, life: 1.3, alpha: 0.5 })); this.trails = [this.trail, ...this.vap]; this.rig.snap = true; if (keep) this.spawn(keep);
  }
  dispose() { this.craft.dispose(); this.trails.forEach((t) => t.dispose()); }
  get name() { return this.look.name || PILOTS[this.look.pilot].name; }

  spawn(o) { this.flight.reset(o); this.p0.copy(this.flight.pos); this.q0.copy(this.flight.q); this.pos.copy(this.p0); this.quat.copy(this.q0); this.acc = 0; this.rig.snap = true; this.trails.forEach((t) => t.clear()); this.craft.scReady = false; this.crashFade = 0; this.rig.shake = 0; this.rig.roll = 0; this.show(0); }

  /** Advance the simulation and return any events. */
  step(dt, inp) {
    const f = this.flight; this.inp = inp; this.acc = Math.min(this.acc + dt, 0.1); const out = []; let act = inp.act;
    while (this.acc >= STEP) { this.acc -= STEP; this.p0.copy(f.pos); this.q0.copy(f.q); f.gust = this.rough; f.step(STEP, { ...inp, act }); act = false; if (f.events.length) { out.push(...f.events); f.events.length = 0; } }
    this.t += dt; return out;
  }

  /** Move the visible craft to an interpolated pose and make its mess in the air. */
  show(dt) {
    const f = this.flight, k = this.acc / STEP; this.pos.lerpVectors(this.p0, f.pos, k); this.quat.slerpQuaternions(this.q0, f.q, k); const c = this.craft; c.root.position.copy(this.pos); c.root.quaternion.copy(this.quat); c.root.updateMatrixWorld(true); c.animate(dt, f);
    const seat = this.rig.view === 2; if (c.rider.visible === seat) { c.rider.visible = !seat; c.scarf.visible = !seat; } if (dt > 0) this.mess(dt);
  }
  camera(dt, look) { this.rig.update(dt, this.craft, this.pos, this.quat, this.flight, look, this.rough); }

  mess(dt) {
    const f = this.flight, c = this.craft, fx = this.world.fx, t = this.t, v = f.vel, sp = f.airspeed, w = (o) => a.fromArray(o).applyQuaternion(this.quat).add(this.pos), near = this.slot === 0 || this.game.players.length > 1;
    if (f.crashed) { this.trail.update(t); this.vap.forEach((q) => q.update(t)); return; }
    w(c.smokeAt); const S = this.look.smoke; if (S === 'rainbow') this.trail.col.value.set(RAINBOW[Math.floor(t * 1.6) % 6]); this.trail.push(a, this.smoke && !f.ground, t); this.trail.update(t); if (this.smoke && S === 'confetti' && Math.random() < dt * 30) fx.emit({ x: a.x, y: a.y, z: a.z, size: 0.16, life: 3, sprite: 3, color: RAINBOW[Math.floor(Math.random() * 6)], g: 1.4, drag: 1, spin: 7, glow: 0.4 });
    const g = Math.abs(f.gload), pull = (f.kind === 'puddle' ? smooth(1.9, 3.2, g) : f.kind === 'gadabout' ? smooth(48, 62, sp) : 0) * (f.ground ? 0 : 1); c.tips.forEach((q, i) => { this.vap[i].push(w(q), pull > 0.1, t); this.vap[i].alpha = 0.5 * pull + 0.1; this.vap[i].update(t); });
    if (f.kind === 'kettle' && f.power > 0.05) for (const n of c.nozzles) if (Math.random() < dt * 95 * f.power) { w(n); b.set(0, -1, 0).applyQuaternion(this.quat); fx.emit({ x: a.x, y: a.y, z: a.z, vx: v.x * 0.5 + b.x * 13 + (Math.random() - 0.5) * 2, vy: v.y * 0.5 + b.y * 13, vz: v.z * 0.5 + b.z * 13 + (Math.random() - 0.5) * 2, size: 0.13, grow: 1.5, life: 0.9 + Math.random() * 0.6, alpha: 0.42, drag: 2.2 }); }
    if (f.dart > 0.5 && Math.random() < dt * 80) { w([(Math.random() - 0.5) * 4, 0.3, 0.5]); fx.emit({ x: a.x, y: a.y, z: a.z, size: 0.3, life: 0.6, color: 0xbff6ee, boost: 1.8, sprite: 0, glow: 1, add: 1 }); }
    if (!near) return; const over = f.agl; if (over < 9 && sp > 9 && f.surf.kind === 'water' && Math.random() < dt * (f.ground ? 60 : 26) * (1 - over / 9)) { const q = f.ground ? 1 : 0.5; fx.emit({ x: this.pos.x + (Math.random() - 0.5) * 3, y: f.surf.h + 0.15, z: this.pos.z + (Math.random() - 0.5) * 3, vx: v.x * 0.2 + (Math.random() - 0.5) * 3, vz: v.z * 0.2 + (Math.random() - 0.5) * 3, vy: 1.5 + Math.random() * 3 * q, size: 0.35, grow: 1.6, life: 0.8, alpha: 0.6, g: 7 }); if (Math.random() < 0.2) fx.emit({ x: this.pos.x, y: f.surf.h + 0.2, z: this.pos.z, size: 0.8, grow: 3.4, life: 1.6, alpha: 0.25, sprite: 2 }); }
    if (f.ground && sp > 6 && f.surf.kind === 'ground' && Math.random() < dt * 28) { const n = this.world.groundName(this.pos.x, this.pos.z), col = { sand: 0xe6d3a4, snow: 0xffffff, dust: 0xc98a5e, ash: 0x6a615c, grass: 0xc2b98a }[n]; fx.emit({ x: this.pos.x + (Math.random() - 0.5) * 2, y: f.surf.h + 0.2, z: this.pos.z + (Math.random() - 0.5) * 2, vy: 1.2, vx: v.x * 0.15, vz: v.z * 0.15, size: 0.4, grow: 1.7, life: 1.2, alpha: 0.4, color: col }); }
  }
  /** What an instrument panel would like to know. */
  read() { const f = this.flight; return { speed: f.airspeed, alt: Math.max(0, f.pos.y), agl: Math.max(0, f.agl), climb: f.vel.y, heading: ((f.headingNow % TAU) + TAU) % TAU, power: f.power, water: f.water, throttle: f.throttle, heat: f.heat, g: f.gload, stall: f.stalled, bank: f.bank, chute: f.chuteOn, ground: f.ground }; }
  /** A small, plain description of this aircraft for friends' screens and for ghosts. */
  pack() { const f = this.flight, r = (v, n) => Math.round(v * n) / n; return { s: [r(this.pos.x, 100), r(this.pos.y, 100), r(this.pos.z, 100), r(this.quat.x, 1e4), r(this.quat.y, 1e4), r(this.quat.z, 1e4), r(this.quat.w, 1e4), r(f.vel.x, 100), r(f.vel.y, 100), r(f.vel.z, 100)], c: [r(f.pitchIn, 20), r(f.rollIn, 20), r(f.power, 20), r(f.chute, 20), r(f.brake, 20)], g: (this.smoke ? 1 : 0) | (f.ground ? 2 : 0) | (f.crashed ? 4 : 0) }; }
}

/** Somebody else's aircraft, or a memory of your own: drawn from packed states. */
export class Shade {
  constructor(world, look, ghost = false) {
    this.world = world; this.ghost = ghost; this.buf = []; this.pos = new V3(0, -500, 0); this.quat = new Q4(); this.vel = new V3(); this.st = { vel: this.vel, pitchIn: 0, rollIn: 0, power: 0, chute: 0, brake: 0, ground: false, fan: 0 }; this.t = 0; this.seen = 0; this.dress(look);
  }
  dress(look) { const key = JSON.stringify([look.craft, look.pilot, look.paint, look.smoke]); if (key === this.key) return; this.key = key; this.look = look; this.craft?.dispose(); this.trail?.dispose(); const kind = CRAFT[look.craft] ? look.craft : 'puddle', pilot = PILOTS[look.pilot] ? look.pilot : 'juno', paint = PAINTS[look.paint] ? look.paint : 'coral'; this.craft = new Craft(this.world.scene, kind, { pilot, paint }); this.trail = new Trail(this.world.scene, { max: 240, width: 0.55, grow: 1.5, life: 10, alpha: 0.8, color: SMOKES[look.smoke] ?? 0xffffff }); if (this.ghost) this.fade(); this.craft.setVisible(false); }
  fade() { const m = this.craft.M.gauze.clone(); m.onBeforeCompile = this.craft.M.gauze.onBeforeCompile; m.customProgramCacheKey = this.craft.M.gauze.customProgramCacheKey; m.opacity = 0.28; this.gm = m; this.craft.root.traverse((o) => { if (o.isMesh) { o.material = m; o.castShadow = false; } }); this.craft.scarf.material = m; }
  /** t: sender's or local clock in seconds; p: packed state. */
  push(t, p) { const b = this.buf; if (b.length && t <= b[b.length - 1].t) return; b.push({ t, p }); if (b.length > 40) b.shift(); this.seen = performance.now(); }
  /** Pose at time t (already delayed by the caller so there is usually a state on either side). */
  at(t, dt) {
    const B = this.buf; if (!B.length) return false; while (B.length > 2 && B[1].t < t) B.shift(); const A = B[0], N = B[1] || A, S = A.p.s, E = N.p.s, span = N.t - A.t, k = span > 0 ? (t - A.t) / span : 0; let far = false;
    if (span > 0 && k >= 0 && k <= 1) { far = (E[0] - S[0]) ** 2 + (E[1] - S[1]) ** 2 + (E[2] - S[2]) ** 2 > (span * 130 + 40) ** 2; const h = far ? 1 : k, h2 = h * h, h3 = h2 * h, x = [0, 1, 2].map((i) => (2 * h3 - 3 * h2 + 1) * S[i] + (h3 - 2 * h2 + h) * span * S[7 + i] + (3 * h2 - 2 * h3) * E[i] + (h3 - h2) * span * E[7 + i]); this.pos.fromArray(far ? E : x); this.quat.set(S[3], S[4], S[5], S[6]).normalize().slerp(q2.set(E[3], E[4], E[5], E[6]).normalize(), h); }
    else { const L = k > 1 ? N : A, s = L.p.s, e = clamp(t - L.t, 0, 0.6); this.pos.set(s[0] + s[7] * e, s[1] + s[8] * e, s[2] + s[9] * e); this.quat.set(s[3], s[4], s[5], s[6]).normalize(); }
    const c = N.p.c || [], st = this.st; this.vel.set(lerp(S[7], E[7], sat(k)), lerp(S[8], E[8], sat(k)), lerp(S[9], E[9], sat(k))); st.pitchIn = c[0] || 0; st.rollIn = c[1] || 0; st.power += ((c[2] || 0) - st.power) * ease(10, dt); st.chute = c[3] || 0; st.brake = c[4] || 0; const g = N.p.g || 0; st.ground = !!(g & 2); this.smoke = !!(g & 1); this.crashed = !!(g & 4);
    const C = this.craft; if (far) this.trail.clear(); C.setVisible(true); C.root.position.copy(this.pos); C.root.quaternion.copy(this.quat); C.root.updateMatrixWorld(true); C.animate(dt, st); this.t += dt; if (!this.ghost) { if (this.look.smoke === 'rainbow') this.trail.col.value.set(RAINBOW[Math.floor(this.t * 1.6) % 6]); this.trail.push(a.fromArray(C.smokeAt).applyQuaternion(this.quat).add(this.pos), this.smoke && !st.ground, this.t); this.trail.update(this.t); if (this.look.craft === 'kettle' && st.power > 0.1) for (const n of C.nozzles) if (Math.random() < dt * 40) { a.fromArray(n).applyQuaternion(this.quat).add(this.pos); this.world.fx.emit({ x: a.x, y: a.y, z: a.z, vx: this.vel.x * 0.5, vy: this.vel.y * 0.5 - 10, vz: this.vel.z * 0.5, size: 0.14, grow: 1.4, life: 1, alpha: 0.4, drag: 2 }); } }
    return true;
  }
  hide() { this.craft.setVisible(false); }
  dispose() { this.craft.dispose(); this.trail.dispose(); this.gm?.dispose(); }
}
const q2 = new Q4();
