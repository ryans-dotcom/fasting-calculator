// Everything a designer would want to change: districts, races, cars, upgrades, paint.

/** Districts. a, b, c are the neon colours; top/mid/hor paint the sky and the haze. */
export const THEMES = {
  shibuya: { a: '#ff2a8a', b: '#19d3ff', c: '#b44dff', top: '#05041a', mid: '#1c0f4a', hor: '#7a1f7e', lamp: '#ffb3e6', signs: 1.5, tall: 1.05, screens: 0.55, crowd: 1, street: 1, wet: 0.75 },
  akiba: { a: '#18a8ff', b: '#ffe22e', c: '#2effa8', top: '#020a1e', mid: '#07245a', hor: '#1464a8', lamp: '#bfe6ff', signs: 1.7, tall: 0.95, screens: 0.7, crowd: 0.9, street: 1, wet: 0.7, cross: 1 },
  shinjuku: { a: '#ff1f3d', b: '#ffb01f', c: '#ff3fd0', top: '#0a0212', mid: '#3a0a30', hor: '#a3263c', lamp: '#ffd08a', signs: 1.9, tall: 1.15, screens: 0.45, crowd: 1, street: 1, wet: 0.85, gates: 1, lanterns: 0.4 },
  asakusa: { a: '#ff3a1f', b: '#ffc14a', c: '#b06bff', top: '#07051c', mid: '#2a1450', hor: '#8a3560', lamp: '#ffcf8f', signs: 0.8, tall: 0.6, screens: 0.1, crowd: 0.7, street: 1, wet: 0.6, lanterns: 1, trees: 1, torii: 1, petals: 1, landmark: 'skytree' },
  shuto: { a: '#ff7a1f', b: '#1fe0d0', c: '#ff2f6a', top: '#03081a', mid: '#0b2348', hor: '#9a4a2a', lamp: '#ffb25a', signs: 0.5, tall: 1.5, screens: 0.3, crowd: 0, street: 0, wet: 0.6, gantry: 1, landmark: 'tower' },
  odaiba: { a: '#1fe8ff', b: '#ff4fb0', c: '#fff06a', top: '#02061a', mid: '#0a1f5a', hor: '#3a4fc0', lamp: '#d6f4ff', signs: 0.3, tall: 1.2, screens: 0.25, crowd: 0, street: 0, wet: 0.65, gantry: 1, water: 1, landmark: 'wheel' },
  ginza: { a: '#ffd27a', b: '#ff5aa0', c: '#7ad8ff', top: '#04060f', mid: '#1a1f42', hor: '#6a5a78', lamp: '#fff0cf', signs: 1, tall: 1, screens: 0.5, crowd: 0.8, street: 1, wet: 1, trees: 0.4 },
  shiba: { a: '#ff5a1f', b: '#ff8ad0', c: '#5a8bff', top: '#05061e', mid: '#251a58', hor: '#b0486a', lamp: '#ffd9b0', signs: 0.7, tall: 0.9, screens: 0.2, crowd: 0.5, street: 1, wet: 0.7, trees: 1.3, petals: 1, landmark: 'tower' },
}

/**
 * The career. pace is how fast the best rival cruises, in metres per second.
 * type: sprint (finish top 3), knockout (last place drops out on a timer), duel (one rival, beat them, take the car).
 */
const R = (name, jp, theme, type, km, pace, curve, traffic, rivals, x = {}) => ({ name, jp, theme, type, km, pace, curve, traffic, rivals, rain: 0, ...x })
export const RACES = [
  R('Scramble Start', '渋谷', 'shibuya', 'sprint', 3.6, 51, 0.35, 0.25, 5),
  R('Electric Town', '秋葉原', 'akiba', 'sprint', 4, 54, 0.45, 0.35, 5),
  R('Thousand Lanterns', '浅草', 'asakusa', 'sprint', 4.2, 56.5, 0.55, 0.35, 5),
  R('Inner Loop', '首都高', 'shuto', 'sprint', 4.8, 59.5, 0.55, 0.5, 6, { tunnel: 1 }),
  R('Fox Hour', '新宿', 'shinjuku', 'duel', 4.6, 61, 0.6, 0.45, 1, { boss: 'Miko, the Neon Fox', prize: 'kitsune', rain: 0.5 }),
  R('Rainbow Bridge', 'お台場', 'odaiba', 'sprint', 5.4, 64.5, 0.5, 0.5, 6),
  R('Golden Rain', '銀座', 'ginza', 'sprint', 5, 66, 0.65, 0.5, 6, { rain: 1 }),
  R('Last Call', '歌舞伎', 'shinjuku', 'knockout', 5.4, 67.5, 0.65, 0.5, 6),
  R('Tower Run', '東京塔', 'shiba', 'sprint', 5.6, 70, 0.7, 0.55, 6),
  R('Thunder Road', '雷神', 'shuto', 'duel', 5.8, 72, 0.75, 0.6, 1, { boss: 'Raiden, the Drummer', prize: 'raijin', rain: 1, tunnel: 1 }),
  R('Overclock', '電気街', 'akiba', 'knockout', 5.8, 73.5, 0.75, 0.6, 6),
  R('Bayshore Flat Out', '湾岸', 'odaiba', 'sprint', 6.6, 77, 0.45, 0.7, 7),
  R('Scramble Storm', '豪雨', 'shibuya', 'sprint', 6, 77.5, 0.85, 0.65, 7, { rain: 1 }),
  R('Gate of Thunder', '雷門', 'asakusa', 'knockout', 6, 79, 0.9, 0.6, 7),
  R('Shadow Line', '影', 'shinjuku', 'duel', 6.2, 78.5, 0.9, 0.65, 1, { boss: 'Kage, who has no reflection', prize: 'akuma', rain: 0.6 }),
  R('Sky High', '摩天楼', 'shuto', 'sprint', 6.6, 81, 0.9, 0.7, 7, { tunnel: 1 }),
  R('Silk and Chrome', '夜会', 'ginza', 'knockout', 6.4, 82, 0.95, 0.7, 7, { rain: 0.7 }),
  R('Blossom Blackout', '夜桜', 'shiba', 'sprint', 6.8, 84, 1, 0.7, 7),
  R('Eight Lanes to Dawn', '八車線', 'odaiba', 'knockout', 7.2, 86.5, 0.7, 0.85, 7, { rain: 0.8 }),
  R('Dragon Gate', '龍神', 'asakusa', 'duel', 7, 87.5, 1, 0.7, 1, { boss: 'Ryujin, the last name on the board', prize: 'ryujin', dragon: 1 }),
]
const MID = ['Midnight', 'Phantom', 'Violet', 'Static', 'Hollow', 'Electric', 'Crimson', 'Silent', 'Velvet', 'Feral', 'Mirror', 'Neon'], END = ['Circuit', 'Run', 'Hour', 'Signal', 'Pulse', 'Descent', 'Line', 'Drift', 'Mile', 'Ghost', 'Storm', 'Parade']
const KJ = ['幻', '嵐', '炎', '月', '影', '鬼', '虎', '龍', '雷', '夢', '零', '極']
/** Race number n, counting from 0. Past the written career every race is built from its number, and never stops getting harder. */
export function raceAt(n) {
  if (n < RACES.length) return { ...RACES[n], n, seed: 101 + n * 37 }
  const k = n - RACES.length, keys = Object.keys(THEMES), hard = 1 - Math.exp(-k / 22)
  const h = (m) => { const v = Math.sin((n + 1) * 91.7 + m * 47.3) * 43758.5453; return v - Math.floor(v) }
  const theme = keys[(k * 3 + 1 + Math.floor(k / 8)) % keys.length]
  return {
    n, seed: 101 + n * 37, theme, endless: true, name: `${MID[Math.floor(h(1) * 12)]} ${END[Math.floor(h(2) * 12)]}`, jp: KJ[Math.floor(h(3) * 12)] + KJ[Math.floor(h(4) * 12)],
    type: k % 5 === 4 ? 'duel' : k % 5 === 2 ? 'knockout' : 'sprint', boss: 'A driver nobody can name', km: 6.4 + h(5) * 1.6, pace: 88.5 + 15 * hard, curve: 0.8 + 0.4 * hard, traffic: 0.75 + 0.55 * hard,
    rivals: k % 5 === 4 ? 1 : 7, rain: h(6) < 0.45 ? 0.5 + h(7) * 0.5 : 0, tunnel: 1, dragon: k % 4 === 3 ? 1 : 0,
  }
}
export const purse = (n) => Math.round((900 + n * 420 + Math.max(0, n - 19) * 180) / 50) * 50

/** Cars. need: races cleared before the dealer will sell it. prize cars are won in duels instead. */
export const CARS = [
  { id: 'kaze', name: 'Kaze 86', jp: '風', note: 'Light, honest, a little slow. Everyone starts here.', top: 57, acc: 15, grip: 1, nitro: 1, price: 0, need: 0, paint: 1, glow: 1 },
  { id: 'suzume', name: 'Suzume R', jp: '雀', note: 'A hot hatch that corners like it is late for school.', top: 61, acc: 17, grip: 1.12, nitro: 0.95, price: 2600, need: 1, paint: 3, glow: 2 },
  { id: 'ronin', name: 'Ronin GT', jp: '浪人', note: 'Four round lamps and no master. Strong everywhere.', top: 66, acc: 18.5, grip: 1.05, nitro: 1.05, price: 7500, need: 3, paint: 5, glow: 1 },
  { id: 'kitsune', name: 'Kitsune RX', jp: '狐', note: 'Miko’s old car. Low, light, and very hard to shake.', top: 69, acc: 19, grip: 1.18, nitro: 1.1, price: 0, need: 5, prize: 1, paint: 2, glow: 5 },
  { id: 'shinobi', name: 'Shinobi Z', jp: '忍', note: 'All bonnet. Long legs for the bayshore.', top: 75, acc: 20, grip: 1.06, nitro: 1.15, price: 21000, need: 8, paint: 6, glow: 3 },
  { id: 'raijin', name: 'Raijin GT-4', jp: '雷神', note: 'Drives all four wheels and most of the street.', top: 78, acc: 24, grip: 1.22, nitro: 1.1, price: 0, need: 10, prize: 1, paint: 4, glow: 0 },
  { id: 'akuma', name: 'Akuma V12', jp: '悪魔', note: 'Twelve cylinders of bad advice.', top: 85, acc: 25, grip: 1.2, nitro: 1.2, price: 0, need: 15, prize: 1, paint: 0, glow: 4 },
  { id: 'ryujin', name: 'Ryujin Zero', jp: '龍神', note: 'The dragon at the end of the road.', top: 92, acc: 28, grip: 1.3, nitro: 1.3, price: 0, need: 20, prize: 1, paint: 7, glow: 6 },
]
export const carById = (id) => CARS.find((c) => c.id === id)

export const PARTS = [
  { id: 'engine', name: 'Engine', jp: '機', what: 'Top speed', gain: 0.021, stat: 'top' },
  { id: 'turbo', name: 'Turbo', jp: '圧', what: 'Acceleration', gain: 0.07, stat: 'acc' },
  { id: 'tyres', name: 'Tyres', jp: '輪', what: 'Grip in corners', gain: 0.045, stat: 'grip' },
  { id: 'nitro', name: 'Nitro', jp: '火', what: 'Boost power and tank', gain: 0.09, stat: 'nitro' },
]
export const LEVELS = 6
/** Races you must have cleared before level 1..6 parts go on sale. */
export const PART_NEED = [0, 1, 4, 7, 11, 15]
export const partPrice = (car, level) => Math.round((500 + (car.top - 50) * 42) * 1.52 ** level / 50) * 50
export function tuned(car, up = {}) {
  const o = { top: car.top, acc: car.acc, grip: car.grip, nitro: car.nitro }
  for (const p of PARTS) o[p.stat] *= 1 + p.gain * (up[p.id] ?? 0)
  return o
}

/** Paint: colour, then the colour it flips to at an angle. need: races cleared. */
export const PAINTS = [
  { name: 'Lacquer red', c: '#c4061c', f: '#ff6a00', need: 0 }, { name: 'Panda white', c: '#dfe6f5', f: '#9fc4ff', need: 0 }, { name: 'Fox orange', c: '#ff5200', f: '#ff1a7a', need: 0 }, { name: 'Taxi yellow', c: '#ffb800', f: '#ff5a00', need: 0 },
  { name: 'Bayside blue', c: '#0a3cff', f: '#00d0ff', need: 2 }, { name: 'Gunmetal', c: '#39414f', f: '#8fb4ff', need: 3 }, { name: 'Midnight plum', c: '#3a0a7a', f: '#ff2aa8', need: 5 }, { name: 'Dragon jade', c: '#00805a', f: '#7dff5a', need: 8 },
  { name: 'Bubblegum', c: '#ff4fa8', f: '#8a5aff', need: 11 }, { name: 'Black pearl', c: '#07080f', f: '#7a3aff', need: 14 }, { name: 'Beetle shell', c: '#063a52', f: '#ff3ad0', need: 17 }, { name: 'Pure gold', c: '#e09a1a', f: '#fff0a0', need: 20 },
]
export const GLOWS = [
  { name: 'Cyan', c: '#12d8ff', need: 0 }, { name: 'Hot pink', c: '#ff1f8f', need: 0 }, { name: 'Acid', c: '#9dff1f', need: 2 }, { name: 'Violet', c: '#8a3dff', need: 4 },
  { name: 'Blood', c: '#ff1226', need: 7 }, { name: 'Amber', c: '#ff8a12', need: 10 }, { name: 'Ghost white', c: '#dff2ff', need: 13 }, { name: 'Rainbow', c: 'rainbow', need: 16 },
]
export const RIVALS = ['Aoi', 'Hoshi', 'Taro', 'Reika', 'Jun', 'Suki', 'Daigo', 'Yuki', 'Nao', 'Kenzo', 'Mei', 'Goro', 'Rin', 'Sora']

/** Words for the signs. Everyday shop words only. */
export const SIGNS_V = ['ラーメン', 'カラオケ', '居酒屋', '寿司', '喫茶店', '焼肉', 'ゲーム', '薬', '酒場', '麻雀', 'ホテル', '電気', '本', '東京', '天ぷら', '銭湯', '占い', 'うどん', '映画館', '歯科', '音楽', '花屋', '牛丼', 'バー', '夜市', '餃子', '写真', '古着', 'お茶', '質屋', '模型', '地下']
export const SIGNS_H = ['夜の東京', 'ラーメン', 'カラオケ館', '無料案内', '営業中', '大安売り', 'ゲームセンター', '深夜営業', '電気街', '味自慢', '新鮮寿司', '二十四時間', '夜間飛行', '喫茶ネオン', '占いの館', '薬局']
export const GANTRY = [['渋谷', 'Shibuya'], ['新宿', 'Shinjuku'], ['湾岸線', 'Bayshore'], ['銀座', 'Ginza']]
export const GATES = ['新宿一番街', '夜の東京', '秋葉原電気街', '渋谷中央通り']
