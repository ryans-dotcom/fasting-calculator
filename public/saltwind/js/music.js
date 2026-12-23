// The club band. Every tune here was written for the isles and is played live by small synthesisers.
// Notes: name/length in eighths. "-" rests, "~" holds the note before.
import { Rng } from './math.js';

const SEMI = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
const midi = (s) => { const m = /^([a-g])([#b]?)(\d)$/.exec(s); return m ? 12 * (+m[3] + 1) + SEMI[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) : null; };
const hz = (m) => 440 * 2 ** ((m - 69) / 12);
const QUAL = { maj7: [0, 4, 7, 11, 14], 7: [0, 4, 7, 10, 14], m7: [0, 3, 7, 10, 14], 6: [0, 4, 7, 9, 14], m6: [0, 3, 7, 9, 14], 9: [0, 4, 10, 14, 7], sus: [0, 5, 7, 10, 14], dim: [0, 3, 6, 9, 12], m: [0, 3, 7, 12, 14], '': [0, 4, 7, 12, 14], 'maj7#11': [0, 4, 7, 11, 18] };
const chord = (s) => { const m = /^([A-G])([#b]?)(.*)$/.exec(s); return { root: SEMI[m[1].toLowerCase()] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0), q: QUAL[m[3]] || QUAL[''] }; };
const line = (s) => { const out = []; let t = 0; for (const w of s.trim().split(/[\s|]+/)) { if (!w) continue; const [n, d] = w.split('/'), L = +d || 1; if (n === '~') { if (out.length) out[out.length - 1].d += L; } else if (n !== '-') out.push({ t, n: midi(n), d: L }); t += L; } return { notes: out, len: t }; };

const TUNES = {
  // Teatime on the verandah.
  tea: { bpm: 94, swing: 0.62, beat: 'brush', lead: 'vibes', comp: 'ep', bars: 4, chords: 'Fmaj7 Dm7 Gm7 C9 Am7 D7 Gm7 C9 Fmaj7 F7 Bbmaj7 Bbm6 Am7 D7 Gm7 C9'.split(' '),
    a: 'a4/3 c5/1 f5/2 e5/2 | d5/3 c5/1 a4/4 | bb4/2 d5/2 f5/3 e5/1 | d5/2 e5/2 g5/4 | e5/3 c5/1 a4/2 c5/2 | f#5/3 e5/1 d5/4 | bb4/2 a4/1 g4/1 bb4/2 d5/2 | c5/6 -/2 | a4/3 c5/1 f5/2 a5/2 | g5/3 f5/1 eb5/4 | d5/2 f5/2 a5/2 f5/2 | g5/3 f5/1 db5/4 | c5/2 e5/2 g5/2 e5/2 | f#5/2 e5/1 d5/1 c5/4 | bb4/2 d5/2 g5/2 e5/2 | f5/6 -/2' },
  // Floats up.
  hop: { bpm: 126, swing: 0.5, beat: 'samba', lead: 'melodica', comp: 'pluck', bars: 4, chords: 'G6 G6 Am7 D9 Bm7 Em7 Am7 D9 Cmaj7 Cm6 Bm7 E7 Am7 D9 G6 D9'.split(' '),
    a: 'd5/2 b4/1 d5/1 g5/3 e5/1 | d5/4 -/1 b4/1 c5/1 d5/1 | e5/2 c5/1 e5/1 a5/3 g5/1 | f#5/4 -/4 | d5/2 b4/1 d5/1 f#5/3 e5/1 | g5/2 f#5/1 e5/1 b4/4 | c5/1 d5/1 e5/2 c5/2 a4/2 | d5/6 -/2 | e5/3 d5/1 c5/2 e5/2 | eb5/3 d5/1 c5/2 eb5/2 | d5/3 b4/1 f#5/2 d5/2 | e5/2 g#4/2 b4/4 | c5/2 e5/2 g5/2 e5/2 | f#5/2 e5/2 c5/2 a4/2 | g4/6 -/2 | -/8' },
  // Warm air, no hurry.
  air: { bpm: 76, swing: 0.5, beat: 'soft', lead: 'flute', comp: 'pad', bars: 4, meter: 6, chords: 'Ebmaj7 Ebmaj7 Abmaj7#11 Abmaj7#11 Cm7 Bb6 Abmaj7 Bbsus Gm7 Cm7 Fm7 Bb9 Ebmaj7 Abmaj7 Fm7 Bbsus'.split(' '),
    a: 'bb4/3 eb5/3 | g5/5 f5/1 | d5/6 | c5/3 bb4/3 | g4/2 c5/2 eb5/2 | d5/4 f5/2 | eb5/6 | -/6 | f5/3 d5/3 | eb5/4 c5/2 | ab4/2 c5/2 eb5/2 | d5/4 c5/2 | bb4/3 g4/3 | c5/4 bb4/2 | ab4/3 f4/3 | bb4/5 -/1' },
  // Copper-bottomed shuffle.
  boil: { bpm: 108, swing: 0.66, beat: 'shuffle', lead: 'clar', comp: 'ep', bars: 4, chords: 'Am7 D9 Am7 D9 Fmaj7 E7 Am7 Am7 Dm7 G9 Cmaj7 Fmaj7 Dm7 E7 Am7 E7'.split(' '),
    a: 'a4/1 -/1 c5/1 d5/1 e5/3 g5/1 | f#5/1 e5/1 d5/2 -/4 | a4/1 -/1 c5/1 d5/1 e5/2 a5/2 | g5/1 f#5/1 e5/1 d5/1 c5/4 | a4/2 c5/2 e5/3 f5/1 | e5/1 d5/1 b4/1 g#4/1 e5/4 | a4/6 -/2 | -/8 | f5/3 e5/1 d5/2 a4/2 | g4/1 b4/1 d5/1 f5/1 e5/4 | e5/3 d5/1 c5/2 g4/2 | a4/1 c5/1 e5/1 g5/1 f5/4 | d5/2 f5/2 a5/2 f5/2 | e5/2 d5/1 b4/1 g#4/4 | a4/6 -/2 | -/8' },
  // Four gauze wings.
  gauze: { bpm: 112, swing: 0.5, beat: 'light', lead: 'pluck', comp: 'vibes', bars: 4, meter: 6, chords: 'D6 Bm7 Gmaj7 Asus D6 F#m7 Em7 A9 Bm7 F#m7 Gmaj7 D6 Em7 A9 D6 A9'.split(' '),
    a: 'f#5/2 a5/1 f#5/1 e5/1 d5/1 | b4/3 d5/3 | g5/2 b5/1 a5/1 g5/1 f#5/1 | e5/6 | f#5/2 a5/1 d6/2 a5/1 | c#6/2 a5/1 f#5/3 | g5/1 f#5/1 e5/1 b4/3 | c#5/3 e5/3 | d5/2 f#5/1 b5/3 | a5/2 f#5/1 c#5/3 | b4/1 d5/1 g5/1 f#5/2 d5/1 | a4/6 | g5/2 e5/1 b4/3 | c#5/2 e5/1 g5/3 | f#5/3 d5/3 | -/6' },
  // A bold decision.
  bold: { bpm: 132, swing: 0.5, beat: 'drive', lead: 'melodica', comp: 'ep', bars: 4, chords: 'E6 D6 A6 E6 E6 D6 A6 B7 C#m7 F#7 Amaj7 E6 F#m7 B7 E6 B7'.split(' '),
    a: 'e5/3 g#5/3 b5/2 | a5/3 f#5/3 d5/2 | c#5/3 e5/3 a5/2 | g#5/4 -/4 | e5/3 g#5/3 b5/2 | d6/3 a5/3 f#5/2 | e5/2 c#5/2 a5/2 e5/2 | f#5/6 -/2 | g#5/3 e5/1 c#5/2 g#5/2 | a#5/3 g#5/1 f#5/4 | a5/2 g#5/2 e5/2 c#5/2 | b4/4 e5/4 | a5/3 f#5/1 c#5/2 f#5/2 | d#5/2 f#5/2 a5/4 | g#5/3 f#5/1 e5/4 | -/8' },
  // A waltz for a vegetable.
  prize: { bpm: 100, swing: 0.5, beat: 'waltz', lead: 'clar', comp: 'pluck', bars: 4, meter: 6, chords: 'Bb6 Bb6 F7 F7 Cm7 F7 Bb6 F7 Ebmaj7 Edim Bb6 G7 Cm7 F7 Bb6 F7'.split(' '),
    a: 'f4/2 bb4/2 d5/2 | f5/4 d5/2 | eb5/2 c5/2 a4/2 | c5/6 | g4/2 c5/2 eb5/2 | g5/4 eb5/2 | d5/3 c5/1 bb4/2 | a4/4 f4/2 | g5/2 f5/2 eb5/2 | g5/2 bb5/2 e5/2 | f5/3 eb5/1 d5/2 | b4/4 d5/2 | c5/2 d5/2 eb5/2 | a4/2 c5/2 f5/2 | bb4/5 -/1 | -/6' },
  // After the lanterns go up.
  lantern: { bpm: 66, swing: 0.56, beat: 'soft', lead: 'vibes', comp: 'pad', bars: 4, chords: 'Dbmaj7 Bbm7 Gbmaj7 Ab9 Dbmaj7 F7 Bbm7 Ebm7 Gbmaj7 Gbm6 Fm7 Bb7 Ebm7 Ab9 Dbmaj7 Absus'.split(' '),
    a: 'ab4/4 f5/3 eb5/1 | db5/6 -/2 | bb4/2 db5/2 f5/2 ab5/2 | gb5/4 eb5/4 | f5/4 c5/3 db5/1 | eb5/4 a4/4 | db5/3 c5/1 bb4/4 | gb4/2 bb4/2 db5/4 | f5/3 eb5/1 db5/4 | eb5/3 db5/1 a4/4 | c5/4 ab4/4 | d5/4 ab5/4 | gb5/3 f5/1 eb5/2 db5/2 | c5/4 eb5/4 | db5/7 -/1 | -/8' },
};
for (const t of Object.values(TUNES)) { t.mel = line(t.a); t.ch = t.chords.map(chord); t.meter ||= 8; }
export const TUNE_FOR = { puddle: 'hop', bellows: 'air', kettle: 'boil', damsel: 'gauze', gadabout: 'bold', marrow: 'prize' };

export class Band {
  constructor(ctx, out, wet) { this.c = ctx; this.out = out; this.wet = wet; this.tune = null; this.rng = Rng(4242); this.noise = noiseBuf(ctx); this.quiet = 0; }
  play(name) { if (this.name === name) return; this.name = name; const now = this.c.currentTime; if (this.bus) { const b = this.bus; b.gain.cancelScheduledValues(now); b.gain.setTargetAtTime(0, now, 0.5); setTimeout(() => b.disconnect(), 3200); } this.tune = TUNES[name] || null; if (!this.tune) return; this.bus = this.c.createGain(); this.bus.gain.value = 1; this.bus.connect(this.out); const s = this.c.createGain(); s.gain.value = 0.22; this.bus.connect(s); s.connect(this.wet); this.pos = 0; this.when = now + 0.7; this.round = 0; }
  /** Call often; schedules a little ahead. */
  tick() { const T = this.tune, now = this.c.currentTime; if (!T) return; if (this.when < now - 1) this.when = now + 0.1; while (this.when < now + 0.35) { this.eighth(T, this.pos, this.when); this.pos++; const e = 30 / T.bpm; this.when += this.pos % 2 ? e * 2 * T.swing : e * 2 * (1 - T.swing); if (this.pos >= T.meter * T.ch.length) { this.pos = 0; this.round++; } } }
  eighth(T, p, t) {
    const M = T.meter, bar = Math.floor(p / M), i = p % M, C = T.ch[bar], N = T.ch[(bar + 1) % T.ch.length], e = 30 / T.bpm, r = this.rng, part = this.round % 4, thin = this.round === 0 && bar < 4, hush = part === 3 && bar < 8;
    // Bass
    const br = 28 + ((C.root - 4 + 12) % 12), bn = 28 + ((N.root - 4 + 12) % 12); if (!thin) { const q = C.q; if (M === 6) { if (i === 0) this.bass(hz(br), t, e * 4, 0.8); else if (i === 4 && T.beat !== 'soft') this.bass(hz(br + 7), t, e * 1.6, 0.5); } else if (T.beat === 'soft') { if (i === 0) this.bass(hz(br), t, e * 5, 0.75); if (i === 6) this.bass(hz(br + 7), t, e * 2, 0.4); } else if (T.beat === 'samba' || T.beat === 'drive') { if (i === 0 || i === 4) this.bass(hz(i ? br + 7 : br), t, e * 2.4, 0.85); if (i === 3 || i === 7) this.bass(hz(i === 7 ? bn : br + 7), t, e * 0.9, 0.55); } else if (i % 2 === 0) this.bass(hz([br, br + q[1], br + 7, bn + (r() < 0.5 ? 1 : -1)][i / 2]), t, e * 1.8, 0.75); }
    // Chords
    const pat = { brush: [0, 3], samba: [0, 3, 6], soft: [0], shuffle: [2, 5], light: [0, 3], drive: [0, 3, 6], waltz: [2, 4] }[T.beat]; if (pat.includes(i) || (r() < 0.07 && i % 2)) { const v = C.q.map((q, k) => 48 + ((C.root + 0) % 12) + q + (k > 2 && C.root > 6 ? -12 : 0)).slice(T.comp === 'pad' ? 0 : 1); const len = T.comp === 'pad' ? M * e * 1.02 : e * (T.beat === 'brush' ? 2.4 : 1.3); v.forEach((m, k) => this.inst(T.comp, hz(m + (T.comp === 'pluck' || T.comp === 'vibes' ? 12 : 0)), t + k * (T.comp === 'pluck' ? 0.012 : 0.003), len, 0.15 * (hush ? 0.7 : 1))); }
    // Tune, then a round where the band makes something up from the chords.
    if (part === 0 || part === 1 || (part === 3 && bar >= 8)) { const n = T.mel.notes.find((q) => q.t === p); if (n) { this.inst(T.lead, hz(n.n), t, n.d * e * 0.94, 0.34); if (part === 1 && i === 0) this.inst('ep', hz(n.n - 12), t, n.d * e, 0.12); } }
    else if (part === 2) { if ((i % 2 === 0 && r() < 0.72) || (i % 2 && r() < 0.3)) { const sc = [0, 2, 4, 7, 9]; const base = 60 + T.ch[0].root; if (i === 0 || this.sol === undefined || r() < 0.25) { const q = C.q[r.int(0, 4)]; let m = 60 + C.root + q; while (m > 81) m -= 12; this.sol = Math.abs(m - (this.sol || m)) > 9 ? m : m; } else { let m = this.sol + r.pick([-3, -2, -1, 1, 2, 3]); let o = ((m - base) % 12 + 12) % 12; while (!sc.includes(o)) { m++; o = (o + 1) % 12; } this.sol = m > 84 ? m - 12 : m < 58 ? m + 12 : m; } this.inst(T.lead === 'vibes' ? 'pluck' : 'vibes', hz(this.sol), t, e * r.pick([1, 1, 2]), 0.24); } }
    // Brushes and shakers
    if (!thin) this.drums(T.beat, i, t, r, hush);
  }
  env(g, t, a, d, peak, s = 0) { g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak * (s || 0.001)), t + a + d); }
  osc(type, f, t, end, dest, det = 0) { const o = this.c.createOscillator(); o.type = type; o.frequency.value = f; o.detune.value = det; o.connect(dest); o.start(t); o.stop(end); return o; }
  inst(kind, f, t, d, v) {
    const c = this.c, g = c.createGain(); g.connect(this.bus); let end = t + d + 0.3;
    if (kind === 'vibes') { end = t + Math.max(d, 0.5) + 1.3; this.env(g, t, 0.004, end - t - 0.05, v * 0.8); this.osc('sine', f, t, end, g); const h = c.createGain(); h.connect(g); this.env(h, t, 0.002, 0.25, 0.3); this.osc('sine', f * 4, t, t + 0.4, h); const tr = c.createGain(), l = c.createOscillator(), lg = c.createGain(); tr.gain.value = 1; l.frequency.value = 5.2; lg.gain.value = v * 0.12; l.connect(lg); lg.connect(g.gain); l.start(t); l.stop(end); }
    else if (kind === 'ep') { end = t + d + 0.5; this.env(g, t, 0.006, end - t, v * 0.9); const m = c.createOscillator(), mg = c.createGain(); m.frequency.value = f * 2; mg.gain.setValueAtTime(f * 1.3, t); mg.gain.exponentialRampToValueAtTime(f * 0.12, t + 0.35); const o = this.osc('sine', f, t, end, g); m.connect(mg); mg.connect(o.frequency); m.start(t); m.stop(end); }
    else if (kind === 'pluck') { end = t + 0.9; const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(Math.min(7000, f * 9), t); lp.frequency.exponentialRampToValueAtTime(f * 1.6, t + 0.35); lp.connect(g); this.env(g, t, 0.003, 0.8, v * 0.95); this.osc('triangle', f, t, end, lp); this.osc('sawtooth', f, t, end, lp, 4); }
    else if (kind === 'pad') { end = t + d + 0.9; const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1300; lp.connect(g); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v * 0.42, t + 0.45); g.gain.setValueAtTime(v * 0.42, t + d * 0.8); g.gain.linearRampToValueAtTime(0.0001, end); this.osc('sawtooth', f, t, end, lp, -7); this.osc('sawtooth', f, t, end, lp, 7); this.osc('triangle', f, t, end, lp); }
    else { // blown things: flute, clarinet, melodica
      const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = kind === 'flute' ? f * 3 : kind === 'clar' ? f * 4.5 : f * 5; lp.connect(g); const pk = v * (kind === 'flute' ? 0.85 : kind === 'clar' ? 0.32 : 0.34); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(pk, t + (kind === 'flute' ? 0.07 : 0.03)); g.gain.setTargetAtTime(pk * 0.72, t + 0.09, 0.2); g.gain.setTargetAtTime(0.0001, t + d, 0.05); const l = c.createOscillator(), lg = c.createGain(); l.frequency.value = 5; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(f * 0.007, t + Math.min(0.5, d)); l.connect(lg); l.start(t); l.stop(end); for (const [ty, m, k] of kind === 'flute' ? [['sine', 1, 0], ['triangle', 1, 2]] : kind === 'clar' ? [['square', 1, 0]] : [['square', 1, -5], ['sawtooth', 1, 5]]) lg.connect(this.osc(ty, f * m, t, end, lp, k).frequency); if (kind === 'flute') { const n = c.createBufferSource(), ng = c.createGain(), bp = c.createBiquadFilter(); n.buffer = this.noise; n.loop = true; bp.type = 'bandpass'; bp.frequency.value = f * 2; bp.Q.value = 2; ng.gain.value = 0.1; n.connect(bp); bp.connect(ng); ng.connect(g); n.start(t, Math.random()); n.stop(end); }
    }
  }
  bass(f, t, d, v) { const c = this.c, g = c.createGain(), lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(900, t); lp.frequency.exponentialRampToValueAtTime(240, t + 0.25); lp.connect(g); g.connect(this.bus); this.env(g, t, 0.008, d + 0.12, 0.42 * v, 0.02); this.osc('triangle', f, t, t + d + 0.25, lp); this.osc('sine', f, t, t + d + 0.25, g); }
  hit(t, type, freq, q, d, v) { const c = this.c, n = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); n.buffer = this.noise; f.type = type; f.frequency.value = freq; f.Q.value = q; n.connect(f); f.connect(g); g.connect(this.bus); this.env(g, t, 0.002, d, v); n.start(t, Math.random() * 0.8); n.stop(t + d + 0.05); }
  kick(t, v) { const c = this.c, o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(115, t); o.frequency.exponentialRampToValueAtTime(44, t + 0.11); o.connect(g); g.connect(this.bus); this.env(g, t, 0.003, 0.2, v); o.start(t); o.stop(t + 0.3); }
  drums(b, i, t, r, hush) {
    const h = hush ? 0.6 : 1; if (b === 'brush') { if (i % 2 === 0) this.hit(t, 'highpass', 5200, 0.6, 0.09, 0.05 * h); if (i === 3 || i === 7) this.hit(t, 'highpass', 6500, 0.6, 0.05, 0.04 * h); if (i === 2 || i === 6) this.hit(t, 'bandpass', 2100, 0.7, 0.16, 0.09 * h); if (i === 0 || i === 5) this.kick(t, 0.24 * h); }
    else if (b === 'samba') { this.hit(t, 'highpass', 7200, 0.6, 0.04, (i % 2 ? 0.035 : 0.055) * h); if ([0, 3, 4, 7].includes(i)) this.kick(t, (i % 4 ? 0.18 : 0.3) * h); if ([2, 5, 6].includes(i)) this.hit(t, 'bandpass', 1500, 5, 0.05, 0.16 * h); }
    else if (b === 'shuffle') { this.hit(t, 'highpass', 6800, 0.6, 0.05, (i % 2 ? 0.05 : 0.035) * h); if (i === 0 || i === 4 || (i === 3 && r() < 0.4)) this.kick(t, 0.3 * h); if (i === 2 || i === 6) this.hit(t, 'bandpass', 1900, 0.8, 0.13, 0.16 * h); }
    else if (b === 'drive') { this.hit(t, 'highpass', 7600, 0.6, 0.045, (i % 2 ? 0.04 : 0.06) * h); if (i === 0 || i === 3 || i === 4) this.kick(t, 0.34 * h); if (i === 2 || i === 6) this.hit(t, 'bandpass', 1700, 0.7, 0.15, 0.2 * h); }
    else if (b === 'light') { if (i === 0) this.kick(t, 0.2 * h); if (i !== 0) this.hit(t, 'highpass', 8000, 0.6, 0.035, (i === 3 ? 0.06 : 0.03) * h); }
    else if (b === 'waltz') { if (i === 0) this.kick(t, 0.28 * h); if (i === 2 || i === 4) this.hit(t, 'bandpass', 2300, 0.8, 0.1, 0.1 * h); }
    else if (i === 0 || r() < 0.12) this.hit(t, 'highpass', 6000, 0.5, 0.3, 0.018 * h);
  }
}
export function noiseBuf(c, s = 2) { const b = c.createBuffer(1, c.sampleRate * s, c.sampleRate), d = b.getChannelData(0), r = Rng(9); for (let i = 0; i < d.length; i++) d[i] = r() * 2 - 1; return b; }
