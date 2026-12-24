import * as THREE from 'three'
import { Gfx } from './gfx.js'
import { makeNoise3D } from './glsl.js'
import { Baker } from './bake.js'
import { Sky, Stars } from './sky.js'
import { PlanetFactory } from './planet.js'
import { World, lit } from './world.js'
import { Tunnel, Motes } from './warp.js'
import { Ship, loadModels, BASIC, fixDesign, randomDesign } from './ship.js'
import { makeScape, rng, KINDS, KIND_NAME, blurb } from './scapes.js'
import { Audio } from './audio.js'
import { store, save } from './store.js'
import { UI } from './ui.js'

const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), clamp = (v, a, b) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t)
const ASK = new URLSearchParams(location.search).get('quality') // ?quality=low and so on, for testing
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches

// ---- how hard to work the graphics card ---------------------------------------------
const TIERS = {
  tiny: { dpr: 1, msaa: 0, min: .5, sky: 256, skySteps: 24, hero: 256, mid: 128, moon: 96, seg: 64, rocks: 500, puffs: 8, holeSteps: 56, stars: 2200, motes: 160, shadow: 512, lite: 1 },
  low: { dpr: 1.25, msaa: 2, min: .5, sky: 640, skySteps: 34, hero: 640, mid: 320, moon: 160, seg: 96, rocks: 900, puffs: 12, holeSteps: 70, stars: 3500, motes: 260, shadow: 1024, lite: 1 },
  medium: { dpr: 1.5, msaa: 4, min: .55, sky: 896, skySteps: 44, hero: 896, mid: 448, moon: 224, seg: 128, rocks: 1500, puffs: 18, holeSteps: 90, stars: 4500, motes: 360, shadow: 1024 },
  high: { dpr: 1.75, msaa: 4, min: .6, sky: 1152, skySteps: 56, hero: 1152, mid: 576, moon: 256, seg: 160, rocks: 2600, puffs: 30, holeSteps: 120, stars: 6000, motes: 480, shadow: 2048 },
  ultra: { dpr: 2, msaa: 4, min: .7, sky: 1536, skySteps: 72, hero: 1536, mid: 768, moon: 384, seg: 192, rocks: 4000, puffs: 44, holeSteps: 150, stars: 9000, motes: 640, shadow: 2048 },
}
const touch = matchMedia('(pointer: coarse)').matches
// on Auto: phones and tablets start at medium, computers at high, and either steps down if it cannot keep up
const AUTO = ['tiny', 'low', 'medium', 'high'], pickTier = drop => TIERS[ASK || store.set.quality] || TIERS[AUTO[Math.max(0, (touch ? (Math.min(screen.width, screen.height) < 370 ? 1 : 2) : 3) - drop)]]

class Game {
  constructor() {
    this.drop = 0; this.slow = 0; this.tier = pickTier(0)
    this.ui = new UI(this); this.audio = new Audio(); this.audio.volume(store.set.music, store.set.sfx)
    this.state = 'boot'; this.t = 0; this.jump = { on: false }; this.cruise = true; this.view = 0
    this.pos = V3(); this.q = new THREE.Quaternion(); this.vel = V3(); this.speed = 60; this.throttle = .45; this.rate = V3(); this.input = { x: 0, y: 0, r: 0, boost: false }; this.keys = new Set()
    this.camQ = new THREE.Quaternion(); this.orbit = { az: 0, el: 0, taz: 0, tel: 0, d: 1 }; this.shake = 0; this.flash = 0; this.fov = 58; this.bank = 0
    this.cam = new THREE.PerspectiveCamera(58, 1, 1, 4e5); this.last = 0; this.recent = []
    this.design = fixDesign(store.design || BASIC)
  }
  async boot() {
    const c = document.getElementById('view')
    try { this.gfx = new Gfx(c, this.tier) } catch (e) { this.ui.fail('This game needs WebGL 2, and this browser would not start it.', 'Try a current version of Chrome, Edge, Safari or Firefox, with hardware acceleration switched on.'); return }
    const r = this.gfx.r; if (r.capabilities.isWebGL2 === false || !r.extensions.has('EXT_color_buffer_float') && !r.extensions.has('EXT_color_buffer_half_float')) { this.ui.fail('This graphics card cannot draw high dynamic range images.', 'A newer phone or computer will be able to.'); return }
    c.addEventListener('webglcontextlost', e => { e.preventDefault(); this.ui.fail('The graphics card stopped responding.', 'Reload the page. If it happens again, choose a lower quality in Settings.') })
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap
    const tex = {}, L = new THREE.TextureLoader(), got = {}; const tick = (k, a, b) => { got[k] = a / (b || (k === 'ship' ? 6.05e6 : 3.75e6)); this.ui.progress(((got.ship || 0) * .6 + (got.props || 0) * .4) * .82) }
    const load = async f => { const t = await L.loadAsync(f); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t }
    try {
      const [a, b, h, k] = await Promise.all([loadModels('assets/ship.glb', (x, y) => tick('ship', x, y)), loadModels('assets/props.glb', (x, y) => tick('props', x, y)), load('assets/hull.webp'), load('assets/rock.jpg'), document.fonts?.load('700 40px Saira').catch(() => {})])
      this.parts = a; this.props = b; tex.hull = h; tex.rock = k
    } catch (e) { console.error(e); this.ui.fail('Some of the game did not download.', 'Check your connection and reload the page.'); return }
    this.tex = tex; this.noise = makeNoise3D(); lit.uN3.value = this.noise; this.ui.progress(.86)
    this.baker = new Baker(r); this.pm = new THREE.PMREMGenerator(r)
    this.applyTier(true)
    this.tunnel = new Tunnel(this.noise); this.tunnelScene = new THREE.Scene(); this.tunnelScene.add(this.tunnel.mesh)
    this.shipScene = new THREE.Scene(); this.sun = new THREE.DirectionalLight('#fff', 5); this.fill = new THREE.DirectionalLight('#fff', 0); this.fill2 = new THREE.DirectionalLight('#fff', 0)
    this.shadowSetup(); this.shipScene.add(this.sun, this.sun.target, this.fill, this.fill2)
    this.ship = new Ship(this.parts, tex).build(this.design); this.motes = new Motes(this.tier.motes); this.shipScene.add(this.ship.group, this.ship.trail.mesh, this.motes.mesh)
    this.addDock(); this.studio = this.softboxes()
    addEventListener('resize', () => this.resize()); this.resize(); this.bindInput()
    // first place: something with rings, so the opening shot earns its keep
    const q = new URLSearchParams(location.search), hot = this.restored
    const spec = makeScape(+(hot?.seed ?? q.get('seed') ?? 0) || (store.log.length ? Math.random() * 4e9 >>> 0 : 301), hot?.type || q.get('type') || (store.log.length ? undefined : 'ringed'))
    this.build(spec); let n = 0; const total = this.baker.jobs.length || 1
    await new Promise(done => { let k = 2, was = performance.now(); const step = () => { const t = performance.now(), gap = t - was; was = t; k = clamp(k * (gap < 24 ? 1.2 : gap > 42 ? .6 : 1), 1, 14); const m = Math.floor(k); this.baker.step(m); n += m; this.ui.progress(.86 + .12 * Math.min(1, n / (total + 10))); this.baker.busy ? requestAnimationFrame(step) : done() }; step() })
    await this.compile(); this.ui.progress(1)
    this.arriveAt(4200); this.speed = 900; this.setState('title'); this.log(spec)
    this.last = performance.now(); r.setAnimationLoop(t => this.frame(t)); window.ready = 1
  }
  applyTier(first) {
    if (!first) { const t = pickTier(this.drop); if (t === this.tier) return; this.tier = t; this.gfx.tier = t; this.gfx.scale = 1; this.gfx.W = 0; this.gfx.resize(); this.sky.rt.dispose(); this.shadowSetup() }
    const T = this.tier; this.sky = new Sky(this.noise, T); this.stars = new Stars(T.stars); this.factory = new PlanetFactory(this.noise, T); lit.uSky.value = this.sky.rt.texture
  }
  shadowSetup() { const s = this.sun; s.castShadow = true; s.shadow.map?.dispose(); s.shadow.map = null; s.shadow.mapSize.set(this.tier.shadow, this.tier.shadow); s.shadow.bias = -.0005; s.shadow.normalBias = .035; s.shadow.radius = 2 }
  addDock() {
    const w = new World(this.ctx()); w.S = { accent: '#8fd0ff' }; this.dock = w.built(['dock'], 1, ['#b9bec8', '#3a414e', '#ffab2e'], '#cfe6ff', 4); this.dock.g.visible = false; this.shipScene.add(this.dock.g); this.dock.g.children[0].receiveShadow = true
  }
  softboxes() { // a photographer's studio, reflected in the paint while the ship is in the hangar
    const s = new THREE.Scene(), box = (w, h, p, c, k) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(...p); m.lookAt(0, 0, 0); s.add(m) }
    s.background = new THREE.Color('#14161d'); box(14, 5, [0, 9, 1], '#fff', 9); box(4, 9, [-9, 2, -4], '#bcd2ff', 6); box(4, 9, [9, 1.5, -3], '#ffe2c4', 6); box(16, 2, [0, 1.5, 10], '#cfd8ff', 4); box(16, 1.2, [0, -1, -10], '#fff', 3); box(22, 22, [0, -9, 0], '#3a3f4c', .8)
    const t = this.pm.fromScene(s, .02).texture; s.traverse(o => { o.geometry?.dispose(); o.material?.dispose() }); return t
  }
  ctx() { return { props: this.props, parts: this.parts, tex: this.tex, factory: this.factory, noise: this.noise, tier: this.tier, cpuNoise } }
  setDesign(d, keep) { this.design = fixDesign(d); this.ship.build(this.design); this.ship.trail.reset(); if (!keep) { store.design = this.design; save() } this.fitShadow() }
  fitShadow() { const c = this.sun.shadow.camera, R = this.ship.radius * 1.15; Object.assign(c, { left: -R, right: R, top: R, bottom: -R, near: 1, far: 160 }); c.updateProjectionMatrix() }

  // ---- places ----
  build(S) {
    this.world?.dispose(); const w = this.world = new World(this.ctx()); this.spec = S
    const slices = this.tier.lite ? 8 : 6; this.sky.bake(this.baker, S.sky, slices)
    this.baker.push(() => { const old = this.env; this.env = this.pm.fromCubemap(this.sky.rt.texture); old?.dispose(); w.near.environment = this.shipScene.environment = this.env.texture; w.near.environmentIntensity = 1.35; this.shipScene.environmentIntensity = 2 })
    w.build(S, this.baker); w.far.add(this.sky.mesh, this.stars.mesh)
    this.baker.push(() => this.events = { next: 24, r: rng(S.seed + 777) })
    this.audio.mood(S.seed); this.targets = []; this.targetI = -1; this.seenHere = new Set()
  }
  async compile() { const r = this.gfx.r, w = this.world; r.setRenderTarget(this.gfx.rt); const warm = !this.kept && new World(this.ctx()); if (warm) { this.kept = new Map(); warm.S = { seed: 1 }; warm.herd('ray', 1, [1, 2], V3(), 1, 1, ''); warm.herd('whale', 1, [1, 2], V3(), 1, 1, ''); warm.near.environment = w.near.environment; warm.near.add(new THREE.DirectionalLight(), new THREE.DirectionalLight(), new THREE.DirectionalLight()) }
    try { await Promise.all([r.compileAsync(w.far, this.cam), r.compileAsync(w.near, this.cam), r.compileAsync(this.shipScene, this.cam), r.compileAsync(this.tunnelScene, this.cam), warm && r.compileAsync(warm.near, this.cam)]) } catch (e) { console.warn(e) } r.setRenderTarget(null)
    // hold on to one material per compiled shader, so later jumps never wait for the compiler again
    for (const s of [w.far, w.near, warm?.near]) s?.traverse(o => { const m = o.material; if (!m) return; const k = r.properties.get(m).currentProgram?.cacheKey; if (k && !this.kept.has(k)) { this.kept.set(k, m); m.dispose = () => {} } }); warm && warm.dispose()
  }
  arriveAt(dist) {
    this.pos.set(0, 0, dist); this.q.identity(); this.camQ.identity(); this.vel.set(0, 0, -1); this.rate.set(0, 0, 0); this.ship.trail.reset()
    const w = this.world; this.targets = [...w.planets.filter(p => !p.hidden).map((p, i) => ({ name: p.spec.name, sub: KIND_NAME[p.spec.kind], pos: p.group.position, r: p.r, note: blurb(p.spec), big: !i })), ...(w.pois || []).map(p => ({ name: p.name, sub: '', pos: p.pos, r: p.r, note: p.note, poi: 1 }))]
    this.relightShip(); this.ui.place(this.spec); this.ui.markers(this.targets)
  }
  relightShip() { const w = this.world, [A, B, C] = w.L; this.sun.color.copy(A.color); this.sun.intensity = A.intensity; this.sunDir = w.sunDir; const two = B.intensity > 0; const F = two ? B : C; this.fill.color.copy(F.color); this.fill.intensity = F.intensity; this.fill.position.copy(F.position); this.fitShadow() }
  log(S) { store.log = [{ seed: S.seed, type: S.type, name: S.name, label: S.label, t: Date.now(), fav: store.log.find(l => l.seed === S.seed)?.fav }, ...store.log.filter(l => l.seed !== S.seed)].filter((l, i) => i < 60 || l.fav); this.recent = [S.type, ...this.recent].slice(0, 7); save(); this.ui.log?.() }
  candidates() { if (!this.next) { const out = [], bad = new Set(this.recent); while (out.length < 3) { const s = makeScape(Math.random() * 4294967295 >>> 0); if (bad.has(s.type)) continue; bad.add(s.type); out.push(s) } this.next = out } return this.next }

  // ---- hyperspace ----
  startJump(S) {
    if (this.jump.on || !['fly', 'title'].includes(this.state)) return; S ||= this.candidates()[0]; this.next = null
    this.jump = { on: true, ph: 'charge', t: 0, S, from: this.spec }; this.audio.charge(); this.tunnel.colors(this.spec.sky, S.sky); this.ui.jumping(S, true)
  }
  stepJump(dt) {
    const J = this.jump, S = this.stars.mat.uniforms, T = this.tunnel.mat.uniforms; J.t += dt; this.steer(0, 0, 0)
    if (J.ph === 'charge') { const k = clamp(J.t / 1.9, 0, 1); S.uStretch.value = k * k * k * .7; this.shake = Math.max(this.shake, k * k * .5); this.speed = lerp(this.speed, 160 + k * k * 900, dt * 4); if (k >= 1) { J.ph = 'open'; J.t = 0; this.flash = reduced ? .2 : .55; this.audio.punch(); this.tunnel.mesh.visible = true; this.world.far.add(this.tunnel.mesh) } }
    else if (J.ph === 'open') { const k = clamp(J.t / .6, 0, 1); this.speed = lerp(this.speed, 52000, dt * 5); S.uStretch.value = .7 + k * 3; T.uMix.value = ease(k); T.uK.value = 0; if (k >= 1) { J.ph = 'tunnel'; J.t = 0; this.tunnelScene.add(this.tunnel.mesh); this.applyTier(); this.build(J.S); J.total = this.baker.jobs.length; J.n = 2; this.ship.trail.reset() } }
    else if (J.ph === 'tunnel') {
      T.uMix.value = 1; T.uK.value = ease(clamp(J.t / 3.6, 0, 1)); this.speed = 52000; this.pos.set(0, 0, 0); this.shake = Math.max(this.shake, .12)
      // paint the next place in slices, as fast as this device can take it
      if (this.baker.busy) { J.n = clamp(J.n * (dt < .021 ? 1.12 : dt > .034 ? .7 : 1), 1, 16); this.baker.step(Math.floor(J.n)) }
      else if (!J.comp) { J.comp = 1; this.compile().then(() => { J.comp = 2 }) }
      else if (J.comp === 2 && J.t > (reduced ? 2.5 : 4.2)) { J.ph = 'exit'; J.t = 0; this.flash = reduced ? .2 : .6; this.audio.arrive(); this.world.far.add(this.tunnel.mesh); this.arriveAt(16500); this.speed = 52000; store.jumps++; this.log(J.S); this.shake = 1 }
    }
    else if (J.ph === 'exit') { const k = clamp(J.t / .5, 0, 1); T.uMix.value = 1 - ease(k); if (k >= 1) this.tunnel.mesh.visible = false; S.uStretch.value = 3.6 * Math.exp(-J.t * 3.4); this.speed = 70 + 52000 * Math.exp(-J.t * 3.12); if (J.t > 2.6) { S.uStretch.value = 0; J.on = false; this.hopT = this.t; this.ui.jumping(null, false) } }
    T.uT.value += dt * (J.ph === 'exit' ? .4 : 1); const f = V3(0, 0, -1).applyQuaternion(this.q); T.uAx.value.copy(f); T.uX.value.set(1, 0, 0).applyQuaternion(this.q); T.uY.value.set(0, 1, 0).applyQuaternion(this.q)
  }

  // ---- things that happen while you are out there ----
  stepEvents(dt) {
    const E = this.events; if (!E || this.state === 'hangar' || this.jump.on) return; const F = this.sky.mat.uniforms.uFlash
    F.value *= Math.exp(-dt * (this.spec.mood === 'storm' ? 5 : 1.1)); if (this.spec.mood === 'storm' && !reduced && E.r() < dt * .28) { F.value = E.r.r(.12, .35); this.sky.mat.uniforms.uFlashDir.value.set(...E.r.dir()) }
    if ((E.next -= dt) > 0) return; E.next = E.r.r(26, 48)
    const w = this.world, ahead = V3(0, 0, -1).applyQuaternion(this.q), at = this.pos.clone().addScaledVector(ahead, 700).add(V3(...E.r.dir()).multiplyScalar(220)); w.herds = (w.herds || []).filter(h => { if (h.pos.distanceTo(this.pos) > 5000) { h.dispose(); w.items.splice(w.items.indexOf(h), 1); return false } return true })
    const kind = E.r.weighted({ ray: w.herds.length < 2 ? 3 : 0, whale: w.herds.length < 2 ? 2 : 0, nova: 1.4 })
    if (kind === 'nova') { this.sky.mat.uniforms.uFlashDir.value.copy(ahead).add(V3(...E.r.dir()).multiplyScalar(.5)).normalize(); F.value = reduced ? .1 : .5; this.ui.toast('A star just went out', 'That light left it a very long time ago.') }
    else { const h = kind === 'ray' ? w.herd('ray', 5 + E.r.i(7), [6, 14], at, 90, 38, 'Void rays') : w.herd('whale', 2 + E.r.i(3), [12, 34], at, 220, 28, 'Star whales'); w.herds.push(h); this.targets.push({ name: h.poi.name, sub: '', pos: h.pos, r: h.poi.r, note: '', poi: 1, live: h }); this.ui.markers(this.targets); this.ui.toast(kind === 'ray' ? 'Void rays' : 'Star whales', kind === 'ray' ? 'They like the warmth of the engines.' : 'Give them room. They will come to you.') }
  }
  discover(dt) {
    if (this.jump.on || this.state !== 'fly') return; const f = V3(0, 0, -1).applyQuaternion(this.camQ)
    for (const T of this.targets) { if (T.done) continue; const v = T.pos.clone().sub(this.pos), d = v.length(); if (d < T.r * 3.4 + 700 && v.divideScalar(d).dot(f) > .6) { T.look = (T.look || 0) + dt; if (T.look > 1.4) { T.done = 1; const key = this.spec.seed + ':' + T.name; if (!store.found.includes(key)) { store.found.push(key); if (store.found.length > 4000) store.found.shift(); save(); this.audio.found(); this.ui.toast(T.name, [T.sub, T.note].filter(Boolean).join('. ').replace('..', '.') || 'Added to your logbook.', store.found.length) } } } }
  }

  // ---- flying ----
  steer(x, y, r) { this.sx = x; this.sy = y; this.sr = r }
  autopilot(dt) {
    const T = this.targets; if (!T.length) return this.steer(0, 0, 0)
    if (this.targetI < 0 || this.legT > this.legMax || !T[this.targetI]) { let i = this.goto ?? -1; this.goto = null; if (i < 0) { const near = T.map((t, i) => [i, t.pos.distanceTo(this.pos) - t.r * 1.5]).filter(([i]) => i !== this.targetI && !T[i].flown).sort((a, b) => a[1] - b[1]); i = near[0]?.[0] ?? Math.floor(Math.random() * T.length); if (!near.length) T.forEach(t => t.flown = 0) } this.targetI = i; T[i].flown = 1; this.legT = 0; this.legMax = 48; const s = V3().crossVectors(T[i].pos.clone().sub(this.pos), V3(0, 1, 0)).normalize(); const sun = this.world.sunDir; if (s.dot(sun) < 0) s.negate(); this.pass = s.multiplyScalar(1).add(V3(0, .28, 0)).normalize(); this.legs = (this.legs || 0) + 1 }
    this.legT += dt; const t = T[this.targetI], goal = t.pos.clone().addScaledVector(this.pass, t.r * (t.big ? 1.42 : 1.7) + 60), v = goal.sub(this.pos), d = v.length(); if (d < t.r * .5 + 140) this.legT = 1e9
    v.applyQuaternion(this.q.clone().invert()).normalize(); const yaw = Math.atan2(-v.x, -v.z), pit = Math.asin(clamp(v.y, -1, 1)); this.steer(clamp(-yaw * 1.1, -1, 1) * .5, clamp(pit * 1.3, -1, 1) * .45, 0)
  }
  stepFlight(dt) {
    const I = this.input, k = this.keys, h = (a, ...b) => b.some(c => k.has(c)) ? a : 0
    if (!this.jump.on) {
      if (this.cruise) this.autopilot(dt)
      else { const inv = store.set.invert ? -1 : 1; this.steer(clamp(I.x + h(1, 'KeyD', 'ArrowRight') - h(1, 'KeyA', 'ArrowLeft'), -1, 1), clamp(I.y + h(1, 'KeyW', 'ArrowUp') - h(1, 'KeyS', 'ArrowDown'), -1, 1) * inv, h(1, 'KeyE') - h(1, 'KeyQ')); this.throttle = clamp(this.throttle + (h(1, 'KeyR', 'Equal') - h(1, 'KeyF', 'Minus')) * dt * .6, .08, 1) }
    }
    const boost = !this.jump.on && (I.boost || k.has('Space') || k.has('ShiftLeft') || k.has('ShiftRight')); this.boosting = boost
    const push = V3(), near = this.jump.on ? 1e9 : this.world.avoid(this.pos, push); this.nearD = near
    if (!this.jump.on || this.jump.ph === 'exit') {
      const open = clamp(near / 2600, .55, 4.5), gate = this.kick || 0; this.kick = gate * Math.exp(-dt * .45)
      let want = this.cruise ? clamp(near * .15, 62, 1500) * (boost ? 2.4 : 1) : (30 + this.throttle * 190 * open) * (boost ? 5 : 1); want *= 1 + gate * 4
      if (!this.jump.on) this.speed += (want - this.speed) * (1 - Math.exp(-dt * (want > this.speed ? 1.1 : 1.7)))
    }
    const a = 1 - Math.exp(-dt * 3.6), lim = this.cruise ? .5 : 1; this.rate.x += (this.sy * .95 * lim - this.rate.x) * a; this.rate.y += (-this.sx * .95 * lim - this.rate.y) * a; this.rate.z += (-this.sr * 1.7 - this.rate.z) * a
    const e = new THREE.Quaternion().setFromEuler(new THREE.Euler(this.rate.x * dt, this.rate.y * dt, this.rate.z * dt, 'YXZ')); this.q.multiply(e)
    // settle the wings level when nobody is rolling
    const f = V3(0, 0, -1).applyQuaternion(this.q), up = V3(0, 1, 0).applyQuaternion(this.q), right = V3(1, 0, 0).applyQuaternion(this.q)
    if (!this.sr && Math.abs(f.y) < .93) { const roll = Math.asin(clamp(right.y, -1, 1)) + (up.y < 0 ? Math.sign(right.y || 1) * 1.2 : 0); this.q.multiply(new THREE.Quaternion().setFromAxisAngle(V3(0, 0, 1), -roll * dt * .9 * (1 - Math.abs(f.y)))) }
    if (push.lengthSq() > 1e-6) { // slide around things rather than into them
      const s = Math.min(1.5, push.length()); const dir = f.clone().addScaledVector(push.normalize(), s * dt * 1.8).normalize(); this.q.premultiply(new THREE.Quaternion().setFromUnitVectors(f, dir)); this.pos.addScaledVector(push, s * Math.max(24, this.speed * .75) * dt); if (near < 0 && this.t - (this.bumpT || 0) > .5) { this.bumpT = this.t; this.shake = .5; this.audio.bump() } }
    this.q.normalize(); const F = V3(0, 0, -1).applyQuaternion(this.q); this.vel.copy(F).multiplyScalar(this.speed); if (this.jump.ph !== 'tunnel' || !this.jump.on) this.pos.addScaledVector(this.vel, dt)
    this.bank += ((-this.rate.y * -.75) - this.bank) * (1 - Math.exp(-dt * 3)); this.ship.group.position.copy(this.pos); this.ship.group.quaternion.copy(this.q).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(this.rate.x * .16, this.rate.y * .14, this.bank * 1.05)))
    const bob = V3(Math.sin(this.t * .7) * .12, Math.sin(this.t * .93) * .16, 0).applyQuaternion(this.q); this.ship.group.position.add(bob)
    // through the gate
    const G = this.world.gate; if (G && !this.jump.on) { const p = this.pos.clone().sub(G.g.position), side = Math.sign(p.dot(G.n)); if (G.side && side !== G.side && p.length() < G.R) { this.kick = 1; G.film.uniforms.uHit.value = 1; this.shake = .5; this.audio.gate(); this.ui.toast('Gate slip', 'Hold on. It gives you a push.') } G.side = side }
  }
  stepCamera(dt) {
    const c = this.cam, s = this.ship, R = s.radius, asp = c.aspect, fit = Math.max(1, 1.05 / asp), O = this.orbit; let fov = 58
    O.az += (O.taz - O.az) * (1 - Math.exp(-dt * 7)); O.el += (O.tel - O.el) * (1 - Math.exp(-dt * 7))
    if (this.state === 'hangar') {
      const d = R * 2.75 * O.d * this.ui.room + 1, q = new THREE.Quaternion().setFromEuler(new THREE.Euler(-O.el, O.az, 0, 'YXZ')), ctr = s.center.clone().applyQuaternion(s.group.quaternion).add(s.group.position)
      const p = V3(0, 0, d).applyQuaternion(q).add(ctr); const k = this.hangT < 1 ? 1 - Math.exp(-dt * 5) : 1; this.hangT += dt * .8; c.position.lerp(p, k); c.quaternion.slerp(q, k); fov = 34
      this.fov += (fov - this.fov) * (1 - Math.exp(-dt * 5)); this.sun.intensity = 2.5
    } else {
      this.camQ.slerp(this.q, 1 - Math.exp(-dt * (this.jump.on ? 9 : 4.6)))
      const free = this.cruise || this.state === 'photo'; if (!free) { O.taz *= Math.exp(-dt * 3); O.tel *= Math.exp(-dt * 3) }
      // on cruise the camera wanders round the ship by itself until you take hold of it
      const idle = this.cruise && this.state !== 'photo' && !this.jump.on && this.t - (this.dragT || -9) > 5; const w = this.wander = (this.wander || 0) + ((idle ? 1 : 0) - (this.wander || 0)) * (1 - Math.exp(-dt * .5)); if (idle) { O.taz *= Math.exp(-dt * .4); O.tel *= Math.exp(-dt * .4) }
      // ...drifting round to face whatever looks biggest from here
      let best = 0, sub = null; for (const T of this.targets) { const s = T.r / Math.max(T.r, T.pos.distanceTo(this.pos)) * (T.live ? 3 : 1); if (s > best) { best = s; sub = T } }
      const Z = this.look ||= { a: 0, e: 0 }; if (sub) { const l = sub.pos.clone().sub(this.pos).applyQuaternion(this.q.clone().invert()).normalize(), k = 1 - Math.exp(-dt * .55); Z.a += (clamp(Math.atan2(-l.x, -l.z), -2.3, 2.3) * .66 - Z.a) * k; Z.e += (clamp(-Math.asin(clamp(l.y, -1, 1)) * .5, -.4, .4) - Z.e) * k }
      const az = O.az + w * (Z.a + Math.sin(this.t * .071 + .6) * .3 + Math.sin(this.t * .043 + 1) * .16), el = O.el + w * (Z.e + .06 + Math.sin(this.t * .057) * .12), v = this.cruise ? 0 : this.view, D = [2.25, 1.6, 4.2, 0][v] * (this.jump.on ? .72 : 1), sp = clamp(this.speed / 1500, 0, 1)
      const q = this.camQ.clone().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(-el, az, 0, 'YXZ')))
      if (v === 3 && this.state !== 'photo') { c.position.copy(this.pos).add(V3(0, s.box.max.y * .6, s.box.min.z - .5).applyQuaternion(this.q)); c.quaternion.copy(this.camQ).slerp(this.q, .8); fov = 72 + sp * 14 }
      else { const d = (R * D + 4) * fit * O.d * (1 + sp * .16), h = R * .42 * (1 - Math.min(1, Math.abs(el) * 1.4)); const up = V3(0, h, d).applyQuaternion(q); c.position.copy(this.pos).add(up); c.quaternion.copy(q).multiply(new THREE.Quaternion().setFromAxisAngle(V3(1, 0, 0), -h / d * .35)); fov = 58 + sp * 12 + (this.boosting ? 5 : 0) }
      const J = this.jump; if (J.on) fov = J.ph === 'charge' ? 58 - 10 * ease(clamp(J.t / 1.8, 0, 1)) : J.ph === 'open' ? 90 : J.ph === 'tunnel' ? 76 + 4 * Math.sin(this.t * .9) : lerp(86, 58, ease(clamp(J.t / 2.4, 0, 1)))
      if (this.state === 'photo') fov = this.photoFov || 58
      this.fov += (fov - this.fov) * (1 - Math.exp(-dt * (J.on ? 7 : 2.6)))
    }
    this.shake *= Math.exp(-dt * 3.2); if (this.shake > .004 && !reduced) { const k = this.shake * .02, t = this.t * 38; c.quaternion.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.sin(t * 1.1) * k, Math.sin(t * 1.37 + 2) * k, Math.sin(t * .9 + 4) * k * .7))) }
    c.fov = asp < 1 && this.state !== 'photo' ? Math.min(100, this.fov * (1 + (1 - asp) * .28)) : this.fov; c.updateProjectionMatrix(); c.updateMatrixWorld()
  }

  frame(now) {
    const raw = (now - this.last) / 1000; this.last = now; if (document.hidden) return; const dt = clamp(raw, .001, .05), G = this.gfx; G.adapt(raw)
    // still struggling at the softest picture: use a lighter set of details from the next jump on
    if (!this.jump.on && raw < .25) { this.slow = G.scale <= G.tier.min + .01 && G.ft > 27 ? this.slow + raw : 0; if (this.slow > 5 && this.drop < 3) { this.drop++; this.slow = -1e3 } }
    this.tick(dt)
  }
  tick(dt, draw = true) {
    this.realT = (this.realT || 0) + dt; const frozen = this.state === 'photo' && this.freeze; const h = frozen ? 0 : dt; this.t += h
    this.pad()
    if (this.jump.on) this.stepJump(dt)
    if (this.state !== 'hangar' && !frozen) { this.stepFlight(dt); this.discover(dt); this.stepEvents(dt); if (this.cruise && this.state === 'fly' && store.set.autojump && !this.jump.on && this.t - (this.hopT || 0) > 95) this.startJump() }
    else if (this.state === 'hangar') { const g = this.ship.group; g.quaternion.slerp(new THREE.Quaternion(), 1 - Math.exp(-dt * 3)); g.position.copy(this.pos); this.dock.g.position.copy(this.pos).add(V3(0, this.ship.box.min.y - .55, 0)); const k = Math.max(.7, Math.hypot(this.ship.size.x, this.ship.size.z) / 15); this.dock.g.scale.setScalar(k); this.dock.g.rotateY(dt * .03) }
    const J = this.jump, pow = J.on ? 1 : this.state === 'hangar' ? .12 : clamp(.2 + this.speed / 420, 0, 1), bst = J.on ? 1 : this.boosting ? .8 : clamp((this.speed - 500) / 1400, 0, .6) + (this.kick || 0) * .5
    this.ship.update(dt, this.t, pow, bst); this.stepCamera(dt)
    const c = this.cam, w = this.world, tunnel = J.on && J.ph === 'tunnel'; if (!tunnel) w.update(h, this.t, c.position)
    this.ship.trailUpdate(h, this.state === 'hangar' ? 0 : this.speed)
    // lights on the ship
    const S = this.sun; if (tunnel) { const p = .75 + .25 * Math.sin(this.t * 9) * Math.sin(this.t * 5.3); S.color.set(J.S.sky.cB).lerp(new THREE.Color('#fff'), .35); S.intensity = 5 * p; S.position.copy(this.pos).add(V3(3, 14, -40).applyQuaternion(this.q)) } else { if (this.state !== 'hangar') { S.color.copy(w.L[0].color); let e = 1; for (const p of w.planets) { const v = p.group.position.clone().sub(this.pos), a = v.dot(w.sunDir); if (a > 0) e *= clamp((v.addScaledVector(w.sunDir, -a).length() / p.r - .97) / .06, 0, 1) } S.intensity = w.L[0].intensity * e } S.position.copy(this.pos).addScaledVector(w.sunDir, 80) }
    S.target.position.copy(this.pos); if (this.state === 'hangar') { this.fill2.position.copy(c.position).sub(this.pos).add(V3(0, 12, 0).applyQuaternion(c.quaternion)).add(this.pos); this.fill2.intensity = .9; this.fill2.target = S.target } else this.fill2.intensity = 0
    this.audio.engine(this.state === 'hangar' ? .02 : pow * .6, bst)
    // sky, streaks, sunlight in the lens
    const sk = this.sky.mat.uniforms, st = this.stars.mat.uniforms, P = this.gfx.post.uniforms; sk.uTime.value = this.t; st.uTime.value = this.t % 1000; st.uRes.value.set(this.gfx.W, this.gfx.H); st.uDir.value.copy(this.vel).normalize(); if (!J.on) st.uStretch.value = this.cruise ? 0 : clamp((this.speed - 1500) / 30000, 0, .05); st.uTint.value.set(this.spec.accent)
    const m = this.motes.mat.uniforms; m.uRes.value.copy(st.uRes.value); m.uVel.value.copy(this.vel).multiplyScalar(this.state === 'hangar' ? 0 : -.016); this.motes.mesh.visible = !(J.on && J.ph !== 'charge') && this.speed < 9000; m.uA.value = .3 + clamp(this.speed / 400, 0, 1.3)
    let vis = 0; if (!tunnel) { const s = w.suns[0], v = s.group.position.clone().sub(c.position), d = v.length(), n = v.clone().divideScalar(d); vis = 1; for (const p of [...w.planets.map(p => ({ q: p.group.position, r: p.r })), ...(w.hole ? [{ q: w.hole.pos, r: w.hole.r * 3 }] : [])]) { const o = p.q.clone().sub(c.position), a = o.dot(n); if (a > 0 && a < d) vis *= clamp((o.addScaledVector(n, -a).length() / p.r - .985) / .04, 0, 1) } const pr = s.group.position.clone().project(c), off = Math.max(Math.abs(pr.x), Math.abs(pr.y)); const infront = n.dot(V3(0, 0, -1).applyQuaternion(c.quaternion)) > 0; vis *= infront ? clamp((1.35 - off) / .4, 0, 1) : 0; P.sun.value.set(pr.x * .5 + .5, pr.y * .5 + .5); P.sunCol.value.setRGB(...this.spec.suns[0].light.map(v => v / 2.05)) }
    const k6 = 1 - Math.exp(-dt * 8); P.rays.value += (vis * .34 - P.rays.value) * k6; P.flare.value += (vis * .75 - P.flare.value) * k6; this.flash *= Math.exp(-dt * 3.4); P.fade.value = this.flash < .004 ? 0 : this.flash; P.fadeCol.value.set(J.S?.accent || '#fff').lerp(new THREE.Color('#fff'), .7)
    P.blur.value = J.on ? (J.ph === 'charge' ? clamp(J.t / 1.9, 0, 1) ** 3 * .16 : J.ph === 'tunnel' ? .1 : .24 * Math.exp(-J.t * 1.2)) : this.cruise ? 0 : clamp((this.speed - 700) / 9000, 0, .06); if (reduced) P.blur.value *= .3
    P.ab.value = .004 + (J.on ? .03 : 0); P.exposure.value = 1.02
    this.ui.frame(dt)
    if (draw) this.gfx.render(tunnel ? [this.tunnelScene, this.shipScene] : [w.far, w.near, this.shipScene], c, this.t)
  }

  // ---- modes ----
  setState(s) {
    const was = this.state; if (this.jump.on && s === 'hangar') return; this.state = s; document.body.dataset.state = s; this.orbit.d = 1
    const hang = s === 'hangar'; if (this.dock) this.dock.g.visible = hang; this.shipScene.environment = hang ? this.studio : this.env.texture; this.shipScene.environmentIntensity = hang ? 1 : 2; this.ship.plume.visible = true; this.ship.trail.mesh.visible = !hang && this.design.trail !== 'none'
    for (const f of [this.world?.rocks, this.world?.ringField]) if (f) f.mat.uniforms.uNear.value = hang ? 90 : 0
    if (hang) { this.hangT = 0; Object.assign(this.orbit, { taz: 2.5, tel: .28, az: 1.6, el: .6 }); this.speed = 0; this.vel.set(0, 0, 0) } else if (was === 'hangar') { Object.assign(this.orbit, { taz: 0, tel: 0, az: 0, el: 0 }); this.q.identity(); this.camQ.identity(); this.speed = 40; this.ship.trail.reset(); this.relightShip() }
    if (s === 'photo') { this.photoFov = 58; this.freeze = true } if (was === 'photo') { this.freeze = false; this.orbit.taz = this.orbit.tel = 0 }
    if (s === 'fly' && was !== 'photo') this.hopT = this.t
    this.ui.state(s, was); this.resize()
  }
  setCruise(v, i) { this.cruise = v; if (i != null) { this.goto = i; this.targetI = -1 } if (v) this.hopT = this.t; this.targetI = -1; this.orbit.taz = this.orbit.tel = 0; this.ui.cruise(v) }
  resize() {
    if (!this.gfx) return; this.gfx.resize(); const w = innerWidth, h = innerHeight; this.cam.aspect = w / h; const [ox, oy] = this.ui.offset(); if (ox || oy) this.cam.setViewOffset(w, h, ox, oy, w, h); else this.cam.clearViewOffset(); this.cam.updateProjectionMatrix()
  }
  bindInput() {
    const c = this.gfx.r.domElement, I = this.input; const P = new Map(); let pinch = 0
    c.addEventListener('pointerdown', e => { this.audio.start(); document.activeElement?.blur?.(); P.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY }); try { c.setPointerCapture(e.pointerId) } catch {} })
    c.addEventListener('pointermove', e => {
      const p = P.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY
      if (P.size === 2) { const [a, b] = [...P.values()], d = Math.hypot(a.x - b.x, a.y - b.y); if (pinch) this.orbit.d = clamp(this.orbit.d * pinch / d, .45, 2.6); pinch = d; return }
      if (this.state === 'fly' && !this.cruise) { const k = Math.min(innerWidth, innerHeight) * .2, x = clamp((p.x - p.x0) / k, -1, 1), y = clamp((p.y - p.y0) / k, -1, 1); I.x = Math.sign(x) * Math.abs(x) ** 1.4; I.y = -Math.sign(y) * Math.abs(y) ** 1.4; this.ui.stick(p.x0, p.y0, x * k * .5, y * k * .5) }
      else { this.dragT = this.t; const s = 4.2 / Math.min(innerWidth, innerHeight); this.orbit.taz -= dx * s; this.orbit.tel = clamp(this.orbit.tel + dy * s, -1.35, 1.35) }
    })
    const up = e => { P.delete(e.pointerId); pinch = 0; if (!P.size) { I.x = I.y = 0; this.ui.stick() } }; c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up)
    c.addEventListener('wheel', e => { e.preventDefault(); if (this.state === 'fly' && !this.cruise) this.throttle = clamp(this.throttle - Math.sign(e.deltaY) * .06, .08, 1); else this.orbit.d = clamp(this.orbit.d * (1 + Math.sign(e.deltaY) * .08), .45, 2.6) }, { passive: false })
    const typing = () => /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || '') && document.activeElement.type !== 'range'
    addEventListener('keydown', e => {
      if (typing() || e.ctrlKey || e.metaKey || e.altKey) return; const steer = ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyQ', 'KeyE', 'KeyR', 'KeyF', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'ShiftLeft', 'ShiftRight']
      if (this.state === 'fly' && steer.includes(e.code) && !this.ui.sheet) { if (document.activeElement?.tagName === 'BUTTON') document.activeElement.blur(); e.preventDefault(); this.keys.add(e.code); if (this.cruise && !/Space|Shift/.test(e.code)) this.setCruise(false); this.audio.start() }
      if (e.repeat) return
      if (e.code === 'Escape') this.ui.back()
      if (this.state === 'fly' && !this.ui.sheet) { if (e.code === 'KeyJ') this.startJump(); if (e.code === 'KeyC') this.nextView(); if (e.code === 'KeyV') this.setCruise(!this.cruise); if (e.code === 'KeyH') this.setState('hangar'); if (e.code === 'KeyP') this.setState('photo'); if (e.code === 'KeyM') this.ui.open('chart') } else if (this.state === 'photo' && e.code === 'KeyP') this.setState('fly')
    })
    addEventListener('keyup', e => this.keys.delete(e.code)); addEventListener('blur', () => { this.keys.clear(); I.boost = false }); document.addEventListener('visibilitychange', () => { this.last = performance.now(); if (this.audio.on) document.hidden ? this.audio.ctx.suspend() : this.audio.ctx.resume() })
  }
  pad() { const g = navigator.getGamepads?.()[0]; if (!g || this.state !== 'fly') return; const dz = v => Math.abs(v) < .14 ? 0 : v; const x = dz(g.axes[0] || 0), y = dz(g.axes[1] || 0); if ((x || y) && this.cruise) this.setCruise(false); if (x || y || this.padOn) { this.input.x = x; this.input.y = -y; this.padOn = !!(x || y) } const b = i => !!g.buttons[i]?.pressed; const now = [b(0), b(2), b(3)]; const old = this.padB || []; if (now[0] !== old[0]) this.input.boost = now[0]; if (now[1] && !old[1]) this.startJump(); if (now[2] && !old[2]) this.nextView(); this.padB = now }
  nextView() { if (this.cruise) { this.setCruise(false) } this.view = (this.view + 1) % 4; this.ship.group.visible = this.view !== 3; this.ui.hint(['Chase view', 'Close view', 'Wide view', 'Nose view'][this.view]) }
  async snap() {
    const g = this.gfx, was = [g.scale, g.tier, g.auto]; g.auto = false; g.tier = { ...g.tier, dpr: 3 }; g.scale = Math.min(3840 / Math.max(innerWidth, innerHeight), touch ? 2.6 : 2) / Math.min(3, devicePixelRatio || 1); g.resize(); this.tick(1e-5); const blob = await new Promise(r => g.r.domElement.toBlob(r, 'image/jpeg', .94)); [g.scale, g.tier, g.auto] = was; g.resize(); this.audio.snap(); return blob
  }
}
// small CPU value noise for deciding where the rocks go
const hash = (x, y, z) => { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 2147483647 - 1274126177); h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296 }
function cpuNoise(x, y, z) { let s = 0, a = .6; for (let o = 0; o < 3; o++) { const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z), f = ease(x - X), g = ease(y - Y), h = ease(z - Z); const L = (a, b, t) => a + (b - a) * t; s += a * (L(L(L(hash(X, Y, Z), hash(X + 1, Y, Z), f), L(hash(X, Y + 1, Z), hash(X + 1, Y + 1, Z), f), g), L(L(hash(X, Y, Z + 1), hash(X + 1, Y, Z + 1), f), L(hash(X, Y + 1, Z + 1), hash(X + 1, Y + 1, Z + 1), f), g), h) - .5); x = x * 2.1 + 7; y = y * 2.1 + 3; z = z * 2.1 + 5; a *= .5 } return s }

const game = window.game = new Game()
const start = d => { if (d?.seed) game.restored = d; if (d?.design) game.design = fixDesign(d.design); game.boot() }
window.claude?.hot?.snapshot?.(() => game.spec ? { seed: game.spec.seed, type: game.spec.type, design: game.design } : {})
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data)
export { game, randomDesign, KINDS }
