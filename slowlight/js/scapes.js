// A seed goes in, a whole place comes out: sky, suns, worlds, and whatever is drifting between them.
export function rng(seed) {
  let a = seed >>> 0
  const f = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 }
  f.r = (a, b) => a + (b - a) * f(); f.i = n => Math.floor(f() * n); f.pick = a => a[f.i(a.length)]; f.chance = p => f() < p
  f.dir = () => { const z = f() * 2 - 1, t = f() * 6.2832, r = Math.sqrt(1 - z * z); return [r * Math.cos(t), z, r * Math.sin(t)] }
  f.weighted = o => { const e = Object.entries(o); let s = e.reduce((n, x) => n + x[1], 0) * f(); for (const [k, w] of e) if ((s -= w) <= 0) return k; return e[0][0] }
  return f
}

// two gas colours, hot core, edge light, deep background, interface accent
const SKIES = {
  carina: ['#12707e', '#c8502a', '#ffd79a', '#ff8a5c', '#04060b', '#ffb27a'],
  orchid: ['#5426a8', '#e0409a', '#ffd0e6', '#5fc8ff', '#07040f', '#ff8fd0'],
  lagoon: ['#0c4f94', '#12b5a8', '#dcfff4', '#ff9a70', '#03070e', '#6ff0dc'],
  ember: ['#7c1a1c', '#ff5f1c', '#ffe6b0', '#ffb347', '#080304', '#ffab5e'],
  verdigris: ['#085a4c', '#58c97c', '#f6ffd4', '#ffcc5c', '#030907', '#a8f0a0'],
  cobalt: ['#1b35a4', '#7650ff', '#ffd9f4', '#ff5c8c', '#04051080', '#b0a0ff'],
  honey: ['#8d4416', '#f09c36', '#fff3d4', '#e4553f', '#080502', '#ffd07a'],
  glacier: ['#2d6f9e', '#8fe0dc', '#ffffff', '#b48cff', '#03060c', '#b8f0ff'],
  garnet: ['#520c36', '#c81f58', '#ffd8cc', '#ff9440', '#070208', '#ff9aa8'],
  tropic: ['#007484', '#d4188c', '#ffe4f6', '#3fe0ff', '#03060c', '#7ff0ff'],
  absinthe: ['#0f5a58', '#9fc83a', '#fffbd8', '#f7a05a', '#030806', '#dcf070'],
  dusk: ['#2a2470', '#ef6a4c', '#ffe2b8', '#8f6bff', '#05040c', '#ffb09a'],
}
for (const k in SKIES) SKIES[k][4] = SKIES[k][4].slice(0, 7)
const MOODS = { // dens dust warp freq sharp band fil stars galaxies glow
  clouds: [1.0, .35, .7, 1.0, .75, 0, .25, .7, .8, .42], veil: [1.25, .12, .95, 1.15, .42, 0, .85, 1, 1, .5], pillars: [1.35, 1.0, .75, 1.2, .3, 0, .45, .7, .6, .3],
  river: [1.2, .6, .6, 1.25, .5, .55, .45, 1.3, 1, .4], open: [.75, .25, .6, .9, .7, .28, .5, 1.6, 2.2, .4], storm: [1.6, .55, 1.1, 1.05, .6, 0, .55, .5, .3, .4],
}

const TERRA = {
  tidal: ['#04182f', '#0a3f6e', '#1c9ea3', '#dcca9c', '#a88b58', '#3c6a34', '#6f645a', '#f6f9fc'], coral: ['#062936', '#0b7480', '#62e6cc', '#ffe6c6', '#e58d6c', '#bd4274', '#74365a', '#fff2f6'],
  autumn: ['#0b1836', '#1a4886', '#4fa8cc', '#ecd6a4', '#d9882a', '#a43818', '#563a38', '#fff8ec'], violet: ['#100834', '#29267e', '#5c80e6', '#dccdff', '#9470d8', '#4c2f98', '#38295a', '#f3efff'],
  jade: ['#021f22', '#05564f', '#3bc79a', '#f1e8b8', '#7fa03a', '#1c6b44', '#4e5a4a', '#f2fff8'], rust: ['#1c0f22', '#4a2148', '#b4567a', '#f6c9a0', '#c9683c', '#7a2c2a', '#4c2a2c', '#ffeede'],
}
const DESERT = {
  mars: ['#31120d', '#662614', '#a0431c', '#c86a30', '#e19655', '#f0c48f', '#f9e4c4', '#d8a878'], rose: ['#331224', '#6e2744', '#ad4a63', '#dc7f82', '#f1ad9d', '#fad3bd', '#fff0e2', '#e79aa0'],
  tealsand: ['#062b30', '#0e5a5a', '#3f9484', '#b7b178', '#e0c584', '#f2dda8', '#fff4d6', '#5fb0a0'], salt: ['#3d3a46', '#726a78', '#a89ba0', '#d3c4bd', '#e9ddd2', '#f6efe6', '#ffffff', '#c7a9a0'], indigo: ['#0e0c2c', '#26215c', '#4c3f92', '#7f66bf', '#b592d8', '#e3bfe4', '#fbe6ee', '#ff9d7a'],
}
const GAS = {
  amber: ['#52301c', '#966038', '#cba274', '#ead8b8', '#f8efdc', '#dbab7c', '#b96a3e', '#dd4f30'], azure: ['#08245c', '#114b9c', '#2c84d6', '#74c6f0', '#cdf0fb', '#4aa2e2', '#1a5cb0', '#f4fdff'], rose: ['#561a3c', '#9c3664', '#de7192', '#fbc2c2', '#fff2e4', '#f49cb2', '#b54a7c', '#ffe9ac'],
  mint: ['#0a3f42', '#1a7c74', '#54bd9e', '#b2ecc8', '#f0ffe8', '#7fd6b8', '#2a8f90', '#ffd48a'], lilac: ['#2a1c60', '#5a3ea8', '#9a78e0', '#d3bcf8', '#f7efff', '#b08cf0', '#6a46b8', '#ff9fd6'], sunset: ['#3a1040', '#8c2458', '#e0503c', '#fb9a4c', '#ffe0a0', '#f2704c', '#a43060', '#fff6dc'], storm: ['#1a2230', '#3a4a60', '#6a8098', '#a8bccc', '#e0eaf0', '#8098ae', '#46586e', '#ffb070'],
}
const MOON = { ash: ['#24242a', '#414048', '#63605f', '#86807a', '#a69d93', '#c4bab0', '#ded6cc', '#f2ece4'], ochre: ['#2a1c14', '#54382a', '#80583c', '#a87c56', '#c8a07a', '#dec09c', '#efdcc2', '#fff4e4'], slate: ['#141a24', '#28344a', '#445670', '#667c98', '#90a4ba', '#b6c6d4', '#d8e2ea', '#ffffff'], plum: ['#1e1424', '#3c2844', '#5e4066', '#846088', '#a886a8', '#c8aec4', '#e2d2de', '#fff0f8'] }
const ICE = [['#7fb8d8', '#a85a3a', '#a6d2e8', '#c2e2f0', '#d8eef8', '#e8f6fc', '#f5fcff', '#ffffff'], ['#9a90d8', '#5a2a80', '#b8b0ea', '#cfc8f4', '#e2dcfa', '#efeafd', '#f8f5ff', '#ffffff'], ['#6fc8b8', '#0c5a5c', '#9adccc', '#bceade', '#d6f4ea', '#e8faf3', '#f5fffb', '#ffffff']]
const LAVA = ['#060405', '#140d0d', '#221715', '#332521', '#4a3a35', '#64514a', '#7e6a60', '#96867a']
const OPAL = [['#0c2a5a', '#1f7fb0', '#6fe0d0', '#f8f0c0', '#ffa070', '#e04a80', '#6a2a9a', '#fff'], ['#3a0a50', '#b02a90', '#ff7a90', '#ffd8a0', '#c8f0d0', '#50c0d0', '#2a50b0', '#fff'], ['#08382c', '#1a9a70', '#b0e870', '#fff4b0', '#ffb060', '#e05a50', '#702a60', '#fff']]
const AIRS = { blue: '#4a86ff', teal: '#2fd0c4', rose: '#ff7aa0', gold: '#ffb050', violet: '#8f6bff', green: '#62e08a', ember: '#ff6a38', ice: '#9fd8ff' }

const A = ['Vel', 'Ori', 'Tha', 'Cal', 'Ish', 'Mer', 'Sol', 'Nym', 'Aur', 'Kes', 'Lun', 'Hal', 'Zeph', 'Cyr', 'Eno', 'Bryn', 'Tal', 'Ser', 'Vash', 'Ume', 'Pel', 'Ily', 'Dor', 'Rha', 'Quen', 'Osa', 'Fen', 'Mar', 'Ael', 'Xan']
const B = ['a', 'e', 'i', 'o', 'u', 'ia', 'ae', 'ora', 'ani', 'ele', 'ira', 'uma', 'esi', 'ova']
const C = ['ra', 'thys', 'n', 'ris', 'lune', 'deth', 'mir', 'x', 'nda', 'los', 'phine', 'th', 'ssa', 'vane', 'ron', 'lia', 'que', 'dris', 'na', 'mae']
export const word = R => R.pick(A) + R.pick(B) + R.pick(C)
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII']

const SUNS = { gold: ['#fff0c4', '#ff9a2e', [1, .86, .66]], white: ['#ffffff', '#ffd9a0', [1, .96, .9]], blue: ['#e4f2ff', '#4f9dff', [.72, .86, 1]], red: ['#ffc08a', '#ff3c14', [1, .55, .36]], violet: ['#ffe8ff', '#b060ff', [.92, .76, 1]], teal: ['#eafffb', '#2ed6c0', [.74, 1, .94]] }

const add = (a, b, s = 1) => a.map((v, i) => v + b[i] * s), norm = a => { const l = Math.hypot(...a) || 1; return a.map(v => v / l) }
export const dirFrom = (yaw, pitch) => [Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch)]

function world(R, kind, r, over = {}) {
  const s = { kind, r, seed: [R.r(-40, 40), R.r(-40, 40), R.r(-40, 40)], freq: R.r(1.2, 2.1), axis: norm([R.r(-.45, .45), 1, R.r(-.45, .45)]), spin: R.r(.0025, .006), spin0: R.r(0, 6) }
  const air = (names, d = 1, h = .07, mie = .035) => ({ color: AIRS[R.pick(names)], density: d, height: h, mie })
  if (kind === 'terra') Object.assign(s, { pal: TERRA[R.pick(Object.keys(TERRA))], sea: R.r(.42, .54), bump: .085, cloud: 1, cover: R.r(-.3, -.08), cap: R.r(.72, 1.05), air: air(['blue', 'blue', 'teal', 'rose', 'ice', 'violet'], 1.1), aurora: R.chance(.55) ? 1 : 0, aurCol: R.pick(['#3dffa8', '#50e8ff', '#ff6ad0']), aurCol2: R.pick(['#b14dff', '#ff4d9a', '#4d6bff']) })
  if (kind === 'desert') Object.assign(s, { pal: DESERT[R.pick(Object.keys(DESERT))], bump: .1, cloud: R.chance(.45) ? .55 : 0, cover: -.4, cloudCol: '#ffe6cc', cap: R.r(.86, 1.4), air: air(['gold', 'rose', 'ember', 'teal'], .6, .055, .12) })
  if (kind === 'lava') Object.assign(s, { pal: LAVA, bump: .1, x: R.r(.1, .7), glow: R.pick(['#ff4a0c', '#ff4a0c', '#ff2a10', '#ffa01a', '#30c0ff']), glowI: 5, glowAlways: 1, night: 1, cloud: R.chance(.4) ? .5 : 0, cloudCol: '#6a5048', cover: -.4, air: air(['ember'], .3, .05, .06), shine: .6 })
  if (kind === 'ice') Object.assign(s, { pal: R.pick(ICE), bump: .075, x: R.chance(.5) ? 1 : 0, glow: '#38c8ff', glowI: 2.2, night: 1, glowAlways: .4, air: R.chance(.8) ? air(['ice', 'blue', 'violet'], .35, .05) : null, shine: 1.2 })
  if (kind === 'gas') Object.assign(s, { pal: GAS[R.pick(Object.keys(GAS))], freq: R.r(1.0, 1.6), rough: R.r(.7, 1.3), x: R.chance(.7) ? R.r(.6, 1.1) : .2, bump: .035, spin: R.r(.004, .008), air: null, shine: 0 })
  if (kind === 'moon') Object.assign(s, { pal: MOON[R.pick(Object.keys(MOON))], bump: .075, shine: .3 })
  if (kind === 'exotic') Object.assign(s, { pal: TERRA[R.pick(['violet', 'coral', 'jade', 'rust'])], sea: R.r(.42, .54), bump: .085, cloud: .85, cover: R.r(-.5, -.3), cap: 1.4, air: air(['violet', 'teal', 'rose', 'green'], 1.1), glow: R.pick(['#28ffd0', '#40a0ff', '#ff50c8', '#a8ff40']), glowI: 3.4, night: 1, glowAlways: .06, aurora: 1, aurCol: '#40ffd0', aurCol2: '#ff50e0' })
  if (kind === 'city') Object.assign(s, { pal: TERRA[R.pick(['tidal', 'jade', 'autumn'])], sea: R.r(.4, .5), bump: .06, cloud: .8, cover: R.r(-.5, -.3), cap: 1.0, air: air(['blue', 'teal', 'gold'], 1.1), glow: R.pick(['#ffb45e', '#ffb45e', '#ffd9a0', '#7fd8ff']), glowI: 5, night: 1 })
  if (kind === 'opal') Object.assign(s, { pal: R.pick(OPAL), bump: .05, x: 1, glow: '#ffffff', glowI: 1.2, night: 1, glowAlways: .2, air: air(['violet', 'teal', 'rose', 'gold'], .8, .065), shine: 1.4 })
  Object.assign(s, over)
  if (kind === 'gas' && !s.air) s.air = { color: s.pal[R.pick([2, 3, 5])], density: .5, height: .035, mie: .02 }
  return s
}
const ringFor = (R, p, big) => ({ inner: R.r(1.35, 1.6), outer: big ? R.r(2.5, 3.1) : R.r(2.0, 2.5), dens: R.r(.8, 1.25), seed: R(), cols: R.pick([['#8f7a62', '#e8d5b4', '#c9a983', '#f7ecd8'], ['#5f7488', '#cfe2ee', '#9ab6c8', '#ffffff'], ['#8a5468', '#f0c0c0', '#c88a98', '#ffe8dc'], ['#4c5a80', '#b8b0e8', '#8a7cc0', '#f0e4ff'], ['#3f7a72', '#bce8d4', '#7fbfae', '#f4ffe8']]) })

// What a place is about. weight = how often it turns up.
export const KINDS = {
  ringed: { w: 5, label: 'Ringed giant' }, ocean: { w: 5, label: 'Ocean world' }, nursery: { w: 3, label: 'Stellar nursery' }, blackhole: { w: 3, label: 'Black hole' }, binary: { w: 3, label: 'Twin suns' },
  shattered: { w: 3, label: 'Broken world' }, ember: { w: 3, label: 'Ember world' }, frost: { w: 3, label: 'Frost field' }, metropolis: { w: 3, label: 'Lantern world' }, garden: { w: 4, label: 'Glowing garden' },
  crystal: { w: 3, label: 'Crystal drift' }, pulsar: { w: 2, label: 'Pulsar' }, opal: { w: 3, label: 'Painted world' }, graveyard: { w: 2, label: 'Ship graveyard' }, migration: { w: 3, label: 'Whale road' }, halo: { w: 3, label: 'Orbital ring' }, moons: { w: 3, label: 'Moon parade' }, dunes: { w: 3, label: 'Dune world' },
}

export function makeScape(seed, force) {
  const R = rng(seed); const type = force || R.weighted(Object.fromEntries(Object.entries(KINDS).map(([k, v]) => [k, v.w])))
  const name = word(R), S = { seed, type, name, label: KINDS[type].label, planets: [], suns: [], feats: [], puffs: 0 }
  const skyPick = { nursery: ['carina', 'orchid', 'dusk', 'garnet', 'lagoon'], ember: ['ember', 'garnet', 'dusk', 'cobalt'], frost: ['glacier', 'lagoon', 'cobalt', 'orchid'], blackhole: ['ember', 'cobalt', 'dusk', 'tropic', 'honey'], garden: ['tropic', 'orchid', 'verdigris', 'absinthe'], pulsar: ['cobalt', 'glacier', 'tropic'] }[type] || Object.keys(SKIES)
  const pal = R.pick(skyPick), c = SKIES[pal], mood = { nursery: 'pillars', frost: 'open', blackhole: 'river', migration: 'clouds', pulsar: 'storm', graveyard: 'storm' }[type] || R.pick(Object.keys(MOODS)), m = MOODS[mood]
  const j = v => v * R.r(.85, 1.15)
  S.mood = mood; S.accent = c[5]
  S.sky = { cA: c[0], cB: c[1], cC: c[2], cD: c[3], cBg: c[4], off: [R.r(0, 8), R.r(0, 8), R.r(0, 8)], axis: norm([R.r(-.6, .6), 1, R.r(-.6, .6)]), dens: j(m[0]), dust: j(m[1]), warp: j(m[2]), freq: j(m[3]), sharp: j(m[4]), band: m[5], fil: Math.min(1, j(m[6])), stars: m[7], gal: m[8], glow: j(m[9]) * .55,
    lights: [0, 1, 2].map(i => ({ p: i === 0 ? add(dirFrom(R.r(-.5, .5), R.r(-.15, .35)).map(v => v * R.r(1.5, 2.2)), [0, 0, 0]) : R.dir().map(v => v * R.r(1.2, 2.4)), c: i === 0 ? c[2] : i === 1 ? c[3] : c[1], i: i === 0 ? R.r(.42, .62) : R.r(.25, .45) })) }

  // sunlight: far enough round that worlds show a day side, a night side and a burning edge between
  const sunYaw = R.r(.75, 1.75) * (R.chance(.5) ? 1 : -1), sunPitch = R.r(-.12, .5), back = R.chance(.2)
  let sk = R.weighted({ gold: 4, white: 3, blue: 3, red: 2, violet: 1.2, teal: 1 }); if (type === 'ember') sk = R.pick(['red', 'gold']); if (type === 'frost') sk = R.pick(['blue', 'white'])
  const mkSun = (k, yaw, pitch, dist, r, power = 1) => { const q = SUNS[k]; S.suns.push({ a: q[0], b: q[1], light: q[2].map(v => v * 2.05 * power), pos: dirFrom(yaw, pitch).map(v => v * dist), r, kind: k }) }
  const heroSide = Math.sign(sunYaw) * -1
  const place = (d, yaw, pitch) => dirFrom(yaw, pitch).map(v => v * d)
  const hero = (kind, r, over, d = R.r(2.7, 3.5), yaw = heroSide * R.r(.18, .42), pitch = R.r(-.2, .12)) => { const w = world(R, kind, r, over); w.pos = place(r * d, yaw, pitch); w.name = name; w.hero = true; S.planets.push(w); return w }
  const extra = (n, kinds) => { for (let i = 0; i < n; i++) { const k = R.pick(kinds), r = k === 'gas' ? R.r(2200, 4200) : R.r(700, 1900); const w = world(R, k, r); w.pos = place(R.r(17000, 42000), R.r(-1.5, 1.5) + (i % 2 ? .5 : -.5), R.r(-.35, .35)); if (k === 'gas' && R.chance(.5)) w.ring = ringFor(R, w); w.name = name + ' ' + ROMAN[S.planets.length]; S.planets.push(w) } }
  const moons = (p, n, rr = [130, 420]) => { for (let i = 0; i < n; i++) { const w = world(R, R.pick(['moon', 'moon', 'ice', 'lava', 'desert']), R.r(...rr)); const a = R.r(0, 6.28), d = p.r * (p.ring ? p.ring.outer + .3 : 1.7) + R.r(.2, 1.6) * p.r + i * 500; w.orbit = { of: S.planets.indexOf(p), d, a, speed: R.r(.004, .012) * (R.chance(.8) ? 1 : -1), tilt: R.r(-.25, .25) }; w.pos = add(p.pos, [Math.cos(a) * d, Math.sin(a) * d * w.orbit.tilt, Math.sin(a) * d]); w.name = name + ' ' + 'abcdefg'[i]; S.planets.push(w) } }
  const main = () => mkSun(sk, back ? -heroSide * R.r(.12, .42) : sunYaw, back ? R.r(.08, .3) : sunPitch, R.r(52000, 70000), R.r(2200, 3600))
  const F = (t, o = {}) => S.feats.push({ t, ...o })
  const ahead = (d, spread = .5) => place(d, R.r(-spread, spread), R.r(-spread * .5, spread * .5))

  switch (type) {
    case 'ringed': { main(); const p = hero('gas', R.r(3000, 3900), {}, R.r(3.1, 3.7), heroSide * R.r(.2, .4), R.r(-.16, .1)); p.ring = ringFor(R, p, true); p.axis = norm([R.r(-.35, .35), 1, R.r(.12, .4) * (R.chance(.5) ? 1 : -1)]); moons(p, 3); extra(1, ['terra', 'ice', 'desert']); break }
    case 'ocean': { main(); const p = hero('terra', R.r(2300, 3000), { sea: R.r(.5, .57), cloud: 1 }); moons(p, R.i(2) + 1); extra(2, ['gas', 'desert', 'moon']); if (R.chance(.6)) F('station', { pos: ahead(2400, .3), s: 16 }); break }
    case 'nursery': { mkSun(R.pick(['blue', 'white']), sunYaw * .6, .2, 60000, 2400); mkSun('violet', -sunYaw * .5, .35, 64000, 1300, .3); S.puffs = 1; hero('gas', 1500, {}, 6.5); F('protostars'); F('rocks', { n: 1 }); break }
    case 'blackhole': { mkSun(R.pick(['blue', 'gold', 'white']), sunYaw, .3, 62000, 2000, .8); F('blackhole', { pos: place(R.r(13000, 16000), heroSide * R.r(.05, .3), R.r(-.08, .16)), r: R.r(900, 1200), tint: R.pick([['#ffd9a0', '#ff5a18'], ['#e8f4ff', '#3f7cff'], ['#fff0d8', '#ff3f7a']]), tilt: [R.r(-.35, .35), 1, R.r(.12, .3)] }); extra(2, ['lava', 'ice', 'moon']); S.planets.forEach(p => { p.r *= .6 }); F('rocks', { n: .6 }); break }
    case 'binary': { const k = R.pick([['blue', 'red'], ['gold', 'teal'], ['white', 'red'], ['violet', 'gold']]); const y = heroSide * R.r(.0, .35) - .1; mkSun(k[0], y, R.r(.12, .3), 52000, 3600, .75); mkSun(k[1], y + R.pick([-1, 1]) * R.r(.18, .3), R.r(.02, .2), 47000, 1900, .6); const p = hero(R.pick(['desert', 'terra', 'opal']), 2400, {}, 3.1, heroSide * .45, -.18); moons(p, 2); extra(1, ['gas']); break }
    case 'shattered': { main(); const w = world(R, R.pick(['lava', 'desert', 'terra']), R.r(1700, 2200), { cloud: 0, air: null }); w.glow ||= '#ff4a0c'; F('shattered', { pos: place(w.r * 3.6, heroSide * R.r(.1, .3), R.r(-.1, .1)), r: w.r, spec: w }); F('rocks', { n: 1.3 }); extra(2, ['gas', 'moon']); break }
    case 'ember': { main(); const p = hero('lava', R.r(2300, 2900), { x: R.r(.35, .8) }); moons(p, 2); extra(1, ['gas', 'desert']); F('rocks', { n: .8, hot: 1 }); break }
    case 'frost': { main(); const p = hero('ice', R.r(1900, 2600)); if (R.chance(.7)) p.ring = { ...ringFor(R, p, true), cols: ['#5f7488', '#cfe2ee', '#9ab6c8', '#ffffff'] }; moons(p, 1); extra(2, ['gas', 'ice']); F('rocks', { n: 1.1, ice: 1 }); F('comet'); break }
    case 'metropolis': { main(); const p = hero('city', R.r(2400, 2900), {}, R.r(2.6, 3.1)); if (!back) { p.pos = place(p.r * 2.8, Math.sign(sunYaw) * R.r(.1, .3), -.08) } moons(p, 1); F('station', { pos: ahead(2200, .3), s: 18 }); F('traffic', { n: 9 }); extra(1, ['gas']); break }
    case 'garden': { main(); const p = hero('exotic', R.r(2200, 2800), {}, 2.9); moons(p, 2); F('rays', { n: 11 }); extra(1, ['gas', 'opal']); break }
    case 'crystal': { main(); hero(R.pick(['opal', 'ice', 'exotic']), R.r(1700, 2300), {}, 3.8); F('crystals', { n: 1, col: R.pick(['#48e8ff', '#ff58c8', '#9a6bff', '#50ffb0', '#ffb040']) }); F('rocks', { n: .7 }); extra(1, ['gas']); break }
    case 'pulsar': { mkSun('blue', heroSide * -.35, .22, 34000, 760, 1); S.suns[0].pulsar = 1; hero(R.pick(['ice', 'lava', 'moon']), 1800, {}, 3.6, heroSide * .4, -.1); F('rocks', { n: 1 }); extra(1, ['gas']); break }
    case 'opal': { main(); const p = hero('opal', R.r(2200, 2900)); moons(p, 2); if (R.chance(.4)) p.ring = ringFor(R, p); extra(2, ['gas', 'terra', 'ice']); break }
    case 'graveyard': { main(); hero('moon', R.r(1900, 2400), {}, 3.4); for (let i = 0; i < 3; i++) F('derelict', { pos: ahead(1500 + i * 1700, .42), s: R.r(14, 26) }); F('rocks', { n: 1 }); extra(1, ['gas', 'lava']); break }
    case 'migration': { main(); const p = hero('gas', R.r(2800, 3400), {}, 3.4); moons(p, 2); F('whales', { n: 6 }); S.puffs = .7; if (R.chance(.5)) p.ring = ringFor(R, p); break }
    case 'halo': { main(); const p = hero(R.pick(['terra', 'city', 'desert']), R.r(2300, 2800), {}, 3.0); F('orbitring', { planet: 0, r: 1.32 }); F('traffic', { n: 6 }); moons(p, 1); extra(1, ['gas']); break }
    case 'moons': { main(); const p = hero('gas', R.r(3000, 3600), {}, 3.6); moons(p, 6, [200, 700]); break }
    case 'dunes': { main(); const p = hero('desert', R.r(2300, 2900), {}, 2.8); moons(p, 2); extra(2, ['gas', 'ice', 'terra']); if (R.chance(.5)) F('rays', { n: 7 }); break }
  }
  if (R.chance(.45) && !S.feats.some(f => f.t === 'gate')) F('gate', { pos: ahead(1700, .3) })
  if (R.chance(.2)) F('comet')
  if (S.planets[0]) S.planets[0].blurb = blurb(S.planets[0])
  return S
}
const NOTES = {
  terra: ['Warm shallows, slow storms.', 'Rain on one side, sunrise on the other.', 'Tides twice the height of a hill.'], desert: ['Canyons deep enough to hold their own weather.', 'The dunes sing when the wind turns.', 'A sea stood here once.'], lava: ['The crust is younger than your ship.', 'New coastlines every morning.', 'Do not touch down.'],
  ice: ['An ocean waits under the ice.', 'The cracks run from pole to pole.', 'Quiet enough to hear the hull tick.'], gas: ['Storms older than most languages.', 'No ground, only weather.', 'Lightning you could read by.'], moon: ['Every scar still here.', 'Nobody has ever swept up.', 'Footprints would last forever.'],
  exotic: ['The forests glow after dark.', 'Something down there likes the night.', 'The coastlines light up at dusk.'], city: ['Eleven billion lamps, all on.', 'Someone is always awake.', 'The night side never got the message.'], opal: ['Minerals in every colour we have names for.', 'It looks painted. It is not.', 'The survey team ran out of adjectives.'],
}
export const blurb = p => NOTES[p.kind][Math.abs(Math.floor(p.seed[0] * 7)) % 3]
export const KIND_NAME = { terra: 'Ocean world', desert: 'Desert world', lava: 'Lava world', ice: 'Ice world', gas: 'Gas giant', moon: 'Cratered moon', exotic: 'Glowing garden', city: 'City world', opal: 'Mineral world' }
