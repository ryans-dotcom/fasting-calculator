// Free flight: no marks, no clock. Lost post, landmarks, club badges and company.
import * as THREE from '../vendor/three.module.min.js';
import { SIGHTS, DRIFTS, RUNWAYS } from './layout.js';
import { Shade } from './player.js';
import { Tour } from './brain.js';
import { GLIDERS } from './lessons.js';

const V3 = THREE.Vector3, v = new V3();

/** Thirty letters the wind has had. [x, z, height or {altitude}, what it says] */
export const POST = [
  [-548, 905, 34, 'To the club: “Your sign says NO LOW FLYING. It has been hit twice.”'],
  [640, 1640, 16, 'To the harbour master: “Kindly return my anchor. You know which boat.”'],
  [-170, 330, 52, 'To Aunt Two, from Aunt Three: “Stop turning so loudly.”'],
  [1255, 850, 50, 'To the keeper: “Dear sir, your light is on. Regards, everyone.”'],
  [330, 560, 22, 'To a sheep. It is mostly drawings of grass.'],
  [-1290, 2230, 34, 'A postcard of this exact island. On the back: “I am here.”'],
  [1650, 1880, 30, 'Half a treasure map. The half without the cross.'],
  [2020, 2660, 14, 'One halfpenny, taped to a card: “We are now square.”'],
  [2760, 2720, 150, 'To floor 31: “Your plant is waving at us again. Floor 30.”'],
  [3215, 3230, 118, 'To the wheel: “You go round and round. We admire the commitment.”'],
  [2480, 3260, 70, 'A bus timetable, corrected in red pen by someone who has waited.'],
  [420, 3900, 12, 'To the lagoon: “We counted your fish. There are some.”'],
  [1500, 4100, 24, 'An invitation to a picnic. The picnic was in the spring.'],
  [-2330, 3080, 62, 'To the Moonhouse: “One of your roofs is on Tuesday.”'],
  [-2090, 3760, 34, 'A paper lantern pattern. Step nine is missing, and so is the thumb.'],
  [-2800, 2900, 60, 'A pressed flower, and the words “told you so”.'],
  [-3340, 200, 30, 'To the echo: “Hello.” Underneath, in the same hand: “Hello.”'],
  [-3820, 424, 32, 'A recipe for scones, weighted with a very old scone.'],
  [-3820, -70, 30, 'To the picnic: “Is there still room?” Reply: “Bring jam.”'],
  [-3850, 2050, 70, 'A receipt for 200 metres of rope and one apology.'],
  [-4450, -1500, 80, 'To whoever lives here: “Sorry, we thought it was a whale.”'],
  [-640, -2170, 40, 'To Mittens: “Found: one mitten. It has started answering to Gerald.”'],
  [-1560, -2450, 14, 'The rules of curling, with every rule crossed out except “sweep”.'],
  [-1010, -3010, 62, 'To the astronomer: “The bright one is a lamp. We live here.”'],
  [-1670, -3080, 70, 'Half a snowman joke. The rest has melted.'],
  [620, -4330, 90, 'A gull has signed for this parcel. Eleven times.'],
  [3050, -700, 170, 'To the volcano: “We are roasting chestnuts on Saturday. Do nothing.”'],
  [2560, -1330, 30, 'A towel reservation slip, dated well before towels.'],
  [1020, -2700, { y: 505 }, 'To anyone under the Orchard: “Sorry about the apples.”'],
  [1010, -2930, { y: 745 }, 'To the ground: “It is lovely up here. Send slugs? No. Send no slugs.”'],
];
export const BADGES = [
  { id: 'whale', name: 'Stowaway', how: 'Land on Marigold, the sky whale' }, { id: 'spire', name: 'High Tea', how: 'Land on the roof of Tallow Tower' }, { id: 'orchard', name: 'Windfall', how: 'Land on a floating island' }, { id: 'needle', name: 'Thread', how: 'Fly through the Needle’s Eye' }, { id: 'bridge', name: 'Toll Dodger', how: 'Fly under Halfpenny Bridge' }, { id: 'skim', name: 'Damp Socks', how: 'Fly 800 metres less than 4 metres above the sea' },
  { id: 'high', name: 'Thin Air', how: 'Climb to 1,500 metres' }, { id: 'loop', name: 'Over the Top', how: 'Loop the loop' }, { id: 'lava', name: 'Hot Foot', how: 'Land in the volcano. Do not plan to' }, { id: 'aurora', name: 'Stayed Up Late', how: 'See the northern lights over Frostmantle' }, { id: 'storm', name: 'Lightning Rod', how: 'Spend a minute aloft in a thunderstorm' }, { id: 'feather', name: 'Leaf', how: 'Make a landing so soft nobody notices' },
  { id: 'six', name: 'Full Hangar', how: 'Fly all six aircraft' }, { id: 'wing', name: 'Good Company', how: 'Fly within 40 metres of a friend for ten seconds' }, { id: 'sights', name: 'Seen It All', how: 'Find all 22 landmarks' }, { id: 'post', name: 'Second Post', how: 'Find all 30 letters' },
];
export const STARTS = [
  { id: 'field', name: 'Pellin Field', runway: 'pellin' }, { id: 'mills', name: 'The Three Aunts', at: [-210, 420, { y: 230 }], to: [-480, 800] }, { id: 'harbour', name: 'Pellin Harbour', at: [820, 1900, 90], to: [500, 1500] }, { id: 'ember', name: 'Emberhorn', at: [2380, -160, { y: 480 }], to: [3050, -700] }, { id: 'frost', name: 'Frostmantle', at: [-1000, -3330, { y: 860 }], to: [-1560, -2450] }, { id: 'rusk', name: 'Rusk Canyon', at: [-4900, -420, 170], to: [-4240, 60] }, { id: 'glass', name: 'Glassport', at: [2100, 3500, 190], to: [2760, 2790] }, { id: 'lantern', name: 'Lanternmere', at: [-2700, 2640, { y: 360 }], to: [-2330, 3080] }, { id: 'sky', name: 'Floating islands', at: [1700, -2100, { y: 640 }], to: [1020, -2700] }, { id: 'whale', name: 'Above Marigold', whale: true },
];
const RW = Object.fromEntries(RUNWAYS.map((r) => [r.id, r]));
const TOURS = [
  { look: { craft: 'puddle', pilot: 'fitch', paint: 'lagoon', smoke: 'white' }, name: 'Fitch', sp: 36, pts: [[-700, 700, 130], [200, 300, 150], [1100, 700, 110], [1300, 1600, 70], [700, 2200, 60], [-300, 2000, 80], [-1200, 1500, 110]] },
  { look: { craft: 'damsel', pilot: 'pim', paint: 'rose', smoke: 'rose' }, name: 'Pim', sp: 20, pts: [[300, 1300, 40], [500, 900, 45], [300, 500, 40], [-100, 300, 60], [-400, 600, 45], [-200, 1050, 40]] },
  { look: { craft: 'puddle', pilot: 'barnaby', paint: 'butter', smoke: 'butter' }, name: 'Barnaby', sp: 40, pts: [[2300, 2300, 190], [3300, 2500, 210], [3700, 3300, 180], [2900, 3800, 160], [2000, 3400, 150], [1300, 3000, 90]] },
  { look: { craft: 'bellows', pilot: 'tuck', paint: 'moss', smoke: 'white' }, name: 'Tuck', sp: 13, pts: [[2700, -300, 230], [3200, -200, 260], [3500, -700, 280], [3200, -1200, 260], [2700, -1100, 230]] },
];

export class Free {
  constructor(game, { start = 'field', hour = 10, weather = 'fair', drift = true } = {}) {
    this.game = game; this.w = game.world; this.kind = 'free'; this.drift = drift; this.say = game.say.bind(game); const a = this.w.atmos; a.veer = 0.0011; a.windDir = 2.2; a.setWeather(weather, true); a.hour = hour; a.update(0, this.w.life.sky.position); game.props.clear(); game.shots.clear(); game.shots.onAir = game.shots.onLand = null; this.shot = null;
    const S = game.save, got = new Set(S.post); this.letters = POST.map((p, i) => { if (got.has(i)) return null; const g = Math.max(0, this.w.terrain.at(p[0], p[1])), y = typeof p[2] === 'object' ? p[2].y : g + p[2], top = this.w.solids.floor(p[0], p[1], y + 30); return Object.assign(game.props.letter({ x: p[0], y: Math.max(y, top + 6), z: p[1] }), { i }); }).filter(Boolean);
    this.tours = game.net?.on ? [] : TOURS.map((t, i) => { const s = new Shade(this.w, t.look); return Object.assign(new Tour(this.w, s, t.pts, t.sp, i * 0.23), { name: t.name }); }); this.start = start; this.st = game.players.map(() => ({ skim: 0, storm: 0, wing: 0, score: 0, combo: 0, comboT: 0, prev: new V3() })); game.players.forEach((P, i) => this.place(P, start, i)); this.t = 0; S.flown = [...new Set([...S.flown, ...game.players.map((P) => P.look.craft)])]; if (S.flown.length >= 6) this.badge('six'); game.keep();
  }
  place(P, id, i = 0) {
    const s = STARTS.find((q) => q.id === id) || STARTS[0], f = P.flight, net = this.game.net, side = net?.on ? [...net.peers.values()].filter((q) => q.data.u < net.me.u).length : i; let o; if (s.runway && f.kind !== 'gadabout' && f.kind !== 'bellows') { const r = RW[s.runway], d = -210 + side * 26, q = side * 7 * (side % 2 ? 1 : -1); o = { x: r.x + Math.sin(r.rot) * d + Math.cos(r.rot) * q, y: r.h + 3, z: r.z - Math.cos(r.rot) * d + Math.sin(r.rot) * q, heading: r.rot, ground: true }; }
    else if (s.whale) { const m = this.w.life.sky.position, hd = Math.atan2(this.w.life.skyV.x, -this.w.life.skyV.z) || 0; o = { x: m.x - Math.sin(hd) * 210 - Math.cos(hd) * (112 + side * 14), y: m.y + 34, z: m.z + Math.cos(hd) * 210 - Math.sin(hd) * (112 + side * 14), heading: hd + 0.12 }; } else { const at = s.at || [-700, 760, { y: 260 }], to = s.to || [-640, 1080], g = Math.max(0, this.w.terrain.at(at[0], at[1])), y = typeof at[2] === 'object' ? at[2].y : g + at[2], h = Math.atan2(to[0] - at[0], -(to[1] - at[1])); o = { x: at[0] + Math.cos(h) * side * 18, y: y + (f.kind === 'gadabout' ? 380 : 0), z: at[1] + Math.sin(h) * side * 18, heading: h }; } P.spawn(o); P.home = o; this.st[i]?.prev.copy(P.flight.pos);
  }
  badge(id) { const S = this.game.save; if (S.badges.includes(id)) return; S.badges.push(id); const b = BADGES.find((q) => q.id === id); this.game.keep(); this.game.card('Club badge', b.name, b.how); this.game.cue('fanfare'); }

  step(dt) {
    this.t += dt; const g = this.game, S = g.save, a = this.w.atmos; if (this.drift) a.hour = (a.hour + dt / 150) % 24; for (const t of this.tours) t.update(dt, this.t);
    g.players.forEach((P, i) => {
      const f = P.flight, s = this.st[i], p = f.pos; if (f.crashed) { if (f.crashT > 2.6) this.again(P); return; } if (f.rested && GLIDERS[f.kind] && g.input.state[P.slot].power > 0.5) { this.again(P); g.cue('whoosh'); return; }
      for (const L of [...this.letters]) if (L.touch(p, P.look.craft === 'marrow' ? 5 : 2.5)) { this.letters.splice(this.letters.indexOf(L), 1); S.post.push(L.i); g.keep(); this.w.fx.spark(L.x, L.y, L.z, 0xfff0c0, 24, 9); g.props.remove(L); g.cue('find'); g.card(`Letter ${S.post.length} of ${POST.length}`, '', POST[L.i][3]); const n = S.post.length; if (n === 10) this.unlock('Confetti smoke is in the hangar.'); if (n === 20) this.unlock('Rainbow smoke is in the hangar.'); if (n === POST.length) { this.badge('post'); this.unlock('The gold paint is in the hangar. Tell no one.'); } }
      if ((this.t * 4 + i) % 1 < dt * 4) for (const q of SIGHTS) if (!S.sights.includes(q.id) && Math.hypot(p.x - q.x, p.z - q.z) < q.r && Math.abs(p.y - q.y) < q.r) { S.sights.push(q.id); g.keep(); g.cue('find'); g.card(`Landmark ${S.sights.length} of ${SIGHTS.length}`, q.name, q.note); if (S.sights.length === SIGHTS.length) this.badge('sights'); }
      if (f.airspeed > 11 && !f.ground && f.surf.kind === 'water' && f.agl < 4) { s.skim += f.airspeed * dt; if (s.skim > 800) this.badge('skim'); } else if (f.agl > 7 || f.ground) s.skim = 0; if (p.y > 1500) this.badge('high'); if (a.weather.bolt && !f.ground && (s.storm += dt) > 60) this.badge('storm'); if (a.isNight && this.w.atmos.weather.grey < 0.3 && Math.hypot(p.x + 1350, p.z + 3080) < 1500 && p.y > 200) this.badge('aurora');
      if (cross(s.prev, p, -3820, 424, 0.85, -0.53, 46) && p.y > 40 && p.y < 96) this.badge('needle'); if (s.prev.x > 1690 && s.prev.x < 2360 && (s.prev.z - 2660) * (p.z - 2660) < 0 && p.y < 28) this.badge('bridge'); for (const q of [...g.friends().map((o) => o.p), ...g.players.filter((o) => o !== P).map((o) => o.flight.pos)]) if (q.distanceTo(p) < 40) { s.wing += dt; if (s.wing > 10) this.badge('wing'); } s.comboT -= dt; if (s.comboT <= 0 && s.combo) s.combo = 0; s.prev.copy(p);
    });
  }
  unlock(t) { setTimeout(() => this.say(t, 6), 3500); }
  event(e, P) {
    const f = P.flight, s = this.st[this.game.players.indexOf(P)]; if (e.type === 'crash') { if (e.why === 'lava') this.badge('lava'); return; }
    if (e.type === 'stunt') { s.combo++; s.comboT = 5; const pts = e.pts * s.combo; s.score += pts; this.game.toastTo(P, e.name + (s.combo > 1 ? ` ×${s.combo}` : ''), `+${pts}`); this.game.cue('stunt'); if (/oop/.test(e.name)) this.badge('loop'); }
    if (e.type === 'touch') { this.game.cue(e.surface === 'water' ? 'splash' : e.soft > 0.6 ? 'soft' : 'thud'); s.touch = e; }
    if (e.type === 'rest') { if (e.surface === 'whale') { this.badge('whale'); this.game.cue('whale'); this.say('Marigold has noticed you. She is being polite about it.', 5); } const t = this.w.isles.spireTop; if (e.surface === 'pad' && Math.hypot(e.x - t[0], e.z - t[2]) < 18 && e.y > 200) this.badge('spire'); if (DRIFTS.some((d) => Math.hypot(e.x - d.x, e.z - d.z) < d.r && Math.abs(e.y - d.y) < 8)) this.badge('orchard'); if (s.touch && s.touch.soft > 0.93 && f.kind !== 'marrow' && f.kind !== 'damsel') { this.game.toastTo(P, 'Feather landing'); this.badge('feather'); } if (GLIDERS[f.kind]) this.say(`Stay as long as you like. ${{ touch: 'Hold the big button', pad: 'Hold RT' }[this.game.input.device] || (P.slot ? 'Hold /' : 'Hold Space')} and a helpful gust will take you back up.`, 6); P.home = { x: e.x, y: e.y + 1, z: e.z, heading: f.headingNow, ground: e.surface !== 'whale' }; }
  }
  again(P) { const f = P.flight, g = Math.max(0, this.w.terrain.at(f.pos.x, f.pos.z)); if (f.kind === 'kettle' || f.kind === 'damsel') P.spawn({ x: f.pos.x, y: g + 40, z: f.pos.z, heading: f.headingNow }); else { const up = f.kind === 'gadabout' ? 700 : f.kind === 'bellows' ? 260 : 110; P.spawn({ x: f.pos.x, y: Math.max(g, 0) + up, z: f.pos.z, heading: f.headingNow }); } this.st[this.game.players.indexOf(P)].prev.copy(P.flight.pos); }
  act() { return false; }
  tags() { return this.tours.map((t) => ({ p: t.shade.pos, name: t.name })); }
  hud(P) { const s = this.st[this.game.players.indexOf(P)]; const m = []; let b = null, B = 420; for (const L of this.letters) { const d = v.set(L.x, L.y, L.z).distanceTo(P.pos); if (d < B) { B = d; b = L; } } if (b) m.push({ p: b.o.position, next: false, dot: true }); return { markers: m, title: '', line: '', board: s?.score ? [`Style ${s.score}`] : null }; }
  dispose() { this.tours.forEach((t) => t.shade.dispose()); this.game.props.clear(); this.game.shots.clear(); }
}
function cross(a, b, x, z, nx, nz, r) { const u = (a.x - x) * nx + (a.z - z) * nz, w = (b.x - x) * nx + (b.z - z) * nz; if (u * w > 0) return false; return Math.hypot(b.x - x, b.z - z) < r; }
