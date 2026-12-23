// The syllabus: twenty-four lessons, four for each aircraft, and the marking scheme.
import * as THREE from '../vendor/three.module.min.js';
import { CANYON, CRATER, DRIFTS, RUNWAYS } from './layout.js';
import { clamp, sat, lerp, smooth, smoothPath, TAU } from './math.js';

const V3 = THREE.Vector3, v = new V3(), pv = new V3();
export const STAMPS = [[95, 'Superb', 'superb'], [85, 'Fine', 'fine'], [70, 'Passed', 'passed'], [0, 'Try again', 'none']];
export const stampFor = (s) => STAMPS.find(([m]) => s >= m);
const RW = Object.fromEntries(RUNWAYS.map((r) => [r.id, r])), rwAt = (id, u, h = 0) => { const r = RW[id]; return [r.x + Math.sin(r.rot) * u, r.z - Math.cos(r.rot) * u, h]; };

/*
  Places are [x, z, height above ground or sea, hoop radius]. A height given as {y} is an altitude above the sea.
  Points add up to 100 with the time and landing marks.
*/
export const LESSONS = [
  // --- Puddlejumper ---
  { id: 'p1', craft: 'puddle', title: 'First Hop', place: 'Pellin Field', hour: 9.5, weather: 'clear', par: 130, max: 260, time: 15,
    brief: 'Take off, follow the hoops round the windmills, and bring her back to Pellin Field in one piece.',
    tips: ['Hold {power} for full throttle, then pull back gently at 80 km/h.', 'Hoops give more marks the nearer you pass to the middle.', 'To land, ease off with {ease}, aim short of the runway, and pull back just before you touch.'],
    start: { runway: 'pellin', u: -230 }, goals: [{ t: 'gates', pts: 45, list: [[-200, 940, 45, 16], [160, 790, 62, 16], [230, 480, 75, 16], [-30, 210, 62, 16], [-420, 250, 80, 16], [-900, 480, 80, 16], [-1240, 860, 70, 16]] }, { t: 'land', pts: 40, runway: 'pellin' }] },
  { id: 'p2', craft: 'puddle', title: 'Splashdown', place: 'Hopscotch Cays', hour: 11, weather: 'fair', par: 105, max: 220, time: 15, need: 'p1',
    brief: 'A run through the cays with your floats almost wet, then put her down on the sea inside the marker buoys.',
    tips: ['The hoops are low. Trust the height dial.', 'Water is softer than tarmac, but not by as much as you hope. Under 100 km/h, nose slightly up.'],
    start: { at: [760, 1980, 45], to: [1200, 1930] }, goals: [{ t: 'gates', pts: 40, list: [[1180, 1960, 14, 13], [1480, 2110, 12, 13], [1800, 1990, 11, 12], [2130, 2160, 13, 13], [2060, 2440, 16, 13], [1700, 2560, 11, 12], [1320, 2480, 10, 12]] }, { t: 'land', pts: 45, water: true, at: [860, 2300], r: 85 }] },
  { id: 'p3', craft: 'puddle', title: 'The Long Swallow', place: 'Rusk Canyon', hour: 17, weather: 'haze', par: 150, max: 290, time: 15, need: 'p2',
    brief: 'Fly the whole of Rusk Canyon below the rim, thread the Needle’s Eye, and land at Dustbowl Strip.',
    tips: ['Throttle back before a bend, not in it.', 'If a wall is coming up, climb. Pride comes after.'],
    start: { at: [-4960, -400, 70], to: [-4600, -270] }, goals: [{ t: 'gates', pts: 50, list: 'canyon' }, { t: 'land', pts: 35, runway: 'ruskstrip' }] },
  { id: 'p4', craft: 'puddle', title: 'Bank Holiday Display', place: 'Glassport', hour: 13, weather: 'fair', par: 100, max: 190, time: 20, need: 'p3',
    brief: 'The town has turned out with sandwiches. Work through the display card before they finish them.',
    tips: ['Pull right back at full throttle to loop. Start fast.', 'Tap and hold {yl} or {yr} for a barrel roll.', 'Roll upside down and stop there to fly inverted.'],
    start: { at: [2060, 3300, 150], to: [2700, 3260] }, goals: [{ t: 'card', pts: 80, list: [['loop', 'Loop the loop'], ['roll', 'Two barrel rolls', 2], ['invert', 'Upside down for 3 seconds', 3], ['gate', 'Under Halfpenny Bridge', [1880, 2660, 12, 15], [0, 0, 1]], ['pass', 'Wave to the Big Yawn', [3215, 3230, 62], 95], ['pass', 'Round Tallow Tower', [2760, 2790, 215], 80]] }] },

  // --- Bellows ---
  { id: 'b1', craft: 'bellows', title: 'Down in Time for Tea', place: 'The Three Aunts', hour: 15.5, weather: 'clear', par: 105, max: 220, time: 10,
    brief: 'Glide down from the windmills to the clubhouse lawn. There is no engine, so there is no hurrying it.',
    tips: ['You always sink a little. Turns cost height.', 'Hold {ease} to brake. Hold it hard just above the grass to land like a leaf.'],
    start: { at: [-210, 420, { y: 225 }], to: [-330, 560] }, goals: [{ t: 'gates', pts: 40, list: [[-330, 560, { y: 205 }, 14], [-480, 660, { y: 183 }, 14], [-560, 800, { y: 160 }, 14], [-440, 960, { y: 134 }, 14], [-290, 1010, { y: 114 }, 14]] }, { t: 'land', pts: 50, at: [-430, 985], r: 22 }] },
  { id: 'b2', craft: 'bellows', title: 'Borrowed Air', place: 'Pellin', hour: 13, weather: 'fair', par: 230, max: 480, time: 15, need: 'b1',
    brief: 'Find the warm air over the dark fields, ride it up to 420 metres, then collect the post on the way home.',
    tips: ['Specks of straw drifting upwards mark a thermal. Circle inside them.', 'The needle on the climb dial will tell you when you are in the good part.'],
    start: { at: [-250, 520, { y: 230 }], to: [-420, 760] }, goals: [{ t: 'climb', pts: 30, y: 420 }, { t: 'letters', pts: 20, list: [[-300, 1080, { y: 345 }], [30, 1200, { y: 278 }], [320, 1140, { y: 205 }]] }, { t: 'land', pts: 35, at: [540, 1060], r: 24 }] },
  { id: 'b3', craft: 'bellows', title: 'Holiday Snaps', place: 'Lanternmere', hour: 17.4, weather: 'haze', par: 200, max: 420, time: 10, need: 'b2', camera: true,
    brief: 'The postcard rack is empty. Photograph four sights of Lanternmere and get down to the long beach.',
    tips: ['Point yourself at the subject and press {act}. The best shot of each counts.', 'Fill the frame, keep it level, keep it central.'],
    start: { at: [-2600, 2640, { y: 305 }], to: [-2400, 2950] }, goals: [{ t: 'photo', pts: 60, list: [['The Moonhouse', [-2330, 3080, { y: 215 }], 24], ['Lantern Vale', [-2090, 3700, { y: 14 }], 55], ['The Ringlet', [420, 3900, { y: 4 }], 330], ['A sailing boat', 'sail', 16]] }, { t: 'land', pts: 30, at: [-1530, 3390], r: 24 }] },
  { id: 'b4', craft: 'bellows', title: 'Over the Kettle Lid', place: 'Emberhorn', hour: 12.5, weather: 'fair', par: 420, max: 800, time: 10, need: 'b3',
    brief: 'Emberhorn breathes out all day. Take its air to 780 metres and glide the strait to the roof of Tallow Tower.',
    tips: ['Circle above the crater, never in it.', 'From 780 metres you can glide about six kilometres. The tower is under four away.'],
    start: { at: [2590, -300, { y: 520 }], to: [2640, -390] }, goals: [{ t: 'climb', pts: 30, y: 780 }, { t: 'letters', pts: 15, list: [[2950, 420, { y: 680 }], [2890, 1250, { y: 545 }], [2820, 2050, { y: 410 }]] }, { t: 'land', pts: 45, roof: 'spire', r: 17 }] },

  // --- The Kettle ---
  { id: 'k1', craft: 'kettle', title: 'First Boil', place: 'Pellin Field', hour: 10, weather: 'clear', par: 75, max: 170, time: 20,
    brief: 'Up, along, and gently down again. The kettle does what you ask, only slightly later than you asked it.',
    tips: ['{power} is thrust. Short puffs are kinder than long ones.', '{ease} opens the hover valve, which holds your height for you.', 'Thrust points out of your boots: lean back to stop.'],
    start: { ground: [-480, 1000], to: [-400, 1040] }, goals: [{ t: 'gates', pts: 40, list: [[-440, 1020, 24, 9], [-350, 1000, 36, 9], [-270, 930, 48, 9], [-310, 840, 42, 9], [-420, 830, 34, 9], [-520, 880, 30, 9]] }, { t: 'land', pts: 40, at: [-480, 1000], r: 13 }] },
  { id: 'k2', craft: 'kettle', title: 'Buoy, Oh Buoy', place: 'Candlewick Light', hour: 16, weather: 'fair', par: 130, max: 260, time: 20, need: 'k1',
    brief: 'The post boat hit a wave. Collect the letters before they get anywhere, dipping your boots to refill.',
    tips: ['Touch the sea to fill up. It takes about three seconds from empty.', 'Watch the water gauge, then watch it again.'],
    start: { at: [1255, 850, { y: 62 }], to: [1500, 900] }, goals: [{ t: 'letters', pts: 45, list: [[1480, 850, 9], [1640, 720, 16], [1820, 800, 7], [1900, 980, 22], [1780, 1150, 9], [1600, 1230, 30], [1440, 1120, 8], [1390, 980, 14]] }, { t: 'land', pts: 35, at: [1238, 858], r: 11 }] },
  { id: 'k3', craft: 'kettle', title: 'Fire Practice', place: 'Soaker Terraces', hour: 17.4, weather: 'breezy', par: 170, max: 330, time: 20, need: 'k2',
    brief: 'Someone has been roasting chestnuts near dry grass. Put out six fires before the chestnuts go to waste.',
    tips: ['Hold {act} to hose water downwards. It is the same water that keeps you up.', 'The hot springs will refill you just as well as the sea.'],
    start: { ground: [2520, -1360], to: [2600, -1300] }, goals: [{ t: 'douse', pts: 50, list: [[2610, -1235], [2690, -1330], [2650, -1440], [2500, -1470], [2420, -1385], [2450, -1250]] }, { t: 'land', pts: 30, at: [2520, -1360], r: 12 }] },
  { id: 'k4', craft: 'kettle', title: 'Window Round', place: 'Tallow Tower', hour: 9, weather: 'breezy', par: 130, max: 270, time: 20, need: 'k3',
    brief: 'Spiral up the tallest building in the isles, rinse the soot off its windows, and take your tea break on the roof.',
    tips: ['Hold {act} close to a sooty patch to rinse it. Face it and drift past.', 'You leave with one full kettle. There is no sea up there.'],
    start: { ground: [2700, 2700], to: [2760, 2740] }, goals: [{ t: 'douse', soot: true, pts: 45, tower: [2760, 2790], list: [[0.4, 42], [1.7, 82], [3.0, 122], [4.3, 162], [5.6, 202]] }, { t: 'land', pts: 35, roof: 'spire', r: 15 }] },

  // --- Damselfly ---
  { id: 'd1', craft: 'damsel', title: 'The Morning Post', place: 'Pellin farms', hour: 7.6, weather: 'clear', par: 70, max: 160, time: 20,
    brief: 'The wind got into the post office. Chase nine letters through the wheat before breakfast.',
    tips: ['{power} climbs, {ease} sinks, and letting go hovers.', '{act} darts forward. It needs two seconds to get its breath back.'],
    start: { at: [420, 1180, 14], to: [330, 1040] }, goals: [{ t: 'letters', pts: 50, list: [[330, 1040, 9], [210, 930, 12], [130, 800, 7], [-20, 740, 15], [-90, 590, 9], [-200, 470, 14], [-300, 330, 22], [-190, 200, 12], [-20, 160, 10]] }, { t: 'land', pts: 30, at: [60, 250], r: 12 }] },
  { id: 'd2', craft: 'damsel', title: 'Sheepdog', place: 'Pellin farms', hour: 8.5, weather: 'fair', par: 180, max: 380, time: 25, need: 'd1',
    brief: 'Five sheep are out and very pleased about it. Fly low behind them to move them into the pen.',
    tips: ['Sheep run directly away from you. Get on the far side first.', 'Come in low and slow. Height does not worry them; whirring does.'],
    start: { at: [150, 700, 16], to: [80, 600] }, goals: [{ t: 'herd', pts: 75, pen: [70, 675], list: [[60, 545], [85, 490], [10, 560], [-20, 610], [120, 560]] }] },
  { id: 'd3', craft: 'damsel', title: 'Lamplighter', place: 'Lantern Vale', hour: 20.6, weather: 'clear', par: 80, max: 170, time: 25, need: 'd2',
    brief: 'The lamplighter has a cold. Brush past every dark lantern in the vale to light it.',
    tips: ['Plan the loop before you start it.', 'A dart straight through two lanterns lights them both.'],
    start: { at: [-1960, 3560, 26], to: [-2050, 3640] }, goals: [{ t: 'lanterns', pts: 75, list: [[-2030, 3640], [-2060, 3700], [-2020, 3760], [-2090, 3780], [-2150, 3740], [-2210, 3770], [-2190, 3690], [-2140, 3640], [-2200, 3590], [-2250, 3640], [-2110, 3590], [-2060, 3560], [-2150, 3510], [-1990, 3700]] }] },
  { id: 'd4', craft: 'damsel', title: 'Ringing the Changes', place: 'The Dropped Stitches', hour: 14, weather: 'breezy', par: 100, max: 210, time: 25, need: 'd3',
    brief: 'Ten bells hang among the sea stacks north of Frostmantle. Ring them in order. The gulls will tell you if you do not.',
    tips: ['Gusts come round the stacks sideways. Keep your turns early.'],
    start: { at: [850, -3900, 40], to: [760, -4020] }, goals: [{ t: 'bells', pts: 75, list: [[760, -4030, 22], [900, -4140, 40], [780, -4230, 16], [660, -4210, 34], [540, -4090, 24], [380, -4060, 45], [310, -4230, 20], [360, -4330, 48], [500, -4300, 26], [640, -4460, 60]] }] },

  // --- Gadabout ---
  { id: 'g1', craft: 'gadabout', title: 'Stepping Off', place: 'Above Pellin', hour: 11, weather: 'clear', par: 105, max: 200, time: 10,
    brief: 'Step out at a thousand metres, fly the hoops, open the canopy, and land on the big painted target.',
    tips: ['Pull back to flatten the glide, push forward to dive.', '{act} opens the canopy. Do it by 150 metres.', 'Under canopy, {ease} brakes and flares.'],
    start: { at: [900, 100, { y: 1000 }], to: [620, 280] }, goals: [{ t: 'gates', pts: 40, list: [[620, 280, { y: 880 }, 18], [330, 460, { y: 755 }, 18], [40, 640, { y: 630 }, 18], [-240, 830, { y: 505 }, 18], [-480, 1010, { y: 390 }, 18]] }, { t: 'land', pts: 50, at: [-820, 1000], r: 26 }] },
  { id: 'g2', craft: 'gadabout', title: 'Down the Mantle', place: 'Frostmantle', hour: 10.5, weather: 'clear', par: 80, max: 170, time: 15, need: 'g1',
    brief: 'From the Star Kennel to Skillet Lake, down the glacier, close enough to read the snow.',
    tips: ['Tuck with {power} on the steep parts and save the speed.', 'Pull up over the lake to swap that speed for height before you open.'],
    start: { at: [-1100, -3120, { y: 790 }], to: [-1400, -3230] }, goals: [{ t: 'gates', pts: 45, list: 'glacier' }, { t: 'land', pts: 40, at: [-1560, -2450], r: 24 }] },
  { id: 'g3', craft: 'gadabout', title: 'Letterbox', place: 'Rusk', hour: 16.6, weather: 'fair', par: 110, max: 210, time: 15, need: 'g2',
    brief: 'Down between the mesas, through the Needle’s Eye, then pull up hard, open the canopy and settle on the raft.',
    tips: ['Speed is height you have not spent yet.', 'Aim through the Eye, not at it.'],
    start: { at: [-4850, 950, { y: 615 }], to: [-4576, 800] }, goals: [{ t: 'gates', pts: 50, list: [[-4576, 800, { y: 484 }, 18], [-4335, 655, { y: 360 }, 18], [-4125, 562, { y: 250 }, 17], [-3985, 500, { y: 172 }, 16], [-3820, 424, { y: 76 }, 15]] }, { t: 'land', pts: 35, at: [-3570, 210], r: 24, raft: true }] },
  { id: 'g4', craft: 'gadabout', title: 'The Orchard Drop', place: 'The floating islands', hour: 17.6, weather: 'fair', wind: 2, par: 100, max: 190, time: 15, need: 'g3',
    brief: 'Dive past the Attic, between the drifting islands, and land under canopy on an orchard in the sky.',
    tips: ['Miss the Orchard and it is a long way down. You will have time to think about it.', 'Open early, over the top of the island, and spiral in.'],
    start: { at: [1700, -3640, { y: 1420 }], to: [1500, -3400] }, goals: [{ t: 'gates', pts: 40, list: [[1500, -3390, { y: 1282 }, 18], [1310, -3140, { y: 1142 }, 18], [1140, -2920, { y: 1022 }, 17], [990, -2690, { y: 900 }, 17], [806, -2502, { y: 802 }, 19]] }, { t: 'land', pts: 45, at: [1020, -2700], roof: 'orchard', r: 13 }] },

  // --- Old Marrow ---
  { id: 'm1', craft: 'marrow', title: 'Light Breeze', place: 'Pellin', hour: 8, weather: 'clear', wind: 1.5, par: 170, max: 360, time: 10,
    brief: 'Six balloons have escaped from a birthday. Bump into each of them, then set down on the target.',
    tips: ['{power} lights the burner. It takes a while to matter, and a while to stop mattering.', 'The little fan pushes you forwards and back; steer with left and right.'],
    start: { ground: [300, 1000], to: [220, 1010] }, goals: [{ t: 'pop', pts: 50, list: [[235, 1010, 26], [155, 1040, 45], [70, 1010, 58], [-20, 1050, 42], [-110, 1015, 66], [-200, 1045, 46]] }, { t: 'land', pts: 40, at: [-340, 1040], r: 20 }] },
  { id: 'm2', craft: 'marrow', title: 'Special Delivery', place: 'Pellin farms', hour: 10, weather: 'fair', wind: 2.6, par: 210, max: 420, time: 10, need: 'm1',
    brief: 'Four parcels, four doorsteps. Let the wind carry you over each and drop in time.',
    tips: ['Parcels drift with the wind under their little parachutes. Drop low or drop early.', '{act} lets one go. You have two spares.'],
    start: { at: [560, 330, 60], to: [430, 480] }, goals: [{ t: 'drop', pts: 60, ammo: 6, r: 24, list: [[430, 480], [300, 690], [150, 880], [10, 1080]] }, { t: 'land', pts: 30, at: [-120, 1150], r: 22 }] },
  { id: 'm3', craft: 'marrow', title: 'Upstairs, Downstairs', place: 'Pellin strait', hour: 16, weather: 'fair', wind: 4, veer: 0.0062, dir: 0.4, par: 260, max: 520, time: 10, need: 'm2',
    brief: 'The wind blows one way at the shore and another upstairs. Change floors to change direction, and finish on the raft.',
    tips: ['Arrows on the height dial show which way the wind blows at each level.', 'The fan only just beats this wind. Climb or sink until the air agrees with you.'],
    start: { at: [1400, 1200, 40], to: [1560, 1260] }, goals: [{ t: 'gates', pts: 50, any: true, list: 'winds' }, { t: 'land', pts: 40, raft: true, at: 'winds', r: 26 }] },
  { id: 'm4', craft: 'marrow', title: 'The Orchard by Supper', place: 'The floating islands', hour: 18.2, weather: 'haze', wind: 2, par: 270, max: 540, time: 10, need: 'm3',
    brief: 'Climb nearly half a kilometre to the Orchard, picking up lost lanterns, and land among the apple trees.',
    tips: ['Start slowing the climb long before you get there.', 'Come over the edge high, then vent.'],
    start: { at: [1260, -2350, { y: 180 }], to: [1200, -2450] }, goals: [{ t: 'letters', pts: 45, list: [[1235, -2420, { y: 250 }], [1190, -2470, { y: 330 }], [1210, -2540, { y: 400 }], [1140, -2590, { y: 470 }], [1100, -2650, { y: 525 }]] }, { t: 'land', pts: 45, at: [1020, -2700], roof: 'orchard', r: 13 }] },
];
export const LESSON = Object.fromEntries(LESSONS.map((l) => [l.id, l]));

// ------------------------------------------------------------------ the marker of papers
const LINES = {
  gate: ['Tidy.', 'Through the middle.', 'Lovely line.', 'Just so.'], miss: ['That one was optional, was it?', 'Close. Next to it, in fact.'], crash: ['Right. Again, but with less ground.', 'You are meant to miss it.', 'I felt that from here.'], land: ['Down. Kettle’s on.', 'Soft as a sock.', 'Any landing with tea after it is a good one.'],
};
const pick = (a) => a[Math.floor(Math.random() * a.length)];

export class Lesson {
  constructor(game, def, { ghost = null, demo = false } = {}) { this.game = game; this.w = game.world; this.def = def; this.demo = demo; this.ghostData = ghost; this.player = game.players[0]; this.props = game.props; this.shots = game.shots; this.kind = 'lesson'; this.reset(); }

  /** Turn [x, z, h, r] into a point. */
  spot(p) { const [x, z, h = 0] = p, g = Math.max(0, this.w.terrain.at(x, z)); return new V3(x, typeof h === 'object' ? h.y : Math.max(g, 0) + h, z); }
  reset() {
    const { w, def, game } = this; this.props.clear(); this.shots.clear(); this.t = 0; this.live = false; this.count = 3.4; this.falls = 0; this.marks = []; this.over = null; this.log = []; this.logT = 0; this.i = -1; this.prev = null; this.recover = 0; this.shotsTaken = [];
    const a = w.atmos; a.setWeather(def.weather || 'clear', true); if (def.wind !== undefined) { a.target = { ...a.target, wind: def.wind, gust: Math.min(a.target.gust, 0.15) }; a.weather.wind = def.wind; a.weather.gust = a.target.gust; } a.veer = def.veer ?? 0.0011; a.windDir = def.dir ?? 2.2; a.hour = def.hour; a.update(0, w.life.sky.position);
    const s = def.start; let o; if (s.runway) { const r = RW[s.runway], [x, z] = rwAt(s.runway, s.u); o = { x, y: r.h + 3, z, heading: r.rot, ground: true }; } else { const g = s.ground, p = g ? this.spot([g[0], g[1], 3]) : this.spot(s.at), h = Math.atan2(s.to[0] - p.x, -(s.to[1] - p.z)); o = { x: p.x, y: p.y, z: p.z, heading: h, ground: !!g }; }
    this.startAt = o; this.safe = { ...o }; this.goals = def.goals.map((g) => new GOAL[g.t](this, g)); this.player.spawn(o); this.next(); game.cue?.('ready');
  }
  get goal() { return this.goals[this.i]; }
  next() { this.goal?.finish?.(); this.i++; if (this.i >= this.goals.length) return this.finish(); this.goal.begin(); if (this.i > 0) this.say(this.goal.intro || ''); }
  say(t, secs = 4) { if (t) this.game.say(t, secs); }
  mark(label, got, max) { this.marks.push({ label, got: clamp(got, 0, max), max }); }
  keep() { const f = this.player.flight; if (f.ground || f.crashed) return; this.safe = { x: f.pos.x, y: f.pos.y, z: f.pos.z, heading: f.headingNow, speed: this.def.craft === 'puddle' ? Math.max(32, f.airspeed) : undefined }; }

  step(dt) {
    if (this.over) return; const f = this.player.flight; if (this.count > 0) { const c = Math.ceil(this.count - 0.4); this.count -= dt; const n = Math.ceil(this.count - 0.4); if (c !== n && n >= 0) this.game.cue(n > 0 ? 'count' : 'go'); if (this.count <= 0.4) this.live = true; if (!this.live) return; }
    if (this.recover > 0) { this.recover -= dt; if (this.recover <= 0) { this.again(); this.prev = null; } return; } if (f.crashed) return;
    this.t += dt; this.logT -= dt; if (this.logT <= 0) { this.logT = 0.25; const p = this.player.pack(); if (this.log.length < 2400) this.log.push([Math.round(this.t * 100) / 100, p.s, p.c]); }
    this.prev = this.prev || f.pos.clone(); this.goal.step(dt, f, this.prev); if (this.goal && this.goal.done) this.next(); this.prev?.copy(f.pos); if (this.t > this.def.max * 1.6 && !this.over) { this.say('Time. Come in, it is getting cold.'); while (this.goal) { this.goal.finish?.(true); this.i++; if (!this.goal) break; this.goal.begin(); } this.finish(); }
  }
  /** Back in the air where the last good thing happened, clear of whatever was hit. */
  again() {
    const s = { ...this.safe }, f = this.player.flight; if (!s.ground) { this.lift = this.t - (this.fellAt ?? -99) < 14 ? (this.lift || 0) + 14 : 0; s.y += this.lift; for (let i = 0; i < 14; i++) { v.set(s.x, s.y, s.z); pv.set(s.x + Math.sin(s.heading) * 26, s.y, s.z - Math.cos(s.heading) * 26); if (this.w.hit(v, 9) || this.w.hit(pv, 9) || s.y < Math.max(0, this.w.terrain.at(pv.x, pv.z)) + 10) s.y += 8; else break; } }
    this.fellAt = this.t; this.player.spawn(s); if (f.kind === 'gadabout' && s.y - Math.max(0, this.w.terrain.at(s.x, s.z)) < 90) f.chuteOn = true;
  }
  event(e) {
    if (e.type === 'crash') { if (this.over) return; this.falls++; this.say(pick(LINES.crash)); this.recover = 2.6; this.goal?.fell?.(); return; } if (this.over || !this.live) return; this.goal?.event?.(e, this.player.flight);
    // Down too soon, in something that cannot take off again: a tumble, and back up you go.
    if (e.type === 'rest' && GLIDERS[this.def.craft] && !(this.goal instanceof GOAL.land) && this.recover <= 0) { this.falls++; this.recover = 2.6; this.say('A lovely landing, and far too soon. Up you go.'); this.goal?.fell?.(); }
  }
  act(on) { return this.goal?.act?.(on, this.player.flight) || false; }
  finish() {
    if (this.over) return; const d = this.def; if (d.time) this.mark(`Time ${clock(this.t)}`, d.time * clamp((d.max - this.t) / (d.max - d.par), 0, 1), d.time); if (this.falls) this.marks.push({ label: this.falls > 1 ? `${this.falls} tumbles` : 'One tumble', got: -8 * this.falls, max: 0 }); const total = Math.round(clamp(this.marks.reduce((a, m) => a + m.got, 0), 0, 100)); this.over = { score: total, stamp: stampFor(total), marks: this.marks, time: this.t, falls: this.falls, log: this.log, shots: this.shotsTaken }; this.game.finished(this);
  }
  /** For the autopilot. */
  aim() { return this.over || !this.live ? null : this.goal?.aim?.(this.player.flight); }
  hud() { const g = this.goal; return { title: this.def.title, line: this.over ? '' : g?.line || '', time: this.t, count: this.live ? 0 : Math.max(0, Math.ceil(this.count - 0.4)), go: this.live && this.t < 0.9, tally: g?.tally?.(), markers: this.over ? [] : g?.markers?.() || [], list: g?.card, frame: g?.frame, camera: g?.camera, layers: this.def.veer ? this.w.atmos : null }; }
  dispose() { this.props.clear(); this.shots.clear(); this.w.atmos.veer = 0.0011; this.w.atmos.windDir = 2.2; }
}
export const clock = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
const inside = (d) => (d < 0.4 ? 1 : lerp(1, 0.7, (d - 0.4) / 0.6));

class Base { constructor(L, g) { this.L = L; this.g = g; this.done = false; this.got = 0; this.key = Math.random(); } begin() {} step() {} }

/** Aircraft that go down very nicely and do not go up from there. */
export const GLIDERS = { bellows: 1, gadabout: 1 };

const GOAL = {
  gates: class extends Base {
    begin() {
      const { L, g } = this; let list = g.list; if (list === 'glacier') list = GLACIER_RUN(L.w); if (list === 'canyon') { list = CANYON_RUN(); this.track = list.track; } if (list === 'winds') list = L.windPath ||= WINDS(L); const P = list.map((p) => L.spot(p)), s = L.player.flight.pos; this.list = P.map((p, i) => { const A = i ? P[i - 1] : s, B = P[i + 1] || p, d = new V3().subVectors(p, A).normalize().add(v.subVectors(B, p).normalize()); if (d.lengthSq() < 0.01) d.set(0, 0, -1); if (list[i][4]) d.set(...list[i][4]); if (L.def.craft !== 'gadabout') d.y *= 0.5; d.normalize(); const G = L.props.gate({ x: p.x, y: p.y, z: p.z, r: list[i][3] || 13, dir: d.toArray() }); G.p = p; G.dir = d; return G; }); this.n = 0; this.hit = 0; this.list[0].set('next'); this.line = 'Fly through the hoops';
    }
    step(dt, f, prev) {
      for (let k = this.n; k < Math.min(this.list.length, this.n + 3); k++) { const G = this.list[k], c = G.crossed(prev, f.pos), back = (f.pos.x - prev.x) * G.n.x + (f.pos.y - prev.y) * G.n.y + (f.pos.z - prev.z) * G.n.z; if (c < 0) continue; if (k > this.n) this.L.say(pick(LINES.miss)); for (let j = this.n; j < k; j++) this.list[j].set('done'); this.got += inside(c) * (back > 0 ? 1 : 0.9); this.hit++; G.set('done'); this.L.w.fx.spark(G.x, G.y, G.z, 0xffd35c, 30, 14); this.L.game.cue('gate', this.n); this.L.game.toast?.(c < 0.4 ? 'Bang in the middle' : null); this.n = k + 1; this.L.keep(); if (c < 0.4 && Math.random() < 0.3) this.L.say(pick(LINES.gate), 2.4); if (this.list[this.n]) this.list[this.n].set('next'); else this.done = true; return; }
      const G = this.list[this.n], hover = L_HOVER[this.L.def.craft]; if (hover && f.pos.distanceTo(G.p) < G.r * 0.45) { this.got += 0.95; this.hit++; G.set('done'); this.L.w.fx.spark(G.x, G.y, G.z, 0xffd35c, 30, 14); this.L.game.cue('gate', this.n); this.n++; this.L.keep(); if (this.list[this.n]) this.list[this.n].set('next'); else this.done = true; return; } const past = (f.pos.x - G.x) * G.n.x + (f.pos.y - G.y) * G.n.y + (f.pos.z - G.z) * G.n.z; if (past > (this.L.def.craft === 'gadabout' || this.L.def.craft === 'bellows' ? 26 : 1e9) && this.L.player.flight.pos.distanceTo(G.p) < 400) { G.set('done'); this.L.say(pick(LINES.miss)); this.n++; if (this.list[this.n]) this.list[this.n].set('next'); else this.done = true; }
    }
    finish() { this.L.mark(`Hoops ${this.hit} of ${this.list.length}`, (this.got / this.list.length) * this.g.pts, this.g.pts); }
    tally() { return `${this.n} / ${this.list.length}`; }
    markers() { return this.list.slice(this.n, this.n + 2).map((G, i) => ({ p: G.p, next: !i })); }
    aim() { const G = this.list[this.n]; return G && { p: G.p, dir: G.dir, r: G.r, key: this.key + this.n, track: this.track }; }
  },

  /** Touch every one, in any order (letters, balloons, lanterns) or in turn (bells). */
  touch: class extends Base {
    begin() { const { L, g } = this; this.list = g.list.map((p, i) => { const s = L.spot(p), o = this.make(s, i, p); o.p = s; o.i = i; return o; }); this.all = this.list.length; this.left = [...this.list]; }
    step(dt, f, prev) { const pad = L_PAD[this.L.def.craft]; for (const o of this.ordered ? this.left.slice(0, 1) : [...this.left]) { v.copy(f.pos); if (this.L.def.craft === 'marrow') v.y = clamp(o.o.position.y, f.pos.y - 1, f.pos.y + 16); pv.lerpVectors(prev, v, 0.5); if (!o.touch(v, pad) && !o.touch(pv, pad)) continue; this.left.splice(this.left.indexOf(o), 1); this.take(o); this.L.game.cue('gate', this.all - this.left.length - 1); this.L.keep(); if (!this.left.length) this.done = true; } }
    finish() { const n = this.all - this.left.length; this.L.mark(`${this.noun} ${n} of ${this.all}`, (n / this.all) * this.g.pts, this.g.pts); }
    tally() { return `${this.all - this.left.length} / ${this.all}`; }
    markers() { return (this.ordered ? this.left.slice(0, 1) : this.left).map((o, i) => ({ p: here(o), next: this.ordered || i === 0, dot: !this.ordered })); }
    aim(f) { let b = this.left[0]; if (!this.ordered && b) for (const o of this.left) if (o.p.distanceTo(f.pos) < b.p.distanceTo(f.pos)) b = o; if (!b) return null; const p = this.L.def.craft === 'marrow' ? b.o.position.clone().setY(b.p.y - 6) : this.L.def.craft === 'bellows' || this.L.def.craft === 'marrow' ? b.p : here(b); return { p, r: b.r, key: this.key + b.i, low: true }; }
  },
  climb: class extends Base {
    begin() { this.line = `Climb to ${this.g.y} metres`; this.top = 0; this.at0 = this.L.player.flight.pos.y; }
    step(dt, f) { this.top = Math.max(this.top, f.pos.y); if (f.pos.y >= this.g.y) { this.done = true; this.L.game.cue('big'); this.L.say('That is the stuff. Look at it all.'); } }
    finish() { this.L.mark(`Height ${Math.round(this.top)} m`, this.g.pts * sat((this.top - this.at0) / (this.g.y - this.at0)), this.g.pts); }
    tally() { return `${Math.round(this.L.player.flight.pos.y)} m`; }
    aim(f) { return { p: new V3(f.pos.x, this.g.y + 30, f.pos.z), r: 10, key: this.key, up: true }; }
  },

  land: class extends Base {
    constructor(L, g) {
      super(L, g); this.intro = 'Now bring her down.'; if (g.runway) { const r = RW[g.runway]; this.p = new V3(r.x, r.h, r.z); this.rw = r; this.r = r.len / 2; } else if (g.roof === 'spire') { const s = L.w.isles.spireTop; this.p = new V3(s[0], s[1] + 0.25, s[2]); this.r = g.r; } else if (g.roof === 'orchard') { const d = DRIFTS[0]; this.p = new V3(d.x, d.y + 0.75, d.z); this.r = g.r; } else { const at = g.at === 'winds' ? (L.windPath ||= WINDS(L), L.windEnd) : g.at; const h = L.w.terrain.at(at[0], at[1]); this.p = new V3(at[0], g.raft ? 0.42 : Math.max(0, h, L.w.solids.floor(at[0], at[1], 1e4)), at[1]); this.r = g.r; }
      this.line = g.runway ? `Land at ${this.rw.name}` : g.water === true ? 'Land on the water inside the buoys' : g.raft ? 'Land on the raft' : 'Land on the target';
    }
    begin() { const { g, p, L } = this; if (g.runway) this.prop = L.props.beam({ x: p.x, y: p.y, z: p.z, r: 10, color: 0x1fb5a8 }); else if (g.water) { this.prop = L.props.beam({ x: p.x, y: 0, z: p.z, r: 12, color: 0xff5a3c }); this.buoys = L.props.gate && ring(L, p, this.r); } else this.prop = L.props.target({ x: p.x, z: p.z, r: this.r, y: g.roof ? p.y : undefined, raft: g.raft }); this.bounce = 0; this.L.keep(); }
    event(e, f) { if (e.type === 'touch') { this.last = e; this.bounce++; this.L.game.cue(e.soft > 0.6 ? 'soft' : 'thud'); } if (e.type === 'rest') { const D = Math.hypot(e.x - this.p.x, e.z - this.p.z); if (this.rw) { const r = this.rw, u = (e.x - r.x) * Math.sin(r.rot) - (e.z - r.z) * Math.cos(r.rot), s = Math.abs((e.x - r.x) * Math.cos(r.rot) + (e.z - r.z) * Math.sin(r.rot)); if (Math.abs(u) > r.len / 2 + 60 || s > 60) return this.L.say('Nice field. Wrong field.'); this.place = s < r.w / 2 ? 1 : 0.55; } else if (D < this.r) this.place = this.g.water === true ? 1 - 0.35 * (D / this.r) : lerp(1, 0.6, smooth(0.15, 1, D / this.r)); else if (this.g.skip || (D < this.r * 5 && this.L.def.craft !== 'puddle')) this.place = this.g.skip ? 0.5 : 0.35 * (1 - D / (this.r * 5)) + 0.1; else if (GLIDERS[this.L.def.craft]) this.place = 0; else return this.L.say('Good landing. Now do it where we painted the target.'); this.soft = this.last?.soft ?? 1; this.off = D; this.done = true; if (this.soft > 0.5) this.L.w.fx.confetti(e.x, e.y + 2, e.z); this.L.say(pick(LINES.land)); this.L.game.cue('big'); } }
    fell() { if (this.L.def.craft === 'gadabout' || this.L.def.craft === 'bellows') this.L.safe = this.L.safe || this.L.startAt; }
    finish(late) { const p = this.g.pts; this.L.mark(this.rw ? 'On the runway' : this.off !== undefined && this.g.water !== true ? `${this.off < this.r ? 'On' : 'Off'} target, ${this.off.toFixed(0)} m out` : 'In the right place', late ? 0 : p * 0.6 * this.place, p * 0.6); this.L.mark(`Touch${this.bounce > 2 ? `, ${this.bounce - 1} bounces` : ''}`, late ? 0 : p * 0.4 * clamp(this.soft - Math.max(0, this.bounce - 2) * 0.15, 0, 1), p * 0.4); }
    markers() { return [{ p: this.p, next: true, land: true }]; }
    aim() { return { p: this.p, r: this.r, land: this.rw ? 'runway' : this.g.water === true ? 'water' : 'spot', rot: this.rw?.rot, len: this.rw?.len || 300, key: this.key }; }
  },

  drop: class extends Base {
    begin() { this.line = 'Drop a parcel on each target'; this.ammo = this.g.ammo; this.tg = this.g.list.map(([x, z]) => Object.assign(this.L.props.target({ x, z, r: this.g.r }), { best: 0 })); this.wait = 0; this.L.shots.onLand = (s) => { if (s.kind !== 'parcel') return; let b = null, B = 1e9; for (const t of this.tg) { const d = Math.hypot(s.p.x - t.x, s.p.z - t.z); if (d < B) { B = d; b = t; } } if (b && B < this.g.r) { const k = lerp(1, 0.6, smooth(0.2, 1, B / this.g.r)); if (k > b.best) b.best = k; b.beam.visible = false; this.L.w.fx.confetti(s.p.x, s.p.y + 1, s.p.z); this.L.game.cue('gate', this.tg.filter((t) => t.best).length); this.L.say(B < 5 ? 'On the doorstep!' : 'Near enough to trip over.', 2.4); } else { this.L.game.cue('miss'); this.L.say('Someone will find it.', 2.4); } }; }
    act(on, f) { if (!on || this.ammo <= 0 || f.ground) return true; this.ammo--; this.L.shots.fire('parcel', v.copy(f.pos).setY(f.pos.y - 1.6), f.vel); this.L.game.cue('drop'); return true; }
    step(dt, f) { if (this.tg.every((t) => t.best) || (this.ammo <= 0 && !this.L.shots.list.length)) this.done = true; if (Math.hypot(...f.vel.toArray()) < 0) this.wait++; }
    finish() { const n = this.tg.filter((t) => t.best).length; this.L.mark(`Parcels ${n} of ${this.tg.length}`, (this.tg.reduce((a, t) => a + t.best, 0) / this.tg.length) * this.g.pts, this.g.pts); for (const t of this.tg) this.L.props.remove(t); }
    tally() { return `${this.ammo} left`; }
    markers() { return this.tg.filter((t) => !t.best).map((t, i) => ({ p: v2(t), next: !i })); }
    aim(f) { const t = this.tg.find((q) => !q.best); if (!t) return null; const h = f.pos.y - t.y, fall = Math.max(0, h) / 9 + 0.6, W = this.L.w.air(f.pos, new V3()), px = f.pos.x + W.x * 0.65 * fall + f.vel.x * 0.8, pz = f.pos.z + W.z * 0.65 * fall + f.vel.z * 0.8; if (Math.hypot(px - t.x, pz - t.z) < 7 && !this.L.shots.list.length) this.auto = true; return { p: new V3(t.x - W.x * 0.65 * fall, t.y + 34, t.z - W.z * 0.65 * fall), r: 6, key: this.key + t.x }; }
  },

  douse: class extends Base {
    begin() {
      const { L, g } = this; this.line = g.soot ? 'Rinse the soot off the tower' : 'Put out the fires'; if (g.soot) { const [cx, cz] = g.tower; this.fires = g.list.map(([a, h]) => { const R = 25.6 - (h - 9) * 0.0525 + 0.5, x = cx + Math.sin(a) * R, z = cz + Math.cos(a) * R; return soot(L, x, h, z, a); }); } else this.fires = g.list.map(([x, z]) => L.props.fire({ x, z, size: 1.25 })); this.n = 0; this.t = 0; L.shots.onAir = (s) => { if (s.kind !== 'water') return null; for (const f of this.fires) if (f.hp > 0 && (s.p.x - f.x) ** 2 + (s.p.z - f.z) ** 2 < f.r ** 2 && Math.abs(s.p.y - f.y - (g.soot ? 0 : 1)) < f.r) { if (f.wet(g.soot ? 0.05 : 0.055)) { this.n++; L.game.cue('gate', this.n - 1); L.keep(); if (this.n === this.fires.length) this.done = true; } return 'fire'; } return null; };
    }
    act() { return true; }
    finish() { this.L.shots.onAir = null; this.L.mark(`${this.g.soot ? 'Windows' : 'Fires'} ${this.n} of ${this.fires.length}`, (this.n / this.fires.length) * this.g.pts, this.g.pts); }
    tally() { return `${this.n} / ${this.fires.length}`; }
    markers() { return this.fires.filter((f) => f.hp > 0).map((f, i) => ({ p: new V3(f.x, f.y + 2, f.z), next: !i })); }
    aim(f) { let b = null, B = 1e9; for (const q of this.fires) if (q.hp > 0) { const d = Math.hypot(q.x - f.pos.x, q.y - f.pos.y, q.z - f.pos.z) + (this.g.soot ? q.y * 4 : 0); if (d < B) { B = d; b = q; } } if (!b) return null; const D = Math.hypot(b.x - f.pos.x, b.z - f.pos.z); if (this.g.soot) { const [cx, cz] = this.g.tower, ux = b.x - cx, uz = b.z - cz, l = Math.hypot(ux, uz), a0 = Math.atan2(f.pos.x - cx, f.pos.z - cz), a1 = Math.atan2(ux, uz); let da = Math.atan2(Math.sin(a1 - a0), Math.cos(a1 - a0)); da = clamp(da, -0.5, 0.5); const R = l + 15, a = a0 + da; this.auto = D < 22 && Math.abs(f.pos.y - b.y) < 3.5 && Math.abs(da) < 0.4; return { p: new V3(cx + Math.sin(a) * R, b.y + 0.6, cz + Math.cos(a) * R), stay: true, face: new V3(b.x, b.y, b.z), r: 3, key: this.key + b.y }; } this.auto = D < 7 && f.pos.y - b.y < 26; return { p: new V3(b.x, b.y + 13, b.z), stay: true, r: 4, key: this.key + b.x }; }
  },

  herd: class extends Base {
    begin() { const { L, g } = this, [px, pz] = g.pen; this.line = 'Move the sheep into the pen'; let mx = 0, mz = 0; for (const [x, z] of g.list) { mx += x / g.list.length; mz += z / g.list.length; } this.pen = L.props.pen({ x: px, z: pz, r: 15, open: Math.atan2(mz - pz, mx - px) }); this.open = Math.atan2(mz - pz, mx - px); this.beam = L.props.beam({ x: px, y: this.pen.y, z: pz, r: 7, color: 0x1fb5a8 }); this.sheep = g.list.map(([x, z]) => L.props.sheep({ x, z })); this.n = 0; }
    step(dt, f) { const P = this.pen; for (const s of this.sheep) { s.scare(f.pos, dt); if (s.home) { const d = Math.hypot(s.x - P.x, s.z - P.z); if (d > 9) { s.vx += ((P.x - s.x) / d) * 9 * dt; s.vz += ((P.z - s.z) / d) * 9 * dt; } continue; } const dx = s.x - P.x, dz = s.z - P.z, d = Math.hypot(dx, dz), a = Math.atan2(dz, dx), off = Math.abs(Math.atan2(Math.sin(a - this.open), Math.cos(a - this.open))); if (d < P.r + 9 && off < 0.8) { s.vx -= (dx / d) * 13 * dt; s.vz -= (dz / d) * 13 * dt; } if (d < P.r + 1.4 && d > P.r - 2 && off > 0.55) { const k = (P.r + 1.6) / d; s.x = P.x + dx * k; s.z = P.z + dz * k; const vn = (s.vx * dx + s.vz * dz) / d; if (vn < 0) { s.vx -= (dx / d) * vn; s.vz -= (dz / d) * vn; } } if (d < P.r - 3) { s.home = true; this.n++; this.L.game.cue('gate', this.n - 1); this.L.game.cue('baa'); this.L.w.fx.confetti(s.x, s.y + 2, s.z); if (this.n === this.sheep.length) this.done = true; else this.L.say(['One home.', 'Two. They are talking about you.', 'Three. Do not smile at them.', 'One left. It is always that one.'][this.n - 1] || '', 3); } for (const q of this.sheep) if (q !== s) { const ex = s.x - q.x, ez = s.z - q.z, e = Math.hypot(ex, ez); if (e < 2.4 && e > 0.01) { s.vx += (ex / e) * 6 * dt; s.vz += (ez / e) * 6 * dt; } } } }
    finish() { this.L.mark(`Sheep ${this.n} of ${this.sheep.length}`, (this.n / this.sheep.length) * this.g.pts, this.g.pts); }
    tally() { return `${this.n} / ${this.sheep.length}`; }
    markers() { return [{ p: v2(this.pen), land: true }, ...this.sheep.filter((s) => !s.home).map((s, i) => ({ p: new V3(s.x, s.y + 3, s.z), next: !i, dot: true }))]; }
    aim(f) { const P = this.pen; let s = this.sheep.find((q) => q === this.pick && !q.home); if (!s) { s = null; let B = -1; for (const q of this.sheep) if (!q.home) { const d = Math.hypot(q.x - P.x, q.z - P.z); if (d > B) { B = d; s = q; } } this.pick = s; } if (!s) return null; const D = Math.hypot(s.x - P.x, s.z - P.z), oa = this.open, gx = P.x + Math.cos(oa) * 22, gz = P.z + Math.sin(oa) * 22, a = Math.atan2(s.z - P.z, s.x - P.x), off = Math.abs(Math.atan2(Math.sin(a - oa), Math.cos(a - oa))); const tx = D < 26 || off < 0.3 ? P.x : gx, tz = D < 26 || off < 0.3 ? P.z : gz, ux = s.x - tx, uz = s.z - tz, l = Math.hypot(ux, uz) || 1, bx = s.x + (ux / l) * 11, bz = s.z + (uz / l) * 11, on = Math.hypot(f.pos.x - bx, f.pos.z - bz) < 14; return { p: new V3(on ? s.x + (ux / l) * 7 : bx, s.y + (on ? 5 : 27), on ? s.z + (uz / l) * 7 : bz), stay: true, low: true, r: 3, key: this.key }; }
  },

  photo: class extends Base {
    begin() { this.line = 'Photograph'; this.camera = true; this.film = 10; this.best = this.g.list.map(() => 0); this.k = 0; this.frame = { name: this.g.list[0][0], q: 0 }; }
    where(i) { const q = this.g.list[i]; if (q[1] === 'sail') { let b = null, B = 1e9; const p = this.L.player.pos; for (const s of this.L.w.life.sails) { const d = s.m.position.distanceTo(p); if (d < B) { B = d; b = s; } } return v3.copy(b.m.position).setY(5).clone(); } return this.L.spot(q[1]); }
    /** 0..1 for how good a photograph of subject i would be right now. */
    judge(i) { const P = this.where(i), cam = this.L.player.rig.cam, d = P.distanceTo(cam.position); v.copy(P).project(cam); if (v.z > 1 || Math.abs(v.x) > 0.9 || Math.abs(v.y) > 0.9) return 0; for (let k = 1; k < 24; k++) { pv.lerpVectors(cam.position, P, k / 25); if (this.L.w.terrain.at(pv.x, pv.z) > pv.y + 1) return 0; } const size = (2 * this.g.list[i][2]) / d / (2 * Math.tan((cam.fov * Math.PI) / 360)), fill = size < 0.12 ? size / 0.12 : 1, mid = 1 - smooth(0.15, 0.9, Math.hypot(v.x * 0.8, v.y)), up = Math.abs(this.L.player.flight.bank); return sat(0.25 + 0.75 * mid) * sat(0.15 + fill) * (1 - 0.25 * smooth(0.25, 0.9, up)); }
    act(on, f) { if (!on) return true; if (this.film <= 0) return true; this.film--; let bi = -1, B = 0; this.g.list.forEach((_, i) => { const q = this.judge(i); if (q > B) { B = q; bi = i; } }); this.L.game.shutter(); if (bi < 0 || B < 0.15) { this.L.say('A fine study of nothing in particular.', 3); } else { const name = this.g.list[bi][0]; if (B > this.best[bi]) { this.best[bi] = B; this.L.shotsTaken[bi] = { name, q: B }; this.L.game.want = (url) => { if (this.L.shotsTaken[bi]) this.L.shotsTaken[bi].url = url; }; } this.L.say(`${name}. ${B > 0.85 ? 'Put that on a stamp.' : B > 0.6 ? 'Yes, that will sell.' : 'You can tell what it is, at least.'}`, 3.4); this.L.game.cue('gate', this.best.filter((q) => q).length); } if (this.best.every((q) => q > 0.3) || this.film <= 0) this.done = true; return true; }
    step() { const i = this.best.findIndex((q) => q < 0.3); this.k = i < 0 ? 0 : i; this.frame.name = this.g.list[this.k][0]; this.frame.q = this.judge(this.k); }
    finish() { this.camera = false; this.best.forEach((q, i) => this.L.mark(this.g.list[i][0], (Math.min(1, q * 1.12) * this.g.pts) / this.best.length, this.g.pts / this.best.length)); }
    tally() { return `${this.film} frames`; }
    markers() { return this.best.map((q, i) => ({ p: this.where(i), next: i === this.k, hide: q >= 0.3, name: this.g.list[i][0] })).filter((m) => !m.hide); }
    aim(f) { const P = this.where(this.k), d = Math.hypot(P.x - f.pos.x, P.z - f.pos.z); this.wait = (this.wait || 0) + 1; if (this.judge(this.k) > 0.72 || (this.wait > 2400 && this.judge(this.k) > 0.3)) { this.auto = true; this.wait = 0; } return { p: P, r: 40, sight: true, key: this.key + this.k }; }
  },

  card: class extends Base {
    begin() { const { L, g } = this; this.line = 'Work through the display card'; this.card = g.list.map(([k, label, n, x]) => ({ k, label, need: typeof n === 'number' ? n : 1, have: 0, at: Array.isArray(n) ? n : null, x })); for (const c of this.card) if (c.at) { c.p = L.spot(c.at); if (c.k === 'gate') { c.G = L.props.gate({ x: c.p.x, y: c.p.y, z: c.p.z, r: c.at[3], dir: c.x }); c.G.set('next'); } } }
    tick(c, n = 1) { if (c.have >= c.need) return; c.have = Math.min(c.need, c.have + n); if (c.have >= c.need) { c.G?.set('done'); this.L.game.cue('gate', this.card.filter((q) => q.have >= q.need).length); this.L.say(['The crowd has put its sandwich down.', 'Somebody whistled. It may have been a kettle.', 'A child is pointing. So is the mayor.', 'Hats. Actual hats, in the air.', 'They want to know your name.', 'Encore!'][this.card.filter((q) => q.have >= q.need).length - 1]); if (this.card.every((q) => q.have >= q.need)) this.done = true; } }
    event(e) { if (e.type !== 'stunt') return; for (const c of this.card) { if (c.k === 'loop' && /oop/.test(e.name)) this.tick(c); if (c.k === 'roll' && e.name === 'Barrel roll') this.tick(c); } }
    step(dt, f, prev) { f.axes(); for (const c of this.card) { if (c.have >= c.need) continue; if (c.k === 'invert') { if (Math.cos(f.bank) < -0.55 && !f.ground) this.tick(c, dt); } else if (c.k === 'gate') { if (c.G.crossed(prev, f.pos) >= 0) this.tick(c); } else if (c.k === 'pass' && f.pos.distanceTo(c.p) < c.x) { c.seen = (c.seen || 0) + dt; this.tick(c); } } }
    finish() { let n = 0; for (const c of this.card) n += sat(c.have / c.need); this.L.mark(`Display card ${this.card.filter((c) => c.have >= c.need).length} of ${this.card.length}`, (n / this.card.length) * this.g.pts, this.g.pts); }
    tally() { return `${this.card.filter((c) => c.have >= c.need).length} / ${this.card.length}`; }
    markers() { return this.card.filter((c) => c.p && c.have < c.need).map((c, i) => ({ p: c.p, next: !i, name: c.k === 'pass' ? c.label : '' })); }
    aim(f) { const c = this.card.find((q) => q.p && q.have < q.need); if (c) { if (c.G) { this.side = this.side ?? (f.pos.z > c.p.z ? -1 : 1); return { p: c.p, dir: new V3(0, 0, this.side), r: 15, key: this.key + c.label }; } const far = Math.hypot(f.pos.x - c.p.x, f.pos.z - c.p.z), k = c.p.clone(); if (far > 260) k.y = Math.max(k.y, 270); else { const ux = (f.pos.z - c.p.z) / far, uz = -(f.pos.x - c.p.x) / far; k.x += ux * 52; k.z += uz * 52; } return { p: k, r: 20, key: this.key + c.label }; } return { p: new V3(2400, 330, 3300), r: 50, key: this.key + 'x', tricks: this.card.filter((q) => q.have < q.need).map((q) => q.k) }; }
  },
};
const here = (o) => (o.kind === 'lantern' ? v2(o) : o.o.position);
const v2 = (o) => new V3(o.x, o.y ?? 0, o.z), v3 = new V3(), L_HOVER = { kettle: 1, damsel: 1, marrow: 1 }, L_PAD = { puddle: 3.4, bellows: 6.5, kettle: 1.4, damsel: 1.5, gadabout: 5, marrow: 2.2 };
const sub = (make, noun, line, ordered = false) => class extends GOAL.touch { constructor(L, g) { super(L, g); this.noun = noun; this.line = line; this.ordered = ordered; } make(p, i, q) { return make(this.L, p, i, q); } take(o) { TAKE[noun](this.L, o); } };
const TAKE = { Letters: (L, o) => { L.w.fx.spark(o.x, o.y, o.z, 0xfff0c0, 20, 8); L.props.remove(o); }, Balloons: (L, o) => { o.pop(); L.game.cue('pop'); }, Lanterns: (L, o) => { o.light(); }, Bells: (L, o) => { o.ring(); L.game.cue('bell', o.i); } };
const HUE = [0xff5a3c, 0xffc93c, 0x1fb5a8, 0xf07ba8, 0x5a8fe0, 0x9c6bc4];
GOAL.letters = sub((L, p) => L.props.letter(p), 'Letters', 'Collect the letters'); GOAL.pop = sub((L, p, i) => L.props.balloon({ x: p.x, y: p.y, z: p.z, color: HUE[i % 6] }), 'Balloons', 'Pop the balloons'); GOAL.lanterns = sub((L, p, i) => L.props.lantern({ x: p.x, z: p.z, y: Math.max(0, L.w.terrain.at(p.x, p.z), L.w.solids.floor(p.x, p.z, 60)) + 9 + (i % 3) * 3 }), 'Lanterns', 'Light every lantern'); GOAL.bells = sub((L, p) => L.props.bell(p), 'Bells', 'Ring the bells in order', true);

function ring(L, p, r) { for (let i = 0; i < 14; i++) { const a = (i / 14) * TAU; L.props.balloon({ x: p.x + Math.cos(a) * r, y: 0.7, z: p.z + Math.sin(a) * r, r: 1.5, bob: 0.25, color: i % 2 ? 0xff5a3c : 0xfffdf4 }); } return true; }
function soot(L, x, y, z, a) { const P = L.props, o = new THREE.Group(); o.position.set(x, y, z); o.rotation.y = a; const m = new THREE.Mesh(new THREE.SphereGeometry(4.4, 18, 12).scale(1, 1, 0.16), new THREE.MeshStandardMaterial({ color: 0x1d1a1a, roughness: 1, transparent: true, opacity: 0.94 })); o.add(m); const p = { o, x, y, z, r: 5.2, hp: 1, own: [m.geometry, m.material] }; p.tick = () => { m.material.opacity += (Math.max(0, p.hp) * 0.94 - m.material.opacity) * 0.1; if (p.hp <= 0 && m.material.opacity < 0.02) o.visible = false; }; p.wet = (n) => { if (p.hp <= 0) return false; p.hp -= n; L.w.fx.emit({ x: x + (Math.random() - 0.5) * 5, y: y + (Math.random() - 0.5) * 5, z, vy: -2, size: 0.5, grow: 1, life: 0.9, alpha: 0.5, color: 0xcfe6ee }); if (p.hp <= 0) L.w.fx.spark(x, y, z, 0xcff4ff, 40, 9); return p.hp <= 0; }; return P.add(p); }
/** Hoops down the middle of Rusk Canyon, which bends more than it looks from above. */
function CANYON_RUN() { const T = smoothPath(CANYON, 12), H = [40, 38, 42, 46, 58, 60, 48, 44, 48, 52, 56, 62, 72, 84]; let run = 0, k = 0, next = 250; const out = []; for (let i = 1; i < T.length && k < H.length; i++) { run += Math.hypot(T[i][0] - T[i - 1][0], T[i][1] - T[i - 1][1]); if (run >= next) { out.push([T[i][0], T[i][1], { y: H[k++] }, 13]); next += 258; } } out.track = T; return out; }
/** Hoops down the ice, each a set height above the real slope. */
function GLACIER_RUN() { return [[-1370, -3174, 640], [-1508, -3154, 561], [-1611, -3099, 496], [-1678, -3015, 437], [-1710, -2912, 377], [-1705, -2795, 312]].map(([x, z, y]) => [x, z, { y }, 18]); }
/** A route that only works if you use the wind at different heights. */
function WINDS(L) { const a = L.w.atmos, s = L.def.start.at, p = new V3(s[0], 40, s[1]), out = [], o = new V3(); const legs = [[60, 34], [290, 26], [500, 30], [170, 30]], go = (y, secs) => { for (let t = 0; t < secs || Math.abs(p.y - y) > 3; t += 0.5) { p.y += clamp((y - p.y) * 0.3, -2.4, 2.6); a.wind(p.y, o); p.x += o.x * 0.5; p.z += o.z * 0.5; } }; for (const [y, secs] of legs) { go(y, secs); out.push([p.x, p.z, { y: y + 5 }, 20]); } go(8, 24); L.windEnd = [p.x, p.z]; return out; }
export { GOAL, CRATER };
