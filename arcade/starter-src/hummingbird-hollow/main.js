import * as T from 'three'
import { LAP, Picture, SHOW, U, environments, nature, openAt, place, AIR } from './look.js'
import { makeSky } from './sky.js'
import { buildLand, ground, heading, pathX, shore } from './land.js'
import { makeWater } from './water.js'
import { makeBird } from './bird.js'
import { makeTrail } from './trail.js'

const { rand, clamp, lerp, TAU } = kit
const $ = (id) => document.getElementById(id), hud = $('hud'), scoreEl = $('score'), loading = $('loading'), bar = $('bar'), chainEl = $('chain'), fuelEl = $('fuel'), fuelBar = $('fuelbar')
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, phone = matchMedia('(pointer: coarse)').matches
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t) }
const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt))

// ---- Flight feel ----
const GRAVITY = 27, FLAP = 9.7, SIZE = 0.36, FIRST = 36, PIPES = 11, TOP = 37
const startAt = () => (place.lagoon ? 60 : 205)
const speedAt = (n) => 9.4 + Math.min(n, 60) * 0.045
const gapAt = (n) => Math.max(3.75, 4.75 - n * 0.022)
const spaceAt = (n) => 13.2 + Math.min(n, 60) * 0.035

const renderer = new T.WebGLRenderer({ antialias: false, powerPreference: 'high-performance', stencil: false })
renderer.outputColorSpace = T.LinearSRGBColorSpace // every material does tone and colour itself
renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFShadowMap; renderer.shadowMap.autoUpdate = false
renderer.domElement.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;display:block;touch-action:none'
document.body.prepend(renderer.domElement)
const scene = new T.Scene(); scene.fog = new T.Fog(0, 1, 2)
const camera = new T.PerspectiveCamera(55, 1, 0.15, 1400); camera.layers.enable(1)
const picture = new Picture(renderer)

const sun = new T.DirectionalLight(0xffffff, Math.PI); sun.castShadow = true
sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.05; sun.shadow.radius = 2.2
Object.assign(sun.shadow.camera, { left: -26, right: 26, top: 30, bottom: -24, near: 1, far: 110 }); sun.shadow.camera.layers.set(3)
const fill = new T.HemisphereLight(0xffffff, 0x223311, Math.PI)
scene.add(sun, sun.target, fill)

// ---- Picture quality follows what the device can do. Sharpness goes last. ----
const Q = { px: phone ? 2.7e6 : 3.2e6, mirror: phone ? 0.36 : 0.5, samples: 4, near: phone ? 54 : 66 }
let water, tall = false
const resize = () => {
  const w = innerWidth, h = innerHeight, r = Math.min(devicePixelRatio || 1, 3, Math.sqrt(Q.px / (w * h || 1)))
  renderer.setPixelRatio(1); renderer.setSize(Math.max(2, Math.round(w * r)), Math.max(2, Math.round(h * r)), false)
  const W = renderer.domElement.width, H = renderer.domElement.height
  picture.size(W, H, Q.samples); water?.mirror.setSize(Math.max(2, Math.round(W * Q.mirror)), Math.max(2, Math.round(H * Q.mirror))); U.uNear.value = Q.near
  camera.aspect = w / h; tall = camera.aspect < 1; camera.fov = lerp(78, 52, smooth(0.5, 1.5, camera.aspect)); camera.updateProjectionMatrix()
}
addEventListener('resize', resize)

// ---- Loading ----
// 1: a colour picture, 0: plain numbers
const BOTH = { trees: 1, lawn: 1, floor: 1, rock: 1, rockN: 0, sky: 1, skyfront: 1, peaks: 1, ripple: 0, light: 0 }
const FILES = { hollow: { plants: 1, bark: 1, barkN: 0, pebbles: 1, carpetA: 1, carpetB: 1, carpetC: 1, ...BOTH }, lagoon: { isle: 1, sand: 1, palm: 1, thatch: 1, dusk: 1, duskfront: 1, ...BOTH } }
const breathe = () => new Promise((r) => setTimeout(r))
const progress = (v) => { bar.style.transform = `scaleX(${v})` }
const shelf = {}
async function load(world) {
  const tex = {}, L = new T.TextureLoader(), files = FILES[world], names = Object.keys(files); let n = 0
  await Promise.all(names.map(async (k) => {
    const file = k.replace(/N$/, '-n'), get = () => L.loadAsync(`art/${file}.webp`)
    const t = tex[k === 'isle' ? 'plants' : k] = shelf[k] ??= await get().catch(get) // one retry for a shaky connection
    t.colorSpace = files[k] && !k.startsWith('dusk') ? T.SRGBColorSpace : T.NoColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = k === 'plants' || k === 'trees' || k === 'isle' ? 2 : 6
    if (k.startsWith('sky') || k.startsWith('dusk')) { t.generateMipmaps = false; t.minFilter = T.LinearFilter; t.wrapT = T.ClampToEdgeWrapping }
    if (k === 'peaks') t.wrapS = t.wrapT = T.ClampToEdgeWrapping
    progress((++n / names.length) * 0.55)
  }))
  return tex
}

const G = { on: false, over: 0, s: 205, x: 0, y: 5.6, vx: 0, vy: 0, tx: 0, ty: 5.6, score: 0, best: 0, t: 0, cam: null, intro: 1, roll: 0, dead: false, shake: 0, mode: kit.load('hummingbird-mode', 'pipes'), fuel: 1, boost: 0, chain: 1, day: 0 }
const bestKey = () => (G.mode === 'pipes' ? 'hummingbird-best' : 'hummingbird-nectar')
let land, bird, envs, sky, pipes, shafts, motes, flutter, bits, trail, envNow = -1

// ---- Light through the day ----
// sunlight, sky light, light from below, haze away from the sun, haze towards it, height of the sun, shallows, deep water, sky photograph: dusk, night
const C3 = (...v) => new T.Color(...v)
const HOURS = {
  wood: { sun: C3(8.4, 7.0, 4.2), top: C3(0.20, 0.33, 0.17), low: C3(0.030, 0.052, 0.020), a: C3(0.36, 0.52, 0.78), b: C3(1, 0.93, 0.80), y: 0.74 },
  lake: { sun: C3(5.0, 4.5, 3.5), top: C3(0.52, 0.68, 0.92), low: C3(0.18, 0.25, 0.14), a: C3(0.34, 0.52, 0.82), b: C3(0.95, 0.90, 0.80), y: 0.74 },
  noon: { sun: C3(5.2, 4.75, 3.9), top: C3(0.55, 0.74, 1.0), low: C3(0.42, 0.44, 0.38), a: C3(0.42, 0.66, 0.95), b: C3(0.95, 0.92, 0.85), y: 0.80, dusk: 0, night: 0, shal: C3(0.10, 0.86, 0.80), deep: C3(0.004, 0.24, 0.42) },
  gold: { sun: C3(6.4, 3.5, 1.35), top: C3(0.48, 0.44, 0.60), low: C3(0.34, 0.26, 0.20), a: C3(0.50, 0.46, 0.62), b: C3(1.7, 0.95, 0.42), y: 0.17, dusk: 1, night: 0, shal: C3(0.16, 0.62, 0.62), deep: C3(0.02, 0.16, 0.30) },
  ember: { sun: C3(0.6, 0.16, 0.06), top: C3(0.24, 0.20, 0.36), low: C3(0.12, 0.09, 0.12), a: C3(0.20, 0.16, 0.30), b: C3(0.95, 0.34, 0.20), y: 0.05, dusk: 0.8, night: 0.2, shal: C3(0.14, 0.32, 0.36), deep: C3(0.02, 0.07, 0.15) },
  moon: { sun: C3(1.0, 1.3, 1.9), top: C3(0.15, 0.24, 0.44), low: C3(0.08, 0.12, 0.19), a: C3(0.035, 0.085, 0.18), b: C3(0.16, 0.26, 0.44), y: 0.34, dusk: 0, night: 1, shal: C3(0.10, 0.40, 0.46), deep: C3(0.006, 0.04, 0.10) },
}
const DAY = [[0, 'noon'], [0.30, 'noon'], [0.42, 'gold'], [0.52, 'gold'], [0.60, 'ember'], [0.68, 'moon'], [0.86, 'moon'], [0.93, 'ember'], [0.97, 'gold'], [1, 'noon']]
function daylight(o) {
  let a = HOURS.wood, b = HOURS.lake, k = o
  if (place.lagoon) { const d = G.day % 1; let i = 0; while (d > DAY[i + 1][0]) i++; a = HOURS[DAY[i][1]]; b = HOURS[DAY[i + 1][1]]; k = smooth(DAY[i][0], DAY[i + 1][0], d) }
  U.uSunCol.value.lerpColors(a.sun, b.sun, k); U.uAmbT.value.lerpColors(a.top, b.top, k); U.uAmbB.value.lerpColors(a.low, b.low, k); U.uHazeA.value.lerpColors(a.a, b.a, k); U.uHazeB.value.lerpColors(a.b, b.b, k)
  let y = lerp(a.y, b.y, k)
  if (place.lagoon) {
    const n = lerp(a.night, b.night, k); sky.uniforms.uDusk.value = lerp(a.dusk, b.dusk, k); sky.uniforms.uNight.value = n
    // The sun sets and the moon takes its place; they trade while both are dim
    if (a.night !== b.night) { const dip = Math.abs(n - 0.6) / 0.4; U.uSunCol.value.multiplyScalar(clamp(dip, 0, 1)); y = n > 0.6 ? 0.34 : 0.05 } else if (n >= 1) y = 0.34
    water.uniforms.uShal.value.lerpColors(a.shal, b.shal, k); water.uniforms.uDeep.value.lerpColors(a.deep, b.deep, k)
    land.glow.value = n; glowers.forEach((m) => { m.value = n })
  }
  // Towards evening the light swings round until you are flying into it
  const az = place.lagoon ? lerp(Math.PI / 4, 0.17, smooth(0.8, 0.45, y)) : Math.PI / 4; if (place.lagoon) sky.uniforms.uTurn.value = 0.6047 - az / TAU
  U.uSun.value.set(Math.sin(az), 0, -Math.cos(az)).multiplyScalar(Math.sqrt(1 - y * y)).setY(y)
  sun.color.copy(U.uSunCol.value); fill.color.copy(U.uAmbT.value); fill.groundColor.copy(U.uAmbB.value)
}
const glowers = []

// ---- Pipes ----
function makePipes(stone, rocks) {
  const paint = nature(new T.MeshStandardMaterial({ color: new T.Color(0.006, 0.235, 0.045), roughness: 0.17, vertexColors: true, envMapIntensity: 1.0 }), {
    key: 'pipe', uniforms: { uMossT: { value: null } },
    frag: `#include <map_fragment>
{vec3 p=vWP;float m=texture2D(uLight,vec2(p.x*.5+p.z*.4,p.y*.19)).b,wet=smoothstep(.75,.0,p.y+(m-.5)*1.4);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.03,.055,.012)*(.5+m),wet*.8);wetOut=wet;}`,
    fragPars: 'float wetOut=0.;',
    afterNormal: 'roughnessFactor=mix(roughnessFactor,.7,wetOut);',
    // Long soft reflections down the sides, the way polished enamel catches the open sky
    afterLight: `{vec3 n_=normalize(normal);float up_=abs((vec4(n_,0.)*viewMatrix).y),b_=exp(-pow((n_.x+.60)/.10,2.))+.55*exp(-pow((n_.x-.66)/.05,2.))+.20*exp(-pow((n_.x+.12)/.22,2.));
vec3 l_=uAmbT*.55+gSun*.055;reflectedLight.directSpecular+=mix(vec3(.10,.95,.30),vec3(.75,1.,.80),smoothstep(.75,1.,b_))*b_*l_*vColor.r*(1.-wetOut)*(1.-smoothstep(.55,.95,up_));}`,
  })
  const col = (g, f) => { const p = g.attributes.position, c = []; for (let i = 0; i < p.count; i++) { const k = f(p.getX(i), p.getY(i), p.getZ(i), i); c.push(k, k, k) } g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); return g }
  const shaft = col(new T.CylinderGeometry(0.98, 0.98, 1, 40, 1, true).translate(0, -0.5, 0), () => 1)
  const P = [[0.98, -0.98], [1.0, -0.96], [1.18, -0.95], [1.225, -0.91], [1.24, -0.84], [1.24, -0.14], [1.225, -0.06], [1.17, -0.015], [1.1, 0], [1.0, -0.005], [0.93, -0.03], [0.885, -0.09], [0.87, -0.18], [0.865, -0.9], [0.86, -3.6]]
  const rim = col(new T.LatheGeometry(P.map(([x, y]) => new T.Vector2(x, y)), 48), (x, y, z) => { const r = Math.hypot(x, z); return r < 0.9 ? lerp(0.55, 0.015, smooth(-0.1, -1.7, y)) : r > 1 && y < -0.94 ? 0.5 : 1 })
  const arcs = [-1, 1].map((s) => { const R = 13, pts = []; for (let i = 0; i <= 10; i++) { const a = (i / 10) * Math.PI / 2; pts.push(new T.Vector3(s * R * (1 - Math.cos(a)), R * Math.sin(a), 0)) } for (const [x, y] of [[30, 13.4], [50, 11], [68, 3], [78, -12], [80, -44]]) pts.push(new T.Vector3(s * x, y, -x * 0.12)); return col(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 48, 0.98, 20), () => 1) })
  const mk = (g, n, m = paint) => { const q = new T.InstancedMesh(g, m, n); q.castShadow = q.receiveShadow = true; q.layers.enable(3); q.frustumCulled = false; scene.add(q); return q }
  const M = { shaft: mk(shaft, PIPES * 2), rim: mk(rim, PIPES * 2), arcs: arcs.map((a) => mk(a, PIPES)), rocks: rocks.slice(0, 3).map((r) => mk(r, PIPES * 2, stone)) }
  const list = Array.from({ length: PIPES }, () => ({ s: 0, y: 6, gap: 4.5, side: 1, seed: 0 })), O = new T.Object3D(), none = new T.Matrix4().makeScale(0, 0, 0)
  let nextS = 0, made = 0, lastY = 6
  const place = (i) => {
    const p = list[i], n = made++
    p.s = nextS; p.gap = gapAt(n); p.n = n; nextS += spaceAt(n)
    const lo = 2.0 + p.gap / 2, hi = 11.2 - p.gap / 2, reach = Math.min(3.5, 2.0 + n * 0.09)
    p.y = clamp(lastY + rand(-reach, reach) + (6.2 - lastY) * 0.15, lo, hi); lastY = p.y; p.side = p.n % 4 < 2 ? 1 : -1; p.passed = false; p.seed = Math.random() * 9
    draw(i)
  }
  const draw = (i) => {
    const p = list[i], x = pathX(p.s), z = -p.s, r = Math.atan(heading(p.s)), b = p.y - p.gap / 2, t = p.y + p.gap / 2
    const set = (m, k, y, sy, rx = 0) => { O.position.set(x, y, z); O.rotation.set(rx, rx ? r : -r, 0); O.scale.set(1, sy, 1); O.updateMatrix(); m.setMatrixAt(k, O.matrix); m.instanceMatrix.needsUpdate = true }
    set(M.shaft, i * 2, b - 0.96, b + 6); set(M.rim, i * 2, b, 1)
    set(M.shaft, i * 2 + 1, TOP, TOP - t - 0.96); set(M.rim, i * 2 + 1, t, 1, Math.PI)
    M.arcs.forEach((m, k) => { if ((k ? 1 : -1) === p.side) set(m, i, TOP, 1); else { m.setMatrixAt(i, none); m.instanceMatrix.needsUpdate = true } })
    const h = ground(x, p.s)
    M.rocks.forEach((m, k) => { for (const e of [0, 1]) { const a = p.seed + k * 2.1 + e * 1.05, d = 1.12 + ((k + e) % 2) * 0.32; O.position.set(x + Math.cos(a) * d, Math.max(h, -0.12) + 0.02, z + Math.sin(a) * d); O.rotation.set(a, a * 2, 0); O.scale.setScalar(0.34 + 0.1 * ((k + e) % 3)); O.updateMatrix(); m.setMatrixAt(i * 2 + e, O.matrix) } m.instanceMatrix.needsUpdate = true })
  }
  return { list, show(v) { for (const m of [M.shaft, M.rim, ...M.arcs, ...M.rocks]) m.visible = v }, meshes: [M.shaft, M.rim, ...M.arcs, ...M.rocks], reset(s) { nextS = s + FIRST; made = 0; lastY = 6; list.forEach((_, i) => place(i)) }, update(s) { list.forEach((p, i) => { if (p.s < s - 9) place(i) }) } }
}

// ---- Sun shafts, drifting pollen, butterflies, splashes ----
function makeShafts() {
  const N = 22, g = new T.InstancedBufferGeometry(), pos = new T.InstancedBufferAttribute(new Float32Array(N * 4), 4)
  g.setAttribute('position', new T.Float32BufferAttribute([-0.5, 0, 0, 0.5, 0, 0, -0.5, 1, 0, 0.5, 1, 0], 3)); g.setIndex([0, 1, 2, 2, 1, 3]); g.setAttribute('at', pos); g.instanceCount = N
  const m = new T.Mesh(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide, uniforms: U,
    vertexShader: `attribute vec4 at;varying vec2 u;varying float k,sd;uniform vec3 uSun;void main(){u=vec2(position.x+.5,position.y);sd=at.w;vec3 v=normalize(cameraPosition-at.xyz),side=normalize(cross(uSun,v));vec3 p=at.xyz+uSun*(position.y*34.-3.)+side*position.x*(1.6+3.4*fract(at.w*7.3));float d=distance(at.xyz,cameraPosition);k=smoothstep(5.,17.,d)*smoothstep(88.,45.,d);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
    fragmentShader: `varying vec2 u;varying float k,sd;${AIR}void main(){float e=pow(max(1.-abs(u.x*2.-1.),0.),1.6);float n=texture2D(uLight,vec2(u.x*.22+sd+uTime*.006,sd*3.+uTime*.004)).b,b=texture2D(uLight,vec2(u.x*.6+sd*5.,.3)).b;gl_FragColor=vec4(vec3(.86,.90,.62)*e*smoothstep(0.,.12,u.y)*smoothstep(1.,.45,u.y)*k*(.35+1.1*smoothstep(.3,.7,n*.6+b*.4))*(1.-uOpen)*.17,1.);}` }))
  m.frustumCulled = false; m.renderOrder = 9; m.layers.set(1); scene.add(m)
  const R = kit.seeded(5), base = Array.from({ length: N }, (_, i) => [(i + R()) / N * 96, (R() - 0.5) * 34, R()])
  return { mesh: m, update(s) { base.forEach(([o, x, q], i) => { const at = Math.floor((s + 6 - o) / 96) * 96 + 96 + o; pos.setXYZW(i, pathX(at) + x, 0.4, -at, q) }); pos.needsUpdate = true } }
}
function makeMotes() {
  const N = 340, p = new Float32Array(N * 3), q = new Float32Array(N), g = new T.BufferGeometry()
  for (let i = 0; i < N; i++) { p.set([Math.random() * 34, Math.random() * 13, Math.random() * 44], i * 3); q[i] = Math.random() }
  g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('q', new T.BufferAttribute(q, 1))
  const m = new T.Points(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { ...U, H: { value: 800 } },
    vertexShader: `attribute float q;varying float a,k;uniform float uTime,H;void main(){vec3 b=vec3(34.,13.,44.),w=position+vec3(sin(uTime*.5+q*40.)*.8,sin(uTime*.37+q*70.)*.5-uTime*.05*q,cos(uTime*.43+q*20.)*.8);vec3 c=cameraPosition-vec3(17.,0.,40.);w.xz=mod(w.xz-c.xz,b.xz)+c.xz;w.y=mod(w.y,13.)+.2;vec4 v=viewMatrix*vec4(w,1.);k=q;a=smoothstep(1.2,3.5,-v.z)*smoothstep(42.,22.,-v.z)*(.5+.5*sin(uTime*(1.+q*2.)+q*50.));gl_PointSize=clamp(H*(.022+.03*q*q)/-v.z,1.2,14.);gl_Position=projectionMatrix*v;}`,
    fragmentShader: `varying float a,k;uniform float uOpen;void main(){vec2 d=gl_PointCoord*2.-1.;float r=1.-dot(d,d);if(r<0.)discard;gl_FragColor=vec4(vec3(1.,.95,.62)*r*r*a*mix(.8,.30,uOpen),1.);}` }))
  m.frustumCulled = false; m.renderOrder = 10; m.layers.set(1); scene.add(m); return m
}
function makeFlutter() {
  const N = 26, w = [[0, 0, 0], [0.32, 0, -0.30], [0.46, 0, -0.16], [0.36, 0, 0.02], [0.30, 0, 0.24], [0.12, 0, 0.26], [0, 0, 0.06]], p = [], c = []
  for (const s of [-1, 1]) for (let i = 1; i < w.length - 1; i++) for (const k of [0, i, i + 1]) { p.push(w[k][0] * s, 0, w[k][2]); const e = k && k !== 6 ? 0.18 : 1; c.push(e, e, e) }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(p.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3)); const ph = new T.InstancedBufferAttribute(new Float32Array(N * 2), 2); g.setAttribute('ph', ph)
  const m = new T.InstancedMesh(g, nature(new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide, emissive: 0x0 }), { key: 'fly', vertPars: 'attribute vec2 ph;', vert: '{float a=sin(uTime*ph.y+ph.x)*1.05+.25,r=abs(position.x);transformed.x=sign(position.x)*r*cos(a);transformed.y=r*sin(a);}' }), N)
  m.frustumCulled = false; scene.add(m)
  const cols = [0x2a7bff, 0xff8a1c, 0xffd23a, 0xf4f4ff, 0x46b4ff, 0xff5a4a], all = Array.from({ length: N }, (_, i) => { const far = i >= 14; ph.setXY(i, Math.random() * 9, far ? rand(5, 8) : rand(17, 26)); m.setColorAt(i, new T.Color(far ? 0xf6f8ff : cols[i % 6])); return { far, o: rand(0, 60), x: rand(-1, 1), y: rand(0, 1), p: rand(0, 9), v: rand(0.5, 1.4) } }), O = new T.Object3D()
  return { update(s, t) {
    all.forEach((b, i) => {
      if (b.far) { const at = s + 95 + (b.o % 40), k = t * 0.05 * b.v + b.p; O.position.set(pathX(at) + Math.sin(k) * 60 + b.x * 12, 21 + b.y * 9 + Math.sin(t * 0.3 + b.p) * 1.5, -at); O.rotation.set(0, -Math.sign(Math.cos(k)) * 1.4, 0); O.scale.setScalar(2.1 * smooth(0.3, 0.8, U.uOpen.value) + 0.001) }
      else { const at = Math.floor((s - b.o) / 60) * 60 + 60 + b.o, side = b.x < 0 ? -1 : 1; O.position.set(pathX(at) + side * (2.6 + Math.abs(b.x) * 5) + Math.sin(t * b.v + b.p) * 1.1, 1.6 + b.y * 4.5 + Math.sin(t * 2.3 * b.v + b.p) * 0.45, -at + Math.cos(t * b.v * 0.8) * 1.2); O.rotation.set(0.35, t * 0.7 * b.v + b.p, Math.sin(t * 3 + b.p) * 0.3); O.scale.setScalar(0.62) }
      O.updateMatrix(); m.setMatrixAt(i, O.matrix)
    }); m.instanceMatrix.needsUpdate = true
  } }
}
/** Loose feathers and water drops. */
function makeBits() {
  const N = 90, vane = new T.Shape([[0, -0.6], [0.22, -0.3], [0.42, 0.02], [0.4, 0.3], [0.2, 0.5], [0, 0.56], [-0.26, 0.44], [-0.44, 0.16], [-0.36, -0.12], [-0.15, -0.38]].map((v) => new T.Vector2(...v)))
  const m = new T.InstancedMesh(new T.ShapeGeometry(vane), nature(new T.MeshStandardMaterial({ side: T.DoubleSide, roughness: 0.3, metalness: 0.3 }), { key: 'bit', hero: true }), N), all = [], O = new T.Object3D(), none = new T.Matrix4().makeScale(0, 0, 0)
  for (let i = 0; i < N; i++) { m.setMatrixAt(i, none); m.setColorAt(i, new T.Color(1, 1, 1)) } m.frustumCulled = false; scene.add(m)
  let head = 0
  const c = new T.Color()
  return { feathers(p) { for (let i = 0; i < 26; i++) { const k = head++ % N; all[k] = { p: p.clone(), v: new T.Vector3(rand(-3.5, 3.5), rand(0, 5), rand(-2, 5)), l: rand(1.4, 2.6), w: rand(0.055, 0.1), h: rand(0.12, 0.24), r: rand(-6, 6), drop: false }; m.setColorAt(k, c.set(kit.pick([0x18f0a0, 0x1ac8ff, 0x7a3bff, 0x2cff8c, 0xff2b90]))) } m.instanceColor.needsUpdate = true },
    pollen(p) { for (let i = 0; i < 7; i++) { const k = head++ % N; all[k] = { p: p.clone(), v: new T.Vector3(rand(-2, 2), rand(0, 3), rand(-6, -2)), l: rand(0.4, 0.8), w: 0.05, h: 0.05, r: 3, drop: false }; m.setColorAt(k, c.set(kit.pick([0xffe27a, 0xffb0c8, 0xffffff]))) } m.instanceColor.needsUpdate = true },
    spray(p) { for (let i = 0; i < 5; i++) { const k = head++ % N; all[k] = { p: p.clone().setY(0.08), v: new T.Vector3(rand(-1.6, 1.6), rand(1, 3), rand(-5, -1)), l: 0.5, w: rand(0.02, 0.05), h: rand(0.04, 0.09), r: 0, drop: true }; m.setColorAt(k, c.set(0xdff6ff)) } m.instanceColor.needsUpdate = true },
    drops(p) { for (let i = 0; i < 54; i++) { const k = head++ % N, a = rand(0, TAU), q = rand(0.6, 3.2); all[k] = { p: p.clone(), v: new T.Vector3(Math.cos(a) * q, rand(3, 8.5), Math.sin(a) * q), l: rand(0.7, 1.3), w: rand(0.03, 0.08), h: rand(0.05, 0.16), r: 0, drop: true }; m.setColorAt(k, c.set(0xdff6ff)) } m.instanceColor.needsUpdate = true },
    update(dt, cam) { let any = false; for (let i = 0; i < N; i++) { const b = all[i]; if (!b) continue; any = true; b.l -= dt; if (b.l <= 0) { all[i] = null; m.setMatrixAt(i, none); continue } b.v.y -= (b.drop ? 17 : 4.2) * dt; if (!b.drop) b.v.multiplyScalar(1 - 1.7 * dt); b.p.addScaledVector(b.v, dt); O.position.copy(b.p); if (b.drop) O.quaternion.copy(cam.quaternion); else O.rotation.set(b.r * b.l, b.r * b.l * 0.7, b.l * 3); O.scale.set(b.w, b.h, 1).multiplyScalar(Math.min(1, b.l * 3)); O.updateMatrix(); m.setMatrixAt(i, O.matrix) } if (any) m.instanceMatrix.needsUpdate = true } }
}

// ---- Sound: running water, wingbeats, birdsong ----
let amb = null, songAt = 3
function sound(dt) {
  const a = kit.audio(); if (!a) return
  const { ac, out } = a, t = ac.currentTime
  if (!amb) {
    const buf = ac.createBuffer(2, ac.sampleRate * 3, ac.sampleRate)
    for (let c = 0; c < 2; c++) { const d = buf.getChannelData(c); let b = 0; for (let i = 0; i < d.length; i++) { b = b * 0.97 + (Math.random() * 2 - 1) * 0.12; d[i] = b + (Math.random() * 2 - 1) * 0.05 } for (let i = 0; i < 4000; i++) d[i] = lerp(d[d.length - 4000 + i], d[i], i / 4000) }
    const src = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); src.buffer = buf; src.loop = true; src.loopStart = 4000 / ac.sampleRate; f.type = 'bandpass'; f.frequency.value = 700; f.Q.value = 0.35; g.gain.value = 0; src.connect(f).connect(g).connect(out); src.start()
    const o = ac.createOscillator(), o2 = ac.createOscillator(), hf = ac.createBiquadFilter(), hg = ac.createGain(); o.type = 'triangle'; o2.type = 'sawtooth'; hf.type = 'lowpass'; hf.frequency.value = 420; hg.gain.value = 0; o.connect(hf); o2.connect(hf); hf.connect(hg).connect(out); o.start(); o2.start()
    amb = { f, g, o, o2, hg }
  }
  amb.g.gain.setTargetAtTime(place.lagoon ? 0.30 + 0.16 * Math.sin(G.t * 0.55) : lerp(0.62, 0.2, U.uOpen.value), t, 0.5); amb.f.frequency.setTargetAtTime(lerp(760, 380, U.uOpen.value), t, 0.5)
  const hum = 62 + clamp(G.vy, -4, 9) * 2.4; amb.o.frequency.setTargetAtTime(hum, t, 0.05); amb.o2.frequency.setTargetAtTime(hum * 2.01, t, 0.05); amb.hg.gain.setTargetAtTime(G.dead ? 0 : 0.055, t, 0.08)
  if ((songAt -= dt * (place.lagoon ? 0.5 : 1)) < 0) { songAt = rand(2.2, 6.5); const base = rand(2300, 4300), n = 2 + Math.floor(Math.random() * 5), v = rand(0.012, 0.035), up = Math.random() < 0.5 ? 1.22 : 0.84; for (let i = 0; i < n; i++) kit.tone({ f: base * (1 + 0.09 * Math.sin(i * 2.1)), to: base * up, d: rand(0.06, 0.13), v, at: i * 0.13, soft: 0.02 }) }
}

// ---- Playing ----
const held = { id: null, x: 0, y: 0 }
function start() {
  const s = G.fresh ? G.s : startAt()
  Object.assign(G, { on: true, over: 0, dead: false, s, x: 0, vx: 0, tx: 0, y: 5.8, ty: 5.8, vy: G.mode === 'pipes' ? FLAP * 0.75 : 0, score: 0, roll: 0, shake: 0, fuel: 1, boost: 0, chain: 1, wet: false })
  G.fresh = false; pipes.reset(G.mode === 'pipes' ? s : s + 1e6); pipes.show(G.mode === 'pipes'); trail.reset(s, G.mode !== 'pipes'); bird.group.visible = true; bird.body.rotation.y = 0
  scoreEl.textContent = '0'; hud.hidden = false; fuelEl.hidden = chainEl.hidden = G.mode === 'pipes'; chainEl.textContent = ''; held.id = null; if (!G.intro) G.cam = null
}
function flap() {
  if (!G.on || G.dead || kit.open() || G.mode !== 'pipes') return
  G.vy = FLAP; bird.flap()
  kit.noise({ d: 0.13, v: 0.20, f: 900, to: 260, q: 0.8, type: 'bandpass' }); kit.tone({ f: 190, to: 330, d: 0.09, type: 'triangle', v: 0.07 })
}
/** Called once at the end of every flight. The site has one board, so only the pipe game reports: nectar runs score ten times higher. */
function keepBest() { if (G.mode === 'pipes') window.reportScore?.(G.score); if (G.score > G.best) { G.best = G.score; G.record = true; kit.store(bestKey(), G.best) } else G.record = false }
function crash(wet) {
  if (G.dead) return
  G.dead = true; G.shake = calm ? 0 : 1; picture.end.uniforms.flash.value = calm ? 0 : 0.28
  const p = bird.group.position
  if (wet) splash(); else { bits.feathers(p); G.vy = 4.2; kit.tone({ f: 170, to: 60, d: 0.28, type: 'triangle', v: 0.5 }); kit.noise({ d: 0.18, v: 0.45, f: 1800, to: 300 }) }
  keepBest()
}
function splash() {
  const p = bird.group.position; G.wet = true
  if (shore(p.x, -p.z) < 0) { bits.drops(p.clone().setY(0.1)); water.uniforms.uSplash.value.set(p.x, p.z, U.uTime.value, 0); kit.noise({ d: 0.7, v: 0.55, f: 2600, to: 240 }) } else kit.noise({ d: 0.2, v: 0.4, f: 500, to: 120 })
}
function finish() {
  G.on = false; hud.hidden = true
  const scr = kit.screen({ big: G.score, lines: [G.record ? 'Your best flight yet' : G.best ? `Best: ${G.best}` : G.mode === 'pipes' ? 'Tap in a steady rhythm, just before you sink' : 'Follow the flowers and keep your nectar up'], button: 'Fly again', go: () => { G.wet = false; G.cam = null; start() } })
  scr.classList.add('end')
  scr.append(Object.assign(document.createElement('button'), { className: 'alt', type: 'button', textContent: 'Change flight', onclick: () => { G.wet = false; G.dead = false; bird.group.visible = true; title() } }))
}
const pop = (el) => { el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop') }
/** Nectar gathered: chain is how many whole flower trails in a row. */
function sip(n) { G.score += n * G.chain; G.fuel = Math.min(1, G.fuel + 0.024 * n); scoreEl.textContent = G.score; pop(scoreEl) }

const up = new T.Vector3(0, 1, 0), eye = new T.Vector3(), aim = new T.Vector3(), eye2 = new T.Vector3(), aim2 = new T.Vector3(), at = new T.Vector3()
function step(dt) {
  G.t += dt; U.uTime.value += dt
  const playing = G.on && !G.dead, free = G.mode !== 'pipes'
  if (playing && free) {
    // Steering: the bird chases a point that your finger, mouse or keys move
    const k = kit.axis(); G.tx = clamp(G.tx + k.x * 15 * dt, -8, 8); G.ty = clamp(G.ty - k.y * 12 * dt, 0.75, 10.5)
    const px = G.x, py = G.y; G.x = damp(G.x, G.tx, 5.5, dt); G.y = damp(G.y, G.ty, 5.5, dt)
    G.vx = damp(G.vx, (G.x - px) / Math.max(dt, 0.001), 10, dt); G.vy = damp(G.vy, (G.y - py) / Math.max(dt, 0.001), 10, dt)
    G.boost = Math.max(0, G.boost - dt); G.s += (10.5 + Math.min(3.5, G.flown() * 0.0022) + 6 * smooth(0, 0.6, G.boost)) * dt
    G.fuel -= dt / lerp(24, 10, smooth(0, 3600, G.flown())); fuelBar.style.transform = `scaleX(${clamp(G.fuel, 0, 1)})`; fuelEl.classList.toggle('low', G.fuel < 0.25)
    const r = trail.update(G.s, G.x, G.y, dt)
    if (r.sip) { sip(r.sip); bits.pollen(bird.group.position); kit.tone({ f: kit.note(r.run % 15, 523), d: 0.2, type: 'sine', v: 0.17 }); kit.tone({ f: kit.note(r.run % 15, 523) * 2, d: 0.28, type: 'sine', v: 0.05, at: 0.04 }) }
    if (r.hoop) { G.boost = 1.3; G.chain = Math.min(5, G.chain + 1); G.fuel = Math.min(1, G.fuel + 0.06); sip(3); chainEl.textContent = `×${G.chain}`; pop(chainEl); bird.flap(); [0, 4, 7, 12].forEach((n, i) => kit.tone({ f: 523 * 2 ** (n / 12), d: 0.35, type: 'triangle', v: 0.13, at: i * 0.06 })) }
    if (r.missed) { if (G.chain > 1) { G.chain = 1; chainEl.textContent = '' } }
    if (G.y < 1.1 && Math.random() < dt * 22) bits.spray(bird.group.position)
    if (G.fuel <= 0) { G.dead = true; G.tired = true; G.vy = 1; keepBest(); kit.tone({ f: 420, to: 150, d: 0.7, type: 'triangle', v: 0.2 }) }
  } else if (playing) {
    G.s += speedAt(G.score) * dt; G.vy = Math.max(-15, G.vy - GRAVITY * dt); G.y += G.vy * dt
    if (G.y > 12.2) { G.y = 12.2; G.vy = Math.min(G.vy, 0) }
    for (const p of pipes.list) {
      const d = G.s - p.s
      if (!p.passed && d > 0) { p.passed = true; G.score++; scoreEl.textContent = G.score; pop(scoreEl); kit.tone({ f: kit.note(G.score % 15, 523), d: 0.22, type: 'sine', v: 0.16 }); kit.tone({ f: kit.note(G.score % 15, 523) * 2, d: 0.3, type: 'sine', v: 0.05, at: 0.05 }) }
      if (Math.abs(d) < 1.45 && (G.y - SIZE < p.y - p.gap / 2 || G.y + SIZE > p.y + p.gap / 2)) { crash(false); break }
    }
    const floor = Math.max(0.1, ground(pathX(G.s), G.s) + 0.25)
    if (!G.dead && G.y < floor + 0.25) { G.y = floor + 0.2; crash(true) }
    pipes.update(G.s)
  } else if (G.on && G.dead) {
    G.over += dt; const gentle = free ? 0.35 : 0.8; G.vy -= GRAVITY * gentle * dt; if (free) { G.s += 6 * dt; trail.update(G.s, 99, 99, dt) }
    const floor = Math.max(-0.4, ground(pathX(G.s) + G.x, G.s) + 0.2)
    if (!G.wet) { G.y += G.vy * dt; if (G.y < Math.max(0.12, floor)) splash() } else G.y = Math.max(floor - 0.6, G.y - dt * 1.2)
    if (G.wet && G.y < -0.35) bird.group.visible = false
    if (G.over > (free ? 1.9 : 1.25)) finish()
  } else if (!G.wet && !kit.open()) { G.y = 5.6 }
  const hover = !G.on && !G.wet
  if (hover) { G.x = damp(G.x, 0, 4, dt); G.y = damp(G.y, 5.4 + Math.sin(G.t * 1.7) * 0.16, 4, dt) }
  G.day = (((G.s - 60) / (LAP * 1.25)) % 1 + 1) % 1 + (G.dayShift ?? 0)
  // Bird
  const h = heading(G.s), bend = (heading(G.s + 4) - heading(G.s - 4)) * 0.9, b = bird.group, lean = clamp(G.vx * 0.055, -0.6, 0.6)
  b.position.set(pathX(G.s) + G.x, G.y, -G.s); b.rotation.y = -Math.atan(h) - bend * 0.5 - lean * 0.55
  bird.update(dt, { vy: G.vy, turn: bend * 1.4 + (free ? lean * 0.85 : 0), dead: G.dead && !G.tired, hover, free }); if (G.dead && !G.wet && !free) bird.body.rotation.y += dt * 5
  if (!G.dead) G.tired = false
  // Camera: behind the bird in play, slowly circling its face on the title screen
  if (!hover) G.intro = Math.max(0, G.intro - dt / 1.5)
  const back = tall ? 10 : 6.6, cs = G.s - back, cy = lerp(6.1, G.y, 0.72) + (tall ? 1.7 : 1.2)
  G.cam ??= { y: cy, a: cy, x: 0 }
  G.cam.y = damp(G.cam.y, cy, 7, dt); G.cam.a = damp(G.cam.a, lerp(6, G.y, 0.66) + 0.45, 8, dt); G.cam.x = damp(G.cam.x, G.x * (tall ? 0.86 : 0.68), 6, dt)
  eye.set(pathX(cs) * 0.75 + pathX(G.s) * 0.25 + G.cam.x, Math.max(1.1, G.cam.y), -cs); aim.set(pathX(G.s + 10) + G.cam.x * 0.92, G.cam.a, -(G.s + 10))
  if (G.intro > 0) {
    const k = smooth(0, 1, G.intro), a = -0.62 + Math.sin(G.t * 0.16) * 0.34, r = tall ? 5.4 : 4.3; at.copy(b.position)
    eye2.set(at.x + Math.sin(a) * r, at.y + 0.55 + Math.sin(G.t * 0.21) * 0.25, at.z - Math.cos(a) * r); aim2.set(at.x + (tall ? 0 : 0.1), at.y - (tall ? 0.35 : 0.12), at.z + 0.35)
    if (k < 1) { const ang = a * k + (a > 0 ? 1 : -1) * Math.PI * (1 - k), rr = lerp(back, r, k); eye2.set(at.x + Math.sin(ang) * rr, lerp(eye.y, eye2.y, k), at.z - Math.cos(ang) * rr) }
    eye.lerp(eye2, smooth(0, 0.35, k)); aim.lerp(aim2, smooth(0, 0.6, k))
  }
  if (G.shake > 0) { G.shake = Math.max(0, G.shake - dt * 2.6); const q = G.shake * G.shake * 0.22; eye.x += rand(-q, q); eye.y += rand(-q, q) }
  G.roll = damp(G.roll, G.intro > 0.5 || calm ? 0 : -bend * 0.34 - (free ? G.vx * 0.006 : 0), 3, dt)
  camera.position.copy(eye); camera.up.copy(up); camera.lookAt(aim); camera.rotateZ(G.roll); camera.updateMatrixWorld()
  picture.end.uniforms.flash.value *= Math.exp(-dt * 9)
  // Light follows the landscape and the hour
  const o = openAt(G.s + 8); U.uOpen.value = o; U.uAhead.value = place.lagoon ? 1 : openAt(G.s + 62) * (1 - smooth(840, 900, G.s % LAP)) || o
  daylight(o)
  const e = place.lagoon ? (sky.uniforms.uNight.value > 0.5 ? 2 : sky.uniforms.uDusk.value > 0.5 ? 1 : 0) : Math.round(o * (envs.length - 1)); if (e !== envNow) { envNow = e; scene.environment = envs[e] } scene.environmentIntensity = lerp(0.62, 0.78, o)
  const c = G.s + (G.intro > 0.5 ? -4 : 13); sun.target.position.set(Math.round(pathX(c) * 2) / 2, 3, -Math.round(c * 2) / 2); sun.position.copy(sun.target.position).addScaledVector(U.uSun.value, 60); sun.target.updateMatrixWorld()
  sky.position.copy(camera.position); land.update(-camera.position.z, G.intro > 0 ? 130 : 0); if (shafts) shafts.update(-camera.position.z); flutter.update(G.s, G.t); bits.update(dt, camera); motes.material.uniforms.H.value = renderer.domElement.height
  sound(dt)
}
function render() {
  water.render(renderer, scene, camera)
  renderer.shadowMap.needsUpdate = true
  renderer.setRenderTarget(picture.main); renderer.clear(); renderer.render(scene, camera)
  picture.finish()
}

// ---- Fingers, mouse, keys ----
// Space and Enter start a flight from any menu, except while a world is loading or when another button is chosen with the keyboard
addEventListener('keydown', (e) => { if ((e.code === 'Space' || e.code === 'Enter') && (busy || e.target.closest?.('.pick,.alt'))) e.stopImmediatePropagation() }, true)
const steering = () => G.on && !G.dead && G.mode !== 'pipes' && !kit.open()
addEventListener('keydown', (e) => { if (['Space', 'ArrowUp', 'KeyW'].includes(e.code) && !e.repeat && !kit.open()) { e.preventDefault(); flap() } })
addEventListener('pointerdown', (e) => { if (e.target.closest?.('.scr,.snd')) return; e.preventDefault(); if (steering()) Object.assign(held, { id: e.pointerId, x: e.clientX, y: e.clientY }); else flap() }, { passive: false })
addEventListener('pointermove', (e) => {
  if (!steering()) return
  if (e.pointerType === 'mouse') { G.tx = clamp((e.clientX / innerWidth - 0.5) * (tall ? 20 : 24), -8, 8); G.ty = clamp(11.5 - (e.clientY / innerHeight) * 12.5, 0.75, 10.5); return }
  if (e.pointerId !== held.id) return
  const m = 21 / Math.min(innerWidth, innerHeight * 0.9); G.tx = clamp(G.tx + (e.clientX - held.x) * m, -8, 8); G.ty = clamp(G.ty - (e.clientY - held.y) * m, 0.75, 10.5); held.x = e.clientX; held.y = e.clientY
})
G.flown = () => G.s - startAt()

// ---- Keeping pace with the device ----
let slow = 0, last = 0, pace = 1 / 60, cuts = 0, pace0 = 0
const best = { ...Q }
function lighten() {
  // A phone saving power shows 30 frames a second whatever is drawn. If two cuts changed nothing, give the picture back.
  if (!cuts++) pace0 = pace; else if (cuts === 3 && pace > pace0 * 0.93 && pace > 0.031 && pace < 0.036) { Object.assign(Q, best); cuts = 1e3; resize(); return }
  if (cuts === 1) { Q.mirror *= 0.7; Q.near *= 0.8; Q.px = Math.min(Q.px, 2.1e6) } else if (Q.px > 1.35e6) { Q.px = Math.max(1.3e6, Q.px * 0.78); Q.near = Math.max(38, Q.near * 0.9) } else if (Q.mirror > 0.16) { Q.mirror = 0.15; Q.near = 34 } else if (Q.samples) Q.samples = 0; else return
  resize()
}
function frame(now) {
  requestAnimationFrame(frame)
  if (busy) { last = now; return }
  const raw = (now - last) / 1000; last = now
  if (raw > 1 / 44 && raw < 0.5) slow++; else slow = Math.max(0, slow - 0.7)
  if (raw < 0.5) pace += (raw - pace) * 0.06
  if (slow > 40 && cuts < 1e3 && !window.keepQuality) { slow = 0; lighten() }
  step(clamp(raw, 0, 0.034)); render()
}

// ---- Worlds ----
let busy = true
const WORLDS = { hollow: ['The Hollow', 'Growing the forest'], lagoon: ['The Lagoon', 'Filling the lagoon'] }
async function enter(world) {
  busy = true; loading.classList.remove('gone'); $('loadtext').textContent = WORLDS[world][1]; progress(0)
  const tex = await load(world); await breathe()
  for (const [k, t] of Object.entries(shelf)) if (!(k in FILES[world])) t.dispose() // hand the other world's memory back; it returns on demand
  place.lagoon = world === 'lagoon'; U.uIsle.value = place.lagoon ? 1 : 0; U.uHazeK.value = place.lagoon ? 0.0021 : 0.00165; U.uLight.value = tex.light
  if (land) { land.dispose(); for (const m of [...pipes.meshes]) { scene.remove(m); m.dispose() } scene.remove(sky, shafts?.mesh ?? sky); sky.material.dispose(); water.dispose(); envs.forEach((t) => t.dispose()) }
  envs = environments(renderer, place.lagoon ? 3 : 5, place.lagoon); envNow = -1; sky = makeSky(tex); scene.add(sky)
  water = makeWater(tex.ripple); water.uniforms.uMurk.value = place.lagoon ? 0.62 : 0.34; tex.waterMaterial = water.material
  land = buildLand(tex, scene); progress(0.62); await breathe()
  for (let i = 0; i < land.steps; i++) { land.buildSlice(i); if (i % 2) { progress(0.62 + (0.30 * i) / land.steps); await breathe() } }
  if (!bird) { bird = makeBird(); scene.add(bird.group); bird.group.traverse((m) => m.castShadow && m.layers.enable(3)); motes = makeMotes(); flutter = makeFlutter(); bits = makeBits(); trail = makeTrail(scene, glowers) }
  pipes = makePipes(land.stone, land.rocks); shafts = place.lagoon ? null : makeShafts()
  G.s = startAt(); G.x = 0; pipes.reset(G.s + 1e6); pipes.show(false); trail.reset(G.s, false); resize(); progress(0.95); await breathe()
  // Draw the different landscapes once now, so nothing stutters the first time they come into view
  for (const s of place.lagoon ? [startAt()] : [640, startAt()]) { G.s = s; G.cam = null; step(0.001); render(); await breathe() }
  progress(1); G.cam = null; busy = false
  loading.classList.add('gone'); kit.store('hummingbird-world', world); if (place.lagoon) kit.store('hummingbird-seen-lagoon', true)
}

// ---- Title: pick a flight and a place ----
const how = () => (G.mode === 'pipes' ? (phone ? 'Tap to beat your wings. Slip through the pipes.' : 'Click or press Space to beat your wings. Slip through the pipes.') : phone ? 'Drag anywhere to steer. Follow the flowers and sip their nectar.' : 'Steer with the mouse or arrow keys. Follow the flowers and sip their nectar.')
function title() {
  G.on = false; G.intro = 1; G.cam = null; G.s = startAt(); G.y = 5.4; hud.hidden = true; pipes.show(false); trail.reset(G.s, false); G.best = kit.load(bestKey(), 0)
  const scr = kit.screen({ title: 'Hummingbird Hollow', lines: [how()], button: 'Fly', go: start }), line = scr.querySelector('p'), menu = document.createElement('div'); menu.className = 'menu'
  const pick = (label, options, now, change) => {
    const box = document.createElement('div'); box.className = 'pick'; box.setAttribute('role', 'group'); box.setAttribute('aria-label', label)
    for (const [id, name] of options) { const b = Object.assign(document.createElement('button'), { type: 'button', textContent: name }); b.setAttribute('aria-pressed', id === now()); b.onclick = () => { if (id === now()) return; change(id); for (const q of box.children) q.setAttribute('aria-pressed', q === b) }; box.append(b) }
    menu.append(box)
  }
  pick('Flight', [['pipes', 'Pipes'], ['getaway', 'Getaway']], () => G.mode, (m) => { G.mode = m; kit.store('hummingbird-mode', m); G.best = kit.load(bestKey(), 0); line.textContent = how(); if (m === 'getaway' && !place.lagoon && !kit.load('hummingbird-seen-lagoon', false)) { enter('lagoon').then(title) } })
  pick('Place', [['hollow', 'The Hollow'], ['lagoon', 'The Lagoon']], () => (place.lagoon ? 'lagoon' : 'hollow'), (w) => enter(w).then(title))
  line.after(menu)
}

async function boot() {
  await breathe(); await enter(kit.load('hummingbird-world', 'hollow') === 'lagoon' ? 'lagoon' : 'hollow')
  last = performance.now(); requestAnimationFrame(frame); title()
  window.game = { begin: (s) => { G.fresh = true; G.s = s; start() }, G, U, step, render, flap, get pipes() { return pipes }, get busy() { return busy }, trail, Q, resize, camera, renderer, bird, scene, enter, title, place, picture, get water() { return water }, get sky() { return sky } }
}
boot().catch((e) => { console.error(e); $('loadtext').textContent = 'This game needs WebGL 2 and could not start here. Try reloading, or another browser.' })
