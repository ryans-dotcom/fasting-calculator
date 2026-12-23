// Eight original parks. Each entry drives sky, light, terrain, plants, paving, colours and names.
export const WORLDS = [
  { id: 'clover', name: 'Clover Vale', line: 'Late afternoon in the green hills. The coffee is good and the bolts are tight, mostly.',
    sky: { az: 235, el: 24, zen: '#2f6db8', hor: '#c9d9e2', gnd: '#55683c', cloudC: '#fff6ea', sun: '#ffdca6', sunI: 1, cloud: .62, fogAmt: .6 }, light: [ '#ffe2b8', 4.6 ], amb: .85, fog: .0021, exp: .86, sat: 1.08,
    ground: ['#55752b', '#7f8c3b', '#6b5a3c'], rock: '#8a8478', terrain: 'hills', pave: 'brick', paveC: '#c79a78', grass: ['#5b8a26', '#a3b54a', 1], flowers: ['#ffffff', '#ffd23a', '#e8476a'],
    trees: [['oak', 1], ['birch', .5]], leaf: ['#4c7f24', '#739a33'], pal: ['#d8322f', '#f5f0e2', '#1f5fae', '#f4b52a'], weather: null, sound: 'birds', words: ['Buttercup', 'Hayride', 'Bramble', 'Thistle', 'Magpie', 'Millpond'], folk: 0 },
  { id: 'mesa', name: 'Rust Mesa', line: 'The sun is going down behind the buttes. Nobody has seen the ride inspector since Tuesday.',
    sky: { az: 285, el: 9, zen: '#2f5fa8', hor: '#f0c39a', gnd: '#a07a5c', cloudC: '#ffd6b4', sun: '#ffa45c', sunI: 1.0, cloud: .5, fogAmt: .75 }, light: ['#ffc592', 4.6], amb: .8, fog: .0019, exp: .88, sat: 1.08,
    ground: ['#b87a50', '#d0a274', '#a06a48'], rock: '#b8663c', terrain: 'mesa', pave: 'slab', paveC: '#d9ab84', grass: ['#a58b45', '#d3b56a', .3], flowers: ['#ff7a3c', '#f5d34a'],
    trees: [['cactus', 1], ['scrub', .8]], leaf: ['#7d7a36', '#9a8b46'], pal: ['#1c8f8a', '#f6e3c0', '#c2402a', '#eab13a'], weather: 'dust', sound: 'crickets', words: ['Rattler', 'Tumbleweed', 'Prospector', 'Dustdevil', 'Copperhead', 'Longhorn'], folk: 1 },
  { id: 'frost', name: 'Frostlantern', line: 'Midnight, minus nine, and every lamp is lit. Keep your tongue off the lap bar.',
    sky: { az: 140, el: 30, zen: '#050b22', hor: '#16305a', gnd: '#27364f', cloudC: '#3b4f78', sun: '#9dbdf0', sunI: .35, cloud: .2, stars: 1, aurora: 1.3, fogAmt: .3, fogSun: .25 }, light: ['#a9c6ff', 1.7], amb: 1.5, fog: .0030, exp: 1.45, sat: 1.05, night: 1,
    ground: ['#dfe8f4', '#cdd9ec', '#9fb0c8'], rock: '#5d6880', terrain: 'peaks', pave: 'cobble', paveC: '#8b93a5', grass: null, flowers: null,
    trees: [['pine', 1]], leaf: ['#24473c', '#2f5a48'], snowy: 1, pal: ['#c62f3a', '#eef4ff', '#2d63b8', '#ffc95c'], weather: 'snow', sound: 'wind', words: ['Icicle', 'Snowblind', 'Avalanche', 'Toboggan', 'Northwind', 'Hoarfrost'], folk: 2 },
  { id: 'coral', name: 'Coral Quay', line: 'An island with a coaster on it. The ferry back leaves at six, for those who need it.',
    sky: { az: 200, el: 52, zen: '#1767c4', hor: '#b5dff0', gnd: '#3a98a6', cloudC: '#ffffff', sun: '#fff2d6', sunI: .8, cloud: .55, fogAmt: .35 }, light: ['#fff1d8', 5], amb: .95, fog: .0013, exp: .8, sat: 1.14,
    ground: ['#6f9a34', '#e8d3a0', '#e3cb97'], rock: '#a39a86', terrain: 'island', pave: 'plank', paveC: '#cba679', grass: ['#5f9a2c', '#a5c24c', .8], flowers: ['#ff4f88', '#ffb03a', '#ffffff'],
    trees: [['palm', 1], ['bush', .6]], leaf: ['#4d8f2a', '#7fb03c'], pal: ['#ff6a4d', '#ffffff', '#0fa3b1', '#ffd23f'], weather: null, sound: 'waves', words: ['Riptide', 'Barnacle', 'Marlin', 'Driftwood', 'Typhoon', 'Pelican'], folk: 1 },
  { id: 'ember', name: 'Ember Hollow', line: 'Fog in the maples and cider at the gate. Something in the woods is keeping the rides running.',
    sky: { az: 110, el: 13, zen: '#7a8fa8', hor: '#e3cfae', gnd: '#6b5232', cloudC: '#fbe7cd', sun: '#ffc584', sunI: 1.1, cloud: .55, fogAmt: .8 }, light: ['#ffcf98', 4.2], amb: .85, fog: .0052, exp: .88, sat: 1.05,
    ground: ['#8b6a2c', '#a5562a', '#5b4426'], rock: '#76695a', terrain: 'hills', pave: 'cobble', paveC: '#a48d76', grass: ['#8b8432', '#c09a45', .7], flowers: ['#e2742a', '#f0c04a'],
    trees: [['oak', 1], ['birch', .7], ['pine', .25]], leaf: ['#c4481a', '#e39a24'], pal: ['#7d2f8f', '#f4e6cc', '#d9641e', '#e8b437'], weather: 'leaves', sound: 'crows', words: ['Scarecrow', 'Cider', 'Harvest', 'Lantern', 'Blackbird', 'Hollow'], folk: 2 },
  { id: 'cinder', name: 'Cinder Isle', line: 'They built it on the volcano because the land was cheap. The land is still cheap.',
    sky: { az: 300, el: 6, zen: '#1d1a30', hor: '#b2452a', gnd: '#2a1712', cloudC: '#80434a', sun: '#ff6a30', sunI: 1.3, cloud: .72, stars: .35, fogAmt: .7 }, light: ['#ff9a62', 3.1], amb: 1.3, fog: .0034, exp: 1.12, sat: 1.1, night: .8,
    ground: ['#3b3432', '#2a2524', '#4a3a34'], rock: '#3a3230', terrain: 'volcano', pave: 'slab', paveC: '#7b6a66', grass: ['#5a4a2c', '#8a5a34', .22], flowers: ['#ff5a2a'],
    trees: [['dead', 1], ['palm', .35]], leaf: ['#5c5a2a', '#7b6a30'], pal: ['#e0451f', '#f2dfca', '#2b2f3a', '#ffb02e'], weather: 'embers', sound: 'rumble', words: ['Magma', 'Obsidian', 'Fumarole', 'Pumice', 'Tephra', 'Caldera'], folk: 1 },
  { id: 'blossom', name: 'Blossom Terraces', line: 'The petals fall all year here. So, once in a while, does something else.',
    sky: { az: 70, el: 20, zen: '#6f9fd0', hor: '#f6dadf', gnd: '#8a8a62', cloudC: '#fff0ee', sun: '#ffdcc0', sunI: .9, cloud: .5, fogAmt: .6 }, light: ['#ffe3cc', 4.2], amb: .95, fog: .0036, exp: .86, sat: 1.08,
    ground: ['#6b8f45', '#93a860', '#7b6a4c'], rock: '#8d8a86', terrain: 'peaks', pave: 'slab', paveC: '#cfc3b7', grass: ['#6a9a3a', '#a8c065', 1], flowers: ['#ffc6d8', '#ffffff', '#f38bb0'],
    trees: [['cherry', 1], ['pine', .3]], leaf: ['#f3a9c4', '#ffd9e4'], pal: ['#c9304a', '#fff6ee', '#2f7f72', '#e9b84a'], weather: 'petals', sound: 'birds', words: ['Paper Crane', 'Koi', 'Moon Gate', 'Heron', 'Silk', 'Plum'], folk: 0 },
  { id: 'luna', name: 'Tranquil Base Park', line: 'One sixth the gravity, all of the churros. Jump, you will enjoy it.',
    sky: { az: 60, el: 24, zen: '#010207', hor: '#04060c', gnd: '#57575c', cloudC: '#000000', sun: '#ffffff', sunI: .5, cloud: 0, stars: 1.5, planet: 1, fogAmt: 0, fogSun: 0 }, light: ['#fffaf0', 5.2], amb: 2.2, fog: .0004, exp: .92, sat: 1.05, night: .7,
    ground: ['#8b8a8c', '#a09e9f', '#6f6e72'], rock: '#8d8b8c', terrain: 'moon', pave: 'slab', paveC: '#b9bcc6', grass: null, flowers: null, lowG: 1,
    trees: [['crystal', 1]], leaf: ['#62e6ff', '#b58cff'], pal: ['#ff7a2f', '#f4f6fa', '#3a49c9', '#46e0d0'], weather: null, sound: 'hum', words: ['Apogee', 'Regolith', 'Perigee', 'Airlock', 'Selene', 'Eclipse'], folk: 3 },
];
export const RIDE_NAMES = {
  looper: ['Reckoning', 'Twister', 'Screamer', 'Corkscrew'], hyper: ['Goliath Drop', 'Skyline', 'Vertigo', 'Express'], wood: ['Timberjack', 'Old Rattler', 'Splinter', 'Bonecracker'], flume: ['Log Run', 'Plunge', 'Rapids', 'Splashdown'],
  ferris: ['Big Wheel', 'Panorama', 'Sky Wheel'], carousel: ['Carousel', 'Gallopers', 'Merry-Go-Round'], ship: ['Galleon', 'Swinging Ship', 'Buccaneer'], tower: ['Drop Tower', 'Plummet', 'Freefall'],
  swings: ['Swing Carousel', 'Flying Chairs', 'Whirligig'], cups: ['Tea Party', 'Teacups', 'Spinning Cups'], pendulum: ['Pendulum', 'Metronome', 'Haymaker'], balloon: ['Balloon Ascent', 'High Tether', 'Cloud Basket'],
};
export const KIND = {
  looper: ['Looping coaster', 8.4, 7.9, 5.2], hyper: ['Hyper coaster', 9.1, 8.3, 4.0], wood: ['Wooden coaster', 7.8, 6.9, 4.4], flume: ['Log flume', 6.2, 3.9, 1.8], ferris: ['Observation wheel', 2.9, .8, .6], carousel: ['Carousel', 2.1, .6, .9],
  ship: ['Swinging ship', 5.1, 5.6, 6.3], tower: ['Drop tower', 7.2, 8.0, 3.1], swings: ['Swing ride', 4.6, 3.2, 4.4], cups: ['Teacups', 3.2, 2.0, 7.7], pendulum: ['Giant pendulum', 7.7, 8.1, 8.8], balloon: ['Tethered balloon', 3.4, 1.4, .9],
};
export const THOUGHTS = [
  'I could eat another funnel cake.', 'Somebody should repaint that railing.', 'I have been in this queue since breakfast.', 'My balloon is the best balloon.', 'A pigeon and I have reached an understanding.', 'I have lost my family. Lovely afternoon.',
  'The gardeners here deserve a raise.', 'I left my hat on the last ride.', 'Seventh lap. Still fun.', 'Why is the map upside down?', 'That mechanic was whistling. Too loudly.', 'I can see our car from the big wheel.', 'My ice cream is mostly on my sleeve.',
  'I dropped a coin in the fountain and wished for a shorter queue.', 'Is it supposed to make that noise?', 'My knees have opinions about that last drop.', 'The mustard here is a whole personality.', 'The music has been the same waltz all day. I love it.',
];
export const OMENS = n => [`The mechanic left ${n} in a hurry.`, `${n} was making a funny noise just now.`, `There was a spring on the path near ${n}. I kept it.`, `My cousin went on ${n}. Has anyone seen my cousin?`, `Two bolts, still warm, right under ${n}.`];
