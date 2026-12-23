// An autopilot. It flies the club regulars, race rivals and "show me" demonstrations, using the same controls you have.
import * as THREE from '../vendor/three.module.min.js';
import { THERMALS } from './world.js';
import { clamp, wrapPi, sat, TAU } from './math.js';

const V3 = THREE.Vector3, d = new V3(), aim = new V3(), air = new V3();
const steer = (f, tx, tz, k = 1.5) => clamp(wrapPi(Math.atan2(tx - f.pos.x, -(tz - f.pos.z)) - Math.atan2(f.vel.x, -f.vel.z)) * k, -1, 1);
const ground = (w, x, z) => Math.max(0, w.terrain.at(x, z));

export class Brain {
  constructor(world, skill = 1) { this.w = world; this.skill = skill; this.reset(); }
  reset() { this.leg = 0; this.th = null; this.phase = null; this.t = 0; this.open = false; }
  /** goal: { p: Vector3, dir?: Vector3, r, land?: 'runway'|'spot'|'water', rot? (runway), hold? } */
  fly(f, goal, dt) {
    const o = { pitch: 0, roll: 0, yaw: 0, power: 0, ease: 0, act: false, smoke: false, look: false }; this.t += dt; if (!goal || f.crashed) return o; if (goal.key !== this.key) { this.key = goal.key; this.phase = null; this.th = null; } d.subVectors(goal.p, f.pos); this.flat = Math.hypot(d.x, d.z); this[f.kind](f, goal, o, dt); return o;
  }

  /** Look a few seconds ahead and pull up for hills. */
  floorAhead(f, secs = 5) { let h = 0; const sp = Math.hypot(f.vel.x, f.vel.z) || 1; for (let i = 1; i <= 5; i++) { const t = (i / 5) * secs; h = Math.max(h, ground(this.w, f.pos.x + f.vel.x * t, f.pos.z + f.vel.z * t) - f.vel.length() * t * 0.12 * 0 ); } return sp && h; }

  puddle(f, g, o) {
    const V = f.airspeed, climb = Math.asin(clamp(f.vel.y / Math.max(V, 8), -1, 1)); let want = 38, cl;
    if (f.ground && !(g.land && this.phase === 'final')) { o.power = 1; if (V > f.cruiseLift() + 1.5) o.pitch = 0.6; if (this.phase !== 'go') { this.phase = 'go'; this.h0 = f.headingNow; } o.roll = clamp(wrapPi(this.h0 - f.headingNow) * 3, -1, 1); return; }
    if (g.land) {
      const run = g.land === 'runway', rot = run ? this.end(f, g) : Math.atan2(g.p.x - (this.ax ??= f.pos.x), -(g.p.z - (this.az ??= f.pos.z))), L = run ? g.len * 0.36 : 60, dx = Math.sin(rot), dz = -Math.cos(rot), tx = g.p.x - dx * L, tz = g.p.z - dz * L, back = (f.pos.x - tx) * dx + (f.pos.z - tz) * dz, side = (f.pos.x - tx) * -dz + (f.pos.z - tz) * dx; const h0 = g.p.y + f.stand;
      if (this.phase !== 'final') { const ax = tx - dx * 760, az = tz - dz * 760; want = 34; if (Math.hypot(f.pos.x - ax, f.pos.z - az) < 190 || (back < -330 && Math.abs(side) < 45 && back > -1500)) this.phase = 'final'; o.roll = steer(f, ax, az); cl = clamp((h0 + 85 - f.pos.y) * 0.008, -0.2, 0.25); }
      else { const ahead = 190; o.roll = f.ground ? clamp(-side * 0.03 - wrapPi(f.headingNow - rot) * 2, -1, 1) : steer(f, tx + dx * (back + ahead), tz + dz * (back + ahead), 1.9); const gl = h0 + Math.max(0, -back) * 0.085, agl = f.agl; want = agl < 14 ? 23 : 28; cl = clamp((gl - f.pos.y) * 0.03 - 0.085, -0.17, 0.08); if (f.ground) { o.ease = 1; o.power = 0; return; } if (agl < 7) { cl = -0.022 - agl * 0.006; want = 18; } if (back > g.len * 0.6 && !f.ground && run) { this.phase = null; } }
    } else { this.via(f, g, 1.2); o.roll = steer(f, aim.x, aim.z, 1.8); cl = clamp(Math.atan2(aim.y - f.pos.y, Math.max(30, Math.hypot(aim.x - f.pos.x, aim.z - f.pos.z))), -0.6, 0.5); const fl = this.floorAhead(f, 4); if (f.pos.y < fl + 14 && this.flat > 160) cl = Math.max(cl, 0.35); if (cl > 0.12) want = 46; }
    o.pitch = clamp((cl - climb) * 3.4 + Math.abs(f.bank) * 0.16, -1, 1); const e = want - V; o.power = e > 0 ? sat(e * 0.3) : 0; o.ease = e < -1 ? sat(-e * 0.25) : 0;
  }
  end(f, g) { if (this.rw === undefined || this.rwk !== g.key) { this.rwk = g.key; const a = Math.sin(g.rot) * (g.p.x - f.pos.x) - Math.cos(g.rot) * (g.p.z - f.pos.z); this.rw = a > 0 ? g.rot : g.rot + Math.PI; } return this.rw; }
  /** Aim so as to pass through the hoop squarely. */
  via(f, g, k = 1) { aim.copy(g.p); if (g.dir) { const along = -(d.x * g.dir.x + d.y * g.dir.y + d.z * g.dir.z), dist = d.length(); if (along > 0 && dist < 420) aim.addScaledVector(g.dir, -0); aim.addScaledVector(g.dir, -Math.min(dist * 0.42 * k, 260) * (along > 0 ? 1.6 : 1)); if (dist < 45) aim.copy(g.p).addScaledVector(g.dir, 30); } }

  bellows(f, g, o) {
    const land = !!g.land, need = land ? g.p.y + 26 + this.flat / 6.2 : g.p.y + 4 + this.flat / 6.2; let want = 0; this.w.air(f.pos, air);
    if (this.th && f.pos.y > need + (land ? 30 : 34)) this.th = null; if (!this.th && f.pos.y < need - 6 && !(land && this.flat < 220)) this.th = this.lift(f);
    if (this.th) { const [x, z, R] = this.th, dx = f.pos.x - x - this.drift(this.th, f.pos.y)[0], dz = f.pos.z - z - this.drift(this.th, f.pos.y)[1], D = Math.hypot(dx, dz); if (D > R * 1.5) o.roll = steer(f, f.pos.x - dx, f.pos.z - dz, 1.4); else { const tang = Math.atan2(dx, -dz) + Math.PI / 2, e = wrapPi(tang + clamp((D - R * 0.3) * 0.03, -0.9, 0.9) - Math.atan2(f.vel.x, -f.vel.z)); o.roll = clamp(e * 1.4 + 0.55, -0.15, 0.95); } return; }
    if (land) { const h = f.pos.y - g.p.y - f.stand; if (this.flat < 55 && h > 16) { o.roll = 0.62; } else if (h > 14 && this.flat < h * 4 && this.flat < 130) { const c = Math.atan2(f.pos.x - g.p.x, -(f.pos.z - g.p.z)); o.roll = clamp(wrapPi(c + Math.PI / 2 + clamp((this.flat - 60) * 0.02, -0.8, 0.8) - Math.atan2(f.vel.x, -f.vel.z)) * 1.3, -1, 1); } else o.roll = steer(f, g.p.x, g.p.z, 1.6); if (h < 3.4) o.ease = 1; else if (h < 60 && this.flat < h * 5) o.ease = 0.45; return; }
    this.via(f, g, 0.7); want = steer(f, aim.x, aim.z, 1.5); o.roll = want; if (f.pos.y > g.p.y + this.flat / 5 + 6 && !g.up) o.ease = 0.75; if (f.pos.y > need + 40) o.pitch = -0.7;
  }
  drift(t, y) { const W = this.w.atmos, k = sat((y - 20) / t[4]) * t[4] / 9, a = W.windDir, s = W.weather.wind; return [Math.cos(a) * s * k, Math.sin(a) * s * k]; }
  lift(f) { let b = null, B = 1e9; for (const t of THERMALS) { const D = Math.hypot(t[0] - f.pos.x, t[1] - f.pos.z), reach = (f.pos.y - ground(this.w, t[0], t[1]) - 25) * 6.5; if (D < reach && D - t[3] * 60 < B) { B = D - t[3] * 60; b = t; } } return b; }

  hover(f, g, o, top) { // Shared by the kettle and the damselfly: come to a point and stop there, or sweep through a hoop.
    const land = !!g.land, h = f.pos.y - g.p.y; let y = g.p.y, sp; const over = Math.max(ground(this.w, f.pos.x + f.vel.x * 2, f.pos.z + f.vel.z * 2), ground(this.w, f.pos.x, f.pos.z)) + 9; if (land) { y = this.flat > 5 ? g.p.y + Math.min(22, 7 + this.flat * 0.35) : g.p.y - 4; sp = Math.min(top, this.flat * 0.32); } else if (g.hold || g.stay) { sp = Math.min(top, this.flat * 0.3); } else { this.via(f, g, 0.35); y = aim.y; sp = Math.max(top * 0.5, Math.min(top, this.flat * 0.4)); } if (this.flat > 30 && !g.low) y = Math.max(y, over); return { y, sp, h, tx: g.dir && !land ? aim.x : g.p.x, tz: g.dir && !land ? aim.z : g.p.z };
  }
  kettle(f, g, o) {
    if (this.w.time && f.water < 16 && !(g.land && this.flat < 60)) this.dry = true; if (f.water > 90) this.dry = false; const q = this.dry ? this.sea(f) : null; if (q) g = { p: q, stay: true, low: true, key: g.key }, d.subVectors(q, f.pos), (this.flat = Math.hypot(d.x, d.z)); const k = this.hover(f, g, o, 17); if (q) k.y = this.flat < 14 ? q.y - 3 : Math.max(q.y + 8, ground(this.w, f.pos.x + f.vel.x * 2, f.pos.z + f.vel.z * 2) + 9);
    const dx = k.tx - f.pos.x, dz = k.tz - f.pos.z, D = Math.hypot(dx, dz) || 1, wx = (dx / D) * k.sp - f.vel.x, wz = (dz / D) * k.sp - f.vel.z, hd = f.headingNow, fw = wx * Math.sin(hd) - wz * Math.cos(hd), sd = wx * Math.cos(hd) + wz * Math.sin(hd); o.pitch = clamp(-fw * 0.16, -0.85, 0.85); o.roll = D > 12 ? clamp(wrapPi(Math.atan2(dx, -dz) - hd) * 0.9, -1, 1) : clamp(sd * 0.14, -0.6, 0.6); if (D <= 12) o.yaw = clamp(-o.roll * 0.65, -1, 1); const vy = g.land && this.flat < 5 ? (f.agl > 8 ? -4 : f.agl > 2.5 ? -2 : -1.3) : clamp((k.y - f.pos.y) * 0.8, -7, 11), e = vy - f.vel.y; if (f.ground && g.land && this.flat < 6) return; o.power = sat((9.81 + e * 3.4) / 17.8); if (q && f.surf.kind === 'water' && f.agl < 0.4) o.power = f.water > 90 ? 1 : 0.3;
  }
  sea(f) { let b = null, B = 1e9; for (let i = 0; i < 16; i++) for (const r of [30, 80, 150, 260, 420, 700]) { const a = (i / 16) * TAU, x = f.pos.x + Math.cos(a) * r, z = f.pos.z + Math.sin(a) * r; if (this.w.terrain.at(x, z) < -1.2 && r < B && !this.w.solids.blocked(x, z, 4)) { B = r; b = new V3(x, 0.9, z); } } if (this.seaAt && this.seaAt.distanceTo(f.pos) < 500) return this.seaAt; return (this.seaAt = b); }
  damsel(f, g, o) { const k = this.hover(f, g, o, 24), e = wrapPi(Math.atan2(k.tx - f.pos.x, -(k.tz - f.pos.z)) - f.headingNow), D = Math.hypot(k.tx - f.pos.x, k.tz - f.pos.z); o.roll = D > 4 ? clamp(e * 1.6, -1, 1) : 0; o.pitch = -clamp((k.sp / 28) * sat(1.35 - Math.abs(e)), 0, 1); if (Math.abs(e) > 1.2) o.pitch = 0.25; const vy = clamp((k.y - f.pos.y) * 0.9, -7, 9.5); if (vy > 0) o.power = sat(vy / 9.5); else o.ease = sat(-vy / 9.5); if (g.land && this.flat < 5) { o.power = 0; o.ease = f.agl > 6 ? 0.6 : 0.24; o.pitch = 0; } }

  gadabout(f, g, o) {
    const land = !!g.land, h = f.pos.y - g.p.y;
    if (land) { if (!f.chuteOn && (f.agl < 130 || (h < 190 && this.flat < 260) || this.flat < h * 1.1 && h < 260)) o.act = true; if (f.chuteOn) { const e = steer(f, g.p.x, g.p.z, 1.5); if (h > 24 && this.flat < h * 2.6) { const c = Math.atan2(f.pos.x - g.p.x, -(f.pos.z - g.p.z)); o.roll = clamp(wrapPi(c + Math.PI / 2 + clamp((this.flat - 42) * 0.03, -0.9, 0.9) - Math.atan2(f.vel.x, -f.vel.z)) * 1.3, -1, 1); o.ease = this.flat < h * 1.4 ? 0.2 : 0; } else { o.roll = e; } if (h - f.stand < 4.4) { o.ease = 1; o.roll *= 0.3; } return; } }
    this.via(f, g, 0.45); if (land) aim.copy(g.p).setY(g.p.y + 150); o.roll = steer(f, aim.x, aim.z, 1.7); const D = Math.hypot(aim.x - f.pos.x, aim.z - f.pos.z), want = Math.atan2(aim.y - f.pos.y, Math.max(25, D)), cl = Math.asin(clamp(f.vel.y / Math.max(f.airspeed, 10), -1, 1)); const e = want - cl; o.pitch = clamp(e * 2.6, -1, 1); if (want < -0.62) o.power = 1; if (want > -0.24) o.ease = sat((want + 0.24) * 5);
  }
  marrow(f, g, o) { const land = !!g.land, hd = f.headingNow, e = wrapPi(Math.atan2(d.x, -d.z) - hd), ex = d.x - f.vel.x * 5, ez = d.z - f.vel.z * 5, want = Math.atan2(ex, -ez); o.roll = clamp(wrapPi(want - hd) * 1.5, -1, 1); if (Math.hypot(ex, ez) > (land ? 3 : 2) && Math.abs(wrapPi(want - hd)) < 0.8) o.pitch = -sat(Math.hypot(ex, ez) * 0.12); let y = land ? (this.flat > g.r * 0.45 ? g.p.y + clamp(this.flat * 0.3, 12, 60) : g.p.y - 1) : g.p.y; const fl = Math.max(ground(this.w, f.pos.x + f.vel.x * 9, f.pos.z + f.vel.z * 9), ground(this.w, f.pos.x, f.pos.z)) + 16; if (!land || this.flat > g.r) y = Math.max(y, fl); const vy = clamp((y - f.pos.y) * 0.16, land && f.agl < 14 ? -1.8 : -5, 6), er = vy - f.vel.y - f.heat * 1.2; if (er > 0.35) o.power = 1; else if (er < -0.8 && (f.heat > 0.05 || vy < -1.2) && f.heat > -0.35) o.ease = 1; if (land && f.agl < 0.6 && this.flat < g.r) { o.power = 0; o.ease = 0.4; o.pitch = 0; } if (e > 9) o.power = 0; }
}

/** Club regulars out for a fly: smooth closed tours, drawn as aircraft without the cost of flying them. */
export class Tour {
  constructor(world, shade, pts, speed, phase = 0) { this.shade = shade; this.curve = new THREE.CatmullRomCurve3(pts.map(([x, z, h]) => new V3(x, Math.max(0, world.terrain.at(x, z)) + h, z)), true, 'centripetal'); this.len = this.curve.getLength(); this.speed = speed; this.t = phase * this.len; this.q = new THREE.Quaternion(); this.bank = 0; this.world = world; this.n = 0; }
  update(dt, now) { this.t = (this.t + this.speed * dt) % this.len; const u = this.t / this.len, p = this.curve.getPointAt(u), a = this.curve.getTangentAt(u), b = this.curve.getTangentAt((u + 30 / this.len) % 1), turn = wrapPi(Math.atan2(b.x, -b.z) - Math.atan2(a.x, -a.z)); const g = Math.max(0, this.world.terrain.at(p.x, p.z)) + 12; if (p.y < g) p.y = g; this.bank += (clamp(turn * this.speed * 0.045, -0.95, 0.95) - this.bank) * Math.min(1, dt * 2); const hd = Math.atan2(a.x, -a.z); this.q.setFromEuler(new THREE.Euler(Math.asin(clamp(a.y, -1, 1)) + 0.05, -hd, -this.bank, 'YXZ')); this.shade.push(now, { s: [p.x, p.y, p.z, this.q.x, this.q.y, this.q.z, this.q.w, a.x * this.speed, a.y * this.speed, a.z * this.speed], c: [0, this.bank, 0.6, 0, 0], g: Math.sin(this.t * 0.004) > 0.72 ? 1 : 0 }); this.shade.at(now, dt); }
}
