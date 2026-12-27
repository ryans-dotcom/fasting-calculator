// An original synth soundtrack played live, plus engine noise.
const { clamp } = kit
const KEYS = [[0, [[0, 3, 7, 10], [8, 12, 15, 19], [3, 7, 10, 14], [10, 14, 17, 20]]], [-3, [[0, 3, 7, 14], [5, 8, 12, 15], [8, 12, 15, 19], [7, 11, 14, 17]]], [2, [[0, 3, 7, 10], [3, 7, 10, 14], [10, 14, 17, 21], [5, 9, 12, 15]]], [-5, [[0, 3, 7, 10], [-2, 2, 5, 9], [8, 12, 15, 19], [7, 10, 14, 17]]]]
const HOOKS = [[7, -1, 10, 7, -1, 12, -1, 10, 7, -1, 5, -1, 3, -1, 5, -1], [12, -1, -1, 10, -1, -1, 7, -1, 10, -1, 12, -1, 15, -1, 14, -1], [3, -1, 7, -1, 10, -1, 14, 12, -1, 10, -1, 7, -1, -1, 5, -1], [0, 7, -1, 12, -1, 7, 10, -1, 15, -1, 14, -1, 10, -1, 12, -1]]
const hz = (n) => 55 * 2 ** (n / 12)
export class Sound {
  constructor() { this.on = kit.load('redline-music', true); this.step = 0; this.next = 0; this.mood = 0; this.song = 0; this.bpm = 124 }
  toggle() { this.on = !this.on; kit.store('redline-music', this.on); if (this.bus) this.bus.gain.value = this.on ? 0.55 : 0 }
  setup() {
    const a = kit.audio(); if (!a) return false
    if (this.ac) return true
    const { ac, out } = a; this.ac = ac; this.out = out
    this.bus = ac.createGain(); this.bus.gain.value = this.on ? 0.55 : 0; this.lp = ac.createBiquadFilter(); this.lp.type = 'lowpass'; this.lp.frequency.value = 900
    this.duck = ac.createGain(); this.duck.connect(this.lp); this.drum = ac.createGain(); this.drum.connect(this.lp); this.lp.connect(this.bus).connect(out)
    const d = ac.createDelay(1); d.delayTime.value = 60 / this.bpm * 0.75; const f = ac.createGain(); f.gain.value = 0.36; this.echo = ac.createGain(); this.echo.gain.value = 0.42; this.echo.connect(d); d.connect(f).connect(d); d.connect(this.duck)
    const b = (this.hiss = ac.createBuffer(1, ac.sampleRate, ac.sampleRate)).getChannelData(0); for (let i = 0; i < b.length; i++) b[i] = Math.random() * 2 - 1
    // engine
    const g = (v) => { const n = ac.createGain(); n.gain.value = v; return n }, o = (t) => { const n = ac.createOscillator(); n.type = t; n.start(); return n }
    this.e = { a: o('sawtooth'), b: o('square'), c: o('sawtooth'), f: ac.createBiquadFilter(), g: g(0), w: ac.createBufferSource(), wf: ac.createBiquadFilter(), wg: g(0), sk: g(0), sf: ac.createBiquadFilter(), wh: o('sine'), whg: g(0) }
    const e = this.e; e.f.type = 'lowpass'; e.f.Q.value = 3; const s1 = g(0.5), s2 = g(0.26), s3 = g(0.3); e.a.connect(s1).connect(e.f); e.b.connect(s2).connect(e.f); e.c.connect(s3).connect(e.f); e.f.connect(e.g).connect(out)
    e.w.buffer = this.hiss; e.w.loop = true; e.w.start(); e.wf.type = 'bandpass'; e.wf.Q.value = 0.6; e.w.connect(e.wf).connect(e.wg).connect(out); e.sf.type = 'bandpass'; e.sf.frequency.value = 1500; e.sf.Q.value = 5; e.w.connect(e.sf).connect(e.sk).connect(out); e.wh.connect(e.whg).connect(out)
    this.next = ac.currentTime + 0.05
    return true
  }
  note(t, f, d, type, v, cut, to, bus = this.duck, wide = 0) {
    const { ac } = this, g = ac.createGain(), l = ac.createBiquadFilter(); l.type = 'lowpass'; l.Q.value = 4; l.frequency.setValueAtTime(cut, t); l.frequency.exponentialRampToValueAtTime(Math.max(60, to), t + d)
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.006); g.gain.setValueAtTime(v, t + d * 0.5); g.gain.exponentialRampToValueAtTime(0.0001, t + d); l.connect(g).connect(bus)
    for (const c of wide ? [-wide, wide] : [0]) { const o = ac.createOscillator(); o.type = type; o.frequency.value = f; o.detune.value = c; o.connect(l); o.start(t); o.stop(t + d + 0.03) }
    return g
  }
  hit(t, d, v, f, type) { const { ac } = this, s = ac.createBufferSource(), l = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = this.hiss; l.type = type; l.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d); s.connect(l).connect(g).connect(this.drum); s.start(t, Math.random() * 0.8, d + 0.02) }
  tick() {
    if (!this.setup() || this.ac.state !== 'running') return
    const ac = this.ac, len = 60 / this.bpm / 4
    if (this.next < ac.currentTime - 0.3) this.next = ac.currentTime + 0.05
    this.lp.frequency.setTargetAtTime([700, 1500, 15000][this.mood], ac.currentTime, 0.35)
    if (!this.on) { this.next = ac.currentTime + 0.05; return }
    while (this.next < ac.currentTime + 0.14) {
      const t = this.next, i = this.step % 16, bar = Math.floor(this.step / 16), [root, prog] = KEYS[this.song % 4], ch = prog[bar % 4], hook = HOOKS[(this.song + (bar >> 3)) % 4], part = Math.floor(bar / 8) % 4
      if (i % 4 === 0) { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(165, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.11); g.gain.setValueAtTime(0.85, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.27); o.connect(g).connect(this.drum); o.start(t); o.stop(t + 0.3); this.duck.gain.cancelScheduledValues(t); this.duck.gain.setValueAtTime(0.25, t); this.duck.gain.linearRampToValueAtTime(1, t + len * 2.6) }
      if (i % 8 === 4) { this.hit(t, 0.2, 0.42, 1900, 'bandpass'); this.hit(t, 0.12, 0.2, 5200, 'highpass') }
      if (part || bar % 8 > 3) this.hit(t, i % 4 === 2 ? 0.12 : 0.035, i % 4 === 2 ? 0.16 : 0.07, 8200, 'highpass')
      if (i % 4) this.note(t, hz(root + ch[0] + (i % 8 === 6 ? 12 : 0)), len * 0.95, 'sawtooth', 0.3, 900, 160, this.duck, 7)
      const n = ch[[0, 2, 1, 3, 2, 3, 1, 2][i % 8]] + 24 + (i % 16 > 11 ? 12 : 0); if (part !== 0 || i % 2 === 0) { const g = this.note(t, hz(root + n), len * 0.9, 'square', 0.055, 3600, 700); g.connect(this.echo) }
      if (i === 0) for (const q of ch) this.note(t, hz(root + q + 12), len * 15.5, 'sawtooth', 0.034, 1500, 700, this.duck, 11)
      if (part >= 2 && hook[i] >= 0) { const g = this.note(t, hz(root + hook[i] + 36), len * 1.7, 'sawtooth', 0.085, 5200, 1500, this.duck, 9); g.connect(this.echo) }
      if (bar % 8 === 7 && i > 11) this.hit(t, 0.1, 0.12 + (i - 11) * 0.06, 1400 + i * 120, 'bandpass')
      this.step++; this.next += len
    }
  }
  /** v in m/s, load 0..1 */
  engine(live, c, scrape, rain) {
    const gears = [0, 0.16, 0.3, 0.46, 0.64, 0.83, 1.4], u = live ? c.v / c.top : 0; let g = 0; while (g < 5 && u > gears[g + 1]) g++
    const rev = clamp((u - gears[g]) / (gears[g + 1] - gears[g]), 0, 1); this.rev = live ? 0.35 + rev * 0.65 : 0; this.gear = g + 1
    if (!this.ac) return
    const e = this.e, t = this.ac.currentTime, set = (p, v, k = 0.05) => p.setTargetAtTime(v, t, k)
    const f = 46 + (g * 0.12 + 0.55 + rev * 0.75) * 88 * (live ? 1 : 0.3)
    set(e.a.frequency, f); set(e.b.frequency, f * 0.5); set(e.c.frequency, f * 1.503); set(e.f.frequency, 380 + rev * 1500 + (live ? c.boost * 2600 : 0)); set(e.g.gain, live ? 0.085 + c.boost * 0.035 : 0, 0.1)
    set(e.wf.frequency, 500 + u * 1700); set(e.wg.gain, live ? u * u * 0.12 + c.boost * 0.09 : rain * 0.03, 0.1); set(e.sk.gain, live ? Math.max(c.drift * 0.17 * Math.min(1, c.v / 30), scrape * 0.24) : 0, 0.05); set(e.sf.frequency, scrape ? 3300 : 1250 + c.v * 6)
    set(e.wh.frequency, 1800 + rev * 2600 + (live ? c.boost * 1500 : 0)); set(e.whg.gain, live ? 0.006 + rev * 0.01 + c.boost * 0.013 : 0, 0.1)
  }
}
