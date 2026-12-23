// Camera operators. Each one knows how to stay out of the water, clear of the lip and inside the tube.
import { THREE } from './gfx.js';
import { U } from './waveprofile.js';
import { clamp, damp, lerp, smooth } from './util.js';

export const CAMERAS = ['chase', 'water', 'drone', 'pov'];
export const CAMERA_NAMES = { chase: 'Chase', water: 'Water housing', drone: 'Drone', pov: 'Mouth mount' };
const A = (a) => new THREE.Vector3(a[0], a[1], a[2]);

export class Rig {
  constructor(cam) { this.cam = cam; this.mode = 'chase'; this.pos = new THREE.Vector3(); this.look = new THREE.Vector3(); this.anchor = new THREE.Vector3(); this.fov = 60; this.shake = 0; this.cut = true; this.orbit = 0; this.t = 0; this.tube = 0; this.tilt = 0; this.dir = new THREE.Vector3(1, 0, 0); }
  snap() { this.cut = true; }

  /** Middle of the hollow at x, or null when there is no tube there. */
  cavity(F, x) {
    const s = F.section(x, this._s ||= {}), T = F.stage(x, s.H); if (T < .55 || T > 4.6 || s.h < .35) return null;
    const w = F.at(x, .72, {}), c = F.at(x, U.CEIL ?? .58, {}), l = F.at(x, U.TIP, {}), b = F.at(x, .86, {}); const top = Math.max(c.y, l.y);
    return { y: lerp(b.y, top, .42), z: lerp(w.z, l.z, .44), r: Math.max(.2, Math.min((top - b.y) * .5, (l.z - w.z) * .5)), T };
  }

  update(dt, W, o = {}) {
    const s = W.s, F = W.field, H = F.H0, k = clamp(.78 + H * .085, .95, 2.0), P = A(s.pos), t = (this.t += dt), mode = o.mode || this.mode, pos = new THREE.Vector3(), look = new THREE.Vector3(); let fov = 60, stiff = 7, lstiff = 11, roll = 0, near = .1;
    if (this.cut) this.anchor.copy(P); else { this.anchor.x = P.x; this.anchor.y = damp(this.anchor.y, P.y, 6, dt); this.anchor.z = damp(this.anchor.z, P.z, 6, dt); }
    const a = this.anchor, wipe = s.mode === 'wipe', air = s.mode === 'air' ? 1 : 0, sp = smooth(5, 15 * Math.sqrt(H / 2.5), s.speed);
    this.dir.lerp(A(s.fwd), 1 - Math.exp(-dt * 3)); const dir = this.dir;
    const follow = (mode === 'chase' || mode === 'drone') && s.mode === 'ride', hidden = follow && (this.hid = Math.max(0, (this.hid || 0) - dt)) > 0;
    const cav = (s.inBarrel > .4 || hidden) && s.mode === 'ride' ? this.cavity(F, s.x - 2.1 * Math.sqrt(H / 2.5)) : null; this.tube = damp(this.tube, cav ? 1 : 0, cav ? (hidden ? 7.5 : 4.5) : 5, dt);
    let clear = true;
    if (wipe && !o.mode) {
      const m = s.modeT, up = smooth(2.5, 3.9, m), ang = -.9 + m * .28; pos.set(P.x + Math.cos(ang) * -3.4, lerp(P.y - .15, 1.5, up), P.z + 2.9 + Math.sin(ang) * .6); look.set(P.x + .2, P.y + .1 + .3 * up, P.z); fov = 66; stiff = 5; clear = m < .35 || up > .3;
    } else if (mode === 'chase') {
      // when the lip would hang between the lens and the rider, swim forward along the wave until the line is clear
      const back = (4.3 + 1.0 * sp) * k, side = (3.0 + .8 * air) * k, at = (g) => pos.set(a.x - back * g, a.y + (1.15 + .5 * air) * k, a.z + side + (1 - g) * 1.7 * k);
      let g = 1; if (s.mode === 'ride' && !(cav && this.tube > .6)) for (; g > .1; g -= .15) { this.keepClear(F, at(g), k); if (!this.blocked(F, pos, P)) break; }
      if (g <= .3) this.hid = .5;
      this.slide = this.cut ? g : damp(this.slide ?? 1, g, g < (this.slide ?? 1) ? 9 : 2.2, dt); at(this.slide); look.set(a.x + 3.4 * k * lerp(.35, 1, this.slide), lerp(a.y, P.y, .5) + .55 + .05 * k, a.z + dir.z * 1.6 - .5 * k); fov = 58 + 9 * sp;
    } else if (mode === 'water') { pos.set(a.x + 6.4 * k, Math.max(.55, a.y * .35 + .55), a.z + 4.2 * k); look.set(a.x - .4, P.y + .55, a.z - .1); fov = 48; }
    else if (mode === 'drone') { pos.set(a.x - 7.5 * k, a.y + 8.5 * k, a.z + 10.5 * k); look.set(a.x + 4 * k, a.y - .2, a.z - 1.2 * k); fov = 50; stiff = 3; if (s.mode === 'ride' && this.blocked(F, pos, P)) this.hid = .5; }
    else if (mode === 'pov') { const h = W.rider.headPos || P, d = W.rider.headDir || dir; pos.copy(h).addScaledVector(d, .16); look.copy(pos).addScaledVector(d, 4).addScaledVector(dir, 5); look.y = lerp(look.y, pos.y, .4); fov = 92; stiff = 60; lstiff = 9; roll = -s.lean * .16; near = .05; clear = false; }
    else if (mode === 'boat') { const c = F.at(a.x + 34, .95, {}); pos.set(a.x + 26 * k, 2.2 + H * .28 + .3 * Math.sin(t), c.z + 22 * k); look.set(a.x - 1, P.y + .5, a.z); fov = 15 + 4 * Math.sin(t * .3); stiff = 2.5; lstiff = 5; }
    else if (mode === 'side') { pos.set(a.x + 1.5, a.y + .6, a.z + 6.2 * k); look.set(a.x + .5, P.y + .6, a.z - 1); fov = 50; }
    else if (mode === 'orbit') { const r = o.r || 5, b = o.a ?? t * .2, e = o.e ?? .2; pos.set(P.x + Math.cos(b) * r * Math.cos(e), P.y + .7 + Math.sin(e) * r, P.z + Math.sin(b) * r * Math.cos(e)); look.set(P.x, P.y + .65, P.z); fov = o.fov || 45; stiff = 14; lstiff = 14; clear = o.clear !== false; }
    if (o.at) { pos.set(...o.at.pos); look.set(...o.at.look); fov = o.at.fov || 55; stiff = o.at.stiff || 6; clear = !!o.at.clear; }
    // slide into the tube behind the rider
    if (this.tube > .02 && cav && follow) {
      const w = smooth(0, 1, this.tube), x = s.x - 2.1 * Math.sqrt(H / 2.5) - .25; pos.lerp(new THREE.Vector3(x, cav.y + .1, lerp(cav.z, P.z + .35, .3)), w); look.lerp(new THREE.Vector3(P.x + 5, P.y + .75, lerp(P.z, cav.z, .5) + .5), w); fov = lerp(fov, 84, w); clear = clear && w < .25; stiff = 9;
    }
    if (clear) this.keepClear(F, pos, k);
    // follow in the frame that moves with the rider so speed never leaves the camera behind
    if (this.cut) { this.pos.copy(pos).sub(P); this.look.copy(look).sub(P); this.fov = fov; this.cut = false; }
    else { const m = 1 - Math.exp(-dt * stiff), l = 1 - Math.exp(-dt * lstiff); this.pos.lerp(pos.sub(P), m); this.look.lerp(look.sub(P), l); this.fov = damp(this.fov, fov, 4, dt); }
    const c = this.cam; c.position.copy(this.pos).add(P); if (clear && !(this.tube > .25)) { const q = c.position.clone(); this.keepClear(F, q, k); c.position.y = Math.max(c.position.y, q.y - .15); }
    const l = this.look.clone().add(P);
    if (follow && !(this.tube > .7) && this.blocked(F, c.position, P)) this.hid = .5;
    this.shake = Math.max(0, this.shake - dt * 1.6); const sh = this.shake * this.shake * .22 + .006 * sp * (mode === 'chase' ? 1 : 0) + .02 * this.tube; if (o.still !== true) { c.position.x += sh * Math.sin(t * 31); c.position.y += sh * Math.sin(t * 37 + 1); l.y += sh * 1.5 * Math.sin(t * 29 + 2); l.z += sh * 1.5 * Math.sin(t * 33); }
    this.tilt = damp(this.tilt, roll + (mode === 'chase' && !wipe ? -s.lean * .05 : 0) + (wipe ? .12 * Math.sin(t * 1.1) : 0), 5, dt);
    c.up.set(0, 1, 0); c.lookAt(l); c.rotateZ(this.tilt); if (Math.abs(c.fov - this.fov) > .01 || c.near !== near) { c.fov = this.fov * (o.portrait || 1); c.near = near; c.updateProjectionMatrix(); }
  }

  /** Does the falling lip cut the line from p to the rider? */
  blocked(F, p, r) {
    const l = this._l3 ||= {}, c = this._c3 ||= {}; let was = 0;
    for (let i = 0; i <= 12; i++) {
      const q = i / 12, x = lerp(p.x, r.x, q), y = lerp(p.y, r.y + .8, q), z = lerp(p.z, r.z, q), s = F.section(x, this._s3 ||= {}), T = F.stage(x, s.H); let side = 0;
      if (T > -.1 && s.h > .2) { F.at(x, U.TIP, l); F.at(x, U.CREST, c); if (T > 1.35 || y > l.y - .1) side = z > l.z - .05 ? 1 : y < c.y ? -1 : 0; }
      if (side < 0 && was > 0) return true; if (side) was = side;
    }
    return false;
  }

  keepClear(F, p, k) {
    const s = F.section(p.x, this._s2 ||= {}), T = F.stage(p.x, s.H);
    if (T > -1.2) { const l = F.at(p.x, U.TIP, this._l ||= {}); const z = l.z + (.55 + .55 * smooth(1, 3.4, T)) * s.H * .7 + .5; if (p.z < z && p.z > l.z - s.H * 1.2) p.z = lerp(p.z, z, smooth(-1.2, -.1, T)); }
    const h = F.heightAt(p.x, p.z).y; p.y = Math.max(p.y, h + .42 * k, .35);
  }
}
