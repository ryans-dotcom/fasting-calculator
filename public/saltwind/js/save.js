// The logbook, kept in this browser.
const KEY = 'saltwind.v1';
export const fresh = () => ({ look: { craft: 'puddle', pilot: 'juno', paint: 'coral', smoke: 'white', name: '' }, look2: { craft: 'puddle', pilot: 'fitch', paint: 'lagoon', smoke: 'white', name: '' }, best: {}, post: [], sights: [], badges: [], flown: [], set: { quality: 'auto', music: 0.6, sound: 0.8, invert: false, open: false, hud: true, free: false }, seen: false, wins: {} });
export function load() { const f = fresh(); try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && typeof s === 'object') for (const k of Object.keys(f)) if (s[k] !== undefined && typeof s[k] === typeof f[k]) f[k] = Array.isArray(f[k]) ? (Array.isArray(s[k]) ? s[k] : []) : typeof f[k] === 'object' ? { ...f[k], ...s[k] } : s[k]; } catch { /* start a new logbook */ } return f; }
export function store(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); return true; } catch { return false; } }
const GK = (id) => 'saltwind.ghost.' + id;
export function saveGhost(id, log) { try { localStorage.setItem(GK(id), JSON.stringify(log.map(([t, s, c]) => [t, s.map((v, i) => Math.round(v * (i < 3 || i > 6 ? 10 : 1000)) / (i < 3 || i > 6 ? 10 : 1000)), c]))); } catch { /* full: ghosts are a luxury */ } }
export function loadGhost(id) { try { const g = JSON.parse(localStorage.getItem(GK(id)) || 'null'); return Array.isArray(g) && g.length > 4 ? g : null; } catch { return null; } }
