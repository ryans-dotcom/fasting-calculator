// What the game remembers between visits, in this browser.
import { ROSTER } from './roster.js'
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
const KEY = 'knockout-racquetball'
const LOOK = { skin: '#d99a6c', hair: 'short', hairColor: '#3a2418', shirt: '#e2391f', shorts: '#1b1b2a', socks: '#ffffff', shoes: '#ffffff', trim: '#ffffff', band: '#ffffff', racquet: '#f6b42c', print: 'star', build: 0.2, belly: 0, height: 1, head: 1, nose: 1, glasses: '', lashes: 0, moustache: '', beard: 0 }
const fresh = () => ({
  name: 'Rookie', look: { ...LOOK }, record: {}, up: { foot: 0, power: 0, control: 0, heart: 0 }, points: 0, champion: false, trained: false, seen: false, run: 0, runScore: 0,
  set: { view: 'third', help: 'some', pace: 1, quality: 'auto', sfx: 0.8, music: 0.55, shake: !calm, flash: !calm, ring: true, ball: '' },
})
export const LOOK0 = LOOK
export const save = fresh()
try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s) for (const k in save) if (s[k] !== undefined) save[k] = typeof save[k] === 'object' ? { ...save[k], ...s[k] } : s[k] } catch { /* private window: start fresh */ }
export const store = () => { try { localStorage.setItem(KEY, JSON.stringify(save)) } catch { /* not saved, still playable */ } }
export const reset = () => { const set = save.set; Object.assign(save, fresh(), { set }); store() }

export const rec = (id) => (save.record[id] ||= { w: 0, l: 0, ko: 0, counter: 0, title: 0 })
export const beaten = (id) => (save.record[id]?.w || 0) > 0
export const open = (id) => { const i = ROSTER.findIndex((r) => r.id === id); return i === 0 || beaten(id) || beaten(ROSTER[i - 1].id) }
export const nextUp = () => ROSTER.find((r) => !beaten(r.id) && open(r.id)) || null
export const medals = (id) => { const r = save.record[id] || {}; return [r.w > 0, r.ko > 0, r.counter > 0] }
