// Every sound and every song, made on the spot from oscillators and noise.
let ac = null, sfx = null, mus = null, out = null, noise = null, crowd = null
const vol = { sfx: 0.8, music: 0.55 }
const now = () => ac.currentTime

function wake() {
  if (!ac) {
    const A = window.AudioContext || window.webkitAudioContext
    if (!A) return
    ac = new A()
    out = ac.createDynamicsCompressor(); out.threshold.value = -14; out.ratio.value = 5; out.connect(ac.destination)
    sfx = ac.createGain(); mus = ac.createGain(); sfx.connect(out); mus.connect(out)
    // a short room echo, so hits sound like they are in a hard box
    const ir = ac.createBuffer(2, ac.sampleRate * 0.9, ac.sampleRate)
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3.4 }
    const cv = ac.createConvolver(), wet = ac.createGain(); cv.buffer = ir; wet.gain.value = 0.22; sfx.connect(cv).connect(wet).connect(out)
    noise = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const b = noise.getChannelData(0); for (let i = 0; i < b.length; i++) b[i] = Math.random() * 2 - 1
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noise; s.loop = true; f.type = 'bandpass'; f.frequency.value = 620; f.Q.value = 0.5; g.gain.value = 0; s.connect(f).connect(g).connect(out); s.start(); crowd = { g, f }
    setVolume()
  }
  if (ac.state !== 'running') ac.resume()
}
for (const t of ['pointerdown', 'keydown', 'touchend']) addEventListener(t, wake, { passive: true })
document.addEventListener('visibilitychange', () => { if (ac) document.hidden ? ac.suspend() : ac.resume() })
export function setVolume(s = vol.sfx, m = vol.music) { vol.sfx = s; vol.music = m; if (ac) { sfx.gain.setTargetAtTime(s, now(), 0.03); mus.gain.setTargetAtTime(m * 0.5, now(), 0.05) } }

function env(g, t, v, a, d) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(0.0002, v), t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d) }
function tone({ f = 440, to = f, d = 0.15, v = 0.3, type = 'sine', at = 0, a = 0.004, pan = 0, dest = sfx, cut = 0, curve = 0 }) {
  if (!ac) return
  const t = Math.max(now(), at || now()), o = ac.createOscillator(), g = ac.createGain()
  o.type = type; o.frequency.setValueAtTime(f, t); if (to !== f) o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + (curve || d))
  env(g, t, v, a, d)
  let n = o.connect(g)
  if (cut) { const l = ac.createBiquadFilter(); l.type = 'lowpass'; l.frequency.setValueAtTime(cut, t); l.frequency.exponentialRampToValueAtTime(Math.max(120, cut * 0.35), t + d); l.Q.value = 3; n = n.connect(l) }
  if (pan) { const p = ac.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, pan)); n = n.connect(p) }
  n.connect(dest); o.start(t); o.stop(t + a + d + 0.05)
}
function hiss({ d = 0.1, v = 0.3, f = 1200, to = f, q = 1, type = 'bandpass', at = 0, a = 0.002, pan = 0, dest = sfx }) {
  if (!ac) return
  const t = Math.max(now(), at || now()), s = ac.createBufferSource(), l = ac.createBiquadFilter(), g = ac.createGain()
  s.buffer = noise; s.loop = true; l.type = type; l.Q.value = q; l.frequency.setValueAtTime(f, t); if (to !== f) l.frequency.exponentialRampToValueAtTime(Math.max(30, to), t + d)
  env(g, t, v, a, d)
  let n = s.connect(l).connect(g)
  if (pan) { const p = ac.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, pan)); n = n.connect(p) }
  n.connect(dest); s.start(t, Math.random() * 1.5); s.stop(t + a + d + 0.05)
}
const later = (s) => (ac ? now() + s : 0), r = (a, b) => a + Math.random() * (b - a)

export const play = {
  hit(q, type, star, pan) {
    const k = type === 'lob' ? 0.6 : 1
    tone({ f: r(330, 360) * (q === 1 ? 1.25 : 1), to: 120, d: 0.09, v: 0.55 * k, type: 'triangle', pan }); hiss({ f: 2600, to: 700, d: 0.06, v: 0.55 * k, q: 0.8, pan }); tone({ f: 170, to: 60, d: 0.12, v: 0.5 * k, pan })
    if (q === 1) { tone({ f: 1320, d: 0.28, v: 0.13, pan }); tone({ f: 1980, d: 0.34, v: 0.09, at: later(0.03), pan }) }
    if (star) { hiss({ f: 300, to: 5000, d: 0.5, v: 0.5, q: 0.6 }); tone({ f: 90, to: 32, d: 0.7, v: 0.9 }); tone({ f: 660, to: 1760, d: 0.4, v: 0.16, type: 'sawtooth', cut: 4000 }) }
  },
  wall(s, pan) { const v = Math.min(0.55, s / 34); tone({ f: r(200, 235), to: 75, d: 0.1, v: v * 1.1, pan }); hiss({ f: 1500, to: 380, d: 0.05, v: v * 0.8, pan }) },
  floor(s, pan) { const v = Math.min(0.4, s / 17); tone({ f: r(145, 170), to: 58, d: 0.1, v: v * 1.2, pan }); hiss({ f: 700, to: 240, d: 0.04, v: v * 0.5, pan }) },
  bumper() { tone({ f: 880, to: 1500, d: 0.12, v: 0.3, type: 'square', cut: 4000 }); tone({ f: 1320, to: 2200, d: 0.16, v: 0.16, type: 'square', at: later(0.05), cut: 5000 }) },
  squeak(pan) { const f = r(1500, 2300); tone({ f, to: f * r(1.15, 1.5), d: r(0.05, 0.1), v: 0.05, type: 'sawtooth', pan, cut: 5000 }) },
  step(pan) { tone({ f: r(85, 110), to: 50, d: 0.045, v: 0.1, pan }) },
  whoosh(k = 1) { hiss({ f: 500, to: 2200, d: 0.16, v: 0.16 * k, q: 1.4, a: 0.05 }) },
  dive() { hiss({ f: 300, to: 1400, d: 0.3, v: 0.3, a: 0.05 }); tone({ f: 90, to: 45, d: 0.2, v: 0.5, at: later(0.3) }); hiss({ f: 900, to: 300, d: 0.35, v: 0.16, at: later(0.32) }) },
  point(won) { (won ? [523, 659, 784, 1047] : [392, 349, 294]).forEach((f, i) => tone({ f, d: 0.24, v: 0.17, type: 'triangle', at: later(i * 0.075) })) },
  star() { [784, 988, 1175, 1568].forEach((f, i) => tone({ f, d: 0.32, v: 0.13, type: 'triangle', at: later(i * 0.05) })); hiss({ f: 6000, d: 0.5, v: 0.06, type: 'highpass' }) },
  tell() { tone({ f: 1175, d: 0.1, v: 0.2, type: 'square', cut: 4000 }); tone({ f: 1760, d: 0.26, v: 0.2, type: 'square', at: later(0.09), cut: 5000 }) },
  weak() { tone({ f: 900, to: 200, d: 0.5, v: 0.22, type: 'sawtooth', cut: 2400 }); for (let i = 0; i < 4; i++) tone({ f: 1900 - i * 240, d: 0.12, v: 0.08, at: later(0.1 + i * 0.09) }) },
  bell(n = 1) { for (let i = 0; i < n; i++) for (const [f, v] of [[830, 0.34], [1245, 0.2], [2080, 0.13], [2790, 0.07]]) tone({ f, d: 1.3, v, at: later(i * 0.24) }) },
  count(n) { tone({ f: 392 + n * 14, d: 0.22, v: 0.26, type: 'square', cut: 1800 }); tone({ f: 110, to: 60, d: 0.16, v: 0.4 }) },
  thud() { tone({ f: 120, to: 28, d: 0.5, v: 1 }); hiss({ f: 500, to: 90, d: 0.4, v: 0.5, type: 'lowpass' }) },
  click() { tone({ f: 620, to: 900, d: 0.05, v: 0.12, type: 'triangle' }) },
  hover() { tone({ f: 480, d: 0.03, v: 0.05, type: 'triangle' }) },
  confirm() { tone({ f: 440, d: 0.08, v: 0.16, type: 'triangle' }); tone({ f: 880, d: 0.18, v: 0.16, type: 'triangle', at: later(0.07) }) },
  mash() { tone({ f: r(200, 260), to: 420, d: 0.06, v: 0.16, type: 'square', cut: 2000 }) },
  pick() { tone({ f: 660, to: 1320, d: 0.14, v: 0.18, type: 'square', cut: 4200 }) },
  use(k) {
    if (k === 'freeze') { for (let i = 0; i < 7; i++) tone({ f: 2600 - i * 170, d: 0.18, v: 0.08, at: later(i * 0.03) }); hiss({ f: 5200, to: 1400, d: 0.5, v: 0.2 }) } else if (k === 'chicken') play.cluck(3)
    else if (k === 'rocket' || k === 'fire') { hiss({ f: 260, to: 2600, d: 0.6, v: 0.4, a: 0.04 }); tone({ f: 80, to: 220, d: 0.5, v: 0.3, type: 'sawtooth', cut: 900 }) } else if (k === 'shrink') tone({ f: 1100, to: 160, d: 0.55, v: 0.2, type: 'square', cut: 3000 })
    else if (k === 'big') tone({ f: 130, to: 620, d: 0.5, v: 0.24, type: 'square', cut: 2200 })
    else { tone({ f: 520, to: 1040, d: 0.2, v: 0.18, type: 'triangle' }); tone({ f: 780, to: 1560, d: 0.25, v: 0.12, type: 'triangle', at: later(0.08) }) }
  },
  cluck(n = 1) { for (let i = 0; i < n; i++) { const t = i * 0.13, f = r(620, 800); tone({ f, to: f * 1.5, d: 0.05, v: 0.2, type: 'sawtooth', at: later(t), cut: 3000 }); tone({ f: f * 1.5, to: f * 0.8, d: 0.05, v: 0.16, type: 'sawtooth', at: later(t + 0.05), cut: 3000 }) } },
  slip() { tone({ f: 420, to: 1500, d: 0.28, v: 0.22 }); tone({ f: 130, to: 40, d: 0.35, v: 0.8, at: later(0.3) }) },
  bonk() { tone({ f: 620, to: 230, d: 0.18, v: 0.45, type: 'triangle' }); tone({ f: 940, to: 340, d: 0.12, v: 0.2, type: 'square', cut: 2500 }) },
  freezeBall() { tone({ f: 200, to: 60, d: 0.55, v: 0.5, type: 'sawtooth', cut: 1500 }) },
  thaw() { tone({ f: 60, to: 34, d: 0.6, v: 1 }); hiss({ f: 200, to: 90, d: 0.4, v: 0.5, type: 'lowpass' }) },
  dark() { tone({ f: 300, to: 40, d: 0.9, v: 0.4, type: 'sawtooth', cut: 900 }) },
  cheer(k = 1) {
    if (!ac) return
    const t = now(), g = crowd.g.gain; g.cancelScheduledValues(t); g.setTargetAtTime(0.16 * k * vol.sfx, t, 0.07); g.setTargetAtTime(crowd.base || 0, t + 0.5 + k * 1.1, 0.7); crowd.f.frequency.setTargetAtTime(900 + 500 * k, t, 0.1); crowd.f.frequency.setTargetAtTime(560, t + 0.8 + k, 0.6)
    for (let i = 0; i < 5 * k; i++) { const f = r(700, 1300); tone({ f, to: f * r(1.2, 1.7), d: r(0.25, 0.5), v: 0.022, at: later(r(0, 0.9)), type: 'sawtooth', cut: 2400, pan: r(-1, 1) }) }
    for (let i = 0; i < 26 * k; i++) hiss({ f: r(1100, 2300), d: 0.025, v: r(0.03, 0.09), at: later(r(0.05, 1.4 + k * 0.8)), q: 2, pan: r(-1, 1) })
  },
  ooh() { if (!ac) return; for (let i = 0; i < 9; i++) { const f = r(150, 260); tone({ f: f * 1.15, to: f * 0.8, d: r(0.5, 0.8), v: 0.03, type: 'sawtooth', cut: 900, a: 0.09, pan: r(-1, 1) }) } hiss({ f: 640, to: 380, d: 0.7, v: 0.12, a: 0.1, q: 1.2 }) },
  /** Nonsense speech, one blip per letter or two, in each character's own pitch. */
  babble(text, pitch = 180) {
    if (!ac) return 0
    const s = text.replace(/[^a-z .!?]/gi, ''), V = { a: [800, 1200], e: [500, 1900], i: [320, 2300], o: [500, 900], u: [350, 800] }
    let t = 0
    for (let i = 0; i < Math.min(s.length, 46); i += 2) {
      const ch = s.slice(i, i + 2).toLowerCase()
      if (/[ .!?]/.test(ch[0])) { t += 0.045; continue }
      const f = V[ch.match(/[aeiou]/)?.[0] || 'aeiou'[i % 5]], p = pitch * r(0.9, 1.16) * (s.includes('?') && i > s.length - 6 ? 1.35 : 1)
      const st = later(t), o = ac.createOscillator(), g = ac.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(p, st); o.frequency.linearRampToValueAtTime(p * r(0.86, 1.08), st + 0.07); env(g, st, 0.26, 0.012, 0.062)
      for (const q of f) { const b = ac.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = q * (pitch > 240 ? 1.15 : 1); b.Q.value = 7; o.connect(b).connect(g) }
      g.connect(sfx); o.start(st); o.stop(st + 0.1); t += 0.07
    }
    return t
  },
  ambience(k) { if (ac) { crowd.base = k * 0.02 * vol.sfx; crowd.g.gain.setTargetAtTime(crowd.base, now(), 0.8) } else setTimeout(() => play.ambience(k), 1200) },
}

/* ---------- songs ---------- */
// Each line is a bar of 16 steps. Numbers and letters are steps of the scale, '.' is a rest.
const MINOR = [0, 2, 3, 5, 7, 8, 10], DORIAN = [0, 2, 3, 5, 7, 9, 10], MAJOR = [0, 2, 4, 5, 7, 9, 11], HARM = [0, 2, 3, 5, 7, 8, 11]
const SONGS = {
  menu: { bpm: 104, root: 41, scale: DORIAN, chords: [0, 0, 3, 4], kick: 'x..x..x.x..x....', snare: '....x.......x..x', hat: 'x.xxx.xxx.xxx.xx', bass: ['0..0.24.0..6.4.2', '0..0.24.7..6.4.2'], stab: '..x..x....x..x..', lead: ['4.6.7...6.4.2...', '................', '9.7.6...4.6.7...', '................'], voice: 'organ' },
  gym: { bpm: 116, root: 43, scale: MAJOR, chords: [0, 3, 0, 4], kick: 'x...x...x...x.x.', snare: '....x.......x...', hat: '..x...x...x...x.', bass: ['0.0.4.4.5.5.4.2.', '0.0.4.4.5.4.2.1.'], stab: '..x...x...x...x.', lead: ['4..4..2.4...7...', '6..6..4.2.......', '4..4..2.4...7...', '9.7.6.4.2...0...'], voice: 'square' },
  club: { bpm: 122, root: 45, scale: DORIAN, chords: [0, 0, 5, 3], kick: 'x...x...x...x...', snare: '....x.......x...', hat: '..x.x.x...x.x.xx', bass: ['..0...0.2.0...6.', '..0...0.4.2...0.'], stab: 'x..x..x...x..x..', lead: ['7...6.4...2.4...', '................', '7...9.7...6.4.2.', '................'], voice: 'saw' },
  castle: { bpm: 126, root: 38, scale: HARM, chords: [0, 5, 3, 4], kick: 'x.....x.x.......', snare: '....x.......x.x.', hat: 'x.x.x.x.x.x.x.x.', bass: ['0...4...7...4...', '0...4...6...4.2.'], stab: '....x.......x...', lead: ['0246742.0246742.', '9.8.7.6.7.......', '0246742.0246742.', '6.7.8.6.7...4...'], voice: 'harpsi' },
  lab: { bpm: 130, root: 40, scale: MINOR, chords: [0, 6, 5, 6], kick: 'x...x..xx...x...', snare: '....x.......x..x', hat: 'xxxxxxxxxxxxxxxx', bass: ['0.0.0.0.0.0.0.0.', '0.0.7.0.0.0.6.4.'], stab: '......x.......x.', lead: ['0.7.4.7.0.7.4.6.', '0.7.4.7.9.7.4.2.', '0.7.4.7.0.7.4.6.', 'b.9.7.6.4.2.1.0.'], voice: 'blip' },
  arena: { bpm: 132, root: 40, scale: MINOR, chords: [0, 5, 2, 6], kick: 'x..x..x.x..x..x.', snare: '....x.......x...', hat: 'x.x.x.x.x.x.x.x.', bass: ['0.00.00.0.00.00.', '0.00.00.0.02.42.'], stab: 'x.....x...x.....', lead: ['7...7.6.4...2...', '4...4.6.7.......', '9...9.7.6...4...', '6.7.6.4.2...0...'], voice: 'saw' },
  throne: { bpm: 142, root: 38, scale: HARM, chords: [0, 5, 3, 4], kick: 'x.x...x.x.x...x.', snare: '....x..x....x.xx', hat: 'x.xxx.xxx.xxx.xx', bass: ['00.00.00.00.00.2', '00.00.00.44.33.2'], stab: 'x..x..x.x..x..x.', lead: ['7...4...9...7.6.', '7.6.4.2.4.......', '7...4...b...9.7.', '8.7.6.4.6.7.....'], voice: 'brass' },
}
const song = { id: null, step: 0, at: 0, heat: 0, timer: 0 }
const midi = (n) => 440 * 2 ** ((n - 69) / 12)
export function music(id) { if (song.id === id) return; song.id = id; song.step = 0; song.at = 0; clearInterval(song.timer); if (id) song.timer = setInterval(tick, 40) }
/** 0 is calm, 1 is match point: louder drums, more layers. */
export const heat = (k) => { song.heat = k }

function tick() {
  if (!ac || ac.state !== 'running' || !SONGS[song.id]) return
  const S = SONGS[song.id], sp = 60 / S.bpm / 4 / (1 + (song.heat > 0.95 ? 0.06 : 0))
  if (song.at < now()) song.at = now() + 0.06
  while (song.at < now() + 0.16) { step(S, song.step++, song.at + (song.step % 2 ? 0 : sp * 0.08), sp); song.at += sp }
}
function step(S, n, t, sp) {
  const i = n % 16, bar = Math.floor(n / 16), ch = S.chords[bar % S.chords.length], h = song.heat, deg = (d, oct = 0) => { const k = d + ch, l = S.scale.length; return midi(S.root + 12 * (oct + Math.floor(k / l)) + S.scale[((k % l) + l) % l]) }, V = (c) => parseInt(c, 16), fill = bar % 8 === 7 && i > 11
  if (S.kick[i] === 'x') tone({ f: 150, to: 42, d: 0.17, v: 0.75, at: t, dest: mus, curve: 0.09 })
  if (S.snare[i] === 'x' || fill) { hiss({ f: 1900, d: 0.11, v: 0.32, at: t, q: 0.7, dest: mus }); tone({ f: 220, to: 130, d: 0.08, v: 0.22, at: t, dest: mus }) }
  if (S.hat[i] === 'x') hiss({ f: 8000, d: i % 4 === 2 ? 0.07 : 0.028, v: 0.08 + h * 0.05, type: 'highpass', at: t, dest: mus })
  const b = S.bass[bar % S.bass.length][i]; if (b !== '.') tone({ f: deg(V(b), 0), d: sp * 1.5, v: 0.42, type: 'sawtooth', cut: 620 + h * 700, at: t, dest: mus })
  if (S.stab[i] === 'x' && (bar % 8 > 1 || h > 0.3)) for (const k of [0, 2, 4]) tone({ f: deg(k, 2), d: 0.13, v: 0.055, type: S.voice === 'organ' ? 'square' : 'sawtooth', cut: 1500 + h * 1700, at: t, dest: mus, pan: (k - 2) * 0.25 })
  const l = S.lead[bar % 4][i]
  if (l !== '.' && (bar % 8 > 3 || h > 0.45)) {
    const f = deg(V(l) - 0, 3) / 2, v = 0.085 + h * 0.03, o = { at: t, dest: mus }
    if (S.voice === 'harpsi') { tone({ f, d: 0.3, v: v * 1.1, type: 'sawtooth', cut: 5200, ...o }); tone({ f: f * 2, d: 0.16, v: v * 0.5, type: 'square', cut: 5200, ...o }) } else if (S.voice === 'blip') tone({ f: f * 2, d: 0.08, v, type: 'square', cut: 4200, pan: i % 4 < 2 ? -0.5 : 0.5, ...o })
    else if (S.voice === 'brass') for (const k of [0.995, 1.005]) tone({ f: f * k, d: 0.3, v: v * 0.9, type: 'sawtooth', cut: 3200, a: 0.025, ...o })
    else tone({ f, d: 0.22, v, type: S.voice === 'saw' ? 'sawtooth' : 'square', cut: 2600, a: 0.01, ...o })
  }
  if (h > 0.7 && i % 2 === 0) tone({ f: deg([0, 2, 4, 7][(n / 2) % 4 | 0], 3), d: 0.07, v: 0.035, type: 'square', cut: 3600, at: t, dest: mus })
}
