// An autopilot. It flies the club regulars, race rivals and "show me" demonstrations, using the same controls you have.
import * as THREE from '../vendor/three.module.min.js';
import { THERMALS, U } from './world.js';
import { clamp, wrapPi, sat, TAU } from './math.js';

const V3 = THREE.Vector3, d = new V3(), aim = new V3(), air = new V3(), aim2 = new V3();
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

  /** Is there a tree or a wall where we are about to be? Checked a few times a second. */
  wall(f, secs, r) { this.look = (this.look || 0) + 1; if (this.look % 8 === 1) { this.seen = false; for (let i = 1; i <= 4 && !this.seen; i++) { aim2.copy(f.pos).addScaledVector(f.vel, (i / 4) * secs); if (this.w.hit(aim2, r)) this.seen = true; } } return this.seen; }

  puddle(f, g, o) {
    const V = f.airspeed, climb = Math.asin(clamp(f.vel.y / Math.max(V, 8), -1, 1)); let want = 38, cl;
    if (f.ground && !(g.land && this.phase === 'final')) { o.power = 1; if (V > f.cruiseLift() + 1.5) o.pitch = 0.6; if (this.phase !== 'go') { this.phase = 'go'; this.h0 = f.headingNow; } o.roll = clamp(wrapPi(this.h0 - f.headingNow) * 3, -1, 1); return; }
    if (g.land) {
      const run = g.land === 'runway', rot = run ? this.end(f, g) : Math.atan2(g.p.x - (this.ax ??= f.pos.x), -(g.p.z - (this.az ??= f.pos.z))), L = run ? g.len * 0.36 : 60, dx = Math.sin(rot), dz = -Math.cos(rot), tx = g.p.x - dx * L, tz = g.p.z - dz * L, back = (f.pos.x - tx) * dx + (f.pos.z - tz) * dz, side = (f.pos.x - tx) * -dz + (f.pos.z - tz) * dx; const h0 = g.p.y + f.stand;
      if (this.phase !== 'final') { const ax = tx - dx * 760, az = tz - dz * 760; want = 34; if (Math.hypot(f.pos.x - ax, f.pos.z - az) < 190 || (back < -330 && Math.abs(side) < 45 && back > -1500)) this.phase = 'final'; o.roll = steer(f, ax, az); const top = Math.max(h0 + 85, this.floorAhead(f, 9) + 34); cl = clamp((top - f.pos.y) * 0.012, -0.2, 0.42); if (cl > 0.15) want = 46; if (this.wall(f, 2.4, 4.5)) cl = 0.42; }
      else { const ahead = 190; o.roll = f.ground ? clamp(-side * 0.03 - wrapPi(f.headingNow - rot) * 2, -1, 1) : steer(f, tx + dx * (back + ahead), tz + dz * (back + ahead), 1.9); const gl = h0 + Math.max(0, -back) * 0.085, agl = f.agl; want = agl < 14 ? 23 : 28; cl = clamp((gl - f.pos.y) * 0.03 - 0.085, -0.17, 0.08); if (f.ground) { o.ease = 1; o.power = 0; return; } if (agl < 7) { cl = -0.022 - agl * 0.006; want = 18; } if (back > g.len * 0.6 && !f.ground && run) { this.phase = null; } }
    } else { this.via(f, g, 1.2); if (g.track) this.follow(f, g, 62); o.roll = steer(f, aim.x, aim.z, 1.8); cl = clamp(Math.atan2(aim.y - f.pos.y, Math.max(30, Math.hypot(aim.x - f.pos.x, aim.z - f.pos.z))), -0.6, 0.5); const fl = this.floorAhead(f, 4); if (f.pos.y < fl + 14 && this.flat > 160) cl = Math.max(cl, 0.35); if (this.wall(f, 2.4, 4.5) && this.flat > 60) cl = Math.max(cl, 0.42); const off = Math.abs(wrapPi(Math.atan2(aim.x - f.pos.x, -(aim.z - f.pos.z)) - Math.atan2(f.vel.x, -f.vel.z))); if ((off > 0.7 && !g.tricks) || g.track) want = 29; if (cl > 0.12) want = 46; }
    o.pitch = clamp((cl - climb) * 3.4 + Math.abs(f.bank) * 0.16, -1, 1); const e = want - V; o.power = e > 0 ? sat(e * 0.3) : 0; o.ease = e < -1 ? sat(-e * 0.25) : 0;
  }
  /** Which end of the runway to come in from: the nearer one, unless there is a hill in the way. */
  end(f, g) { if (this.rw === undefined || this.rwk !== g.key) { this.rwk = g.key; let B = 1e9; for (const rot of [g.rot, g.rot + Math.PI]) { const dx = Math.sin(rot), dz = -Math.cos(rot); let hill = 0; for (let k = 1; k <= 12; k++) { const D = g.len / 2 + k * 70; hill = Math.max(hill, ground(this.w, g.p.x - dx * D, g.p.z - dz * D) - g.p.y - D * 0.05); } const S = Math.hypot(g.p.x - dx * 900 - f.pos.x, g.p.z - dz * 900 - f.pos.z) + Math.max(0, hill) * 40; if (S < B) { B = S; this.rw = rot; } } } return this.rw; }
  /** Aim so as to pass through the hoop squarely. */
  via(f, g, k = 1) { aim.copy(g.p); if (g.dir) { const along = -(d.x * g.dir.x + d.y * g.dir.y + d.z * g.dir.z), dist = d.length(); if (along > 0 && dist < 420) aim.addScaledVector(g.dir, -0); aim.addScaledVector(g.dir, -Math.min(dist * 0.42 * k, 260) * (along > 0 ? 1.6 : 1)); if (dist < 45) aim.copy(g.p).addScaledVector(g.dir, 30); } }

  /** Keep to a surveyed line, such as the floor of a canyon. */
  follow(f, g, ahead) { const T = g.track; let i = this.at ?? 0, b = i, B = 1e9; for (let k = Math.max(0, i - 3); k < Math.min(T.length, i + 14); k++) { const D = Math.hypot(T[k][0] - f.pos.x, T[k][1] - f.pos.z); if (D < B) { B = D; b = k; } } if (B > 400) { for (let k = 0; k < T.length; k++) { const D = Math.hypot(T[k][0] - f.pos.x, T[k][1] - f.pos.z); if (D < B) { B = D; b = k; } } } this.at = b; let run = 0; while (b < T.length - 1 && run < ahead) { run += Math.hypot(T[b + 1][0] - T[b][0], T[b + 1][1] - T[b][1]); b++; } aim.set(T[b][0], g.p.y, T[b][1]); }

  /** Land a canopy on a spot: lose height beside it, then come straight in, using the brakes to choose how steeply. */
  glide(f, g, o, V0, s0, V1, s1) {
    const h = f.pos.y - g.p.y - f.stand; this.w.air(f.pos, air); const F = Math.max(this.flat, 1), ux = d.x / F, uz = d.z / F, tail = air.x * ux + air.z * uz, r0 = (Math.max(h - 1, 0) / Math.max(0.8, s0 - air.y)) * Math.max(3, V0 + tail), r1 = (Math.max(h - 1, 0) / Math.max(1, s1 - air.y)) * Math.max(2, V1 + tail);
    if (this.phase !== 'in' && (r1 < F * 1.08 || h < 9 || (f.kind === 'gadabout' && h < 30 && F < 24))) this.phase = 'in'; if (this.phase === 'in' && h > 30 && r1 > F * 2.6) this.phase = null;
    if (this.phase === 'in' && F < (this.loopy ? 40 : 24) && h > 9) { if (f.kind === 'gadabout') { this.loopy = true; o.ease = 0.45; } o.roll = clamp(wrapPi(Math.atan2(f.pos.x - g.p.x, -(f.pos.z - g.p.z)) + Math.PI / 2 + clamp((F - 9) * 0.05, -0.5, 0.9) - Math.atan2(f.vel.x, -f.vel.z)) * 1.2 + 0.6, 0.2, 1); } else if (this.phase === 'in') { this.loopy = false; o.roll = steer(f, g.p.x, g.p.z, 1.7); o.ease = clamp((r0 / F - 1.05) * 1.3, 0, 0.9); if (h < 12) o.roll = clamp(o.roll, -0.4, 0.4); } else { const W = Math.hypot(air.x, air.z) || 1, cx = g.p.x + (air.x / W) * 34, cz = g.p.z + (air.z / W) * 34, x = f.pos.x - cx, z = f.pos.z - cz, D = Math.hypot(x, z); if (D > 95) o.roll = steer(f, cx, cz, 1.5); else o.roll = clamp(wrapPi(Math.atan2(x, -z) + Math.PI / 2 + clamp((D - 42) * 0.025, -0.8, 0.8) - Math.atan2(f.vel.x, -f.vel.z)) * 1.3 + 0.3, -1, 1); if (h > 110) { if (D < 70) { o.roll = 0.9; o.ease = 0; } } else if (r0 > F * 6) o.ease = 0.5; }
    if (h < 3.2) { o.ease = 1; o.roll *= 0.4; }
  }
  bellows(f, g, o) {
    const land = !!g.land, need = land ? g.p.y + 12 + this.flat / 7.4 : g.p.y + this.flat / 7.4; let want = 0; this.w.air(f.pos, air);
    if (this.th && (f.pos.y > need + (land ? 30 : 34) || (f.pos.y > this.th[4] * 0.84 && need > this.th[4] * 0.84))) this.th = null; if (!this.th && f.pos.y < need - 12 && !(land && this.flat < 220)) this.th = this.lift(f, need);
    if (this.th) { const [x, z, R] = this.th, dx = f.pos.x - x - this.drift(this.th, f.pos.y)[0], dz = f.pos.z - z - this.drift(this.th, f.pos.y)[1], D = Math.hypot(dx, dz); if (D > R * 1.5) o.roll = steer(f, f.pos.x - dx, f.pos.z - dz, 1.4); else { const tang = Math.atan2(dx, -dz) + Math.PI / 2, e = wrapPi(tang + clamp((D - R * 0.3) * 0.03, -0.9, 0.9) - Math.atan2(f.vel.x, -f.vel.z)); o.roll = clamp(e * 1.4 + 0.55, -0.15, 0.95); } return; }
    if (land) { this.glide(f, g, o, 15, 1.7, 11, 2.0); return; }
    if (this.floorAhead(f, 5) > f.pos.y - 9) { const hd = Math.atan2(f.vel.x, -f.vel.z), at = (a) => ground(this.w, f.pos.x + Math.sin(hd + a) * 70, f.pos.z - Math.cos(hd + a) * 70); o.roll = at(0.9) < at(-0.9) ? 0.9 : -0.9; return; }
    if (g.sight) { if (this.flat < 130) this.out = true; if (this.flat > 330) this.out = false; if (this.out) { o.roll = steer(f, f.pos.x - d.x, f.pos.z - d.z, 1.4); return; } o.roll = steer(f, g.p.x, g.p.z, 1.5); if (f.pos.y > g.p.y + this.flat / 4) o.ease = 0.6; return; }
    const spare = f.pos.y - g.p.y - this.flat / 7.6; if (!g.dir && !g.up) { const e = wrapPi(Math.atan2(d.x, -d.z) - Math.atan2(f.vel.x, -f.vel.z)); if (spare > 16) { this.wide = false; if (this.flat < 150) { o.roll = 0.7; o.ease = 0.3; return; } } else if (this.flat < 42 && Math.abs(e) > 0.7) this.wide = true; if (this.flat > 75) this.wide = false; if (this.wide) return; }
    this.via(f, g, 0.7); want = steer(f, aim.x, aim.z, 1.5); o.roll = want; if (f.pos.y > g.p.y + this.flat / 5 + 6 && !g.up) o.ease = 0.75; if (f.pos.y > need + 40) o.pitch = -0.7;
  }
  /** Thermals lean with the wind. */
  drift(t, y) { const W = U.uWind.value, k = clamp(y - 20, 0, t[4]) / 18; return [W.x * k, W.y * k]; }
  /** The best thermal within reach: near, strong, and tall enough to be worth the trip. */
  lift(f) { let b = null, B = 1e9; for (const t of THERMALS) { if (t[4] * 0.8 < f.pos.y + 20) continue; const D = Math.hypot(t[0] - f.pos.x, t[1] - f.pos.z), reach = (f.pos.y - ground(this.w, t[0], t[1]) - 25) * 6.5, S = D - t[3] * 60 - (t[4] - f.pos.y) * 0.6; if (D < reach && S < B) { B = S; b = t; } } return b; }

  hover(f, g, o, top) { // Shared by the kettle and the damselfly: come to a point and stop there, or sweep through a hoop.
    const land = !!g.land, h = f.pos.y - g.p.y; let y = g.p.y, sp; const gnd = Math.max(ground(this.w, f.pos.x + f.vel.x * 2, f.pos.z + f.vel.z * 2), ground(this.w, f.pos.x, f.pos.z)), over = gnd + (this.flat < 30 || g.low || gnd < 2 ? 5 : 13); if (land) { const near = Math.max(7, g.r * 0.6); this.set = this.flat < (this.set ? near * 1.5 : near); y = !this.set ? g.p.y + Math.min(22, 7 + this.flat * 0.35) : g.p.y - 4; sp = Math.min(top, this.flat * 0.32); } else if (g.hold || g.stay) { sp = Math.min(top, this.flat * 0.3); } else { this.axis(g); y = aim.y; sp = clamp(Math.hypot(aim.x - f.pos.x, aim.z - f.pos.z) * 0.42, top * 0.32, top); } if (this.flat > (land ? 9 : 5)) y = Math.max(y, over); if (g.face && this.flat < 45) sp = Math.min(sp, 7); if (land && !this.set && g.p.y > gnd + 25 && h < 5 && this.flat < 60 && this.flat > 4) { y = g.p.y + 12; sp = this.flat < 36 ? -5 : 0; } else if (this.wall(f, 1.7, 3.2)) { y = Math.max(y, f.pos.y + 9); sp *= 0.55; } return { y, sp, h, tx: g.dir && !land ? aim.x : g.p.x, tz: g.dir && !land ? aim.z : g.p.z };
  }
  /** Slow craft line up on the hoop's axis, then go through; if they have overshot they go round again. */
  axis(g) { aim.copy(g.p); if (!g.dir) return; const s = d.dot(g.dir), off = Math.sqrt(Math.max(0, d.lengthSq() - s * s)); if (s < -1) aim.addScaledVector(g.dir, -26); else if (off > g.r * 0.4 + 1) aim.addScaledVector(g.dir, -Math.min(s, off * 0.9 + 4)); else aim.addScaledVector(g.dir, 20); }
  kettle(f, g, o) {
    if (this.w.time && f.water < 16 && !(g.land && this.flat < 60)) this.dry = true; if (f.water > 90) this.dry = false; const q = this.dry ? this.sea(f) : null; if (q) g = { p: q, stay: true, low: true, key: g.key }, d.subVectors(q, f.pos), (this.flat = Math.hypot(d.x, d.z)); const k = this.hover(f, g, o, 17); if (q) k.y = this.flat < 14 ? q.y - 3 : Math.max(q.y + 8, ground(this.w, f.pos.x + f.vel.x * 2, f.pos.z + f.vel.z * 2) + 9);
    const dx = k.tx - f.pos.x, dz = k.tz - f.pos.z, D = Math.hypot(dx, dz) || 1, wx = (dx / D) * k.sp - f.vel.x, wz = (dz / D) * k.sp - f.vel.z, hd = f.headingNow, fw = wx * Math.sin(hd) - wz * Math.cos(hd), sd = wx * Math.cos(hd) + wz * Math.sin(hd); o.pitch = clamp(-fw * 0.16, -0.85, 0.85); o.roll = D > 12 ? clamp(wrapPi(Math.atan2(dx, -dz) - hd) * 0.9, -1, 1) : clamp(sd * 0.14, -0.6, 0.6); if (D <= 12) o.yaw = clamp(g.face ? (wrapPi(Math.atan2(g.face.x - f.pos.x, -(g.face.z - f.pos.z)) - hd) * 2 - o.roll * 1.25) / 1.9 : -o.roll * 0.65, -1, 1); const vy = g.land && this.set ? (f.agl > 8 ? -4 : f.agl > 2.5 ? -2 : -1.3) : clamp((k.y - f.pos.y) * 0.8, -7, 11), e = vy - f.vel.y; if (f.ground && g.land && this.set) return; o.power = sat((9.81 + e * 3.4) / 17.8); if (q && f.surf.kind === 'water' && f.agl < 0.4) o.power = f.water > 90 ? 1 : 0.3;
  }
  sea(f) { let b = null, B = 1e9; for (let i = 0; i < 16; i++) for (const r of [30, 80, 150, 260, 420, 700]) { const a = (i / 16) * TAU, x = f.pos.x + Math.cos(a) * r, z = f.pos.z + Math.sin(a) * r; if (this.w.terrain.at(x, z) < -1.2 && r < B && !this.w.solids.blocked(x, z, 4)) { B = r; b = new V3(x, 0.9, z); } } if (this.seaAt && this.seaAt.distanceTo(f.pos) < 500) return this.seaAt; return (this.seaAt = b); }
  damsel(f, g, o) { const k = this.hover(f, g, o, 24), e = wrapPi(Math.atan2(k.tx - f.pos.x, -(k.tz - f.pos.z)) - f.headingNow), D = Math.hypot(k.tx - f.pos.x, k.tz - f.pos.z); o.roll = D > 4 ? clamp(e * 1.6, -1, 1) : 0; o.pitch = -clamp((k.sp / 28) * sat(1.35 - Math.abs(e)), 0, 1); if (Math.abs(e) > 1.2) o.pitch = 0.25; const vy = clamp((k.y - f.pos.y) * 0.9, -7, 9.5); if (vy > 0) o.power = sat(vy / 9.5); else o.ease = sat(-vy / 9.5); if (g.land && this.set) { o.power = 0; o.ease = f.agl > 6 ? 0.6 : 0.24; o.pitch = 0; } }

  gadabout(f, g, o) {
    const land = !!g.land, h = f.pos.y - g.p.y;
    if (land) { if (!f.chuteOn && (f.agl < 95 || (h < 150 && this.flat < 240))) o.act = true; if (f.chuteOn) { this.glide(f, g, o, 12.5, 3.2, 9.5, 2.75); return; } }
    this.via(f, g, 0.22); if (land) aim.copy(g.p).setY(g.p.y + 150); o.roll = steer(f, aim.x, aim.z, land ? 1.7 : 3); const D = Math.hypot(aim.x - f.pos.x, aim.z - f.pos.z), want = Math.atan2(aim.y - f.pos.y, Math.max(25, D)), cl = Math.asin(clamp(f.vel.y / Math.max(f.airspeed, 10), -1, 1)); const e = want - cl; o.pitch = clamp(e * 6 - 0.12, -1, 1); if (want < -0.4 || e < -0.1) o.power = 1; if (want > -0.24) o.ease = sat((want + 0.24) * 5);
  }
  marrow(f, g, o) { const land = !!g.land, hd = f.headingNow, e = wrapPi(Math.atan2(d.x, -d.z) - hd), ex = d.x - f.vel.x * 5, ez = d.z - f.vel.z * 5, want = Math.atan2(ex, -ez); o.roll = clamp(wrapPi(want - hd) * 1.5, -1, 1); if (Math.hypot(ex, ez) > (land ? 3 : 2) && Math.abs(wrapPi(want - hd)) < 0.8) o.pitch = -sat(Math.hypot(ex, ez) * 0.12); let y = land ? (this.flat > g.r * 0.45 ? g.p.y + clamp(this.flat * 0.3, 12, 60) : g.p.y - 1) : g.p.y; const fl = Math.max(ground(this.w, f.pos.x + f.vel.x * 9, f.pos.z + f.vel.z * 9), ground(this.w, f.pos.x, f.pos.z)) + 16; if (!land || this.flat > g.r) y = Math.max(y, fl); const down = land && this.flat < g.r && f.agl < 16, vy = down ? (f.agl > 4 ? -1.9 : -1.3) : clamp((y - f.pos.y) * 0.16, -5, 6), er = vy - f.vel.y - f.heat * 1.2; if (down) { o.ease = f.vel.y > vy + 0.15 && f.heat > -0.4 ? 0.7 : 0; o.power = f.vel.y < vy - 0.5 ? 0.6 : 0; if (f.agl < 0.6) { o.ease = 0.4; o.power = 0; } if (this.flat < g.r * 0.4) o.pitch = clamp(o.pitch, -0.5, 0); return; } if (er > 0.35) o.power = 1; else if (er < -0.8 && (f.heat > 0.05 || vy < -1.2) && f.heat > -0.35) o.ease = 1; if (land && f.agl < 0.6 && this.flat < g.r) { o.power = 0; o.ease = 0.4; o.pitch = 0; } if (e > 9) o.power = 0; }
}

/** Club regulars out for a fly: smooth closed tours, drawn as aircraft without the cost of flying them. */
export class Tour {
  constructor(world, shade, pts, speed, phase = 0) { this.shade = shade; this.curve = new THREE.CatmullRomCurve3(pts.map(([x, z, h]) => new V3(x, Math.max(0, world.terrain.at(x, z)) + h, z)), true, 'centripetal'); this.len = this.curve.getLength(); this.speed = speed; this.t = phase * this.len; this.q = new THREE.Quaternion(); this.bank = 0; this.world = world; this.n = 0; }
  update(dt, now) { this.t = (this.t + this.speed * dt) % this.len; const u = this.t / this.len, p = this.curve.getPointAt(u), a = this.curve.getTangentAt(u), b = this.curve.getTangentAt((u + 30 / this.len) % 1), turn = wrapPi(Math.atan2(b.x, -b.z) - Math.atan2(a.x, -a.z)); const g = Math.max(0, this.world.terrain.at(p.x, p.z)) + 12; if (p.y < g) p.y = g; this.bank += (clamp(turn * this.speed * 0.045, -0.95, 0.95) - this.bank) * Math.min(1, dt * 2); const hd = Math.atan2(a.x, -a.z); this.q.setFromEuler(new THREE.Euler(Math.asin(clamp(a.y, -1, 1)) + 0.05, -hd, -this.bank, 'YXZ')); this.shade.push(now, { s: [p.x, p.y, p.z, this.q.x, this.q.y, this.q.z, this.q.w, a.x * this.speed, a.y * this.speed, a.z * this.speed], c: [0, this.bank, 0.6, 0, 0], g: Math.sin(this.t * 0.004) > 0.72 ? 1 : 0 }); this.shade.at(now, dt); }
}
