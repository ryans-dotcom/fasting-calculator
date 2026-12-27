// What you can wear. Beating an opponent unlocks a piece of their style.
import { ROSTER } from './roster.js'
import { LOOK0, beaten } from './save.js'

const HUES = ['#e2391f', '#f6852c', '#f6b42c', '#7cc04b', '#17a08c', '#1f6f9c', '#5aa9e6', '#7b3fd0', '#e889b0', '#ffffff', '#9aa6b2', '#1b1b2a']
// key, label, then options: [value, label, opponent who unlocks it]
export const GEAR = [
  { tab: 'You', items: [
    { k: 'skin', label: 'Skin', colors: ['#f7d3b8', '#f0b98f', '#d99a6c', '#b87a52', '#8d5a3b', '#5f3a28'] },
    { k: 'hair', label: 'Hair', pick: [['short', 'Short'], ['flat', 'Flat top', 'max'], ['curly', 'Curls', 'wallace'], ['long', 'Long'], ['pony', 'Ponytail'], ['bob', 'Bob', 'penny'], ['puffs', 'Puffs', 'dj'], ['bun', 'Bun', 'nana'], ['spiky', 'Spikes'], ['slick', 'Slick', 'zam'], ['widow', 'Vampire', 'count'], ['balding', 'Dad hair', 'doug']] },
    { k: 'hairColor', label: 'Hair color', colors: ['#1d1420', '#3a2418', '#7c2f1f', '#b5651d', '#e5b84c', '#e8e6ee', '#ff4fa3', '#17a08c', '#5a5bd6'] },
    { k: 'build', label: 'Build', pick: [[0, 'Lean'], [0.35, 'Fit'], [0.75, 'Strong'], [1, 'Huge']] },
    { k: 'belly', label: 'Belly', pick: [[0, 'Flat'], [0.5, 'Some'], [1, 'Proud']] },
    { k: 'height', label: 'Height', pick: [[0.88, 'Short'], [1, 'Average'], [1.1, 'Tall']] },
    { k: 'lashes', label: 'Lashes', pick: [[0, 'Off'], [1, 'On']] },
    { k: 'moustache', label: 'Moustache', pick: [['', 'None'], ['broom', 'Broom', 'doug'], ['curl', 'Showman', 'zam']] },
    { k: 'beard', label: 'Beard', pick: [[0, 'None'], [1, 'Full']] },
  ] },
  { tab: 'Kit', items: [
    { k: 'racquet', label: 'Racquet', colors: HUES }, { k: 'shirt', label: 'Shirt', colors: HUES }, { k: 'shorts', label: 'Shorts', colors: HUES }, { k: 'shoes', label: 'Shoes', colors: HUES }, { k: 'socks', label: 'Socks', colors: HUES }, { k: 'trim', label: 'Trim', colors: HUES }, { k: 'band', label: 'Headband', colors: ['', ...HUES] },
  ] },
  { tab: 'Extras', items: [
    { k: 'print', label: 'Shirt print', pick: [['star', 'Star'], ['stripes', 'Stripes'], ['number', 'Number'], ['none', 'Plain'], ['target', 'Bullseye', 'wallace'], ['flower', 'Flower', 'nana'], ['bolt', 'Bolt', 'max'], ['wave', 'Sound wave', 'dj'], ['tie', 'Office tie', 'penny'], ['medal', 'Medal', 'count'], ['gauge', 'Gauge', 'unit'], ['vest', 'Waistcoat', 'zam'], ['crown', 'Crown', 'titania']] },
    { k: 'tank', label: 'Sleeves', pick: [[0, 'T-shirt'], [1, 'Tank top', 'max']] },
    { k: 'glasses', label: 'Eyewear', pick: [['', 'None'], ['goggles', 'Goggles'], ['round', 'Round', 'nana'], ['square', 'Square', 'penny']] },
    { k: 'headphones', label: 'Headphones', colors: ['', '#ff4fa3', '#f6b42c', '#ffffff'], by: 'dj' },
    { k: 'cape', label: 'Cape', colors: ['', '#17141f', '#e2391f', '#1c5b46', '#7b3fd0'], by: 'count' },
    { k: 'hat', label: 'Top hat', colors: ['', '#15151c', '#e2391f', '#7b3fd0'], by: 'zam' },
    { k: 'aura', label: 'Aura', colors: ['', '#ffd34d', '#4be3ff', '#ff4fa3'], by: 'titania' },
  ] },
]
const ALL = GEAR.flatMap((g) => g.items)
export const locked = (by) => !!by && !beaten(by)
/** What beating this opponent adds to the locker, in words. */
export const spoils = (id) => ALL.flatMap((g) => (g.by === id ? [g.label] : (g.pick || []).filter((o) => o[2] === id).map((o) => `${o[1]} ${g.label.toLowerCase()}`.replace('Dad hair hair', 'Dad hair'))))
export const COLORS = { doug: '#d98a1e', wallace: '#7b3fd0', nana: '#c75a8d', max: '#c9302c', dj: '#0f9488', penny: '#3b5583', count: '#7f1230', unit: '#d9532b', zam: '#1c6b51', titania: '#4b2d8f', shadow: '#12606f' }

/** Looks sent by another player are only used where they match something this locker could make. */
export function cleanLook(o) {
  const out = { ...LOOK0 }
  if (o && typeof o === 'object') for (const g of ALL) { const v = o[g.k]; if ((g.pick && g.pick.some((q) => q[0] === v)) || (g.colors && g.colors.includes(v))) out[g.k] = v }
  return out
}
export const cleanName = (s) => String(s || '').replace(/[^\p{L}\p{N} .'-]/gu, '').trim().slice(0, 14) || 'Rookie'
export const shuffle = () => { const o = { ...LOOK0 }; for (const g of ALL) { if (locked(g.by) || (g.by && Math.random() < 0.7)) continue; const p = g.pick ? g.pick.filter((q) => !locked(q[2])).map((q) => q[0]) : g.colors; o[g.k] = p[Math.floor(Math.random() * p.length)] } if (Math.random() < 0.7) o.moustache = ''; if (Math.random() < 0.7) o.beard = 0; return o }
export const total = ROSTER.length
