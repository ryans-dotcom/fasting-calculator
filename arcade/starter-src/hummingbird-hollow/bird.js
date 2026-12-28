// The hummingbird: a violet-tailed sylph. About two thousand separate feathers, each one coloured by the angle you see it from.
import * as T from 'three'
import { nature } from './look.js'

const { seeded, lerp, clamp, TAU } = kit
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), rgb = (h) => new T.Color(h)
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t) }

// Body outline from tail to forehead: position along the back, height, half-width, half-height
const SPINE = [[0.70, -0.045, 0.045, 0.035], [0.58, -0.03, 0.125, 0.09], [0.42, -0.01, 0.205, 0.17], [0.2, 0, 0.275, 0.25], [-0.04, 0, 0.318, 0.305], [-0.26, 0.012, 0.315, 0.31], [-0.45, 0.045, 0.255, 0.255], [-0.59, 0.09, 0.2, 0.2], [-0.71, 0.125, 0.193, 0.188], [-0.83, 0.135, 0.19, 0.18], [-0.94, 0.115, 0.15, 0.135], [-1.02, 0.09, 0.085, 0.075], [-1.06, 0.078, 0.02, 0.02]]
const outline = (t) => { const f = clamp(t, 0, 1) * (SPINE.length - 1), i = Math.min(SPINE.length - 2, Math.floor(f)), u = f - i, P = (k) => SPINE[clamp(k, 0, SPINE.length - 1)]; return [0, 1, 2, 3].map((c) => { const a = P(i - 1)[c], b = P(i)[c], d = P(i + 1)[c], e = P(i + 2)[c]; return 0.5 * (2 * b + (d - a) * u + (2 * a - 5 * b + 4 * d - e) * u * u + (3 * b - a - 3 * d + e) * u * u * u) }) }
/** t: 0 tail to 1 forehead. a: 0 along the back, half a turn along the belly. */
const skin = (t, a) => { const [z, y, rx, ry] = outline(t); return V(Math.sin(a) * rx, y + Math.cos(a) * ry, z) }

/** Feather artwork: one long flight feather and one small body feather, side by side. */
function plumes() {
  const c = Object.assign(document.createElement('canvas'), { width: 512, height: 1024 }), x = c.getContext('2d'), rnd = seeded(9)
  const vane = (cx, w, y0, y1, long) => {
    const n = long ? 900 : 190
    for (let i = 0; i < n; i++) {
      const t = i / n, y = lerp(y0, y1, t), env = long ? Math.min(1, Math.pow(t / 0.10, 0.6)) * Math.sqrt(Math.max(0, 1 - Math.pow(clamp((t - 0.72) / 0.28, 0, 1), 2.2))) : Math.pow(Math.max(0, 1 - Math.pow(Math.abs(t - 0.42) / 0.58, 2.1)), 0.62) * (0.86 + 0.14 * Math.sin(t * 90) * t)
      for (const s of [-1, 1]) {
        const ww = w * env * (long ? (s < 0 ? 0.62 : 1) : 1) * (long ? 0.97 + rnd() * 0.05 : 0.50 + rnd() * 0.56), l = 168 + rnd() * 70 + 16 * Math.sin(t * 70 + s), rise = ww * (long ? 0.75 : 0.62)
        x.strokeStyle = `rgba(${l},${l},${l},1)`; x.lineWidth = long ? 1.7 : 1.3 + rnd() * 1.1
        x.beginPath(); x.moveTo(cx, y); x.quadraticCurveTo(cx + s * ww * 0.55, y + rise * 0.35, cx + s * ww, y + rise); x.stroke()
      }
    }
    if (long) { const g = x.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, '#fff'); g.addColorStop(1, '#9a9a9a'); x.strokeStyle = g; x.lineWidth = 5; x.beginPath(); x.moveTo(cx, y0 - 10); x.lineTo(cx, y1 + 6); x.stroke() }
  }
  vane(118, 118, 40, 940, true)
  vane(384, 104, 40, 420, false)
  // Darker root, bright rim on the small feather: this is what makes the plumage look scaled
  x.globalCompositeOperation = 'source-atop'
  const g = x.createLinearGradient(0, 30, 0, 460); g.addColorStop(0, 'rgba(0,0,0,.6)'); g.addColorStop(0.5, 'rgba(0,0,0,.34)'); g.addColorStop(0.8, 'rgba(0,0,0,.04)'); g.addColorStop(0.93, 'rgba(255,255,255,.2)'); g.addColorStop(1, 'rgba(0,0,0,.05)'); x.fillStyle = g; x.fillRect(256, 0, 256, 512)
  const t = new T.CanvasTexture(c); t.flipY = false; t.anisotropy = 8; t.colorSpace = T.NoColorSpace
  return t
}
const LONG = [0, 0.03, 0.462, 0.955], SMALL = [0.54, 0.03, 0.96, 0.49]

/** Feather material. Two colours per feather: one seen face-on, one seen at a glancing angle. */
const plumage = (map, o = {}) => nature(new T.MeshStandardMaterial({ map, alphaTest: o.ghost ? 0.02 : 0.4, alphaToCoverage: !o.ghost, side: T.DoubleSide, metalness: 0.42, roughness: 0.6, envMapIntensity: 0.9, transparent: !!o.ghost, opacity: o.ghost ?? 1, depthWrite: !o.ghost }), {
  hero: true, key: `plume${o.ghost ? 'g' : ''}${o.bend ? 'b' : ''}`, uniforms: { uBend: o.bend ?? { value: 0 } },
  vertPars: 'attribute vec3 aA,aB;attribute float aM;varying vec3 vA,vB;varying float vM_;uniform float uBend;',
  vert: `vA=aA;vB=aB;vM_=aM;${o.bend ? 'transformed.y+=uBend*position.x*position.x*.42;transformed.z+=abs(uBend)*position.x*position.x*.06;' : ''}`,
  fragPars: 'varying vec3 vA,vB;varying float vM_;',
  afterNormal: `float nv_=abs(dot(normal,normalize(vViewPosition)));vec3 ir_=mix(vB,vA,smoothstep(.04,.72,nv_));metalnessFactor*=vM_;roughnessFactor=mix(.78,.56,vM_);float lum_=diffuseColor.r;diffuseColor.rgb=ir_*(.17+1.0*lum_*lum_);totalEmissiveRadiance+=ir_*lum_*lum_*.02*vM_;`,
  afterLight: `{float b_=saturate(dot(-normalize(vViewPosition),gSunDir));reflectedLight.directDiffuse+=gSun*diffuseColor.rgb*(.05+.35*b_*b_)*(1.-vM_*.6);}`,
})

/** Lays flight feathers into one mesh. */
class Quills {
  p = []; n = []; uv = []; a = []; b = []; m = []; i = []
  add(root, dir, len, width, { sweep = 0, camber = 0.05, lift = 0, A, B, metal = 0.6, segs = 9, tipA, droop = 0 }) {
    const base = this.p.length / 3, side = V(-dir.z, 0, dir.x)
    for (let j = 0; j <= segs; j++) {
      const t = j / segs, c = root.clone().addScaledVector(dir, len * t).addScaledVector(side, sweep * t * t); c.y += lift - droop * t * t
      const td = dir.clone().multiplyScalar(len).addScaledVector(side, 2 * sweep * t).normalize(), sd = V(-td.z, 0, td.x)
      const col = tipA ? A.clone().lerp(tipA, smooth(0.25, 1, t)) : A
      for (let e = 0; e <= 2; e++) {
        const u = e / 2 - 0.5, q = c.clone().addScaledVector(sd, u * width); q.y += camber * width * (1 - 4 * u * u) * 1.2 + u * width * 0.10
        this.p.push(q.x, q.y, q.z); const nn = V(sd.x * u * 0.9, 1, sd.z * u * 0.9).normalize(); this.n.push(nn.x, nn.y, nn.z)
        this.uv.push(lerp(LONG[0], LONG[2], e / 2), lerp(LONG[1], LONG[3], t)); this.a.push(col.r, col.g, col.b); this.b.push(B.r, B.g, B.b); this.m.push(metal)
      }
      if (j < segs) for (let e = 0; e < 2; e++) { const k = base + j * 3 + e; this.i.push(k, k + 1, k + 3, k + 3, k + 1, k + 4) }
    }
  }
  geometry() { const g = new T.BufferGeometry(), f = (k, d, s) => g.setAttribute(k, new T.Float32BufferAttribute(d, s)); f('position', this.p, 3); f('normal', this.n, 3); f('uv', this.uv, 2); f('aA', this.a, 3); f('aB', this.b, 3); f('aM', this.m, 1); g.setIndex(this.i); return g }
}

export function makeBird() {
  const rnd = seeded(77), map = plumes(), bird = new T.Group(), body = new T.Group()
  bird.add(body)
  const skinMat = nature(new T.MeshStandardMaterial({ color: 0x07261c, roughness: 0.7, metalness: 0.2 }), { hero: true, key: 'skin' })
  const beak = nature(new T.MeshStandardMaterial({ color: 0x0b0a0c, roughness: 0.28 }), { hero: true, key: 'skin' })

  // Smooth body beneath the feathers
  { const p = [], idx = [], N = 28, M = 40
    for (let j = 0; j <= M; j++) for (let i = 0; i <= N; i++) { const q = skin(j / M, (i / N) * TAU), [z, y] = outline(j / M); p.push(q.x * 0.95, y + (q.y - y) * 0.95, z) }
    for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i, b = a + N + 1; idx.push(a, a + 1, b, b, a + 1, b + 1) }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setIndex(idx); g.computeVertexNormals(); const m = new T.Mesh(g, skinMat); m.castShadow = true; skinMat.side = T.DoubleSide; body.add(m) }

  // Where the eyes sit on the head
  const eyeT = (() => { let t = 0.7; while (t < 0.96 && outline(t)[0] > -0.855) t += 0.002; return t })(), EYE = skin(eyeT, 1.42), EYE_OUT = V(0.97, 0.15, -0.13).normalize()

  // Body feathers, tail end first so each row lies over the one behind it
  { const list = []
    const colour = (t, a) => {
      const top = Math.cos(a), j = () => (rnd() - 0.5) * 0.10
      let A, B, m = 1
      if (t > 0.66) { A = rgb(0x12e88a); B = rgb(0x067fb0); if (t > 0.78) { A = rgb(0x24ffb8); B = rgb(0x0a6cff) } } // crown
      else if (t > 0.34) { A = rgb(0x1fd052).lerp(rgb(0x0fd890), smooth(0.4, 0.66, t)); B = rgb(0x05907c) } // back
      else { A = rgb(0x2fd850).lerp(rgb(0x14a0f0), smooth(0.28, 0.10, t)); B = rgb(0x0a8a90).lerp(rgb(0x2a3ce8), smooth(0.30, 0.10, t)) } // rump, turning blue into the tail
      const belly = smooth(0.15, -0.55, top)
      if (t > 0.52) { const gor = smooth(-0.05, -0.4, top) * smooth(0.52, 0.6, t); A.lerp(rgb(0xff1f7c), gor); B.lerp(rgb(0x7a10ff), gor) } // throat
      else { A.lerp(rgb(0x9fb8a0), belly * 0.72); B.lerp(rgb(0xc8d2c4), belly * 0.6); m = lerp(1, 0.25, belly) }
      A.offsetHSL(j() * 0.4, j() * 0.8, j() * 0.9); B.offsetHSL(j() * 0.4, 0, j() * 0.8)
      return [A, B, m]
    }
    let row = 0
    for (let t = 0.05; t < 0.965; row++) {
      const [z, , rx, ry] = outline(t), head = smooth(0.58, 0.72, t), size = lerp(0.062, 0.036, head) * lerp(0.75, 1, smooth(0.02, 0.2, t)), circ = TAU * Math.sqrt((rx * rx + ry * ry) / 2), n = Math.max(6, Math.round(circ / (size * 0.60)))
      for (let i = 0; i < n; i++) { const a = ((i + (row % 2) * 0.5) / n) * TAU; const q = skin(t, a), dz = q.z - EYE.z, off = Math.hypot(Math.abs(q.x) - EYE.x, q.y - EYE.y); if (head > 0.5 && Math.hypot(off, dz < 0 ? dz * 0.7 : dz) < 0.038) continue; list.push([t + (rnd() - 0.5) * 0.004, a + (rnd() - 0.5) * 0.09, size * (1.0 + rnd() * 0.5)]) }
      t += (size * 0.31) / 1.76
    }
    const g = new T.PlaneGeometry(1, 1, 2, 3), p = g.attributes.position, u = g.attributes.uv
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = 0.5 - p.getY(i); u.setXY(i, lerp(SMALL[0], SMALL[2], x + 0.5), lerp(SMALL[1], SMALL[3], y)); p.setXYZ(i, x * 0.92, -x * x * 0.8 - y * y * 0.10, y * 1.75) }
    g.computeVertexNormals(); { const n = g.attributes.normal; if (n.getY(4) < 0) for (let i = 0; i < n.count; i++) n.setXYZ(i, -n.getX(i), -n.getY(i), -n.getZ(i)) }
    const N = list.length, A = new Float32Array(N * 3), B = new Float32Array(N * 3), Mt = new Float32Array(N), m = new T.InstancedMesh(g, plumage(map), N), M = new T.Matrix4()
    list.forEach(([t, a, s], i) => {
      const q = skin(t, a), back = skin(Math.max(0, t - 0.03), a).sub(q).normalize(), round = skin(t, a + 0.05).sub(q).normalize(), out = V().crossVectors(back, round).normalize()
      if (out.dot(V(Math.sin(a), Math.cos(a), 0)) < 0) out.negate()
      back.addScaledVector(out, 0.13 + rnd() * 0.17).normalize(); const X = V().crossVectors(out, back).normalize(), Y = V().crossVectors(back, X)
      M.makeBasis(X.multiplyScalar(s), Y.multiplyScalar(s), back.multiplyScalar(s)).setPosition(q); m.setMatrixAt(i, M)
      const [ca, cb, k] = colour(t, a), near = Math.hypot(Math.abs(q.x) - EYE.x, q.y - EYE.y, q.z - EYE.z); if (near < 0.085) { const d = lerp(0.12, 1, smooth(0.05, 0.085, near)); ca.multiplyScalar(d); cb.multiplyScalar(d) } A.set([ca.r, ca.g, ca.b], i * 3); B.set([cb.r, cb.g, cb.b], i * 3); Mt[i] = k
    })
    g.setAttribute('aA', new T.InstancedBufferAttribute(A, 3)); g.setAttribute('aB', new T.InstancedBufferAttribute(B, 3)); g.setAttribute('aM', new T.InstancedBufferAttribute(Mt, 1))
    m.frustumCulled = false; body.add(m) }

  // Bill, eyes
  { const c = new T.CatmullRomCurve3([V(0, 0.092, -0.98), V(0, 0.082, -1.2), V(0, 0.062, -1.44), V(0, 0.035, -1.64)]), g = new T.TubeGeometry(c, 14, 0.026, 8), p = g.attributes.position
    for (let j = 0; j <= 14; j++) { const q = c.getPoint(j / 14), k = lerp(1.25, 0.32, Math.pow(j / 14, 0.75)); for (let i = 0; i <= 8; i++) { const e = j * 9 + i; p.setXYZ(e, q.x + (p.getX(e) - q.x) * k, q.y + (p.getY(e) - q.y) * k, q.z + (p.getZ(e) - q.z) * k) } }
    body.add(new T.Mesh(g, beak))
    const eye = nature(new T.MeshStandardMaterial({ color: 0x040304, roughness: 0.04, envMapIntensity: 2.2 }), { hero: true, key: 'skin' })
    const glint = new T.MeshBasicMaterial({ color: 0xffffff }), white = nature(new T.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 }), { hero: true, key: 'skin' })
    for (const s of [-1, 1]) {
      const at = (v, k = 1) => V(s * v.x * k, v.y * k, v.z * k), c = at(EYE).addScaledVector(at(EYE_OUT), -0.02)
      const e = new T.Mesh(new T.SphereGeometry(0.046, 24, 18), eye); e.position.copy(c); body.add(e)
      const h = new T.Mesh(new T.SphereGeometry(0.0095, 10, 8), glint); h.position.copy(c).addScaledVector(V(s * 0.80, 0.5, -0.34).normalize(), 0.0425); body.add(h)
      const d = new T.Mesh(new T.SphereGeometry(0.014, 10, 8), white); d.scale.set(0.55, 0.9, 1.5); d.position.copy(c).add(V(s * 0.030, 0.014, 0.062)); body.add(d)
    } }

  // Wings. Built once for the right side, mirrored for the left, with faint copies for motion blur.
  const quills = new Quills()
  { const arm = (x) => V(x, 0, -0.03 - Math.sin(Math.min(1, x / 0.42) * Math.PI) * 0.055)
    for (let i = 0; i < 7; i++) { const x = 0.05 + i * 0.052, a = 1.62 - i * 0.045; quills.add(arm(x), V(Math.cos(a), 0, Math.sin(a)), 0.40 + i * 0.022, 0.16, { sweep: -0.03, lift: 0.004 * i, A: rgb(0x178070), tipA: rgb(0x33305a), B: rgb(0x3a2a80), metal: 0.45 }) }
    for (let i = 0; i < 10; i++) { const t = i / 9, a = lerp(1.27, 0.10, Math.pow(t, 0.82)), l = lerp(0.52, 1.42, Math.pow(t, 0.8)) * (i === 9 ? 0.965 : 1); quills.add(arm(0.40 + t * 0.055), V(Math.cos(a), 0, Math.sin(a)), l, lerp(0.20, 0.165, t), { sweep: lerp(0.02, 0.24, t), lift: 0.03 + 0.0045 * i, A: rgb(0x178a80).lerp(rgb(0x2458a8), t), tipA: rgb(0x3a2a52), B: rgb(0x4a2a9a), metal: 0.45, segs: 12 }) }
    // Coverts: three shingled rows
    for (let r = 0; r < 4; r++) { const n = 17 + r * 3; for (let i = 0; i < n; i++) { const t = i / (n - 1), x = 0.02 + t * 0.5, a = lerp(1.6, 0.42, Math.pow(t, 1.7)), l = [0.33, 0.235, 0.155, 0.095][r] * lerp(1, 1.35, t); const q = arm(Math.min(x, 0.47)); q.x = x; q.z -= smooth(0.42, 0.52, x) * 0.012; quills.add(q, V(Math.cos(a), 0, Math.sin(a)), l, 0.085 - r * 0.011, { lift: 0.078 + r * 0.012 + (i % 2) * 0.004, droop: 0, A: rgb([0x0d6a72, 0x0d8a74, 0x12a868, 0x1cc462][r]), B: rgb([0x1f48d0, 0x1560c8, 0x0a80b8, 0x0a98a8][r]), metal: 0.8, segs: 4 }) } } }
  const wingGeo = quills.geometry(), wings = [], GHOSTS = 2
  for (let g = 0; g <= GHOSTS; g++) {
    const bend = { value: 0 }, mat = plumage(map, g ? { bend, ghost: 0.15 - g * 0.04 } : { bend })
    for (const s of [-1, 1]) { const hold = new T.Group(), m = new T.Mesh(wingGeo, mat); hold.position.set(s * 0.21, 0.13, -0.30); hold.scale.x = s; hold.add(m); m.castShadow = !g; m.frustumCulled = false; m.renderOrder = g ? 8 : 0; hold.rotation.order = 'ZYX'; body.add(hold); wings.push({ hold, m, s, g, bend }) }
  }

  // Tail: five pairs, the outer pair by far the longest
  const tail = []
  { const L = [0.42, 0.56, 0.76, 1.02, 1.42]
    for (let i = 4; i >= 0; i--) for (const s of [-1, 1]) {
      const q = new Quills(); q.add(V(), V(0, 0, 1), L[i], 0.205 - i * 0.006, { sweep: -s * L[i] * 0.10 * i * 0.42, A: rgb(0x0f94a8).lerp(rgb(0x1a44c4), i / 5), tipA: rgb(0x4c18ac), B: rgb(0x1a30b8).lerp(rgb(0x4a18b8), i / 5), metal: 0.95, camber: 0.09, segs: 14, droop: 0.05 * i * 0.5 })
      const m = new T.Mesh(q.geometry(), plumage(map)); m.position.set(s * 0.012 * (i + 1), -0.035 - i * 0.006, 0.52); m.castShadow = true; m.frustumCulled = false; m.rotation.order = 'YXZ'; body.add(m); tail.push({ m, i, s })
    }
    // Covert feathers hiding the tail's root
    const q = new Quills(); for (let r = 0; r < 3; r++) for (let i = 0; i < 7; i++) { const a = Math.PI / 2 + (i - 3) * 0.13; q.add(V((i - 3) * -0.022, 0.035 + r * 0.012 - Math.abs(i - 3) * 0.008, 0.36 - r * 0.075), V(Math.cos(a), 0, Math.sin(a)), 0.42 - r * 0.05, 0.11, { A: rgb(0x20f0c0).lerp(rgb(0x20a0ff), 0.6 - r * 0.3), tipA: rgb(0x2a6cff), B: rgb(0x1c50e0), metal: 1, segs: 5, droop: 0.05 }) }
    const m = new T.Mesh(q.geometry(), plumage(map)); m.frustumCulled = false; body.add(m) }

  body.scale.setScalar(1.22)
  let phase = 0, burst = 0, spread = 0.25, sway = 0, pitch = 0.4
  const pose = (w, ph, amp) => {
    const up = Math.cos(ph), sp = -Math.sin(ph)
    w.hold.rotation.z = w.s * (0.26 + up * amp); w.hold.rotation.y = w.s * (0.10 - sp * 0.16); w.hold.rotation.x = sp * 0.42
    return -sp * 0.55 - up * 0.12
  }
  return {
    group: bird, body, map,
    flap() { burst = 1; phase = 0.15 },
    /** vy: climbing speed. turn: how hard the path bends. */
    update(dt, { vy = 0, turn = 0, dead = false, hover = false }) {
      burst = Math.max(0, burst - dt * 3.1)
      const rate = dead ? 5 : hover ? 40 : lerp(44, 62, burst), amp = dead ? 0.35 : hover ? 0.84 : lerp(0.62, 1.02, burst)
      phase += rate * dt
      for (const w of wings) { const b = pose(w, phase - w.g * rate * 0.0042, amp); if (w.s > 0) w.bend.value = b; w.hold.visible = !(w.g && dead) }
      const aim = dead ? -0.9 : hover ? 0.46 : clamp(0.36 + vy * 0.030, -0.10, 0.70); pitch = lerp(pitch, aim, 1 - Math.exp(-dt * 9)); body.rotation.x = pitch
      sway = lerp(sway, turn, 1 - Math.exp(-dt * 5)); body.rotation.z = -sway * 1.5 + Math.sin(phase * 0.05) * 0.015
      spread = lerp(spread, hover ? 0.42 : 0.17 + burst * 0.26, 1 - Math.exp(-dt * 10))
      const lag = clamp(-vy * 0.022, -0.22, 0.26), t = performance.now() / 1000
      for (const { m, i, s } of tail) { m.rotation.y = s * (0.06 + spread * (0.42 + i * 0.40)) - sway * 0.35; m.rotation.x = 0.24 - pitch * 0.12 + lag * (0.5 + i * 0.16) + Math.sin(t * 5.3 + i * 0.9 + s) * 0.02 * i; m.rotation.z = -s * (0.10 + i * 0.05) }
    },
  }
}
