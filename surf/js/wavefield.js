// The moving wave: where the curl is, how big and how hollow each section is, and point queries
// used by physics, spray, camera and audio.
//
// Space: x runs along the wave in the direction it peels, y is up, z points at the beach and is
// measured from the crest, so the wave stands still in z and the ocean floor slides past it.
import { G, clamp, lerp, smooth, noise1, rng } from './util.js';
import { NU, NT, U, stageToQ, buildProfile } from './waveprofile.js';

export const COURSE_N = 512, COURSE_DX = 3;      // section table: 1536 m of wave
let PROFILE = null;
export const profileData = () => (PROFILE ||= buildProfile());

export class WaveField {
  constructor(spec, seed = 1) {
    this.p = profileData();
    this.spec = spec;
    this.H0 = spec.height;
    this.c = Math.sqrt(2 * G * spec.height) * 0.98;   // crest speed: water at the lip has just stopped
    this.V0 = spec.peel;
    this.sections = new Float32Array(COURSE_N * 4);   // height, hollowness, peel speed, crest wander
    this.kinds = [];
    this.build(seed);
    this.reset();
  }

  reset() { this.xc = this.spec.startCurl ?? -26; this.V = this.V0; this.z = 0; this.t = 0; }

  build(seed) {
    const s = this.spec, r = rng(seed * 97 + 13), n1 = noise1(seed + 3), n2 = noise1(seed + 11), n3 = noise1(seed + 29);
    const len = s.length;
    this.length = len;
    // Lay out named sections down the line.
    let x = 40; this.kinds = [];
    const plan = s.plan;
    for (let i = 0; x < len - 40; i++) {
      const k = plan[i % plan.length], L = k.len * lerp(.85, 1.2, r());
      this.kinds.push({ kind: k.kind, x0: x, x1: x + L, size: k.size ?? 1, hollow: k.hollow ?? s.hollow, speed: k.speed ?? 1 });
      x += L;
    }
    for (let i = 0; i < COURSE_N; i++) {
      const X = (i - 24) * COURSE_DX;
      let size = 1, hollow = s.hollow, speed = 1, w = 1;
      for (const k of this.kinds) {
        const a = smooth(k.x0 - 9, k.x0 + 9, X) * (1 - smooth(k.x1 - 9, k.x1 + 9, X));
        size += (k.size - 1) * a; hollow += (k.hollow - s.hollow) * a; speed += (k.speed - 1) * a;
      }
      size *= 1 + .07 * n1(X / 34) + .035 * n2(X / 11);
      hollow += .10 * n2(X / 27) + .05 * n3(X / 9);
      // The wave backs off at the end of the bank so the ride has a natural finish.
      const fade = smooth(len - 30, len + 70, X); size *= 1 - .42 * fade; hollow *= 1 - .8 * fade; speed *= 1 - .12 * fade;
      // ...and is gentler at the take-off.
      const start = 1 - smooth(-5, 45, X); hollow = lerp(hollow, Math.min(hollow, .30), start);
      this.sections.set([this.H0 * size, clamp(hollow, 0, 1.12), this.V0 * speed * w, .22 * this.H0 * n3(X / 23) * (1 - start)], i * 4);
    }
  }

  section(x, out = {}) {
    const q = clamp(x / COURSE_DX + 24, 0, COURSE_N - 1.001), i = q | 0, w = q - i, s = this.sections, o = i * 4;
    out.H = s[o] + (s[o + 4] - s[o]) * w;
    out.h = s[o + 1] + (s[o + 5] - s[o + 1]) * w;
    out.V = s[o + 2] + (s[o + 6] - s[o + 2]) * w;
    out.w = s[o + 3] + (s[o + 7] - s[o + 3]) * w;
    return out;
  }

  /** `pace` nudges the peel so the action stays with the surfer: -1 waits, +1 chases. */
  step(dt, pace = 0) {
    this.t += dt;
    const s = this.section(this.xc + 4, this._s ||= {});
    this.V += (s.V * (1 + .22 * pace) - this.V) * Math.min(1, dt * 1.5);
    this.xc += this.V * dt;
    this.z += this.c * dt;
  }

  /** Crest line: the shoulder bends back out to sea. */
  crestZ(x, w) { const d = x - this.xc; return w - (Math.sqrt(d * d + 3600) - 60) * .22; }
  /** Fades the wave into open ocean far from the action. */
  envelope(x) { const d = (x - this.xc) / 210; return Math.exp(-d * d * d * d) ; }

  stage(x, H) { return (this.xc - x) / (this.V * Math.sqrt(H / G)); }
  xOfStage(T) { const s = this.section(this.xc); return this.xc - T * this.V * Math.sqrt(s.H / G); }

  /** Point on the surface. out: x, y, z, foam, s, T, H, h */
  at(x, u, out = {}) {
    const s = this.section(x, this._a ||= {}), T = this.stage(x, s.H);
    const qj = stageToQ(T) * (NT - 1), j = Math.min(NT - 2, qj | 0), wj = qj - j;
    const qi = clamp(u) * (NU - 1), i = Math.min(NU - 2, qi | 0), wi = qi - i;
    const h = s.h, p = this.p;
    let f = 0, y = 0, foam = 0, sv = 0;
    for (let k = 0; k < 2; k++) {
      const wk = k ? h : 1 - h;
      for (let b = 0; b < 2; b++) {
        const wb = wk * (b ? wj : 1 - wj), o = ((k * NT + j + b) * NU + i) * 4;
        f += wb * (p[o] * (1 - wi) + p[o + 4] * wi);
        y += wb * (p[o + 1] * (1 - wi) + p[o + 5] * wi);
        foam += wb * (p[o + 2] * (1 - wi) + p[o + 6] * wi);
        sv += wb * (p[o + 3] * (1 - wi) + p[o + 7] * wi);
      }
    }
    const e = this.envelope(x);
    out.x = x; out.y = y * s.H * e; out.z = f * s.H + this.crestZ(x, s.w); out.f = f; out.fy = y;
    out.foam = foam; out.s = sv * s.H; out.T = T; out.H = s.H; out.h = h;
    return out;
  }

  /** Surface point with tangents (dx: along the wave, du: along u) and the normal facing the air. */
  frame(x, u, out = {}) {
    const p = this.at(x, u, out.p ||= {}), ex = .06, eu = .004;
    const a = this.at(x + ex, u, this._f1 ||= {}), b = this.at(x - ex, u, this._f2 ||= {});
    const u0 = Math.max(0, u - eu), u1 = Math.min(1, u + eu);
    const c = this.at(x, u1, this._f3 ||= {}), d = this.at(x, u0, this._f4 ||= {});
    out.dx = [1, (a.y - b.y) / (2 * ex), (a.z - b.z) / (2 * ex)];
    out.du = [0, (c.y - d.y) / (u1 - u0), (c.z - d.z) / (u1 - u0)];
    const n = [out.dx[1] * out.du[2] - out.dx[2] * out.du[1], out.dx[2] * out.du[0] - out.dx[0] * out.du[2], out.dx[0] * out.du[1] - out.dx[1] * out.du[0]];
    const l = Math.hypot(n[0], n[1], n[2]) || 1;
    out.n = [-n[0] / l, -n[1] / l, -n[2] / l];
    return out;
  }

  /** Highest water at (x, z), ignoring what hangs above `below`. Also reports the lip overhead. */
  heightAt(x, z, below = 1e9) {
    const N = 72; let best = -1e9, over = 1e9, prev = this.at(x, 0, this._h1 ||= {}), py = prev.y, pz = prev.z;
    if (z <= pz) return { y: 0, over };
    for (let i = 1; i <= N; i++) {
      const q = this.at(x, i / N, this._h2 ||= {});
      if ((pz <= z) !== (q.z <= z)) {
        const y = py + (q.y - py) * (z - pz) / (q.z - pz);
        if (y <= below) best = Math.max(best, y); else over = Math.min(over, y);
      }
      py = q.y; pz = q.z;
    }
    return { y: best < -1e8 ? 0 : best, over };
  }

  /** True inside the water: an odd number of surface layers overhead (two in the tube means air). */
  inside(x, y, z) {
    const N = 72; let c = 0, any = 0, py, pz; for (let i = 0; i <= N; i++) { const q = this.at(x, i / N, this._h2 ||= {}); if (i && (pz <= z) !== (q.z <= z)) { any = 1; if (py + (q.y - py) * (z - pz) / (q.z - pz) > y) c++; } py = q.y; pz = q.z; }
    return any ? (c & 1) === 1 : y < 0;
  }

  /** Nearest point of the section at x to (y, z). Searches u in [u0, u1]. */
  nearest(x, y, z, u0 = 0, u1 = 1) {
    let bu = 0, bd = 1e9;
    for (let i = 0; i <= 60; i++) { const u = u0 + (u1 - u0) * i / 60, q = this.at(x, u, this._n ||= {}), d = (q.y - y) ** 2 + (q.z - z) ** 2; if (d < bd) { bd = d; bu = u; } }
    let st = (u1 - u0) / 60;
    for (let k = 0; k < 6; k++) { st *= .5; for (const s of [-st, st]) { const u = clamp(bu + s, u0, u1), q = this.at(x, u, this._n), d = (q.y - y) ** 2 + (q.z - z) ** 2; if (d < bd) { bd = d; bu = u; } } }
    return { u: bu, d: Math.sqrt(bd) };
  }

  /** What kind of section is coming up, for hints and the bot. */
  upcoming(x) { return this.kinds.find((k) => x < k.x1 && x > k.x0 - 26) || null; }
}
export { U };
