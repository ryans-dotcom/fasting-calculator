// Plays hundreds of matches with a stand-in for a human to check that each opponent is harder
// than the last. Run: node scripts/racquetball/balance.mjs [matches per opponent]
import { Match } from '../../public/racquetball/js/match.js'
import { Brain, stunt } from '../../public/racquetball/js/ai.js'
import { ROSTER, humanStats } from '../../public/racquetball/js/roster.js'

const N = +process.argv[2] || 60
const human = (skill, up) => {
  const k = { rookie: { skill: 0.5, err: 0.11, react: 0.36, ease: 0.45, recover: 0.6 }, regular: { skill: 0.66, err: 0.06, react: 0.27, ease: 0.25, recover: 0.85 }, expert: { skill: 0.86, err: 0.03, react: 0.2, ease: 0.08, recover: 1 } }[skill]
  return { ctrl: 'ai', name: skill, foe: { ai: stunt({ ...k, grit: 0.5 }), weak: { kind: 'none' }, special: {} }, stats: humanStats(up) }
}
export function play(me, foe, opts = {}) {
  const m = new Match({ target: foe.target, pace: foe.pace, server: 0, ...opts, players: [me, { ctrl: 'ai', name: foe.name, foe, stats: { speed: foe.ai.speed, power: foe.ai.power, control: 4, reach: 1.25 } }] })
  const brains = m.players.map((p) => new Brain(m, p)), log = { rallies: [], causes: {}, how: '', specials: 0, weak: 0 }
  m.on((e, d) => {
    if (e === 'point') { log.rallies.push(d.hits); log.causes[d.cause] = (log.causes[d.cause] || 0) + 1 }
    if (e === 'over') log.how = d.how
    if (e === 'tell') log.specials++
    if (e === 'weak') log.weak++
  })
  m.start()
  while (m.state !== 'over' && m.t < 1500) { for (const b of brains) b.step(); m.step(1 / 60) }
  return { m, log }
}
if (process.argv[1]?.endsWith('balance.mjs')) {
  console.log('opponent'.padEnd(20), 'rookie win%', 'regular', 'expert', '| rally', 'KO%', 'secs', 'specials')
  ROSTER.forEach((foe, i) => {
    const up = { foot: Math.min(5, Math.ceil(i / 4)), power: Math.min(5, Math.floor(i / 4)), control: Math.min(5, Math.ceil(i / 5)), heart: Math.floor(i / 5) }
    const row = ['rookie', 'regular', 'expert'].map((s) => {
      let w = 0, r = [], ko = 0, t = 0, sp = 0, c = {}
      for (let n = 0; n < N; n++) { const { m, log } = play(human(s, up), foe, { chaos: process.argv[3] === 'chaos' }); if (m.winner === 0) w++; r.push(...log.rallies); if (log.how !== 'points') ko++; t += m.t; sp += log.specials; for (const k in log.causes) c[k] = (c[k] || 0) + log.causes[k] }
      return { w: Math.round(w / N * 100), r: (r.reduce((a, b) => a + b, 0) / r.length).toFixed(1), ko: Math.round(ko / N * 100), t: Math.round(t / N), sp: (sp / N).toFixed(1), c }
    })
    console.log(foe.name.padEnd(20), String(row[0].w).padStart(8), String(row[1].w).padStart(9), String(row[2].w).padStart(7), ' |', row[1].r, row[1].ko, row[1].t, row[1].sp, JSON.stringify(row[1].c))
  })
}
