// The club's members. None of them were ever meant to leave the ground.
import * as THREE from '../vendor/three.module.min.js';
import { Geo } from './geo.js';
import { TAU, lerp, clamp } from './math.js';

export const PILOTS = {
  juno: { name: 'Juno', kind: 'Otter', blurb: 'Steady paws and no bad habits. Handles everything well.', weight: 1.0, agile: 1.0, nerve: 1.0, fur: 0x8a5d3b, face: 0xe3c9a2, coat: 0x2f7d7a, scarf: 0xff6a42 },
  pim: { name: 'Pim', kind: 'Field mouse', blurb: 'Weighs less than lunch. Floats well, gusts badly.', weight: 0.86, agile: 1.14, nerve: 0.88, fur: 0xb39a7e, face: 0xf0e2cf, coat: 0xf2b63c, scarf: 0x3b5d8c },
  tuck: { name: 'Tuck', kind: 'Tortoise', blurb: 'Heavy, unhurried, impossible to rattle.', weight: 1.16, agile: 0.88, nerve: 1.2, fur: 0x87a35c, face: 0xb7c98a, coat: 0x9a5b3a, scarf: 0xf2b63c },
  roz: { name: 'Roz', kind: 'Capybara', blurb: 'So calm the turbulence apologises.', weight: 1.12, agile: 0.94, nerve: 1.15, fur: 0xa87448, face: 0xc49463, coat: 0x6b4a7d, scarf: 0x7fd0c0 },
  fitch: { name: 'Fitch', kind: 'Fox', blurb: 'Quick hands, quicker excuses.', weight: 0.94, agile: 1.1, nerve: 0.94, fur: 0xe07b34, face: 0xfff3e2, coat: 0x3d4c5e, scarf: 0xe0463c },
  barnaby: { name: 'Barnaby', kind: 'Goat', blurb: 'Raised on cliffs. Regards wind as a suggestion.', weight: 1.05, agile: 1.02, nerve: 1.1, fur: 0xf2ede2, face: 0xd9cdb8, coat: 0xc4573a, scarf: 0x2f7d7a },
};

const POSE = {
  sit: { hip: [0, 0, 0.05], tilt: 0.05, knee: [0.2, 0.06, -0.5], foot: [0.2, -0.36, -0.68], hand: [0.17, 0.3, -0.42] },
  recline: { hip: [0, 0, 0.05], tilt: 0.3, knee: [0.18, 0.1, -0.46], foot: [0.18, -0.02, -0.92], hand: [0.46, 0.98, 0.02] },
  hang: { hip: [0, 0, 0], tilt: -0.02, knee: [0.17, -0.38, -0.08], foot: [0.18, -0.78, 0.04], hand: [0.46, 0.16, -0.32] },
  stand: { hip: [0, 0, 0], tilt: 0, knee: [0.16, -0.36, -0.04], foot: [0.17, -0.74, -0.02], hand: [0.52, 0.66, -0.16] },
  ride: { hip: [0, 0, 0.05], tilt: -0.32, knee: [0.32, -0.16, -0.3], foot: [0.3, -0.5, -0.02], hand: [0.28, 0.2, -0.6] },
  prone: { hip: [0, 0, 0.1], tilt: -1.5, knee: [0.3, -0.02, 0.55], foot: [0.48, 0, 1], hand: [0.92, 0.06, -0.24] },
};

function head(g, id, P) {
  const F = P.fur, S = P.face, eye = (x, y, z, r = 0.052) => { for (const s of [-1, 1]) { g.fx(7).colour(0x1c1a1c).sphere(r, s * x, y, z, 9, 7); g.fx(5).colour(0xffffff).sphere(r * 0.32, s * x + 0.018, y + 0.02, z - r * 0.8, 5, 4).fx(0); } };
  if (id === 'pim') { g.colour(F).sphere(0.33, 0, 0.3, 0, 16, 12, 1, 0.95, 1.02); g.colour(S).sphere(0.18, 0, 0.21, -0.24, 12, 9, 0.9, 0.78, 1.2); g.colour(0xe58b95).sphere(0.05, 0, 0.26, -0.46, 8, 6); for (const s of [-1, 1]) { g.colour(F).sphere(0.23, s * 0.31, 0.62, 0.05, 14, 10, 1, 1, 0.3); g.colour(0xf0b3b0).sphere(0.17, s * 0.31, 0.62, 0, 12, 8, 1, 1, 0.24); } eye(0.14, 0.36, -0.28, 0.056); }
  if (id === 'juno') { g.colour(F).sphere(0.34, 0, 0.3, 0, 16, 12, 1.05, 0.9, 1); g.colour(S).sphere(0.2, 0, 0.2, -0.2, 12, 9, 1.12, 0.78, 1.0); g.colour(0x3b2a22).sphere(0.07, 0, 0.28, -0.4, 9, 6, 1.3, 0.8, 0.8); for (const s of [-1, 1]) g.colour(F, 0.8).sphere(0.09, s * 0.3, 0.5, 0.06, 9, 7, 1, 1, 0.6); eye(0.15, 0.38, -0.27, 0.05); }
  if (id === 'tuck') { g.colour(F).sphere(0.3, 0, 0.3, -0.02, 16, 12, 0.96, 1, 1.1); g.colour(S).sphere(0.22, 0, 0.2, -0.17, 12, 9, 1, 0.72, 1.05); g.colour(F, 0.7); for (const s of [-1, 1]) g.sphere(0.02, s * 0.06, 0.26, -0.39, 5, 4); g.colour(F, 0.62).tube([[-0.17, 0.14, -0.26], [0, 0.11, -0.385], [0.17, 0.14, -0.26]], 0.012, 5); eye(0.16, 0.38, -0.25, 0.054); g.colour(F, 0.85); for (const s of [-1, 1]) g.sphere(0.075, s * 0.165, 0.43, -0.23, 8, 5, 1, 0.5, 1); }
  if (id === 'roz') { g.colour(F).sphere(0.32, 0, 0.32, 0.04, 16, 12, 0.98, 0.95, 1); g.colour(S).sphere(0.25, 0, 0.24, -0.22, 14, 10, 0.92, 0.86, 1.0); g.colour(0x4a3226).sphere(0.13, 0, 0.3, -0.41, 10, 7, 1.1, 0.62, 0.55); for (const s of [-1, 1]) { g.colour(0x2a1c16).sphere(0.024, s * 0.055, 0.31, -0.475, 5, 4); g.colour(F, 0.72).sphere(0.08, s * 0.23, 0.6, 0.08, 8, 6, 0.8, 1.1, 0.6); } eye(0.21, 0.42, -0.16, 0.045); }
  if (id === 'fitch') { g.colour(F).sphere(0.33, 0, 0.3, 0, 16, 12, 1.05, 0.92, 0.95); g.colour(S).sphere(0.17, 0.16, 0.18, -0.16, 10, 8, 1, 0.9, 0.9).sphere(0.17, -0.16, 0.18, -0.16, 10, 8, 1, 0.9, 0.9); g.colour(F).cyl(0.13, 0.01, 0, 0, 0, 3); g.push(0, 0.22, -0.26, -Math.PI / 2 - 0.06).colour(S).cyl(0.145, 0.27, 0, 0, 0, 12, 0.04).pop(); g.colour(0x241a1a).sphere(0.052, 0, 0.24, -0.53, 8, 6); for (const s of [-1, 1]) { g.push(s * 0.22, 0.5, 0.02, 0, 0, -s * 0.24).colour(F).cyl(0.15, 0.36, 0, 0, 0, 7, 0.01).colour(0x3a2a28).cyl(0.06, 0.12, 0, 0.26, 0, 6, 0.01).colour(S).cyl(0.09, 0.24, 0, 0.03, -0.075, 6, 0.01).pop(); } eye(0.15, 0.36, -0.26, 0.05); }
  if (id === 'barnaby') { g.colour(F).sphere(0.3, 0, 0.34, 0.02, 16, 12, 0.92, 1, 0.98); g.colour(S).sphere(0.2, 0, 0.2, -0.22, 12, 9, 0.86, 0.86, 1.3); g.colour(0x6b5648); for (const s of [-1, 1]) g.sphere(0.022, s * 0.06, 0.24, -0.46, 5, 4); g.colour(F).cyl(0.02, 0.2, 0, -0.14, -0.28, 6, 0.09); for (const s of [-1, 1]) { const p = []; for (let i = 0; i <= 9; i++) { const a = i * 0.36; p.push([s * (0.13 + i * 0.022), 0.6 + Math.sin(a) * 0.24, 0.02 + (1 - Math.cos(a)) * 0.22]); } g.colour(0xa08a6c).tube(p, (t) => 0.075 - t * 0.055, 8); g.push(s * 0.29, 0.4, 0.05, 0, 0, -s * 1.25).colour(F, 0.9).sphere(0.08, 0, 0.12, 0, 8, 6, 0.6, 2, 0.4).pop(); } eye(0.17, 0.4, -0.22, 0.048); }
  // Leather cap, brass-rimmed goggles pushed up on the brow.
  const cy = id === 'barnaby' || id === 'roz' ? 0.36 : 0.32; g.push(0, cy + 0.03, 0.05, 0.3); g.fx(0).colour(0x6b4530).lathe([[0.352, 0.06], [0.362, 0.14], [0.33, 0.25], [0.2, 0.36], [0, 0.39]], 18, 0, -0.1, 0, { sx: 1.02, sz: 0.98 }); g.colour(0x4d3122).torus(0.352, 0.022, 0, -0.03, 0, 20, 5, TAU, Math.PI / 2).pop();
  for (const s of [-1, 1]) { g.push(s * 0.128, cy + 0.235, -0.225, 0.62, s * -0.3, 0); g.fx(4).colour(0xe0ad5a).torus(0.098, 0.024, 0, 0, 0, 16, 6); g.fx(7).colour(0x8fd6e0).sphere(0.09, 0, 0, 0.02, 12, 8, 1, 1, 0.4).fx(0).pop(); } g.colour(0x4d3122).bar([-0.045, cy + 0.245, -0.25], [0.045, cy + 0.245, -0.25], 0.018, 5);
}

/** Build a pilot in a pose. Returns a group with a turning head and a scarf anchor. */
export function makePilot(id, pose, mat, { coat, scarf } = {}) {
  const P = PILOTS[id] || PILOTS.juno, p = POSE[pose], g = new Geo(), C = coat ?? P.coat, S = scarf ?? P.scarf;
  const root = new THREE.Group(), big = lerp(0.9, 1.12, clamp((P.weight - 0.86) / 0.3, 0, 1));
  g.push(...p.hip, p.tilt); g.colour(C).lathe([[0, -0.1], [0.2 * big, -0.08], [0.265 * big, 0.06], [0.262 * big, 0.24], [0.2, 0.44], [0.12, 0.54], [0, 0.56]], 16, 0, 0, 0, { sz: 0.86 }); g.colour(0x4d3122).torus(0.262 * big, 0.026, 0, 0.09, 0, 20, 5, TAU, Math.PI / 2); g.fx(4).colour(0xe0ad5a).box(0.09, 0.075, 0.03, 0, 0.055, -0.235 * big).fx(0); g.colour(0xe9dcc4).torus(0.155, 0.055, 0, 0.485, 0, 16, 7, TAU, Math.PI / 2);
  if (id === 'tuck') { g.colour(0x7d5a34).sphere(0.36, 0, 0.24, 0.2, 16, 10, 0.95, 1, 0.62); g.colour(0xa98449); for (const [x, y] of [[0, 0.26], [0.17, 0.4], [-0.17, 0.4], [0.17, 0.1], [-0.17, 0.1]]) g.sphere(0.095, x, y, 0.36 - (x * x + (y - 0.25) ** 2) * 1.1, 6, 4, 1, 1, 0.35); }
  const inv = (v) => { const c = Math.cos(-p.tilt), s = Math.sin(-p.tilt), y = v[1] - p.hip[1], z = v[2] - p.hip[2]; return [v[0] - p.hip[0], y * c - z * s, y * s + z * c]; };
  for (const s of [-1, 1]) {
    const hand = inv([p.hand[0] * s, p.hand[1], p.hand[2]]), sh = [0.215 * s, 0.39, 0], el = [(sh[0] + hand[0]) / 2 + s * 0.1, (sh[1] + hand[1]) / 2 - 0.07, (sh[2] + hand[2]) / 2 + 0.03];
    g.colour(C, 0.94).tube([sh, el, hand], (t) => 0.092 - t * 0.026, 9).sphere(0.095, ...sh, 9, 6).sphere(0.076, ...el, 8, 5); g.colour(0xe9dcc4).sphere(0.078, lerp(el[0], hand[0], 0.8), lerp(el[1], hand[1], 0.8), lerp(el[2], hand[2], 0.8), 8, 5); g.colour(0x6b4530).sphere(0.09, ...hand, 10, 7);
    if (pose === 'sit') continue; // legs are down in the cockpit
    const hip = [0.12 * s, -0.02, 0], kn = inv([p.knee[0] * s, p.knee[1], p.knee[2]]), ft = inv([p.foot[0] * s, p.foot[1], p.foot[2]]); g.colour(0xc7a878).tube([hip, kn, ft], (t) => 0.125 - t * 0.035, 9).sphere(0.108, ...kn, 9, 6); g.colour(0x5a3d2a).cyl(0.01, 0.01, 0, 0, 0, 3); const d = [ft[0] - kn[0], ft[1] - kn[1], ft[2] - kn[2]], l = Math.hypot(...d); g.bar([lerp(kn[0], ft[0], 0.45), lerp(kn[1], ft[1], 0.45), lerp(kn[2], ft[2], 0.45)], ft, 0.105, 9, 0.095); const toe = pose === 'prone' ? [ft[0] + d[0] / l * 0.14, ft[1] + d[1] / l * 0.14, ft[2] + d[2] / l * 0.14] : inv([p.foot[0] * s, p.foot[1] - 0.02, p.foot[2] - 0.15]); g.bar(ft, toe, 0.1, 9, 0.085).sphere(0.1, ...ft, 9, 6).sphere(0.086, ...toe, 9, 6);
  }
  if (id === 'fitch') g.colour(P.fur).tube([[0, 0, 0.16], [0, -0.06, 0.42], [0.04, 0.03, 0.68]], (t) => 0.06 + Math.sin(t * 2.4) * 0.09, 9).colour(0xfff3e2).sphere(0.12, 0.05, 0.08, 0.76, 9, 6, 0.9, 0.9, 1.3); if (id === 'juno') g.colour(P.fur).tube([[0, 0, 0.14], [0, -0.1, 0.42], [0, -0.1, 0.72]], (t) => 0.1 - t * 0.065, 9); if (id === 'pim') g.colour(0xe0a89a).tube([[0, 0, 0.14], [0.05, -0.1, 0.36], [-0.03, -0.08, 0.6], [0.05, 0.02, 0.8]], (t) => 0.032 - t * 0.02, 6);
  g.colour(S).torus(0.17, 0.062, 0, 0.51, 0, 16, 7, TAU, Math.PI / 2); g.pop();
  const body = new THREE.Mesh(g.build(), mat); body.castShadow = true; root.add(body);
  const h = new Geo(); head(h, id, P); const hm = new THREE.Mesh(h.build(), mat); hm.castShadow = true; const neck = new THREE.Vector3(0, 0.53, 0).applyAxisAngle(new THREE.Vector3(1, 0, 0), p.tilt).add(new THREE.Vector3(...p.hip)); const hg = new THREE.Group(); hg.position.copy(neck); hg.add(hm); root.add(hg);
  if (pose === 'prone') hm.rotation.x = 0.25; root.userData = { head: hg, scarf: neck.clone().add(new THREE.Vector3(0.08, 0.02, 0.14)), colour: S, prone: pose === 'prone' };
  return root;
}
