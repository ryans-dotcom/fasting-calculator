// Records what the surfer and the wave did, and plays it back through the real renderer.
const NUM = ['x', 'u', 'T', 'speed', 'lean', 'crouch', 'inBarrel', 'grab', 'stalling', 'om', 'pumping', 'pumpPhase', 'gload', 'slide', 'popT', 'modeT', 'barrelT'], VEC = ['pos', 'normal', 'fwd', 'vw'], MODES = ['paddle', 'ride', 'air', 'wipe', 'kickout'], FIELD = ['xc', 'z', 't', 'V'];
const W = NUM.length + VEC.length * 3 + FIELD.length + 2, MAXF = 60 * 130;

export class Replay {
  constructor() { this.buf = new Float32Array(W * MAXF); this.n = 0; this.ev = []; this.ghost = { fr: {}, stiff: 0 }; }
  clear() { this.n = 0; this.ev.length = 0; this.acc = 0; }
  /** one row every 1/60 s of game time */
  record(dt, s, f) {
    this.acc = (this.acc || 0) + dt; if (this.acc < 1 / 60 - 1e-4 || this.n >= MAXF) return; this.acc = Math.min(this.acc - 1 / 60, 1 / 60);
    const b = this.buf; let o = this.n++ * W; for (const k of NUM) b[o++] = s[k] ?? 0; for (const k of VEC) { const v = s[k]; b[o++] = v[0]; b[o++] = v[1]; b[o++] = v[2]; } for (const k of FIELD) b[o++] = f[k]; b[o++] = MODES.indexOf(s.mode); b[o++] = s.contact ? 1 : 0;
  }
  event(e) { this.ev.push({ i: this.n, e }); }
  get seconds() { return this.n / 60; }

  /** Put the state at time t (seconds) into the ghost surfer and the field. */
  apply(t, field) {
    const q = Math.max(0, Math.min(this.n - 1.001, t * 60)), i = Math.floor(q), w = q - i, b = this.buf, g = this.ghost, near = w < .5 ? i : i + 1; let o = i * W, p = Math.min(this.n - 1, i + 1) * W;
    const L = () => { const v = b[o] + (b[p] - b[o]) * w; o++; p++; return v; };
    for (const k of NUM) g[k] = L(); for (const k of VEC) g[k] = [L(), L(), L()]; for (const k of FIELD) field[k] = L(); g.mode = MODES[b[near * W + W - 2]]; g.contact = b[near * W + W - 1] > .5; this.at = t;
  }
  /** events between two times, for spray and sound */
  between(t0, t1) { return this.ev.filter((q) => q.i / 60 > t0 && q.i / 60 <= t1).map((q) => q.e); }
}
