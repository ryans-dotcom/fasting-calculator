// Foldfall: drawing, input, sound and menus. The rules live in sim.js.
{
const $ = id => document.getElementById(id), { C } = Sim, T = window.THREE;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ease = t => t * t * (3 - 2 * t);
const fill = (e, ...kids) => { e.textContent = ''; e.append(...kids); }; // replaceChildren is missing on older phones
const store = { get(k) { try { return JSON.parse(localStorage.getItem('foldfall.' + k)); } catch { return null; } }, set(k, v) { try { localStorage.setItem('foldfall.' + k, JSON.stringify(v)); } catch {} } };

/* ---------- Run state ----------
   One entry in `players` per climber: rules state, run totals, camera and page elements. */
let map = null; // the player map being climbed: { id, title, by, d, level, test, from }
let L = Sim.L, players = [], mode = 'climb', playing = false, paused = false, won = false, raged = false;
let best = store.get('best') || 0, bestDuo = store.get('bestDuo') || 0, freeze = 0;
const split = () => players.length > 1, duo = () => split() && !race; // split screen is a rope team on one device, or a race between two
let race = null; // { name, R, title, out }: players[1] is then the rival, moved by race.js
function fresh() { return { t: 0, falls: 0, lost: 0, hits: 0, flips: 0, throws: 0, worst: 0, top: 0, cp: 0, seen: {} }; }

if (!T) $('load').textContent = 'The 3D library did not load. Check your connection and reload.';
else start();

function start() {
/* ---------- Scene ---------- */
let maps = null, quality = 1; const lib = !!window.foldfallUp;
let R; try { R = new T.WebGLRenderer({ canvas: $('view'), antialias: true, alpha: true }); } catch { $('load').textContent = 'This browser has 3D graphics turned off. Try Chrome, Safari or Firefox.'; return; }
const sharp = () => R.setPixelRatio(Math.min(devicePixelRatio || 1, 2) * quality); sharp();
R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap;
const scene = new T.Scene(), cam = new T.PerspectiveCamera(45, 1, 0.1, 400);
const amb = new T.AmbientLight(0xffffff, 0.55), sun = new T.DirectionalLight(0xfff0d0, 0.75);
sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.bias = -0.002;
Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 1, far: 70 });
scene.add(amb, sun, sun.target);

const mats = []; // every material fades from its 3D colour to its flat 2D colour
function mat(c3, c2, o3, o2) {
  const m = new T.MeshLambertMaterial({ color: c3, transparent: o3 !== undefined, opacity: o3 === undefined ? 1 : o3 });
  mats.push({ m, a: new T.Color(c3), b: new T.Color(c2 === undefined ? c3 : c2), o3, o2 }); return m;
}
const M = {
  body: ['#c44a35', '#b5483f', '#a8443f', '#94405a', '#7a3d6b', '#5f3a78'].map(c => mat(c, '#3a1440')),
  cap: mat('#f8e6c2', '#fff4dc'), wall: mat('#40506b', '#c2243c'), wallcap: mat('#5d7090', '#d93a2b'),
  crumble: mat('#c98a4e', '#7d4a2a'), crack: mat('#5d3418', '#f8e6c2'), mover: mat('#2c8c62', '#125c41'),
  paper: mat('#ffffff', '#ffffff', 0.16, 1), glass: mat('#7fe3ff', '#7fe3ff', 0.62, 0.1),
  pline: new T.LineBasicMaterial({ color: '#ffffff' }), gline: new T.LineBasicMaterial({ color: '#d8f8ff', transparent: true }),
  grass: mat('#4f9a4a', '#2f6b3c'), dirt: mat('#8d5a3b', '#4b2a3b'), trunk: mat('#6b4028', '#3a1440'), leaf: mat('#2f7d4c', '#2f6b3c'),
  cloud: mat('#ffffff', '#ffd98a', 0.92, 0.55), rock: mat('#2d7f86', '#e09a1f'), snow: mat('#e8f6f2', '#ffe0a0'),
  coat: mat('#e8432f', '#e8432f'), skin: mat('#f6c69a', '#f6c69a'), hat: mat('#2446a8', '#2446a8'), pom: mat('#ffffff', '#ffffff'),
  boot: mat('#3a1d18', '#3a1d18'), pack: mat('#f2a81d', '#7a4a10'), scarf: mat('#ffe14d', '#fff4dc'), eye: mat('#1c0c14', '#1c0c14'),
  poop: mat('#fbfbf0', '#ffffff'), bird: mat('#4b5570', '#2c0f33'), beak: mat('#f29b1d', '#d93a2b'), flag: mat('#d93a2b', '#d93a2b'),
};
const box = (w, h, d, m, x, y, z, parent) => { const b = new T.Mesh(new T.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; if (parent) parent.add(b); return b; };
const ball = (r, m, x, y, z, parent) => { const b = new T.Mesh(new T.SphereGeometry(r, 16, 12), m); b.position.set(x, y, z); b.castShadow = true; if (parent) parent.add(b); return b; };
const cone = (r, h, n, m, x, y, z, parent) => { const b = new T.Mesh(new T.ConeGeometry(r, h, n), m); b.position.set(x, y, z); b.castShadow = true; if (parent) parent.add(b); return b; };
let sd = 11; const rand = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);

let slabs = [], wallObjs = [], outs = [], trees, world;
const edgeMat = new T.LineBasicMaterial({ color: '#fff4dc', transparent: true, opacity: 0.55 });
function build() {
if (world) { scene.remove(world); world.traverse(o => o.geometry && o.geometry.dispose()); }
world = new T.Group(); scene.add(world); sd = 11; outs = [];
slabs = L.P.map(p => {
  const g = new T.Group(); g.position.set(p.x, p.y, p.z);
  if (p.base) {
    const a = new T.Mesh(new T.CylinderGeometry(30, 30, 0.5, 40), M.grass); a.position.y = -0.25; a.receiveShadow = true; g.add(a);
    const b = new T.Mesh(new T.CylinderGeometry(29.6, 12, 14, 24), M.dirt); b.position.y = -7.5; g.add(b);
    trees = new T.Group(); g.add(trees);
    for (let i = 0; i < 26; i++) { const an = rand() * 6.3, r = 15 + rand() * 12, s = 0.8 + rand(); const x = Math.cos(an) * r, z = Math.sin(an) * r;
      box(0.35 * s, s, 0.35 * s, M.trunk, x, s / 2, z, trees); cone(1.1 * s, 2 * s, 7, M.leaf, x, 1.7 * s, z, trees); cone(0.8 * s, 1.6 * s, 7, M.leaf, x, 2.7 * s, z, trees); }
  } else if (p.type === 'paper' || p.type === 'glass') {
    const m = box(p.w, 0.22, p.d, M[p.type], 0, -0.11, 0, g); m.castShadow = false;
    g.add(new T.LineSegments(new T.EdgesGeometry(m.geometry), p.type === 'paper' ? M.pline : M.gline)); g.children[1].position.y = -0.11;
  } else {
    const m = p.type === 'crumble' ? M.crumble : p.type === 'mover' ? M.mover : M.body[p.zone] || M.body[5];
    const h = p.type === 'slab' ? 0.55 + rand() * 0.35 : 0.42;
    box(p.w, 0.14, p.d, p.type === 'crumble' ? M.crumble : M.cap, 0, -0.07, 0, g);
    box(p.w - 0.14, h, p.d - 0.14, m, 0, -0.14 - h / 2, 0, g);
    if (p.type === 'slab' && h > 0.7) box(p.w * 0.5, 0.35, p.d * 0.5, m, (rand() - 0.5) * 0.4, -0.14 - h - 0.17, 0, g);
    if (p.type === 'crumble') for (let i = 0; i < 3; i++) { const c = box(0.07, 0.6, p.d + 0.02, M.crack, (i - 1) * p.w * 0.27, -0.28, 0, g); c.rotation.z = 0.35 - i * 0.3; const e = box(p.w + 0.02, 0.6, 0.07, M.crack, 0, -0.28, (i - 1) * p.d * 0.27, g); e.rotation.x = 0.3 - i * 0.25; }
    if (p.type === 'mover') for (const s of [-1, 1]) cone(0.2, 0.36, 4, M.cap, 0, -0.35, 0, g)[p.axis === 'x' ? 'rotateZ' : 'rotateX']((p.axis === 'x' ? -1 : 1) * s * Math.PI / 2).position[p.axis] = s * (M_half(p) - 0.05);
    if (p.summit) { box(0.1, 3, 0.1, M.trunk, 1, 1.5, 0, g); box(1.3, 0.8, 0.06, M.flag, 1.7, 2.55, 0, g); }
  }
  // ledges that open a new section carry a small pennant
  if (L.zones.some(z => z.id === p.id && z.id)) { box(0.07, 1.4, 0.07, M.trunk, p.w / 2 - 0.3, 0.7, p.d / 2 - 0.3, g); const f = cone(0.22, 0.7, 4, M.flag, p.w / 2 - 0.62, 1.2, p.d / 2 - 0.3, g); f.rotation.z = Math.PI / 2; }
  world.add(g);
  // an outline that stands in for the slab when it would block the camera
  const o = new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(p.w, 0.8, p.d)), edgeMat); o.position.set(p.x, p.y - 0.4, p.z); o.visible = false; world.add(o); outs.push(o);
  return g;
});
wallObjs = L.walls.map(w => { const g = new T.Group(), h = w.y1 - w.y0; g.position.set(w.x, w.y0, w.z);
  box(w.w, h, w.d, M.wall, 0, h / 2, 0, g); for (let y = 0.5; y < h; y += 0.9) box(w.w + 0.12, 0.16, w.d + 0.12, M.wallcap, 0, y, 0, g); world.add(g); return g; });
}
function M_half(p) { return p[p.axis === 'x' ? 'w' : 'd'] / 2; }
build();

const far = new T.Group(); scene.add(far);
for (let i = 0; i < 14; i++) { const a = i / 14 * 6.28, r = 105 + rand() * 40, h = 34 + rand() * 44; const c = cone(h * 0.75, h, 5, M.rock, Math.cos(a) * r, h / 2 - 16, Math.sin(a) * r, far); c.castShadow = false; c.rotation.y = rand() * 3; const s = cone(h * 0.2, h * 0.267, 5, M.snow, c.position.x, h * 0.867 - 15.9, c.position.z, far); s.rotation.y = c.rotation.y; s.castShadow = false; }
const clouds = []; for (let i = 0; i < 54; i++) { const g = new T.Group(), a = rand() * 6.28, r = 32 + rand() * 22; for (let k = 0; k < 4; k++) { const b = ball(1.5 + rand() * 1.6, M.cloud, (k - 1.5) * 2, rand() * 0.7, rand(), g); b.scale.y = 0.6; b.castShadow = false; } g.position.set(Math.cos(a) * r, 5 + i * 1.9, Math.sin(a) * r); g.rotation.y = -a + Math.PI / 2; scene.add(g); clouds.push(g); }

/* ---------- The climbers ---------- */
function makeHero(coat, hatM) {
  const h = { g: new T.Group(), tilt: new T.Group(), face: 0, walk: 0, squash: 0 }, tilt = h.tilt; h.g.add(tilt); scene.add(h.g);
  const torso = ball(0.3, coat, 0, 0.5, 0, tilt); torso.scale.set(1, 1.1, 0.95);
  ball(0.24, M.skin, 0, 0.92, 0.03, tilt);
  const hat = ball(0.255, hatM, 0, 1.0, 0, tilt); hat.scale.y = 0.75; ball(0.09, M.pom, 0, 1.24, 0, tilt);
  const brim = new T.Mesh(new T.TorusGeometry(0.225, 0.05, 8, 18), M.pom); brim.rotation.x = Math.PI / 2; brim.position.y = 0.98; tilt.add(brim);
  ball(0.035, M.eye, -0.09, 0.9, 0.245, tilt); ball(0.035, M.eye, 0.09, 0.9, 0.245, tilt); ball(0.05, M.skin, 0, 0.85, 0.27, tilt);
  box(0.38, 0.42, 0.2, M.pack, 0, 0.56, -0.33, tilt); const roll = new T.Mesh(new T.CylinderGeometry(0.09, 0.09, 0.44, 10), hatM); roll.rotation.z = Math.PI / 2; roll.position.set(0, 0.82, -0.34); tilt.add(roll);
  const limb = (x, y, m, tip) => { const g = new T.Group(); g.position.set(x, y, 0); box(0.13, 0.3, 0.13, m, 0, -0.13, 0, g); box(0.16, 0.12, 0.2, tip, 0, -0.27, 0.03, g); tilt.add(g); return g; };
  h.legs = [limb(-0.13, 0.33, hatM, M.boot), limb(0.13, 0.33, hatM, M.boot)]; h.arms = [limb(-0.31, 0.64, coat, M.skin), limb(0.31, 0.64, coat, M.skin)];
  h.mess = [ball(0.14, M.poop, 0.1, 1.17, 0.06, tilt), ball(0.12, M.poop, -0.2, 0.68, 0.14, tilt)];
  h.scarf = [0, 1, 2, 3, 4, 5].map(i => box(0.13 - i * 0.008, 0.09, 0.13, M.scarf, 0, 0, 0, scene));
  h.zs = [0, 1, 2].map(() => { const g = new T.Group(); for (const [w, hh, y, r] of [[.22, .05, .1, 0], [.26, .05, 0, .75], [.22, .05, -.1, 0]]) { const b = box(w, hh, .05, M.pom, 0, y, 0, g); b.rotation.z = r; } scene.add(g); return g; });
  // the portal this climber opens, and the rope hanging out of it
  h.portal = new T.Group(); const mk = (r, tube, c) => { const m = new T.Mesh(new T.TorusGeometry(r, tube, 8, 32), new T.MeshBasicMaterial({ color: c })); h.portal.add(m); return m; };
  h.rings = [mk(0.78, 0.09, '#8b3ff0'), mk(0.6, 0.05, '#ff6fd0')]; const disc = new T.Mesh(new T.CircleGeometry(0.72, 28), new T.MeshBasicMaterial({ color: '#2b0f5c', transparent: true, opacity: 0.75, side: T.DoubleSide, depthWrite: false })); h.portal.add(disc);
  h.aim = cone(0.2, 0.5, 3, new T.MeshBasicMaterial({ color: '#ff6fd0' }), 0, 0, 0, h.portal);
  scene.add(h.portal); h.rope = Array.from({ length: 12 }, () => ball(0.065, ropeMat, 0, 0, 0, scene));
  h.hide = () => { h.g.visible = h.portal.visible = false; for (const o of [...h.scarf, ...h.zs, ...h.rope]) o.visible = false; };
  h.hide(); return h;
}
const ropeMat = new T.MeshBasicMaterial({ color: '#ffe14d' });
const heroes = [makeHero(M.coat, M.hat), makeHero(mat('#27a3b8', '#1d8fd0'), mat('#7a2a8c', '#7a2a8c'))];
const blob = new T.Mesh(new T.CircleGeometry(0.36, 24), new T.MeshBasicMaterial({ color: 0x1c0c20, transparent: true, opacity: 0.45, depthWrite: false })); blob.rotation.x = -Math.PI / 2; scene.add(blob);

/* ---------- Birds, droppings, wind ---------- */
const pool = (n, make) => Array.from({ length: n }, () => { const o = make(); o.visible = false; scene.add(o); return o; });
const birdObjs = pool(8, () => { const g = new T.Group(); const b = ball(0.36, M.bird, 0, 0, 0, g); b.scale.set(1.35, 0.85, 0.8); ball(0.22, M.bird, 0.48, 0.2, 0, g); const k = cone(0.1, 0.32, 6, M.beak, 0.78, 0.17, 0, g); k.rotation.z = -Math.PI / 2; ball(0.06, M.pom, 0.55, 0.27, 0.17, g); ball(0.06, M.pom, 0.55, 0.27, -0.17, g); const t = box(0.4, 0.08, 0.3, M.bird, -0.6, 0.05, 0, g); t.rotation.z = -0.3; g.wings = [1, -1].map(s => { const w = new T.Group(); box(0.42, 0.07, 0.85, M.bird, 0, 0, s * 0.45, w); w.position.y = 0.12; g.add(w); return w; }); return g; });
const poopObjs = pool(24, () => { const g = new T.Group(); ball(0.16, M.poop, 0, 0, 0, g); cone(0.12, 0.3, 8, M.poop, 0, 0.18, 0, g); return g; });
const splats = pool(16, () => { const g = new T.Group(); for (const [x, r] of [[0, .3], [.26, .15], [-.24, .18]]) ball(r, M.poop, x, 0, 0.1 * x, g).scale.y = 0.22; return g; }); let splatN = 0;
const lines = pool(46, () => new T.Mesh(new T.BoxGeometry(1, 0.035, 0.035), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, depthWrite: false })));
const lineAt = lines.map(() => [rand() * 24 - 12, rand() * 14 - 6, rand() * 24 - 12, 0.6 + rand()]);
const bits = pool(60, () => new T.Mesh(new T.BoxGeometry(0.13, 0.13, 0.13), M.pom)); let bitN = 0;
function burst(x, y, z, n, m, sp) { for (let i = 0; i < n; i++) { const b = bits[bitN++ % bits.length]; b.material = m; b.position.set(x, y, z); b.vel = [(Math.random() - .5) * sp, Math.random() * sp * .8, (Math.random() - .5) * sp]; b.life = 0.6; b.visible = true; } }

/* ---------- Sound ---------- */
let ac, muted = !!store.get('mute'), gustGain, noiseBuf;
function audio() {
  if (ac) { if (ac.state === 'suspended') ac.resume().catch(() => {}); return; }
  try {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    noiseBuf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const n = ac.createBufferSource(), f = ac.createBiquadFilter(); n.buffer = noiseBuf; n.loop = true; f.type = 'bandpass'; f.frequency.value = 420; f.Q.value = 0.7; gustGain = ac.createGain(); gustGain.gain.value = 0; n.connect(f).connect(gustGain).connect(ac.destination); n.start();
  } catch { ac = null; }
}
function tone(f0, f1, len, type, vol, delay) { if (!ac || muted) return; const t = ac.currentTime + (delay || 0), o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + len); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + len); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len); }
function thud(len, freq, vol) { if (!ac || muted) return; const n = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), t = ac.currentTime; n.buffer = noiseBuf; f.type = 'lowpass'; f.frequency.value = freq; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + len); n.connect(f).connect(g).connect(ac.destination); n.start(t, Math.random()); n.stop(t + len); }

/* ---------- Words ---------- */
function say(P, text, head, secs) { const e = P.el.say; e.textContent = text; if (head) { const b = document.createElement('b'); b.textContent = head; e.prepend(b); } e.classList.add('on'); P.sayT = secs || 4; }
const TAUNTS = {
  small: ['The ledge was right there.', 'A small fall. Consider it a sample.', 'You knew about that gap. You two had met.', 'Gravity sends its regards.', 'That jump was fine in one dimension.'],
  mid: ['That was several minutes of your life.', 'On the bright side, you know the way.', 'The birds are discussing it.', 'You could blame the wind. The wind blames you.', 'Somewhere up there is a ledge with your footprints on it.'],
  big: ['Oh, you were so high up.', 'All that height, returned in mint condition.', 'Take a moment. The mountain has plenty.', 'The Rage quit button is in the pause menu. No reason.', 'Everything you learned is still yours. Everything else is gone.'],
};
let lastTaunt = '';
function taunt(P, f) { const a = TAUNTS[f > 25 ? 'big' : f > 9 ? 'mid' : 'small'].filter(x => x !== lastTaunt); lastTaunt = a[Math.floor(Math.random() * a.length)]; say(P, lastTaunt, `Down ${f.toFixed(0)} m`, 4.5); }

function events(P) {
  const S = P.S, run = P.run;
  for (const e of S.ev) {
    if (e.k === 'jump') { tone(260, 520, 0.13, 'triangle', 0.16);  }
    if (e.k === 'land') {
      thud(0.12, 500 + Math.min(900, e.fall * 60), Math.min(0.5, 0.12 + e.fall * 0.03));
      const p = L.P[e.id];
      if (e.fall > 3) { run.falls++; run.lost += e.fall; run.worst = Math.max(run.worst, e.fall); if (e.fall > 4) postRun(false, true); P.shake = Math.min(0.6, e.fall * 0.04); taunt(P, e.fall); burst(S.x, S.y, S.z, 10, M.cap, 5); }
      if (p.main && e.id > run.cp) run.cp = e.id;
      if (p.type === 'crumble') { burst(S.x, S.y, S.z, 6, M.crumble, 3); thud(0.5, 300, 0.25); }
      const zi = L.zones.findIndex(z => z.id === e.id);
      if (zi >= 0 && !run.seen[zi]) { run.seen[zi] = 1; say(P, duo() && !zi ? 'Stay close. Flatten to cross deep gaps, and hold the rope key to open a portal for your partner.' : L.zones[zi].note, L.zones[zi].name, 7); tone(392, 392, 0.2, 'triangle', 0.14); tone(587, 587, 0.35, 'triangle', 0.14, 0.13); }
    }
    if (e.k === 'flip') { run.flips++; freeze = split() ? 0 : calm ? 0.1 : 0.26; tone(e.flat ? 700 : 240, e.flat ? 240 : 700, 0.2, 'square', 0.07); }
    if (e.k === 'turn') { freeze = split() ? 0 : 0.2; tone(330, 390, 0.12, 'triangle', 0.1); }
    if (e.k === 'blocked') { say(P, 'A wall lines up with you from here. Move clear of it before you flatten.', '', 3); tone(130, 90, 0.2, 'square', 0.1); }
    if (e.k === 'noturn') { say(P, 'The world only turns in 3D. Flip first.', '', 2.5); tone(130, 90, 0.2, 'square', 0.1); }
    if (e.k === 'bird') { tone(1300, 800, 0.12, 'sawtooth', 0.05); tone(1200, 700, 0.16, 'sawtooth', 0.05, 0.16); }
    if (e.k === 'drop') tone(900, 300, 0.5, 'sine', 0.05);
    if (e.k === 'splat') { const s = splats[splatN++ % splats.length], o = e.ax === 'x' ? 'z' : 'x'; s.pid = e.id; s.off = { [e.ax]: e.a - Sim.at(L.P[e.id], e.ax, S.t), [o]: 0 }; s.life = 6; s.visible = true; thud(0.15, 900, 0.15); }
    if (e.k === 'hit') { run.hits++; P.shake = 0.4; thud(0.3, 1400, 0.5); tone(420, 110, 0.4, 'sawtooth', 0.12); burst(S.x, S.y + 1, S.z, 14, M.poop, 6); if (S.ko <= 0) say(P, S.hp === 2 ? 'Bone broken. No sprinting until it heals, and it only heals in 3D.' : 'Two bones broken. One more and you black out.', 'Direct hit', 4); }
    if (e.k === 'ko') say(P, 'You are now falling through things.', 'Out cold', 4);
    if (e.k === 'heal') { tone(500, 760, 0.2, 'triangle', 0.12); if (S.hp === 3) say(P, 'All bones accounted for. You can sprint again.', '', 2.5); }
    if (e.k === 'gust') thud(0.5, 700, 0.12);
    if (e.k === 'land' && duo() && L.path.some(q => q.kind === 'Y' && q.from === e.id) && !run.taught) { run.taught = 1; say(P, 'Too high to jump. One of you goes 2D, the other 3D. Hold the rope key and aim left or right, and your partner taps theirs to grab on.', 'Rope ledge', 9); }
    if (e.k === 'land' && !run.taughtF && L.path.some(q => q.kind === 'F' && q.from === e.id)) { run.taughtF = 1; const tap = document.documentElement.classList.contains('touch'); say(P, `The next ledge is too deep to jump to. ${tap ? 'Tap Flip' : P.i ? 'Press /' : 'Press F'} and the depth vanishes. Then jump.`, 'Flatten it', 8); }
    else if (e.k === 'land' && !run.taughtS && L.path.some(q => q.kind === 'S' && q.from === e.id)) { run.taughtS = 1; const tap = document.documentElement.classList.contains('touch'); say(P, `This gap runs the other way. In 3D, turn the world with ${tap ? 'the round arrows' : P.i ? ', or .' : 'Q or E'}, then flatten.`, 'Turn it', 8); }
    if (e.k === 'portal') { tone(180, 420, 0.3, 'sine', 0.14); say(P, 'Aim with left and right. Keep holding.', 'Portal open', 2.5); }
    if (e.k === 'norope') { tone(130, 90, 0.2, 'square', 0.1); say(P, e.why === 'same' ? 'The rope only runs between dimensions. One of you has to flip.' : `The rope is ${(e.d - C.rope).toFixed(1)} m out of reach.`, '', 3); }
    if (e.k === 'grab') tone(300, 1200, 0.3, 'sawtooth', 0.06);
    if (e.k === 'threw') run.throws++;
    if (e.k === 'yeet') { tone(240, 1100, 0.45, 'triangle', 0.2); thud(0.4, 1800, 0.35); P.shake = 0.35; burst(S.x, S.y + 0.6, S.z, 18, M.scarf, 8); say(P, 'Steer.', 'Yeeted', 1.2); }
    if (e.k === 'win') { if (race) { won = true; race.R.finish(); [523, 659, 784, 1047].forEach((f, i) => tone(f, f, 0.4, 'triangle', 0.16, i * 0.14)); const r = race; setTimeout(() => { if (race === r) raceCard(); }, 1300); } else setTimeout(finish, 1300); }
  }
  S.ev.length = 0;
}

/* ---------- Panes: one screen, or half a screen each ---------- */
const TURN = '<svg viewBox="0 0 24 24" fill="none" stroke="#2c0f33" stroke-width="4"><path d="M20 19a9 9 0 0 0-14-9M5 3v8h8"/></svg>';
const skies = $('skies'), huds = $('huds');
function makePane() {
  const sky = document.createElement('div'); sky.className = 'sky'; sky.innerHTML = '<i></i><i></i>'; skies.append(sky);
  const hud = document.createElement('div'); hud.className = 'pane'; hud.innerHTML = `
    <div class="tl"><div class="chip"><div class="big hm">0 m</div><span class="hb"></span></div><div class="chip mate" hidden></div></div>
    <div class="tr"><div class="chip big dim">3D</div><div class="chip wind"><svg viewBox="-17 -17 34 34"><path class="arrow" d="M-14-3.500H2V-11L15 0 2 11V3.500H-14z" fill="currentColor"/></svg><span></span></div></div>
    <div class="say" role="status"></div>
    <div class="pad"><div class="stick"><div class="knob"></div></div><div class="btns">
      <button class="tq" aria-label="Turn left">${TURN}</button><button class="te" aria-label="Turn right">${TURN}</button><button class="rp">Rope</button><button class="tf">Flip</button><button class="tj">Jump</button></div></div>`;
  huds.append(hud);
  const q = c => hud.querySelector('.' + c), el = { sky3: sky.children[0], sky2: sky.children[1], sky, hud };
  for (const c of ['hm', 'hb', 'mate', 'dim', 'wind', 'arrow', 'say', 'stick', 'knob', 'tq', 'te', 'tf', 'tj', 'rp']) el[c] = q(c);
  el.wl = el.wind.querySelector('span'); return el;
}
function makePlayer(i, S, run) {
  const P = { i, S, run, el: makePane(), look: new T.Vector3(3, 6, 0), flatT: 0, yawA: 0, shake: 0, sayT: 0, stuck: 0, peek: { x: 0, y: 0 }, drag: null, stick: { r: 0, f: 0, run: false }, tj: false, rp: false };
  const { el } = P, st = el.stick;
  const move = e => { const b = st.getBoundingClientRect(), rr = b.width * 0.37; let x = (e.clientX - b.left - b.width / 2) / rr, y = (e.clientY - b.top - b.height / 2) / rr; const m = Math.hypot(x, y); if (m > 1) { x /= m; y /= m; } P.stick = { r: Math.abs(x) < 0.18 ? 0 : x, f: Math.abs(y) < 0.18 ? 0 : -y, run: m > 0.92 }; el.knob.style.transform = `translate(${x * rr * 0.8}px,${y * rr * 0.8}px)`; };
  st.addEventListener('pointerdown', e => { st.setPointerCapture(e.pointerId); move(e); });
  st.addEventListener('pointermove', e => { if (st.hasPointerCapture(e.pointerId)) move(e); });
  const up = (n, f) => { for (const k of ['pointerup', 'pointercancel']) n.addEventListener(k, f); };
  up(st, () => { P.stick = { r: 0, f: 0, run: false }; el.knob.style.transform = ''; });
  for (const [n, k] of [[el.tj, 'tj'], [el.rp, 'rp']]) { n.addEventListener('pointerdown', e => { e.preventDefault(); P[k] = true; n.setPointerCapture(e.pointerId); }); up(n, () => { P[k] = false; }); }
  el.tf.addEventListener('pointerdown', () => doFlip(P)); el.tq.addEventListener('pointerdown', () => doTurn(P, -1)); el.te.addEventListener('pointerdown', () => doTurn(P, 1));
  return P;
}
function setPlayers(list, level) { // [{S, run}]
  players.forEach(P => { P.el.sky.remove(); P.el.hud.remove(); }); heroes.forEach(h => h.hide());
  const two = list.length > 1; const need = level || (two && !race ? Sim.pair : Sim.solo); Sim.use(level || (two && !race)); document.documentElement.classList.toggle('race', !!race); if (L !== need) { L = need; build(); }
  splats.forEach(s => { s.visible = false; s.life = 0; });
  players = list.map((o, i) => makePlayer(i, o.S, o.run)); document.documentElement.classList.toggle('duo', two); layout();
}
let W = 0, H = 0;
function layout() {
  W = innerWidth; H = innerHeight; R.setSize(W, H, false); const wide = W >= H;
  players.forEach((P, i) => { P.r = !split() ? [0, 0, W, H] : race ? (wide ? [i * W * 0.6, 0, W * (i ? 0.4 : 0.6), H] : i ? [0, 0, W, H * 0.36] : [0, H * 0.36, W, H * 0.64]) : wide ? [i * W / 2, 0, W / 2, H] : [0, i * H / 2, W, H / 2];
    for (const e of [P.el.sky, P.el.hud]) Object.assign(e.style, { left: P.r[0] + 'px', top: P.r[1] + 'px', width: P.r[2] + 'px', height: P.r[3] + 'px' }); });
  document.documentElement.classList.toggle('stack', split() && !wide);
}
addEventListener('resize', layout);

/* ---------- Input ---------- */
const KEYS = {
  solo: [{ l: ['KeyA', 'ArrowLeft'], r: ['KeyD', 'ArrowRight'], u: ['KeyW', 'ArrowUp'], d: ['KeyS', 'ArrowDown'], jump: ['Space'], run: ['ShiftLeft', 'ShiftRight'], flip: 'KeyF', tl: 'KeyQ', tr: 'KeyE', rope: [] }],
  duo: [{ l: ['KeyA'], r: ['KeyD'], u: ['KeyW'], d: ['KeyS'], jump: ['Space'], run: ['ShiftLeft'], flip: 'KeyF', tl: 'KeyQ', tr: 'KeyE', rope: ['KeyR'] },
    { l: ['ArrowLeft'], r: ['ArrowRight'], u: ['ArrowUp'], d: ['ArrowDown'], jump: ['Enter'], run: ['ShiftRight'], flip: 'Slash', tl: 'Comma', tr: 'Period', rope: ['Quote'] }],
};
const keys = {}, live = () => playing && !won && (race ? race.R.left() <= 0 : !paused), hands = P => !race || (!P.i && !paused); // a race does not stop for a menu
const free = P => live() && hands(P) && freeze <= 0 && P.S.down <= 0 && !P.S.pull && !P.S.rope;
let tape = null; // every input of a ranked run, so the score server can replay it
const doAct = (P, op) => { if (!free(P)) return; if (tape) tape.act(P.i, op); Sim.act(P.S, op); }, doFlip = P => doAct(P, 'flip'), doTurn = (P, d) => doAct(P, d < 0 ? 'left' : 'right');
addEventListener('keydown', e => {
  if (maps && maps.key(e)) return;
  if (e.target.tagName === 'INPUT') return;
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.code === 'KeyM' && !e.repeat) { setMute(!muted); return; }
  if (!$('board').hidden) { if (e.code === 'Escape') closeBoard(); return; }
  if ((e.code === 'Escape' || e.code === 'KeyP') && playing && !e.repeat) { won ? leave() : setPause(!paused); return; }
  if (!live() || (race && paused)) return;
  if (/^(Space|Arrow|Enter|Slash|Quote)/.test(e.code)) e.preventDefault();
  keys[e.code] = true; if (e.repeat) return;
  players.forEach((P, i) => { const k = KEYS[duo() ? 'duo' : 'solo'][i]; if (!k) return; if (e.code === k.flip) doFlip(P); if (e.code === k.tl) doTurn(P, -1); if (e.code === k.tr) doTurn(P, 1); });
});
addEventListener('keyup', e => { keys[e.code] = false; });
const letGo = () => { for (const k in keys) keys[k] = false; }; addEventListener('blur', letGo);
document.addEventListener('visibilitychange', () => { if (document.hidden && race) letGo(); else if (document.hidden && live()) setPause(true); });
const cv = $('view');
cv.addEventListener('pointerdown', e => { if (maps && maps.ed.on) return; const P = players.find(P => e.clientX >= P.r[0] && e.clientX < P.r[0] + P.r[2] && e.clientY >= P.r[1] && e.clientY < P.r[1] + P.r[3]); if (P) { P.drag = { id: e.pointerId, x: e.clientX, y: e.clientY }; cv.setPointerCapture(e.pointerId); } });
cv.addEventListener('pointermove', e => { for (const P of players) if (P.drag && P.drag.id === e.pointerId) { P.peek.x = clamp((e.clientX - P.drag.x) / 200, -1.6, 1.6); P.peek.y = clamp((e.clientY - P.drag.y) / 200, -1.4, 1.4); } });
for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, e => { for (const P of players) if (P.drag && P.drag.id === e.pointerId) P.drag = null; });
const touchOn = () => document.documentElement.classList.add('touch');
if (matchMedia('(pointer: coarse)').matches) touchOn();
addEventListener('touchstart', touchOn, { once: true, passive: true });

// Gamepads: one pad drives the second climber in two-player, two pads drive one each
const padWas = {};
function pad(i) {
  let list = []; try { list = [...navigator.getGamepads()].filter(p => p && p.connected && p.mapping === 'standard'); } catch {}
  const p = duo() && list.length === 1 ? (i === 1 ? list[0] : null) : list[i]; if (!p) return null;
  const b = n => p.buttons[n] && p.buttons[n].pressed, was = padWas[i] || {}, now = { flip: b(2), tl: b(4), tr: b(5), menu: b(9) }, hit = k => now[k] && !was[k]; padWas[i] = now;
  const dz = v => (Math.abs(v) < 0.2 ? 0 : v);
  return { r: dz(p.axes[0]) + (b(15) ? 1 : 0) - (b(14) ? 1 : 0), f: -dz(p.axes[1]) + (b(12) ? 1 : 0) - (b(13) ? 1 : 0), jump: b(0), run: b(7) || b(1), rope: b(3), flip: hit('flip'), tl: hit('tl'), tr: hit('tr'), menu: hit('menu') };
}
function input(P) {
  const k = KEYS[duo() ? 'duo' : 'solo'][P.i], on = a => (a.some(c => keys[c]) ? 1 : 0), st = P.stick, g = pad(P.i) || { r: 0, f: 0 };
  if (!hands(P)) return { r: 0, f: 0 }; if (g.flip) doFlip(P); if (g.tl) doTurn(P, -1); if (g.tr) doTurn(P, 1); if (g.menu) setPause(true);
  const sr = P.S.flat && st.run && Math.abs(st.r) > 0.35 ? Math.sign(st.r) : st.r; // flat: a diagonal push is still full speed
  return { r: clamp(on(k.r) - on(k.l) + sr + g.r, -1, 1), f: clamp(on(k.u) - on(k.d) + st.f + g.f, -1, 1), run: !!(on(k.run) || st.run || g.run), jump: !!(on(k.jump) || P.tj || g.jump), rope: duo() && !!(on(k.rope) || P.rp || g.rope) };
}

/* ---------- Menus ---------- */
const time = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
const NAMES = { climb: 'The climb', birds: 'Bird season', practice: 'Practice', duo: 'Rope team', duop: 'Rope team, practice', map: 'Player map' };
const isDuo = m => m.startsWith('duo'), easy = () => mode === 'practice' || mode === 'duop';
function setMute(m) { muted = m; store.set('mute', m); $('mute').textContent = m ? 'Sound off' : 'Sound on'; if (gustGain) gustGain.gain.value = 0; }
const pack = () => ({ mode, all: players.map(P => ({ S: Object.assign({}, P.S, { ev: [], birds: [], poops: [], pull: null, rope: false }), run: P.run })), rec: tape && ticket ? { ticket, v: Sim.VERSION, b: base64(tape.bytes()) } : null });
let ticket = null, seed = 0;
function base64(b) { let s = ''; for (let i = 0; i < b.length; i += 8190) s += btoa(String.fromCharCode.apply(null, b.slice(i, i + 8190))); return s; } // 8190 divides by 3, so the pieces join cleanly
const valid = d => !!(d && d.mode !== 'map' && NAMES[d.mode] && Array.isArray(d.all) && d.all.length === (isDuo(d.mode) ? 2 : 1) && d.all.every(o => o.S && o.run && Number.isFinite(o.S.x + o.S.y + o.S.z) && (o.S.ground === null || (isDuo(d.mode) ? Sim.pair : Sim.solo).P[o.S.ground])));
function begin(m, saved, onMap, rc) {
  audio(); mode = m; map = onMap || null; race = rc || null; won = paused = raged = false; playing = true; freeze = 0; letGo();
  const n = isDuo(m) ? 2 : 1, rec = saved && saved.rec, home = Board.home; tape = ticket = null; seed = Math.floor(Math.random() * 1e9);
  if (saved) { if (rec && rec.v === Sim.VERSION) { try { tape = new Sim.Tape(Array.from(atob(rec.b), c => c.charCodeAt(0))); ticket = rec.ticket; } catch { tape = null; } } }
  else if (race) { tape = new Sim.Tape(); seed = race.seed; } else if (!easy() && home.take && !(map && map.from)) { ticket = home.take(); if (ticket) { tape = new Sim.Tape(); seed = +ticket.split('.')[1]; } }
  if (map && !race) tape = map.from ? null : new Sim.Tape(); // a test from half way up proves nothing
  const all = saved ? Sim.prepare(m, saved.all.map(o => Sim.create(o.S))) : Sim.begin(m, seed, race ? race.level : map && map.level); if (race) all.push(race.rival); acc = 0;
  if (map && map.from) { const p = map.level.P[map.from]; Object.assign(all[0], { x: p.x, y: p.y, z: p.z, ground: p.id, peak: p.y, flat: p.type === 'paper' }); }
  setPlayers(all.map((S, i) => ({ S, run: Object.assign(fresh(), saved && saved.all[i].run) })), race ? race.level : map && map.level);
  $('menu').hidden = $('card').hidden = true; huds.hidden = $('pause').hidden = false;
  for (const P of players) { P.look.set(P.S.x, P.S.y + 1, P.S.z); if (!saved) { P.run.seen[0] = 1; if (!race) say(P, n > 1 ? 'Stay close. Flatten to cross deep gaps, and hold the rope key to open a portal for your partner.' : map ? (map.test ? (map.from ? 'Practising from here. To post the map, climb it from the ground.' : 'Reach the flag and you can post it.') : `By ${map.by}. Reach the flag.`) : L.zones[0].note, map ? map.title : L.zones[0].name, map ? 4 : 7); } }
  cv.focus();
}
function toMenu() {
  playing = paused = won = raged = false; map = race = null; mode = mode === 'map' ? 'climb' : mode; setPlayers([{ S: Sim.create(), run: fresh() }]); if (gustGain) gustGain.gain.value = 0;
  $('card').hidden = huds.hidden = $('pause').hidden = true; $('menu').hidden = false;
  const s = store.get('save'), ok = valid(s); $('cont').hidden = !ok; if (ok) $('contl').textContent = `${NAMES[s.mode]}, ${Math.max(...s.all.map(o => o.S.y)).toFixed(0)} m up`;
}
function leave() { if (race) { race.R.quit(); toMenu(); return; } const m = map; toMenu(); if (m) { $('menu').hidden = true; maps.back(m); } }
function showStats() {
  readyShare(); $('again').hidden = !map; $('postmap').hidden = $('pmsg').hidden = true; $('scores').hidden = !!map || !!race; document.querySelector('.share').hidden = !!window.foldfallSteam || !!(map && !map.id) || !!(race && !won);
  const all = f => (race ? players.slice(0, 1) : players).map(f).join(' / '), rows = [['Height', all(P => P.S.y.toFixed(1)) + ' m'], ['Highest', all(P => P.run.top.toFixed(1)) + ' m'], ['Time', time(players[0].run.t)], ['Flips', all(P => P.run.flips)], ['Falls', all(P => P.run.falls)], ['Height lost', all(P => P.run.lost.toFixed(0)) + ' m'], duo() ? ['Partners thrown', all(P => P.run.throws)] : ['Worst fall', players[0].run.worst.toFixed(1) + ' m'], ['Bird hits', all(P => P.run.hits)]];
  fill($('stats'), ...rows.map(([a, b]) => { const d = document.createElement('div'), t = document.createElement('dt'), v = document.createElement('dd'); t.textContent = a; v.textContent = b; d.append(t, v); return d; }));
}
function raceCard() { // the pause menu and the result, in a race
  const { R, name, out } = race, sec = ms => Board.show('climb_time', ms); $('card').hidden = false; showStats(); $('again').hidden = false; $('again').textContent = R.waiting() ? `Waiting for ${name}` : 'Race again'; $('again').disabled = R.waiting() || R.gone();
  $('ct').textContent = !won ? (out === 'behind' ? `${name} got there first` : 'Still racing') : out === 'won' ? 'You won' : out === 'lost' ? `${name} won` : 'You reached the top';
  $('cp').textContent = (!won ? (out === 'behind' ? `${name} took ${sec(race.their)}. Finish your climb, or race again.` : `${race.title}. The race does not stop while this is open.`) : out === 'wait' ? 'Checking who was first.' : out === 'lost' ? `${name} took ${sec(race.their)}, you took ${sec(race.mine)}.` : race.their ? `You took ${sec(race.mine)}, ${name} took ${sec(race.their)}.` : `You took ${sec(race.mine)}. ${R.gone() ? `${name} is gone.` : `${name} is still climbing.`}`) + (R.gone() && !won ? ` ${name} has left or lost the connection.` : '');
  $('resume').hidden = won && !R.host(); $('resume').textContent = won ? 'Pick another climb' : 'Keep climbing'; $('mute').hidden = $('rage').hidden = false; $('rage').textContent = 'Leave the race';
}
function raceResult(out, name, mine, their) {
  Object.assign(race, { out, name, mine, their }); if (!$('card').hidden) raceCard();
  if (out === 'behind') { tone(330, 160, 0.5, 'triangle', 0.16); say(players[0], 'Finish your climb, or press pause to race again.', `${name} got there first`, 7); }
  if (out === 'alone') say(players[0], 'They left or lost the connection. The tower is yours.', `${name} is gone`, 6);
}
function setPause(p) {
  if (won || raged) return; if (race) { paused = p; letGo(); $('card').hidden = !p; if (p) { raceCard(); $('resume').focus(); } else cv.focus(); return; } paused = p; $('again').textContent = 'Start over'; $('again').disabled = $('resume').hidden = false; if (p) postRun(); $('card').hidden = !p; if (!p) { letGo(); cv.focus(); return; }
  if (gustGain) gustGain.gain.value = 0;
  $('ct').textContent = 'Paused'; $('cp').textContent = map ? `${map.title}. Leaving ends this climb.` : `${NAMES[mode]}. Your spot is saved when you leave.`; $('resume').textContent = 'Keep climbing'; $('rage').textContent = !map ? 'Rage quit' : map.test ? 'Back to building' : 'Leave the map'; $('mute').hidden = $('rage').hidden = false; showStats(); $('resume').focus();
}
function finish() {
  if (!playing) return; won = true; $('again').textContent = 'Start over'; $('again').disabled = $('resume').hidden = false; postRun(true); if (!map) store.set('save', null); $('card').hidden = false; showStats(); const falls = players.reduce((a, P) => a + P.run.falls, 0);
  $('ct').textContent = 'You reached the top'; $('cp').textContent = duo() ? (falls ? `Both of you, together. Falls: ${falls}. Decide between yourselves whose fault they were.` : 'Both of you, together, without one fall. Suspicious.') : falls ? `You fell ${falls === 1 ? 'once' : falls + ' times'} and got up every time. There is nothing up here, but it is your nothing.` : 'Without one fall. Nobody will believe you.';
  $('resume').textContent = 'Back to the menu'; $('mute').hidden = $('rage').hidden = true; $('resume').focus();
  if (map) {
    const ms = Board.show('climb_time', Math.round(players[0].run.k * 1000 / 120)); $('resume').textContent = map.test ? 'Keep building' : 'See the records';
    if (!map.test) $('cp').textContent = `${map.title} in ${ms}.`;
    else if (map.from) { $('ct').textContent = 'You reached the flag'; $('cp').textContent = 'That was a practice from part way up. Climb it from the ground and you can post it.'; }
    else { $('ct').textContent = 'It can be climbed'; $('cp').textContent = `You did it in ${ms}, so that is the record to beat. Name it and post it for everyone.`; $('postmap').hidden = false; $('mtitle').value = maps.draftTitle(); $('mnl').hidden = $('mname').hidden = !Board.home.rename; if (Board.home.name) $('mname').value = Board.home.name(); proof = tape && { seed, ticket, tape: base64(tape.bytes()) }; }
  }
  [523, 659, 784, 1047].forEach((f, i) => tone(f, f, 0.4, 'triangle', 0.16, i * 0.14));
}
let proof = null;
$('postmap').onsubmit = e => {
  e.preventDefault(); const m = map, b = $('postmap').querySelector('button'), msg = t => { $('pmsg').hidden = false; $('pmsg').textContent = t; }; if (!m || b.disabled) return; $('mtitle').blur();
  if (!$('mtitle').value.trim()) { msg('Give it a name first.'); $('mtitle').focus(); return; } b.disabled = true; msg('Checking your climb'); if (Board.home.rename && $('mname').value.trim() !== Board.home.name()) Board.home.rename($('mname').value.trim());
  maps.publish($('mtitle').value.trim(), proof, m).then(r => { if (map !== m) return; Object.assign(m, { id: r.id, title: r.title }); postRun(true); showStats(); $('ct').textContent = 'Posted'; $('cp').textContent = `"${r.title}" is up for everyone to climb.`; $('resume').textContent = 'See your map'; $('again').hidden = true; $('resume').focus(); }, x => map === m && msg(x.message)).then(() => { b.disabled = false; });
};
$('again').onclick = () => { if (race) { race.R.again(); raceCard(); } else begin('map', null, map); };
$('resume').onclick = () => race && won ? (r => { toMenu(); r.lobby(); })(race.R) : (won || raged ? leave() : setPause(false));
$('mute').onclick = () => setMute(!muted);
$('rage').onclick = () => { // keep the spot: they will be back
  if (map || race) { postRun(); leave(); return; }
  store.set('save', pack()); postRun(); raged = true; paused = true; thud(0.5, 900, 0.6); players.forEach(P => { P.shake = 0.8; });
  $('ct').textContent = 'You rage quit'; $('cp').textContent = `${Math.max(...players.map(P => P.run.top)).toFixed(0)} m was the closest you got. Your spot is saved, for when you come back in four minutes.`; $('resume').textContent = 'Fine'; $('mute').hidden = $('rage').hidden = true; showStats(); $('resume').focus();
};
$('pause').onclick = () => setPause(true);
$('modes').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.id === 'mopen') { audio(); maps.open(); } else if (b.id === 'ropen') { audio(); racing.show(); } else if (b.id === 'cont') { const s = store.get('save'); if (valid(s)) begin(s.mode, s); } else begin(b.dataset.m); };
setMute(muted);

/* ---------- Drawing ---------- */
let menuT = 0, V = null; // V: the player whose pane is being drawn
const near2 = (o, x, y, z) => { // in 2D, lift actors to the front of the page so far-off slabs never hide them
  const k = V.flatT > 0.96 ? 25 : 0; o.position.set(x + Math.sin(V.yawA) * k, y, z + Math.cos(V.yawA) * k); };
const hex = (a, b, t) => '#' + new T.Color(a).lerp(new T.Color(b), t).getHexString();
const wrapA = a => Math.atan2(Math.sin(a), Math.cos(a));

function animate(dt) { // once a frame, whatever the number of panes
  players.forEach((P, i) => {
    const S = P.S, h = heroes[i], sp = Math.hypot(S.vx, S.vz), air = S.ground === null;
    if (S.rope) { const Rr = Sim.RIGHT[S.yaw]; h.face += wrapA(Math.atan2(Rr[0] * S.side, Rr[1] * S.side) - h.face) * (1 - Math.exp(-dt * 16)); }
    else if (sp > 0.4 && S.down <= 0) h.face += wrapA(Math.atan2(S.vx, S.vz) - h.face) * (1 - Math.exp(-dt * 16));
    h.walk += sp * dt * 2.6; h.squash += ((air ? clamp(S.vy * 0.018, -0.12, 0.16) : 0) - h.squash) * (1 - Math.exp(-dt * 18));
  });
  splats.forEach(s => { if ((s.life -= dt) <= 0) s.visible = false; });
  bits.forEach(b => { if (!b.visible) return; b.life -= dt; if (b.life <= 0) { b.visible = false; return; } b.vel[1] -= 14 * dt; b.position.x += b.vel[0] * dt; b.position.y += b.vel[1] * dt; b.position.z += b.vel[2] * dt; b.scale.setScalar(b.life * 1.6); });
  const w = players[0].S.wind, v = w.s * 24 + (w.phase === 'warn' ? 3 : 0); lineAt.forEach(q => { q[0] += Math.cos(w.ang) * v * q[3] * dt; q[2] += Math.sin(w.ang) * v * q[3] * dt; });
}
function poseHero(P, h) { // place a climber as the current pane sees them
  const S = P.S, sp = Math.hypot(S.vx, S.vz), air = S.ground === null, downed = S.down > 0 && playing, tilt = h.tilt, hp = h.g.position;
  h.g.visible = true; near2(h.g, S.x, S.y, S.z); h.g.rotation.y = h.face; tilt.scale.set(1 - h.squash * 0.5, 1 + h.squash, 1 - h.squash * 0.5);
  h.g.scale.setScalar(S.pull ? 1 - 0.7 * S.pull.t / C.pull : 1);
  tilt.rotation.x = S.pull ? S.t * 20 : downed ? (air ? S.t * 9 : -Math.PI / 2) : 0; tilt.position.y = downed ? (air ? 0.2 : 0.28) : 0;
  h.legs.forEach((l, i) => { l.rotation.x = air ? (i ? 0.7 : -0.5) : Math.sin(h.walk + i * Math.PI) * Math.min(0.9, sp * 0.18); });
  h.arms.forEach((l, i) => { l.rotation.x = S.rope ? -1.7 - Math.sin(S.t * 6) * 0.15 : air ? -2.3 - Math.sin(S.t * 22 + i * 2) * (S.vy < -9 ? 0.7 : 0.12) : -Math.sin(h.walk + i * Math.PI) * Math.min(0.9, sp * 0.16); l.rotation.z = (i ? 1 : -1) * (air ? 0.5 : 0.18); });
  h.mess[0].visible = S.hp < 3; h.mess[1].visible = S.hp < 2;
  const bx = -Math.sin(h.face), bz = -Math.cos(h.face), gust = [S.wind.x * 0.05 - S.vx * 0.035, S.wind.z * 0.05 - S.vz * 0.035];
  h.scarf.forEach((s, i) => { const k = i / 5; s.visible = !S.pull; s.position.set(hp.x + bx * 0.2 + (bx * 0.1 + gust[0]) * i * 0.6, hp.y + (downed ? 0.3 : 0.74) - k * k * (air ? -S.vy * 0.03 : 0.35 - Math.min(0.3, Math.hypot(...gust))) + Math.sin(S.t * 9 - i) * 0.035 * i * 0.6, hp.z + bz * 0.2 + (bz * 0.1 + gust[1]) * i * 0.6); s.rotation.y = h.face; });
  h.zs.forEach((z, i) => { z.visible = downed && !air; if (z.visible) { const a = S.t * 3 + i * 2.1; z.position.set(hp.x + Math.cos(a) * 0.5, hp.y + 1 + 0.1 * i, hp.z + Math.sin(a) * 0.5); z.rotation.y = V.yawA; } });
}
function posePortal(P, h, O) {
  const S = P.S, on = S.rope; h.portal.visible = on; h.rope.forEach(r => { r.visible = on; }); if (!on) return;
  const Rr = Sim.RIGHT[S.yaw]; near2(h.portal, S.x, S.y + 1.9, S.z); h.portal.rotation.y = V.yawA; h.rings[0].scale.setScalar(1 + Math.sin(S.t * 9) * 0.05); h.rings[1].scale.setScalar(1 + Math.cos(S.t * 7) * 0.12);
  // the arrow shows the throw as this pane sees it
  const Vr = [Math.cos(V.yawA), -Math.sin(V.yawA)], d = (Rr[0] * Vr[0] + Rr[1] * Vr[1]) * S.side; h.aim.position.set(d * 0.75, 0.75, 0.1); h.aim.rotation.z = -d * 0.65; h.aim.scale.setScalar(1 + Math.sin(S.t * 10) * 0.12);
  // slack rope when they are out of reach, taut toward them when they can grab it
  const T0 = O.S, d0 = Sim.ropeGap(S, T0), reach = d0 <= C.rope || !!T0.pull, a = h.portal.position, b = heroes[O.i].g.position;
  ropeMat.color.set(reach ? '#ffe14d' : '#b59a6a');
  h.rope.forEach((r, i) => { const k = (i + 1) / 12; if (reach) r.position.set(lerp(a.x, b.x, k), lerp(a.y, b.y + 0.8, k) - Math.sin(k * Math.PI) * 0.25, lerp(a.z, b.z, k)); else r.position.set(a.x + Math.sin(S.t * 3 + k * 3) * 0.14 * k + Rr[0] * S.side * 0.4 * k, a.y - k * 1.5, a.z + Rr[1] * S.side * 0.4 * k); });
}

const boxT = new T.Box3(), ray = new T.Ray(), hit = new T.Vector3();
function draw(P, dt) {
  V = P; const { S, el, look, peek } = P, E = maps && maps.ed.on ? maps.ed : null, attract = !playing && !E, px = S.x, py = S.y, pz = S.z, aspect = P.r[2] / P.r[3], ax = Sim.axis(S);
  let wantFlat = S.flat, wantYaw = S.yaw * Math.PI / 2;
  if (attract) { if (!calm) menuT += dt; const c = menuT % 13; wantFlat = c > 8.5; wantYaw = wantFlat ? 0 : (calm ? 0.5 : 0.75 * Math.cos(menuT * 0.25)); }
  if (E) { wantFlat = E.flat; wantYaw = E.yaw * Math.PI / 2; peek.x = E.flat ? 0 : -E.spin; peek.y = E.flat ? 0 : E.tilt; }
  P.flatT = clamp(P.flatT + (wantFlat ? 1 : -1) * dt / (calm ? 0.05 : attract ? 0.8 : split() ? 0.2 : 0.3), 0, 1);
  const dy = wrapA(wantYaw - P.yawA); P.yawA += dy * (1 - Math.exp(-dt * 13)); if (Math.abs(dy) < 0.002) P.yawA = wantYaw;
  const t = ease(P.flatT), yawA = P.yawA;
  if (!P.drag && !E) { peek.x *= Math.exp(-dt * 7); peek.y *= Math.exp(-dt * 7); }

  // dolly zoom: the lens narrows to nothing while the camera backs away
  const wide = aspect > 1.2, tall = E ? E.tall : Math.max(attract ? 17 : split() ? 12 : 13.5, 12 / aspect);
  const target = E ? [E.look.x, E.look.y - (wide ? 0 : tall * 0.2), E.look.z] : attract ? [2, 7.5, 1] : [px, py + 1.6, pz], f = 1 - Math.exp(-dt * (attract ? 2 : 9));
  look.x += (target[0] - look.x) * f; look.y += (target[1] - look.y) * (S.vy < -12 ? 1 - Math.exp(-dt * 16) : f); look.z += (target[2] - look.z) * f;
  const fov = Math.exp(lerp(Math.log(46), Math.log(0.6), t)), dist = tall / 2 / Math.tan(fov * Math.PI / 360);
  const ya = yawA - peek.x * (1 - t), pit = lerp(clamp(0.46 + peek.y * 0.7, -0.25, 1.35), 0, t);
  P.shake = Math.max(0, P.shake - dt * 1.4); const sh = calm ? 0 : P.shake, jx = (Math.random() - .5) * sh, jy = (Math.random() - .5) * sh;
  const side = E && wide ? tall * aspect * Math.min(0.3, 170 / W) : attract && wide ? -tall * aspect * 0.2 : 0, pan = side - peek.x * 6 * t + jx; // side: leave room for the title
  const lx = look.x + Math.cos(ya) * pan, ly = look.y + peek.y * 6 * t + jy, lz = look.z - Math.sin(ya) * pan;
  cam.fov = fov; cam.aspect = aspect; cam.near = Math.max(0.3, dist - lerp(60, 28, t)); cam.far = dist + lerp(260, 75, t);
  cam.position.set(lx + Math.sin(ya) * Math.cos(pit) * dist, ly + Math.sin(pit) * dist, lz + Math.cos(ya) * Math.cos(pit) * dist);
  cam.lookAt(lx, ly, lz); cam.updateProjectionMatrix();

  for (const q of mats) { q.m.color.copy(q.a).lerp(q.b, t); if (q.o3 !== undefined) q.m.opacity = lerp(q.o3, q.o2, t); }
  M.gline.opacity = 1 - t * 0.75; amb.intensity = lerp(0.52, 1, t); sun.intensity = lerp(0.72, 0, t);
  sun.position.set(look.x + 7, look.y + 26, look.z + 9); sun.target.position.copy(look);
  const alt = clamp(look.y / L.top, 0, 1); far.visible = t < 0.5; far.position.y = look.y * 0.55; trees.visible = t < 0.5 && !L.custom;
  el.sky3.style.background = `linear-gradient(${hex('#0f6f7d', '#1d2f6f', alt)},${hex('#8fd8c8', '#f29a86', alt)})`;
  el.sky2.style.background = hex('#f7b52c', '#f2806d', Math.abs(Math.sin(yawA))); el.sky2.style.opacity = t;

  // world
  hit.set(px, py + 0.7, pz); const gap = hit.distanceTo(cam.position); ray.origin.copy(cam.position); ray.direction.copy(hit).sub(cam.position).normalize();
  L.P.forEach((p, i) => {
    const g = slabs[i], o = outs[i]; o.visible = false; g.visible = p.base ? look.y < 26 : Math.abs(p.y - look.y) < tall * 1.3; if (!g.visible) return;
    if (p.axis) g.position[p.axis] = Sim.at(p, p.axis, S.t);
    if (p.type === 'crumble') { const a = Sim.crumbleAge(S, p), gone = a > C.crumble && a < C.crumble + C.regrow; g.position.y = p.y - (gone ? Math.min(40, (a - C.crumble) ** 2 * 13) : 0); g.position.x = p.x + (a >= 0 && a < C.crumble ? Math.sin(a * 90) * 0.05 : 0); g.visible = !gone || a < C.crumble + 1.2; }
    if (t < 0.5 && playing && !p.base && p.id !== S.ground && g.visible) { // see through whatever is between the camera and the climber
      const w = p.w / 2 + 0.5, d = p.d / 2 + 0.5; boxT.min.set(g.position.x - w, p.y - 1.5, g.position.z - d); boxT.max.set(g.position.x + w, p.y + 0.3, g.position.z + d);
      if (boxT.distanceToPoint(cam.position) < 5 || (ray.intersectBox(boxT, hit) && hit.distanceTo(cam.position) < gap - 0.8)) { g.visible = false; o.visible = true; o.position.x = g.position.x; o.position.z = g.position.z; }
    }
  });
  L.walls.forEach((w, i) => { wallObjs[i].visible = Math.abs((w.y0 + w.y1) / 2 - look.y) < tall * 1.4; });
  // flat, clouds on the camera's side would be sliced by the near plane
  clouds.forEach(c => { c.visible = Math.abs(c.position.y - look.y) < 22 && (t < 0.5 || (c.position.x - look.x) * Math.sin(yawA) + (c.position.z - look.z) * Math.cos(yawA) < 0); });
  // racers can stand on the same spot: each pane then shows its own climber
  players.forEach((Q, i) => { if (race && Q !== P && Math.hypot(Q.S.x - S.x, Q.S.y - S.y, S.flat ? 0 : Q.S.z - S.z) < 0.7) heroes[i].hide(); else poseHero(Q, heroes[i]); }); players.forEach((Q, i) => duo() && posePortal(Q, heroes[i], players[1 - i]));

  // landing marker straight below, 3D only
  let under = null; if (!S.flat) for (const p of L.P) if (p.y <= py + 0.05 && Sim.solid(S, p) && Sim.over(S, p, 0.05) && (!under || p.y > under.y)) under = p;
  blob.visible = !!under && t < 0.5 && !attract; if (under) { blob.position.set(px, under.y + 0.02, pz); blob.scale.setScalar(clamp(1.1 - (py - under.y) * 0.04, 0.4, 1.1)); }

  // birds and what they drop
  const put = (o, a, y) => near2(o, ax === 'x' ? a : px, y, ax === 'x' ? pz : a);
  birdObjs.forEach((o, i) => { const b = S.birds[i]; o.visible = !!b && !attract; if (!o.visible) return; put(o, b.a, b.y + Math.sin(S.t * 8 + i) * 0.12); o.rotation.y = ax === 'x' ? (b.d > 0 ? 0 : Math.PI) : (b.d > 0 ? -Math.PI / 2 : Math.PI / 2); o.wings.forEach((w, k) => { w.rotation.x = (k ? 1 : -1) * Math.sin(S.t * 15 + i) * 0.9; }); });
  poopObjs.forEach((o, i) => { const b = S.poops[i]; o.visible = !!b && !attract; if (o.visible) put(o, b.a, b.y); });
  splats.forEach(s => { if (!s.visible) return; const p = L.P[s.pid]; near2(s, Sim.at(p, 'x', S.t) + s.off.x, p.y + 0.02, Sim.at(p, 'z', S.t) + s.off.z); s.scale.setScalar(clamp(s.life, 0.01, 1)); });

  // wind streaks
  const pow = Sim.windPower(py), ws = S.wind.s * pow, wx = Math.cos(S.wind.ang), wz = Math.sin(S.wind.ang), warn = S.wind.phase === 'warn' && pow > 0;
  const wrap = (a, c) => ((a - c + 12) % 24 + 24) % 24 - 12;
  lines.forEach((l, i) => { l.visible = playing && (ws > 0.4 || warn); if (!l.visible) return; const q = lineAt[i]; near2(l, look.x + wrap(q[0], look.x), look.y + q[1], look.z + wrap(q[2], look.z)); l.rotation.y = -S.wind.ang; l.scale.x = 0.4 + ws * 0.28; l.material.opacity = Math.min(0.75, ws * 0.1 + (warn ? 0.15 : 0)); });

  const [vx, vy, vw, vh] = P.r; R.setViewport(vx, H - vy - vh, vw, vh); R.setScissor(vx, H - vy - vh, vw, vh); R.setScissorTest(true); R.render(scene, cam);
  if (playing) hudFor(P, pow, wx, wz);
}
function hudFor(P, pow, wx, wz) {
  const { S, el } = P, set = (e, v) => { if (e.textContent !== v) e.textContent = v; };
  set(el.hm, S.y.toFixed(1) + ' m'); set(el.hb, race ? time(race.R.clock() / 1000) : map ? time(P.run.t) : `Best ${(duo() ? bestDuo : best).toFixed(0)} m, ${time(P.run.t)}`); set(el.dim, S.flat ? '2D' : '3D');
  el.wind.hidden = pow === 0; el.wind.classList.toggle('gust', S.wind.phase === 'gust');
  const Rr = Sim.RIGHT[S.yaw], F = Sim.FWD[S.yaw], sr = wx * Rr[0] + wz * Rr[1], sf = wx * F[0] + wz * F[1], along = Math.abs(sr) > 0.4;
  el.arrow.style.opacity = S.wind.phase !== 'calm' && (!S.flat || along) ? 1 : 0.2; el.arrow.setAttribute('transform', `rotate(${S.flat ? (sr > 0 ? 0 : 180) : -Math.atan2(sf, sr) * 180 / Math.PI})`);
  // flat, a wind blowing into the page cannot touch you
  set(el.wl, S.wind.phase === 'calm' ? 'Calm' : S.flat && !along ? 'No effect' : S.wind.phase === 'warn' ? 'Rising' : pow > 6 ? 'Gale' : 'Gust');
  if (race) { const d = S.y - players[1 - P.i].S.y; el.mate.hidden = false; el.mate.classList.toggle('ok', !P.i && d > 0.05); set(el.mate, P.i ? race.name : Math.abs(d) < 0.05 ? 'Level' : `${Math.abs(d).toFixed(1)} m ${d > 0 ? 'ahead' : 'behind'}`); }
  if (duo()) {
    const O = players[1 - P.i].S, d = Sim.ropeGap(S, O), ok = d <= C.rope; el.mate.hidden = false; el.mate.classList.toggle('ok', ok);
    set(el.mate, S.flat === O.flat ? `Partner also ${O.flat ? '2D' : '3D'}` : ok ? (O.rope ? 'Grab the rope!' : 'In rope reach') : `Rope: ${(d - C.rope).toFixed(1)} m short`);
  }
}

/* ---------- Sharing and dares ---------- */
const SITE = document.querySelector('meta[name=foldfall-url]').content, onSite = !!document.querySelector('meta[name=foldfall-api]');
const dare = onSite ? clamp(parseInt(new URLSearchParams(location.search).get('beat'), 10) / 10 || 0, 0, 80) : 0; let dared = dare > 0;
if (dared) { $('dare').hidden = false; $('dare').textContent = `Someone made it to ${dare} m and dared you to beat it.`; }
const link = id => (onSite && id ? SITE + '?map=' + id : ''), tweet = (text, url) => 'https://twitter.com/intent/tweet?text=' + encodeURIComponent(text) + '&url=' + encodeURIComponent(url);
function brag() {
  if (race) { const line = `I ${race.out === 'lost' ? 'raced' : 'beat'} ${race.name} up ${race.title === 'The climb' ? 'Foldfall' : `"${race.title}" in Foldfall`}.`, big = Board.show('climb_time', race.mine || 0); return { big, line, text: `${line} It took me ${big}. Race me next.`, url: SITE }; }
  if (map) { const ms = Board.show('climb_time', Math.round((players[0].run.k || 0) * 1000 / 120)), top = players[0].run.top.toFixed(1) + ' m', line = won ? `I climbed "${map.title}" in Foldfall.` : `I got ${top} up "${map.title}" in Foldfall.`; return { big: won ? ms : top, line, text: won ? `${line} It took ${ms}. Beat that.` : `${line} Bet you can't do better.`, url: link(map.id) || SITE }; }
  const top = Math.max(...players.map(P => P.run.top)), worst = Math.max(...players.map(P => P.run.worst)), t = players[0].run.t;
  const [big, line] = won ? [time(t), duo() ? 'We reached the top of Foldfall together.' : 'I reached the top of Foldfall.'] : worst > 6 ? [`-${worst.toFixed(0)} m`, `I climbed ${top.toFixed(0)} m in Foldfall, then fell ${worst.toFixed(0)} of them.`] : [`${top.toFixed(1)} m`, `I got ${top.toFixed(1)} m up Foldfall before it broke me.`];
  return { big, line, text: won ? `${line} It took ${time(t)}. Beat that.` : `${line} Bet you can't do better.`, url: SITE + (onSite && top >= 1 ? '?beat=' + Math.floor(top * 10) : '') };
}
function readyShare() { const b = brag(); $('tweet').href = tweet(b.text, b.url); }
if (window.foldfallSteam) document.querySelector('.share').hidden = true; if (window.claude) $('pic').hidden = true; // no downloads inside those
$('shot').querySelector('button').onclick = () => { $('shot').hidden = true; };
$('pic').onclick = () => { // the scene behind the menu, with the damage written on it
  const b = brag(), c = document.createElement('canvas'), x = c.getContext('2d'), P = players[0]; c.width = 1200; c.height = 675;
  x.fillStyle = P.S.flat ? '#f7b52c' : '#4fa9a6'; x.fillRect(0, 0, 1200, 675); players.forEach(Q => draw(Q, 0)); // same task, so the pixels are still there to copy
  const s = Math.max(1200 / cv.width, 675 / cv.height); x.drawImage(cv, 600 - cv.width * s / 2, 337 - cv.height * s / 2, cv.width * s, cv.height * s);
  x.fillStyle = '#2c0f33'; x.fillRect(0, 495, 1200, 180); x.fillStyle = '#f7b52c'; x.font = '130px "Lilita One",Impact,sans-serif'; x.fillText(b.big, 40, 630); const w = x.measureText(b.big).width + 80;
  x.fillStyle = '#fff4dc'; x.font = '44px "Lilita One",Impact,sans-serif'; x.fillText('Foldfall', w, 565); x.font = '700 27px "Nunito Sans",sans-serif'; x.fillText(b.line, w, 612, 1170 - w); x.fillText(SITE.replace(/^https?:\/\/|\/$/g, ''), w, 650, 1170 - w);
  c.toBlob(async blob => {
    const f = new File([blob], 'foldfall.png', { type: 'image/png' });
    if (matchMedia('(pointer: coarse)').matches && navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f], text: b.text + ' ' + b.url }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    if (matchMedia('(pointer: coarse)').matches) { const o = $('shot'), im = o.querySelector('img'); im.src = c.toDataURL('image/jpeg', 0.9); o.hidden = false; o.querySelector('button').focus(); return; } // the browser inside X can't download, but a held image can be saved
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'foldfall.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  });
};

/* ---------- Leaderboard ---------- */
let sentAt = 0; const bid = () => (map ? map.id : mode);
function postRun(finished, quiet) { // two players count the lower climber: you get there together
  if (race || easy() || !players.length || (map && (!map.id || map.from))) return;
  const mode = bid(); // a map's scores go under its own id
  const r0 = players[0].run, cm = Math.floor(Math.min(...players.map(P => P.run.top)) * 100 + 1e-6), ms = finished ? Math.round(r0.k * 1000 / 120) : 0;
  Board.post(mode + '_height', cm); if (ms) Board.post(mode + '_time', ms);
  if (tape && ticket && Board.home.submit && (!quiet || performance.now() - sentAt > 30000)) { sentAt = performance.now(); Board.home.submit(mode, cm, ms, ticket, () => base64(tape.bytes())); }
}
addEventListener('pagehide', () => { if (playing && !won) { if (!map && !race && players.every(P => P.S.ground !== null)) store.set('save', pack()); postRun(); } });
let tab = { m: 'climb', k: 'time' }, unwatch = () => {}, boardFrom = null;
const LAB = { climb: 'The climb', birds: 'Bird season', duo: 'Rope team', time: 'Fastest to the top', height: 'Highest climb' };
function renderBoard() {
  const id = tab.m + '_' + tab.k; unwatch();
  document.querySelectorAll('#board [data-tab]').forEach(b => b.setAttribute('aria-pressed', b.dataset.tab === tab.m || b.dataset.tab === tab.k));
  $('bnote').textContent = Board.home.note;
  unwatch = Board.watch(id, d => {
    $('bnote').textContent = Board.home.note;
    const msg = d.error || (d.loading ? 'Loading scores' : d.rows.length ? '' : tab.k === 'time' ? 'Nobody has reached the top yet.' : 'No climbs yet.');
    if (d.rank && !(d.rows || []).some(x => x.me)) $('bnote').textContent = `You are number ${d.rank.rank.toLocaleString()} of ${d.rank.of.toLocaleString()}.`;
    $('bmsg').textContent = msg; $('bmsg').hidden = !msg;
    boardRows($('rows'), id, d.rows);
  });
}
function boardRows(e, id, rows) {
    fill(e, ...(rows || []).map(x => { const li = document.createElement('li'); if (x.me) li.className = 'me'; for (const v of [x.rank, x.name, Board.show(id, x.value)]) { const s = document.createElement('span'); s.textContent = v; li.append(s); } return li; }));
}
$('nameform').onsubmit = e => { e.preventDefault(); Board.home.rename($('pname').value.trim()); $('pname').blur(); };
function openBoard(from) { $('nameform').hidden = !Board.home.rename; if (Board.home.name) $('pname').value = Board.home.name(); boardFrom = from; from.hidden = true; if (NAMES[mode] && from === $('card')) tab = { m: LAB[mode] ? mode : tab.m, k: won ? 'time' : 'height' }; $('board').hidden = false; renderBoard(); $('bclose').focus(); }
function closeBoard() { unwatch(); unwatch = () => {}; $('board').hidden = true; if (boardFrom) boardFrom.hidden = false; boardFrom = null; }
Board.changed = () => { if (!$('board').hidden) renderBoard(); };
$('board').addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (!b) return; if (Board.MODES.includes(b.dataset.tab)) tab.m = b.dataset.tab; else tab.k = b.dataset.tab; renderBoard(); });
if (window.foldfallSteam) { $('exit').hidden = false; $('exit').onclick = () => window.close(); }
$('bopen').onclick = () => openBoard($('menu')); $('scores').onclick = () => openBoard($('card')); $('bclose').onclick = closeBoard;

/* ---------- Loop ---------- */
let last = 0, acc = 0, saveIn = 2;
let slow = 0, seen = 0;
function pace(ms) { // drop shadows, then sharpness, on phones that can't keep up
  if (ms > 250 || document.hidden) return; seen++; slow += ms > 24 ? 1 : 0; if (seen < 90) return;
  if (slow > 45 && quality > 0.4) { if (R.shadowMap.enabled) { R.shadowMap.enabled = false; sun.castShadow = false; for (const q of mats) q.m.needsUpdate = true; } else { quality *= 0.75; sharp(); layout(); } }
  seen = slow = 0;
}
function advance(inp) {
  const over = players[0].S.won; if (tape) { tape.inputs(inp); tape.n++; } Sim.tick(race ? [players[0].S] : players.map(P => P.S), race ? [inp[0]] : inp);
  for (const P of race ? [players[0]] : players) { if (!over) P.run.t = (P.run.k = (P.run.k || Math.round(P.run.t * 120)) + 1) / 120; events(P); }
}
function frame(now) {
  requestAnimationFrame(frame); if (last) pace(now - last);
  const dt = Math.min(race ? 0.25 : 0.05, (now - last) / 1000 || 0.016); last = now;
  if (race) { race.R.step(dt); const n = Math.ceil(race.R.left() / 1000); if (n !== race.count && n > -1) { race.count = n; if (race.out === 'alone') {} else if (n > 0) { say(players[0], `${race.title}. First to the flag.`, n > 3 ? `Racing ${race.name}` : String(n), 1.6); if (n < 4) tone(440, 440, 0.12, 'triangle', 0.14); } else { say(players[0], 'Climb.', 'Go', 1); tone(880, 880, 0.35, 'triangle', 0.16); } } }
  if (live()) {
    if (freeze > 0) freeze -= dt; else acc += dt;
    const inp = players.map(P => Sim.inputFrom(Sim.inputCode(input(P))));
    while (live() && acc >= C.dt && freeze <= 0) {
      acc -= C.dt; advance(inp);
    }
    if (dared && !map && !race && players.some(P => P.S.ground !== null && P.S.y > dare)) { dared = false; players.forEach(P => say(P, 'Now send them yours from the pause menu.', `You beat ${dare} m`, 6)); }
    for (const P of players) {
      const { S, run } = P; events(P);
      if (S.ground !== null) { run.top = Math.max(run.top, S.y); if (map || race) continue; if (duo() ? S.y > bestDuo : S.y > best) { if (duo()) store.set('bestDuo', bestDuo = S.y); else store.set('best', best = S.y); } }
      if (easy() && S.ground !== null && S.y < L.P[run.cp].y - 2.5) { if ((P.stuck += dt) > 1.1) respawn(P); } else P.stuck = 0;
    }
    if (!map && !race && (saveIn -= dt) < 0 && players.every(P => P.S.ground !== null && !P.S.won)) { saveIn = 1.5 + (tape ? tape.b.length / 40000 : 0); store.set('save', pack()); }
    if (tape && !race && tape.b.length > 2300000) tape = null;
    if (gustGain && !muted) gustGain.gain.value = players[0].S.wind.s * Math.max(...players.map(P => Sim.windPower(P.S.y))) * 0.022;
  }
  for (const P of players) if ((P.sayT -= dt) < 0) P.el.say.classList.remove('on');
  animate(dt); for (const P of players) draw(P, dt);
}
function respawn(P) {
  const { S, run } = P; P.stuck = 0; while (run.cp > 1 && L.P[run.cp].type === 'crumble') run.cp--; const p = L.P[run.cp];
  Object.assign(S, { x: Sim.at(p, 'x', S.t), y: p.y, z: Sim.at(p, 'z', S.t), vx: 0, vy: 0, vz: 0, ground: p.id, peak: p.y, hp: 3, down: 0, ko: 0, flat: p.type === 'paper', birds: [], poops: [], rope: false });
}
maps = window.FoldMaps({ $, T, cam, cv, store, fill, clamp, link, tweet, rows: boardRows, menu: toMenu, race: m => racing.pick(m), racing: () => racing, play: m => begin('map', null, m),
  show: level => { Sim.use(level); L = level; build(); }, object: i => { const s = L.P.findIndex(p => p.src === i); return s >= 0 ? slabs[s] : wallObjs[L.walls.findIndex(w => w.src === i)]; } });
const racing = window.FoldRace({ $, store, site: SITE, menu: toMenu, maps: () => { $('race').hidden = true; maps.open(); }, hide: () => { if (playing) toMenu(); for (const k of ['menu', 'card', 'maps', 'mappage', 'editor']) $(k).hidden = true; },
  tape: () => tape, ticks: () => players[0].run.k || 0, result: raceResult, start: o => begin(o.mode, null, null, o) });
$('ropen').hidden = !!window.foldfallSteam;
const rcode = onSite && new URLSearchParams(location.search).get('race');
const wanted = onSite && new URLSearchParams(location.search).get('map');
$('load').remove(); if (lib) window.foldfallUp(); toMenu(); if (/^m[0-9a-f]{10}$/.test(wanted)) maps.openMap(wanted); else if (rcode && /^[a-z0-9]{5}$/i.test(rcode)) racing.invite(rcode);
cv.addEventListener('webglcontextlost', e => { e.preventDefault(); if (live() && !race) setPause(true); say(players[0], 'Your phone took the graphics back. Reload the page to carry on from your last ledge.', '', 60); });
for (const n of ['gesturestart', 'contextmenu', 'dblclick']) document.addEventListener(n, e => { if (e.target.tagName !== 'IMG') e.preventDefault(); });
addEventListener('pointerdown', () => { if (ac && ac.state !== 'running') audio(); });
const hot = window.claude && window.claude.hot;
const boot = d => { if (valid(d)) { begin(d.mode, d); setPause(true); } };
if (hot) { hot.snapshot(() => (playing && !won && !map && !race ? pack() : {})); hot.ready ? hot.ready(boot) : boot(hot.data); }
if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) window.__game = { get players() { return players; }, get L() { return L; }, get maps() { return maps; }, get proof() { return proof; }, get race() { return race; }, get frozen() { return tape && tape.b.length; }, begin, feed: a => { for (const e of a) if (typeof e === 'string') { freeze = 0; doAct(players[0], e); } else if (!players[0].S.won) advance([Sim.inputFrom(e)]); }, step: n => { for (let i = 0; i < n; i++) Sim.step(players[0].S, { r: 0, f: 0 }); } };
requestAnimationFrame(frame);
}
}
