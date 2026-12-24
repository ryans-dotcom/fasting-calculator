// Everything you hear is synthesised here: a slow generative score, the engine, and the jump.
export class Audio {
  constructor() { this.on = false; this.music = .7; this.sfx = .8 }
  start() {
    if (this.on) { this.ctx.resume?.(); return }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return
    let c; try { c = this.ctx = new C() } catch { return }
    this.on = true; const g = (v, to) => { const n = c.createGain(); n.gain.value = v; if (to) n.connect(to); return n }
    const comp = c.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 4; comp.connect(c.destination); this.master = g(.9, comp)
    this.mus = g(this.music, this.master); this.fx = g(this.sfx, this.master)
    // reverb from shaped noise
    const len = c.sampleRate * 4.5, ir = c.createBuffer(2, len, c.sampleRate); for (let k = 0; k < 2; k++) { const d = ir.getChannelData(k); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6) }
    const rv = c.createConvolver(); rv.buffer = ir; this.wet = g(.55, null); this.wet.connect(rv); rv.connect(this.mus)
    const dl = c.createDelay(2), fb = g(.46, dl); dl.delayTime.value = .62; dl.connect(fb); this.echo = g(.5, dl); dl.connect(this.wet); const eo = g(.35, this.mus); dl.connect(eo)
    this.padF = c.createBiquadFilter(); this.padF.type = 'lowpass'; this.padF.frequency.value = 700; this.padF.Q.value = .6; this.padF.connect(g(.5, this.mus)); this.padF.connect(this.wet)
    // engine: filtered noise plus a low pair of oscillators
    const nb = this.noise = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), nd = nb.getChannelData(0); let b = 0; for (let i = 0; i < nd.length; i++) { b = b * .97 + (Math.random() * 2 - 1) * .09; nd[i] = b * 3 }
    const ns = c.createBufferSource(); ns.buffer = nb; ns.loop = true; this.engF = c.createBiquadFilter(); this.engF.type = 'lowpass'; this.engF.frequency.value = 180; this.eng = g(0, this.fx); ns.connect(this.engF); this.engF.connect(this.eng); ns.start()
    this.o1 = c.createOscillator(); this.o1.type = 'sawtooth'; this.o2 = c.createOscillator(); this.o2.type = 'triangle'; const of = this.of = c.createBiquadFilter(); of.type = 'lowpass'; of.frequency.value = 160; const og = this.og = g(0, this.fx); this.o1.connect(of); this.o2.connect(of); of.connect(og); this.o1.frequency.value = 48; this.o2.frequency.value = 72.4; this.o1.start(); this.o2.start()
    this.mood(this.seed ?? 1); this.nextChord = c.currentTime + .1; this.nextNote = c.currentTime + 3
    this.timer = setInterval(() => this.tick(), 200)
  }
  volume(m, s) { this.music = m; this.sfx = s; if (!this.on) return; this.mus.gain.setTargetAtTime(m, this.ctx.currentTime, .1); this.fx.gain.setTargetAtTime(s, this.ctx.currentTime, .1) }
  mood(seed) { this.seed = seed; const S = [[0, 2, 4, 7, 9], [0, 3, 5, 7, 10], [0, 2, 4, 6, 9, 11], [0, 2, 3, 7, 9]], P = [[[0, 7, 16, 23], [9, 16, 24, 28], [5, 12, 21, 28], [7, 14, 21, 26]], [[0, 7, 15, 22], [8, 15, 24, 27], [3, 10, 19, 26], [10, 17, 22, 26]], [[0, 7, 14, 18], [2, 9, 18, 23], [9, 16, 23, 26], [4, 11, 18, 23]], [[0, 7, 15, 21], [5, 12, 21, 24], [2, 9, 17, 24], [7, 14, 22, 26]]]; const k = seed % 4; this.scale = S[k]; this.prog = P[k]; this.root = 41 + (seed >> 3) % 9; this.step = 0 }
  hz(n) { return 440 * Math.pow(2, (n - 69) / 12) }
  tick() {
    const c = this.ctx, t = c.currentTime; if (c.state !== 'running') return
    if (t > this.nextChord - .3) { const ch = this.prog[this.step++ % this.prog.length], T = Math.max(t, this.nextChord), D = 11 + Math.random() * 4; ch.forEach((n, i) => this.pad(this.hz(this.root + n), T + i * .5, D, .05 - i * .006)); this.nextChord = T + D - 2.5; this.padF.frequency.setTargetAtTime(450 + Math.random() * 1100, T, 4) }
    if (t > this.nextNote) { const n = this.scale[Math.random() * this.scale.length | 0] + 12 * (2 + (Math.random() * 3 | 0)); this.bell(this.hz(this.root + n), t + .05, .05); if (Math.random() < .35) this.bell(this.hz(this.root + n + 7), t + .36, .03); this.nextNote = t + .8 + Math.random() * 4.5 }
  }
  env(g, t, a, peak, d) { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.setTargetAtTime(0, t + a, d) }
  pad(f, t, D, v) { const c = this.ctx, g = c.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + D * .4); g.gain.linearRampToValueAtTime(0, t + D); g.connect(this.padF); for (const [ty, d] of [['sawtooth', -5], ['sawtooth', 6], ['triangle', 0]]) { const o = c.createOscillator(); o.type = ty; o.frequency.value = f; o.detune.value = d; o.connect(g); o.start(t); o.stop(t + D + .1) } }
  bell(f, t, v) { const c = this.ctx, o = c.createOscillator(), m = c.createOscillator(), mg = c.createGain(), g = c.createGain(); o.frequency.value = f; m.frequency.value = f * 2.76; mg.gain.setValueAtTime(f * 1.1, t); mg.gain.setTargetAtTime(0, t, .25); m.connect(mg); mg.connect(o.frequency); this.env(g, t, .008, v, .9); o.connect(g); g.connect(this.echo); g.connect(this.wet); for (const x of [o, m]) { x.start(t); x.stop(t + 6) } }
  engine(p, b) { if (!this.on) return; const t = this.ctx.currentTime; this.eng.gain.setTargetAtTime(.05 + p * .2 + b * .4, t, .15); this.engF.frequency.setTargetAtTime(110 + p * 280 + b * 1300, t, .2); this.og.gain.setTargetAtTime(.02 + p * .05 + b * .05, t, .2); this.o1.frequency.setTargetAtTime(42 + p * 26 + b * 34, t, .3); this.o2.frequency.setTargetAtTime(63.5 + p * 39 + b * 52, t, .3); this.of.frequency.setTargetAtTime(130 + p * 160 + b * 300, t, .3) }
  sweep(f0, f1, dur, vol, q = 1, type = 'bandpass') { if (!this.on) return; const c = this.ctx, t = c.currentTime, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.noise; s.loop = true; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + dur * .7); g.gain.linearRampToValueAtTime(0, t + dur); s.connect(f); f.connect(g); g.connect(this.fx); g.connect(this.wet); s.start(t); s.stop(t + dur + .05); return g }
  tone(f0, f1, dur, vol, type = 'sine') { if (!this.on) return; const c = this.ctx, t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + Math.min(.03, dur * .2)); g.gain.exponentialRampToValueAtTime(.0001, t + dur); o.connect(g); g.connect(this.fx); g.connect(this.wet); o.start(t); o.stop(t + dur + .05) }
  charge() { this.sweep(200, 4200, 1.9, .9, 1.4); this.tone(55, 440, 1.9, .16, 'sawtooth') }
  punch() { this.tone(120, 24, 1.6, .9); this.sweep(5200, 160, 1.4, 1.1, .5, 'lowpass'); if (this.on) { const c = this.ctx, t = c.currentTime; this.drone = this.sweep(300, 900, 60, .6, .7); this.drone.gain.cancelScheduledValues(t); this.drone.gain.setValueAtTime(0, t); this.drone.gain.linearRampToValueAtTime(.7, t + 1) } }
  arrive() { if (this.drone) { const t = this.ctx.currentTime; this.drone.gain.cancelScheduledValues(t); this.drone.gain.setTargetAtTime(0, t, .12); this.drone = null } this.tone(300, 34, 1.8, .8); this.sweep(3000, 90, 2.2, 1, .5, 'lowpass') }
  found() { if (!this.on) return; const t = this.ctx.currentTime;[0, 4, 7, 12].forEach((n, i) => this.bell(this.hz(this.root + 36 + n), t + i * .11, .07)) }
  gate() { this.found(); this.sweep(500, 6000, 1.1, .8, 2) }
  tap() { this.tone(880, 700, .07, .05) } snap() { this.sweep(2500, 5200, .1, .7, 3); this.tone(1500, 900, .06, .05, 'square') }
  bump() { this.tone(90, 38, .35, .5) }
}
