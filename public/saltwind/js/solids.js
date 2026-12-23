// Static collision: boxes, upright cylinders and spheres in a grid.
import { HALF } from './layout.js';
import { clamp } from './math.js';

export class Solids {
  constructor() { this.cells = new Map(); this.list = []; this.stamp = 0; }
  add(s, reach) {
    s.id = this.list.length; s.seen = 0; this.list.push(s);
    for (let i = (s.x - reach + HALF) >> 6; i <= (s.x + reach + HALF) >> 6; i++) for (let j = (s.z - reach + HALF) >> 6; j <= (s.z + reach + HALF) >> 6; j++) { const k = i * 1000 + j; let a = this.cells.get(k); if (!a) this.cells.set(k, (a = [])); a.push(s); }
    return s;
  }
  box(x, z, hw, hl, y0, y1, rot = 0, tag = 'building') { return this.add({ t: 0, x, z, hw, hl, y0, y1, c: Math.cos(rot), s: Math.sin(rot), tag }, Math.hypot(hw, hl)); }
  cyl(x, z, r, y0, y1, tag = 'building') { return this.add({ t: 1, x, z, r, y0, y1, tag }, r); }
  ball(x, y, z, r, tag = 'rock') { return this.add({ t: 2, x, y, z, r, y0: y - r, y1: y + r, tag }, r); }
  /** Horizontal distance outside a solid's footprint (negative inside). */
  static gap(s, x, z) {
    const dx = x - s.x, dz = z - s.z; if (s.t) return Math.hypot(dx, dz) - s.r;
    const u = Math.abs(dx * s.c - dz * s.s) - s.hw, v = Math.abs(dx * s.s + dz * s.c) - s.hl;
    return u > 0 || v > 0 ? Math.hypot(Math.max(u, 0), Math.max(v, 0)) : Math.max(u, v);
  }
  near(x, z) { return this.cells.get(((x + HALF) >> 6) * 1000 + ((z + HALF) >> 6)) || []; }
  blocked(x, z, r) { for (const s of this.near(x, z)) if (s.y0 < 400 && Solids.gap(s, x, z) < r) return true; return false; }
  /** Highest flat top under a point, or -Infinity. */
  floor(x, z, y) { let b = -Infinity; for (const s of this.near(x, z)) if (s.t !== 2 && s.y1 <= y + 1.2 && s.y1 > b && Solids.gap(s, x, z) < 0) b = s.y1; return b; }
  /** First solid a sphere touches, ignoring one it is resting on. */
  hit(p, r) {
    for (const s of this.near(p.x, p.z)) {
      if (p.y - r * 0.4 > s.y1 - 0.1 || p.y + r < s.y0) continue;
      if (s.t === 2) { if ((p.x - s.x) ** 2 + (p.y - s.y) ** 2 + (p.z - s.z) ** 2 < (s.r + r) ** 2) return s; continue; }
      if (Solids.gap(s, p.x, p.z) < r) return s;
    }
    return null;
  }
  /** Push the camera's eye out of buildings. */
  clear(p, r) { for (const s of this.near(p.x, p.z)) if (s.t !== 2 && p.y < s.y1 + r && p.y > s.y0 && Solids.gap(s, p.x, p.z) < r) p.y += (s.y1 + r - p.y) * 0.5; return p; }
}
export const clampTo = clamp;
