// Keeps your hangar and logbook in this browser. Works fine without storage, it just forgets.
const KEY = 'slowlight.v1'
let d = {}
try { d = JSON.parse(localStorage.getItem(KEY)) || {} } catch {}
export const store = { design: d.design || null, hangar: Array.isArray(d.hangar) ? d.hangar : [], log: Array.isArray(d.log) ? d.log : [], found: Array.isArray(d.found) ? d.found : [], jumps: +d.jumps || 0, set: { quality: 'auto', invert: false, music: .7, sfx: .8, autojump: true, ...(d.set || {}) } }
let t = 0
export function save() { clearTimeout(t); t = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify(store)) } catch {} }, 250) }
