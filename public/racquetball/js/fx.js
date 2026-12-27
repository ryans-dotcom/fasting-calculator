// Everything that flashes, flies or floats: trails, sparks, dust, confetti, marks on the wall,
// the "stand here" ring on the floor and the timing ring around the ball.
import * as T from 'three'
import { W, L, H } from './physics.js'
import { Clay, fire, ball as orb, tube } from './sculpt.js'

const { sin, cos, PI, random, max, min } = Math, V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z)
const _v = V(), _w = V(), _c = new T.Color(), _m = new T.Matrix4(), _q = new T.Quaternion(), _s = V(), _e = new T.Euler()

const ringShader = (frag, uniforms, o = {}) => new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, uniforms, vertexShader: 'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec2 u;${frag}`, ...o })

export class Fx {
  constructor(scene) {
    this.scene = scene; this.g = new T.Group(); scene.add(this.g); this.time = 0
    this.particles(); this.confetti(); this.rings(); this.trails(); this.marks(); this.guides(); this.balls(); this.words = []; this.wordCache = {}
  }

  /* ---------- sparks and dust ---------- */
  particles() {
    const n = this.N = 1100, g = new T.BufferGeometry()
    this.P = { p: new Float32Array(n * 3), v: new Float32Array(n * 3), c: new Float32Array(n * 4), s: new Float32Array(n), life: new Float32Array(n), max: new Float32Array(n), grav: new Float32Array(n), drag: new Float32Array(n), a: new Float32Array(n), i: 0 }
    g.setAttribute('position', new T.BufferAttribute(this.P.p, 3)); g.setAttribute('color', new T.BufferAttribute(this.P.c, 4)); g.setAttribute('size', new T.BufferAttribute(this.P.s, 1))
    this.pm = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, uniforms: { h: { value: 700 } }, vertexShader: 'attribute vec4 color;attribute float size;uniform float h;varying vec4 c;void main(){c=color;vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=size*h/max(.1,-m.z);gl_Position=projectionMatrix*m;}', fragmentShader: 'varying vec4 c;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.25,d)*min(1.,c.a);float add=step(1.,c.a);float k=c.a>1.?c.a-1.:c.a;a=smoothstep(1.,.2,d)*k;gl_FragColor=vec4(c.rgb*a,a*(1.-add*.85));}' })
    const o = new T.Points(g, this.pm); o.frustumCulled = false; o.renderOrder = 6; this.g.add(o); this.points = o
  }
  /** glow particles add light, others are smoke or dust. */
  spray(pos, n, { color = '#ffffff', speed = 3, dir = null, spread = 1, size = 0.06, life = 0.5, grav = 6, drag = 1.5, glow = true, boost = 1.6 } = {}) {
    const P = this.P; _c.set(color); if (glow) _c.multiplyScalar(boost)
    for (let k = 0; k < n; k++) {
      const i = P.i = (P.i + 1) % this.N, a = random() * PI * 2, z = random() * 2 - 1, r = Math.sqrt(1 - z * z), sp = speed * (0.35 + random() * 0.8)
      let x = cos(a) * r * spread, y = sin(a) * r * spread, w = z * spread
      if (dir) { x += dir.x; y += dir.y; w += dir.z }
      P.p.set([pos.x, pos.y, pos.z], i * 3); P.v.set([x * sp, y * sp, w * sp], i * 3); P.c.set([_c.r, _c.g, _c.b, 0], i * 4)
      P.life[i] = P.max[i] = life * (0.6 + random() * 0.7); P.a[i] = glow ? 1 : 0; P.grav[i] = grav; P.drag[i] = drag; P.s[i] = size * (0.6 + random() * 0.8)
    }
  }

  confetti() {
    const n = 260, o = this.conf = new T.InstancedMesh(new T.PlaneGeometry(0.07, 0.11), new T.MeshStandardMaterial({ side: T.DoubleSide, roughness: 0.5 }), n)
    o.frustumCulled = false; o.visible = false; this.cf = Array.from({ length: n }, () => ({ p: V(0, -9, 0), v: V(), r: V(), w: V() })); this.g.add(o)
  }
  party(colors = ['#d9432f', '#f4c542', '#2f6f9f', '#ffffff']) {
    this.conf.visible = true; this.confT = 9
    this.cf.forEach((c, i) => { c.p.set((random() - 0.5) * W, H - 0.2 + random() * 3.5, random() * L); c.v.set(random() - 0.5, -0.6 - random(), random() - 0.5); c.r.set(random() * 6, random() * 6, random() * 6); c.w.set(random() * 8 - 4, random() * 8 - 4, random() * 8 - 4); this.conf.setColorAt(i, _c.set(colors[i % colors.length])) })
    this.conf.instanceColor.needsUpdate = true
  }

  /* ---------- shockwaves ---------- */
  rings() {
    this.ringPool = Array.from({ length: 14 }, () => { const u = { c: { value: new T.Color() }, k: { value: 1 } }, o = new T.Mesh(new T.PlaneGeometry(2, 2), ringShader('uniform vec3 c;uniform float k;void main(){float d=length(u);float w=mix(.32,.05,k);float a=smoothstep(1.,1.-w*.5,d)*smoothstep(1.-w*1.6,1.-w*.5,d)*(1.-k);gl_FragColor=vec4(c*a*1.7,a);}', u, { blending: T.AdditiveBlending })); o.visible = false; o.renderOrder = 5; this.g.add(o); return { o, u, t: 1, d: 0.4, r: 1 } }); this.ri = 0
  }
  ring(pos, normal, color, r = 0.8, d = 0.38) {
    const q = this.ringPool[this.ri = (this.ri + 1) % this.ringPool.length]
    q.o.position.copy(pos).addScaledVector(normal, 0.03); q.o.quaternion.setFromUnitVectors(_w.set(0, 0, 1), normal); q.u.c.value.set(color); q.t = 0; q.d = d; q.r = r; q.o.visible = true
  }

  /* ---------- ribbons ---------- */
  trails() {
    const make = (n) => { const g = new T.BufferGeometry(), p = new Float32Array(n * 6), c = new Float32Array(n * 8), ix = []; g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('color', new T.BufferAttribute(c, 4)); for (let i = 0; i < n - 1; i++) ix.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); g.setIndex(ix); const o = new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, fog: false })); o.frustumCulled = false; o.renderOrder = 4; this.g.add(o); return { o, p, c, n, pts: [] } }
    this.trail = make(34); this.swoosh = [make(14), make(14)]
  }
  ribbon(r, cam, width, color, k) {
    _c.set(color)
    const P = r.pts, n = r.n
    for (let i = 0; i < n; i++) {
      const a = P[min(i, P.length - 1)], b = P[min(i + 1, P.length - 1)]
      if (!a) { r.o.visible = false; return }
      _v.copy(b).sub(a); if (_v.lengthSq() < 1e-8) _v.set(0, 0, 1)
      _w.copy(cam).sub(a).cross(_v).normalize().multiplyScalar(width * (1 - i / n))
      r.p.set([a.x + _w.x, a.y + _w.y, a.z + _w.z, a.x - _w.x, a.y - _w.y, a.z - _w.z], i * 6)
      const f = k * max(0, 1 - i / min(n, P.length)) ** 1.4 * (i >= P.length - 1 ? 0 : 1); r.c.set([_c.r, _c.g, _c.b, f, _c.r, _c.g, _c.b, f], i * 8)
    }
    r.o.visible = P.length > 1; r.o.geometry.attributes.position.needsUpdate = r.o.geometry.attributes.color.needsUpdate = true
  }
  /** The blur behind a racquet head: a sheet between two edges. */
  sweep(id, a, b, on, color) {
    const r = this.swoosh[id]
    if (on) { r.pts.unshift([a.clone(), b.clone()]); if (r.pts.length > r.n) r.pts.pop() } else if (r.pts.length) r.pts.pop()
    if (r.pts.length < 2) { r.o.visible = false; return }
    _c.set(color)
    for (let i = 0; i < r.n; i++) { const q = r.pts[min(i, r.pts.length - 1)], f = i < r.pts.length - 1 ? 0.55 * (1 - i / r.pts.length) ** 1.5 : 0; r.p.set([q[0].x, q[0].y, q[0].z, q[1].x, q[1].y, q[1].z], i * 6); r.c.set([_c.r, _c.g, _c.b, f, _c.r, _c.g, _c.b, 0], i * 8) }
    r.o.visible = true; r.o.geometry.attributes.position.needsUpdate = r.o.geometry.attributes.color.needsUpdate = true
  }

  /* ---------- marks the ball leaves ---------- */
  marks() {
    const cv = document.createElement('canvas'); cv.width = cv.height = 64; const x = cv.getContext('2d'), g = x.createRadialGradient(32, 32, 4, 32, 32, 30); g.addColorStop(0, 'rgba(20,20,40,.55)'); g.addColorStop(0.7, 'rgba(20,20,40,.28)'); g.addColorStop(1, 'rgba(20,20,40,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64)
    this.dec = new T.InstancedMesh(new T.PlaneGeometry(0.24, 0.24), new T.MeshBasicMaterial({ map: new T.CanvasTexture(cv), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 }), 70); this.dec.frustumCulled = false; this.di = 0
    for (let i = 0; i < 70; i++) this.dec.setMatrixAt(i, _m.makeScale(0, 0, 0)); this.g.add(this.dec)
  }
  mark(pos, normal, k = 1) {
    _q.setFromUnitVectors(_w.set(0, 0, 1), normal); _v.copy(pos).addScaledVector(normal, 0.006 - (pos.dot(normal) * 0))
    if (normal.x) _v.x = -normal.x * (W / 2 - 0.006); if (normal.z) _v.z = normal.z > 0 ? 0.006 : L - 0.006; if (normal.y) _v.y = 0.006
    this.dec.setMatrixAt(this.di = (this.di + 1) % 70, _m.compose(_v, _q, _s.set(k, k * (0.8 + random() * 0.6), k))); this.dec.instanceMatrix.needsUpdate = true
  }

  /* ---------- helpers that show you where to be ---------- */
  guides() {
    const u = this.su = { k: { value: 0 }, c: { value: new T.Color() }, a: { value: 0 }, t: { value: 0 } }
    this.spot = new T.Mesh(new T.PlaneGeometry(1.7, 1.7), ringShader('uniform vec3 c;uniform float k,a,t;void main(){float d=length(u),g=atan(u.x,u.y)/6.2832+.5;float edge=smoothstep(.60,.63,d)*smoothstep(.76,.73,d);float fill=step(g,k);float inner=smoothstep(.56,.5,d)*.16;float out1=smoothstep(.84,.86,d)*smoothstep(.93,.91,d)*(.35+.65*step(.5,fract(g*12.+t*.7)));float s=edge*(.28+.72*fill)+inner+out1*.6;gl_FragColor=vec4(c*(1.+edge*fill*.7),s*a);}', u))
    this.spot.rotation.x = -PI / 2; this.spot.position.y = 0.016; this.spot.renderOrder = 2; this.spot.visible = false
    const lu = this.lu = { c: { value: new T.Color('#ffffff') }, a: { value: 0 } }
    this.land = new T.Mesh(new T.PlaneGeometry(0.62, 0.62), ringShader('uniform vec3 c;uniform float a;void main(){float d=length(u);vec2 q=abs(u);float x=smoothstep(.16,.1,abs(q.x-q.y))*step(max(q.x,q.y),.5);float r=smoothstep(.72,.78,d)*smoothstep(.98,.92,d);float k=clamp(x+r,0.,1.),o=smoothstep(.22,.12,abs(q.x-q.y))*step(max(q.x,q.y),.56)+smoothstep(.6,.72,d)*smoothstep(1.,.95,d);gl_FragColor=vec4(c*k,max(k,clamp(o,0.,1.)*.45)*a);}', lu)); this.land.rotation.x = -PI / 2; this.land.position.y = 0.014; this.land.visible = false
    const tu = this.tu = { r: { value: 1 }, c: { value: new T.Color() }, a: { value: 0 }, g: { value: 0 } }
    this.timer = new T.Mesh(new T.PlaneGeometry(1.7, 1.7), ringShader('uniform vec3 c;uniform float r,a,g;void main(){float d=length(u);float fixedR=smoothstep(.045,.02,abs(d-.3));float mv=smoothstep(.04,.012,abs(d-r));float glow=smoothstep(.34,.0,d)*g*.5;float s=fixedR*.75+mv+glow;gl_FragColor=vec4(mix(vec3(1.),c,max(mv,g)),min(1.,s)*a);}', tu, { depthTest: false })); this.timer.renderOrder = 20; this.timer.visible = false
    const au = this.au = { c: { value: new T.Color('#ffffff') }, a: { value: 0 } }
    this.aim = new T.Mesh(new T.PlaneGeometry(1, 1), ringShader('uniform vec3 c;uniform float a;void main(){float d=length(u);vec2 q=abs(u);float r=smoothstep(.09,.05,abs(d-.7));float cr=step(min(q.x,q.y),.045)*step(.45,max(q.x,q.y))*step(max(q.x,q.y),.98);float dot_=smoothstep(.13,.09,d);float k=clamp(r+cr+dot_,0.,1.),o=smoothstep(.17,.08,abs(d-.7))+step(min(q.x,q.y),.1)*step(.4,max(q.x,q.y))+smoothstep(.22,.14,d);gl_FragColor=vec4(c*k,max(k,clamp(o,0.,1.)*.5)*a);}', au)); this.aim.visible = false; this.aim.renderOrder = 4
    this.drop = new T.Mesh(new T.CylinderGeometry(0.006, 0.006, 1, 5), new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.3, depthWrite: false })); this.drop.visible = false
    this.g.add(this.spot, this.land, this.timer, this.aim, this.drop)
  }

  /* ---------- the ball, its fakes and its shadow ---------- */
  balls() {
    this.ballMat = new T.MeshStandardMaterial({ color: '#1f6bff', roughness: 0.3, emissive: '#1f6bff', emissiveIntensity: 0.55 })
    const g = new T.SphereGeometry(1, 28, 20), beach = document.createElement('canvas'); beach.width = 256; beach.height = 32; const x = beach.getContext('2d'); ['#ff4b4b', '#fff', '#ffd23f', '#fff', '#2f8fff', '#fff', '#3ccf6e', '#fff'].forEach((c, i) => { x.fillStyle = c; x.fillRect(i * 32, 0, 32, 32) })
    this.beachMat = new T.MeshStandardMaterial({ map: new T.CanvasTexture(beach), roughness: 0.35 }); this.beachMat.map.colorSpace = T.SRGBColorSpace
    this.ball = new T.Mesh(g, this.ballMat); this.ball.castShadow = true; this.ball.visible = false
    this.fakes = [0, 1].map(() => { const o = new T.Mesh(g, this.ballMat); o.visible = false; this.g.add(o); return o })
    this.glow = new T.PointLight('#ffffff', 0, 5, 1.6); this.g.add(this.ball, this.glow)
    const cv = document.createElement('canvas'); cv.width = cv.height = 64; const y = cv.getContext('2d'), gr = y.createRadialGradient(32, 32, 2, 32, 32, 31); gr.addColorStop(0, 'rgba(0,0,0,.75)'); gr.addColorStop(0.55, 'rgba(0,0,0,.42)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); y.fillStyle = gr; y.fillRect(0, 0, 64, 64)
    this.shade = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: new T.CanvasTexture(cv), transparent: true, depthWrite: false })); this.shade.rotation.x = -PI / 2; this.shade.position.y = 0.012; this.shade.visible = false; this.g.add(this.shade)
  }
  setBall(color) { this.ballMat.color.set(color); this.ballMat.emissive.set(color); this.ballColor = color }

  /* ---------- comic-book words ---------- */
  word(text, pos, color = '#ffd23f', size = 1, life = 0.75) {
    const key = text + color
    let t = this.wordCache[key]
    if (!t) {
      const c = document.createElement('canvas'), x = c.getContext('2d'); x.font = 'italic 120px Anton, Impact, sans-serif'; c.width = Math.ceil(x.measureText(text).width) + 90; c.height = 190
      x.font = 'italic 120px Anton, Impact, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round'; x.lineWidth = 26; x.strokeStyle = '#1a1020'; x.strokeText(text, c.width / 2, 100); x.fillStyle = color; x.fillText(text, c.width / 2, 100); x.save(); x.globalCompositeOperation = 'source-atop'; x.restore()
      t = this.wordCache[key] = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.userData = { a: c.width / c.height }
    }
    const m = new T.SpriteMaterial({ map: t, transparent: true, depthTest: false, depthWrite: false, toneMapped: false, fog: false, rotation: (random() - 0.5) * 0.25 }), s = new T.Sprite(m); s.position.copy(pos); s.renderOrder = 30; this.g.add(s)
    this.words.push({ s, t: 0, life, size: size * 0.55, a: t.userData.a })
  }

  update(dt, cam) {
    this.time += dt
    const P = this.P
    for (let i = 0; i < this.N; i++) {
      if (P.life[i] <= 0) { P.c[i * 4 + 3] = 0; continue }
      P.life[i] -= dt
      const k = max(0, P.life[i] / P.max[i]), d = Math.exp(-P.drag[i] * dt), j = i * 3
      P.v[j] *= d; P.v[j + 1] = P.v[j + 1] * d - P.grav[i] * dt; P.v[j + 2] *= d
      P.p[j] += P.v[j] * dt; P.p[j + 1] += P.v[j + 1] * dt; P.p[j + 2] += P.v[j + 2] * dt
      if (P.p[j + 1] < 0.02) { P.p[j + 1] = 0.02; P.v[j + 1] *= -0.4 }
      P.c[i * 4 + 3] = P.a[i] ? 1 + k * 0.999 : k * 0.5
    }
    for (const a of ['position', 'color', 'size']) this.points.geometry.attributes[a].needsUpdate = true
    if (this.conf.visible) {
      this.confT -= dt; if (this.confT < 0) this.conf.visible = false
      this.cf.forEach((c, i) => { if (c.p.y > 0.02) { c.v.x += sin(this.time * 2 + i) * dt * 0.8; c.p.addScaledVector(c.v, dt); c.r.addScaledVector(c.w, dt) } else c.p.y = 0.015, c.r.x = PI / 2, c.r.y = 0; this.conf.setMatrixAt(i, _m.compose(c.p, _q.setFromEuler(_e.set(c.r.x, c.r.y, c.r.z)), _s.setScalar(this.confT < 1 ? max(0.001, this.confT) : 1))) }); this.conf.instanceMatrix.needsUpdate = true
    }
    for (const q of this.ringPool) if (q.t < 1) { q.t += dt / q.d; if (q.t >= 1) q.o.visible = false; else { const e = 1 - (1 - q.t) ** 3; q.o.scale.setScalar(0.08 + q.r * e); q.u.k.value = q.t } }
    this.words = this.words.filter((w) => { w.t += dt; const k = w.t / w.life; if (k >= 1) { w.s.material.dispose(); w.s.removeFromParent(); return false } const pop = k < 0.18 ? 0.4 + 0.8 * sin(k / 0.18 * PI / 2) : 1.2 - min(0.2, (k - 0.18) * 1.4), d = max(2.5, w.s.position.distanceTo(cam.position)) * 0.14; w.s.scale.set(w.size * w.a * pop * d, w.size * pop * d, 1); w.s.position.y += dt * 0.5; w.s.material.opacity = k > 0.7 ? 1 - (k - 0.7) / 0.3 : 1; return true })
    this.su.t.value = this.time
  }

  /* ---------- party props ---------- */
  crate(color) {
    const g = new T.Group(), c = new T.Mesh(new T.IcosahedronGeometry(0.27, 1), new T.MeshPhysicalMaterial({ color, roughness: 0.1, transparent: true, opacity: 0.34, emissive: color, emissiveIntensity: 0.4, depthWrite: false })), i = new T.Mesh(new T.OctahedronGeometry(0.14), new T.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.7, roughness: 0.25 }))
    const cv = document.createElement('canvas'); cv.width = cv.height = 8; const base = new T.Mesh(new T.RingGeometry(0.34, 0.42, 32), new T.MeshBasicMaterial({ color, transparent: true, opacity: 0.7, side: T.DoubleSide })); base.rotation.x = -PI / 2; base.position.y = -0.68
    g.add(c, i, base); g.userData.core = i; c.castShadow = true; return g
  }
  peel() { const m = new T.MeshStandardMaterial({ color: '#ffd92e', roughness: 0.5, side: T.DoubleSide }), g = new T.Group(); const c = new Clay(); for (let i = 0; i < 4; i++) { const a = i * PI / 2 + 0.4; c.add(tube([cos(a) * 0.02, 0.1, sin(a) * 0.02], [cos(a) * 0.15, 0.09, sin(a) * 0.15], 0.03, 0.028), 0.02).add(tube([cos(a) * 0.15, 0.09, sin(a) * 0.15], [cos(a) * 0.25, 0.02, sin(a) * 0.25], 0.028, 0.012), 0.02) } c.add(tube([0, 0.1, 0], [0.01, 0.19, 0], 0.024, 0.014), 0.02); const o = new T.Mesh(fire(c, [-0.32, -0.02, -0.32], [0.32, 0.24, 0.32], 0.014, { ao: 0.03 }), m); o.castShadow = true; g.add(o); return g }
  ice() { return new T.Mesh(new T.BoxGeometry(1.05, 1.95, 0.95, 2, 3, 2), new T.MeshPhysicalMaterial({ color: '#a8ecff', transparent: true, opacity: 0.42, roughness: 0.06, emissive: '#3fb8e8', emissiveIntensity: 0.25, envMapIntensity: 2.4, depthWrite: false })) }
  bubble() { return new T.Mesh(new T.SphereGeometry(1.05, 32, 24), new T.MeshPhysicalMaterial({ color: '#bfeaff', transparent: true, opacity: 0.13, roughness: 0.02, iridescence: 1, envMapIntensity: 2.6, depthWrite: false })) }
  halo() { const g = new T.Group(), m = new T.MeshBasicMaterial({ color: new T.Color('#ffd23f').multiplyScalar(1.5) }), s = new T.Shape(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 0.03 : 0.07, a = i * PI / 5; s[i ? 'lineTo' : 'moveTo'](sin(a) * r, cos(a) * r) } const geo = new T.ExtrudeGeometry(s, { depth: 0.016, bevelEnabled: false }); for (let i = 0; i < 5; i++) { const o = new T.Mesh(geo, m); const a = i / 5 * PI * 2; o.position.set(cos(a) * 0.27, 0, sin(a) * 0.27); g.add(o) } return g }
  chicken() {
    const g = new T.Group(), c = new Clay().add(orb(0, 0.42, 0, 0.25, 0.22, 0.3)).add(tube([0, 0.5, 0.16], [0, 0.82, 0.24], 0.13, 0.1), 0.08).add(orb(0, 0.88, 0.25, 0.12), 0.05).add(tube([0, 0.5, -0.2], [0, 0.72, -0.4], 0.12, 0.04), 0.08)
    for (const s of [-1, 1]) c.add(orb(s * 0.22, 0.44, -0.02, 0.06, 0.14, 0.19), 0.03)
    const M = (k, r = 0.8) => new T.MeshStandardMaterial({ color: k, roughness: r, vertexColors: false }), put = (geo, m, x, y, z) => { const o = new T.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = true; g.add(o); return o }
    const bodyM = M('#fffaf0'); bodyM.vertexColors = true
    put(fire(c, [-0.36, 0.1, -0.52], [0.36, 1.08, 0.42], 0.022, { ao: 0.05 }), bodyM, 0, 0, 0)
    const red = new Clay(); for (let i = 0; i < 3; i++) red.add(orb(0, 1.0 + (i === 1 ? 0.03 : 0), 0.18 + i * 0.06, 0.045), 0.015); red.add(orb(0, 0.76, 0.35, 0.035, 0.05, 0.03), 0.01); put(fire(red, [-0.08, 0.68, 0.1], [0.08, 1.1, 0.42], 0.011, { ao: 0.02 }), M('#e23b3b', 0.5), 0, 0, 0)
    const beak = put(new T.ConeGeometry(0.045, 0.13, 10), M('#ffab2e', 0.4), 0, 0.87, 0.41); beak.rotation.x = PI / 2
    for (const s of [-1, 1]) { put(new T.SphereGeometry(0.026, 12, 10), M('#14101a', 0.1), s * 0.075, 0.915, 0.335) }
    g.userData.legs = [-1, 1].map((s) => { const l = new T.Group(); const a = new T.Mesh(new T.CylinderGeometry(0.018, 0.018, 0.26, 8), M('#ffab2e', 0.5)), f = new T.Mesh(new T.BoxGeometry(0.11, 0.022, 0.15), a.material); a.position.y = -0.13; f.position.set(0, -0.25, 0.04); l.add(a, f); l.position.set(s * 0.1, 0.27, 0); g.add(l); return l })
    return g
  }
}
