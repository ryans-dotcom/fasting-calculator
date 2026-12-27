// Tokyo Redline: ties the race, the city, the garage and the screens together.
import * as T from 'three'
import { U, Pipeline, lit, setTheme, col, copies, mat4 } from './gfx.js'
import { paintSheet } from './art.js'
import { City, makeSky, roadUniforms } from './city.js'
import { carBody, wheelGeo, trafficBody } from './cars.js'
import { Trails, Sparks, Weather } from './fx.js'
import { Sound } from './sound.js'
import { makeRace, rivalsFor, place, curveAt, robot } from './sim.js'
import { THEMES, RACES, raceAt, purse, CARS, carById, PARTS, LEVELS, PART_NEED, partPrice, tuned, PAINTS, GLOWS, RIVALS } from './data.js'

const { clamp, lerp, rand } = kit, $ = (q) => document.querySelector(q), TAU = Math.PI * 2
const yen = (n) => '¥' + Math.round(n).toLocaleString('en-US'), nth = (n) => n + (['th', 'st', 'nd', 'rd'][n % 100 > 10 && n % 100 < 14 ? 0 : n % 10] ?? 'th'), clock = (t) => `${Math.floor(t / 60)}:${(t % 60).toFixed(2).padStart(5, '0')}`
const calmDefault = matchMedia('(prefers-reduced-motion: reduce)').matches

/* ---------- saved progress ---------- */
const save = Object.assign({ v: 1, cash: 800, cleared: 0, car: 'kaze', own: { kaze: { up: {}, paint: 1, glow: 1 } }, best: {}, losses: {}, quality: 'auto', calm: calmDefault, best_score: 0 }, kit.load('tokyo-redline', {}))
const keep = () => kit.store('tokyo-redline', save)
const mine = () => save.own[save.car]

/* ---------- stage ---------- */
const renderer = new T.WebGLRenderer({ antialias: false, powerPreference: 'high-performance', stencil: false })
renderer.outputColorSpace = T.LinearSRGBColorSpace
renderer.domElement.id = 'view'; $('#stage').append(renderer.domElement)
const pipe = new Pipeline(renderer), scene = new T.Scene(), camera = new T.PerspectiveCamera(58, 1, 0.25, 6000), sky = makeSky()
scene.add(sky)
const phone = matchMedia('(pointer: coarse)').matches
const setQuality = () => { const q = save.quality; pipe.cap = q === 'high' ? 6e6 : phone ? 1.6e6 : 2.6e6; pipe.tier = q === 'high' ? 2 : q === 'medium' ? 1 : q === 'low' ? 0 : phone ? 1 : 2; pipe.scale = q === 'low' ? 0.6 : q === 'high' ? 1 : 1; resize() }
let W = 1, H = 1, trails, sparks, weather
function resize() {
  W = innerWidth || 1; H = innerHeight || 1; camera.aspect = W / H; pipe.size(W, H)
  const px = (pipe.main.height * 0.5) / Math.tan(T.MathUtils.degToRad(camera.fov / 2)); if (sparks) { sparks.px.value = px; weather.px.value = px }
}
addEventListener('resize', resize)

/* ---------- cars on stage ---------- */
const bodies = {}, bodyOf = (id) => (bodies[id] ??= carBody(id))
const glowOf = (i, t = 0) => { const g = GLOWS[i]; return g.c === 'rainbow' ? new T.Color().setHSL((t * 0.12) % 1, 1, 0.5) : col(g.c) }
class CarView {
  constructor() { this.mat = lit({ side: T.DoubleSide }, true); this.mesh = new T.Mesh(new T.BufferGeometry(), this.mat); this.mesh.frustumCulled = false; this.mesh.visible = false; scene.add(this.mesh); this.roll = 0; this.steer = 0; this.pitch = 0; this.lean = 0; this.glow = new T.Color() }
  dress(model, paint, glow) { this.model = model; this.body = bodyOf(model); this.mesh.geometry = this.body.geo; const u = this.mat.uniforms; u.uPaint.value = col(PAINTS[paint].c); u.uFlip.value = col(PAINTS[paint].f); this.glowId = glow; u.uGlow.value = this.glow.copy(glowOf(glow)) }
}
const views = Array.from({ length: 8 }, () => new CarView())
let wheels, traffic = {}, city, race, theme, info
const tmp = {}, V = new T.Vector3(), Q = new T.Quaternion(), M = new T.Matrix4(), E = new T.Euler()

/** Puts a car on the road at (s, x) with an extra turn of yaw. */
function pose(view, slot, s, x, yaw, dt, v, steer, brake, lift = 0) {
  place(race.track, s, x, tmp); const m = view.mesh, sp = view.body.spec
  m.visible = true; m.position.set(tmp.x, tmp.y + lift, tmp.z); m.rotation.set(Math.atan(tmp.g) - view.pitch, -tmp.h - yaw, view.lean, 'YXZ'); m.updateMatrixWorld()
  const u = view.mat.uniforms; u.uS.value = s; u.uLat.value = x; u.uBrake.value = brake
  view.roll -= (v / sp.r) * dt; view.steer += (steer * 0.42 - view.steer) * Math.min(1, dt * 12)
  let k = slot * 4
  for (const [i, z] of sp.ax.entries()) for (const d of [1, -1]) {
    const w = view.body.width - 0.13
    E.set(view.roll * d, (d < 0 ? Math.PI : 0) - (i ? 0 : view.steer) , 0, 'YXZ'); M.compose(V.set(d * w * (i ? 1 : 0.985), sp.r - 0.0 - lift * 0.5, z), Q.setFromEuler(E), new T.Vector3(sp.r * 0.78, sp.r, sp.r)).premultiply(m.matrixWorld)
    wheels.setMatrixAt(k, M); wheels.geometry.attributes.aGlow.setXYZ(k, view.glow.r, view.glow.g, view.glow.b); k++
  }
}
function hideCar(slot) { views[slot].mesh.visible = false; for (let k = slot * 4; k < slot * 4 + 4; k++) wheels.setMatrixAt(k, M.makeScale(0, 0, 0)); roadUniforms.uCars.value[slot].w = 0 }

/* ---------- building a race ---------- */
let built = -1, mode = 'home', chosen = 0
const meSpec = () => { const t = tuned(carById(save.car), mine().up); return { ...t, nit: t.nitro, name: 'You', model: save.car, paint: mine().paint, glow: mine().glow } }
function load(n, fresh = true) {
  info = raceAt(n); theme = THEMES[info.theme]
  const ease = Math.min(0.06, Math.max(0, (save.losses[n] ?? 0) - 1) * 0.015)
  const racers = rivalsFor(info, RIVALS, CARS.map((c) => c.id), ease)
  race = makeRace(info, theme, meSpec(), racers); window.game.race = race
  if (built !== n) {
    setTheme(theme, info.rain); city.build(race.track, theme, info); built = n
    weather.amt.value = info.rain; weather.rain.visible = info.rain > 0; weather.petals.visible = !!theme.petals
    U.uMoon.value.set(Math.sin(0.2 + (n * 0.7) % 0.5), 0.36, -0.9).normalize()
    snd.song = n; snd.bpm = Math.min(158, 122 + n * 1.6); drawMap()
  }
  for (const p of race.track.pads) p.used = false
  views.forEach((_, i) => hideCar(i))
  race.cars.forEach((c, i) => views[i].dress(c.model, c.paint, c.glow))
  trails.reset()
}
const heroSlot = () => race.cars.length - 1
const redress = () => { const v = views[heroSlot()]; v.dress(save.car, tryPaint ?? mine()?.paint ?? carById(save.car).paint, tryGlow ?? mine()?.glow ?? 0) }

/* ---------- flow ---------- */
const snd = new Sound()
let time = 0, count = 0, shake = 0, hurt = 0, scrape = 0, flash = 0, flashAt = 9, camMode = kit.load('redline-cam', 0), camH = 0, camX = 0, camPos = new T.Vector3(), camV = new T.Vector3(), lastCam = new T.Vector3(), fade = 0, fadeTo = 1, after = null, orbit = 0.6, orbitV = 0, tilt = 0, zoom = 1, doneAt = 0, showCar = null, tryPaint = null, tryGlow = null, slowmo = 1, clockT = 0
const go = (fn) => { fadeTo = 0; after = () => { fn(); fadeTo = 1 } }
const show = (id) => { document.body.dataset.mode = id; mode = id; for (const s of document.querySelectorAll('.screen')) s.hidden = s.id !== id }

function home(n = Math.min(chosen, save.cleared)) { chosen = n; tryPaint = tryGlow = showCar = null; if (built !== n || race.on) load(n); else race = makeRace(info, theme, meSpec(), []); window.game.race = race; views.forEach((_, i) => hideCar(i)); race.cars.forEach((c, i) => views[i].dress(c.model, c.paint, c.glow)); trails.reset(); snd.mood = 1; show('home'); paintHome() }
function startRace(n = chosen) { chosen = n; load(n); show('hud'); race.on = false; count = 4.2; doneAt = 0; slowmo = 1; camH = 0; hudInit(); snd.mood = 2; paused = false }
let paused = false
const pause = (on) => { if (mode !== 'hud' || doneAt) return; paused = on; $('#pause').hidden = !on; if (on) $('#resume').focus({ preventScroll: true }) }

function finish() {
  const r = race, n = info.n, ok = r.cleared(), first = !(save.cleared > n), win = r.place === 1, base = purse(n)
  const prize = Math.round(base * (win ? 1 : ok ? (r.place === 2 ? 0.75 : 0.6) : 0.25) * (first ? 1 : 0.45)), style = Math.round((r.style * 0.45 * (1 + n * 0.12)) / 10) * 10
  const score = Math.round((ok ? 1000 + n * 400 : 200) * (win ? 1.5 : 1) + r.style * 2 + (win ? Math.max(0, 200 - r.me.time) * 10 : 0))
  save.cash += prize + style
  const news = []
  if (ok) {
    delete save.losses[n]
    const old = save.best[n]; if (!old || r.place < old.p || (r.place === old.p && r.me.time < old.t)) save.best[n] = { p: r.place, t: +r.me.time.toFixed(2) }
    if (first) {
      save.cleared = n + 1
      if (info.prize && !save.own[info.prize]) { const c = carById(info.prize); save.own[c.id] = { up: {}, paint: c.paint, glow: c.glow }; news.push(['prize', c.id, `${c.name} is yours`, 'Won from ' + info.boss.split(',')[0]]) }
      for (const c of CARS) if (!c.prize && c.need === save.cleared) news.push(['car', c.id, `${c.name} is for sale`, yen(c.price) + ' in the garage'])
      const lv = PART_NEED.indexOf(save.cleared); if (lv > 0) news.push(['part', '', `Stage ${lv + 1} parts unlocked`, 'For every car you own'])
      for (const p of [...PAINTS, ...GLOWS]) if (p.need === save.cleared) news.push(['paint', p.c, p.name, 'New ' + (GLOWS.includes(p) ? 'underglow' : 'paint')])
    }
  } else save.losses[n] = (save.losses[n] ?? 0) + 1
  save.best_score = Math.max(save.best_score, score); keep()
  window.postHighScore?.(score)
  paintResult({ ok, win, prize, style, score, news, first })
  snd.mood = 1; show('result')
}

/* ---------- controls ---------- */
const touch = { steer: 0, nitro: false, slide: false }
const held = (...c) => c.some((k) => kit.keys.has(k))
function readInput() {
  const i = { steer: kit.axis().x + touch.steer, nitro: held('Space') || touch.nitro, slide: held('ArrowDown', 'KeyS', 'ShiftLeft', 'ShiftRight') || touch.slide }
  for (const p of navigator.getGamepads?.() ?? []) if (p?.connected) { const x = p.axes[0] ?? 0; if (Math.abs(x) > 0.12) i.steer += x; if (p.buttons[14]?.pressed) i.steer -= 1; if (p.buttons[15]?.pressed) i.steer += 1; i.nitro ||= p.buttons[0]?.pressed || p.buttons[7]?.value > 0.3; i.slide ||= p.buttons[1]?.pressed || p.buttons[2]?.pressed || p.buttons[6]?.value > 0.3 }
  return i
}
addEventListener('keydown', (e) => {
  if (e.repeat) return
  if (mode === 'hud') { if (e.code === 'Escape' || e.code === 'KeyP') pause(!paused); if (e.code === 'KeyC') { camMode = (camMode + 1) % 3; kit.store('redline-cam', camMode) } if (e.code === 'KeyR' && !doneAt) go(() => startRace(chosen)) }
  else if (e.code === 'Escape' && mode !== 'home') home()
  else if (mode === 'home') { if (e.code === 'ArrowRight') select(chosen + 1); if (e.code === 'ArrowLeft') select(chosen - 1); if (e.code === 'KeyG') garage(); if (e.code === 'Enter' && document.activeElement?.tagName !== 'BUTTON') $('#start').click() }
})
document.addEventListener('visibilitychange', () => document.hidden && pause(true))
addEventListener('blur', () => mode === 'hud' && count <= 0 && !window.game.auto && pause(true))
{ // Thumb steering on the left, buttons on the right. On the menus a drag turns the car.
  const pad = $('#steer'); let id = null, from = 0
  const knob = (x, y, on) => { const k = $('#knob'); k.style.opacity = on ? 1 : 0; if (on) k.style.transform = `translate(${x}px,${y}px)` }
  pad.addEventListener('pointerdown', (e) => { id = e.pointerId; from = e.clientX; pad.setPointerCapture?.(id); knob(from, e.clientY, 1); document.body.classList.add('touched') })
  pad.addEventListener('pointermove', (e) => { if (e.pointerId !== id) return; const d = e.clientX - from; touch.steer = clamp(d / 46, -1, 1); if (Math.abs(d) > 62) from = e.clientX - Math.sign(d) * 62; $('#knob i').style.transform = `translateX(${clamp(d, -46, 46)}px)` })
  for (const t of ['pointerup', 'pointercancel']) pad.addEventListener(t, (e) => { if (e.pointerId === id) { id = null; touch.steer = 0; knob(0, 0, 0); $('#knob i').style.transform = '' } })
  for (const [q, k] of [['#tN', 'nitro'], ['#tD', 'slide']]) { const b = $(q); b.addEventListener('pointerdown', (e) => { b.setPointerCapture?.(e.pointerId); touch[k] = true; b.classList.add('on') }); for (const t of ['pointerup', 'pointercancel']) b.addEventListener(t, () => { touch[k] = false; b.classList.remove('on') }); b.addEventListener('contextmenu', (e) => e.preventDefault()) }
  const v = renderer.domElement; let d = null
  v.addEventListener('pointerdown', (e) => { d = { x: e.clientX, y: e.clientY } }); addEventListener('pointerup', () => (d = null))
  addEventListener('pointermove', (e) => { if (!d || mode === 'hud') return; orbitV = -(e.clientX - d.x) * 0.0075 * 60; orbit -= (e.clientX - d.x) * 0.0075; tilt = clamp(tilt + (e.clientY - d.y) * 0.004, -0.12, 0.7); d = { x: e.clientX, y: e.clientY } })
}

/* ---------- each frame ---------- */
const input = { steer: 0, nitro: false, slide: false }
function events() {
  const me = race.me
  for (const e of race.events) {
    place(race.track, me.s, me.x, tmp); const { x, y, z, h } = tmp, fx = Math.sin(h), fz = -Math.cos(h), rx = Math.cos(h), rz = Math.sin(h), v = me.v
    const spray = (side, n, k) => { for (let i = 0; i < n; i++) sparks.add(x + rx * side * 0.95 + fx * rand(-1.6, 1.6), y + rand(0.2, 0.7), z + rz * side * 0.95 + fz * rand(-1.6, 1.6), fx * v * rand(0.45, 0.85) - rx * side * rand(1, 7) * k, rand(1, 6) * k, fz * v * rand(0.45, 0.85) - rz * side * rand(1, 7) * k, SPARK, rand(3, 9), rand(0.25, 0.8), rand(0.05, 0.13)) }
    if (e.type === 'wall') { spray(e.side, 34, 1); shake = Math.max(shake, Math.min(0.7, e.power * 0.045)); kit.noise({ d: 0.3, v: 0.5, f: 3200, to: 300 }); kit.tone({ f: 120, to: 50, d: 0.2, type: 'square', v: 0.2 }) }
    if (e.type === 'scrape') { scrape = 1; if (Math.random() < 0.7) spray(e.side, 3, 0.7) }
    if (e.type === 'bump') { spray(1, 10, 0.8); spray(-1, 10, 0.8); shake = Math.max(shake, 0.25); kit.noise({ d: 0.2, v: 0.4, f: 1500, to: 200 }) }
    if (e.type === 'crash') { spray(1, 50, 1.6); spray(-1, 50, 1.6); shake = 1; hurt = 1; me.lift = 0.001; kit.noise({ d: 0.8, v: 0.9, f: 2600, to: 90 }); kit.tone({ f: 150, to: 34, d: 0.6, type: 'sawtooth', v: 0.45 }); call('Crash', 'bad') }
    if (e.type === 'miss') { call('Close +60', 'good'); kit.noise({ d: 0.3, v: 0.32, f: 900, to: 260, type: 'bandpass', q: 2 }); kit.tone({ f: kit.note(race.misses % 10, 440), d: 0.16, type: 'triangle', v: 0.16 }) }
    if (e.type === 'nitro') { kit.noise({ d: 0.9, v: 0.4, f: 400, to: 4200, type: 'bandpass' }); kit.tone({ f: 90, to: 260, d: 0.5, type: 'sawtooth', v: 0.16 }) }
    if (e.type === 'snap') { call('Drift boost', 'good'); kit.tone({ f: 330, to: 880, d: 0.22, type: 'sawtooth', v: 0.1 }) }
    if (e.type === 'pad') { call('Boost', 'good'); shake = Math.max(shake, 0.15); kit.tone({ f: 260, to: 1300, d: 0.35, type: 'square', v: 0.13 }) }
    if (e.type === 'pass') { kit.tone({ f: 660, to: 990, d: 0.12, type: 'triangle', v: 0.15 }); $('#pos').classList.remove('hit'); void $('#pos').offsetWidth; $('#pos').classList.add('hit') }
    if (e.type === 'out') { call(e.me ? 'Knocked out' : `${e.name} is out`, e.me ? 'bad' : 'info'); kit.tone({ f: 440, to: 110, d: 0.5, type: 'square', v: 0.15 }) }
    if (e.type === 'finish') { doneAt = time; slowmo = save.calm ? 1 : 0.35; me.boost = 0; const ok = race.cleared(); call(race.place === 1 ? 'First place' : ok ? nth(race.place) + ' place' : 'Not this time', ok ? 'good' : 'bad', 3); [0, 4, 7, 12].forEach((q, i) => kit.tone({ f: 330 * 2 ** ((ok ? q : -q) / 12), d: 0.4, type: 'sawtooth', v: 0.13, at: i * 0.1 })) }
  }
}
const SPARK = new T.Color(1, 0.52, 0.16), FIRE = new T.Color(0.3, 0.65, 1), WHITE = new T.Color(1, 1, 1)

function fxFor(c, i, dt) {
  const v = views[i], b = v.body, m = v.mesh, R = new T.Vector3(1, 0, 0).applyQuaternion(m.quaternion), back = new T.Vector3(0, 0, 1).applyQuaternion(m.quaternion), P = m.position
  const bright = clamp((c.v - 24) / 60, 0, 1) * 0.5 + c.boost * 1.5 + c.drift * 0.7, tc = c.boost > 0.3 ? v.glow : TAIL
  for (const d of [0, 1]) { const o = (d ? 1 : -1) * b.tail[0]; trails.push(i * 2 + d, P.x + R.x * o + back.x * b.tail[2], P.y + b.tail[1], P.z + R.z * o + back.z * b.tail[2], R.x, R.z, tc, bright, 0.075 + c.boost * 0.06) }
  if (c.boost > 0.25) for (const d of [1, -1]) for (let k = 0; k < (c === race.me ? 3 : 1); k++) { const q = k * 0.3 + Math.random() * 0.2; sparks.add(P.x + R.x * d * b.pipes[0] + back.x * (b.pipes[2] + q), P.y + b.pipes[1], P.z + R.z * d * b.pipes[0] + back.z * (b.pipes[2] + q), -back.x * c.v * 0.9, rand(-0.2, 0.4), -back.z * c.v * 0.9, k ? FIRE : WHITE, (k ? 4 : 6) * c.boost, 0.075, rand(0.3, 0.55) * (1 - k * 0.2), 0, 0) }
  if (c.drift > 0.35 && c.v > 20 && Math.random() < dt * 90) for (const d of [1, -1]) { const g = v.glow; sparks.add(P.x + R.x * d * 0.8 + back.x * 1.4, P.y + 0.25, P.z + R.z * d * 0.8 + back.z * 1.4, -back.x * c.v * 0.35 + rand(-1, 1), rand(0.4, 1.6), -back.z * c.v * 0.35 + rand(-1, 1), g, 0.16, rand(0.5, 0.95), 0.9, 1, 3.4); if (Math.random() < 0.5) sparks.add(P.x + R.x * d * 0.8 + back.x * 1.4, P.y + 0.08, P.z + R.z * d * 0.8 + back.z * 1.4, -back.x * c.v * 0.7 + rand(-2, 2), rand(1, 3), -back.z * c.v * 0.7 + rand(-2, 2), g, 5, 0.35, 0.07) }
  if (info.rain > 0.3 && c.v > 30 && Math.random() < dt * 40 * info.rain) sparks.add(P.x + back.x * 2.2 + R.x * rand(-0.8, 0.8), P.y + 0.3, P.z + back.z * 2.2 + R.z * rand(-0.8, 0.8), -back.x * c.v * 0.6, rand(0.8, 2), -back.z * c.v * 0.6, U.uLamp.value, 0.05, 0.6, 0.9, 1, 3)
}
const TAIL = new T.Color(1, 0.03, 0.09)

function drawTraffic() {
  const n = {}
  for (const k in traffic) n[k] = 0
  for (const o of race.traffic) {
    const t = traffic[o.kind], i = n[o.kind]; if (doneAt && Math.abs(o.s - race.me.s) < 45 || i >= t.count0 || o.s < race.me.s - 80 || o.s > race.me.s + 900 || o.s < 0) continue
    n[o.kind]++; place(race.track, o.s, o.x, tmp); M.compose(V.set(tmp.x, tmp.y, tmp.z), Q.setFromEuler(E.set(Math.atan(tmp.g), -tmp.h - o.kick * 0.12, 0, 'YXZ')), new T.Vector3(1, 1, 1)); t.setMatrixAt(i, M)
    const p = TPAINT[Math.floor(o.tint * TPAINT.length)], g = NEONS[Math.floor(o.tint * 97) % 5]; t.geometry.attributes.aPaint.setXYZ(i, p.r, p.g, p.b); t.geometry.attributes.aGlow.setXYZ(i, g.r, g.g, g.b)
  }
  for (const k in traffic) { const t = traffic[k]; t.count = n[k]; t.instanceMatrix.needsUpdate = t.geometry.attributes.aPaint.needsUpdate = t.geometry.attributes.aGlow.needsUpdate = true }
}
const TPAINT = ['#0c8a3c', '#e8a800', '#11131c', '#c8ccd8', '#8a1420', '#1c3a8a', '#e8e8f0', '#ff7a1a'].map((c) => col(c)), NEONS = ['#19e0ff', '#ff2a90', '#ffe22e', '#7a4dff', '#2effa0'].map((c) => col(c))

function chase(dt) {
  const me = race.me, tall = camera.aspect < 1, done = doneAt > 0
  place(race.track, me.s, me.x, tmp); const px = tmp.x, py = tmp.y, pz = tmp.z
  const ahead = place(race.track, me.s + 8 + me.v * 0.22, me.x * 0.55, {}), aim = Math.atan2(ahead.x - px, -(ahead.z - pz))
  let fov = (tall ? 76 : 60) + clamp(me.v / 100, 0, 1.2) * 13 + me.boost * 11
  if (count > 0.9) { // sweep round the grid before the lights
    const u = clamp((4.2 - count) / 3.3, 0, 1), e = u * u * (3 - 2 * u), a = lerp(2.5, 0, e), d = lerp(4.6, tall ? 8 : 6.2, e), y = lerp(0.7, tall ? 3 : 2.15, e), h = tmp.h + a
    camera.position.set(px - Math.sin(h) * d, py + y, pz + Math.cos(h) * d); camera.up.set(0, 1, 0); camera.lookAt(px + Math.sin(tmp.h) * 5 * e, py + lerp(0.6, 1.1, e), pz - Math.cos(tmp.h) * 5 * e); camH = tmp.h; fov = lerp(42, tall ? 76 : 60, e)
  } else if (done) {
    const a = tmp.h + Math.PI * 0.82 + (time - doneAt) * 0.35, d = 5.6; camera.position.lerp(V.set(px - Math.sin(a) * d, py + 1.25, pz + Math.cos(a) * d), 1 - Math.exp(-dt * 5)); camera.up.set(0, 1, 0); camera.lookAt(px, py + 0.65, pz); fov = 50
  } else {
    camH += (((aim * 0.8 + tmp.h * 0.2 + me.yaw * 0.16 - camH + Math.PI * 3) % TAU) - Math.PI) * (1 - Math.exp(-dt * 7.5))
    const dist = [tall ? 7.8 : 5.7, tall ? 10.5 : 8.2, 0.15][camMode] + me.boost * 0.85 - me.brake * 0.35, up = [tall ? 3 : 1.95, tall ? 4.2 : 3.1, 1.24][camMode], back = place(race.track, me.s - dist, me.x, {})
    camX += (me.vx * 0.055 - camX) * dt * 4
    const sx = Math.cos(camH) * camX, sz = Math.sin(camH) * camX, k = shake * shake * (save.calm ? 0.25 : 1) + me.boost * (save.calm ? 0 : 0.012) + (scrape ? 0.03 : 0)
    camera.position.set(px - Math.sin(camH) * dist - sx + rand(-1, 1) * k * 0.5, lerp(py, back.y, 0.6) + up + rand(-1, 1) * k * 0.5, pz + Math.cos(camH) * dist - sz + rand(-1, 1) * k * 0.5)
    const lean = clamp(me.vx * 0.0042 + curveAt(race.track, me.s + 20) * me.v * 0.09, -0.075, 0.075) * (save.calm ? 0.3 : 1); camera.up.set(Math.cos(camH) * lean, 1, Math.sin(camH) * lean)
    camera.lookAt(px + Math.sin(camH) * 11, lerp(py, ahead.y, 0.6) + (camMode === 2 ? 1.05 : 1.05), pz - Math.cos(camH) * 11)
  }
  if (done && W > 860) camera.setViewOffset(W, H, -0.2 * W, 0, W, H); else camera.clearViewOffset()
  views[heroSlot()].mesh.visible = camMode !== 2 || count > 0.9 || done
  if (Math.abs(fov - camera.fov) > 0.01) camera.fov = count > 0.9 ? fov : lerp(camera.fov, fov, 1 - Math.exp(-dt * 6))
  camera.updateProjectionMatrix()
}
function parade(dt) { // menus: circle the car
  const me = race.me; orbitV *= 1 - Math.min(1, dt * 3); orbit += dt * (0.13 + orbitV * 0.12)
  place(race.track, me.s, me.x, tmp); const wide = W > 860, g = mode === 'garage', d = Math.max(g ? 6.3 : 6, 5.4 * H / W), y = 0.72 + tilt * 5 + Math.sin(time * 0.2) * 0.12
  camera.position.set(tmp.x + Math.sin(orbit) * d, tmp.y + y, tmp.z + Math.cos(orbit) * d); camera.up.set(0, 1, 0); camera.lookAt(tmp.x, tmp.y + 0.62, tmp.z); camera.fov = lerp(camera.fov, 42, Math.min(1, dt * 5))
  const ox = g && wide ? 170 / W : g && W > H ? 0.2 : 0, oy = g ? (wide ? 0 : 0.24) : mode === 'result' ? 0.0 : H < 560 ? 0.02 : 0.09; camera.setViewOffset(W, H, ox * W, oy * H, W, H); camera.updateProjectionMatrix()
}

let slow = 0, fast = 0, last = performance.now()
function tick(now) {
  const raw = Math.min(0.1, (now - last) / 1000); last = now
  if (save.quality === 'auto' && mode === 'hud' && !paused) { if (raw > 1 / 45) slow++; else slow = Math.max(0, slow - 0.5); if (slow > 45) { slow = 0; if (pipe.scale > 0.62) { pipe.scale *= 0.84; resize() } else if (pipe.tier) { pipe.tier--; resize() } } }
  frame(Math.min(raw, 0.05)); requestAnimationFrame(tick)
}
function frame(real) {
  const dt = paused ? 0 : real * (doneAt ? slowmo : 1)
  time += real; U.uTime.value += dt; scrape = 0
  fade += clamp(fadeTo - fade, -real * 4, real * 2.6); if (fade <= 0 && after) { const f = after; after = null; f() }
  const racing = mode === 'hud' || mode === 'result', me = race.me
  if (mode === 'hud' && count > 0) { const c0 = Math.ceil(count); count -= dt; const c1 = Math.ceil(count); if (c1 !== c0 && c1 <= 3) { if (c1 > 0) { big(['', '一', '二', '三'][c1], String(c1)); kit.tone({ f: 392, d: 0.25, type: 'square', v: 0.2 }) } else { big('行け', 'Go'); race.on = true; kit.tone({ f: 784, d: 0.6, type: 'square', v: 0.22 }) } } }
  Object.assign(input, window.game.auto ? robot(race) : readInput()); if (count > 0) { input.nitro = false }
  if (racing && race.on && dt > 0) {
    const n = Math.max(1, Math.ceil(dt * 90)), all = []
    for (let i = 0; i < n; i++) { race.step(dt / n, input); all.push(...race.events) }
    race.events = all; const seen = new Set(); race.events = all.filter((e) => e.type !== 'scrape' || (!seen.has('scrape') && seen.add('scrape'))); events(); race.events = []
  }
  // cars
  const parked = !racing
  race.cars.forEach((c, i) => {
    const v = views[i]; v.pitch += (((c.boost - c.brake) * 0.018 + (c.v < 20 && race.on ? 0.012 : 0)) - v.pitch) * Math.min(1, dt * 8); v.lean += (clamp(-c.vx * 0.0045 - c.drift * c.side * 0.02, -0.07, 0.07) - v.lean) * Math.min(1, dt * 8)
    v.mat.uniforms.uGlow.value.copy(v.glow.copy(glowOf(v.glowId, time)))
    if (parked && i !== heroSlot()) { hideCar(i); return }
    if (c.spin > 0) c.spun = (c.spun ?? 0) + dt * 14; else c.spun = 0
    if (c.out && c.v < 0.5 && Math.abs(c.s - me.s) > 60) { hideCar(i); return }
    pose(v, i, c.s, c.x, c.yaw + Math.sin(c.spun) * 0.22, dt, c.v, parked ? 0.6 : c === me ? c.st : clamp(c.vx * 0.05, -1, 1), c.brake || (parked ? 0.35 : 0), 0)
    roadUniforms.uCars.value[i].set(c.x, c.s, 0.4 + c.brake, c.out ? 0 : 1.0 + c.boost * 0.5); roadUniforms.uCarC.value[i].copy(v.glow)
    if (racing) fxFor(c, i, dt)
  })
  for (let i = race.cars.length; i < 8; i++) roadUniforms.uCars.value[i].w = 0
  wheels.instanceMatrix.needsUpdate = wheels.geometry.attributes.aGlow.needsUpdate = true
  drawTraffic()
  roadUniforms.uPS.value = me.s; roadUniforms.uPX.value = me.x
  const tz = race.track.zones.some((z) => z.type === 'tunnel' && me.s > z.a && me.s < z.b); U.uTun.value += ((tz ? 1 : 0) - U.uTun.value) * Math.min(1, dt * 8)
  // camera
  shake = Math.max(0, shake - real * 1.7); hurt = Math.max(0, hurt - real * 1.6)
  if (racing) chase(real); else parade(real)
  camera.updateMatrixWorld()
  if (real > 0) { camV.subVectors(camera.position, lastCam).divideScalar(real); if (camV.length() > 200) camV.set(0, 0, 0); lastCam.copy(camera.position) }
  // weather and lightning
  if (info.rain > 0.7 && !save.calm) { flashAt -= dt; if (flashAt < 0) { flashAt = rand(7, 16); flash = 1; kit.noise({ d: 2.6, v: 0.35, f: 260, to: 50, at: rand(0.3, 0.9) }) } }
  flash = Math.max(0, flash - real * 1.6); U.uFlash.value = flash * flash * 0.8
  weather.step(dt, camV); trails.flush(dt); sparks.step(dt, tmp.y)
  city.update(camera === null ? 0 : me.s, dt, U.uTime.value); sky.position.copy(camera.position); sky.updateMatrixWorld()
  // film
  const f = pipe.film.uniforms, sp = racing && !paused ? clamp((me.v - 40) / 70, 0, 1) : 0, calm = save.calm ? 0.25 : 1
  f.blur.value = (sp * 0.034 + me.boost * 0.06 * (racing ? 1 : 0)) * calm; f.ab.value = (0.0016 + me.boost * 0.007 * (racing ? 1 : 0) + shake * 0.012) * calm; f.lines.value = (racing ? me.boost * 0.9 + sp * 0.12 : 0) * calm; f.tint.value.copy(U.uB.value); f.rain.value = racing && !tz ? info.rain * 0.5 : 0; f.fade.value = fade * (paused ? 0.45 : 1); f.hurt.value = hurt * calm
  f.focus.value.set(0.5, racing ? 0.55 : 0.5)
  if (mode === 'hud') hud(real)
  if (doneAt && mode === 'hud' && time - doneAt > 2.6 && !after) finish()
  snd.tick(); snd.engine(mode === 'hud' && !paused && !doneAt, me, scrape, info.rain)
  render()
}
function render() {
  scene.updateMatrixWorld()
  if (pipe.tier >= 0 && window.game.mirror !== false) { const me = race.me, cs = clamp(me.s + (mode === 'hud' ? 9 : 0), 0, race.track.len + 900); const q = place(race.track, cs, 0, {}); U.uReflOn.value = 1; pipe.reflect(scene, camera, new T.Vector3(q.x, q.y, q.z), new T.Vector3(-Math.sin(q.h) * q.g, 1, Math.cos(q.h) * q.g).normalize()) } else U.uReflOn.value = 0
  pipe.render(scene, camera)
}

/* ---------- heads-up display ---------- */
let callT = 0, bigT = 0
const call = (text, tone, hold = 1.1) => { const e = $('#call'); e.textContent = text; e.className = tone; void e.offsetWidth; e.classList.add('go'); callT = hold }
const big = (jp, en) => { const e = $('#count'); e.innerHTML = ''; e.append(Object.assign(document.createElement('b'), { textContent: jp }), Object.assign(document.createElement('span'), { textContent: en })); e.classList.remove('go'); void e.offsetWidth; e.classList.add('go') }
let mapPts = []
function drawMap() {
  const t = race.track, c = $('#map'), x = c.getContext('2d'), n = Math.floor(t.len / 40); let a = 1e9, b = -1e9, d = 1e9, e = -1e9
  mapPts = Array.from({ length: n + 1 }, (_, i) => { const p = place(t, i * 40, 0, {}); a = Math.min(a, p.x); b = Math.max(b, p.x); d = Math.min(d, p.z); e = Math.max(e, p.z); return [p.x, p.z] })
  const k = Math.min(128 / (b - a || 1), 288 / (e - d || 1)); mapPts = mapPts.map(([p, q]) => [80 + (p - (a + b) / 2) * k, 160 + (q - (d + e) / 2) * k])
}
function hudMap() {
  const c = $('#map'), x = c.getContext('2d'); x.clearRect(0, 0, 160, 320); x.lineJoin = x.lineCap = 'round'
  const path = (n) => { x.beginPath(); mapPts.slice(0, n).forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))) }, at = (s) => { const f = clamp(s / 40, 0, mapPts.length - 1.01), i = f | 0, p = mapPts[i], q = mapPts[i + 1]; return [lerp(p[0], q[0], f - i), lerp(p[1], q[1], f - i)] }
  path(1e9); x.strokeStyle = '#000000a0'; x.lineWidth = 11; x.stroke(); x.strokeStyle = '#ffffff50'; x.lineWidth = 5; x.stroke(); path(Math.max(2, race.me.s / 40 + 1)); x.strokeStyle = theme.b; x.stroke()
  for (const o of race.cars) if (o !== race.me && !o.out) { const [a, b] = at(o.s); x.fillStyle = '#fff'; x.beginPath(); x.arc(a, b, 5, 0, 7); x.fill() }
  const [a, b] = at(race.me.s); x.fillStyle = theme.a; x.strokeStyle = '#fff'; x.lineWidth = 3; x.beginPath(); x.arc(a, b, 8.5, 0, 7); x.fill(); x.stroke()
}
const dial = $('#dial').getContext('2d')
function drawDial(me) {
  const x = dial, R = 118, c = 150, a0 = Math.PI * 0.78, a1 = Math.PI * 2.02; x.clearRect(0, 0, 300, 300); x.lineCap = 'butt'
  const u = clamp((me.v * 3.6) / 420, 0, 1), rev = snd.rev || clamp((me.v / me.top) * 1, 0, 1)
  for (let i = 0; i < 44; i++) { const f = i / 44, on = f < rev; x.strokeStyle = on ? (f > 0.84 ? '#ff2146' : theme.b) : '#ffffff22'; x.lineWidth = f > 0.84 ? 24 : 18; x.beginPath(); x.arc(c, c, R, lerp(a0, a1, f), lerp(a0, a1, f + 0.6 / 44)); x.stroke() }
  x.lineWidth = 9; x.strokeStyle = '#ffffff22'; x.beginPath(); x.arc(c, c, 92, a0, a1); x.stroke(); x.strokeStyle = me.boost > 0.2 ? '#fff' : theme.a; x.beginPath(); x.arc(c, c, 92, a0, lerp(a0, a1, me.nitro)); x.stroke()
}
function hudInit() { $('#hud').style.setProperty('--a', theme.a); $('#hud').style.setProperty('--b', theme.b); $('#total').textContent = '/' + race.cars.length; $('#call').className = ''; $('#knock').hidden = info.type !== 'knockout'; $('#hint').textContent = phone ? 'Drag on the left to steer. Hold Drift in the bends.' : 'Steer with ← →. Hold ↓ in a bend to drift. Space for nitro.'; $('#hint').hidden = info.n > 1 && !(save.losses[info.n] > 0); $('#rival').textContent = info.type === 'duel' ? info.boss : info.type === 'knockout' ? 'Do not be last when the clock runs out' : 'Finish in the top three' }
let hudT = 0
function hud(dt) {
  const me = race.me; callT -= dt; if (callT < 0) $('#call').classList.remove('go')
  hudT -= dt; if (hudT > 0) return; hudT = 1 / 30
  $('#pos').textContent = race.place || race.cars.length; $('#ord').textContent = nth(race.place || race.cars.length).slice(-2); $('#kmh').textContent = Math.round(me.v * 3.6); $('#gear').textContent = snd.gear ?? 1; $('#clock').textContent = clock(race.t); $('#pts').textContent = 'Score: ' + Math.round(race.style * 2)
  $('#left').textContent = Math.max(0, (race.track.len - me.s) / 1000).toFixed(1) + ' km'
  if (race.type !== 0 && info.type === 'knockout') { $('#knock b').textContent = Math.max(0, race.knock).toFixed(0); $('#knock').classList.toggle('hot', race.knock < 6 && race.place === race.left) }
  $('#hint').classList.toggle('fade', race.t > 9); $('#rival').classList.toggle('fade', race.t > 4); $('#hud').classList.toggle('boost', me.boost > 0.3); $('#tN').style.setProperty('--n', me.nitro)
  drawDial(me); hudMap()
}

/* ---------- menus ---------- */
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e }
const LOCK = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M7 10V7a5 5 0 0 1 10 0v3h1.500v11h-13V10H7Zm2.500 0h5V7a2.500 2.500 0 0 0-5 0v3Z"/></svg>'
let loading = 0
function select(n) { n = clamp(n, 0, Math.max(save.cleared, 0)); if (n === chosen && built === n) return; chosen = n; paintHome(); clearTimeout(loading); loading = setTimeout(() => { if (mode === 'home') go(() => { load(chosen); home(chosen) }) }, 160) }
function paintHome() {
  const row = $('#signs'), n = chosen, r = raceAt(n), t = THEMES[r.theme]; row.replaceChildren()
  for (const e of document.querySelectorAll('.cash')) e.textContent = yen(save.cash)
  const total = Math.max(RACES.length, save.cleared + 1) + 3
  for (let i = 0; i < total; i++) {
    const q = raceAt(i), th = THEMES[q.theme], open = i <= save.cleared, b = el('button', 'sign' + (open ? '' : ' off') + (i === n ? ' on' : '')); b.type = 'button'; b.style.setProperty('--c', th.a); b.style.setProperty('--d', th.b); b.disabled = !open; b.setAttribute('aria-label', `Race ${i + 1}, ${q.name}${open ? '' : ', locked'}`)
    const jp = el('b', q.jp.length > 2 ? 'long' : '', q.jp); b.append(el('i', '', i + 1), jp); const p = save.best[i]?.p; const m = el('em', p ? 'p' + p : ''); if (p) m.textContent = nth(p); else if (!open) m.innerHTML = LOCK; else m.textContent = 'New'; b.append(m); b.onclick = () => select(i); row.append(b)
  }
  const on = row.children[n]; row.scrollLeft = on.offsetLeft - row.clientWidth / 2 + on.clientWidth / 2
  $('#home').style.setProperty('--a', t.a); $('#home').style.setProperty('--b', t.b)
  $('#rname').textContent = r.name; $('#rgoal').textContent = r.type === 'duel' ? `Duel with ${r.boss}. Win and ${r.prize && !save.own[r.prize] ? `take the ${carById(r.prize).name}` : 'take the purse'}.` : r.type === 'knockout' ? 'Knockout. Every time the clock hits zero, last place is out.' : 'Finish in the top three to open the next race.'
  const b = save.best[n]; $('#rfacts').replaceChildren(...[[r.km.toFixed(1) + ' km', 'Distance'], [yen(purse(n) * (save.cleared > n ? 0.45 : 1)), 'First prize'], [r.type === 'duel' ? 'One' : r.rivals, r.type === 'duel' ? 'Rival' : 'Rivals'], [r.rain > 0.7 ? 'Storm' : r.rain ? 'Rain' : 'Clear', 'Weather'], ...(b ? [[clock(b.t), 'Your best']] : [])].map(([v, k]) => { const d = el('div'); d.append(el('dd', '', v), el('dt', '', k)); return d }))
}
let tab = 'cars'
function garage(t = tab) { tab = t; showCar = null; if (mode !== 'garage') { orbit = 0.75; show('garage') } snd.mood = 1; paintGarage() }
const affordable = () => { const c = carById(save.car), up = mine().up; return PARTS.some((p) => { const l = up[p.id] ?? 0; return l < LEVELS && PART_NEED[l] <= save.cleared && partPrice(c, l) <= save.cash }) || CARS.some((q) => !save.own[q.id] && !q.prize && q.need <= save.cleared && q.price <= save.cash) }
function dressAs(id) { const v = views[heroSlot()], o = save.own[id], c = carById(id); v.dress(id, tryPaint ?? o?.paint ?? c.paint, tryGlow ?? o?.glow ?? c.glow) }
function paintGarage() {
  const view = showCar ?? save.car, c = carById(view), own = save.own[view], up = own?.up ?? {}, st = tuned(c, up), box = $('#gbody'); for (const e of document.querySelectorAll('.cash')) e.textContent = yen(save.cash)
  dressAs(view); $('#gname').textContent = c.name; $('#gjp').textContent = c.jp; $('#gnote').textContent = c.note
  const max = tuned(carById('ryujin'), { engine: 6, turbo: 6, tyres: 6, nitro: 6 }), bars = [['Top speed', st.top, 48, max.top, Math.round(st.top * 3.6) + ' km/h', c.top], ['Acceleration', st.acc, 8, max.acc, st.acc.toFixed(1), c.acc], ['Grip', st.grip, 0.6, max.grip, st.grip.toFixed(2), c.grip], ['Nitro', st.nitro, 0.4, max.nitro, st.nitro.toFixed(2), c.nitro]]
  $('#gstats').replaceChildren(...bars.map(([k, v, lo, hi, txt, base]) => { const d = el('div', 'stat'); const t = el('span', 'track'); const a = el('i', 'up'); a.style.width = clamp((v - lo) / (hi - lo), 0.03, 1) * 100 + '%'; const b = el('i'); b.style.width = clamp((base - lo) / (hi - lo), 0.03, 1) * 100 + '%'; t.append(a, b); d.append(el('span', '', k), t, el('b', '', txt)); return d }))
  for (const b of document.querySelectorAll('#tabs button')) b.setAttribute('aria-selected', b.dataset.t === tab)
  box.replaceChildren()
  if (tab === 'cars') for (const q of CARS) {
    const has = !!save.own[q.id], can = has || (!q.prize && q.need <= save.cleared), b = el('button', 'car' + (q.id === view ? ' on' : '') + (can ? '' : ' off')); b.type = 'button'; b.append(el('b', 'jp', q.jp)); const m = el('span'); m.append(el('strong', '', q.name), el('small', '', has ? (q.id === save.car ? 'Driving this one' : 'In your garage') : q.prize ? `Win it in race ${q.need}: ${RACES[q.need - 1].name}` : can ? `For sale, ${yen(q.price)}` : `Clear race ${q.need} first`)); b.append(m)
    if (!can) { const l = el('i', 'lock'); l.innerHTML = LOCK; b.append(l) }
    b.onclick = () => { showCar = q.id; tryPaint = tryGlow = null; if (save.own[q.id]) { save.car = q.id; keep() } kit.tone({ f: 420, to: 640, d: 0.08, type: 'square', v: 0.08 }); paintGarage() }; box.append(b)
  }
  if (tab === 'parts') { if (!own) box.append(el('p', 'note', 'Buy or win this car before you tune it.')); else for (const p of PARTS) {
    const l = up[p.id] ?? 0, full = l >= LEVELS, need = PART_NEED[l], lock = !full && need > save.cleared, cost = full ? 0 : partPrice(c, l), d = el('div', 'part'); const a = el('span', 'txt'); a.append(el('strong', '', p.name), el('small', '', p.what)); const pips = el('span', 'pips'); for (let i = 0; i < LEVELS; i++) pips.append(el('i', i < l ? 'on' : PART_NEED[i] > save.cleared ? 'no' : '')); a.append(pips)
    const b = el('button', 'buy', full ? 'Maxed' : lock ? `Clear race ${need}` : yen(cost)); b.type = 'button'; b.id = 'buy-' + p.id; b.disabled = full || lock || cost > save.cash; b.onclick = () => { save.cash -= cost; up[p.id] = l + 1; keep(); chime(); paintGarage(); $('#buy-' + p.id)?.focus({ preventScroll: true }) }; d.append(el('b', 'jp', p.jp), a, b); box.append(d)
  } }
  if (tab === 'paint') { if (!own) box.append(el('p', 'note', 'Buy or win this car before you paint it.')); else for (const [title, list, key] of [['Paint', PAINTS, 'paint'], ['Underglow', GLOWS, 'glow']]) { box.append(el('h3', '', title)); const g = el('div', 'swatches'); list.forEach((p, i) => { const open = p.need <= save.cleared, b = el('button', 'sw' + (own[key] === i ? ' on' : '')); b.type = 'button'; b.disabled = !open; b.title = open ? p.name : `Clear race ${p.need}`; b.setAttribute('aria-label', open ? p.name : `${p.name}, clear race ${p.need} first`); b.style.background = p.c === 'rainbow' ? 'conic-gradient(#f05,#fb0,#3f6,#0cf,#84f,#f05)' : key === 'paint' ? `linear-gradient(135deg,${p.f},${p.c} 45%)` : p.c; if (!open) b.innerHTML = LOCK; b.onclick = () => { own[key] = i; keep(); kit.noise({ d: 0.25, v: 0.12, f: 5000, type: 'highpass' }); paintGarage() }; g.append(b) }); box.append(g) } }
  const b = $('#gbuy'), can = !own && !c.prize && c.need <= save.cleared; b.hidden = !can; b.textContent = `Buy for ${yen(c.price)}`; b.disabled = c.price > save.cash; b.onclick = () => { save.cash -= c.price; save.own[c.id] = { up: {}, paint: c.paint, glow: c.glow }; save.car = c.id; keep(); chime(); showCar = null; paintGarage() }
}
const chime = () => [0, 7, 12, 19].forEach((q, i) => kit.tone({ f: 392 * 2 ** (q / 12), d: 0.22, type: 'square', v: 0.1, at: i * 0.06 }))
function paintResult(o) {
  $('#result').style.setProperty('--a', theme.a); $('#result').style.setProperty('--b', theme.b); $('#rjp').textContent = o.win ? '優勝' : o.ok ? '突破' : '敗北'; $('#rplace').textContent = race.me.out ? 'Knocked out' : o.win && info.type === 'duel' ? 'You won the duel' : nth(race.place) + ' place'
  $('#rsub').textContent = o.ok ? (o.first ? (info.n + 1 === RACES.length ? 'That was the last name on the board. The Midnight League starts now, and it never ends.' : `${info.name} cleared. ${raceAt(info.n + 1).name} is open.`) : `${info.name} beaten again.`) : info.type === 'sprint' ? 'Top three opens the next race. Spend the prize money and go again.' : 'You need to win this one. Spend the prize money and go again.'
  $('#rmoney').replaceChildren(...[['Prize money', yen(o.prize)], ['Style bonus', yen(o.style)], ['Close calls', race.misses], ['Time', race.me.time ? clock(race.me.time) : '–'], ['Score', o.score.toLocaleString('en-US')]].map(([k, v]) => { const d = el('div'); d.append(el('dt', '', k), el('dd', '', v)); return d }))
  $('#rnews').replaceChildren(...o.news.map(([kind, id, a, b]) => { const d = el('li', kind); const j = el('b', 'jp', kind === 'paint' ? '' : kind === 'part' ? '改' : carById(id).jp); if (kind === 'paint') j.style.background = id === 'rainbow' ? 'conic-gradient(#f05,#fb0,#3f6,#0cf,#84f,#f05)' : id; const s = el('span'); s.append(el('strong', '', a), el('small', '', b)); d.append(j, s); return d }))
  $('#rnext').textContent = o.ok ? 'Next race' : 'Race again'; $('#rnext').onclick = () => go(() => startRace(o.ok ? Math.min(info.n + 1, save.cleared) : info.n)); $('#ragain').hidden = !o.ok; $('#rgar').classList.toggle('hint', affordable()); $('#rnext').focus({ preventScroll: true })
}
function paintSettings() { $('#sq').value = save.quality; $('#sm').checked = snd.on; $('#ss').checked = !kit.load('muted', false); $('#sc').checked = save.calm }
$('#start').onclick = () => go(() => startRace(chosen)); for (const b of document.querySelectorAll('[data-go]')) b.onclick = () => ({ garage: () => garage(), home: () => (mode === 'garage' ? home() : go(() => home(Math.min(save.cleared, info.n + (race.cleared() ? 1 : 0))))), settings: () => { paintSettings(); $('#settings').hidden = false } })[b.dataset.go]()
for (const b of document.querySelectorAll('#tabs button')) b.onclick = () => garage(b.dataset.t)
$('#ragain').onclick = () => go(() => startRace(info.n)); $('#resume').onclick = () => pause(false); $('#pq').onclick = () => { $('#pause').hidden = true; paused = false; go(() => home(info.n)) }; $('#pr').onclick = () => { $('#pause').hidden = true; paused = false; go(() => startRace(info.n)) }; $('#pbtn').onclick = () => pause(true)
$('#sdone').onclick = () => { $('#settings').hidden = true }; $('#sq').onchange = (e) => { save.quality = e.target.value; keep(); setQuality() }; $('#sm').onchange = () => snd.toggle(); $('#ss').onchange = () => kit.mute(); $('#sc').onchange = (e) => { save.calm = e.target.checked; keep() }

/* ---------- start ---------- */
window.game = { save, auto: false, get mode() { return mode }, frame, startRace, home, garage, views, pipe, U, setQuality, get camera() { return camera }, jump: (s) => { race.me.s = s }, city: () => city, count: (c) => (count = c) }
async function boot() {
  const say = (t, p) => { $('#bar i').style.width = p + '%'; $('#boot p').textContent = t; return new Promise((r) => setTimeout(r, 20)) }
  await say('Bending the neon tubes', 15)
  await Promise.all(['400 40px GameFont', '400 40px NeonTube', '700 40px Dash'].map((f) => document.fonts.load(f, '東京Aa').catch(() => {})))
  await say('Switching on the signs', 35)
  city = new City(paintSheet(renderer)); scene.add(city.root)
  await say('Tuning the cars', 55)
  wheels = copies(wheelGeo(), lit({ side: T.DoubleSide }), Array.from({ length: 32 }, () => ({ m: mat4(0, -99, 0), aPaint: col('#fff'), aGlow: col('#fff') })), { aPaint: 3, aGlow: 3 }); scene.add(wheels)
  for (const [k, n] of [['taxi', 14], ['kei', 14], ['van', 14], ['truck', 14], ['bus', 8]]) { traffic[k] = copies(trafficBody(k), lit({ side: T.DoubleSide }), Array.from({ length: n }, () => ({ m: mat4(0, -99, 0), aPaint: col('#fff'), aGlow: col('#fff') })), { aPaint: 3, aGlow: 3 }); traffic[k].count0 = n; traffic[k].material.uniforms.uBrake.value = 0.1; scene.add(traffic[k]) }
  trails = new Trails(8); sparks = new Sparks(); weather = new Weather(); scene.add(trails.mesh, sparks.mesh, weather.rain, weather.petals)
  await say('Laying the road', 78)
  setQuality(); chosen = Math.min(save.cleared, save.last ?? save.cleared); load(chosen); home(chosen)
  await say('Warming the engine', 95)
  frame(0.016); fade = 0; $('#boot').classList.add('gone'); setTimeout(() => $('#boot').remove(), 700); window.game.ready = true
  last = performance.now(); if (!window.manual) requestAnimationFrame(tick)
}
boot().catch((e) => { console.error(e); $('#boot p').textContent = 'This device could not start 3D graphics. Try another browser, or turn on hardware acceleration.' })
