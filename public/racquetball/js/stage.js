// The picture: renderer, camera work, and the link between a player in the match and their body.
import * as T from 'three'
import { EffectComposer } from '../vendor/three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from '../vendor/three/addons/postprocessing/RenderPass.js'
import { UnrealBloomPass } from '../vendor/three/addons/postprocessing/UnrealBloomPass.js'
import { ShaderPass } from '../vendor/three/addons/postprocessing/ShaderPass.js'
import { OutputPass } from '../vendor/three/addons/postprocessing/OutputPass.js'
import { Arena, COURTS } from './arena.js'
import { Body } from './body.js'
import { Fx } from './fx.js'
import { play } from './audio.js'
import { W, L, H, clamp, lerp } from './physics.js'

const { sin, cos, PI, max, min, abs, exp } = Math, V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z)
const TIERS = { low: { dpr: 1, shadow: 1024, mirror: 0, post: false, fans: 0.45 }, medium: { dpr: 1.35, shadow: 1024, mirror: 512, post: true, aa: 2, fans: 0.7 }, high: { dpr: 2, shadow: 2048, mirror: 1024, post: true, aa: 4 } }

const GRADE = {
  uniforms: { tDiffuse: { value: null }, uPunch: { value: 0 }, uFlash: { value: new T.Color(0, 0, 0) }, uSat: { value: 1.1 }, uLines: { value: 0 }, uT: { value: 0 }, uVig: { value: 0.32 }, uMid: { value: new T.Vector2(0.5, 0.5) } },
  vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: `uniform sampler2D tDiffuse;uniform float uPunch,uSat,uVig,uLines,uT;uniform vec3 uFlash;uniform vec2 uMid;varying vec2 vUv;
  void main(){vec2 d=vUv-uMid;vec3 c;if(uPunch>.004){c=vec3(0.);for(int i=0;i<8;i++){float k=1.-uPunch*.13*float(i)/7.;c+=vec3(texture2D(tDiffuse,uMid+d*k*(1.+uPunch*.008)).r,texture2D(tDiffuse,uMid+d*k).g,texture2D(tDiffuse,uMid+d*k*(1.-uPunch*.008)).b);}c/=8.;}else c=texture2D(tDiffuse,vUv).rgb;
  float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,uSat);if(uLines>.01){vec2 p=(vUv-uMid)*vec2(1.7,1.);float a=atan(p.y,p.x)*26.,i=floor(a),r=fract(sin(i*91.7+floor(uT*18.)*7.3)*4375.5);float w=smoothstep(.5,.1,abs(fract(a)-.5)/max(.12,r));c=mix(c,vec3(1.,.93,.75),w*step(.45,r)*smoothstep(.34+r*.25,.95,length(p))*uLines*.75);}vec2 q=vUv-.5;c*=1.-uVig*smoothstep(.25,.95,length(q)*1.25);gl_FragColor=vec4(c+uFlash,1.);}`,
}

export class Stage {
  constructor(canvas, quality) {
    this.r = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
    this.r.toneMapping = T.ACESFilmicToneMapping; this.r.toneMappingExposure = 1.02
    this.r.shadowMap.enabled = true; this.r.shadowMap.type = T.PCFSoftShadowMap
    this.scene = new T.Scene(); this.cam = new T.PerspectiveCamera(52, 1, 0.05, 120); this.cam.position.set(0, 3, 16); this.scene.add(this.cam)
    this.fill = new T.PointLight('#fff1dc', 0, 6, 1.2); this.fill.position.set(-0.9, 0.7, 0.2); this.cam.add(this.fill) // a soft light for faces
    this.look = V(0, 1, 4); this.shake = 0; this.punch = 0; this.flash = V(); this.avatars = [null, null]; this.time = 0; this.scale = 1; this.slow = []
    this.fx = new Fx(this.scene)
    this.setQuality(quality)
    addEventListener('resize', () => this.resize())
    this.shot = { kind: 'title' }
  }
  setQuality(q) {
    const phone = matchMedia('(pointer: coarse)').matches
    this.auto = q === 'auto'; this.tier = q === 'auto' ? (phone ? 'medium' : 'high') : q; this.scale = 1
    this.build(); if (this.arena) this.court(this.arena.id, true)
  }
  build() {
    const q = this.q = { ...TIERS[this.tier] }
    this.composer?.dispose?.(); this.composer = null
    if (q.post) {
      const t = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: q.aa, depthTexture: new T.DepthTexture(4, 4) }), c = this.composer = new EffectComposer(this.r, t)
      c.addPass(new RenderPass(this.scene, this.cam)); this.focus = new Focus(this.cam); this.focus.enabled = false; c.addPass(this.focus); this.bloom = new UnrealBloomPass(new T.Vector2(4, 4), 0.34, 0.5, 0.96); c.addPass(this.bloom)
      this.grade = new ShaderPass(GRADE); c.addPass(this.grade); c.addPass(new OutputPass())
    }
    this.resize()
  }
  resize() {
    const w = innerWidth, h = innerHeight, d = min(devicePixelRatio || 1, this.q.dpr, Math.sqrt(4.6e6 / (w * h))) * this.scale
    this.r.setPixelRatio(d); this.r.setSize(w, h, false); this.composer?.setPixelRatio(d); this.composer?.setSize(w, h)
    this.cam.aspect = w / h; this.tall = clamp((1.35 - w / h) / 0.85, 0, 1); this.fx.pm.uniforms.h.value = h * d * 0.95
  }
  /** Watches the frame rate and quietly lowers the detail on slower computers. */
  pace(dt) {
    if (!this.auto || document.hidden || dt > 0.25) return
    this.slow.push(dt); if (this.slow.length < 90) return
    const mid = this.slow.sort((a, b) => a - b)[45]; this.slow = []
    if (mid > 1 / 47) {
      if (this.scale > 0.6) { this.scale *= 0.82; this.resize() } else if (this.tier !== 'low') { this.tier = this.tier === 'high' ? 'medium' : 'low'; this.scale = 1; this.build(); this.court(this.arena.id, true) }
    }
  }

  court(id, force) {
    if (this.arena?.id === id && !force) return
    const old = this.arena; old?.dispose()
    this.arena = new Arena(this.r, this.scene, id, this.q); this.fx.setBall(this.ballColor || COURTS[id].ball); play.ambience(COURTS[id].crowd ? 0.7 : 0.2)
  }
  setAvatar(i, look, name) {
    const a = this.avatars[i], key = JSON.stringify([look, name])
    if (a?.key === key) return a
    a?.dispose()
    const n = look ? new Avatar(this, look, name, i) : null
    if (n) n.key = key
    return (this.avatars[i] = n)
  }

  kick(k) { this.shake = min(1, max(this.shake, k)) }
  hitFlash(c, k) { if (this.flashOn === false) return; const q = new T.Color(c); this.flash.set(q.r * k, q.g * k, q.b * k) }

  /** Where a screen point lands on the front wall, as -1 to 1 across it. */
  wallAim(x, y) { const v = this.ray.set(x, -y, 0.5).unproject(this.cam).sub(this.cam.position); if (v.z > -0.02) return clamp(x * 1.6, -1, 1); return (this.cam.position.x + v.x * (this.cam.position.z / -v.z)) / (W / 2 - 0.25) }
  ray = V()
  project(p, out) { return out.copy(p).project(this.cam) }

  /* ---------- camera work ---------- */
  aimCamera(dt, m, me, view) {
    const c = this.cam, s = this.shot, t = this.time, p = _p, l = _l
    let fov = 52, k = 5, kl = 7
    const who = (i) => { const a = this.avatars[i]; return a ? a.head(_h).clone() : V(0, 1.5, 7) }
    s.t = (s.t || 0) + dt
    if (s.kind === 'title') { const a = t * 0.09; p.set(sin(a) * 2.7, 2.1 + sin(t * 0.17) * 0.7, 12.9 + cos(a) * 1.5); l.set(-1.4 - sin(a) * 0.7, 1.15, 4.4); fov = 54; k = 1.6; kl = 1.6 } else if (s.kind === 'locker') { p.set(0.75, 1.32, 9.75); l.set(0.62 + this.tall * -0.6, 0.98 + this.tall * -0.35, 7); if (this.tall < 0.3) { p.x = -0.62; l.x = -0.72 } fov = 42; k = 6 } else if (s.kind === 'face') { // a close-up that drifts
      const h = who(s.i), d = s.d || 1, st = min(4, s.t); s.y = s.y === undefined ? h.y : lerp(s.y, h.y, 1 - exp(-dt * 2)); h.y = s.y; p.set(h.x + (s.side || 1) * 0.85 * d, h.y - 0.12 + st * 0.03, h.z + (s.back ? -1 : 1) * (2.15 - st * 0.12) * d); p.x = clamp(p.x, -W / 2 + 0.2, W / 2 - 0.2); l.set(h.x - (s.side || 1) * 0.42 * (s.off || 1) * (1 - this.tall), h.y - 0.24, h.z); fov = 40; k = s.t < 0.05 ? 1e3 : 4; kl = s.t < 0.05 ? 1e3 : 6
    } else if (s.kind === 'floor') { const a = this.avatars[s.i]; const x = a ? a.x : 0, z = a ? a.z : 7; p.set(clamp(x + 1.9 - s.t * 0.05, -3.2, 3.2), 0.55 + s.t * 0.06, z + 2.6); l.set(x, 0.42, z - 0.3); fov = 46; k = s.t < 0.05 ? 1e3 : 3; kl = 8 } else if (s.kind === 'replay' && m) { // low, close to the wall, following the ball
      const b = this.fx.ball.position, a = this.avatars[s.i], x = s.side * 2.7; p.set(x, 0.75 + s.t * 0.12, clamp((a ? a.z : 7) + 3.4, 4, 13.2)); l.set(lerp(a ? a.x : 0, b.x, 0.45), lerp(1.05, b.y, 0.4), lerp(a ? a.z : 5, b.z, 0.4)); fov = 50; k = s.t < 0.05 ? 1e3 : 5; kl = s.t < 0.05 ? 1e3 : 9
    } else if (view === 'shared' && m) { const [a, b] = m.players, mx = (a.x + b.x) / 2, far = max(a.z, b.z), u = clamp((far - 6) / 7, 0, 1); p.set(mx * 0.3, 4.35 + u * 0.35, 14.6 + u * 2.6 + this.tall * 2.4); l.set(mx * 0.22, 0.95, 4.1 + u * 1.2); fov = 50 + this.tall * 20; k = 4; kl = 5 } else if (view === 'first' && m) {
      const a = m.players[me], b = m.ball && ['rally', 'point'].includes(m.state) ? this.fx.ball.position : null, eye = 1.62 * (this.avatars[me]?.body.size || 1), run = Math.hypot(a.vx, a.vz)
      this.bob = (this.bob || 0) + dt * run * 2.1
      p.set(a.x, eye - (a.dive ? 0.75 : 0) + sin(this.bob * 2) * 0.022 * min(1, run / 3), a.z + 0.12)
      // Look at the ball, but never turn so far that left and right stop making sense.
      let yaw = 0, pitch = -0.1
      if (b) { const dx = b.x - a.x, dz = min(-0.6, b.z - a.z), w = m.turn === me || m.state === 'point' ? 0.8 : 0.45; yaw = clamp(Math.atan2(dx, -dz) * w, -0.82, 0.82); pitch = clamp(Math.atan2(b.y - eye, Math.hypot(dx, b.z - a.z) + 0.8) * 0.6 - 0.06, -0.5, 0.42) } else if (m.state === 'serve' || m.state === 'reset') yaw = clamp(-a.x * 0.06, -0.3, 0.3)
      this.fy = lerp(this.fy || 0, yaw, 1 - exp(-dt * 6)); this.fp = lerp(this.fp || 0, pitch, 1 - exp(-dt * 6))
      l.set(p.x + sin(this.fy), p.y + Math.tan(this.fp), p.z - cos(this.fy)); fov = 80 + this.tall * 14; k = kl = 45
    } else if (m) {
      const a = m.players[me], b = m.ball && m.state === 'rally' ? this.fx.ball.position : null, z = lerp(12.6, 16, clamp((a.z - 3) / 9, 0, 1)) + this.tall * 2.2
      p.set(a.x * 0.5, 3.75 + this.tall * 0.6 + (z - 12.6) * 0.17, z); l.set(a.x * 0.34 + (b ? b.x * 0.08 : 0), 1.02 + (b ? max(0, b.y - 2.4) * 0.14 : 0), lerp(3.2, 5.4, clamp((a.z - 3) / 9, 0, 1))); fov = 47 + this.tall * 22; k = 5.5; kl = 6.5
    }
    if (s.cut) { k = kl = 1e4; s.cut = false }
    c.position.lerp(p, 1 - exp(-dt * k)); this.look.lerp(l, 1 - exp(-dt * kl))
    this.fov = lerp(this.fov || fov, fov, k > 100 ? 1 : 1 - exp(-dt * 5)); c.fov = this.fov - this.punch * 6; c.updateProjectionMatrix()
    c.up.set(0, 1, 0); c.lookAt(this.look)
    const close = s.kind === 'face' || s.kind === 'locker'; this.fill.intensity = close ? 3.4 * (1 - this.arena.dark) : 0
    if (this.focus) { this.focus.enabled = close; if (close) { this.focus.uniforms.uAt.value = c.position.distanceTo(s.kind === 'locker' ? _h.set(0, 1, 7) : who(s.i)); this.focus.uniforms.uK.value = s.kind === 'locker' ? 0.7 : 1 } }
    this.shake *= exp(-dt * 6)
    if (this.shake > 0.004 && this.shakeOn !== false) { const q = this.shake * this.shake * 0.05; c.rotation.z += sin(t * 61) * q; c.rotation.x += sin(t * 73) * q; c.rotation.y += cos(t * 67) * q }
  }

  render(dt) {
    this.time += dt; this.punch *= exp(-dt * 5); this.flash.multiplyScalar(exp(-dt * 9))
    this.arena.update(dt); this.fx.update(dt, this.cam); this.cam.updateMatrixWorld()
    const f = this.fx
    this.arena.reflect(this.cam, [f.spot, f.land, f.timer, f.aim, f.points, f.drop, f.shade, f.dec, ...f.words.map((w) => w.s)])
    if (this.composer) { const u = this.grade.uniforms; u.uPunch.value = this.punch; this.lines = (this.lines || 0) * exp(-dt * 3.2); u.uLines.value = this.lines; u.uT.value = this.time; u.uFlash.value.setRGB(this.flash.x, this.flash.y, this.flash.z); u.uVig.value = 0.32 + this.arena.dark * 0.4; this.composer.render(dt) } else this.r.render(this.scene, this.cam)
  }
}
const _p = V(), _l = V(), _h = V(), _a = V(), _b = V(), _q = new T.Quaternion(), _m = new T.Matrix4()

/** Lens blur by distance, used only for close-ups. */
class Focus extends ShaderPass {
  constructor(cam) {
    super({ uniforms: { tDiffuse: { value: null }, tDepth: { value: null }, uNear: { value: 0.05 }, uFar: { value: 120 }, uAt: { value: 2 }, uK: { value: 0 }, uAsp: { value: 1 } }, vertexShader: GRADE.vertexShader, fragmentShader: `uniform sampler2D tDiffuse,tDepth;uniform float uNear,uFar,uAt,uK,uAsp;varying vec2 vUv;
      float Z(vec2 u){float d=texture2D(tDepth,u).r;return uNear*uFar/(uFar-d*(uFar-uNear));} float coc(float z){return clamp((z-uAt-.45)/z*1.5,0.,1.)*uK;}
      void main(){vec3 c=texture2D(tDiffuse,vUv).rgb;float r=coc(Z(vUv)),w=1.,j=6.283*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));for(int i=0;i<36;i++){float a=float(i)*2.39996+j,q=sqrt((float(i)+.5)/36.);vec2 u=vUv+vec2(cos(a)/uAsp,sin(a))*q*.017*uK;float s=coc(Z(u));float k=smoothstep(q-.3,q+.1,min(s/max(uK,.001),max(r/max(uK,.001),.0)));vec3 t=min(texture2D(tDiffuse,u).rgb,vec3(6.));c+=t*k;w+=k;}gl_FragColor=vec4(c/w,1.);}` }); this.cam = cam
  }
  render(r, write, read) { const u = this.uniforms; u.tDepth.value = read.depthTexture; u.uNear.value = this.cam.near; u.uFar.value = this.cam.far; u.uAsp.value = this.cam.aspect; super.render(r, write, read) }
}

/* ---------- a player's body, following the match ---------- */
export class Avatar {
  constructor(stage, look, name, i) {
    this.stage = stage; this.look = look; this.i = i; this.name = name
    this.body = new Body(look, name); stage.scene.add(this.body.root)
    this.x = i ? 1 : -1; this.z = 8; this.talk = 0; this.emote = null; this.emoteT = 0; this.steps = 0
    const b = this.blob = new T.Mesh(new T.PlaneGeometry(1.1, 1.1), stage.fx.shade.material); b.rotation.x = -PI / 2; b.position.y = 0.009; stage.scene.add(b)
    this.extra = {}
  }
  say(sec) { this.talk = sec }
  do(k, sec = 2) { this.emote = k; this.emoteT = sec; this.body.actT = 0; this.body.act = '' }
  head(out) { this.body.root.updateWorldMatrix(true, true); return this.body.headWorld(out) }
  prop(k, on, make) { if (on && !this.extra[k]) { this.extra[k] = make(); this.stage.scene.add(this.extra[k]) } if (this.extra[k]) this.extra[k].visible = on; return on ? this.extra[k] : null }

  update(dt, m, p, hidden) {
    const b = this.body, fx = this.stage.fx, t = m ? m.t : 0
    let act = 'ready', face = PI, swing = null, prep = null, dive = null, look = fx.ball.visible ? fx.ball.position : null, frozen = false, tired = false, angry = false
    this.talk = max(0, this.talk - dt); this.emoteT = max(0, this.emoteT - dt); if (!this.emoteT) this.emote = null
    let vx = 0, vz = 0
    if (p) {
      this.x = p.x; this.z = p.z; vx = p.vx; vz = p.vz
      frozen = p.frozenUntil > t; tired = p.health < 30 && m.state !== 'over' && !p.down
      const run = Math.hypot(vx, vz), mine = m.turn === p.id && m.state === 'rally'
      if (p.down) act = 'down'
      else if (this.wasDown || this.upT > 0) { if (this.wasDown) this.upT = 0.8; act = 'up' } else if (p.slipUntil > t) act = 'slip'
      else if (p.staggerUntil > t) act = 'stagger'
      this.upT = max(0, (this.upT || 0) - dt); this.wasDown = p.down
      if (p.swing && !p.swing.serve) swing = { k: t - p.swing.t, pos: p.swing.pos, side: p.swing.pos.x >= p.x ? 1 : -1 }
      else if (p.swing) swing = { k: t - p.swing.t, pos: p.swing.pos, side: 1 }
      else if (p.lastSwing && t - p.lastSwing.t < 0.42) swing = { k: t - p.lastSwing.t, pos: p.lastSwing.pos, side: p.lastSwing.side }
      if (!swing && mine && !p.down) {
        const c = this.lc = m.contact(p, 0.75)
        if (c || p.hold) { const s = c ? clamp((0.75 - (c.t - t)) / 0.35, 0, 1) : 0.7; this.pw = lerp(this.pw || 0, max(s, p.hold ? 0.85 : 0), 1 - exp(-dt * 12)); prep = { w: this.pw, side: c ? (c.x >= p.x ? 1 : -1) : p.side, y: c ? c.y : 1 } } else this.pw = 0
      } else if (m.state === 'serve' && m.server === p.id && !swing) { prep = { w: p.hold ? 0.9 : 0.35, side: 1, y: 1 } } else this.pw = 0
      if (p.dive) dive = t - p.dive.t0
      // which way to face
      if (dive !== null) face = Math.atan2(p.dive.dx, p.dive.dz)
      else if (act === 'ready') {
        const bp = fx.ball.position
        if (mine && fx.ball.visible && bp.z > p.z + 0.4 && !swing) { const a = Math.atan2(bp.x - p.x, bp.z - p.z); let d = a - PI; while (d < -PI) d += 2 * PI; while (d > PI) d -= 2 * PI; face = PI + clamp(d, -1.9, 1.9) * 0.85 } else if (run > 2.2 && !swing && !(prep && prep.w > 0.5)) { let d = Math.atan2(vx, vz) - PI; while (d < -PI) d += 2 * PI; while (d > PI) d -= 2 * PI; face = PI + clamp(d, -1.5, 1.5) * 0.6 }
      }
      angry = !!p.tell
      if (run > 3 && !p.dive) { this.steps += dt * run; if (this.steps > 1.45) { this.steps = 0; play.step((this.x / W) * 1.4) } }
      if (run > 2.6 && this.lastRun !== undefined && vx * this.lvx + vz * this.lvz < 0) { play.squeak((this.x / W) * 1.4); fx.spray(_a.set(this.x, 0.05, this.z), 5, { color: '#d8c8b0', glow: false, speed: 1, size: 0.12, life: 0.35, grav: -0.4 }) }
      this.lastRun = run; this.lvx = vx; this.lvz = vz
    }
    if (this.emote) { act = this.emote; if (!swing && dive === null && (!p || m.state !== 'rally')) face = this.emoteFace ?? 0; if (act !== 'stagger') swing = null, prep = null; if (this.emoteFace === undefined && this.stage.shot.kind !== 'follow') look = this.stage.cam.position }
    if (this.pose) { act = this.pose.act; face = this.pose.face; look = this.pose.look || this.stage.cam.position; if (this.pose.x !== undefined) { this.x = this.pose.x; this.z = this.pose.z } vx = vz = 0; swing = prep = dive = null }
    b.do(act)
    b.big = lerp(b.big, p && p.fx.big > t ? 2.3 : p && p.fx.shrink > t ? 0.8 : 1, 1 - exp(-dt * 10))
    const small = p && p.fx.shrink > t ? 0.5 : 1, heads = p && (m.court === 'heads') ? 2.1 : 1
    this.sc = lerp(this.sc || 1, small, 1 - exp(-dt * 9)); this.hd = lerp(this.hd || 1, heads, 1 - exp(-dt * 7)); b.root.scale.setScalar(b.size * this.sc); b.bones[2].scale.setScalar(this.hd)
    b.update(dt, { x: this.x, z: this.z, vx, vz, face, look, swing, prep, dive, frozen, tired, angry, talk: this.talk > 0 })
    const chick = !!(p && p.fx.chicken > t), hide = hidden || chick
    b.root.visible = !hide
    this.blob.visible = !!p || !!this.pose; this.blob.position.set(this.x, 0.009, this.z)
    this.extras(dt, m, p, t, chick && !hidden, frozen, hidden)
    // glow and the blur behind the racquet
    const hot = p && p.armed ? 0.5 + sin(this.stage.time * 14) * 0.25 : p && p.tell ? 0.7 + sin(this.stage.time * 40) * 0.4 : frozen ? 0.25 : 0
    if (hot || this.wasHot) b.flash(p?.armed ? '#ffc23c' : frozen ? '#6fd8ff' : this.look.aura || '#ff5a3c', hot)
    this.wasHot = hot
    if (b.tipLocal) { b.tilt.updateWorldMatrix(true, false); const tip = b.tilt.localToWorld(_a.copy(b.tipLocal).addScaledVector(b.rd, 0.12 * b.big)), low = b.tilt.localToWorld(_b.copy(b.tipLocal).addScaledVector(b.rd, -0.14 * b.big)); fx.sweep(this.i, tip, low, b.trailOn && !hide, p?.lastSwing?.star ? '#ffb02e' : '#dfefff') }
  }

  extras(dt, m, p, t, chick, frozen, hidden) {
    const T0 = this.stage.time, fx = this.stage.fx
    const c = this.prop('chicken', chick, () => fx.chicken())
    if (c) { const run = Math.hypot(p.vx, p.vz); c.position.set(this.x, abs(sin(T0 * 11)) * 0.12 * min(1, run / 2), this.z); if (run > 0.4) this.cy = Math.atan2(p.vx, p.vz); c.rotation.set(sin(T0 * 13) * 0.08, this.cy ?? PI, sin(T0 * 11) * 0.1); c.userData.legs.forEach((l, i) => { l.rotation.x = sin(T0 * 16 + i * PI) * 0.8 * min(1, run / 2) }) }
    const ice = this.prop('ice', frozen && !hidden, () => fx.ice()); if (ice) ice.position.set(this.x, 0.97, this.z)
    const bub = this.prop('bubble', !!(p && p.fx.bubble > t) && !hidden, () => fx.bubble()); if (bub) { bub.position.set(this.x, 0.95, this.z); bub.scale.set(1 + sin(T0 * 3) * 0.02, 1.05 - sin(T0 * 3) * 0.02, 1) }
    const dizzy = !!(p && (p.staggerUntil > t || p.down)) && !hidden, h = this.prop('halo', dizzy, () => fx.halo())
    if (h) { this.head(h.position); h.position.y += 0.24; h.rotation.y += dt * 5; h.rotation.x = sin(T0 * 3) * 0.2 }
    if (p && p.fx.rocket > t && Math.hypot(p.vx, p.vz) > 1.5) fx.spray(_a.set(this.x - p.vx * 0.03, 0.12, this.z - p.vz * 0.03), 2, { color: '#ff8a2e', speed: 1.2, size: 0.13, life: 0.3, grav: -1.5 })
    if (this.look.aura && p && (p.downs || p.health < 45) && !p.down) fx.spray(_a.set(this.x + (Math.random() - 0.5) * 0.5, 0.2 + Math.random(), this.z), 1, { color: this.look.aura, speed: 0.3, size: 0.08, life: 0.6, grav: -2.4 })
  }
  dispose() { this.body.dispose(); this.blob.removeFromParent(); for (const k in this.extra) this.extra[k].removeFromParent() }
}

/* ---------- your own arm, in first person ---------- */
export class Arm {
  constructor(stage) { this.stage = stage; this.g = new T.Group(); stage.cam.add(this.g); this.g.visible = false; this.h = V(0.36, -0.05, -0.75); this.d = V(-0.25, 0.9, -0.3) }
  dress(body) {
    this.g.clear(); this.body = body
    const c = body.look, r = this.r = body.racquet.clone(); r.traverse((o) => { o.castShadow = false }); r.position.set(0, 0, 0); r.quaternion.identity(); r.scale.setScalar(1)
    const skin = new T.MeshStandardMaterial({ color: c.skin, roughness: 0.6 }), band = new T.MeshStandardMaterial({ color: c.band || c.trim, roughness: 0.95 })
    const fist = new T.Group(); for (let i = 0; i < 4; i++) { const f = new T.Mesh(new T.CapsuleGeometry(0.0145, 0.045, 4, 8), skin); f.rotation.x = PI / 2; f.position.set(0.028, 0.038 - i * 0.025, -0.012); fist.add(f) } const palm = new T.Mesh(new T.SphereGeometry(0.044, 16, 12), skin); palm.scale.set(0.8, 1.15, 0.85); palm.position.set(-0.004, 0, 0.022); fist.add(palm)
    const arm = this.arm = new T.Group(), fore = new T.Mesh(new T.CylinderGeometry(0.029, 0.05, 0.6, 16).translate(0, -0.33, 0), skin), sweat = new T.Mesh(new T.CylinderGeometry(0.036, 0.038, 0.07, 18).translate(0, -0.09, 0), band); arm.add(fore, sweat)
    this.hand = new T.Group(); this.hand.add(r, fist); this.g.add(this.hand, arm)
  }
  update(dt, m, p, on) {
    this.g.visible = on && !p.down && !!this.body
    if (!this.g.visible) return
    const t = m.t, cam = this.stage.cam, run = Math.hypot(p.vx, p.vz), bob = this.stage.bob || 0
    const H = _a.set(0.34 + cos(bob) * 0.012 * min(1, run), -0.13 + sin(bob * 2) * 0.014 * min(1, run) + sin(this.stage.time * 2) * 0.004, -0.72), D = _b.set(-0.3, 0.92, -0.25)
    let k = 13
    const s = p.swing || (p.lastSwing && t - p.lastSwing.t < 0.34 ? p.lastSwing : null)
    const side = s ? (s.pos.x >= p.x ? 1 : -1) : p.side
    const wind = (w) => { H.lerp(_h.set(side > 0 ? 0.62 : -0.36, 0.12, -0.52), w); D.lerp(_p.set(side > 0 ? 0.35 : -0.45, 0.85, 0.1), w) }
    if (s) {
      const q = t - s.t
      if (q < -0.1) wind(1)
      else {
        const b = _l.copy(s.pos); cam.worldToLocal(b); b.z = min(b.z, -0.42); if (b.length() > 1.15) b.setLength(1.15)
        const u = q < 0 ? clamp((q + 0.1) / 0.1, 0, 1) : 1, f = q > 0 ? 1 - (1 - clamp(q / 0.17, 0, 1)) ** 2 : 0
        wind(1); H.lerp(b, u * u); D.lerp(_p.set(side * 0.72, clamp(b.y * 0.9, -0.6, 0.9), -0.5), u)
        H.lerp(_h.set(side * -0.5, 0.2, -0.55), f); D.lerp(_p.set(side * -0.75, 0.6, -0.1), f); k = 60
      }
    } else if (p.hold) wind(0.9)
    else if (m.turn === p.id && m.state === 'rally') { const c = m.contact(p, 0.7); if (c) { p.side = c.x >= p.x ? 1 : -1; wind(clamp((0.7 - (c.t - t)) / 0.4, 0, 0.8)) } }
    this.h.lerp(H, 1 - exp(-dt * k)); this.d.lerp(D, 1 - exp(-dt * k)).normalize()
    const n = _p.set(0, 0, 1).addScaledVector(this.d, -this.d.z).normalize(), x = _h.crossVectors(this.d, n)
    _m.makeBasis(x, this.d, n); this.hand.quaternion.setFromRotationMatrix(_m); this.hand.position.copy(this.h).addScaledVector(this.d, -0.35)
    this.r.scale.setScalar(this.body.big)
    this.arm.position.copy(this.hand.position); this.arm.quaternion.setFromUnitVectors(_p.set(0, -1, 0), _h.set(0.42, -0.62, 0.15).sub(this.hand.position).normalize())
  }
}
