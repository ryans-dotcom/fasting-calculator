import * as T from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js'

const { rand, clamp, lerp, pick } = kit
const LANE = 3.7, LANES = 4, HALF = (LANE * LANES) / 2, FAR = 420

const renderer = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })
let quality = Math.min(devicePixelRatio || 1, 2)
renderer.toneMapping = T.ACESFilmicToneMapping
renderer.toneMappingExposure = 1.15
renderer.domElement.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;display:block;touch-action:none'
document.body.prepend(renderer.domElement)

const scene = new T.Scene()
scene.background = new T.Color(0x0b1030)
scene.fog = new T.Fog(0x1a1a4a, 60, FAR - 60)
const camera = new T.PerspectiveCamera(62, 1, 0.1, 900)
const composer = new EffectComposer(renderer)
composer.addPass(new RenderPass(scene, camera))
const bloom = new UnrealBloomPass(new T.Vector2(1, 1), 0.62, 0.55, 0.72)
composer.addPass(bloom)
composer.addPass(new OutputPass())

const resize = () => {
  renderer.setPixelRatio(quality); composer.setPixelRatio(quality)
  renderer.setSize(innerWidth, innerHeight, false); composer.setSize(innerWidth, innerHeight)
  camera.aspect = innerWidth / innerHeight
  camera.fov = camera.aspect < 1 ? 80 : 62
  camera.updateProjectionMatrix()
}
addEventListener('resize', resize)

// Bends the whole world in the graphics card, so the road curves and dips toward the horizon.
const bend = { value: new T.Vector2(0, 0) }
const curved = (m) => {
  m.onBeforeCompile = (s) => {
    s.uniforms.uBend = bend
    s.vertexShader = 'uniform vec2 uBend;\n' + s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nfloat zz = mvPosition.z * mvPosition.z;\nmvPosition.xy += uBend * zz;\ngl_Position = projectionMatrix * mvPosition;')
  }
  return m
}
const std = (o) => curved(new T.MeshStandardMaterial(o))
const glow = (color, k = 1) => curved(new T.MeshBasicMaterial({ color: new T.Color(color).multiplyScalar(k) }))

scene.add(new T.HemisphereLight(0x7a86ff, 0x331a40, 1.5))
const key = new T.DirectionalLight(0xffc9a0, 1.6)
key.position.set(-20, 30, 10)
scene.add(key)

// Sky: gradient, stars, a low moon.
{
  const c = Object.assign(document.createElement('canvas'), { width: 1024, height: 512 }), x = c.getContext('2d')
  const g = x.createLinearGradient(0, 0, 0, 512)
  ;[[0, '#050818'], [0.42, '#141650'], [0.56, '#5a2a78'], [0.62, '#e0567a'], [0.655, '#ffae6b'], [0.66, '#1a1a4a'], [1, '#1a1a4a']].forEach(([p, k]) => g.addColorStop(p, k))
  x.fillStyle = g; x.fillRect(0, 0, 1024, 512)
  for (let i = 0; i < 420; i++) { x.fillStyle = `rgba(255,255,255,${rand(0.1, 0.8)})`; x.fillRect(rand(0, 1024), rand(0, 250), 1, 1) }
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace
  const dome = new T.Mesh(new T.CylinderGeometry(600, 600, 760, 40, 1, true), new T.MeshBasicMaterial({ map: t, side: T.BackSide, fog: false, depthWrite: false }))
  dome.position.y = 118
  dome.rotation.y = 1
  scene.add(dome)
  const moon = new T.Mesh(new T.CircleGeometry(30, 48), new T.MeshBasicMaterial({ color: 0xffe3c2, fog: false }))
  moon.position.set(95, 128, -560)
  scene.add(moon)
}

// Road and lane markings.
const roadTex = (() => {
  const c = Object.assign(document.createElement('canvas'), { width: 512, height: 512 }), x = c.getContext('2d')
  x.fillStyle = '#23233f'; x.fillRect(0, 0, 512, 512)
  for (let i = 0; i < 9000; i++) { const v = rand(24, 66); x.fillStyle = `rgba(${v},${v},${v + 26},.5)`; x.fillRect(rand(0, 512), rand(0, 512), rand(1, 3), rand(1, 5)) }
  const t = new T.CanvasTexture(c)
  t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(2, 60); t.anisotropy = 8; t.colorSpace = T.SRGBColorSpace
  return t
})()
const road = new T.Mesh(new T.PlaneGeometry(HALF * 2 + 3, FAR + 40, 1, 120), std({ map: roadTex, roughness: 0.38, metalness: 0.45 }))
road.rotation.x = -Math.PI / 2
road.position.z = -FAR / 2 + 20
scene.add(road)
const ground = new T.Mesh(new T.PlaneGeometry(600, FAR + 40, 1, 90), std({ color: 0x0d0f2c, roughness: 1 }))
ground.rotation.x = -Math.PI / 2
ground.position.set(0, -14, -FAR / 2 + 20)
scene.add(ground)

/** A repeated object that slides toward the camera and wraps around, drawn in one call. */
const strips = []
function strip(geo, mat, gap, spots, y = 0) {
  const per = spots.length, n = Math.ceil(FAR / gap) * per
  const mesh = new T.InstancedMesh(geo, mat, n)
  mesh.frustumCulled = false
  scene.add(mesh)
  strips.push({ mesh, gap, spots, per, n, y })
  return mesh
}
strip(new T.BoxGeometry(0.16, 0.02, 3), glow(0xdfe6ff, 0.9), 9, [-LANE, 0, LANE], 0.02)
strip(new T.BoxGeometry(0.14, 0.03, 9.1), glow(0xffa84d, 1.2), 9, [-HALF - 0.1, HALF + 0.1], 0.02)
strip(new T.BoxGeometry(0.3, 0.5, 9.1), std({ color: 0x8c90c8, metalness: 0.7, roughness: 0.35 }), 9, [-HALF - 1.2, HALF + 1.2], 0.85)
strip(new T.BoxGeometry(0.16, 0.9, 0.16), std({ color: 0x50548c }), 9, [-HALF - 1.2, HALF + 1.2], 0.4)
strip(new T.BoxGeometry(2.4, 13, 2.4), std({ color: 0x3a3c68 }), 36, [-HALF + 1, HALF - 1], -7.2)
strip(new T.BoxGeometry(0.18, 8.4, 0.18), std({ color: 0x6b70a8, metalness: 0.6, roughness: 0.4 }), 36, [-HALF - 1.7, HALF + 1.7], 4.2)
strip(new T.BoxGeometry(2.4, 0.12, 0.4), glow(0xffd9a0, 2.6), 36, [-HALF - 0.6, HALF + 0.6], 8.4)

function runStrips(offset) {
  const m = new T.Matrix4()
  for (const s of strips) {
    for (let i = 0; i < s.n; i++) {
      const z = -(Math.floor(i / s.per) * s.gap) + (offset % s.gap) + 10
      m.makeTranslation(s.spots[i % s.per], s.y, z)
      s.mesh.setMatrixAt(i, m)
    }
    s.mesh.instanceMatrix.needsUpdate = true
  }
}

// City: towers with lit windows, below and beside the overpass.
const windowTex = (warm) => {
  const c = Object.assign(document.createElement('canvas'), { width: 128, height: 256 }), x = c.getContext('2d')
  x.fillStyle = '#000'; x.fillRect(0, 0, 128, 256)
  for (let i = 0; i < 12; i++) for (let j = 0; j < 30; j++) if (Math.random() < 0.42) { x.fillStyle = pick(warm ? ['#ffcf87', '#ff9f5a', '#ffe9c4'] : ['#8fd8ff', '#c7b8ff', '#ff86c8']); x.globalAlpha = rand(0.3, 1); x.fillRect(i * 10.6 + 2, j * 8.5 + 2, 6, 4.5) }
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace
  return t
}
const city = []
for (const warm of [true, false]) {
  const mat = std({ color: 0x1c1f4a, emissive: 0xffffff, emissiveMap: windowTex(warm), emissiveIntensity: 1.25, roughness: 0.7 })
  const mesh = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1).translate(0, 0.5, 0), mat, 90)
  mesh.frustumCulled = false
  const items = Array.from({ length: 90 }, () => {
    const side = Math.random() < 0.5 ? -1 : 1, near = Math.random() < 0.4
    return { x: side * (near ? rand(19, 34) : rand(40, 130)), z: rand(0, FAR), w: rand(9, 18), h: near ? rand(14, 38) : rand(26, 92), d: rand(9, 18) }
  })
  city.push({ mesh, items })
  scene.add(mesh)
}
// Neon signs hang off the nearer towers.
const signs = Array.from({ length: 12 }, (_, i) => {
  const m = new T.Mesh(new T.BoxGeometry(0.35, rand(5, 10), rand(0.8, 1.6)), glow([0xff2d80, 0x18b8ff, 0xffa21f, 0x7a4dff][i % 4], 1.15))
  m.position.set((i % 2 ? 1 : -1) * rand(16, 20), rand(4, 12), -(i + rand(0, 0.8)) * (FAR / 12))
  scene.add(m)
  return m
})
function runCity(dz) {
  const m = new T.Matrix4()
  for (const c of city) {
    c.items.forEach((b, i) => {
      b.z -= dz
      if (b.z < -30) b.z += FAR + 30
      m.makeScale(b.w, b.h, b.d).setPosition(b.x, -14, -b.z)
      c.mesh.setMatrixAt(i, m)
    })
    c.mesh.instanceMatrix.needsUpdate = true
  }
  for (const s of signs) { s.position.z += dz; if (s.position.z > 20) s.position.z -= FAR }
}

/* ---------- cars ---------- */
const soft = (() => {
  // A soft pool of light that fades out on every side.
  const c = Object.assign(document.createElement('canvas'), { width: 128, height: 128 }), x = c.getContext('2d')
  const g = x.createRadialGradient(64, 64, 0, 64, 64, 64)
  g.addColorStop(0, '#fff'); g.addColorStop(0.35, '#8a8a8a'); g.addColorStop(0.7, '#1e1e1e'); g.addColorStop(1, '#000')
  x.fillStyle = g; x.fillRect(0, 0, 128, 128)
  return new T.CanvasTexture(c)
})()
function profile(points, width, bevel = 0.1) {
  const s = new T.Shape(points.map(([a, b]) => new T.Vector2(a, b)))
  const g = new T.ExtrudeGeometry(s, { depth: width - bevel * 2, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2 })
  return g.translate(0, 0, -(width - bevel * 2) / 2).rotateY(Math.PI / 2)
}
// Side views, nose to the left (forward).
const SHAPES = {
  sport: { body: [[-2.2, 0.32], [-2.25, 0.55], [-1.2, 0.78], [0.4, 0.82], [2.1, 0.86], [2.2, 0.5], [2.1, 0.3]], cab: [[-0.9, 0.78], [-0.1, 1.2], [0.9, 1.22], [1.8, 0.86]], w: 1.95, len: 4.4 },
  sedan: { body: [[-2.2, 0.32], [-2.2, 0.72], [-1.2, 0.88], [2.1, 0.92], [2.2, 0.35]], cab: [[-1, 0.86], [-0.4, 1.42], [1.1, 1.44], [1.7, 0.9]], w: 1.85, len: 4.4 },
  van: { body: [[-2.4, 0.35], [-2.4, 1], [-1.9, 1.2], [-1.4, 2.1], [2.5, 2.15], [2.5, 0.35]], cab: [[-1.75, 1.25], [-1.3, 1.95], [-0.3, 1.95], [-0.3, 1.25]], w: 2.05, len: 5 },
  truck: { body: [[-3.9, 0.4], [-3.9, 2.5], [-2.6, 2.6], [-2.5, 0.7], [-2.3, 0.7], [-2.3, 3.2], [4.2, 3.2], [4.2, 0.4]], cab: [[-3.96, 1.5], [-3.96, 2.3], [-3.2, 2.3], [-3.2, 1.5]], w: 2.4, len: 8.2 },
}
const wheelGeo = new T.CylinderGeometry(0.36, 0.36, 0.3, 14).rotateZ(Math.PI / 2)
const wheelMat = std({ color: 0x111119, roughness: 0.8 })
const glass = std({ color: 0x0a0d22, metalness: 0.9, roughness: 0.12 })
const red = glow(0xff1020, 3), white = glow(0xfff3d6, 2.4)
const shine = (color) => curved(new T.MeshBasicMaterial({ map: soft, color, transparent: true, blending: T.AdditiveBlending, depthWrite: false }))
const redPool = shine(0xc2182c), whitePool = shine(0x8a7a50)
function buildCar(kind, color) {
  const s = SHAPES[kind], g = new T.Group()
  g.add(new T.Mesh(profile(s.body, s.w), std({ color, metalness: 0.55, roughness: 0.28, emissive: color, emissiveIntensity: 0.12 })))
  g.add(new T.Mesh(profile(s.cab, s.w - 0.3), glass))
  for (const x of [-1, 1]) for (const z of [-s.len * 0.32, s.len * 0.32]) { const w = new T.Mesh(wheelGeo, wheelMat); w.position.set(x * (s.w / 2 - 0.1), 0.36, z); g.add(w) }
  for (const x of [-1, 1]) {
    const tail = new T.Mesh(new T.BoxGeometry(0.5, 0.13, 0.06), red); tail.position.set(x * (s.w / 2 - 0.35), kind === 'truck' ? 0.75 : 0.72, s.len / 2 + 0.12); g.add(tail)
    const head = new T.Mesh(new T.BoxGeometry(0.42, 0.12, 0.06), white); head.position.set(x * (s.w / 2 - 0.35), 0.6, -s.len / 2 - 0.12); g.add(head)
  }
  if (kind === 'sport') {
    const bar = new T.Mesh(new T.BoxGeometry(s.w - 0.3, 0.05, 0.05), red); bar.position.set(0, 0.72, s.len / 2 + 0.13); g.add(bar)
    const wing = new T.Mesh(new T.BoxGeometry(s.w - 0.1, 0.06, 0.42), wheelMat); wing.position.set(0, 1.16, 1.95); g.add(wing)
    for (const x of [-0.65, 0.65]) { const post = new T.Mesh(new T.BoxGeometry(0.06, 0.32, 0.2), wheelMat); post.position.set(x, 1, 1.95); g.add(post) }
    for (const x of [-0.5, 0.5]) { const pipe = new T.Mesh(new T.CylinderGeometry(0.1, 0.1, 0.2, 12).rotateX(Math.PI / 2), wheelMat); pipe.position.set(x, 0.42, 2.3); g.add(pipe) }
  }
  const bumper = new T.Mesh(new T.BoxGeometry(s.w - 0.16, 0.24, 0.1), wheelMat); bumper.position.set(0, 0.4, s.len / 2 + 0.09); g.add(bumper)
  const pool = new T.Mesh(new T.PlaneGeometry(s.w * 1.9, 9), redPool); pool.rotation.x = -Math.PI / 2; pool.position.set(0, 0.03, s.len / 2 + 1.6); g.add(pool)
  g.userData = { w: s.w, len: s.len }
  return g
}
const player = buildCar('sport', 0xff5b2e)
for (const x of [-0.6, 0.6]) { const beam = new T.Mesh(new T.PlaneGeometry(3.4, 26), whitePool); beam.rotation.x = -Math.PI / 2; beam.position.set(x * 1.3, 0.035, -11); player.add(beam) }
const under = new T.Mesh(new T.PlaneGeometry(5, 8.5), shine(0x1cc4ff)); under.rotation.x = -Math.PI / 2; under.position.y = 0.04; player.add(under)
const flames = [-0.5, 0.5].map((x) => { const f = new T.Mesh(new T.ConeGeometry(0.17, 1.7, 10).rotateX(Math.PI / 2), glow(0x58c8ff, 3)); f.position.set(x, 0.45, 3); player.add(f); return f })
scene.add(player)

const COLORS = [0x3d6bff, 0xe8e8f4, 0x9a3dff, 0x17b890, 0xffc53d, 0x8c94b8, 0xd63a63]
const pool = []
for (const [kind, n] of [['sedan', 12], ['van', 5], ['truck', 4]]) for (let i = 0; i < n; i++) { const m = buildCar(kind, COLORS[(i * 3 + kind.length) % COLORS.length]); m.visible = false; scene.add(m); pool.push(m) }
let traffic = []

const sparks = new T.Points(new T.BufferGeometry(), curved(new T.PointsMaterial({ size: 0.32, color: new T.Color(3, 1.7, 0.7), transparent: true, depthWrite: false, blending: T.AdditiveBlending })))
sparks.frustumCulled = false
const bits = Array.from({ length: 160 }, () => ({ p: new T.Vector3(0, -50, 0), v: new T.Vector3(), life: 0 }))
sparks.geometry.setAttribute('position', new T.BufferAttribute(new Float32Array(480), 3))
scene.add(sparks)
const burst = (at, n, power) => { let k = 0; for (const b of bits) if (b.life <= 0 && k++ < n) { b.p.copy(at); b.v.set(rand(-1, 1), rand(0.2, 1.2), rand(-1, 1)).multiplyScalar(power); b.life = rand(0.3, 0.9) } }

/* ---------- game ---------- */
const hud = document.getElementById('hud')
const el = (id) => document.getElementById(id)
const g = (window.game = { on: false, speed: 32, x: LANE / 2, vx: 0, dist: 0, score: 0, combo: 1, comboT: 0, nitro: 0.35, boost: 0, over: 0, traffic: () => traffic, best: kit.load('overpass-best', 0) })
let time = 0, spawnAt = 0, shake = 0, steer = 0, dragging = null, offset = 0

function reset() {
  Object.assign(g, { on: true, speed: 34, x: LANE / 2, vx: 0, dist: 0, score: 0, combo: 1, comboT: 0, nitro: 0.35, boost: 0, over: 0 })
  for (const t of traffic) t.m.visible = false
  traffic = []
  for (let z = -70; z > -290; z -= rand(24, 38)) spawn(z)
  spawnAt = 20
  player.visible = true
  player.rotation.set(0, 0, 0)
  hud.hidden = false
}

function spawn(z = -290) {
  const free = pool.filter((m) => !m.visible)
  if (!free.length) return
  // Never build a wall: at least one lane near the same spot stays open.
  const taken = new Set(traffic.filter((t) => Math.abs(t.m.position.z - z) < 26).map((t) => t.lane))
  if (taken.size >= LANES - 1) return
  const lane = pick([0, 1, 2, 3].filter((l) => !taken.has(l)))
  const m = pick(free)
  m.visible = true
  m.position.set(-HALF + LANE * (lane + 0.5), 0, z)
  traffic.push({ m, lane, v: rand(11, 18) + (lane >= 2 ? 3 : 0), passed: false, turn: 0, sway: rand(0, 6) })
}

const pop = (text) => { const p = el('pop'); p.textContent = text; p.classList.remove('go'); void p.offsetWidth; p.classList.add('go') }

function crash() {
  g.on = false
  g.over = 1.5
  shake = 1.6
  burst(player.position.clone().setY(0.8), 130, 17)
  kit.noise({ d: 1.1, v: 0.9, f: 2400, to: 90 }); kit.tone({ f: 130, to: 36, d: 0.8, type: 'sawtooth', v: 0.5 })
  g.best = Math.max(g.best, Math.floor(g.score))
  kit.store('overpass-best', g.best)
  window.postHighScore?.(Math.floor(g.score))
}

function step(dt) {
  time += dt
  if (g.on) {
    const k = kit.axis()
    steer = k.x
    if (dragging) steer = clamp((dragging.x - dragging.from) / 42, -1, 1)
    const wantsBoost = kit.keys.has('Space') || k.y < 0 || dragging?.boost
    if (wantsBoost && g.nitro > 0.02) { g.nitro = Math.max(0, g.nitro - dt * 0.3); if (g.boost < 0.1) kit.noise({ d: 0.7, v: 0.35, f: 500, to: 3600, type: 'bandpass' }); g.boost = Math.min(1, g.boost + dt * 5) } else g.boost = Math.max(0, g.boost - dt * 3)
    const cruise = 34 + Math.min(40, g.dist / 130)
    g.speed = lerp(g.speed, cruise + g.boost * 26, dt * 1.6)
    g.vx = lerp(g.vx, steer * (13 + g.speed * 0.09), dt * 9)
    g.x += g.vx * dt
    const edge = HALF - 0.75
    if (Math.abs(g.x) > edge) { g.x = clamp(g.x, -edge, edge); if (Math.abs(g.vx) > 4) { burst(new T.Vector3(g.x + Math.sign(g.x), 0.6, 0), 8, 7); kit.noise({ d: 0.18, v: 0.3, f: 3000 }); shake = Math.max(shake, 0.25); g.combo = 1 } g.vx *= -0.3 }
    g.dist += g.speed * dt
    g.score += g.speed * dt * (1 + g.boost) * 0.5
    g.comboT -= dt
    if (g.comboT <= 0) g.combo = 1
    spawnAt -= dt * g.speed
    if (spawnAt <= 0) { spawn(); spawnAt = rand(14, 34) * (1.45 - Math.min(0.75, g.dist / 9000)) }
  } else {
    g.speed = lerp(g.speed, g.over > 0 ? 6 : 26, dt * (g.over > 0 ? 3 : 0.8))
    if (g.over > 0) { player.rotation.y += dt * 5 * g.over; g.over -= dt; if (g.over <= 0) finish() }
    if (!hud.hidden || kit.open()) { spawnAt -= dt * g.speed; if (spawnAt <= 0 && kit.open()) { spawn(); spawnAt = 40 } }
  }

  offset += g.speed * dt
  runStrips(offset)
  runCity(g.speed * dt)
  roadTex.offset.y = (offset / (FAR + 40)) * 60
  bend.value.set(Math.sin(offset / 420) * 0.00042 + Math.sin(offset / 190) * 0.00016, -0.00016 + Math.sin(offset / 330) * 0.0001)

  for (const t of traffic) {
    t.m.position.z += (g.speed - t.v) * dt
    t.m.position.x = -HALF + LANE * (t.lane + 0.5) + Math.sin(time + t.sway) * 0.12
    const dz = t.m.position.z, dx = Math.abs(t.m.position.x - g.x), { w, len } = t.m.userData
    if (g.on) {
      const reachX = (w + 1.9) / 2 - 0.22, reachZ = (len + 4.3) / 2 - 0.25
      if (dx < reachX && Math.abs(dz) < reachZ) { crash(); break }
      if (!t.passed && dz > reachZ * 0.6) {
        t.passed = true
        if (dx < reachX + 1.15) {
          g.combo = Math.min(20, g.combo + 1); g.comboT = 3.2
          const gain = 50 * g.combo
          g.score += gain; g.nitro = Math.min(1, g.nitro + 0.13)
          pop(`Close! +${gain}`)
          kit.noise({ d: 0.35, v: 0.4, f: 900, to: 260, type: 'bandpass', q: 2 }); kit.tone({ f: kit.note(g.combo, 330), d: 0.18, type: 'triangle', v: 0.22 })
          burst(new T.Vector3((t.m.position.x + g.x) / 2, 0.6, 0.5), 6, 6)
        } else g.score += 10
      }
    }
    if (dz > 26 || dz < -FAR) t.m.visible = false
  }
  traffic = traffic.filter((t) => t.m.visible)

  player.position.x = g.x
  if (g.on) { player.rotation.y = -g.vx * 0.017; player.rotation.z = g.vx * 0.008 }
  for (const f of flames) { f.visible = g.boost > 0.05; f.scale.z = g.boost * rand(0.8, 1.5) }
  under.material.opacity = 0.7 + g.boost * 0.3

  const arr = sparks.geometry.attributes.position
  bits.forEach((b, i) => { if (b.life > 0) { b.life -= dt; b.v.y -= 20 * dt; b.p.addScaledVector(b.v, dt); b.p.z += g.speed * 0.4 * dt; if (b.life <= 0) b.p.y = -50 } arr.setXYZ(i, b.p.x, b.p.y, b.p.z) })
  arr.needsUpdate = true

  shake = Math.max(0, shake - dt * 1.4)
  const tall = camera.aspect < 1
  camera.position.set(lerp(camera.position.x, g.x * 0.72, dt * 6) + rand(-1, 1) * shake * 0.25, (tall ? 5.4 : 3.5) + rand(-1, 1) * shake * 0.25, (tall ? 11 : 8.1) + g.boost * 1.2)
  camera.lookAt(g.x * 0.5, 1.1, -14)
  camera.rotation.z += g.vx * 0.0022
  const fov = (tall ? 80 : 62) + g.boost * 13 + (g.speed - 34) * 0.12
  if (Math.abs(camera.fov - fov) > 0.05) { camera.fov = lerp(camera.fov, fov, dt * 5); camera.updateProjectionMatrix() }

  if (!hud.hidden) {
    el('score').textContent = Math.floor(g.score).toLocaleString('en-US')
    el('speed').textContent = Math.round(g.speed * 3.1)
    el('combo').textContent = g.combo > 1 ? `×${g.combo}` : ''
    el('fuel').style.transform = `scaleX(${g.nitro})`
  }
  engine()
}

let motor = null
function engine() {
  const a = kit.audio()
  if (!a) return
  if (!motor) {
    const { ac, out } = a
    motor = { o1: ac.createOscillator(), o2: ac.createOscillator(), f: ac.createBiquadFilter(), g: ac.createGain() }
    motor.o1.type = 'sawtooth'; motor.o2.type = 'square'; motor.f.type = 'lowpass'; motor.g.gain.value = 0
    motor.o1.connect(motor.f); motor.o2.connect(motor.f); motor.f.connect(motor.g).connect(out)
    motor.o1.start(); motor.o2.start()
  }
  const t = a.ac.currentTime, f = 36 + (g.speed % 19) * 2.1 + g.speed * 0.45
  motor.o1.frequency.setTargetAtTime(f, t, 0.06); motor.o2.frequency.setTargetAtTime(f * 0.5, t, 0.06)
  motor.f.frequency.setTargetAtTime(240 + g.speed * 6 + g.boost * 900, t, 0.08)
  motor.g.gain.setTargetAtTime(g.on ? 0.11 + g.boost * 0.05 : 0, t, 0.12)
}

function finish() {
  hud.hidden = true
  const s = Math.floor(g.score)
  kit.screen({ big: s.toLocaleString('en-US'), lines: [s >= g.best && s > 0 ? 'New best run!' : `Best: ${g.best.toLocaleString('en-US')}`, `${(g.dist / 1000).toFixed(1)} km across the city`], button: 'Drive again', go: reset })
}

// Touch and mouse: drag to steer, second finger (or the button) for nitro.
const surface = renderer.domElement
surface.addEventListener('pointerdown', (e) => { if (dragging) dragging.boost = true; else dragging = { id: e.pointerId, from: e.clientX, x: e.clientX, boost: false } })
addEventListener('pointermove', (e) => { if (dragging?.id === e.pointerId) { dragging.x = e.clientX; dragging.from = lerp(dragging.from, e.clientX, 0.06) } })
for (const type of ['pointerup', 'pointercancel']) addEventListener(type, (e) => { if (!dragging) return; if (dragging.id === e.pointerId) dragging = null; else dragging.boost = false })

// If a device cannot keep up, lower the resolution a little instead of dropping frames.
let slow = 0, last = performance.now()
function frame(now) {
  const raw = (now - last) / 1000
  last = now
  if (raw > 1 / 42 && raw < 0.5) slow++; else slow = Math.max(0, slow - 0.6)
  if (slow > 50 && quality > 0.75 && !window.keepQuality) { quality = Math.max(0.75, quality * 0.82); slow = 0; resize() }
  step(Math.min(0.04, raw) * (g.over > 0 ? 0.35 : 1))
  composer.render()
  requestAnimationFrame(frame)
}
resize()
requestAnimationFrame(frame)
kit.screen({ title: 'Night Overpass', lines: ['Slip through traffic. The closer you cut it, the more it pays.', matchMedia('(pointer: coarse)').matches ? 'Drag to steer. Hold a second finger down for nitro.' : 'Steer with the arrow keys or drag. Hold Space for nitro.'], button: 'Start engine', go: reset })
