// Cameras that behave like a friend in the next aeroplane.
import * as THREE from '../vendor/three.module.min.js';
import { clamp, ease, lerp, sat, smooth, noise } from './math.js';

const V3 = THREE.Vector3, UP = new V3(0, 1, 0), a = new V3(), b = new V3(), d = new V3(), q = new THREE.Quaternion(), m = new THREE.Matrix4();
export const VIEWS = [['chase', 'Chase'], ['close', 'Close'], ['seat', 'Pilot’s eye'], ['drift', 'Wandering']];

export class Rig {
  constructor(world) { this.world = world; this.cam = new THREE.PerspectiveCamera(60, 1.6, 0.35, 15000); this.view = 0; this.dir = new V3(0, 0, -1); this.pos = new V3(); this.look = new V3(); this.up = new V3(0, 1, 0); this.fov = 60; this.snap = true; this.shake = 0; this.orbitX = this.orbitY = 0; this.hold = 0; this.spot = null; this.back = 0; this.reduced = matchMedia('(prefers-reduced-motion: reduce)').matches; this.roll = 0; }
  next() { this.view = (this.view + 1) % VIEWS.length; this.snap = true; this.spot = null; return VIEWS[this.view][1]; }
  aspect(w, h) { this.cam.aspect = w / h; }
  drag(dx, dy) { this.orbitX -= dx * 0.005; this.orbitY = clamp(this.orbitY + dy * 0.004, -0.9, 1.1); this.hold = 1.6; }

  /** craft: Craft, pos/quat: drawn pose, f: Flight, look: hold to look back */
  update(dt, craft, pos, quat, f, look, rough = 0) {
    const cam = this.cam, mode = VIEWS[this.view][0], kind = craft.kind, v = f.vel, sp = v.length(), fwd = a.set(0, 0, -1).applyQuaternion(quat); let [D, H] = craft.camera; if (mode === 'close') { D *= 0.6; H *= 0.62; }
    // Which way is "behind"? Mostly along the flight path, partly along the nose.
    const flat = kind === 'kettle' || kind === 'damsel' || kind === 'marrow'; if (flat || f.crashed || sp < 6) { d.copy(fwd); if (flat || sp < 6) d.y *= 0.15; if (f.crashed) d.copy(this.dir); } else { d.copy(v).divideScalar(sp).lerp(fwd, f.ground ? 0.8 : 0.35); } if (d.lengthSq() < 0.01) d.copy(this.dir); d.normalize();
    const vertical = Math.abs(d.y) > 0.93 && mode !== 'seat'; if (!vertical || this.snap) { const k = this.snap ? 1 : ease(flat ? 5 : 4.2, dt); this.dir.lerp(d, k); if (this.dir.lengthSq() < 0.05) this.dir.copy(d); this.dir.normalize(); } this.back += ((look ? 1 : 0) - this.back) * ease(16, dt);
    if (this.hold > 0) this.hold -= dt; else { this.orbitX *= 1 - ease(4, dt); this.orbitY *= 1 - ease(4, dt); }
    const yaw = this.orbitX + this.back * Math.PI, bank = Math.atan2(-b.set(1, 0, 0).applyQuaternion(quat).y, b.set(0, 1, 0).applyQuaternion(quat).y);
    if (mode === 'seat') { cam.position.copy(a.fromArray(craft.eye).applyQuaternion(quat)).add(pos); cam.quaternion.copy(quat); q.setFromAxisAngle(UP, yaw); cam.quaternion.multiply(q); q.setFromAxisAngle(a.set(1, 0, 0), -this.orbitY - 0.04 - (craft.kind === 'gadabout' ? -0.24 : 0)); cam.quaternion.multiply(q); this.fov += (72 - this.fov) * ease(6, dt); }
    else if (mode === 'drift') { if (!this.spot || this.spot.distanceTo(pos) > 60 + sp * 2.2 + D * 2 || this.snap) { const s = Math.random() < 0.5 ? -1 : 1; b.crossVectors(this.dir, UP).normalize(); this.spot = pos.clone().addScaledVector(v, 1.6 + Math.random()).addScaledVector(this.dir, D * 1.5).addScaledVector(b, s * (D * 0.7 + Math.random() * 14)); this.spot.y += (Math.random() - 0.3) * 14; this.clear(this.spot, 3); } cam.position.copy(this.spot); cam.up.copy(UP); cam.lookAt(b.copy(pos).setY(pos.y + (craft.head || 1.5) * 0.4)); const dist = this.spot.distanceTo(pos); this.fov += (clamp(120 - dist * 0.85, 24, 64) - this.fov) * ease(3, dt); }
    else {
      const e = this.dir; b.copy(e).applyAxisAngle(UP, yaw); const lift = H + (craft.head || 0) * 0.18, pull = 1 + 0.12 * sat(sp / 60); a.copy(pos).addScaledVector(b, -D * pull * Math.cos(this.orbitY)); a.y += lift + D * Math.sin(this.orbitY) + Math.max(0, -e.y) * D * 0.18; const k = this.snap ? 1 : ease(f.crashed ? 1.8 : 11, dt); if (this.snap) this.pos.copy(a); else { this.pos.addScaledVector(this.lastV || v, f.crashed ? 0 : dt); this.pos.lerp(a, k); } (this.lastV ||= new V3()).copy(v); this.clear(this.pos, 1.3); cam.position.copy(this.pos);
      a.copy(pos).addScaledVector(b, D * 0.75); a.y += lift * 0.42 + (craft.head || 0) * 0.13; this.look.copy(a); const tilt = this.reduced ? 0 : clamp(bank, -1.2, 1.2) * (kind === 'kettle' || kind === 'marrow' ? 0.08 : 0.24) * (Math.abs(bank) > 1.8 ? 0 : 1) * (1 - this.back); this.roll += (tilt - this.roll) * ease(4, dt); m.lookAt(cam.position, this.look, UP); cam.quaternion.setFromRotationMatrix(m); q.setFromAxisAngle(a.set(0, 0, 1), -this.roll); cam.quaternion.multiply(q); const boost = this.reduced ? 0 : smooth(20, 85, sp) * 13; this.fov += (57 + boost - this.fov) * ease(3, dt);
    }
    const sh = this.reduced ? 0 : this.shake + rough * 0.35; this.shake = Math.max(0, this.shake - dt * 1.6); if (sh > 0.01) { const t = performance.now() / 1000 * 11; cam.position.x += noise(t, 1) * sh * 0.45; cam.position.y += noise(t, 7) * sh * 0.45; }
    const tall = cam.aspect < 1.15 ? lerp(1.42, 1, sat((cam.aspect - 0.45) / 0.7)) : 1; cam.fov = Math.min(100, this.fov * tall); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); this.snap = false;
  }
  clear(p, r) { const w = this.world, g = Math.max(w.terrain.at(p.x, p.z), 0) + r; if (p.y < g) p.y = g; w.solids.clear(p, 0.8); const f = w.life.sky.position; if (Math.hypot(p.x - f.x, p.z - f.z) < 60 && Math.abs(p.y - f.y) < 40) { const h = w.life.whaleFloor(p); if (p.y < h + r && p.y > f.y - 5) p.y = h + r; } }
}
