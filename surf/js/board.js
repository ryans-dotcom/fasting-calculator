// Surfboards: lofted from outline, rocker and foil curves, with painted decks.
import { THREE } from './gfx.js';
import { lerp, smooth, clamp } from './util.js';

export const SHAPES = {
  short: { len: 1.86, wide: .485, thick: .062, nose: .13, tail: .062, wideAt: .47, noseP: .86, tailW: .52, swallow: 0, fins: 3 },
  fish: { len: 1.72, wide: .545, thick: .065, nose: .085, tail: .035, wideAt: .44, noseP: .62, tailW: .72, swallow: .13, fins: 2 },
  long: { len: 2.78, wide: .585, thick: .076, nose: .12, tail: .055, wideAt: .47, noseP: .45, tailW: .55, swallow: 0, fins: 1 },
  gun: { len: 2.70, wide: .505, thick: .078, nose: .17, tail: .07, wideAt: .44, noseP: 1.05, tailW: .28, swallow: 0, fins: 3 },
};

export const PAINT = [
  { id: 'reef', name: 'Reef', a: '#f4f1e8', b: '#0fa3a3', c: '#ff6a3d', style: 'band' },
  { id: 'ember', name: 'Ember', a: '#ffb02e', b: '#e8412c', c: '#2a1230', style: 'fade' },
  { id: 'ink', name: 'Ink', a: '#12161f', b: '#e9eef2', c: '#39c5ff', style: 'split' },
  { id: 'orchid', name: 'Orchid', a: '#f7d6e6', b: '#c13c8a', c: '#2f2a6b', style: 'waves' },
];

const width = (s, t) => { // t: 0 nose, 1 tail
  const m = s.wideAt; let w;
  if (t < m) { const q = 1 - t / m; w = Math.pow(Math.max(0, 1 - Math.pow(q, 2.15)), s.noseP); w = Math.max(w, .055 * Math.sqrt(clamp(t / .012))); }
  else { const q = (t - m) / (1 - m); w = lerp(1, s.tailW, Math.pow(q, 2.1)); const e = smooth(.965, 1, t); w *= Math.sqrt(Math.max(0, 1 - e * e * .98)); }
  return Math.max(.004, w) * s.wide * .5;
};
const rocker = (s, t) => { const q = 1 - t; return s.nose * Math.pow(Math.max(0, (.42 - t) / .42), 2.1) + s.tail * Math.pow(Math.max(0, (t - .55) / .45), 1.9); };
const foil = (s, t) => s.thick * Math.pow(Math.max(.0, Math.sin(Math.PI * clamp(t * .90 + .055, 0, 1))), .55) * (.16 + .84 * Math.sqrt(smooth(0, .07, t)));

export const deckY = (s, z) => { const t = .5 - z / s.len; return rocker(s, t) + foil(s, t) * .96; };

export function paint(p, shape, flip) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 2048; const g = c.getContext('2d'), W = 512, H = 2048;
  // left half of the canvas is the deck, right half the bottom
  for (let k = 0; k < 2; k++) {
    g.save(); g.beginPath(); g.rect(k * 256, 0, 256, H); g.clip(); g.translate(k * 256, 0);
    g.fillStyle = p.a; g.fillRect(0, 0, 256, H);
    if (p.style === 'band') { g.fillStyle = p.b; g.fillRect(0, H * .16, 256, H * .13); g.fillStyle = p.c; g.fillRect(0, H * .30, 256, H * .022); g.fillStyle = p.b; g.fillRect(0, H * .335, 256, H * .008); if (k) { g.fillStyle = p.b; g.fillRect(0, H * .6, 256, H * .4); } }
    if (p.style === 'fade') { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, p.a); gr.addColorStop(.45, p.b); gr.addColorStop(1, p.c); g.fillStyle = gr; g.fillRect(0, 0, 256, H); }
    if (p.style === 'split') { g.fillStyle = p.b; g.beginPath(); g.moveTo(0, H * .1); g.lineTo(256, H * .28); g.lineTo(256, H * .36); g.lineTo(0, H * .18); g.fill(); g.fillStyle = p.c; g.beginPath(); g.moveTo(0, H * .20); g.lineTo(256, H * .38); g.lineTo(256, H * .395); g.lineTo(0, H * .215); g.fill(); }
    if (p.style === 'waves') { for (let i = 0; i < 7; i++) { g.fillStyle = i % 2 ? p.c : p.b; g.globalAlpha = .9 - i * .07; g.beginPath(); const y = H * (.12 + i * .032); g.moveTo(0, y); for (let x = 0; x <= 256; x += 8) g.lineTo(x, y + Math.sin(x * .035 + i * .9) * 26); g.lineTo(256, y + 40); for (let x = 256; x >= 0; x -= 8) g.lineTo(x, y + 38 + Math.sin(x * .035 + i * .9 + .4) * 26); g.fill(); } g.globalAlpha = 1; }
    g.strokeStyle = 'rgba(90,60,30,.55)'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(128, 0); g.lineTo(128, H); g.stroke();
    g.save(); g.translate(128, H * (k ? .45 : .115)); g.rotate(Math.PI / 2); g.fillStyle = k ? p.c : p.c; g.font = '700 74px "Archivo", "Helvetica Neue", Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; if (flip) g.scale(1, -1); if (k) g.fillText('SWELL', 0, 0); g.restore();
    if (!k) {
      // wax over the standing area, grip pad on the tail
      g.fillStyle = 'rgba(255,255,255,.10)'; for (let i = 0; i < 2600; i++) { const x = 40 + Math.random() * 176, y = H * (.34 + Math.random() * .42); g.beginPath(); g.arc(x, y, 1 + Math.random() * 3.2, 0, 7); g.fill(); }
      if (shape !== 'long') { g.fillStyle = '#1b1f24'; for (const x of [40, 104, 168]) { g.beginPath(); g.roundRect(x, H * .795, 50, H * .135, 14); g.fill(); } g.fillStyle = 'rgba(255,255,255,.08)'; for (let y = 0; y < 26; y++) g.fillRect(38, H * .797 + y * 10.4, 182, 3); }
    }
    g.restore();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

export function makeBoard(shapeId, paintDef, flip = 0) {
  const s = SHAPES[shapeId], NL = 64, NR = 28, pos = [], uv = [], idx = [];
  for (let i = 0; i <= NL; i++) {
    const q = i / NL, t = q < .5 ? .5 * Math.pow(q * 2, 1.5) : 1 - .5 * Math.pow((1 - q) * 2, 1.5);
    const w = width(s, t), r = rocker(s, t), th = foil(s, t) + .004, z = (.5 - t) * s.len;
    for (let j = 0; j <= NR; j++) {
      const a = j / NR * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
      const x = Math.sign(ca) * Math.pow(Math.abs(ca), .72) * w; const up = sa >= 0;
      const e = Math.pow(Math.abs(sa), up ? .82 : .62);
      const y = r + th * (up ? .42 + e * .56 : .42 - e * .42) + (up ? 0 : .004 * (1 - (x / w) ** 2));
      const notch = s.swallow ? s.swallow * smooth(.55, 0, Math.abs(x) / Math.max(w, .01)) * smooth(.86, 1, t) : 0;
      pos.push(x, y, z + notch); uv.push((clamp(x / (s.wide * .5) * .5 + .5, .01, .99)) * .5 + (up ? 0 : .5), 1 - t);
    }
  }
  for (let i = 0; i < NL; i++) for (let j = 0; j < NR; j++) { const a = i * (NR + 1) + j, b = a + NR + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  const n = g.attributes.normal; for (let i = 0; i <= NL; i++) { const a = i * (NR + 1), b = a + NR; for (let k = 0; k < 3; k++) { const v = (n.array[a * 3 + k] + n.array[b * 3 + k]) / 2; n.array[a * 3 + k] = n.array[b * 3 + k] = v; } }
  const mat = new THREE.MeshPhysicalMaterial({ map: paint(paintDef, shapeId, flip), roughness: .34, clearcoat: 1, clearcoatRoughness: .08, metalness: 0 });
  const grp = new THREE.Group(), m = new THREE.Mesh(g, mat); m.castShadow = m.receiveShadow = true; grp.add(m);
  const fm = new THREE.MeshPhysicalMaterial({ color: new THREE.Color(paintDef.c), roughness: .25, clearcoat: .8, side: THREE.DoubleSide });
  const fin = (x, z, h, cant, toe) => {
    const S = new THREE.Shape(); S.moveTo(0, 0); S.bezierCurveTo(-.02 * h / .11, -h * .5, -.055 * h / .11, -h * .9, -.10 * h / .11, -h); S.bezierCurveTo(-.115 * h / .11, -h * .8, -.095 * h / .11, -h * .35, -.105 * h / .11, 0); S.lineTo(0, 0);
    const e = new THREE.ExtrudeGeometry(S, { depth: .006, bevelEnabled: true, bevelSize: .002, bevelThickness: .003, bevelSegments: 1, curveSegments: 8 }); e.translate(0, 0, -.003);
    const f = new THREE.Mesh(e, fm); f.rotation.set(0, -Math.PI / 2 + toe, 0); const o = new THREE.Group(); o.add(f); o.rotation.z = cant; o.position.set(x, rocker(s, .5 - z / s.len) + .006, z); f.castShadow = true; grp.add(o);
  };
  const L = s.len;
  if (s.fins === 3) { fin(0, -L * .43, .115, 0, 0); fin(.125, -L * .345, .11, -.1, .06); fin(-.125, -L * .345, .11, .1, -.06); }
  if (s.fins === 2) { fin(.145, -L * .37, .13, -.1, .05); fin(-.145, -L * .37, .13, .1, -.05); }
  if (s.fins === 1) fin(0, -L * .40, .23, 0, 0);
  grp.userData = { shape: s, mats: [mat, fm] };
  return grp;
}
