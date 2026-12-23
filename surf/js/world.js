// One break, fully assembled: simulation of wave and water, scenery, life, rider, and the frame itself.
import { Gfx, SH, THREE } from './gfx.js';
import { OceanFFT } from './fft.js';
import { Water } from './water.js';
import { Sky } from './sky.js';
import { Post } from './post.js';
import { Spray, Wake } from './spray.js';
import { makeSpray, makeFoam, makeCaustics } from './synth.js';
import { WaveField } from './wavefield.js';
import { Terrain, Reef } from './terrain.js';
import { Props, Weather, mistBanks } from './props.js';
import { Life, Garden } from './life.js';
import { Rider, RIDERS, loadBody, tagged } from './surfer.js';
import { makeBoard, PAINT } from './board.js';
import { Surfer, BOARDS } from './physics.js';
import { U, stageToQ } from './waveprofile.js';
import { clamp, damp, lerp, smooth } from './util.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), base = 'assets/';

export class World {
  constructor(canvas, tier) {
    const g = this.gfx = new Gfx(canvas, tier); this.post = new Post(g); g.onresize = () => this.post.resize();
    SH.uFoamTex.value = makeFoam(g, tier === 'low' ? 512 : 1024); SH.uCaustic.value = makeCaustics(g); this.sprayTex = makeSpray(g);
    this.sky = new Sky(g); this.scene = new THREE.Scene(); this.scene.add(this.sky.mesh); this.scene.matrixWorldAutoUpdate = true;
    const L = this.sun = new THREE.DirectionalLight(0xffffff, 1); L.castShadow = true; L.shadow.mapSize.set(g.tier.shadow, g.tier.shadow); Object.assign(L.shadow.camera, { left: -2.6, right: 2.6, top: 2.6, bottom: -2.6, near: 1, far: 40 }); L.shadow.bias = -.0006; L.shadow.normalBias = .014; this.scene.add(L, L.target);
    this.bounce = new THREE.HemisphereLight(0xffffff, 0x2a6a72, 0); this.scene.add(this.bounce);
    this.scenery = new THREE.Group(); this.scene.add(this.scenery);
    this.cam = new THREE.PerspectiveCamera(60, 16 / 9, .1, 9000); this.tex = {}; this.bodies = {}; this.time = 0; this.flash = 0; this.nextBolt = 4; this.lensWet = 0; this.sheet = 0; this.events = [];
  }

  resize(w, h, dyn = 1) { this.gfx.resize(w, h, dyn); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); }

  async texture(name, srgb = false) { return (this.tex[name + srgb] ||= this.gfx.loadTexture(`${base}tex/${name}.webp`, { srgb: false, aniso: 6 })); }

  async loadRider(id, boardId, paint, flip) {
    const g = this.gfx, look = RIDERS[id], ld = (n) => (this.tex['s_' + n] ||= g.loadTexture(`${base}surfers/${n}.webp`, { srgb: true, flipY: false, aniso: 8 }));
    const [body, skin, hair, brow, eyes] = await Promise.all([(this.bodies[id] ||= loadBody(`${base}surfers/${id}.json`)), ld(look.skin), ld(look.hair), ld(look.brow), ld('eyes')]);
    if (this.rider) { this.scene.remove(this.rider.group, this.board); this.rider.dispose(); this.board.traverse((o) => { o.geometry?.dispose(); o.material?.map?.dispose(); o.material?.dispose(); }); }
    this.rider = new Rider(body, { skin, hair, brow, eyes }, look, boardId); this.rider.stance = (look.goofy ? 1 : -1) * (flip ? -1 : 1);
    this.board = makeBoard(boardId, PAINT[paint] || PAINT[0], flip); this.board.traverse((o) => o.material && !o.material.userData.t && (tagged(o.material).userData.t = 1)); this.scene.add(this.rider.group, this.board); this.boardId = boardId;
  }

  unload() {
    for (const k of ['terrain', 'props', 'reef', 'garden', 'life', 'weather', 'water', 'fft']) { const o = this[k]; if (!o) continue; for (const m of [o.mesh, o.group]) m?.parent?.remove(m); o.dispose?.(); this[k] = null; }
    if (this.mist) { this.scenery.remove(this.mist); this.mist.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); }); this.mist = null; }
    this.spray?.mesh.parent?.remove(this.spray.mesh); this.wake?.mesh.parent?.remove(this.wake.mesh);
  }

  async load(def, sel, report = () => {}) {
    const g = this.gfx; this.def = def; const tick = async (p, s) => { report(p, s); await new Promise((r) => setTimeout(r, 16)); };
    await tick(.04, 'Reading the forecast'); const T = def.terrain;
    const names = ['aerial_beach_01', 'cliff_side', 'cliff_side_n', 'aerial_grass_rock', 'snow_field_aerial', def.floor.tex, def.floor.tex + '_n'];
    const [skyTex, sand, rock, rockN, green, snow, floor, floorN] = await Promise.all([this.sky.load(def.sky.id, base + 'sky/'), ...names.map((n) => this.texture(n)), this.loadRider(sel.rider, sel.board, sel.paint, def.flip)]);
    this.unload(); await tick(.3, 'Lighting the sky');
    this.scene.environment = this.sky.apply({ ...def.sky, sea: def.water.uDeep.map((v) => v * 1.2) }, skyTex); SH.uFogD.value = def.fog;
    const sc = def.sky.sun, mx = Math.max(...sc); this.sunCol = new THREE.Color(sc[0] / mx, sc[1] / mx, sc[2] / mx); this.sunI = mx * .82; this.sun.color.copy(this.sunCol); this.ambI = .62 * (def.sky.ambient ?? 1);
    await tick(.4, 'Raising the coastline');
    this.terrain = new Terrain(g, T, { sand, rock, rockN, green, snow }); this.scenery.add(this.terrain.mesh);
    await tick(.55, 'Planting the shore');
    this.props = new Props(def.props, this.terrain, def.plants); this.scenery.add(this.props.group); this.mist = mistBanks(def.mist); this.scenery.add(this.mist);
    this.reef = new Reef(g, def.floor, { floor, floorN, sand }); this.scene.add(this.reef.mesh); this.garden = new Garden(g, this.reef, { coral: def.coral || 0, kelp: def.kelp || 0, glow: def.glowCoral || 0 }); this.scene.add(this.garden.group);
    await tick(.68, 'Building the swell');
    this.fft = new OceanFFT(g, g.tier.fft, def.ocean); this.water = new Water(g, this.fft); const w = this.water; for (const k in def.water) { const v = def.water[k], u = w.u[k] || SH[k]; Array.isArray(v) ? u.value.set(...v) : u.value = v; }
    w.u.uGlow.value = def.glow || 0; w.setSun(SH.uSunDir.value);
    await tick(.8, 'Waking up the fish');
    this.life = new Life(g, def.life, def.floor.depth, def.wave.height); for (const k in this.life.sw) this.life.sw[k].u.uGlow.value = def.glow || 0; this.scene.add(this.life.group);
    this.spray = new Spray(g, this.sprayTex); this.spray.wind = def.windZ; this.spray.u.uGlow.value = def.glow || 0; w.scene.add(this.spray.mesh); this.wake = new Wake(); this.wake.u.uGlow.value = def.glow || 0; w.scene.add(this.wake.mesh);
    if (def.weather) { this.weather = new Weather(def.weather, clamp(g.tier.particles / 6500, .35, 1.2)); w.scene.add(this.weather.mesh); }
    const u = this.post.u, gr = def.grade; u.uExp.value = def.exp; u.uSat.value = gr.sat; u.uCon.value = gr.con; u.uHigh.value.set(...gr.high); u.uShadow.value.set(...gr.shadow); u.uFlipX.value = def.flip;
    this.newWave(1, sel); await tick(.9, 'Warming up the shaders');
    this.cam.position.set(6, 3, 12); this.cam.lookAt(0, 1, 0); this.frame(1 / 60, true); this.render(); await tick(1, 'Paddling out');
  }

  /** size scales the whole wave, so the last one of a set can be the biggest */
  newWave(seed, sel = this.sel, size = 1) {
    this.sel = sel; const d = this.def; this.field = new WaveField({ ...d.wave, height: d.wave.height * size, peel: d.wave.peel * Math.sqrt(size) }, seed); this.water.setField(this.field); this.spray.clear(); this.wake.clear(); this.water.u.uGlowAt.value.forEach((q) => (q.w = 0));
    this.s = new Surfer(this.field, { board: BOARDS[sel.board], assist: d.assist ?? 1 }); this.s.stiff = d.difficulty; this.s.reset(); this.ground = this.ground || 0; this.rider.first = true; this.boardFree = null; this.ghost = null; this.life.t += 17; this.cheer = 0;
    this.sprayWarm(1.6);
  }
  /** run the wave forward without a surfer so the first frame already has spray in it */
  sprayWarm(t) { const f = this.field, xc = f.xc, z = f.z, T = f.t; f.xc -= f.V0 * t; for (let i = 0; i < t * 30; i++) { f.step(1 / 30); this.spray.wave(f, 1 / 30, f.xc + 4, {}); this.spray.update(1 / 30, this.cam); } f.xc = xc; f.z = z; f.t = T; f.V = f.V0; }

  /** Surface normal, board and body placement from the physics state. */
  poseRider(dt) {
    const s = this.s, R = this.rider, n = V(...s.normal), f = V(...s.fwd).normalize(), wipe = s.mode === 'wipe';
    const lift = s.mode === 'air' ? 0 : .015 + .05 * smooth(3, 10, s.speed); const p = V(...s.pos).addScaledVector(n, lift);
    // the board banks into turns and the tail digs in
    const side = n.clone().cross(f).normalize(), lean = s.lean * (s.mode === 'ride' ? .52 : .1); this.lean = damp(this.lean ?? 0, lean, 14, dt);
    const bn = n.clone().multiplyScalar(Math.cos(this.lean)).addScaledVector(side, Math.sin(this.lean)).normalize(), nose = .05 + .10 * s.stalling + .05 * Math.abs(s.lean); const bf = f.clone().multiplyScalar(Math.cos(nose)).addScaledVector(bn, Math.sin(nose)).normalize(); side.copy(bn).cross(bf).normalize(); bn.copy(bf).cross(side).normalize();
    if (wipe && !this.boardFree) this.boardFree = { p: p.clone(), v: V(s.vw[0] * .5, 3 + Math.random() * 2, s.vw[2] * .3 + 2), q: new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(side, bn, bf)), w: V(3 - Math.random() * 6, 2, 3 - Math.random() * 6) };
    let bp = p, bfw = bf, bup = bn;
    if (this.boardFree && !wipe) this.boardFree = null;
    if (this.boardFree) {
      const b = this.boardFree, F = this.field; b.v.y -= 9.8 * dt; const h = F.heightAt(b.p.x, b.p.z).y; if (b.p.y < h) { b.v.y += (h - b.p.y) * 30 * dt; b.v.multiplyScalar(Math.exp(-dt * 2.5)); b.w.multiplyScalar(Math.exp(-dt * 1.4)); } b.p.addScaledVector(b.v, dt); b.p.z = Math.min(b.p.z, s.pos[2] + 3.2); const d = b.p.clone().sub(V(...s.pos)); if (d.length() > 2.6) b.p.addScaledVector(d, -(1 - 2.6 / d.length()) * Math.min(1, dt * 4));
      b.q.premultiply(new THREE.Quaternion().setFromAxisAngle(b.w.clone().normalize(), b.w.length() * dt)); this.board.position.copy(b.p); this.board.quaternion.copy(b.q); bp = b.p; bfw = V(0, 0, 1).applyQuaternion(b.q); bup = V(0, 1, 0).applyQuaternion(b.q);
    } else { this.board.position.copy(p); this.board.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(side, bn, bf)); }
    const prone = s.mode === 'paddle' ? 1 : s.mode === 'ride' ? 1 - smooth(.02, .62, s.popT ?? 9) : 0;
    R.update(dt, { pos: bp, fwd: bfw, up: bup, body: V(...s.pos), st: { crouch: s.crouch, lean: s.lean, barrel: s.inBarrel, air: s.mode === 'air' ? 1 : 0, grab: s.mode === 'air' ? s.grab : 0, stall: s.stalling, om: s.om, wipe, pump: s.pumping, pumpPhase: s.pumpPhase, gload: s.gload, slide: s.slide, prone, cheer: this.cheer } });
  }

  sunAt(x, u, T) { const L = this.water.light, h = L.height / 2, s = this.field.section(x, this._ls ||= {}), q = clamp(stageToQ(T)) * (h - 1) | 0, i = clamp(u) * (L.width - 1) | 0, a = (q * L.width + i) * 4, b = a + h * L.width * 4, k = clamp(s.h); return [lerp(L.data[a], L.data[b], k), lerp(L.data[a + 1], L.data[b + 1], k)]; }

  /** Everything that moves but is not game logic. dt is scaled time. */
  frame(dt, first) {
    const F = this.field, s = this.s, d = this.def, cam = this.cam; this.time += dt; const foc = s.x;
    SH.uTime.value = this.time; SH.uXc.value = F.xc; SH.uV.value = F.V; SH.uWz.value = F.z + this.ground;
    this.poseRider(dt);
    // scenery slides by more slowly than the reef, so a long ride never runs out of coastline
    const zs = d.shore * (1 - Math.exp(-.30 * F.z / d.shore)); this.scenery.position.set(foc * .42, 0, -zs); const k = { x: foc - this.scenery.position.x, z: s.pos[2] + zs };
    this.terrain.u.uCam.value.copy(cam.position); this.props.update(this.time, dt, k, d.storm ? 2.6 : 1);
    // spray
    this.spray.wave(F, dt, clamp(foc, F.xc - 30, F.xc + 50), {});
    const sH = Math.sqrt(F.H0 / 2.5);
    if (s.mode === 'ride') {
      const pw = clamp(s.slide * 1.1 + Math.max(0, Math.abs(s.lean) - .30) * .9, 0, 1.5) * smooth(3, 9, s.speed), sd = V(...s.normal).cross(V(...s.fwd)).multiplyScalar(s.om > 0 ? -1 : 1), tail = [s.pos[0] - s.fwd[0] * .55, s.pos[1] - s.fwd[1] * .55, s.pos[2] - s.fwd[2] * .55];
      if (pw > .04) this.spray.rail(tail, [sd.x, sd.y, sd.z], s.normal, [s.vw[0], s.vw[1], s.vw[2]], pw, dt, sH);
      this.spray.rail(tail, [sd.x * .4 - s.fwd[0] * .5, .1, sd.z * .4], s.normal, [s.vw[0], s.vw[1], s.vw[2]], .10 * smooth(4, 11, s.speed), dt, sH);
    }
    this.wake.update(F, dt, s); this.wake.u.uCam.value.copy(cam.position); this.spray.update(dt, cam);
    const under = SH.uUnder.value > .5 ? cam.position : null; this.life.update(dt, { field: F, focus: { x: foc, z: s.pos[2] }, cam, spray: this.spray, under: s.mode === 'wipe' || under ? { x: cam.position.x, y: cam.position.y, z: cam.position.z } : null, scare: under ? cam.position : null, event: (n, v) => this.events.push({ type: n, v }) });
    this.reef.update(cam, 0, F.z + this.ground);
    // glow: torn water around the board lights up
    if (d.glow) { const G = this.water.u.uGlowAt.value; this._g = (this._g || 0) + dt; G.forEach((q) => { q.w *= Math.exp(-dt * .9); }); if (this._g > .16 && s.contact) { this._g = 0; this._gi = ((this._gi || 0) + 1) % 6; const q = G[this._gi]; q.set(s.pos[0] - s.fwd[0] * .7, s.pos[1], s.pos[2] - s.fwd[2] * .7, .25 + 1.1 * clamp(s.slide + Math.abs(s.lean) * .6)); } }
    // storm
    if (d.storm) { this.nextBolt -= dt; if (this.nextBolt < 0) { this.nextBolt = 5 + Math.random() * 9; this.bolt = .55; this.events.push({ type: 'thunder', v: .5 + Math.random() * .5 }); } this.bolt = Math.max(0, (this.bolt || 0) - dt); this.flash = this.bolt > 0 ? (Math.sin(this.bolt * 47) > -.2 ? 1 : .15) * this.bolt * 1.4 : 0; } else this.flash = 0; SH.uFlash.value = this.flash;
    // light reaching the rider: shaded by the wave, tinted green in the tube
    let vis = 1, sky = 1; if (s.fr && s.mode !== 'air' && s.T !== undefined) { const c = Math.min(1, F.envelope(s.x)); const q = this.sunAt(s.x, clamp(s.u - .03, 0, 1), s.T); vis = lerp(1, q[0], c * smooth(-9, -3, s.T)); sky = lerp(1, q[1], c); }
    const uw = s.mode === 'wipe' ? smooth(.2, -1.2, s.pos[1]) : 0; this.vis = damp(this.vis ?? 1, vis * (1 - .6 * uw), 7, dt); this.skyV = damp(this.skyV ?? 1, sky, 7, dt);
    this.sun.intensity = this.sunI * lerp(.05, 1, this.vis); this.scene.environmentIntensity = this.ambI * lerp(.45, 1, this.skyV); const sc = SH.uScatter.value, su = this.sunCol, bk = (1 - this.skyV) * this.sunI * 1.9 + .12 * this.sunI; this.bounce.color.setRGB(sc.x * bk * 3, sc.y * bk, sc.z * bk); this.bounce.groundColor.setRGB(sc.x * bk * 2.5, sc.y * bk * 1.2, sc.z * bk * 1.2); this.bounce.intensity = 1.6;
    const c = this.rider.pelvis || V(...s.pos); this.sun.target.position.copy(c); this.sun.position.copy(c).addScaledVector(SH.uSunDir.value, 18); this.sun.target.updateMatrixWorld();
    const O = this.water.u.uOcc.value; this.rider.occ.forEach((o, i) => O[i].copy(o)); { const [a, b] = this.rider.boardCap; O[2].set(a.x, a.y, a.z, .17); O[3].set(b.x, b.y, b.z, .17); this.water.u.uOccB.value.set(c.x, c.y, c.z, 1.7); } this.water.u.uNOcc.value = s.mode === 'wipe' ? 0 : 10; this.water.u.uRider.value = s.mode === 'wipe' ? 0 : 1;
    // lens
    this.lensWet = Math.max(0, this.lensWet - dt * .32); this.sheet = Math.max(0, this.sheet - dt * 1.5); this.post.u.uLens.value = this.lensWet + (d.weather === 'rain' ? .16 : 0); this.post.u.uSheet.value = this.sheet;
  }

  /** Is this point under the water surface? */
  submerged(p) { return this.field.inside(p.x, p.y + .02, p.z); }

  render() {
    const g = this.gfx, r = g.renderer, cam = this.cam, w = this.water; cam.updateMatrixWorld(); r.info.reset();
    const un = this.submerged(cam.position) ? 1 : 0;
    if (un !== SH.uUnder.value) { if (!un) { this.sheet = 1; this.lensWet = 1; } SH.uUnder.value = un; this.events.push({ type: un ? 'submerge' : 'surface' }); }
    SH.uNear.value = cam.near; SH.uFar.value = cam.far; this.fft.update(this.time);
    w.u.uCam.value.copy(cam.position); w.u.uCx.value = lerp(cam.position.x, this.s.x, .5); this.spray.u.uOpaqueZ.value = g.opaque.depthTexture; this.spray.u.uCam.value.copy(cam.position); if (this.weather) this.weather.mesh.visible = !un;
    r.setRenderTarget(g.opaque); r.setClearColor(0, 1); r.clear(); r.render(this.scene, cam);
    this.post.begin(); w.u.uOpaque.value = g.opaque.texture; w.u.uOpaqueZ.value = g.opaque.depthTexture; r.setRenderTarget(g.main); r.render(w.scene, cam); this.post.end(cam, this.target || null);
  }
}
export { U, SH, THREE };
