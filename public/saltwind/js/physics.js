// How things fly. Each craft shares one state and one set of controls:
//   pitch  +1 pull (nose up)     roll +1 right     yaw +1 right
//   power  0..1  the "go" button   ease 0..1  the "whoa" button
// Body axes: +x right, +y up, -z forward. Distances in metres, seconds, radians.
import * as THREE from '../vendor/three.module.min.js';
import { clamp, sat, lerp, smooth, wrapPi, ease } from './math.js';
import { PILOTS } from './pilots.js';

const G = 9.81, V3 = THREE.Vector3, Q4 = THREE.Quaternion;
const R = new V3(), Up = new V3(), F = new V3(), A = new V3(), W = new V3(), va = new V3(), T1 = new V3(), T2 = new V3(), q1 = new Q4(), q2 = new Q4(), Y = new V3(0, 1, 0);

/** Fixed-wing tuning. cruise: trim speed; d0/kd: parasitic and induced drag; aoaUp/aoaDn: stick range. */
const AERO = {
  puddle: { cruise: 34, aoa0: 0.05, aoaUp: 0.25, aoaDn: 0.14, stall: 0.34, d0: 0.00145, kd: 0.5, thrust: 9.4, vmax: 95, rollRate: 1.9, k: 3.6, level: 0.8, hold: 1, gmax: 58 },
  bellows: { cruise: 15, aoa0: 0.09, aoaUp: 0.1, aoaDn: 0.06, stall: 0.36, d0: 0.0026, kd: 0.52, thrust: 0, rollRate: 1.5, k: 3, bank: 0.92, gmax: 22 },
  gadabout: { cruise: 44, aoa0: 0.1, aoaUp: 0.13, aoaDn: 0.1, stall: 0.42, d0: 0.0011, kd: 1.15, thrust: 0, rollRate: 2.4, k: 3.4, bank: 1.25, gmax: 34 },
  chute: { cruise: 13, aoa0: 0.09, aoaUp: 0.08, aoaDn: 0.05, stall: 0.4, d0: 0.0125, kd: 0.95, thrust: 0, rollRate: 1.6, k: 3, bank: 0.8, gmax: 24 },
};
/** Softest and hardest arrivals each craft will forgive, in m/s of sink. */
const GEAR = { puddle: [2.2, 5.2], bellows: [1.7, 4.6], gadabout: [2.2, 5.4], kettle: [2.4, 7], damsel: [2, 6.5], marrow: [1.8, 5.2] };
export const FLOATS = { puddle: true, kettle: true, damsel: true, marrow: true, bellows: false, gadabout: false };

export class Flight {
  /**
   * world: { surface(x, y, z, out) -> out{h, kind, nx, ny, nz, vx, vy, vz}, hit(pos, r) -> tag | null, air(pos, out) }
   */
  constructor(kind, pilot, world, stand, radius) {
    this.kind = kind; this.world = world; this.stand = stand; this.radius = radius; this.p = PILOTS[pilot] || PILOTS.juno;
    this.pos = new V3(); this.vel = new V3(); this.q = new Q4(); this.w = new V3(); this.air = new V3(); this.surf = { h: 0, kind: 'ground', nx: 0, ny: 1, nz: 0, vx: 0, vy: 0, vz: 0 };
    this.events = []; this.assist = 1; this.reset();
  }
  reset({ x = 0, y = 100, z = 0, heading = 0, speed, ground = false } = {}) {
    this.pos.set(x, y, z); this.heading = heading; this.q.setFromAxisAngle(Y, -heading); F.set(0, 0, -1).applyQuaternion(this.q);
    const v = speed ?? (ground ? 0 : { puddle: 34, bellows: 15, gadabout: 42, kettle: 0, damsel: 0, marrow: 0 }[this.kind]); this.vel.copy(F).multiplyScalar(v); if (this.kind === 'gadabout' && !ground) this.vel.y = -v * 0.34; if (this.kind === 'bellows' && !ground) this.vel.y = -1.4;
    this.w.set(0, 0, 0); this.power = 0; this.throttle = this.kind === 'puddle' ? (ground ? 0 : 0.42) : 0; this.ground = ground; this.crashed = 0; this.water = 100; this.chute = 0; this.chuteOn = false; this.heat = 0; this.dart = 0; this.flapV = 0; this.brake = 0; this.fan = 0; this.stalled = 0; this.gust = 0; this.time = 0; this.agl = 50; this.airspeed = v; this.gload = 1; this.walked = 0; this.pitchIn = this.rollIn = 0; this.events.length = 0; this.collapse = 0; this.settle = 0; this.loopA = 0; this.rollA = 0; this.crashT = 0; this.cool = 0;
    if (ground) { this.world.surface(x, y + 3, z, this.surf); this.pos.y = this.surf.h + this.stand; }
    return this;
  }
  axes() { R.set(1, 0, 0).applyQuaternion(this.q); Up.set(0, 1, 0).applyQuaternion(this.q); F.set(0, 0, -1).applyQuaternion(this.q); }
  get bank() { this.axes(); return Math.atan2(-R.y, Up.y); }
  get headingNow() { this.axes(); return Math.atan2(F.x, -F.z); }
  get climbAngle() { return Math.asin(clamp(this.vel.y / (this.vel.length() || 1), -1, 1)); }
  fire(type, data) { this.events.push({ type, ...data }); }

  step(dt, inp) {
    this.time += dt; this.cool = Math.max(0, this.cool - dt);
    if (this.crashed) { this.tumble(dt); return; }
    const s = ease(14, dt); this.pitchIn += (clamp(inp.pitch, -1, 1) - this.pitchIn) * s; this.rollIn += (clamp(inp.roll, -1, 1) - this.rollIn) * s; this.yawIn = inp.yaw || 0; this.brake += (inp.ease - this.brake) * ease(7, dt);
    this.world.air(this.pos, this.air); this.axes();
    const wasGround = this.ground, k = this.kind;
    if (k === 'kettle') this.kettle(dt, inp); else if (k === 'damsel') this.damsel(dt, inp); else if (k === 'marrow') this.marrow(dt, inp); else this.wing(dt, inp);
    this.pos.addScaledVector(this.vel, dt); this.contact(dt, wasGround, inp); this.stunts(dt); this.airspeed = T1.subVectors(this.vel, this.air).length();
  }

  turn(dt) { const a = this.w.length() * dt; if (a > 1e-7) { q1.setFromAxisAngle(T1.copy(this.w).normalize(), a); this.q.multiply(q1).normalize(); } }

  // Wings: plane, paraglider, wingsuit and open canopy.
  wing(dt, inp) {
    const suit = this.kind === 'gadabout'; if (suit && inp.act && !this.chuteOn && !this.ground) { this.chuteOn = true; this.fire('chute'); } if (this.chuteOn) this.chute = Math.min(1, this.chute + dt / 1.5);
    const C0 = AERO[this.kind], c = this.chute, C = c > 0 ? Object.fromEntries(Object.keys(C0).map((k) => [k, lerp(C0[k], AERO.chute[k] ?? C0[k], smooth(0.1, 1, c))])) : C0, P = this.p, plane = this.kind === 'puddle';
    if (plane) { this.throttle = clamp(this.throttle + (inp.power - inp.ease * 1.1) * dt * 0.62, 0, 1); this.power = this.throttle; } else this.power = inp.power;
    va.subVectors(this.vel, this.air); const V = Math.max(va.length(), 0.5), uf = va.dot(F), ur = va.dot(R), uu = va.dot(Up), aoa = clamp(Math.atan2(-uu, Math.max(uf, 0.01)), -1.4, 1.4), beta = clamp(Math.atan2(ur, Math.max(Math.abs(uf), 0.01)), -1.2, 1.2);
    const cruise = C.cruise * Math.sqrt(P.weight) , qn = (V / cruise) ** 2, bias = 0.07, slope = 1 / (C.aoa0 + bias); let cl = (aoa + bias) * slope; const over = smooth(C.stall, C.stall + 0.16, Math.abs(aoa)); cl *= 1 - over * 0.72; this.stalled += ((V < cruise * 0.6 && !this.ground ? 1 : over) - this.stalled) * ease(6, dt);
    const lift = clamp(cl * qn * G, -C.gmax * 0.6, C.gmax * P.nerve), tuck = suit ? 1 - 0.42 * inp.power * (1 - c) : 1;
    const drag = C.d0 * V * V * tuck * (1 + (plane ? this.brake * 1.1 * sat(1 - this.throttle * 3) : 0)) + C.kd * cl * cl * qn + over * qn * 4 + (suit || plane ? 0 : this.brake * 0.9 * qn);
    // Accelerations: lift acts across the airflow, drag along it, the tail fin resists slipping.
    T1.copy(va).divideScalar(V); T2.crossVectors(R, T1).normalize(); if (T2.dot(Up) < 0) T2.negate(); A.set(0, -G, 0).addScaledVector(T2, lift).addScaledVector(T1, -drag).addScaledVector(R, -clamp(beta * qn * 22, -26, 26));
    if (plane) { const th = this.throttle * C.thrust * Math.max(0, 1 - V / C.vmax) * (1.06 - 0.06 * P.weight); A.addScaledVector(F, th); }
    this.gload = lift / G; T2.crossVectors(va, A).divideScalar(V * V); const pr = T2.dot(R), yr = T2.dot(Up);
    // What angle of attack is the pilot asking for? Hands off, the machine looks after itself.
    const bank = Math.atan2(-R.y, Up.y), climb = Math.asin(clamp(va.y / V, -1, 1)), pit = this.pitchIn * P.agile; let want = C.aoa0; const auth = sat(V / (cruise * 0.5));
    if (C.hold) { const need = ((cruise / V) ** 2 / Math.max(0.55, Math.cos(clamp(bank, -1, 1)))) * Math.max(0.2, Math.cos(climb)) - climb * 1.15, trim = clamp(need / slope - bias, -0.08, C.stall * 0.8); want = lerp(C.aoa0, trim, this.assist * (Math.abs(bank) < 1.35 && Up.y > 0 && !(plane && this.yawIn) ? 1 : 0)); }
    else { const gl = -Math.atan((C.d0 * cruise * cruise + C.kd) / G); want -= clamp((climb - gl) * 0.3, -0.09, 0.09) * (suit ? 1 - 0.75 * sat(-pit) : 1); want -= inp.power * (suit ? 0.075 * (1 - c) : 0.034); want += this.brake * (suit ? lerp(0.05, 0.16, c) : 0.15); want += Math.abs(Math.sin(bank)) * 0.05; }
    want = clamp(want + (pit > 0 ? pit * C.aoaUp : pit * C.aoaDn), -0.2, C.stall * 1.08);
    const wx = pr + C.k * (want - aoa) * auth, wy = yr - (beta * 2.6 + (plane ? 0 : this.yawIn * 0.55)) * auth; let wz;
    const flick = plane ? this.yawIn : 0, soft = plane && this.assist && !flick && Up.y > -0.2 && Math.abs(climb) < 1.2; this.free = plane && !soft;
    if (C.bank || soft) wz = -clamp((clamp(this.rollIn, -1, 1) * (C.bank ? C.bank * P.agile : 1.08) - bank) * (C.bank ? 2.3 : 2.6), -C.rollRate, C.rollRate) * (plane ? sat(V / 20) : 1); else { const lev = Math.abs(this.rollIn) < 0.06 && Math.abs(bank) < 1.35 && this.assist ? bank * C.level * (1 - smooth(0.9, 1.3, Math.abs(bank))) : 0; wz = -clamp(this.rollIn + flick * 1.7, -1.7, 1.7) * C.rollRate * P.agile * sat(V / 22) + lev; }
    const g = this.gust, tq = ease(plane ? 7 : 5.5, dt); this.w.x += (clamp(wx, -2.6, 2.6) + g * Math.sin(this.time * 2.3) * 0.3 - this.w.x) * tq; this.w.y += (clamp(wy, -1.6, 1.6) + g * Math.sin(this.time * 1.7 + 2) * 0.12 - this.w.y) * tq; this.w.z += (clamp(wz, -3.4, 3.4) + g * Math.sin(this.time * 2.9 + 1) * 0.5 - this.w.z) * tq;
    if (!this.ground) this.turn(dt); this.vel.addScaledVector(A, dt);
  }

  // Steam pack: thrust goes where your back points.
  kettle(dt, inp) {
    const P = this.p, wet = this.surf.kind === 'water' && this.pos.y - this.surf.h < this.stand + 0.5; let th = 0; const has = this.water > 0; const pitch = Math.asin(clamp(F.y, -1, 1)), bank = Math.atan2(-R.y, Up.y);
    if (has && inp.power > 0.05) { th = 17.8 * inp.power / Math.sqrt(P.weight); this.water -= 0.9 * dt * inp.power; } else if (has && inp.ease > 0.05) { th = clamp((G - this.vel.y * 2.2) / Math.max(0.5, Up.y), 0, 16) * inp.ease; this.water -= 0.5 * dt; }
    if (wet) { this.water += 42 * dt; if (this.time % 0.3 < dt) this.fire('refill'); } if (this.ground && this.surf.kind === 'pad') this.water += 14 * dt; this.water = clamp(this.water, 0, 100); this.power += (th / 17.8 - this.power) * ease(12, dt);
    const tp = this.pitchIn * 0.6 * (this.pitchIn > 0 ? 0.8 : 1), tr = this.rollIn * 0.46, resp = this.ground ? 3 : 4.6 * P.agile; this.w.x += ((tp - pitch) * resp - this.w.x) * ease(9, dt); this.w.z += (-(tr - bank) * resp - this.w.z) * ease(9, dt); this.w.y += (-(this.yawIn * 1.9 + this.rollIn * 1.25) - this.w.y) * ease(6, dt); this.turnLevel(dt);
    va.subVectors(this.vel, this.air); const v = va.length(); A.set(0, -G, 0).addScaledVector(Up, th).addScaledVector(va, -(0.1 + 0.0105 * v)); if (th < 0.1 && this.vel.y < -24) A.y = Math.max(A.y, 0);
    this.vel.addScaledVector(A, dt); if (this.ground && !inp.power && Math.abs(this.pitchIn) + Math.abs(this.rollIn) > 0.1) { T1.set(F.x, 0, F.z).normalize().multiplyScalar(-this.pitchIn * 4.6); this.vel.x += (T1.x - this.vel.x) * ease(8, dt); this.vel.z += (T1.z - this.vel.z) * ease(8, dt); this.walked += dt * Math.abs(this.pitchIn); }
  }
  /** Apply rates, but spin yaw about the world's up axis so attitude craft stay upright. */
  turnLevel(dt) { q1.setFromAxisAngle(Y, this.w.y * dt); q2.setFromEuler(E1.set(this.w.x * dt, 0, this.w.z * dt)); this.q.premultiply(q1).multiply(q2).normalize(); }

  // Ornithopter: you ask for a velocity and four wings sort it out.
  damsel(dt, inp) {
    const P = this.p; this.w.y += (-(this.rollIn * 1.55 + this.yawIn * 1.1) * P.agile - this.w.y) * ease(7, dt); const hd = Math.atan2(F.x, -F.z), fx = Math.sin(hd), fz = -Math.cos(hd);
    T1.subVectors(this.vel, this.air); let fwd = T1.x * fx + T1.z * fz, side = T1.x * -fz + T1.z * fx; const want = this.pitchIn < 0 ? -this.pitchIn * 28 : -this.pitchIn * 9; const pull = Math.abs(this.pitchIn) > 0.08 ? 1.5 : 0.42; fwd += clamp((want - fwd) * pull, -20, 17) * dt; side += -side * 2.4 * dt; let vy = this.vel.y - this.air.y * 0.6; const vt = (inp.power - inp.ease) * 9.5; vy += clamp((vt - vy) * 3.4, -17, 15) * dt;
    if (inp.act && this.cool <= 0 && !this.ground) { this.cool = 2; this.dart = 1; fwd += 21 * (this.pitchIn > 0.3 ? -1 : 1); side += this.rollIn * 10; vy += (inp.power - inp.ease) * 7; this.fire('dart'); } this.dart = Math.max(0, this.dart - dt * 1.4);
    const nh = hd - this.w.y * dt; this.vel.set(this.air.x + fwd * Math.sin(nh) + side * Math.cos(nh), vy + this.air.y * 0.6, this.air.z - fwd * Math.cos(nh) + side * Math.sin(nh)); const tp = clamp(-fwd * 0.012 + this.pitchIn * 0.24 - this.dart * 0.2, -0.6, 0.4), tr = clamp(-this.w.y * fwd * 0.017 + this.rollIn * 0.16, -0.85, 0.85); this.att = this.att || { p: 0, r: 0 }; this.att.p += (tp - this.att.p) * ease(6, dt); this.att.r += (tr - this.att.r) * ease(6, dt); this.power += (sat(0.25 + inp.power * 0.5 + Math.abs(fwd) * 0.013 + this.dart) - this.power) * ease(9, dt); this.q.setFromEuler(E1.set(this.att.p, -nh, -this.att.r, 'YXZ')); this.water = 100 - this.cool * 50;
  }

  // Balloon: heat makes height; the wind does the rest.
  marrow(dt, inp) {
    this.heat = clamp(this.heat + (inp.power * 0.62 - inp.ease * 0.95 - (this.heat > 0 ? 0.075 : -0.07)) * dt, -0.85, 1); this.power += (inp.power - this.power) * ease(12, dt); const vt = this.heat * 8.5 / Math.sqrt(this.p.weight); this.w.y += (-(this.rollIn * 0.7 + this.yawIn * 0.5) - this.w.y) * ease(2, dt); this.fan = -this.pitchIn; const hd = Math.atan2(F.x, -F.z), k = ease(0.55, dt), f = 5.5 * this.fan; if (!this.ground || this.heat > 0.12) { this.vel.x += (this.air.x + Math.sin(hd) * f - this.vel.x) * k; this.vel.z += (this.air.z - Math.cos(hd) * f - this.vel.z) * k; this.vel.y += (vt + this.air.y * 0.5 - this.vel.y) * ease(0.85, dt); } const sway = Math.sin(this.time * 0.9) * 0.015; this.q.setFromEuler(E1.set(sway + clamp((this.vel.z * Math.cos(hd) - this.vel.x * Math.sin(hd) + this.air.x * Math.sin(hd) - this.air.z * Math.cos(hd)) * 0.012, -0.1, 0.1), -hd + this.w.y * dt, sway * 0.8, 'YXZ'));
  }

  contact(dt, was, inp) {
    const S = this.world.surface(this.pos.x, this.pos.y, this.pos.z, this.surf); this.agl = this.pos.y - S.h - this.stand; const soft = GEAR[this.kind];
    if (this.agl > 0.03) { if (this.agl > 0.35) this.rested = false; if (was && this.agl > 0.35) { this.ground = false; this.fire('takeoff'); } else if (was && this.kind !== 'damsel' && this.kind !== 'kettle' && this.kind !== 'marrow' && this.vel.y < 1) { this.pos.y -= Math.min(this.agl, 3 * dt); } if (!was || this.agl > 0.35) { const h = this.world.hit(this.pos, this.radius); if (h) this.crash(h); return; } }
    const vx = this.vel.x - S.vx, vz = this.vel.z - S.vz, vn = (this.vel.x - S.vx) * S.nx + (this.vel.y - S.vy) * S.ny + (this.vel.z - S.vz) * S.nz, sink = -vn, run = Math.hypot(vx, vz); this.axes(); const tilt = Math.acos(clamp(Up.x * S.nx + Up.y * S.ny + Up.z * S.nz, -1, 1)), steep = Math.acos(clamp(S.ny, -1, 1));
    if (!was) {
      const wet = S.kind === 'water', bad = S.kind === 'lava' ? 'lava' : wet && !FLOATS[this.kind] ? 'splash' : sink > soft[1] ? 'hard' : (this.kind === 'puddle' && (tilt > 0.62 || steep > 0.5)) ? 'wing' : (this.kind === 'gadabout' && this.chute < 0.6) ? 'hard' : steep > 0.95 ? 'hard' : null; if (bad) { this.crash(bad, sink); return; }
      this.ground = true; this.settle = 0; this.fire('touch', { sink, run, surface: S.kind, soft: 1 - sat((sink - soft[0] * 0.4) / (soft[1] - soft[0] * 0.4)), x: this.pos.x, z: this.pos.z });
    }
    if (this.agl < 0) this.pos.y = S.h + this.stand; if (sink > 0) { const b = sink > soft[0] ? 0.22 : 0; this.vel.x += S.nx * sink * (1 + b); this.vel.y += S.ny * sink * (1 + b); this.vel.z += S.nz * sink * (1 + b); }
    // Friction, steering and sitting level on whatever this is.
    const rel = T1.set(this.vel.x - S.vx, 0, this.vel.z - S.vz), sp = rel.length(), fr = this.kind === 'puddle' ? (S.kind === 'water' ? 0.9 + sp * 0.02 : 0.55) + inp.ease * 6.5 * sat(1.2 - this.throttle) : this.kind === 'marrow' ? 5 : this.kind === 'damsel' ? 7 : 11; const steerK = this.kind === 'puddle'; if (sp > 0.01) { const n = Math.max(0, sp - fr * dt); rel.multiplyScalar(n / sp); }
    if (steerK || this.kind === 'bellows' || this.kind === 'gadabout') {
      let hd = Math.atan2(F.x, -F.z); if (steerK) hd += (this.rollIn * 0.9 + this.yawIn * 0.9) * sat(sp / 5) * (1 - sat(sp / 60) * 0.6) * dt; if (steerK) { const f2 = rel.x * Math.sin(hd) - rel.z * Math.cos(hd), k = ease(3.5, dt); rel.x += (Math.sin(hd) * f2 - rel.x) * k; rel.z += (-Math.cos(hd) * f2 - rel.z) * k; } this.vel.x = rel.x + S.vx; this.vel.z = rel.z + S.vz; if (S.vy) this.vel.y = S.vy;
      const lift = steerK ? sat((this.airspeed - 15) / 9) : 0, nose = steerK ? (this.pitchIn > 0 ? this.pitchIn * 0.24 * lift : 0) + 0.03 : 0; T2.set(S.nx, S.ny, S.nz); q1.setFromUnitVectors(Y, T2); q2.setFromEuler(E1.set(nose, -hd, 0, 'YXZ')); q1.multiply(q2); this.q.slerp(q1, ease(9, dt)); this.w.set(0, 0, 0); if (steerK && nose > 0.08 && this.airspeed > this.cruiseLift()) { this.vel.y = Math.max(this.vel.y, 1.4); this.pos.y += 0.05; }
    } else { this.vel.x = rel.x + S.vx; this.vel.z = rel.z + S.vz; if (this.kind === 'marrow' && this.heat < 0.12) { this.vel.y = S.vy; if (this.heat < 0) this.heat = Math.min(0, this.heat + dt * 0.4); } if (S.vy && this.vel.y < S.vy) this.vel.y = S.vy; }
    if (rel.length() < 0.6 && this.vel.y < 1) { this.settle += dt; if (this.settle > 0.6 && !this.rested) { this.rested = true; this.fire('rest', { surface: S.kind, x: this.pos.x, y: this.pos.y, z: this.pos.z }); } } else { this.settle = 0; this.rested = false; }
    const h = this.world.hit(T1.copy(this.pos).setY(this.pos.y + 0.6), this.radius * 0.7); if (h && sp > 7) this.crash(h); else if (h) { this.vel.multiplyScalar(0.2); }
  }
  cruiseLift() { return 21.5 * Math.sqrt(this.p.weight); }

  crash(why, sink = 0) { if (this.crashed) return; const v = this.vel.length(); this.crashed = 1; this.crashT = 0; this.fire('crash', { why, speed: v, sink }); this.vel.multiplyScalar(why === 'splash' ? 0.25 : 0.35); this.vel.y = why === 'splash' || why === 'lava' ? 1.5 : Math.min(9, 4 + v * 0.1); if (why !== 'splash' && why !== 'lava' && this.agl > 0.5) { this.vel.x *= -0.8; this.vel.z *= -0.8; } this.w.set(2 + Math.random() * 3, Math.random() * 3 - 1.5, Math.random() * 4 - 2); this.power = this.throttle = 0; }
  tumble(dt) {
    this.crashT += dt; this.vel.y -= G * dt * 1.1; this.vel.multiplyScalar(1 - 0.5 * dt); this.pos.addScaledVector(this.vel, dt); const S = this.world.surface(this.pos.x, this.pos.y + 1, this.pos.z, this.surf), low = S.h + this.radius * 0.5; if (this.pos.y < low) { this.pos.y = low; this.vel.y = Math.abs(this.vel.y) * (S.kind === 'water' ? 0.05 : 0.36); this.vel.x *= 0.72; this.vel.z *= 0.72; this.w.multiplyScalar(0.72); } this.turn(dt); this.agl = this.pos.y - S.h;
  }

  /** Count loops, rolls and other showing-off. */
  stunts(dt) {
    if (this.ground || this.kind === 'marrow') { this.loopA = this.rollA = 0; return; } const turnY = this.w.x * dt, rollZ = this.w.z * dt; this.loopA = Math.abs(this.w.x) > 0.35 ? this.loopA + turnY : this.loopA * (1 - dt * 1.5); this.rollA = Math.abs(this.w.z) > 0.7 ? this.rollA + rollZ : this.rollA * (1 - dt * 2.5);
    if (this.kind === 'puddle') { if (Math.abs(this.loopA) > Math.PI * 1.9) { this.fire('stunt', { name: this.loopA > 0 ? 'Loop' : 'Outside loop', pts: this.loopA > 0 ? 250 : 500 }); this.loopA = 0; } if (Math.abs(this.rollA) > Math.PI * 1.9) { this.fire('stunt', { name: 'Barrel roll', pts: 150 }); this.rollA = 0; } }
  }
}
const E1 = new THREE.Euler();
E1.order = 'XYZ';
export { wrapPi };
