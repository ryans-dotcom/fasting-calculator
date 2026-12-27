// Builds a character from its look, and moves it. All motion is worked out live: legs step where the
// player is really going, and the arm reaches for the exact point where the ball will be.
import * as T from 'three'
import { Clay, fire, ball, tube, box, plane, smax } from './sculpt.js'

const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z)
const clamp = T.MathUtils.clamp, lerp = T.MathUtils.lerp, { sin, cos, PI, abs, max, min } = Math
const ease = (t) => t * t * (3 - 2 * t)
const B = { hips: 0, chest: 1, head: 2, uaR: 3, faR: 4, haR: 5, uaL: 6, faL: 7, haL: 8, thR: 9, shR: 10, ftR: 11, thL: 12, shL: 13, ftL: 14 }

/* ---------- materials ---------- */
const lit = (m, rim = '#bcd4ff', k = 0.32) => {
  m.userData.rim = { value: new T.Color(rim).multiplyScalar(k) }
  m.userData.flash = { value: new T.Color(0, 0, 0) }
  m.onBeforeCompile = (s) => {
    s.uniforms.uRim = m.userData.rim; s.uniforms.uFlash = m.userData.flash
    s.fragmentShader = 'uniform vec3 uRim;uniform vec3 uFlash;\n' + s.fragmentShader.replace('#include <opaque_fragment>',
      'float rimK=pow(1.-saturate(dot(normal,normalize(vViewPosition))),2.6);outgoingLight+=uRim*rimK*(.35+.65*saturate(normal.y*.5+.5))+uFlash*(.35+rimK);\n#include <opaque_fragment>')
  }
  return m
}
const mat = (color, { rimK, rimColor, ...o } = {}) => lit(new T.MeshStandardMaterial({ color, roughness: 0.62, vertexColors: true, ...o }), rimColor, rimK)
const plain = (color, o = {}) => lit(new T.MeshStandardMaterial({ color, roughness: 0.5, ...o }))
const shadeOf = (c, k) => '#' + new T.Color(c).multiplyScalar(k).getHexString()

/* ---------- clothes ---------- */
const PRINTS = {
  none() {},
  dad(x, c) { text(x, "WORLD'S OKAYEST", 128, 150, 26, c.trim); text(x, 'DAD', 128, 215, 74, c.trim) },
  target(x) { for (const [r, f] of [[62, '#ffd23f'], [46, '#23232b'], [30, '#ff8a3c'], [13, '#ffffff']]) disc(x, 128, 178, r, f) },
  flower(x) { for (const [a, b, s] of [[70, 130, 1], [180, 150, 1.25], [110, 220, 1.1], [200, 245, 0.8], [50, 215, 0.8]]) { for (let i = 0; i < 6; i++) disc(x, a + cos(i * 1.047) * 13 * s, b + sin(i * 1.047) * 13 * s, 9 * s, '#fff'); disc(x, a, b, 8 * s, '#f4c542') } },
  bolt(x, c) { poly(x, [[142, 96], [92, 186], [126, 186], [108, 256], [170, 158], [134, 158]], c.shorts) },
  wave(x, c) { [30, 62, 90, 54, 100, 40, 72, 34, 58].forEach((h, i) => { x.fillStyle = i % 2 ? '#fff' : c.trim; x.fillRect(57 + i * 16, 190 - h / 2, 10, h) }) },
  tie(x, c) { poly(x, [[116, 92], [140, 92], [134, 112], [122, 112]], c.trim); poly(x, [[122, 112], [134, 112], [146, 230], [128, 252], [110, 230]], c.trim); x.fillStyle = 'rgba(255,255,255,.25)'; for (let i = 0; i < 4; i++) poly(x, [[116, 140 + i * 26], [140, 128 + i * 26], [141, 136 + i * 26], [116, 148 + i * 26]], '#8fa3c7') },
  medal(x, c) { x.strokeStyle = c.trim; x.lineWidth = 14; x.beginPath(); x.moveTo(70, 80); x.lineTo(128, 170); x.lineTo(186, 80); x.stroke(); disc(x, 128, 182, 24, '#e0b64a'); disc(x, 128, 182, 13, c.trim) },
  gauge(x, c) { x.fillStyle = '#27303a'; rr(x, 74, 120, 108, 88, 14); x.strokeStyle = '#8affc1'; x.lineWidth = 7; x.beginPath(); x.arc(128, 182, 34, PI, 0); x.stroke(); x.strokeStyle = c.trim; x.beginPath(); x.moveTo(128, 182); x.lineTo(150, 158); x.stroke() },
  vest(x, c) { poly(x, [[92, 84], [128, 190], [164, 84]], '#f4efe2'); for (const y of [206, 232, 258]) disc(x, 128, y, 6, c.trim); poly(x, [[104, 96], [128, 108], [152, 96], [152, 124], [128, 112], [104, 124]], '#c21d2f') },
  crown(x) { poly(x, [[76, 214], [66, 136], [102, 172], [128, 118], [154, 172], [190, 136], [180, 214]], '#1a1036'); for (const [a, b] of [[66, 134], [128, 116], [190, 134]]) disc(x, a, b, 9, '#fff') },
  whistle(x, c) { x.strokeStyle = c.trim; x.lineWidth = 5; x.beginPath(); x.moveTo(86, 80); x.lineTo(128, 176); x.lineTo(170, 80); x.stroke(); disc(x, 128, 190, 16, '#d8dbe2'); text(x, 'COACH', 128, 262, 34, c.trim) },
  star(x, c) { const p = []; for (let i = 0; i < 10; i++) { const r = i % 2 ? 26 : 60, a = -PI / 2 + i * PI / 5; p.push([128 + cos(a) * r, 178 + sin(a) * r]) } poly(x, p, c.trim) },
  stripes(x, c) { for (let i = 0; i < 3; i++) { x.fillStyle = c.trim; x.fillRect(0, 130 + i * 44, 256, 20) } },
  number(x, c) { text(x, '1', 128, 230, 130, c.trim) },
}
function text(x, s, a, b, size, f) { x.font = `${size}px Anton, Impact, sans-serif`; x.textAlign = 'center'; x.fillStyle = f; x.fillText(s, a, b) }
function disc(x, a, b, r, f) { x.fillStyle = f; x.beginPath(); x.arc(a, b, r, 0, 7); x.fill() }
function poly(x, p, f) { x.fillStyle = f; x.beginPath(); p.forEach((q, i) => (i ? x.lineTo(...q) : x.moveTo(...q))); x.fill() }
function rr(x, a, b, w, h, r) { x.beginPath(); x.roundRect(a, b, w, h, r); x.fill() }

function shirtMap(c, name) {
  const k = document.createElement('canvas'); k.width = 512; k.height = 320
  const x = k.getContext('2d')
  x.fillStyle = c.shirt; x.fillRect(0, 0, 512, 320)
  if (!c.tank) { x.fillStyle = c.trim; x.fillRect(0, 288, 512, 9) }
  x.save(); x.translate(128, 150); x.scale(0.6, 0.72); x.translate(-128, -178); PRINTS[c.print || 'none'](x, c); x.restore()
  if (name && c.print !== 'none') { const last = name.split(' ').pop().toUpperCase().slice(0, 10); text(x, last, 384, 108, min(26, 190 / last.length), c.trim); text(x, String((name.length * 7) % 89 + 10), 384, 186, 74, c.trim) }
  // a little weave so cloth does not look like plastic
  const im = x.getImageData(0, 0, 512, 320), d = im.data
  for (let i = 0; i < d.length; i += 4) { const n = ((i / 4) % 2 ^ ((i / 2048 | 0) % 2)) ? -4 : 3, r = Math.random() * 5 - 2.5; d[i] += n + r; d[i + 1] += n + r; d[i + 2] += n + r }
  x.putImageData(im, 0, 0)
  const t = new T.CanvasTexture(k); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4
  return t
}

/* ---------- hair ---------- */
// Everything here is measured from the middle of the head.
const shell = (g) => ball(0, 0.034, -0.012, 0.127 + g, 0.137 + g, 0.137 + g)
const faceOpening = (y = -0.045, up = 0.115) => ball(0, y, 0.125, 0.112, up, 0.125)
const HAIR = {
  short(c) { c.add(shell(0.016)).add(tube([-0.05, 0.155, 0.075], [0.06, 0.16, 0.07], 0.026, 0.032), 0.05).dig(faceOpening(), 0.02).keep(plane(0, -0.05, 0, 0, -1, 0.35), 0.02) },
  balding(c) { c.add(shell(0.02)).keep(plane(0, 0.052, 0, 0, 1, -0.1), 0.02).keep(plane(0, -0.075, 0, 0, -1, 0), 0.02).keep(plane(0, 0, 0.035, 0, 0, 1), 0.02); for (let i = 0; i < 4; i++) c.add(tube([-0.11, 0.09 + i * 0.012, -0.05 + i * 0.03], [0.1, 0.12 + i * 0.014, -0.04 + i * 0.03], 0.0085), 0.005) },
  curly(c) { c.add(shell(0.014)); for (let i = 0; i < 46; i++) { const a = i * 2.4, y = 1 - (i + 0.5) / 46 * 1.25, r = Math.sqrt(1 - y * y); c.add(ball(cos(a) * r * 0.142, 0.045 + y * 0.15, sin(a) * r * 0.145 - 0.012, 0.034 + (i % 3) * 0.005), 0.012) } c.dig(faceOpening(-0.05, 0.12), 0.02) },
  bun(c) { c.add(shell(0.02)).add(ball(0, 0.2, -0.07, 0.066), 0.02).add(tube([-0.09, 0.12, 0.07], [0.09, 0.12, 0.07], 0.026), 0.04).dig(faceOpening(-0.05, 0.125), 0.02).keep(plane(0, -0.06, 0, 0, -1, 0.3), 0.02) },
  flat(c) { c.add(shell(0.01)).add(box(0, 0.165, 0.0, 0.112, 0.052, 0.115, 0.03), 0.02).dig(faceOpening(-0.055, 0.12), 0.012).keep(plane(0, -0.03, 0, 0, -1, 0.4), 0.02) },
  puffs(c) { c.add(shell(0.013)); for (const s of [-1, 1]) for (let i = 0; i < 9; i++) c.add(ball(s * (0.135 + cos(i * 2.2) * 0.035), 0.15 + sin(i * 2.2) * 0.035, -0.03 + ((i % 3) - 1) * 0.034, 0.046), 0.014); c.dig(faceOpening(-0.05, 0.125), 0.02).keep(plane(0, -0.05, 0, 0, -1, 0.3), 0.02) },
  bob(c) { c.add(shell(0.024)); for (const s of [-1, 1]) c.add(tube([s * 0.118, 0.04, -0.02], [s * 0.125, -0.115, 0.012], 0.046, 0.034), 0.04); c.add(tube([-0.08, -0.08, -0.095], [0.08, -0.08, -0.095], 0.06), 0.05).add(tube([-0.085, 0.105, 0.09], [0.07, 0.115, 0.1], 0.026), 0.03).dig(ball(0, -0.06, 0.13, 0.1, 0.125, 0.12), 0.014) },
  widow(c) { c.add(shell(0.012)).add(tube([0, 0.13, 0.095], [0, 0.082, 0.128], 0.022, 0.006), 0.02).add(tube([-0.05, 0.14, -0.08], [-0.06, 0.03, -0.15], 0.02), 0.03).add(tube([0.05, 0.14, -0.08], [0.06, 0.03, -0.15], 0.02), 0.03).dig(ball(-0.058, -0.02, 0.13, 0.07, 0.115, 0.1), 0.012).dig(ball(0.058, -0.02, 0.13, 0.07, 0.115, 0.1), 0.012).keep(plane(0, -0.05, 0, 0, -1, 0.2), 0.02) },
  slick(c) { c.add(shell(0.012)); for (let i = -3; i <= 3; i++) c.add(tube([i * 0.026, 0.15 - abs(i) * 0.008, 0.07], [i * 0.03, 0.06, -0.14], 0.017), 0.012); c.dig(faceOpening(-0.04, 0.115), 0.015).keep(plane(0, -0.05, 0, 0, -1, 0.3), 0.02) },
  pony(c) { c.add(shell(0.016)).add(ball(0, 0.12, -0.14, 0.05), 0.03).add(tube([-0.08, 0.13, 0.08], [0.08, 0.125, 0.085], 0.022), 0.04).dig(faceOpening(-0.045, 0.12), 0.02).keep(plane(0, -0.05, 0, 0, -1, 0.35), 0.02) },
  spiky(c) { c.add(shell(0.014)); for (let i = 0; i < 15; i++) { const a = i * 2.4, r = 0.03 + (i / 15) * 0.085; c.add(tube([cos(a) * r, 0.13 + (1 - i / 15) * 0.03, sin(a) * r], [cos(a) * r * 1.7, 0.225 - i * 0.004, sin(a) * r * 1.7 + 0.02], 0.026, 0.004), 0.012) } c.dig(faceOpening(-0.05, 0.12), 0.02).keep(plane(0, -0.04, 0, 0, -1, 0.35), 0.02) },
  long(c) { c.add(shell(0.02)); for (const s of [-1, 1]) c.add(tube([s * 0.11, 0.03, -0.05], [s * 0.115, -0.24, -0.06], 0.05, 0.03), 0.05); c.add(tube([0, 0, -0.12], [0, -0.25, -0.12], 0.07, 0.05), 0.06).add(tube([-0.085, 0.11, 0.085], [0.03, 0.135, 0.095], 0.026), 0.03).dig(ball(0, -0.05, 0.135, 0.103, 0.125, 0.12), 0.015) },
  antenna(c) { c.add(tube([0, 0.15, 0], [0, 0.23, 0], 0.008)).add(ball(0, 0.245, 0, 0.024), 0.004) },
}

/* ---------- the rig ---------- */
const basis = (d, p, out) => { // rotation whose x axis is d and whose y axis leans toward p
  const x = _a.copy(d).normalize(), z = _b.crossVectors(x, p)
  if (z.lengthSq() < 1e-6) z.set(0, 0, 1).cross(x).normalize(); else z.normalize()
  return out.makeBasis(x, _c.crossVectors(z, x), z)
}
const _a = V(), _b = V(), _c = V(), _m = new T.Matrix4(), _m2 = new T.Matrix4(), _v = V(), _w = V(), _u = V(), _q = new T.Quaternion(), _e = new T.Euler()
const NUM = ['hx', 'hy', 'hz', 'hp', 'hw', 'hr', 'cp', 'cw', 'cr', 'np', 'nw', 'nr', 'Rx', 'Ry', 'Rz', 'rx', 'ry', 'rz', 'Lx', 'Ly', 'Lz', 'aR', 'bR', 'cR', 'pR', 'aL', 'bL', 'cL', 'pL', 'jaw', 'smile', 'brow', 'lid']
const READY = { hx: 0, hy: -0.07, hz: 0, hp: 0.14, hw: 0, hr: 0, cp: 0.16, cw: 0, cr: 0, np: -0.24, nw: 0, nr: 0, Rx: -0.24, Ry: 0.98, Rz: 0.36, rx: 0.42, ry: 0.72, rz: 0.55, Lx: 0.2, Ly: 1.02, Lz: 0.36, aR: -0.19, bR: 0, cR: 0.03, pR: 0, aL: 0.19, bL: 0, cL: 0.03, pL: 0, jaw: 0, smile: 0.2, brow: 0, lid: 0.12 }

export class Body {
  constructor(look, name = '') {
    this.look = look; this.name = name
    this.root = new T.Group(); this.tilt = new T.Group(); this.root.add(this.tilt)
    this.size = look.height || 1
    this.pose = { ...READY }; this.want = { ...READY }
    this.phase = 0; this.blink = 2; this.yaw = PI; this.act = 'ready'; this.actT = 0; this.gaze = V(0, 1.5, 5)
    this.mats = []; this.time = Math.random() * 9
    this.lead = V()
    this.build()
  }

  build() {
    const c = this.look, g = max(0, c.belly || 0), b = c.build || 0, hs = 1.13 * (c.head || 1), robot = c.robot
    this.dim = { hip: 0.9, hipX: 0.1 + b * 0.012, sh: 0.185 + b * 0.075, shY: 1.36, chest: 1.08, neck: 1.44, ua: 0.27, fa: 0.25, th: 0.42, shn: 0.4 }
    const D = this.dim, armD = V(-0.72, -0.69, 0).normalize()
    const rest = this.rest = [V(0, D.hip, 0), V(0, D.chest, 0), V(0, D.neck, 0)]
    const arm = (s) => { const d = V(armD.x * -s, armD.y, 0), S = V(s * D.sh, D.shY, 0), E = S.clone().addScaledVector(d, D.ua), H = E.clone().addScaledVector(d, D.fa); return [S, E, H, d] }
    const [SR, ER, HR, dR] = arm(-1), [SL, EL, HL, dL] = arm(1)
    const leg = (s) => [V(s * D.hipX, D.hip - 0.03, 0), V(s * D.hipX, D.hip - 0.03 - D.th, 0.004), V(s * D.hipX, D.hip - 0.03 - D.th - D.shn, 0)]
    const [TR, KR, AR] = leg(-1), [TL, KL, AL] = leg(1)
    rest.push(SR, ER, HR, SL, EL, HL, TR, KR, AR, TL, KL, AL)
    this.armRest = [dR, dL]
    this.bones = rest.map((p) => { const o = new T.Bone(); o.position.copy(p); this.tilt.add(o); return o })
    this.root.updateMatrixWorld(true)
    this.skeleton = new T.Skeleton(this.bones)

    const A = (v) => [v.x, v.y, v.z], on = (p, d, k) => [p.x + d.x * k, p.y + d.y * k, p.z + d.z * k]
    const m = 0.045 + b * 0.02, melt = robot ? 0.008 : 0.05
    const skin = new Clay(), shirt = new Clay(), shorts = new Clay(), shoes = new Clay(), socks = new Clay()

    // skin: neck, arms, legs
    skin.add(tube([0, D.neck - 0.08, -0.012], [0, D.neck + 0.05, 0.008], 0.056 + b * 0.018, 0.05 + b * 0.012), 0.03, B.chest)
    const limbs = [[-1, SR, ER, HR, dR, TR, KR, AR, 3, 9], [1, SL, EL, HL, dL, TL, KL, AL, 6, 12]]
    for (const [s, S, E, H, d, Th, K, An, ab, lb] of limbs) {
      if (c.tank) skin.add(ball(...A(S), m + 0.022), 0.05, ab)
      skin.add(tube(c.tank ? A(S) : on(S, d, D.ua * 0.55), A(E), m + 0.006, m * 0.86), melt, ab).add(ball(...on(S, d, D.ua * 0.45), m + 0.012 + max(0, b) * 0.02), 0.05, ab)
        .add(tube(A(E), A(H), m * 0.92, m * 0.68), melt, ab + 1).add(ball(...on(E, d, D.fa * 0.28), m + 0.004), 0.05, ab + 1)
        .add(tube(A(Th), A(K), 0.074 + b * 0.012, 0.05 + b * 0.006), melt, lb).add(ball(K.x, K.y + 0.005, 0.014, 0.047), 0.03, lb)
        .add(tube(A(K), A(An), 0.048, 0.036), melt, lb + 1).add(ball(An.x, K.y - 0.13, -0.022, 0.05 + b * 0.008, 0.095, 0.048), 0.05, lb + 1)
      // sleeves
      if (!c.tank) { const sl = tube(on(S, d, -0.02), on(S, d, D.ua * 0.8), m + 0.036, m + 0.042), end = plane(...on(S, d, D.ua * 0.66), d.x, d.y, 0); shirt.add((x, y, z) => smax(sl(x, y, z), end(x, y, z), 0.034), 0.05, ab) }
      else shirt.add(ball(S.x * 0.72, S.y + 0.012, 0, 0.05 + b * 0.02), 0.05, B.chest)
      shorts.add(tube([Th.x * 0.95, Th.y + 0.02, 0], [K.x * 1.04, K.y + 0.1, 0.006], 0.098 + b * 0.012 + g * 0.01, 0.092 + b * 0.01), 0.045, lb)
      socks.add(tube([An.x, An.y - 0.02, 0], [An.x, An.y + 0.13, -0.004], 0.047, 0.049), 0.02, lb + 1).keep(plane(0, An.y + 0.125, 0, 0, 1, 0))
      shoes.add(tube([An.x + s * 0.004, 0.056, -0.05], [An.x + s * 0.016, 0.05, 0.115], 0.054, 0.056), 0.03, lb + 2).add(ball(An.x, 0.1, -0.025, 0.052, 0.045, 0.062), 0.03, lb + 2)
        .add(ball(An.x + s * 0.02, 0.06, 0.13, 0.058, 0.044, 0.062), 0.03, lb + 2)
    }
    shoes.keep(plane(0, 0.004, 0, 0, -1, 0), 0.012)

    // torso
    shirt.parts.unshift(
      { f: ball(0, 1.24, -0.005, 0.158 + b * 0.05, 0.19, 0.112 + b * 0.028 + g * 0.012), k: 0.06, bone: B.chest },
      { f: tube([-D.sh * 0.72, D.shY - 0.008, -0.006], [D.sh * 0.72, D.shY - 0.008, -0.006], 0.064 + b * 0.02), k: 0.09, bone: B.chest },
      { f: ball(0, 1.03, 0, 0.142 + g * 0.05, 0.16, 0.104 + g * 0.03), k: 0.1, bone: B.hips })
    if (g) shirt.add(ball(0, 1.06, 0.05 + g * 0.035, 0.12 + g * 0.05, 0.13 + g * 0.02, 0.07 + g * 0.075), 0.08, B.chest)
    if (b > 0.4) for (const s of [-1, 1]) shirt.add(ball(s * 0.085, 1.28, 0.07, 0.085 * (0.8 + b * 0.3), 0.06, 0.05), 0.04, B.chest)
    shirt.add(tube([0, 0.95, 0], [0, 0.9, 0.004], 0.0, 0.0), 0.02, B.hips)
    shirt.add(ball(0, 0.93, 0.002, 0.172 + g * 0.045, 0.1, 0.138 + g * 0.035), 0.06, B.hips)
    shirt.keep(plane(0, 0.922, 0, 0, -1, 0), 0.034).dig(ball(0, D.neck + 0.035, 0.018, 0.076 + b * 0.02, 0.07, 0.078), 0.012)
    shorts.parts.unshift({ f: ball(0, 0.92, 0, 0.152 + b * 0.008 + g * 0.03, 0.115, 0.118 + g * 0.025), k: 0.06, bone: B.hips })
    shorts.keep(plane(0, D.hip - 0.03 - D.th * 0.61, 0, 0, -1, 0), 0.032).keep(plane(0, 0.95, 0, 0, 1, 0), 0.01)

    const body = (x, y, z) => min(shirt.d(x, y, z), skin.d(x, y, z), shorts.d(x, y, z))
    const lo = [-0.72, 0, -0.26], hi = [0.72, 1.52, 0.32], opt = { bones: true, shade: body, ao: 0.05 }
    const add = (geo, m) => { const o = new T.SkinnedMesh(geo, m); o.frustumCulled = false; o.castShadow = o.receiveShadow = true; this.tilt.add(o); o.bind(this.skeleton, new T.Matrix4()); this.mats.push(m); return o }
    const shadow = c.shadow, rimK = shadow ? 1.6 : robot ? 0.4 : 0.32, rimColor = c.aura && shadow ? c.aura : undefined
    const S = (color, o) => mat(color, { rimK, rimColor, ...o })
    this.skinMat = S(c.skin, robot ? { metalness: 0.75, roughness: 0.32 } : { roughness: 0.58 })
    add(fire(skin, lo, hi, 0.0165, opt), this.skinMat)
    const folds = robot ? null : (x, y, z) => { const w = 0.35 + 0.65 * Math.exp(-(((y - 1.0) / 0.09) ** 2)) + (abs(x) > 0.24 ? 0.5 : 0); return 0.0021 * w * (sin(y * 74 + sin(x * 19 + z * 13) * 2.2) + 0.6 * sin(x * 58 - y * 41 + sin(y * 23) * 1.7)) }
    add(fire(shirt, lo, hi, 0.0165, { ...opt, bump: folds, uv: [-0.36, 0.9, 0.36, 1.45] }), S('#ffffff', { map: shirtMap(c, this.name), roughness: robot ? 0.35 : 0.88, metalness: robot ? 0.3 : 0 }))
    add(fire(shorts, lo, hi, 0.0165, { ...opt, bump: robot ? null : (x, y, z) => 0.0024 * (sin(x * 46 + sin(y * 17) * 2 + z * 9) + 0.5 * sin(y * 52 + x * 30)), paint: (x, y, z, n) => (abs(n[0]) > 0.86 && y < 0.95 ? tint(c.trim, c.shorts) : null) }), S(c.shorts, { roughness: 0.8 }))
    add(fire(socks, [-0.3, 0, -0.2], [0.3, 0.3, 0.2], 0.012, opt), S(c.socks, { roughness: 0.95 }))
    add(fire(shoes, [-0.3, -0.02, -0.2], [0.3, 0.2, 0.28], 0.011, { ...opt, paint: (x, y) => (y < 0.03 ? tint('#ffffff', c.shoes) : null) }), S(c.shoes, { roughness: 0.45 }))

    this.buildHands(limbs, m, S)
    this.buildHead(hs, S)
    this.buildRacquet(c.racquet)
    if (c.cape) this.buildCape()
    this.root.scale.setScalar(this.size)
  }

  buildHands(limbs, m, S) {
    const c = this.look
    for (const [s, , , , d, , , , ab] of limbs) {
      // f: along the fingers, u: back of the hand, t: thumb side
      const f = d, t = V(0, 0, 1), u = V().crossVectors(f, t).multiplyScalar(s < 0 ? -1 : 1).normalize(), k = 1.12 + (c.build || 0) * 0.12
      const P = (a, b, e) => [f.x * a * k + u.x * b * k + t.x * e * k, f.y * a * k + u.y * b * k + t.y * e * k, f.z * a * k + u.z * b * k + t.z * e * k]
      const h = new Clay().add(tube(P(-0.02, 0, 0), P(0.03, 0, 0), m * 0.66, 0.03 * k)).add(ball(...P(0.05, 0.004, 0), 0.036 * k), 0.03)
      const fist = s < 0
      for (let i = 0; i < 4; i++) {
        const z = 0.03 - i * 0.02, l = [0.034, 0.038, 0.035, 0.028][i]
        if (fist) h.add(tube(P(0.078, 0.004, z), P(0.088, -0.026, z), 0.0125 * k), 0.012).add(tube(P(0.088, -0.026, z), P(0.058, -0.042, z), 0.012 * k), 0.008)
        else h.add(tube(P(0.075, 0.002, z), P(0.08 + l * 0.7, -0.008, z * 1.12), 0.0125 * k, 0.011 * k), 0.01).add(tube(P(0.08 + l * 0.7, -0.008, z * 1.12), P(0.085 + l * 1.25, -0.03, z * 1.15), 0.0108 * k, 0.0098 * k), 0.006)
      }
      h.add(fist ? tube(P(0.035, -0.012, 0.034), P(0.072, -0.042, 0.03), 0.0145 * k, 0.012 * k) : tube(P(0.03, -0.004, 0.032), P(0.068, -0.018, 0.058), 0.0145 * k, 0.012 * k), 0.015)
      const g = fire(h, [-0.13, -0.13, -0.09], [0.13, 0.13, 0.09], 0.0068, { ao: 0.02 }), o = new T.Mesh(g, this.skinMat)
      o.castShadow = true
      this.bones[ab + 2].add(o)
      if (s < 0 && !c.robot) { // sweatband
        const w = new Clay().add(tube(P(-0.075, 0, 0), P(-0.03, 0, 0), m * 0.72 + 0.006)).keep(plane(...P(-0.03, 0, 0), f.x, f.y, f.z)).keep(plane(...P(-0.075, 0, 0), -f.x, -f.y, -f.z))
        const wm = S(c.band || c.trim, { roughness: 0.95 }); this.mats.push(wm)
        const q = new T.Mesh(fire(w, [-0.13, -0.05, -0.08], [0.1, 0.13, 0.08], 0.009, { ao: 0.02 }), wm)
        // the band belongs to the forearm, whose joint is a forearm's length away
        q.position.copy(f).multiplyScalar(this.dim.fa); this.bones[ab + 1].add(q)
      }
    }
  }

  buildHead(hs, S) {
    const c = this.look, H = this.head = new T.Group(), jaw = c.jaw || 1, bone = this.bones[B.head]
    H.position.set(0, 0.145 * hs, 0.012); H.scale.setScalar(hs); bone.add(H)
    this.headTop = V(0, 0.18, 0)
    const put = (geo, m, shadow = true) => { const o = new T.Mesh(geo, m); o.castShadow = shadow; H.add(o); return o }
    if (c.robot) { this.buildRobotHead(put, S); return }
    const h = new Clay().add(ball(0, 0.034, -0.012, 0.126, 0.136, 0.136)).add(ball(0, -0.05, 0.018, 0.098 * jaw, 0.1, 0.1), 0.06)
      .add(ball(0, -0.112, 0.062, 0.04 * jaw, 0.03, 0.03), 0.05)
    for (const s of [-1, 1]) {
      h.add(ball(s * 0.062, -0.038, 0.075, 0.042), 0.05).add(ball(s * 0.05, 0.062, 0.1, 0.04, 0.02, 0.024), 0.04)
      h.dig(ball(s * 0.049, 0.02, 0.14, 0.034, 0.03, 0.03), 0.03)
    }
    const n = c.nose ?? 1
    h.add(tube([0, 0.018, 0.118], [0, -0.022, 0.138 + n * 0.006], 0.012, 0.018 * n), 0.02).add(ball(0, -0.026, 0.138 + n * 0.008, 0.021 * n, 0.018 * n, 0.02 * n), 0.014)
    for (const s of [-1, 1]) {
      h.add(ball(s * 0.017 * n, -0.03, 0.128, 0.013 * n), 0.012)
      const e = c.ears || 1
      h.add(ball(s * 0.128, 0.0, -0.012, 0.017, 0.036, 0.026), 0.014)
      if (e > 1) h.add(tube([s * 0.13, 0.015, -0.015], [s * 0.158, 0.075, -0.035], 0.02, 0.005), 0.02)
    }
    this.headClay = h
    const old = c.old || 0, wrinkle = (x, y, z) => (old ? 1 - old * 0.14 * (max(0, sin(y * 190 + abs(x) * 26)) ** 3) * (y > 0.05 || (abs(x) > 0.055 && z > 0.05) ? 1 : 0) : 1)
    const blush = (x, y, z) => { const d = Math.hypot(abs(x) - 0.066, (y + 0.032) * 1.2, z - 0.1); return c.shadow ? 0 : max(0, 1 - d / 0.048) * 0.6 + max(0, 1 - Math.hypot(x, y + 0.026, z - 0.15) / 0.034) * 0.45 }
    put(fire(h, [-0.18, -0.17, -0.18], [0.18, 0.2, 0.19], 0.0085, { ao: 0.03, paint: (x, y, z) => { const k = blush(x, y, z), w = wrinkle(x, y, z); return [w * (1 + k * 0.06), w * (1 - k * 0.24), w * (1 - k * 0.24)] } }), this.skinMat)

    if (HAIR[c.hair]) {
      const k = new Clay(); HAIR[c.hair](k)
      const m = S(c.hairColor, { roughness: 0.55, rimK: c.shadow ? 1.6 : 0.4 }); this.mats.push(m); this.hairMat = m
      if (!c.hat || c.hair !== 'none') put(fire(k, [-0.26, -0.34, -0.26], [0.26, 0.3, 0.24], 0.0105, { ao: 0.022 }), m)
      if (c.hair === 'pony') { this.tail = []; const g = new Clay().add(ball(0, -0.06, 0, 0.042, 0.075, 0.042)); const tg = fire(g, [-0.07, -0.16, -0.07], [0.07, 0.04, 0.07], 0.011, { ao: 0.02 }); let p = H, y = 0.13, z = -0.17; for (let i = 0; i < 4; i++) { const o = new T.Mesh(tg, m); o.position.set(0, y, z); o.scale.setScalar(i ? 0.94 : 1.1); o.castShadow = true; p.add(o); this.tail.push(o); p = o; y = -0.105; z = 0 } }
    }
    const eyeW = plain(c.shadow ? c.eye : '#ffffff', { roughness: 0.18, emissive: c.shadow ? c.eye : '#000', emissiveIntensity: 2 }), iris = plain(c.eye || '#4a3120', { roughness: 0.2, emissive: c.eye || '#000', emissiveIntensity: c.eye ? 0.35 : 0 }), black = plain('#0c0a10', { roughness: 0.15 }), spark = new T.MeshBasicMaterial({ color: '#ffffff' })
    this.eyes = [-1, 1].map((s) => {
      const g = new T.Group(); g.position.set(s * 0.049, 0.02, 0.101)
      const r = 0.0315, look = new T.Group(), cap = (a, rr, m) => { const o = new T.Mesh(new T.SphereGeometry(rr, 20, 8, 0, PI * 2, 0, a), m); o.rotation.x = PI / 2; return o }
      look.add(new T.Mesh(new T.SphereGeometry(r, 20, 14), eyeW))
      if (!c.shadow) { look.add(cap(0.58, r * 1.012, iris), cap(0.3, r * 1.028, black)); const hl = cap(0.13, r * 1.045, spark); hl.rotation.set(PI / 2 - 0.36, 0, 0.0); hl.rotation.z = -0.3; look.add(hl) }
      const lid = new T.Mesh(new T.SphereGeometry(r * 1.09, 20, 8, 0, PI * 2, 0, PI / 2), this.skinMat2 || (this.skinMat2 = plain(shadeOf(c.skin, 0.9), { roughness: 0.6 })))
      const low = new T.Mesh(lid.geometry, this.skinMat2); low.rotation.x = PI + 0.7; low.scale.setScalar(0.985)
      if (c.lashes) { const l = new T.Mesh(new T.TorusGeometry(r * 1.1, 0.0034, 6, 20, PI), black); l.rotation.x = PI / 2; lid.add(l) }
      g.add(look, lid, low); H.add(g)
      return { look, lid, s }
    })
    const bc = new Clay().add(tube([-0.026, -0.003, 0], [0.004, 0.004, 0.004], 0.0072, 0.0092)).add(tube([0.004, 0.004, 0.004], [0.03, -0.004, -0.008], 0.0092, 0.004), 0.01)
    const bg = fire(bc, [-0.05, -0.03, -0.03], [0.05, 0.03, 0.03], 0.0045, { ao: 0.01 })
    const bm = S(c.hair === 'antenna' ? '#333' : shadeOf(c.hairColor, old ? 0.95 : 0.8), { roughness: 0.8 }); this.mats.push(bm)
    this.brows = [-1, 1].map((s) => { const o = put(bg, bm, false); o.position.set(s * 0.05, 0.068, 0.131); o.rotation.y = s * 0.33; if (s < 0) o.scale.x = -1; bm.side = T.DoubleSide; o.userData.s = s; return o })
    this.buildMouth(put)
    this.dress(put, S)
  }

  buildMouth(put) {
    const k = document.createElement('canvas'); k.width = 192; k.height = 128
    this.mouth = { k, x: k.getContext('2d'), t: new T.CanvasTexture(k), key: '' }
    this.mouth.t.colorSpace = T.SRGBColorSpace
    const f = this.headClay.d, g = new T.PlaneGeometry(0.105, 0.07, 18, 12), p = g.attributes.position
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i) - 0.074
      let z = 0.2
      for (let n = 0; n < 40; n++) { const d = f(x, y, z); z -= d * 0.8; if (d < 5e-4) break }
      p.setXYZ(i, x, y, max(z, 0.02) + 0.0022)
    }
    g.computeVertexNormals()
    put(g, new T.MeshStandardMaterial({ map: this.mouth.t, transparent: true, roughness: 0.5, polygonOffset: true, polygonOffsetFactor: -2 }), false)
    this.drawMouth(0, 0.2)
  }

  drawMouth(open, smile) {
    const M = this.mouth, c = this.look
    if (!M) return
    open = Math.round(open * 10) / 10; smile = Math.round(smile * 8) / 8
    const key = open + '|' + smile
    if (key === M.key) return
    M.key = key
    const x = M.x, w = 40 + smile * 14 + open * 4, cy = 50 - smile * 5, up = -smile * 15, lo = open * 42
    x.clearRect(0, 0, 192, 128)
    const lip = c.shadow ? c.eye : shadeOf(c.skin, c.lashes ? 0.62 : 0.5)
    x.lineCap = x.lineJoin = 'round'
    x.beginPath(); x.moveTo(96 - w, cy + up); x.quadraticCurveTo(96, cy + smile * 16 - open * 6, 96 + w, cy + up)
    if (open > 0.08) {
      x.quadraticCurveTo(96 + w * 0.8, cy + lo * 0.95 + smile * 10, 96, cy + lo + 6 + smile * 12); x.quadraticCurveTo(96 - w * 0.8, cy + lo * 0.95 + smile * 10, 96 - w, cy + up); x.closePath()
      x.save(); x.fillStyle = c.shadow ? c.eye : '#4a1018'; x.fill(); x.clip()
      if (!c.shadow) {
        x.fillStyle = '#e0626a'; x.beginPath(); x.ellipse(96, cy + lo + 14 + smile * 8, w * 0.55, 15, 0, 0, 7); x.fill()
        x.fillStyle = '#fffdf6'; x.beginPath(); x.moveTo(96 - w, cy + up - 4); x.quadraticCurveTo(96, cy + smile * 16 - open * 6 - 4, 96 + w, cy + up - 4); x.quadraticCurveTo(96, cy + smile * 16 + 14 + open * 3, 96 - w, cy + up - 4); x.fill()
        if (c.fangs) for (const s of [-1, 1]) poly(x, [[96 + s * 20, cy + smile * 9], [96 + s * 32, cy + smile * 5], [96 + s * 27, cy + smile * 9 + 24]], '#fff')
      }
      x.restore()
    }
    x.strokeStyle = lip; x.lineWidth = c.lashes && !c.old ? 8 : 6; x.stroke()
    if (open <= 0.08 && smile > 0.3) { x.lineWidth = 4; for (const s of [-1, 1]) { x.beginPath(); x.arc(96 + s * w, cy + up, 7, s > 0 ? -1 : PI - 1, s > 0 ? 1 : PI + 1); x.stroke() } }
    if (open <= 0.08 && c.fangs) for (const s of [-1, 1]) poly(x, [[96 + s * 18, cy + smile * 7], [96 + s * 27, cy + smile * 4], [96 + s * 23, cy + smile * 7 + 15]], '#fff')
    M.t.needsUpdate = true
  }

  /** Glasses, hats, bands and other things people wear on their heads. */
  dress(put, S) {
    const c = this.look, H = this.head
    if (c.glasses) {
      const dark = plain(c.glasses === 'goggles' ? c.trim : c.old ? '#b98a4a' : '#22242c', { roughness: 0.3, metalness: c.old ? 0.6 : 0.1 }), glass = new T.MeshPhysicalMaterial({ color: '#dff1ff', transparent: true, opacity: 0.16, roughness: 0.05, metalness: 0, envMapIntensity: 2 })
      const r = c.glasses === 'round' ? 0.04 : 0.038, sq = c.glasses !== 'round', th = c.glasses === 'goggles' ? 0.0075 : 0.0048
      for (const s of [-1, 1]) {
        const pts = []; for (let i = 0; i < 28; i++) { const a = i / 28 * PI * 2, p = sq ? 4 : 2, q = (abs(cos(a)) ** p + abs(sin(a)) ** p) ** (-1 / p); pts.push(V(cos(a) * r * q * 1.06, sin(a) * r * q * (sq ? 0.82 : 1), 0)) }
        const cv = new T.CatmullRomCurve3(pts, true), rim = put(new T.TubeGeometry(cv, 40, th, 8, true), dark)
        const len = put(new T.ShapeGeometry(new T.Shape(pts.map((p) => new T.Vector2(p.x, p.y)))), glass, false)
        for (const o of [rim, len]) { o.position.set(s * 0.051, 0.016, 0.146); o.rotation.y = s * 0.2 }
        const arm = put(new T.TubeGeometry(new T.CatmullRomCurve3([V(s * 0.094, 0.02, 0.135), V(s * 0.132, 0.022, 0.06), V(s * 0.138, 0.018, -0.02)]), 12, c.glasses === 'goggles' ? 0.008 : 0.004, 6), dark)
        arm.castShadow = false
      }
      put(new T.TubeGeometry(new T.CatmullRomCurve3([V(-0.014, 0.022, 0.149), V(0, 0.028, 0.153), V(0.014, 0.022, 0.149)]), 8, th, 6), dark, false)
    }
    if (c.band && !c.hat) {
      const k = new Clay().add(ball(0, 0.034, -0.012, 0.148, 0.158, 0.156)).keep(plane(0, 0.118, 0, 0, 1, -0.12)).keep(plane(0, 0.082, 0, 0, -1, 0.12))
      const m = S(c.band, { roughness: 0.95 }); this.mats.push(m)
      put(fire(k, [-0.18, 0, -0.2], [0.18, 0.18, 0.18], 0.0095, { ao: 0.02 }), m)
    }
    if (c.moustache) {
      const k = new Clay(), y = -0.05
      if (c.moustache === 'broom') for (const s of [-1, 1]) k.add(tube([s * 0.006, y, 0.135], [s * 0.052, y - 0.014, 0.112], 0.0155, 0.009), 0.012)
      else for (const s of [-1, 1]) k.add(tube([s * 0.004, y, 0.136], [s * 0.045, y - 0.008, 0.122], 0.0085, 0.0075), 0.008).add(tube([s * 0.045, y - 0.008, 0.122], [s * 0.074, y + 0.012, 0.114], 0.0075, 0.005), 0.008).add(tube([s * 0.074, y + 0.012, 0.114], [s * 0.066, y + 0.03, 0.114], 0.005, 0.0032), 0.006)
      put(fire(k, [-0.11, -0.1, 0.06], [0.11, 0.01, 0.18], 0.0058, { ao: 0.012 }), this.hairMat)
    }
    if (c.hat) {
      const m = S(c.hat, { roughness: 0.7, side: T.DoubleSide, vertexColors: false }), g = new T.Group()
      const top = new T.Mesh(new T.LatheGeometry([[0, 0.24], [0.118, 0.24], [0.124, 0.232], [0.112, 0.1], [0.108, 0.008], [0.19, 0.0], [0.2, 0.012], [0.196, 0.016], [0.112, 0.01]].map((p) => new T.Vector2(...p)), 36), m)
      const band = new T.Mesh(new T.CylinderGeometry(0.1125, 0.11, 0.04, 36, 1, true), S(c.trim, { roughness: 0.5, vertexColors: false }))
      band.position.y = 0.035; g.add(top, band); g.position.set(0, 0.108, -0.012); g.rotation.x = -0.14; g.rotation.z = 0.08; top.castShadow = true; H.add(g); this.hat = g; this.mats.push(m)
    }
    if (c.headphones) {
      const m = plain(c.headphones, { roughness: 0.35 }), d = plain('#1b1b2a', { roughness: 0.6 }), a = put(new T.TorusGeometry(0.158, 0.012, 8, 28, PI), m); a.position.set(0, 0.03, -0.012)
      for (const s of [-1, 1]) { const o = put(new T.CylinderGeometry(0.047, 0.05, 0.036, 24), m); o.rotation.z = PI / 2; o.position.set(s * 0.158, 0.012, -0.012); const q = put(new T.TorusGeometry(0.038, 0.014, 8, 20), d); q.rotation.y = PI / 2; q.position.set(s * 0.141, 0.012, -0.012) }
    }
    if (c.beard) { const k = new Clay().add(ball(0, -0.07, 0.03, 0.106, 0.092, 0.104)).keep(plane(0, -0.05, 0.05, 0, 1, 0.5), 0.02).dig(ball(0, -0.072, 0.15, 0.04, 0.026, 0.05), 0.012); put(fire(k, [-0.15, -0.2, -0.1], [0.15, 0, 0.18], 0.009, { ao: 0.02 }), this.hairMat) }
  }

  buildRobotHead(put, S) {
    const c = this.look, m = this.skinMat, dark = plain('#141a22', { roughness: 0.15 })
    const h = new Clay().add(box(0, 0.02, 0, 0.138, 0.118, 0.118, 0.045))
    put(fire(h, [-0.2, -0.15, -0.16], [0.2, 0.18, 0.16], 0.01, { ao: 0.02 }), m)
    const scr = new Clay().add(box(0, 0.02, 0.108, 0.114, 0.088, 0.018, 0.016)); put(fire(scr, [-0.15, -0.1, 0.06], [0.15, 0.14, 0.15], 0.007, { ao: 0.01 }), S('#141a22', { roughness: 0.15 }))
    for (const s of [-1, 1]) { const o = put(new T.CylinderGeometry(0.04, 0.046, 0.034, 20), plain(c.trim, { roughness: 0.4 })); o.rotation.z = PI / 2; o.position.set(s * 0.15, 0.02, 0) }
    const k = new Clay(); HAIR.antenna(k); put(fire(k, [-0.05, 0.12, -0.05], [0.05, 0.29, 0.05], 0.006, { ao: 0.01 }), S(c.trim))
    const cv = document.createElement('canvas'); cv.width = 256; cv.height = 192
    const t = new T.CanvasTexture(cv); t.colorSpace = T.SRGBColorSpace
    const g = new T.Mesh(new T.PlaneGeometry(0.21, 0.158), new T.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false })); g.position.set(0, 0.02, 0.1285); this.head.add(g)
    this.led = { cv, x: cv.getContext('2d'), t, key: '' }
    put(new T.CylinderGeometry(0.05, 0.06, 0.08, 16), dark).position.set(0, -0.13, 0)
  }
  drawLed(open, smile, lid, angry) {
    const L = this.led, key = [Math.round(open * 6), Math.round(smile * 5), lid > 0.8, angry, Math.round(this.eyeX * 6)].join()
    if (key === L.key) return
    L.key = key
    const x = L.x, col = angry ? '#ff4b3a' : '#6ff2ff', dx = this.eyeX * 14
    x.clearRect(0, 0, 256, 192); x.fillStyle = x.strokeStyle = col; x.shadowColor = col; x.shadowBlur = 14; x.lineCap = 'round'
    for (const s of [-1, 1]) {
      if (lid > 0.8) { x.fillRect(128 + s * 56 - 20 + dx, 72, 40, 8); continue }
      if (smile > 0.7) { x.lineWidth = 11; x.beginPath(); x.arc(128 + s * 56 + dx, 88, 20, PI, 0); x.stroke(); continue }
      x.beginPath(); x.roundRect(128 + s * 56 - 17 + dx, 48, 34, 48, 12); x.fill()
      if (angry) { x.globalCompositeOperation = 'destination-out'; x.shadowBlur = 0; poly(x, s < 0 ? [[40, 40], [110, 74], [110, 30]] : [[216, 40], [146, 74], [146, 30]], '#000'); x.globalCompositeOperation = 'source-over'; x.shadowBlur = 14; x.fillStyle = col }
    }
    x.lineWidth = 9; x.beginPath()
    for (let i = 0; i <= 10; i++) { const u = i / 10 - 0.5, y = 142 + smile * (0.25 - u * u) * 70 + (i % 2 ? open * 16 : -open * 16); i ? x.lineTo(128 + u * 110, y) : x.moveTo(128 + u * 110, y) }
    x.stroke(); L.t.needsUpdate = true
  }

  buildRacquet(color) {
    const g = this.racquet = new T.Group(), frame = lit(new T.MeshStandardMaterial({ color, roughness: 0.28, metalness: 0.35 }), '#ffffff', 0.5), grip = plain('#20222a', { roughness: 0.95 })
    this.mats.push(frame)
    const pts = []; for (let i = 0; i <= 40; i++) { const a = -PI / 2 + 0.34 + (i / 40) * (PI * 2 - 0.68), w = 0.108 + 0.012 * sin(a); pts.push(V(cos(a) * w, 0.345 + sin(a) * 0.142, 0)) }
    const throat = [V(-0.012, 0.1, 0), ...pts.reverse(), V(0.012, 0.1, 0)]
    const tube1 = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(throat), 90, 0.0088, 8), frame); tube1.scale.z = 1.5
    const handle = new T.Mesh(new T.CylinderGeometry(0.0165, 0.019, 0.2, 10), grip); handle.position.y = 0.015
    const butt = new T.Mesh(new T.SphereGeometry(0.021, 10, 8), frame); butt.position.y = -0.088
    const cv = document.createElement('canvas'); cv.width = cv.height = 128; const x = cv.getContext('2d'); x.strokeStyle = 'rgba(255,255,255,.95)'; x.lineWidth = 2; for (let i = 4; i < 128; i += 9) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 128); x.moveTo(0, i); x.lineTo(128, i); x.stroke() }
    const t = new T.CanvasTexture(cv), s = new T.Mesh(new T.CircleGeometry(1, 30), new T.MeshBasicMaterial({ map: t, transparent: true, side: T.DoubleSide, opacity: 0.75, depthWrite: false }))
    s.scale.set(0.112, 0.142, 1); s.position.y = 0.345
    g.add(tube1, handle, butt, s); g.traverse((o) => { if (o.isMesh && o !== s) o.castShadow = true })
    this.tilt.add(g); this.frameMat = frame
    this.big = 1
  }

  buildCape() {
    const c = this.look, g = new T.PlaneGeometry(1, 1, 10, 12), front = plain(c.cape, { roughness: 0.75, side: T.BackSide }), back = plain(c.capeIn, { roughness: 0.6, side: T.FrontSide })
    const o = new T.Mesh(g, front), i = new T.Mesh(g, back)
    o.frustumCulled = i.frustumCulled = false; o.castShadow = true
    this.tilt.add(o, i); this.cape = g; this.capeSway = V()
    this.mats.push(front, back)
  }

  /* ---------- motion ---------- */
  do(act) { if (this.act !== act) { this.act = act; this.actT = 0 } }

  /**
   * s: { x, z, vx, vz, face (yaw to turn to), look (world point), swing: {k, pos, side, done}, prep: {w, side, y}, frozen, tired }
   */
  update(dt, s) {
    if (s.frozen) dt = 0
    this.time += dt; this.actT += dt
    const t = this.time, a = this.actT, W = this.want, P = this.pose, size = this.size
    this.root.position.set(s.x, 0, s.z)
    let dy = ((s.face ?? PI) - this.yaw) % (PI * 2); if (dy > PI) dy -= PI * 2; if (dy < -PI) dy += PI * 2
    this.yaw += dy * (1 - Math.exp(-dt * 11)); this.root.rotation.y = this.yaw
    const cy = cos(this.yaw), sy = sin(this.yaw), local = (v, out) => { const x = v.x - s.x, z = v.z - s.z; return out.set((x * cy - z * sy) / size, v.y / size, (x * sy + z * cy) / size) }
    const lvx = (s.vx * cy - s.vz * sy) / size, lvz = (s.vx * sy + s.vz * cy) / size, sp = Math.hypot(lvx, lvz)

    Object.assign(W, READY)
    let rate = 13, fall = 0, lift = 0
    const breathe = sin(t * (s.tired ? 7 : 2.6)) * (s.tired ? 0.035 : 0.012)
    W.cp += breathe; W.hy += breathe * 0.4
    const bounce = sin(t * 7) * 0.012; W.hy += bounce

    /* legs that go where the player goes */
    if (sp > 0.25) {
      const f = 1.45 + sp * 0.3, A = min(0.44, sp / (4 * f)) , ux = lvx / sp, uz = lvz / sp, run = min(1, sp / 4)
      this.phase = (this.phase + dt * f) % 1
      for (const [side, o] of [['R', 0], ['L', 0.5]]) {
        const u = (this.phase + o) % 1, st = u < 0.5, w = st ? 1 - u * 4 : -1 + 2 * ease((u - 0.5) * 2), up = st ? 0 : sin((u - 0.5) * 2 * PI)
        const sgn = side === 'R' ? -1 : 1
        W['a' + side] = sgn * lerp(0.17, 0.1, run) + ux * w * A; W['c' + side] = uz * w * A + 0.02; W['b' + side] = up * (0.07 + run * 0.14)
        W['p' + side] = st ? max(0, u - 0.36) * 4.2 * run : up * 0.75 * run
      }
      W.hy += -0.02 * run + abs(sin(this.phase * PI * 2)) * 0.045 * run
      W.hp += clamp(lvz * 0.045, -0.12, 0.26); W.hr += clamp(-lvx * 0.035, -0.18, 0.18)
      W.cw = sin(this.phase * PI * 2) * 0.18 * run
      const sw = cos(this.phase * PI * 2)
      W.Lz += sw * 0.22 * run; W.Ly -= 0.04 * run; W.Lx += 0.03; W.Rz -= sw * 0.08 * run
      rate = 24
    }
    if (EMOTES[this.act]) { const r = EMOTES[this.act](W, a, t, this); if (r) { fall = r.fall || 0; lift = r.lift || 0; rate = r.rate || 11 } }
    if (s.tired) { W.np += 0.3; W.cp += 0.22; W.jaw = 0.5 + breathe * 6; W.brow = 0.5; W.lid = 0.45 }
    if (s.mood) Object.assign(W, s.mood)

    /* the swing */
    this.trailOn = false
    let direct = 0
    if (s.prep && !s.swing) this.windup(W, s.prep.side, s.prep.y / size, s.prep.w)
    if (s.swing) {
      const k = s.swing.k, side = s.swing.side, c = local(s.swing.pos, _v), low = clamp((0.95 - c.y) * 0.55, 0, 0.36)
      if (k < -0.11) this.windup(W, side, c.y, 1)
      else if (k < 0.42) {
        direct = k < 0.22 ? 1 : 1 - (k - 0.22) / 0.2
        const over = clamp((c.y - 1.55) * 3, 0, 1), sg = -side
        const wind = this.windPose(side, c.y), foll = { h: [sg * -0.24, lerp(1.28, 0.95, over), 0.3], d: [sg * -0.62, 0.42, -0.35] }
        const S0 = _w.set(sg * this.dim.sh * 0.6, 1.28 - low, 0.06), d = _u.copy(c).sub(S0), L = d.length(); d.divideScalar(L || 1)
        const reach = clamp(L - 0.4, 0.16, 0.5), mid = { h: [S0.x + d.x * reach, S0.y + d.y * reach, S0.z + d.z * reach], d: [d.x, d.y, d.z] }
        let from, to, u
        if (k < 0) { from = wind; to = mid; u = clamp((k + 0.11) / 0.11, 0, 1); u = u * u * (1.6 - 0.6 * u) } else { from = mid; to = foll; u = 1 - (1 - clamp(k / 0.2, 0, 1)) ** 2 }
        const bulge = k < 0 ? sin(u * PI) * 0.14 : sin(u * PI) * 0.12
        const mix = (i) => lerp(from.h[i], to.h[i], u), mixd = (i) => lerp(from.d[i], to.d[i], u)
        W.Rx = mix(0) + (k < 0 ? sg * bulge : 0); W.Ry = mix(1); W.Rz = mix(2) + (k >= 0 ? bulge : 0); W.rx = mixd(0); W.ry = mixd(1); W.rz = mixd(2)
        const tw = k < 0 ? lerp(sg * 0.85, sg * 0.1, u) : lerp(sg * 0.1, -sg * 0.75, u)
        W.cw = tw; W.hw = tw * 0.4; W.nw = -tw * 0.8
        W.hy = -0.08 - low; W.hp = 0.16 + low * 0.9; W.cp = 0.14 + low * 0.7; W.np = -0.2 - low * 0.8 - over * 0.3
        if (sp < 1.5) { W.aR = -0.24; W.cR = side > 0 ? -0.14 : 0.2; W.aL = 0.24; W.cL = side > 0 ? 0.2 : -0.14 }
        W.Lx = 0.34; W.Ly = 1.12; W.Lz = 0.12 - tw * 0.1
        W.jaw = 0.55; W.brow = -0.7; W.smile = -0.2
        this.trailOn = k > -0.1 && k < 0.16
      }
    }
    if (s.dive !== undefined && s.dive !== null) {
      // flat out: tip toward the dive and slide
      const d = s.dive, u = clamp(d / 0.2, 0, 1), back = clamp((d - 0.5) / 0.3, 0, 1), k = u * (1 - back)
      fall = 0; this.tilt.rotation.x = k * 1.12; lift = -k * 0.03 + sin(min(1, d / 0.34) * PI) * 0.18
      W.aR = -0.12; W.aL = 0.14; W.cR = -0.3 * k; W.cL = -0.42 * k; W.bR = 0.12 * k; W.bL = 0.26 * k; W.pR = W.pL = 1 * k; W.hy = -0.2 * k; W.Lz = 0.5; W.Ly = 1.2; W.np = -0.75 * k; W.jaw = 0.8
      if (!s.swing) { W.Rx = -0.2; W.Ry = 1.42; W.Rz = 0.34; W.rx = -0.1; W.ry = 0.85; W.rz = 0.5 }
      rate = 26
    } else this.tilt.rotation.x *= Math.exp(-dt * 10)
    if (fall) this.tilt.rotation.x = -fall * PI / 2 * 0.97
    this.tilt.position.y += ((fall ? 0.13 * fall : 0) + lift - this.tilt.position.y) * (1 - Math.exp(-dt * 24))
    this.tilt.position.z = fall * 0.75

    const k1 = 1 - Math.exp(-dt * rate), k2 = lerp(k1, 1, direct), arm = new Set(['Rx', 'Ry', 'Rz', 'rx', 'ry', 'rz', 'cw', 'hw'])
    for (const n of NUM) P[n] += (W[n] - P[n]) * (direct && arm.has(n) ? k2 : k1)
    this.solve(P, s.swing && direct > 0.5)
    this.animateFace(dt, s, local)
    if (this.cape) this.moveCape(dt, lvx, lvz, sp)
    if (this.tail) { const sway = clamp(-lvz * 0.1, -0.5, 0.9); this.tail.forEach((o, i) => { o.rotation.x += ((i ? 0.12 : 0.5) + sway * (i ? 0.25 : 0.5) + sin(t * 9 - i) * 0.05 * min(1, sp) - o.rotation.x) * (1 - Math.exp(-dt * (12 - i * 2))); o.rotation.z += (clamp(lvx * 0.07, -0.4, 0.4) + sin(t * 8 - i * 0.8) * 0.06 * min(1, sp) - o.rotation.z) * (1 - Math.exp(-dt * 8)) }) }
  }

  windPose(side, y) {
    const sg = -side
    if (y > 1.55) return { h: [-0.3, 1.5, -0.12], d: [-0.15, 0.45, -0.9] }
    const low = clamp((0.95 - y) * 0.4, 0, 0.3)
    return side > 0 ? { h: [sg * 0.42, 1.3 - low, -0.2], d: [sg * -0.1, 0.92, -0.42] } : { h: [sg * 0.26, 1.2 - low, 0.06], d: [sg * 0.4, 0.86, -0.36] }
  }
  windup(W, side, y, w) {
    const p = this.windPose(side, y), sg = -side, low = clamp((0.95 - y) * 0.4, 0, 0.26)
    W.Rx = lerp(W.Rx, p.h[0], w); W.Ry = lerp(W.Ry, p.h[1], w); W.Rz = lerp(W.Rz, p.h[2], w)
    W.rx = lerp(W.rx, p.d[0], w); W.ry = lerp(W.ry, p.d[1], w); W.rz = lerp(W.rz, p.d[2], w)
    W.cw = lerp(W.cw, sg * 0.85, w); W.hw = lerp(W.hw, sg * 0.35, w); W.nw = lerp(W.nw, -sg * 0.65, w)
    W.hy -= low * w; W.cp += low * 0.6 * w; W.Lx = lerp(W.Lx, side > 0 ? -0.02 : 0.2, w); W.Lz = lerp(W.Lz, 0.42, w); W.Ly = lerp(W.Ly, 1.12, w)
    W.brow = lerp(W.brow, -0.6, w)
  }

  solve(P, swinging) {
    const D = this.dim, b = this.bones, R = this.rest
    const hq = b[0].quaternion.setFromEuler(_e.set(P.hp, P.hw, P.hr, 'YXZ'))
    b[0].position.set(P.hx, D.hip + P.hy, P.hz)
    const cq = b[1].quaternion.copy(hq).multiply(_q.setFromEuler(_e.set(P.cp, P.cw, P.cr, 'YXZ')))
    b[1].position.copy(R[1]).sub(R[0]).applyQuaternion(hq).add(b[0].position)
    b[2].quaternion.copy(cq).multiply(_q.setFromEuler(_e.set(P.np, P.nw, P.nr, 'YXZ')))
    b[2].position.copy(R[2]).sub(R[1]).applyQuaternion(cq).add(b[1].position)
    // legs
    for (const [i, s] of [[9, 'R'], [12, 'L']]) {
      b[i].position.copy(R[i]).sub(R[0]).applyQuaternion(hq).add(b[0].position)
      const pitch = P['p' + s], sg = s === 'R' ? -1 : 1, foot = _u.set(P['a' + s], 0.08 + P['b' + s] + sin(max(0, pitch)) * 0.09, P['c' + s] - sin(max(0, pitch)) * 0.05)
      this.limb(i, foot, D.th, D.shn, _w.set(sg * 0.14, 0.12, 1), V0, FWD)
      b[i + 2].position.copy(this.end); b[i + 2].quaternion.setFromEuler(_e.set(pitch, sg * 0.2, 0, 'YXZ'))
    }
    // arms
    for (const [i, s] of [[3, 'R'], [6, 'L']]) {
      b[i].position.copy(R[i]).sub(R[1]).applyQuaternion(cq).add(b[1].position)
      const sg = s === 'R' ? -1 : 1, h = _u.set(P[s + 'x'], P[s + 'y'], P[s + 'z'])
      this.limb(i, h, D.ua, D.fa, _w.set(sg * 0.55, -0.75, -0.45), this.armRest[s === 'R' ? 0 : 1], BACK)
      b[i + 2].position.copy(this.end); b[i + 2].quaternion.copy(b[i + 1].quaternion)
    }
    // racquet in the fist
    const d = this.rd || (this.rd = V()); d.set(P.rx, P.ry, P.rz); if (d.lengthSq() < 1e-4) d.set(0, 1, 0); d.normalize()
    const r = this.racquet, n = _w.set(0, 0.05, 1).addScaledVector(d, -_w.dot(d)); if (n.lengthSq() < 0.05) n.set(-1, 0, 0).addScaledVector(d, d.x); n.normalize()
    const x = _a.crossVectors(d, n).normalize(); _m.makeBasis(x, d, _b.crossVectors(x, d)); r.quaternion.setFromRotationMatrix(_m)
    r.scale.setScalar(this.big)
    // turn the fist so it wraps the handle
    const fore = _c.copy(this.end).sub(b[4].position).normalize(); fore.set(...(this.lastFore = [b[5].position.x - b[4].position.x, b[5].position.y - b[4].position.y, b[5].position.z - b[4].position.z])).normalize()
    const f = _v.copy(fore).addScaledVector(d, -fore.dot(d)); if (f.lengthSq() < 0.04) f.copy(n); f.normalize()
    const f0 = this.armRest[0], M = _m.makeBasis(f, d, _b.crossVectors(f, d)), M0 = _m2.makeBasis(f0, FWD, _a.crossVectors(f0, FWD)).invert()
    b[5].quaternion.setFromRotationMatrix(M.multiply(M0))
    r.position.copy(b[5].position).addScaledVector(f, 0.058).addScaledVector(d, -0.01)
    this.tipLocal = this.tipLocal || V(); this.tipLocal.copy(r.position).addScaledVector(d, 0.36 * this.big)
  }

  /** Two-bone reach. Bones rest pointing along dir (V0 means straight down), bending toward pole. */
  limb(i, target, l1, l2, pole, dir, bend) {
    const b = this.bones, a = b[i].position, d = _v.copy(target).sub(a), rest = dir === V0 ? DOWN : dir
    let L = d.length(); const m = (l1 + l2) * 0.998
    if (L > m) { d.multiplyScalar(m / L); L = m } else if (L < 0.12) { L = 0.12; d.setLength(L) }
    this.end = this.end || V(); this.end.copy(a).add(d); d.divideScalar(L)
    const c = clamp((l1 * l1 + L * L - l2 * l2) / (2 * l1 * L), -1, 1), h = l1 * Math.sqrt(1 - c * c)
    const p = _w2.copy(pole).addScaledVector(d, -pole.dot(d)).normalize()
    b[i + 1].position.copy(a).addScaledVector(d, l1 * c).addScaledVector(p, h)
    const inv = basis(rest, bend, _m2).invert(); _m3.copy(inv)
    basis(_w3.copy(b[i + 1].position).sub(a), p, _m2); b[i].quaternion.setFromRotationMatrix(_m2.multiply(_m3))
    basis(_w3.copy(this.end).sub(b[i + 1].position), p, _m2); b[i + 1].quaternion.setFromRotationMatrix(_m2.multiply(_m3))
  }

  animateFace(dt, s, local) {
    const P = this.pose
    this.blink -= dt; if (this.blink < -0.13) this.blink = 1.5 + Math.random() * 3.5
    const shut = this.blink < 0 ? 1 : 0
    let ex = 0, ey = 0
    if (s.look) {
      const g = local(s.look, _v); this.gaze.lerp(g, 1 - Math.exp(-dt * 16))
      const h = _w.copy(this.gaze).sub(_u.set(0, 1.6, 0)).applyQuaternion(_q.copy(this.bones[2].quaternion).invert()).normalize()
      ex = clamp(Math.atan2(h.x, max(0.15, h.z)), -0.62, 0.62); ey = clamp(-Math.asin(clamp(h.y, -1, 1)), -0.45, 0.45)
      // the head helps the eyes
      this.hx = lerp(this.hx || 0, clamp(ex * 0.9, -0.6, 0.6), 1 - Math.exp(-dt * 9)); this.hyy = lerp(this.hyy || 0, ey * 0.7, 1 - Math.exp(-dt * 9))
      this.bones[2].quaternion.multiply(_q.setFromEuler(_e.set(this.hyy, this.hx, 0, 'YXZ')))
    }
    this.eyeX = ex
    const talk = s.talk ? abs(sin(this.time * 19)) * 0.6 * (sin(this.time * 7.3) * 0.5 + 0.6) : 0
    const open = clamp(P.jaw + talk, 0, 1)
    if (this.led) { this.drawLed(open, P.smile, shut ? 1 : P.lid, s.angry || P.brow < -0.8); return }
    if (!this.eyes) return
    for (const e of this.eyes) { e.look.rotation.set(ey, ex * 0.85, 0); e.lid.rotation.x = shut ? 0.75 : lerp(-0.72, 0.75, clamp(P.lid + max(0, ey) * 0.3, 0, 1)) }
    for (const o of this.brows) { const k = o.userData.s; o.rotation.z = -k * P.brow * 0.42; o.position.y = 0.068 + (P.brow > 0 ? P.brow * 0.012 : P.brow * 0.01) + P.jaw * 0.004 }
    this.drawMouth(open, P.smile)
  }

  moveCape(dt, lvx, lvz, sp) {
    const p = this.cape.attributes.position, t = this.time, q = this.capeSway
    q.x += (-lvx * 0.1 - q.x) * (1 - Math.exp(-dt * 6)); q.z += (min(0, -lvz * 0.13) - q.z) * (1 - Math.exp(-dt * 6))
    const flare = (this.flare = (this.flare || 0) * Math.exp(-dt * 2.4)), c = this.bones[1]
    for (let j = 0, i = 0; j <= 12; j++) for (let k = 0; k <= 10; k++, i++) {
      const v = j / 12, u = k / 10 - 0.5, w = (0.36 + (this.look.build || 0) * 0.1 + v * (0.34 + flare * 0.9)), wrap = (1 - v * 0.7) * u * u * 0.5
      _v.set(u * w, 0.3 - v * 0.95 + flare * v * 0.5, -0.115 + wrap - v * 0.07 - flare * v * 0.3).applyQuaternion(c.quaternion).add(c.position)
      _v.x += q.x * v * v * 1.4; _v.z += q.z * v * v * 1.5 + sin(t * 5 + v * 5 + u * 5) * 0.03 * v * (1 + sp * 0.4); _v.y = max(0.05, _v.y + abs(q.z) * v * v * 0.7 + sin(t * 4.2 + u * 9 + v * 3) * 0.01 * v)
      p.setXYZ(i, _v.x, _v.y, _v.z)
    }
    p.needsUpdate = true; this.cape.computeVertexNormals()
  }

  /** Makes the whole body glow for a moment. */
  flash(color, k) { for (const m of this.mats) if (m.userData.flash) m.userData.flash.value.set(color).multiplyScalar(k) }
  headWorld(out) { return this.head.getWorldPosition(out) }
  tipWorld(out) { return this.tilt.localToWorld(out.copy(this.tipLocal)) }
  dispose() { this.root.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) for (const m of [].concat(o.material)) { m.map?.dispose(); m.dispose() } }); this.root.removeFromParent() }
}
const V0 = V(), DOWN = V(0, -1, 0), FWD = V(0, 0, 1), BACK = V(0, 0, -1), _w2 = V(), _w3 = V(), _m3 = new T.Matrix4()
const tint = (to, from) => { const a = new T.Color(to), b = new T.Color(from); return [min(20, (a.r + 0.004) / (b.r + 0.004)), min(20, (a.g + 0.004) / (b.g + 0.004)), min(20, (a.b + 0.004) / (b.b + 0.004))] }

/* ---------- emotes: how people feel about it ---------- */
const EMOTES = {
  ready() {},
  idle(W, a, t) { W.hy = -0.015 + sin(t * 2) * 0.006; W.hp = 0.02; W.cp = 0.02; W.np = 0; W.nr = sin(t * 0.9) * 0.05; W.Rx = -0.3; W.Ry = 0.86; W.Rz = 0.14; W.rx = -0.1; W.ry = -0.5; W.rz = 0.75; W.Lx = 0.27; W.Ly = 0.98; W.Lz = 0.04; W.smile = 0.4 },
  pump(W, a) { const k = abs(sin(a * 8)) * Math.exp(-a * 0.6); W.hy = -0.1 + k * 0.05; W.Lx = 0.2; W.Ly = 1.12 + k * 0.28; W.Lz = 0.3; W.Rx = -0.32; W.Ry = 1.0; W.cw = 0.2; W.jaw = 0.8; W.smile = 0.7; W.brow = -0.5 },
  jump(W, a) { const u = (a * 1.7) % 1, k = sin(min(1, u * 1.5) * PI); W.Rx = -0.34; W.Ry = 1.72; W.Rz = 0.08; W.rx = -0.25; W.ry = 1; W.rz = 0.1; W.Lx = 0.36; W.Ly = 1.74; W.Lz = 0.08; W.hy = -0.1 + (u < 0.66 ? 0.1 : -0.08); W.bR = k * 0.06; W.bL = k * 0.1; W.pR = W.pL = k * 0.5; W.jaw = 1; W.smile = 1; W.brow = 0.8; W.np = -0.25; W.cp = -0.1; W.hp = 0; return { lift: k * 0.3, rate: 18 } },
  flex(W, a) { const k = 0.5 + 0.5 * sin(a * 5); W.Rx = -0.42; W.Ry = 1.56 + k * 0.03; W.Rz = 0.05; W.rx = 0.5; W.ry = 0.6; W.rz = -0.3; W.Lx = 0.42; W.Ly = 1.56 + k * 0.03; W.Lz = 0.02; W.cp = -0.12; W.hp = 0; W.np = -0.05; W.nw = sin(a * 1.6) * 0.5; W.smile = 0.8; W.brow = -0.6 },
  dance(W, a, t) { const b = a * 7.2; W.hx = sin(b) * 0.08; W.hr = sin(b) * 0.12; W.cr = -sin(b) * 0.2; W.hy = -0.08 - abs(cos(b)) * 0.05; W.Lx = 0.36; W.Ly = 1.35 + sin(b) * 0.3; W.Lz = 0.25; W.Rx = -0.36; W.Ry = 1.35 - sin(b) * 0.3; W.Rz = 0.25; W.bR = max(0, sin(b)) * 0.09; W.bL = max(0, -sin(b)) * 0.09; W.nr = sin(b) * 0.2; W.smile = 0.9; W.jaw = 0.4; return { rate: 20 } },
  bow(W, a) { const k = sin(min(1, a / 1.5) * PI); W.hp = 0.1 + k * 0.75; W.cp = k * 0.35; W.np = k * 0.2; W.Lx = 0.45; W.Ly = 1.05; W.Lz = -0.1 + k * 0.1; W.Rx = lerp(-0.3, 0.12, k); W.Ry = lerp(1, 1.05, k); W.Rz = 0.26; W.cL = -0.2; W.smile = 0.7 },
  laugh(W, a) { const k = sin(a * 17) * 0.03; W.cp = -0.12 + k * 2; W.np = -0.35 + k; W.hy = -0.03 + k; W.Lx = 0.1; W.Ly = 1.08; W.Lz = 0.24; W.Rx = -0.34; W.Ry = 0.95; W.Rz = 0.1; W.jaw = 0.9; W.smile = 1; W.lid = 0.6; W.brow = 0.6 },
  point(W, a) { W.Rx = -0.16; W.Ry = 1.4; W.Rz = 0.5; W.rx = 0.05; W.ry = 0.12; W.rz = 1; W.cw = 0.35; W.cp = 0.02; W.hp = 0.04; W.Lx = 0.24; W.Ly = 0.98; W.Lz = -0.02; W.smile = 0.6; W.brow = -0.6; W.hy = -0.02 },
  sad(W, a, t) { W.cp = 0.42; W.hp = 0.1; W.np = 0.35; W.nw = sin(t * 2.4) * 0.22; W.Rx = -0.24; W.Ry = 0.78; W.Rz = 0.18; W.rx = 0; W.ry = -0.8; W.rz = 0.4; W.Lx = 0.24; W.Ly = 0.78; W.Lz = 0.16; W.smile = -0.9; W.brow = 0.9; W.lid = 0.45 },
  rage(W, a) { const k = sin(a * 30) * 0.012; W.hx = k; W.Lx = 0.28; W.Ly = 1.2 + abs(sin(a * 9)) * 0.2; W.Lz = 0.28; W.Rx = -0.28; W.Ry = 1.2 + abs(cos(a * 9)) * 0.2; W.cp = 0.25; W.jaw = 0.9; W.smile = -0.8; W.brow = -1; W.bR = max(0, sin(a * 14)) * 0.12; W.bL = max(0, -sin(a * 14)) * 0.12; return { rate: 22 } },
  shrug(W, a) { const k = sin(min(1, a / 1.2) * PI); W.Rx = -0.42; W.Ry = 1.02 + k * 0.14; W.Rz = 0.2; W.rx = -0.8; W.ry = 0.5; W.rz = 0.3; W.Lx = 0.42; W.Ly = 1.02 + k * 0.14; W.Lz = 0.2; W.nr = 0.2 * k; W.smile = -0.4; W.brow = 0.8; W.hp = 0; W.cp = 0 },
  kiss(W, a) { W.Lx = 0.3; W.Ly = 1.52; W.Lz = 0.16; W.nw = 0.75; W.np = 0.1; W.nr = -0.2; W.cr = -0.1; W.smile = 0.5; W.jaw = 0.25; W.lid = 0.6; W.Rx = -0.42; W.Ry = 1.5 },
  hands(W, a) { W.Rx = -0.3; W.Ry = 1.78; W.Rz = 0.1; W.rx = -0.1; W.ry = 1; W.rz = 0; W.Lx = 0.3; W.Ly = 1.78; W.Lz = 0.1; W.np = -0.2; W.jaw = 0.8; W.smile = 0.8; W.hy = -0.06 - abs(sin(a * 9)) * 0.06; return { rate: 20 } },
  stagger(W, a, t) { W.hx = sin(t * 6) * 0.08; W.hr = sin(t * 6) * 0.16; W.cr = sin(t * 5 + 1) * 0.24; W.cp = 0.1 + sin(t * 4) * 0.1; W.nr = sin(t * 5.5) * 0.35; W.Rx = -0.42; W.Ry = 0.95; W.Rz = 0.05; W.rx = -0.5; W.ry = -0.4; W.rz = 0.3; W.Lx = 0.42; W.Ly = 1 + sin(t * 7) * 0.1; W.Lz = 0.1; W.jaw = 0.5; W.smile = -0.5; W.brow = 0.9; W.lid = 0.55 },
  down(W, a) { const f = min(1, (a / 0.42) ** 2), b = a > 0.42 && a < 0.8 ? sin((a - 0.42) / 0.38 * PI) * 0.09 : 0; W.hy = 0; W.hp = -0.05; W.cp = -0.05; W.np = -0.12; W.Rx = -0.62; W.Ry = 1.5; W.Rz = -0.06; W.rx = -0.8; W.ry = 0.5; W.rz = 0; W.Lx = 0.62; W.Ly = 1.46; W.Lz = -0.06; W.aR = -0.27; W.aL = 0.27; W.cR = W.cL = 0; W.pR = W.pL = -0.2; W.jaw = 0.55; W.smile = -0.3; W.brow = 0.8; W.lid = 0.85; W.nr = a > 1 ? sin(a * 2.4) * 0.2 : 0; return { fall: f - b, rate: 16 } },
  up(W, a) { const f = 1 - ease(min(1, a / 0.75)); W.hy = -0.3 * f; W.np = -0.1; W.jaw = 0.4; W.brow = -0.9; W.Lx = 0.3; W.Ly = 0.9; return { fall: f, rate: 14 } },
  slip(W, a) { const f = a < 0.22 ? a / 0.22 : a < 0.62 ? 1 : max(0, 1 - (a - 0.62) / 0.33); W.cL = 0.4 * f; W.cR = 0.32 * f; W.bL = 0.25 * f; W.bR = 0.12 * f; W.Ly = 1.6; W.Ry = 1.5; W.Rx = -0.5; W.Lx = 0.5; W.jaw = 1; W.brow = 1; return { fall: f * 0.86, rate: 20 } },
}
export const EMOTE_NAMES = Object.keys(EMOTES)
