// Light trails, sparks, smoke, rain, petals, and the pools of light under cars.
import * as T from 'three'
import { shader } from './gfx.js'

const LEN = 44
/** Ribbons of tail light that hang in the air behind every racer. */
export class Trails {
  constructor(n) {
    this.n = n; const V = n * 2 * LEN * 2, ix = []
    this.p = new Float32Array(V * 3); this.c = new Float32Array(V * 4)
    for (let r = 0; r < n * 2; r++) for (let i = 0; i < LEN - 1; i++) { const a = (r * LEN + i) * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2) }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(this.p, 3).setUsage(T.DynamicDrawUsage)); g.setAttribute('aC', new T.BufferAttribute(this.c, 4).setUsage(T.DynamicDrawUsage)); g.setIndex(ix)
    this.mesh = new T.Mesh(g, shader({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide, vert: 'attribute vec4 aC;varying vec4 vC;varying float vE;void main(){vC=aC;vE=mod(float(gl_VertexID),2.)*2.-1.;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}', frag: 'varying vec4 vC;varying float vE;void main(){float e=1.-abs(vE);gl_FragColor=vec4((vC.rgb*pow(e,1.4)*1.9+vec3(1.)*pow(e,9.)*.8*smoothstep(.35,1.1,vC.a))*vC.a,1.);}' }))
    this.mesh.frustumCulled = false
    this.h = Array.from({ length: n * 2 }, () => [])
  }
  reset() { this.h.forEach((l) => (l.length = 0)); this.c.fill(0); this.mesh.geometry.attributes.aC.needsUpdate = true }
  /** Adds a point to ribbon r. a is brightness right now. */
  push(r, x, y, z, rx, rz, color, a, w) {
    const l = this.h[r], f = l[0]
    if (f && (f.x - x) ** 2 + (f.z - z) ** 2 < 0.8) { l[0] = { ...f, x, y, z, rx, rz } } else { l.unshift({ x, y, z, rx, rz, a, w, r: color.r, g: color.g, b: color.b }); if (l.length > LEN) l.pop() }
  }
  flush(dt) {
    for (let r = 0; r < this.h.length; r++) {
      const l = this.h[r]
      for (let i = 0; i < LEN; i++) {
        const q = l[Math.min(i, l.length - 1)], k = (r * LEN + i) * 2
        if (!q) { this.c[k * 4 + 3] = this.c[k * 4 + 7] = 0; continue }
        if (i < l.length && i) q.a *= 1 - dt * 1.5
        const fade = i >= l.length ? 0 : q.a * (1 - i / LEN) ** 1.3
        for (const [o, d] of [[0, -1], [1, 1]]) { const v = (k + o) * 3; this.p[v] = q.x + q.rx * q.w * d; this.p[v + 1] = q.y + d * q.w * 0.35; this.p[v + 2] = q.z + q.rz * q.w * d; this.c.set([q.r, q.g, q.b, fade], (k + o) * 4) }
      }
    }
    this.mesh.geometry.attributes.position.needsUpdate = this.mesh.geometry.attributes.aC.needsUpdate = true
  }
}

const MAX = 520
export class Sparks {
  constructor() {
    this.l = Array.from({ length: MAX }, () => ({ life: 0 })); this.i = 0
    this.p = new Float32Array(MAX * 3); this.c = new Float32Array(MAX * 4); this.d = new Float32Array(MAX * 2)
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(this.p, 3)); g.setAttribute('aC', new T.BufferAttribute(this.c, 4)); g.setAttribute('aD', new T.BufferAttribute(this.d, 2))
    this.px = { value: 900 }
    this.mesh = new T.Points(g, shader({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { uPx: this.px }, vert: 'attribute vec4 aC;attribute vec2 aD;varying vec4 vC;varying float vS;uniform float uPx;void main(){vC=aC;vS=aD.y;vec4 m=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(aD.x*uPx/max(-m.z,.3),420.);}', frag: 'varying vec4 vC;varying float vS;void main(){vec2 q=gl_PointCoord-.5;float r=length(q)*2.;float a=vS>.5?smoothstep(1.,.0,r)*(.5+.6*vn(gl_PointCoord*4.+vC.a*9.)):pow(max(1.-r,0.),1.6)*2.2;gl_FragColor=vec4(vC.rgb*vC.a*a,1.);}' }))
    this.mesh.frustumCulled = false; this.mesh.layers.set(1)
  }
  add(x, y, z, vx, vy, vz, color, k, life, size, smoke = 0, grow = 0) { const o = this.l[(this.i = (this.i + 1) % MAX)]; Object.assign(o, { x, y, z, vx, vy, vz, r: color.r * k, g: color.g * k, b: color.b * k, life, max: life, size, smoke, grow }) }
  step(dt, floor) {
    this.l.forEach((o, i) => {
      if (o.life > 0) {
        o.life -= dt
        if (!o.smoke) { o.vy -= 17 * dt; if (o.y < floor + 0.04 && o.vy < 0) { o.vy *= -0.45; o.vx *= 0.7; o.vz *= 0.7 } } else { o.vx *= 1 - dt * 1.6; o.vz *= 1 - dt * 1.6 }
        o.x += o.vx * dt; o.y += o.vy * dt; o.z += o.vz * dt; o.size += o.grow * dt
      }
      const a = o.life > 0 ? o.life / o.max : 0
      this.p.set([o.x ?? 0, o.y ?? -99, o.z ?? 0], i * 3); this.c.set([o.r ?? 0, o.g ?? 0, o.b ?? 0, o.smoke ? a * a : a], i * 4); this.d.set([a > 0 ? o.size : 0, o.smoke ? 1 : 0], i * 2)
    })
    for (const k of ['position', 'aC', 'aD']) this.mesh.geometry.attributes[k].needsUpdate = true
  }
}

/** Rain streaks or drifting petals in a box that travels with the camera. */
export class Weather {
  constructor() {
    const n = 2600, a = new Float32Array(n * 2 * 4)
    for (let i = 0; i < n; i++) { const v = [Math.random(), Math.random(), Math.random()]; a.set([...v, 0], i * 8); a.set([...v, 1], i * 8 + 4) }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 6), 3)); g.setAttribute('aS', new T.BufferAttribute(a, 4))
    this.vel = { value: new T.Vector3() }; this.off = { value: new T.Vector3() }; this.amt = { value: 0 }
    this.rain = new T.LineSegments(g, shader({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { uVel: this.vel, uOff: this.off, uAmt: this.amt }, vert: 'attribute vec4 aS;uniform vec3 uVel,uOff;uniform float uAmt;varying float vA;void main(){vec3 B=vec3(44.,24.,64.);vec3 p=mod(aS.xyz*B+uOff-cameraPosition,B)-B*.5+cameraPosition;p+=uVel*aS.w*.020;vec4 m=viewMatrix*vec4(p,1.);vA=(1.-aS.w*.8)*step(aS.x*.999,uAmt)*smoothstep(34.,8.,-m.z)*smoothstep(.4,2.5,-m.z);gl_Position=projectionMatrix*m;}', frag: 'varying float vA;void main(){gl_FragColor=vec4((uHor*.7+uLamp*.28+vec3(.10,.13,.2))*vA*.62,1.);}' }))
    const m = 420, b = new Float32Array(m * 4); for (let i = 0; i < b.length; i++) b[i] = Math.random()
    const h = new T.BufferGeometry(); h.setAttribute('position', new T.BufferAttribute(new Float32Array(m * 3), 3)); h.setAttribute('aS', new T.BufferAttribute(b, 4)); this.px = { value: 900 }; this.poff = { value: 0 }
    this.petals = new T.Points(h, shader({ transparent: true, depthWrite: false, uniforms: { uPx: this.px }, vert: 'attribute vec4 aS;uniform float uPx;varying float vR,vK;void main(){vec3 B=vec3(46.,18.,70.);vec3 q=aS.xyz*B;q.y-=uTime*(.7+aS.w*.8);q.x+=uTime*1.6+sin(uTime*1.3+aS.w*40.)*1.1;vec3 p=mod(q-cameraPosition,B)-B*.5+cameraPosition;vec4 m=viewMatrix*vec4(p,1.);vR=aS.w*30.+uTime*(1.+aS.x*3.);vK=.45+.55*abs(sin(uTime*2.+aS.y*30.));gl_Position=projectionMatrix*m;gl_PointSize=.17*uPx/max(-m.z,.6);}', frag: 'varying float vR,vK;void main(){vec2 q=gl_PointCoord-.5;float c=cos(vR),s=sin(vR);q=mat2(c,-s,s,c)*q;q.x/=vK;float d=length(q*vec2(1.5,1.))+.12*step(.0,q.y)*smoothstep(.1,.0,abs(q.x));if(d>.42)discard;gl_FragColor=vec4(mix(vec3(1.,.42,.68),vec3(1.,.8,.9),q.y+.5)*(.75+uLamp*.5),1.);}' }))
    for (const o of [this.rain, this.petals]) { o.frustumCulled = false; o.layers.set(1) }
  }
  step(dt, cv) { this.off.value.x += 3 * dt; this.off.value.y -= 21 * dt; for (const k of ['x', 'y', 'z']) this.off.value[k] = ((this.off.value[k] % 10560) + 10560) % 10560; this.vel.value.set(3 - cv.x, -21, -cv.z) }
}
