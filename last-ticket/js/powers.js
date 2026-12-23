// What rides do to you (upgrades, kept for the whole visit) and what the food does (power-ups, on a timer).
import { THREE, V, TAU, Builder, clamp, damp, mat4 } from './util.js';
import { patch } from './mats.js';

export const PERKS = {
  looper: ['Loop Legs', 'Press Space again in mid-air. Your body now does this by itself.', '+1 mid-air somersault'],
  hyper: ['Hyper Shoes', 'You run far too fast and your footprints are on fire.', '+60% running speed'],
  wood: ['Termite Stomp', 'Land from a jump and everybody nearby leaves the ground.', 'Bigger stomp'],
  flume: ['Permanently Damp', 'You slide everywhere now. Lakes no longer apply to you.', 'More slide'],
  ferris: ['Big Wheel Bones', 'You have grown. Your trousers were consulted and agreed.', '+45% you'],
  carousel: ['Main Character', 'Strangers follow you, dancing. They will not say why.', '+8 strangers'],
  ship: ['Pocket Cannon', 'Press F to fire yourself across the park. Aim is optional.', 'More gunpowder'],
  tower: ['Reverse Drop', 'You jump the height of the ride that did this to you.', 'Higher still'],
  swings: ['Propeller Arms', 'Hold Space while falling to flap politely to the ground.', 'Flappier'],
  cups: ['Spin Cycle', 'You are a small tornado in shorts. Guests bounce off.', 'Wider tornado'],
  pendulum: ['Enormous Head', 'Room for everyone\'s thoughts, and most of the gossip.', 'Enormouser'],
  balloon: ['Helium Handshake', 'Everyone you touch floats away. They seem fine about it.', 'Longer arms'],
};
export const SNACKS = {
  churros: ['Sugar Rush', 40, 'Triple speed. You can hear colours, mostly beige.'],
  'ice cream': ['Brain Freeze', 22, 'So cold that everyone else stops. The rides too.'],
  balloons: ['The Whole Bunch', 45, 'They sold you all of them. Hold Space to leave the ground.'],
  soda: ['Burp Jets', 45, 'Tap Space in mid-air, as often as manners allow.'],
  popcorn: ['Pigeon Army', 50, 'They work for you now. They dislike everybody else.'],
  hats: ['Hat Magnet', 60, 'Walk past people. Take their hats. Wear them all.'],
  nachos: ['Volcano Breath', 40, 'Extra hot. Please face away from the wooden rides.'],
  'bubble tea': ['Bubble Trouble', 45, 'You are inside the bubble. It is bouncy in here.'],
  pretzels: ['Too Much Pretzel', 40, 'You are now taller than the lamp posts.'],
  milkshakes: ['Shrink Shake', 40, 'You are now smaller than the milkshake.'],
};
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _v = V(), _s = V(), _e = new THREE.Euler();
const one = b => { const g = b.geoms(), k = Object.keys(g)[0]; return g[k]; };
export function flock(n) {
  const b = new Builder(); b.ball(.15, 0, 0, 0, 'matte', '#8c93a3', [.8, .8, 1.5], null, 10); b.ball(.09, 0, .12, .2, 'matte', '#5b7f78', null, null, 8); b.cone(.025, .09, 0, .11, .31, 'matte', '#e0a94a', [Math.PI / 2, 0, 0], 6); for (const s of [-1, 1]) { b.cube(.42, .015, .2, s * .27, .04, 0, 'matte', '#aab1c0'); b.cube(.12, .017, .19, s * .46, .04, 0, 'matte', '#4d5361'); b.ball(.018, s * .075, .14, .24, 'matte', '#e8541c', null, null, 5); } b.cube(.16, .015, .2, 0, .02, -.26, 'matte', '#5f6675');
  const m = patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .8, side: THREE.DoubleSide }), 'pigeon', { v: { begin_vertex: 'vec3 transformed=position;float wb=max(0.,abs(position.x)-.09);transformed.y+=wb*sin(uTime*24.+float(gl_InstanceID)*1.7)*1.1;' } });
  const im = new THREE.InstancedMesh(one(b), m, n); im.frustumCulled = false; im.castShadow = true; return im;
}
export const place = (im, i, p, yaw = 0, s = 1, rx = 0, rz = 0) => im.setMatrixAt(i, _m.compose(_v.copy(p), _q.setFromEuler(_e.set(rx, yaw, rz, 'YXZ')), _s.setScalar(s)));
export const bubble = r => new THREE.Mesh(new THREE.SphereGeometry(r, 40, 28), patch(new THREE.MeshPhysicalMaterial({ transparent: true, opacity: .2, roughness: .03, color: '#e9d2ff', iridescence: 1, iridescenceIOR: 1.6, envMapIntensity: 1.6, depthWrite: false }), 'bub', { v: { begin_vertex: 'vec3 transformed=position*(1.+.035*sin(uTime*5.+position.y*3.)+.02*sin(uTime*7.+position.x*4.));' }, f: { opaque_fragment: 'float rm=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);outgoingLight+=mix(vec3(.5,.9,1.),vec3(1.,.5,.9),rm)*rm*.7;diffuseColor.a=.12+rm*.6;\n#include <opaque_fragment>' } }));

const HATN = 60, PIG = 36, BUN = 26;
export class Powers {
  constructor(g) { this.g = g; this.perks = new Map(); this.snacks = new Map(); this.size = 1; this.hats = 0; this.jumps = 0; this.cool = 0; this.spin = 0; this.flip = 0; this.touchT = 0; this.head = 1; }
  attach(scene) {
    this.scene = scene; const mk = m => { m.visible = false; m.frustumCulled = false; scene.add(m); return m; };
    this.birds = mk(flock(PIG)); this.bub = mk(bubble(1)); const h = new Builder(); h.cyl(.23, .235, .02, 0, .01, 0, 'matte', '#fff', null, 22); h.lathe([[.12, .01], [.118, .1], [.09, .15], [0, .155]], 'matte', '#fff', null, 18); h.torus(.12, .015, 0, .035, 0, 'matte', '#777', [Math.PI / 2, 0, 0], 20);
    this.pile = mk(new THREE.InstancedMesh(one(h), patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .8 }), 'hats'), HATN)); const C = ['#d8b26a', '#c9302b', '#2b63b5', '#2f8a5b', '#f0eee6', '#7b4fa3', '#e9ae2d']; for (let i = 0; i < HATN; i++) this.pile.setColorAt(i, new THREE.Color(C[(i * 5) % 7]));
    const b = new Builder(); b.ball(.24, 0, 0, 0, 'matte', '#fff', [1, 1.2, 1], null, 14); b.cone(.04, .07, 0, -.31, 0, 'matte', '#fff'); this.bun = mk(new THREE.InstancedMesh(one(b), patch(new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .3, clearcoat: 1 }), 'bunch'), BUN)); for (let i = 0; i < BUN; i++) this.bun.setColorAt(i, new THREE.Color(['#e23b36', '#2f77d8', '#f4c02c', '#40b06a', '#f07fb0', '#8a55c9'][i % 6]));
    const s = []; for (let i = 0; i < BUN; i++) s.push(0, 0, 0, 0, 0, 0); this.str = mk(new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(s, 3)), new THREE.LineBasicMaterial({ color: '#e8e4da' }))); this.meshes = [this.birds, this.bub, this.pile, this.bun, this.str];
  }
  lv(k) { return this.perks.get(k) || 0; } on(k) { return this.snacks.has(k); }
  get frozen() { return this.on('ice cream') && this.g.mode === 'walk'; }
  ride(kind) { const n = Math.min(3, this.lv(kind) + 1), was = this.lv(kind); this.perks.set(kind, n); const [name, line, more] = PERKS[kind]; this.g.card(n > was ? (n > 1 ? `Upgrade, level ${n}` : 'Upgrade') : 'Fully upgraded', name, n > 1 && n > was ? `${more}. Medically speaking, stop.` : n === was ? 'There is no more of this to give you.' : line); }
  eat(what) { const [name, t, line] = SNACKS[what]; if (what === 'pretzels') this.snacks.delete('milkshakes'); if (what === 'milkshakes') this.snacks.delete('pretzels'); this.snacks.set(what, t); if (what === 'hats') this.hats = Math.max(this.hats, 3); this.g.card(`Power-up, ${t} seconds`, name, line); }
  // ---- numbers the walking code asks for
  speed() { return (1 + .6 * this.lv('hyper')) * (this.on('churros') ? 3 : 1) * (this.lv('flume') ? 1.25 : 1) * Math.pow(this.size, .55); }
  grip() { return this.lv('flume') ? 2.6 / this.lv('flume') : 9; }
  leap() { return (1 + .75 * this.lv('tower')) * Math.pow(this.size, .3); }
  jump(p, ground) { // returns true if it handled the key in mid-air
    const g = this.g; if (ground) { this.jumps = 0; return false; }
    if (this.on('soda')) { p.vy = Math.max(p.vy, 0) * .3 + 7; this.burp(); return true; } if (this.jumps < this.lv('looper')) { this.jumps++; p.vy = 5.4 * this.leap(); this.flip = TAU; g.audio.hit(900, .3, .2, 'bandpass', 2, 2600); return true; } return false;
  }
  burp() { const g = this.g, a = g.audio, p = g.pl; if (a.ctx) { const t = a.ctx.currentTime, f = 70 + Math.random() * 50; a.tone(f * 1.5, t, .45, .22, 'sawtooth', a.rev, f * .6); a.tone(f * 1.57, t, .4, .14, 'square', a.out, f * .7); } g.fx.emit(26, { p: V(p.x, p.y + .3, p.z), speed: 2, v: V(0, -5, 0), life: .7, size: .25, grow: .4, g: -2, color: ['#c98a4a', '#ffe9c8', '#fff'], alpha: .7 }); }
  fire() { const g = this.g, p = g.pl, n = this.lv('ship'); if (!n || g.mode !== 'walk' || g.busy) return; if (this.cool > 0) return g.toast('The cannon is still warm.', 1200); this.cool = 2.2; const y = g.look.yaw, v = 15 + n * 6; p.vx = Math.sin(y) * v; p.vz = Math.cos(y) * v; p.vy = 7 + n * 2.5; p.y += .3; p.yaw = y; g.audio.boom(.7); g.audio.scream(.12, 1); g.shake = .8; g.fx.smoke(V(p.x, p.y + .4, p.z), 34, 1.4, ['#f2efe8', '#8d877e']); g.fx.sparks(V(p.x, p.y + .5, p.z), 40); this.near(5, w => this.fling(w, p, 5)); }
  near(r, f) { const p = this.g.pl; for (const w of this.g.crowd.walkers) { const d = Math.hypot(w.x - p.x, w.z - p.z); if (d < r && !(w.y > 1.5)) f(w, d); } }
  fling(w, p, k) { if (w.y > .1) return; const dx = w.x - p.x, dz = w.z - p.z, d = Math.hypot(dx, dz) || 1; w.vx = dx / d * k * .8; w.vz = dz / d * k * .8; w.vy = k * (.8 + Math.random() * .5); w.rs = (Math.random() - .5) * 14; w.y = .05; }
  land(v) { const g = this.g, p = g.pl, n = this.lv('wood'); if (n && v > 3) { const r = 3 + n * 3; g.audio.boom(.35); g.shake = .5 + n * .2; g.fx.emit(40, { p: V(p.x, p.y + .15, p.z), speed: 6 + n * 2, life: .8, size: .7, grow: 1.6, g: 1, drag: 2, color: ['#cbb491', '#a08a70'], alpha: .5 }); this.near(r, w => this.fling(w, p, 5 + n * 2)); if (Math.random() < .5) g.audio.scream(.08, 2); } if (this.size > 2.2 && v > 2) g.shake = Math.max(g.shake, .7); if (this.on('bubble tea') && v > 1.2) { p.vy = Math.min(9, v * .82 + 1.2); g.audio.hit(500, .16, .3, 'bandpass', 4, 1100); return true; } return false; }
  update(dt) {
    const g = this.g, p = g.pl, F = g.fx, W = g.crowd.walkers; let gone = false; for (const [k, t] of this.snacks) { const n = t - dt; if (n <= 0) { this.snacks.delete(k); gone = k; } else this.snacks.set(k, n); } if (gone) { g.audio.pop(); g.toast(`${SNACKS[gone][0]} has worn off. ${gone === 'hats' ? 'The hats left as a group.' : 'You feel ordinary.'}`, 2600); if (gone === 'hats') { F.emit(120, { p: V(p.x, p.y + 2 * this.size, p.z), speed: 6, v: V(0, 5, 0), life: 2, size: .3, g: 7, color: ['#d8b26a', '#c9302b', '#2b63b5', '#e9ae2d'] }); this.hats = 0; } }
    this.cool -= dt; const S = (1 + .45 * this.lv('ferris')) * (this.on('pretzels') ? 3.4 : this.on('milkshakes') ? .24 : 1); this.size = damp(this.size, S, 3.5, dt); this.head = damp(this.head, 1 + .95 * this.lv('pendulum'), 3, dt); g.crowd.uHead.value = this.head; this.flip = Math.max(0, this.flip - dt * 11);
    const at = V(p.x, p.y, p.z), sp = p.speed, moving = sp > 1, s = this.size;
    if (moving && this.lv('hyper') && sp > 5.5 && p.y < g.gy + .3) F.emit(2, { p: at.clone().add(V(0, .12, 0)), speed: .7, life: .7, size: .28 * s, grow: .2, g: -2.5, color: ['#ff9a3c', '#ff5a1c', '#ffe09a'], hdr: 4, add: 1, spread: .3 });
    if (this.on('churros')) { F.emit(2, { p: at.clone().add(V(0, 1 * s, 0)), speed: 1, life: .8, size: .1, g: 2, color: ['#ffd0e8', '#fff', '#ffe28a'], hdr: 2, add: 1, spread: 1 }); g.shake = Math.max(g.shake, .06); }
    if (this.lv('flume') && moving) F.emit(1, { p: at.clone().add(V(0, .1, 0)), speed: 1.2, v: V(0, 1.4, 0), life: .5, size: .13, g: 8, color: '#dff3fa', alpha: .7, spread: .5 });
    const cu = this.lv('cups'); if (cu && moving) { this.spin += dt * (9 + cu * 5); F.emit(1, { p: at.clone().add(V(Math.sin(this.spin) * 1.1, .2 + Math.random(), Math.cos(this.spin) * 1.1)), speed: .4, v: V(Math.cos(this.spin) * 3, .6, -Math.sin(this.spin) * 3), life: .7, size: .4, grow: .6, g: -1, color: '#d8c9ae', alpha: .3 }); this.near(1.1 + cu * .8, w => this.fling(w, p, 5)); } else this.spin = damp(this.spin % TAU, 0, 5, dt);
    const he = this.lv('balloon'); if (he) this.near(.8 + he * .7, w => { if (!w.flo) { w.flo = 1; g.audio.hit(1500, .3, .12, 'bandpass', 5, 2600); } });
    if (this.size > 2.2) this.near(1.4, w => this.fling(w, p, 7));
    if (this.on('nachos')) { const y = g.look.yaw, d = V(Math.sin(y), .05, Math.cos(y)), m = V(p.x, p.y + 1.6 * s, p.z).addScaledVector(d, .3 * s); F.emit(7, { p: m, speed: 1.3, v: d.clone().multiplyScalar(11), life: .65, size: .35 * Math.sqrt(s), grow: 1.5, g: -2, drag: 1.2, color: ['#ff9a3c', '#ff5a1c', '#ffe09a'], hdr: 4, add: 1 }); if (Math.random() < dt * 7) g.audio.hit(700, .3, .14, 'lowpass', 1, 200); this.near(9, w => { if (((w.x - p.x) * d.x + (w.z - p.z) * d.z) > 0) w.flee = 2.5; }); }
    if (this.on('bubble tea')) this.near(1.3 * s + .4, w => this.fling(w, p, 5));
    // followers
    const cap = this.lv('carousel') * 8; let n = 0; for (const w of W) { const d = Math.hypot(w.x - p.x, w.z - p.z); w.fol = cap && n < cap && d < (w.fol ? 26 : 9) && !w.flo ? ++n : 0; }
    // hats
    if (this.on('hats')) this.near(2.2, w => { if (!w.robbed && this.hats < HATN) { w.robbed = 1; this.hats++; const L = g.crowd.look; if (L.getX(w.i) > 2) { L.setX(w.i, 1); L.needsUpdate = true; } g.audio.pop(); } });
    this.draw(dt);
  }
  draw(dt) {
    const g = this.g, p = g.pl, s = this.size, walk = g.mode === 'walk', t = g.time; const show = (m, v) => { m.visible = !!v && walk; return m.visible; }, y = p.yaw;
    if (show(this.bub, this.on('bubble tea'))) { this.bub.scale.setScalar(1.3 * s); this.bub.position.set(p.x, p.y + 1.02 * s, p.z); }
    if (show(this.pile, this.hats && this.on('hats') && g.view)) { const base = 1.5 + .3 * this.head; for (let i = 0; i < this.hats; i++) { const k = i * i * .0011, a = t * 1.7, sw = Math.min(1.4, p.speed * .02 + .12); place(this.pile, i, V(p.x - Math.sin(y) * k * p.speed * .35 + Math.sin(a) * k * sw * 1.5, p.y + (base + i * .125) * s, p.z - Math.cos(y) * k * p.speed * .35 + Math.cos(a * .8) * k * sw * 1.5), i * 1.3, s * (i ? 1 : 1.1), 0, Math.sin(a - i * .15) * .012 * i); } this.pile.count = this.hats; this.pile.instanceMatrix.needsUpdate = true; }
    if (show(this.bun, this.on('balloons'))) { this.str.visible = true; const P = this.str.geometry.attributes.position; for (let i = 0; i < BUN; i++) { const a = i * 2.4, r = Math.sqrt(i / BUN) * 1.05, o = V(p.x + Math.cos(a) * r - Math.sin(y) * p.speed * .05 + Math.sin(t * 1.2 + i) * .05, p.y + 1.9 * s + 1.5 + (1 - r * r) * .7 + Math.sin(t + i * 2) * .05, p.z + Math.sin(a) * r - Math.cos(y) * p.speed * .05); place(this.bun, i, o, 0, 1); P.setXYZ(i * 2, o.x, o.y - .3, o.z); P.setXYZ(i * 2 + 1, p.hand.x, p.hand.y, p.hand.z); } P.needsUpdate = this.bun.instanceMatrix.needsUpdate = true; } else this.str.visible = false;
    if (show(this.birds, this.on('popcorn'))) { const B = this.bd ??= Array.from({ length: PIG }, (_, i) => ({ p: V(p.x, 6 + i * .2, p.z), v: V(), t: null, c: i * .2 })); B.forEach((b, i) => { b.c -= dt; if (b.c < 0) { b.c = 2 + Math.random() * 3; const c = g.crowd.walkers.filter(w => Math.hypot(w.x - p.x, w.z - p.z) < 20 && !w.flo); b.t = i % 3 === 0 && c.length ? c[Math.floor(Math.random() * c.length)] : null; } const a = t * (1.1 + (i % 5) * .12) + i * 2.4, R = .8 + (i % 6) * .24, q = b.t ? _v.set(b.t.x, 1.9, b.t.z) : _v.set(p.x + Math.sin(a) * R, p.y + 2.1 * s + (i % 7) * .2, p.z + Math.cos(a) * R); const d = q.clone().sub(b.p); if (b.t && d.length() < .9) { b.t.flee = 4; b.t = null; g.audio.hit(1300, .08, .1, 'bandpass', 3); } b.v.addScaledVector(d, dt * 9); b.v.multiplyScalar(Math.exp(-dt * 2.6)); if (b.v.length() > 16) b.v.setLength(16); if (d.length() > 40) b.p.copy(q); b.p.addScaledVector(b.v, dt); place(this.birds, i, b.p, Math.atan2(b.v.x, b.v.z), .8, -b.v.y * .05); }); this.birds.instanceMatrix.needsUpdate = true; } else this.bd = null;
  }
  hide() { this.meshes?.forEach(m => m.visible = false); }
  list() { return [...[...this.snacks].map(([k, t]) => [SNACKS[k][0], Math.ceil(t) + ' s', 1]), ...[...this.perks].map(([k, n]) => [PERKS[k][0], n > 1 ? 'level ' + n : '', 0])]; }
}
