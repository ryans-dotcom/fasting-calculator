// Everything you hear, synthesised on the spot.
import { clamp, sat, smooth } from './math.js';
import { Band, noiseBuf, TUNE_FOR } from './music.js';

export class Audio {
  constructor() { this.vol = { music: 0.6, sound: 0.8 }; this.on = false; this.pending = null; this.cool = {}; }
  /** Browsers only allow sound after a click or key press. */
  start() {
    if (this.c) { if (this.c.state === 'suspended') this.c.resume(); return; } const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; const c = (this.c = new AC({ latencyHint: 'interactive' })); this.master = c.createDynamicsCompressor(); this.master.threshold.value = -14; this.master.ratio.value = 5; this.master.connect(c.destination); this.sfx = c.createGain(); this.mus = c.createGain(); this.sfx.connect(this.master); this.mus.connect(this.master); this.wet = c.createConvolver(); this.wet.buffer = this.room(); const wg = c.createGain(); wg.gain.value = 0.7; this.wet.connect(wg); wg.connect(this.master); this.noise = noiseBuf(c); this.volumes(); this.band = new Band(c, this.mus, this.wet); if (this.pending) this.band.play(this.pending); this.timer = setInterval(() => this.band.tick(), 90);
    const nz = (type, f, q = 0.7) => { const n = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(); n.buffer = this.noise; n.loop = true; b.type = type; b.frequency.value = f; b.Q.value = q; g.gain.value = 0; n.connect(b); b.connect(g); g.connect(this.sfx); n.start(0, Math.random()); return { f: b, g, n }; };
    this.wind = nz('bandpass', 500, 0.6); this.roar = nz('lowpass', 260); this.sea = nz('lowpass', 480, 0.4); this.rain = nz('highpass', 2600, 0.4); this.voice = [this.makeEngine(nz), this.makeEngine(nz)]; this.on = true;
  }
  room() { const c = this.c, n = c.sampleRate * 1.9, b = c.createBuffer(2, n, c.sampleRate); for (let k = 0; k < 2; k++) { const d = b.getChannelData(k); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3.2) * 0.5; } return b; }
  volumes() { if (!this.c) return; const t = this.c.currentTime; this.sfx.gain.setTargetAtTime(this.vol.sound ** 1.5 * 0.9, t, 0.05); this.mus.gain.setTargetAtTime(this.vol.music ** 1.5 * 0.62 * (this.duck || 1), t, 0.15); }
  makeEngine(nz) { const c = this.c, g = c.createGain(), lp = c.createBiquadFilter(), am = c.createGain(), l = c.createOscillator(), lg = c.createGain(); g.gain.value = 0; am.gain.value = 0.75; lp.type = 'lowpass'; lp.frequency.value = 600; l.connect(lg); lg.gain.value = 0.25; lg.connect(am.gain); l.start(); const o = ['sawtooth', 'square', 'triangle'].map((t, i) => { const q = c.createOscillator(), k = c.createGain(); q.type = t; k.gain.value = [0.5, 0.3, 0.6][i]; q.connect(k); k.connect(lp); q.start(); return { q, k }; }); lp.connect(am); am.connect(g); g.connect(this.sfx); return { g, lp, l, lg, o, hiss: nz('bandpass', 2400, 0.6), low: nz('lowpass', 320), wh: (() => { const q = c.createOscillator(), k = c.createGain(); q.type = 'sine'; q.frequency.value = 1500; k.gain.value = 0; q.connect(k); k.connect(this.sfx); q.start(); return { q, k }; })() }; }
  tune(name) { this.pending = name; this.band?.play(name); }
  forCraft(k, night) { this.tune(night ? 'lantern' : TUNE_FOR[k]); }

  /** Called each frame with what is being flown and where. */
  frame(players, w, quiet) {
    if (!this.on) return; const t = this.c.currentTime, S = (p, v, k = 0.06) => p.setTargetAtTime(v, t, k); if (this.lastQ !== quiet) { this.lastQ = quiet; } const amp = quiet ? 0 : 1; let sp = 0, sea = 0;
    this.voice.forEach((V, i) => {
      const P = players[i], f = P?.flight, k = f && !f.crashed ? f.kind : null, near = (P && P.rig.view === 2 ? 1.1 : 1) * (players.length > 1 ? 0.7 : 1) * amp, pw = f?.power || 0; if (f) { sp = Math.max(sp, f.airspeed); sea = Math.max(sea, smooth(130, 4, f.pos.y) * smooth(6, -2, w.terrain.at(f.pos.x, f.pos.z))); }
      if (k === 'puddle') { const r = 34 + pw * 44 + clamp(f.airspeed - 34, -10, 40) * 0.22; S(V.o[0].q.frequency, r); S(V.o[1].q.frequency, r * 1.5); S(V.o[2].q.frequency, r * 2.01); S(V.l.frequency, r / 2.5); S(V.lg.gain, 0.24); S(V.lp.frequency, 380 + pw * 1000); S(V.g.gain, (0.09 + pw * 0.14) * near); }
      else if (k === 'damsel') { const r = 74 + pw * 62; S(V.o[0].q.frequency, r); S(V.o[1].q.frequency, r * 2); S(V.o[2].q.frequency, r * 1.01); S(V.l.frequency, 13 + pw * 15); S(V.lg.gain, 0.5); S(V.lp.frequency, 700 + pw * 900); S(V.g.gain, (0.03 + pw * 0.07) * near); }
      else if (k === 'marrow') { S(V.o[0].q.frequency, 55); S(V.o[1].q.frequency, 82); S(V.o[2].q.frequency, 110); S(V.l.frequency, 21); S(V.lg.gain, 0.4); S(V.lp.frequency, 300); S(V.g.gain, Math.abs(f.fan || 0) * 0.055 * near); }
      else S(V.g.gain, 0, 0.1);
      S(V.hiss.g.gain, k === 'kettle' ? pw * 0.26 * near : k === 'marrow' ? pw * 0.1 * near : k === 'bellows' ? f.brake * 0.02 * near : 0, 0.05); S(V.hiss.f.frequency, k === 'kettle' ? 1700 + pw * 2300 : 900); S(V.low.g.gain, k === 'marrow' ? pw * 0.6 * near : k === 'kettle' ? pw * 0.34 * near : 0, 0.07); S(V.wh.k.gain, k === 'kettle' && pw > 0.8 ? 0.012 * near : 0, 0.4); S(V.wh.q.frequency, 1350 + pw * 420, 0.4);
    });
    const open = players[0]?.flight.kind === 'puddle' ? 0.6 : 1; S(this.wind.g.gain, (0.012 + sat(sp / 75) ** 1.5 * 0.34 * open) * amp, 0.12); S(this.wind.f.frequency, 320 + sp * 17, 0.12); const gust = w.atmos.weather; S(this.roar.g.gain, (0.03 + gust.wind * 0.011 + sat(sp / 80) * 0.22 * open) * amp, 0.3); S(this.sea.g.gain, sea * 0.2 * (0.7 + 0.3 * Math.sin(t * 0.7)) * amp, 0.4); S(this.rain.g.gain, gust.rain * 0.085 * amp, 0.5);
    if (amp && players[0]) { const p = players[0].flight.pos; if (this.every('gull', 7) && p.y < 200 && Math.random() < 0.4 && w.terrain.at(p.x, p.z) < 12 && !w.atmos.isNight) this.gull(0.05); if (this.every('cricket', 0.5) && w.atmos.isNight && p.y < 160 && w.terrain.at(p.x, p.z) > 4) for (let i = 0; i < 4; i++) this.blip(4300 + Math.random() * 60, 0.02, 0.006, i * 0.045); }
  }
  every(k, s) { const n = this.c.currentTime; if (n - (this.cool[k] || 0) < s) return false; this.cool[k] = n; return true; }

  blip(f, d, v, at = 0, type = 'sine', to = f, wet = 0) { if (!this.on) return; const c = this.c, t = c.currentTime + at, o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to !== f) o.frequency.exponentialRampToValueAtTime(to, t + d); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + Math.min(0.008, d / 3)); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g); g.connect(this.sfx); if (wet) { const s = c.createGain(); s.gain.value = wet; g.connect(s); s.connect(this.wet); } o.start(t); o.stop(t + d + 0.03); }
  puff(type, f, q, d, v, at = 0, to = f, wet = 0) { if (!this.on) return; const c = this.c, t = c.currentTime + at, n = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(); n.buffer = this.noise; b.type = type; b.Q.value = q; b.frequency.setValueAtTime(f, t); b.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + d); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + d); n.connect(b); b.connect(g); g.connect(this.sfx); if (wet) { const s = c.createGain(); s.gain.value = wet; g.connect(s); s.connect(this.wet); } n.start(t, Math.random()); n.stop(t + d + 0.05); }
  gull(v) { for (let i = 0; i < 3; i++) this.blip(1450 + Math.random() * 200, 0.22, v * 0.5, i * 0.28, 'sawtooth', 880, 0.5); }
  chime(f, v = 0.16, at = 0, d = 0.9) { this.blip(f, d, v, at, 'sine', f, 0.5); this.blip(f * 2.76, d * 0.35, v * 0.35, at, 'sine', f * 2.76, 0.4); this.blip(f * 2, d * 0.6, v * 0.25, at); }
  cue(k, n = 0) {
    if (!this.on) return; const P = [523.3, 587.3, 659.3, 784, 880, 1046.5, 1174.7, 1318.5, 1568, 1760];
    switch (k) {
      case 'gate': { const i = Math.min(n, 9); this.chime(P[i], 0.15); this.chime(P[Math.min(9, i + 2)], 0.1, 0.08); break; }
      case 'big': [0, 2, 3, 5].forEach((i, q) => this.chime(P[i], 0.13, q * 0.09)); break;
      case 'ready': this.chime(P[3], 0.1); break;
      case 'count': this.blip(587.3, 0.18, 0.2, 0, 'triangle'); break; case 'go': this.blip(1174.7, 0.5, 0.24, 0, 'triangle'); this.blip(1480, 0.5, 0.12, 0, 'triangle'); break;
      case 'miss': this.blip(330, 0.18, 0.13, 0, 'triangle', 300); this.blip(247, 0.3, 0.13, 0.16, 'triangle', 220); break;
      case 'pop': this.puff('highpass', 1200, 0.6, 0.07, 0.6, 0, 400); this.blip(420, 0.09, 0.3, 0, 'sine', 90); break;
      case 'bell': { const f = [392, 440, 494, 523, 587, 659, 740, 784, 880, 988][n % 10]; for (const [m, v, d] of [[1, 0.2, 2.2], [2.01, 0.1, 1.5], [2.74, 0.08, 1.1], [5.2, 0.04, 0.5]]) this.blip(f * m, d, v, 0, 'sine', f * m, 0.6); break; }
      case 'soft': this.puff('lowpass', 500, 0.6, 0.22, 0.25, 0, 180); break; case 'thud': this.puff('lowpass', 380, 0.8, 0.25, 0.7, 0, 90); this.blip(110, 0.18, 0.35, 0, 'sine', 46); break;
      case 'crash': this.puff('lowpass', 1500, 0.6, 0.7, 0.9, 0, 120, 0.3); this.blip(150, 0.4, 0.45, 0, 'sine', 38); for (let i = 0; i < 5; i++) this.blip(300 + Math.random() * 900, 0.12, 0.09, 0.08 + i * 0.09, 'triangle', 200); this.blip(880, 0.7, 0.05, 0.35, 'sine', 300); break;
      case 'splash': this.puff('bandpass', 1400, 0.5, 0.9, 0.7, 0, 350, 0.3); this.puff('lowpass', 500, 0.6, 0.5, 0.5, 0.05, 150); break; case 'refill': if (this.every('refill', 0.22)) this.blip(300 + Math.random() * 380, 0.12, 0.08, 0, 'sine', 760); break;
      case 'shutter': this.puff('highpass', 3000, 0.7, 0.03, 0.5); this.puff('highpass', 2200, 0.7, 0.045, 0.45, 0.075); break; case 'drop': this.blip(700, 0.35, 0.09, 0, 'sine', 260); break; case 'hiss': if (this.every('hiss', 0.12)) this.puff('highpass', 2600, 0.5, 0.2, 0.09); break;
      case 'chute': this.puff('lowpass', 700, 0.6, 0.5, 0.8, 0.15, 150); this.puff('highpass', 1800, 0.5, 0.35, 0.2); break; case 'dart': this.puff('bandpass', 600, 1.4, 0.4, 0.4, 0, 2600); break; case 'whoosh': this.puff('bandpass', 400, 1, 0.6, 0.35, 0, 1500, 0.2); break;
      case 'baa': { const f = 330 + Math.random() * 90; for (let i = 0; i < 9; i++) this.blip(f * (1 - i * 0.012), 0.075, 0.06, i * 0.065, 'sawtooth', f * 0.92); break; }
      case 'thunder': this.puff('lowpass', 240, 0.5, 3.4, 0.9, 0.3 + Math.random() * 1.2, 50, 0.4); this.puff('lowpass', 900, 0.5, 0.5, 0.4, 0.3, 200, 0.4); break; case 'bang': this.puff('lowpass', 900, 0.5, 0.9, 0.14, 0.5, 100, 0.8); break; case 'whale': this.blip(120, 2.6, 0.16, 0, 'sine', 210, 1); this.blip(181, 2.2, 0.07, 0.5, 'sine', 140, 1); break;
      case 'ui': this.blip(880, 0.06, 0.07, 0, 'triangle', 990); break; case 'back': this.blip(620, 0.07, 0.07, 0, 'triangle', 500); break; case 'stamp': this.puff('lowpass', 900, 0.8, 0.12, 0.8, 0, 200); this.blip(160, 0.12, 0.5, 0, 'sine', 70); break; case 'fanfare': [[0, 0], [2, 0.14], [3, 0.28], [5, 0.42], [3, 0.6], [5, 0.74]].forEach(([i, a]) => { this.blip(P[i], 0.26, 0.09, a, 'sawtooth', P[i], 0.3); this.blip(P[i] / 2, 0.26, 0.08, a, 'square'); }); break; case 'find': [0, 3, 5, 7].forEach((i, q) => this.chime(P[i], 0.12, q * 0.13, 1.4)); break; case 'stunt': this.chime(P[5], 0.12); this.chime(P[7], 0.12, 0.07); break;
      case 'hit': this.puff('bandpass', 1100, 0.6, 0.35, 0.8, 0, 300); this.blip(500, 0.2, 0.2, 0, 'triangle', 180); break; case 'emote': this.blip(660, 0.1, 0.12, 0, 'triangle', 880); this.blip(990, 0.12, 0.1, 0.1, 'triangle'); break;
    }
  }
}
