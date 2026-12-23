// All sound is synthesised: ocean, tube, board, spray, birds, weather, interface and a small generative band.
import { clamp, lerp, smooth, rng } from './util.js';

export class Audio {
  constructor() { this.ctx = null; this.vol = { master: .9, sfx: 1, music: .55 }; this.level = null; this.next = 0; this.step = 0; this.energy = 0; this.mute = false; }

  /** Must be called from a user gesture. */
  start() {
    if (this.ctx) { this.ctx.resume?.().catch(() => {}); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    let c; try { c = this.ctx = new AC({ latencyHint: 'interactive' }); } catch { return; }
    c.resume?.().catch(() => {});
    const g = (v, to) => { const n = c.createGain(); n.gain.value = v; n.connect(to); return n; };
    const comp = c.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 5; comp.attack.value = .004; comp.release.value = .22; comp.connect(c.destination);
    this.master = g(this.vol.master, comp); this.under = c.createBiquadFilter(); this.under.type = 'lowpass'; this.under.frequency.value = 20000; this.under.Q.value = .4; this.under.connect(this.master);
    this.sfx = g(this.vol.sfx, this.under); this.music = g(this.vol.music, this.under); this.ui = g(.5, this.master);
    // shared noise and a synthetic hall
    const N = c.sampleRate * 4, wb = this.white = c.createBuffer(2, N, c.sampleRate), pb = this.pink = c.createBuffer(2, N, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) { const w = wb.getChannelData(ch), p = pb.getChannelData(ch); let a = 0, b = 0, d = 0; for (let i = 0; i < N; i++) { const x = Math.random() * 2 - 1; w[i] = x; a = .99765 * a + x * .0990460; b = .96300 * b + x * .2965164; d = .57000 * d + x * 1.0526913; p[i] = (a + b + d + x * .1848) * .14; } for (let i = 0; i < 4000; i++) { const k = i / 4000; w[i] = w[i] * k + w[N - 4000 + i] * (1 - k); p[i] = p[i] * k + p[N - 4000 + i] * (1 - k); } }
    const ir = c.createBuffer(2, c.sampleRate * 2.6, c.sampleRate); for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); let lp = 0; for (let i = 0; i < d.length; i++) { const t = i / d.length; lp += ((Math.random() * 2 - 1) - lp) * lerp(.7, .12, t); d[i] = lp * Math.pow(1 - t, 3.1); } }
    this.verb = c.createConvolver(); this.verb.buffer = ir; const vr = g(.55, this.music); this.verb.connect(vr); this.sfxVerb = c.createConvolver(); this.sfxVerb.buffer = ir; const vs = g(.5, this.sfx); this.sfxVerb.connect(vs);
    // continuous beds: noise -> filter -> gain -> pan
    const bed = (buf, type, f, q, off = 0) => { const s = c.createBufferSource(); s.buffer = buf; s.loop = true; s.loopEnd = 3.9; const fl = c.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const a = c.createGain(); a.gain.value = 0; const p = c.createStereoPanner ? c.createStereoPanner() : null; s.connect(fl); fl.connect(a); if (p) { a.connect(p); p.connect(this.sfx); } else a.connect(this.sfx); s.start(0, off); return { s, f: fl, g: a.gain, p: p?.pan }; };
    this.b = { sea: bed(this.pink, 'lowpass', 520, .3), roar: bed(this.pink, 'lowpass', 260, .7, 1), crash: bed(this.white, 'bandpass', 900, .4, .6), tube: bed(this.pink, 'bandpass', 210, 3.2, 2), tubeHi: bed(this.white, 'bandpass', 2100, 1.2, 1.4), board: bed(this.white, 'bandpass', 2600, .7, .3), carve: bed(this.white, 'highpass', 2400, .6, 2.2), wind: bed(this.pink, 'bandpass', 480, 1.4, 3), rain: bed(this.white, 'highpass', 3800, .3, 1.8), sub: bed(this.pink, 'lowpass', 78, .9, .9) };
    this.tubeOsc = c.createOscillator(); this.tubeOsc.type = 'sine'; this.tubeOsc.frequency.value = 58; this.tubeG = g(0, this.sfx); this.tubeOsc.connect(this.tubeG); this.tubeOsc.start();
    this.delay = c.createDelay(1.5); this.delay.delayTime.value = .42; const fb = g(.34, this.delay); this.delay.connect(fb); const dl = c.createBiquadFilter(); dl.type = 'lowpass'; dl.frequency.value = 2600; this.delay.connect(dl); g(.4, this.music); dl.connect(this.music); this.next = c.currentTime + .1;
  }

  setVol(k, v) { this.vol[k] = v; if (!this.ctx) return; const n = { master: this.master, sfx: this.sfx, music: this.music }[k]; n?.gain.setTargetAtTime(this.mute && k === 'master' ? 0 : v, this.ctx.currentTime, .05); }
  setMute(m) { this.mute = m; this.setVol('master', this.vol.master); }
  suspend(on) { if (!this.ctx) return; (on ? this.ctx.suspend() : this.ctx.resume())?.catch?.(() => {}); }

  /** One-shot filtered noise. */
  noise(o) {
    const c = this.ctx; if (!c) return; const t = c.currentTime + (o.at || 0), s = c.createBufferSource(); s.buffer = o.pink ? this.pink : this.white; s.loop = true; const f = c.createBiquadFilter(); f.type = o.type || 'bandpass'; f.Q.value = o.q ?? .8; f.frequency.setValueAtTime(o.f0, t); f.frequency.exponentialRampToValueAtTime(Math.max(30, o.f1 ?? o.f0), t + o.d);
    const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(o.v, t + (o.a ?? .01)); g.gain.exponentialRampToValueAtTime(.0001, t + o.d); s.connect(f); f.connect(g); this.out(g, o); s.start(t, Math.random() * 3); s.stop(t + o.d + .05);
  }
  tone(o) {
    const c = this.ctx; if (!c) return; const t = c.currentTime + (o.at || 0), s = c.createOscillator(); s.type = o.type || 'sine'; s.frequency.setValueAtTime(o.f0, t); if (o.f1) s.frequency.exponentialRampToValueAtTime(o.f1, t + (o.gl ?? o.d)); const g = c.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(o.v, t + (o.a ?? .008)); g.gain.exponentialRampToValueAtTime(.0001, t + o.d); s.connect(g); this.out(g, o); s.start(t); s.stop(t + o.d + .05);
  }
  out(g, o) { const to = o.bus === 'ui' ? this.ui : this.sfx; let n = g; if (o.pan && this.ctx.createStereoPanner) { const p = this.ctx.createStereoPanner(); p.pan.value = clamp(o.pan, -1, 1); g.connect(p); n = p; } n.connect(to); if (o.verb) { const v = this.ctx.createGain(); v.gain.value = o.verb; n.connect(v); v.connect(this.sfxVerb); } }

  play(name, v = 1, pan = 0) {
    if (!this.ctx) return; const N = (o) => this.noise({ ...o, v: Math.max(.0002, o.v * v), pan }), T = (o) => this.tone({ ...o, v: Math.max(.0002, o.v * v), pan });
    switch (name) {
      case 'click': T({ f0: 1250, f1: 880, d: .07, v: .22, bus: 'ui', type: 'triangle' }); break;
      case 'hover': T({ f0: 1900, d: .035, v: .05, bus: 'ui' }); break;
      case 'back': T({ f0: 700, f1: 420, d: .1, v: .2, bus: 'ui', type: 'triangle' }); break;
      case 'turn': N({ f0: 3600, f1: 900, d: .55, v: .34, a: .05, q: .5 }); N({ f0: 500, f1: 180, d: .4, v: .30, pink: 1, a: .03 }); break;
      case 'lip': N({ f0: 1800, f1: 260, d: .7, v: .6, a: .008, q: .4 }); N({ f0: 160, f1: 60, d: .5, v: .8, pink: 1, type: 'lowpass' }); break;
      case 'launch': N({ f0: 900, f1: 5200, d: .32, v: .28, a: .04 }); break;
      case 'land': N({ f0: 1500, f1: 200, d: .5, v: .6, q: .4 }); T({ f0: 120, f1: 45, d: .28, v: .6 }); break;
      case 'pop': N({ f0: 700, f1: 2400, d: .22, v: .3, a: .02 }); T({ f0: 170, f1: 90, d: .12, v: .3 }); break;
      case 'paddle': N({ f0: 700, f1: 340, d: .30, v: .13, a: .06, q: 1.1, pink: 1 }); break;
      case 'wipe': N({ f0: 2400, f1: 120, d: 1.7, v: .95, a: .01, q: .3 }); N({ f0: 130, f1: 36, d: 2.0, v: 1.2, pink: 1, type: 'lowpass' }); break;
      case 'spit': N({ f0: 380, f1: 2600, d: .95, v: .85, a: .10, q: .5, verb: .4 }); T({ f0: 70, f1: 38, d: .8, v: .6 }); break;
      case 'surface': N({ f0: 300, f1: 3800, d: .5, v: .5, a: .05, q: .4 }); break;
      case 'bubbles': for (let i = 0; i < 9; i++) T({ at: i * .07 + Math.random() * .08, f0: 280 + Math.random() * 500, f1: 700 + Math.random() * 900, d: .07, v: .09 }); break;
      case 'splash': N({ f0: 1700, f1: 420, d: .6, v: .16, a: .02, q: .5, verb: .3 }); break;
      case 'breach': N({ f0: 900, f1: 120, d: 1.9, v: .5, a: .04, q: .4, verb: .6 }); T({ f0: 60, f1: 34, d: 1.2, v: .5 }); break;
      case 'gull': { const n = 2 + (Math.random() * 3 | 0); for (let i = 0; i < n; i++) { const f = 1500 + Math.random() * 500; T({ at: i * .26, f0: f * .8, f1: f * 1.25, gl: .06, d: .2, v: .035, type: 'sawtooth', verb: .5 }); } break; }
      case 'whale': T({ f0: 190, f1: 320, d: 1.9, a: .5, v: .10, verb: 1 }); T({ at: 1.6, f0: 330, f1: 150, d: 2.2, a: .3, v: .09, verb: 1 }); break;
      case 'thunder': N({ f0: 260, f1: 40, d: 3.8, v: 1.0, a: .12, type: 'lowpass', pink: 1, verb: .7 }); N({ at: .25, f0: 120, f1: 34, d: 4.6, v: 1.1, a: .5, type: 'lowpass', pink: 1 }); N({ f0: 2600, f1: 300, d: .4, v: .22 * v, a: .01 }); break;
      case 'score': [0, 4, 7, 12].forEach((n, i) => this.pluck(this.root() + 12 + n, .09, i * .07, 'ui')); break;
      case 'star': [0, 7, 12, 16, 19].forEach((n, i) => this.pluck(this.root() + 12 + n, .13, i * .09, 'ui')); break;
      case 'fail': [7, 3, 0].forEach((n, i) => this.pluck(this.root() + n, .1, i * .16, 'ui')); break;
      case 'horn': for (const f of [233, 294, 350]) T({ f0: f, d: 1.5, a: .05, v: .07, type: 'sawtooth', verb: .4 }); break;
      case 'crowd': N({ f0: 700, f1: 1300, d: 1.8, v: .12, a: .3, q: .9, pink: 1, verb: .4 }); for (let i = 0; i < 4; i++) T({ at: .1 + i * .14, f0: 1900 + i * 130, f1: 2900, gl: .16, d: .32, v: .012, verb: .5 }); break;
    }
  }

  /** s: { speed 0..1, slide, barrel, crash, height, under, air, rain, wind, active } */
  update(dt, s, pan = 0) {
    const c = this.ctx; if (!c) return; const t = c.currentTime, b = this.b, set = (p, v, k = .09) => p.setTargetAtTime(v, t, k), hot = s.active ? 1 : .55;
    set(b.sea.g, .30 + .06 * Math.sin(t * .35), .4); set(b.roar.g, (.20 + .55 * s.crash) * lerp(.7, 1.5, s.height) * hot); set(b.sub.g, s.crash * lerp(.2, 1.1, s.height) * hot); set(b.crash.g, .16 * s.crash * (1 - s.barrel * .5) * hot); set(b.crash.f.frequency, lerp(1200, 620, s.height));
    set(b.tube.g, .85 * s.barrel, .16); set(b.tube.f.frequency, 190 + 50 * Math.sin(t * 2.2) + 60 * s.speed); set(b.tubeHi.g, .07 * s.barrel); set(this.tubeG.gain, .10 * s.barrel, .2); set(this.tubeOsc.frequency, 54 + 7 * Math.sin(t * 1.3));
    set(b.board.g, .10 * s.speed * s.speed * (1 - s.air), .05); set(b.board.f.frequency, 1500 + 2600 * s.speed); set(b.carve.g, .22 * s.slide * (1 - s.air), .04); set(b.wind.g, (.05 + .16 * s.air + .10 * s.speed + .22 * s.wind)); set(b.wind.f.frequency, 380 + 420 * s.speed + 130 * Math.sin(t * .8)); set(b.rain.g, .07 * s.rain);
    for (const k of ['roar', 'crash']) b[k].p && set(b[k].p, pan * .7); set(this.under.frequency, s.under ? 420 : 20000, s.under ? .05 : .12);
    this.energy = lerp(this.energy, s.energy ?? 0, 1 - Math.exp(-dt * .8)); this.band(t);
  }

  root() { return this.level?.root ?? 52; }
  setLevel(m) { this.level = m; this.seed = rng((m?.root || 50) * 31); this.prog = null; this.step = 0; }
  hz(n) { return 440 * Math.pow(2, (n - 69) / 12); }

  pluck(n, v, at = 0, bus) { const c = this.ctx; if (!c) return; const t = c.currentTime + at; this.voice(n, t, { v, a: .004, d: 1.1, type: 'triangle', cut: 3200, to: bus === 'ui' ? this.ui : this.music, send: .5 }); }
  voice(n, t, o) {
    const c = this.ctx, f = this.hz(n), g = c.createGain(), l = c.createBiquadFilter(); l.type = 'lowpass'; l.frequency.setValueAtTime(o.cut, t); if (o.cut2) l.frequency.exponentialRampToValueAtTime(o.cut2, t + o.d); l.Q.value = o.q ?? .8;
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(.0002, o.v), t + o.a); if (o.hold) g.gain.setValueAtTime(Math.max(.0002, o.v), t + o.hold); g.gain.exponentialRampToValueAtTime(.0001, t + o.d);
    for (const dt of o.det || [0]) { const s = c.createOscillator(); s.type = o.type; s.frequency.value = f; s.detune.value = dt; s.connect(l); s.start(t); s.stop(t + o.d + .05); }
    l.connect(g); g.connect(o.to || this.music); if (o.send) { const q = c.createGain(); q.gain.value = o.send; g.connect(q); q.connect(this.verb); } if (o.echo) g.connect(this.delay);
  }

  /** Small generative band: pads, bass, plucked guitar, brushed drums. Layers follow the action. */
  band(now) {
    const m = this.level; if (!m || this.vol.music <= .01) { this.next = now + .1; return; } if (this.next < now - .3) this.next = now + .05;
    const c = this.ctx, sp = 60 / m.tempo / 4, R = this.seed, md = m.mode, deg = (i) => m.root + md[((i % md.length) + md.length) % md.length] + 12 * Math.floor(i / md.length);
    const night = m.mood === 'night' || m.mood === 'cold', storm = m.mood === 'storm', E = this.energy;
    while (this.next < now + .18) {
      const s = this.step % 64, bar = Math.floor(this.step / 16), t = this.next + (s % 2 ? sp * (storm ? 0 : .14) : 0); this.prog ||= [0, 3, 1, 4].map((x) => x);
      const ch = this.prog[bar % 4];
      if (s % 16 === 0) { for (const k of [0, 2, 4]) this.voice(deg(ch + k) + (k ? 12 : 0), t, { v: night ? .034 : .026, a: 1.2, hold: sp * 12, d: sp * 22, type: 'sawtooth', det: [-7, 6], cut: 420 + 900 * E, cut2: 300, send: .8 }); if (bar % 16 === 15) this.prog = this.prog.map((x) => (R() < .4 ? Math.floor(R() * 5) : x)); }
      const bp = storm ? [0, 3, 6, 8, 11, 14] : [0, 6, 10]; if (E > .12 && bp.includes(s % 16)) this.voice(deg(ch) - 12, t, { v: .15 * smooth(.1, .4, E), a: .008, d: sp * 3.4, type: storm ? 'sawtooth' : 'triangle', cut: storm ? 380 : 620, cut2: 160 });
      if (R() < (night ? .20 : .30) + .22 * E && s % 2 === 0) this.voice(deg(ch + Math.floor(R() * 7)) + 12, t, { v: .035 + .035 * R(), a: .003, d: 1.1, type: 'triangle', cut: 2600, cut2: 500, send: .5, echo: 1 });
      if (E > .3) { const k = smooth(.3, .7, E); if (s % 16 === 0 || s % 16 === 10 || (storm && s % 4 === 0)) this.drum('kick', t, .55 * k); if (s % 16 === 4 || s % 16 === 12) this.drum('snare', t, .17 * k); if (s % 2 === 0) this.drum('hat', t, (.035 + .03 * (s % 4 === 2)) * k); }
      this.next += sp; this.step++;
    }
  }
  drum(k, t, v) {
    const c = this.ctx, g = c.createGain(); g.connect(this.music); g.gain.setValueAtTime(v, t);
    if (k === 'kick') { const o = c.createOscillator(); o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(42, t + .11); g.gain.exponentialRampToValueAtTime(.0001, t + .34); o.connect(g); o.start(t); o.stop(t + .36); return; }
    const s = c.createBufferSource(); s.buffer = this.white; const f = c.createBiquadFilter(); f.type = k === 'hat' ? 'highpass' : 'bandpass'; f.frequency.value = k === 'hat' ? 7800 : 1900; f.Q.value = .7; const d = k === 'hat' ? .05 : .20; g.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(f); f.connect(g); s.start(t, Math.random() * 3); s.stop(t + d + .02);
  }
}
