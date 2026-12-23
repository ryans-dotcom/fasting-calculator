// The chart of the Saltwind Isles. Everything placed by hand lives here:
// islands, levelled ground, roads and named landmarks.
// Axes: +x is east, +z is south, y is up, the sea is y = 0, units are metres.

export const WORLD = 10240;          // edge length of the simulated map
export const HALF = WORLD / 2;
export const HN = 1601;              // height samples per side
export const CELL = WORLD / (HN - 1);

export const ISLES = [
  { id: 'pellin',   name: 'Pellin',         x: 0,     z: 900,   R: 1330, blurb: 'Home of the club. Windmills, wheat and a crooked little harbour.' },
  { id: 'ember',    name: 'Emberhorn',      x: 3050,  z: -700,  R: 1260, blurb: 'A volcano with excellent thermals and poor manners.' },
  { id: 'frost',    name: 'Frostmantle',    x: -1350, z: -3080, R: 1620, blurb: 'Knife ridges, pine woods and an observatory nobody can walk to.' },
  { id: 'rusk',     name: 'Rusk',           x: -3560, z: 330,   R: 1280, blurb: 'Red mesas split by a canyon the sea leaks into.' },
  { id: 'glass',    name: 'Glassport',      x: 2820,  z: 2900,  R: 900,  blurb: 'The only place in the isles with a lift, a tram and a rush hour.' },
  { id: 'lantern',  name: 'Lanternmere',    x: -2450, z: 3180,  R: 1040, blurb: 'Blossom terraces that glow with paper lanterns after dark.' },
  { id: 'ringlet',  name: 'The Ringlet',    x: 420,   z: 3900,  R: 430,  blurb: 'A coral ring round a lagoon the colour of mouthwash.' },
  { id: 'islet',    name: 'Hopscotch Cays', x: 0,     z: 0,     R: 0,    blurb: 'Sandbars, palms and one very old shipwreck.' },
];
export const I = Object.fromEntries(ISLES.map((s, i) => [s.id, i]));

export const ISLETS = [
  [-1290, 2230, 125, 14], [-1610, 2440, 85, 10], [-1010, 2480, 70, 8], [1650, 1880, 150, 22], [1980, 2020, 80, 12],
  [1550, 420, 95, 30], [1850, 60, 120, 40], [4350, 980, 190, 16], [4620, 1210, 90, 9], [4150, 1240, 60, 8],
  [-2300, 1400, 105, 34], [-1890, 1120, 65, 20], [-3850, 2050, 130, 48], [-4250, 2300, 80, 30],
  [420, -4180, 105, 85], [620, -4350, 60, 110], [250, -4400, 50, 70], [980, -4060, 80, 60],
  [1500, 4100, 110, 12], [1240, 4420, 70, 8], [4300, -2350, 160, 60], [4560, -2600, 90, 45],
  [-4450, -1500, 170, 55], [-4250, -1800, 80, 30], [1250, -1250, 70, 18],
];

// Levelled ground: centre, half-width, half-length, rotation, height, blend distance, strength.
export const PADS = [
  { id: 'airstrip', x: -640, z: 1080, hw: 85, hl: 330, rot: 1.25, h: 13, b: 170 },
  { id: 'town', x: 455, z: 1470, hw: 120, hl: 120, rot: 0.4, h: 7, b: 210, k: 0.86 },
  { id: 'mill', x: -170, z: 330, hw: 60, hl: 150, rot: 0.9, h: 118, b: 210, k: 0.8 },
  { id: 'light', x: 1255, z: 850, hw: 26, hl: 26, rot: 0, h: 24, b: 70 },
  { id: 'emberpad', x: 2330, z: -70, hw: 34, hl: 34, rot: 0, h: 16, b: 110 },
  { id: 'springs', x: 2560, z: -1330, hw: 80, hl: 60, rot: 0.5, h: 62, b: 120, k: 0.85 },
  { id: 'frostvillage', x: -640, z: -2170, hw: 110, hl: 75, rot: -0.35, h: 44, b: 190 },
  { id: 'froststrip', x: -2230, z: -2290, hw: 34, hl: 210, rot: 0.75, h: 58, b: 190 },
  { id: 'frozenlake', x: -1560, z: -2450, hw: 120, hl: 150, rot: 0.2, h: 96, b: 180 },
  { id: 'observatory', x: -1010, z: -3010, hw: 26, hl: 26, rot: 0, h: 655, b: 95 },
  { id: 'ruskstrip', x: -3050, z: 960, hw: 30, hl: 200, rot: -0.5, h: 34, b: 150 },
  { id: 'ruskmesa', x: -3820, z: -70, hw: 70, hl: 70, rot: 0.2, h: 236, b: 60 },
  { id: 'city', x: 2790, z: 2880, hw: 400, hl: 440, rot: 0, h: 9, b: 190 },
  { id: 'tarn', x: -2330, z: 3080, hw: 60, hl: 60, rot: 0, h: 196, b: 120 },
  { id: 'lanterntown', x: -2090, z: 3700, hw: 95, hl: 60, rot: 0.35, h: 11, b: 150, k: 0.9 },
  { id: 'wreckpad', x: 4350, z: 980, hw: 20, hl: 20, rot: 0, h: 9, b: 60 },
];
export const PAD = Object.fromEntries(PADS.map((p) => [p.id, p]));

// Meadows kept free of trees because somebody has to land there. Centre and radius.
export const CLEARINGS = [
  [-430, 985, 40], [540, 1060, 52], [-1530, 3390, 85], [2520, -1360, 26], [60, 250, 30], [70, 675, 34], [60, 555, 85], [-820, 1000, 50], [-1560, -2450, 60], [300, 1000, 26], [-340, 1040, 40], [-120, 1150, 44], [430, 480, 26], [300, 690, 26], [150, 880, 26], [10, 1080, 26], [-480, 1000, 30],
];

export const RUNWAYS = [
  { id: 'pellin', name: 'Pellin Field', x: -640, z: 1080, rot: 1.25, len: 540, w: 26, h: 13, kind: 'tarmac', num: ['07', '25'] },
  { id: 'froststrip', name: 'Mittens Strip', x: -2230, z: -2290, rot: 0.75, len: 360, w: 24, h: 58, kind: 'snow', num: ['04', '22'] },
  { id: 'ruskstrip', name: 'Dustbowl Strip', x: -3050, z: 960, rot: -0.5, len: 340, w: 24, h: 34, kind: 'dirt', num: ['15', '33'] },
];

export const ROADS = [
  { w: 7, pts: [[-470, 1150], [-250, 1190], [-60, 1290], [150, 1370], [330, 1400], [455, 1430]] },
  { w: 6, pts: [[455, 1430], [560, 1290], [700, 1130], [880, 1010], [1080, 900], [1235, 855]] },
  { w: 5, pts: [[-60, 1290], [-70, 1080], [10, 880], [-20, 660], [-110, 480], [-160, 350]] },
  { w: 5, pts: [[-10, 780], [180, 660], [380, 560], [520, 380], [500, 180]] },
  { w: 5, pts: [[-640, -2170], [-560, -2050], [-470, -1920], [-430, -1800]] },
  { w: 5, pts: [[-3040, 1000], [-3230, 890], [-3330, 740], [-3290, 620]] },
  { w: 5, pts: [[-2110, 3690], [-2200, 3560], [-2150, 3400], [-2260, 3280], [-2310, 3150]] },
];

// The Rusk canyon, in world coordinates. It is cut below sea level, so the sea runs through it.
export const CANYON = [
  [-4790, -330], [-4420, -210], [-4240, 60], [-4330, 330], [-4120, 520], [-3820, 420], [-3620, 210],
  [-3340, 180], [-3180, 390], [-3330, 610], [-3560, 760], [-3600, 1010], [-3420, 1250], [-3330, 1560], [-3300, 1850],
];
export const GLACIER = [[-1700, -3340], [-1660, -3050], [-1530, -2790], [-1560, -2560]];

export const CRATER = { x: 3050, z: -700, r: 215, rim: 610, floor: 455, lava: 474, lavaR: 128 };

/** Floating islands: top-disc centre, radius and depth of the root below. */
export const DRIFTS = [
  { x: 1020, y: 470, z: -2700, r: 118, d: 150, name: 'The Orchard' },
  { x: 1330, y: 545, z: -2560, r: 62, d: 88 },
  { x: 800, y: 560, z: -2470, r: 54, d: 80 },
  { x: 700, y: 430, z: -2860, r: 70, d: 104 },
  { x: 1240, y: 390, z: -2960, r: 58, d: 82 },
  { x: 1010, y: 690, z: -2930, r: 84, d: 128, name: 'The Attic' },
  { x: 1490, y: 660, z: -2820, r: 40, d: 58 },
  { x: 560, y: 640, z: -2620, r: 36, d: 52 },
];

/** Things worth finding in free flight. `r` is how close you have to get. */
export const SIGHTS = [
  { id: 'club', name: 'The Clubhouse', x: -548, y: 22, z: 935, r: 90, note: 'Tea at four. Weather permitting, also at five, six and seven.' },
  { id: 'harbour', name: 'Pellin Harbour', x: 640, y: 12, z: 1560, r: 170, note: 'The boats are painted a new colour each spring so the owners can find them.' },
  { id: 'mills', name: 'The Three Aunts', x: -170, y: 145, z: 330, r: 140, note: 'Three windmills, named after three aunts. All of them turn slowly.' },
  { id: 'lighthouse', name: 'Candlewick Light', x: 1255, y: 55, z: 850, r: 95, note: 'Its keeper has never once been late lighting it.' },
  { id: 'crater', name: 'The Kettle Lid', x: 3050, y: 540, z: -700, r: 170, note: 'Emberhorn’s crater. The lift is superb. The floor is not.' },
  { id: 'springs', name: 'Soaker Terraces', x: 2560, y: 74, z: -1330, r: 130, note: 'Hot springs stacked like saucers.' },
  { id: 'observatory', name: 'The Star Kennel', x: -1010, y: 670, z: -3010, r: 110, note: 'The astronomer calls the constellations in for supper.' },
  { id: 'mitten', name: 'Mittens Village', x: -640, y: 58, z: -2170, r: 150, note: 'Population 40. Mittens: 81.' },
  { id: 'lake', name: 'Skillet Lake', x: -1560, y: 100, z: -2450, r: 150, note: 'Frozen flat, and the best curling in the isles.' },
  { id: 'canyon', name: 'The Long Swallow', x: -3340, y: 40, z: 180, r: 120, note: 'Rusk canyon. The echo answers slightly sarcastically.' },
  { id: 'arch', name: 'Needle’s Eye', x: -3820, y: 95, z: 430, r: 75, note: 'A stone arch across the canyon. Threading it is a club tradition.' },
  { id: 'mesa', name: 'Tabletop', x: -3820, y: 246, z: -70, r: 100, note: 'Flat, high, and set for a picnic that never ends.' },
  { id: 'wheel', name: 'The Big Yawn', x: 3215, y: 62, z: 3230, r: 95, note: 'Glassport’s ferris wheel. One turn takes as long as a nap.' },
  { id: 'spire', name: 'Tallow Tower', x: 2760, y: 270, z: 2790, r: 110, note: 'The tallest building in the isles. There is a landing pad on top.' },
  { id: 'bridge', name: 'Halfpenny Bridge', x: 2020, y: 38, z: 2660, r: 130, note: 'The toll was a halfpenny. Nobody could ever make change.' },
  { id: 'moonhouse', name: 'The Moonhouse', x: -2330, y: 230, z: 3080, r: 110, note: 'Seven roofs, one for every night of the week.' },
  { id: 'lanterns', name: 'Lantern Vale', x: -2090, y: 20, z: 3700, r: 140, note: 'After dark the whole village lets its lanterns go.' },
  { id: 'lagoon', name: 'Ringlet Lagoon', x: 420, y: 8, z: 3900, r: 190, note: 'Warm, shallow, and full of opinions about sunscreen.' },
  { id: 'wreck', name: 'The Marguerite', x: 4445, y: 10, z: 905, r: 90, note: 'She ran aground looking for a shortcut. She found the beach.' },
  { id: 'orchard', name: 'The Orchard', x: 1020, y: 485, z: -2700, r: 125, note: 'An apple orchard, 470 metres up. The windfalls are dangerous.' },
  { id: 'attic', name: 'The Attic', x: 1010, y: 710, z: -2930, r: 95, note: 'The highest garden in the world, and it still has slugs.' },
  { id: 'stacks', name: 'The Dropped Stitches', x: 620, y: 80, z: -4330, r: 170, note: 'Sea stacks north of Frostmantle, full of nesting gulls.' },
];
