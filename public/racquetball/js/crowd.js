// The people in the stands: hundreds of little fans drawn in one go, with faces, hair, hats and foam fingers.
import * as T from 'three'
const { random, max, min, floor } = Math

/** Glues shapes together. Each piece is [geometry, part, gear, up, side]. */
function glue(list) {
  const pos = [], nor = [], tag = [], ix = []
  for (const [g, part, gear = 0, up = 0] of list) {
    const o = pos.length / 3, n = g.attributes.position.count
    pos.push(...g.attributes.position.array); nor.push(...g.attributes.normal.array)
    for (let i = 0; i < n; i++) tag.push(part, gear, up)
    ix.push(...(g.index ? [...g.index.array] : Array.from({ length: n }, (_, i) => i)).map((v) => v + o))
  }
  const b = new T.InstancedBufferGeometry()
  b.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); b.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); b.setAttribute('tag', new T.Float32BufferAttribute(tag, 3)); b.setIndex(ix)
  return b
}
const sph = (r, x, y, z, sx = 1, sy = 1, sz = 1, a = 12, b = 9) => new T.SphereGeometry(r, a, b).scale(sx, sy, sz).translate(x, y, z)
// parts: 0 shirt, 1 skin, 2 hair, 3 dark, 4 white, 5 accent, 6 mouth
function fan() {
  const arm = (s) => [[new T.CapsuleGeometry(0.05, 0.2, 3, 7).rotateZ(-s * 0.5).translate(s * 0.27, 0.9, 0.03), 0, 0, 1], [new T.CapsuleGeometry(0.04, 0.2, 3, 7).rotateZ(-s * 0.16).translate(s * 0.36, 1.13, 0.05), 1, 0, 1], [sph(0.056, s * 0.385, 1.29, 0.055, 1, 1, 0.8, 8, 6), 1, 0, 1]]
  return glue([
    [new T.CapsuleGeometry(0.19, 0.4, 5, 14).scale(1, 1, 0.82).translate(0, 0.54, 0), 0],
    [sph(0.165, 0, 1.13, 0, 1, 1.06, 0.98, 16, 12), 1], [sph(0.03, 0, 1.11, 0.165, 1, 0.9, 1, 7, 5), 1],
    ...[-1, 1].flatMap((s) => [[sph(0.043, s * 0.062, 1.155, 0.135, 1, 1.15, 0.6, 9, 7), 4], [sph(0.023, s * 0.06, 1.152, 0.163, 1, 1.1, 0.5, 7, 5), 3], [sph(0.035, s * 0.165, 1.12, 0, 0.5, 1, 0.8, 7, 5), 1]]),
    [sph(0.062, 0, 1.04, 0.135, 1.1, 1, 0.55, 10, 7), 6],
    ...arm(-1), ...arm(1),
    [new T.SphereGeometry(0.178, 14, 8, 0, 6.2832, 0, 1.35).rotateX(-0.42).translate(0, 1.15, -0.012), 2, 1],
    [new T.SphereGeometry(0.182, 14, 10, 0, 6.2832, 0, 1.9).rotateX(-0.75).translate(0, 1.14, -0.02), 2, 2], [sph(0.09, 0, 1.33, -0.07, 1, 1, 1, 10, 7), 2, 2],
    [new T.SphereGeometry(0.18, 14, 7, 0, 6.2832, 0, 1.25).rotateX(-0.15).translate(0, 1.16, 0), 5, 3], [new T.CylinderGeometry(0.13, 0.13, 0.018, 14).scale(1, 1, 1.25).translate(0, 1.205, 0.15), 5, 3],
    ...[0, 1, 2, 3, 4, 5, 6].map((i) => [sph(0.098, Math.cos(i * 0.9) * 0.125, 1.24 + (i % 2) * 0.05, Math.sin(i * 0.9) * 0.1 - 0.05, 1, 1, 1, 8, 6), 2, 4]),
    [new T.BoxGeometry(0.17, 0.23, 0.07).translate(0.4, 1.45, 0.06), 5, 5, 1], [new T.CapsuleGeometry(0.043, 0.2, 3, 8).translate(0.37, 1.67, 0.06), 5, 5, 1], [new T.SphereGeometry(0.178, 14, 8, 0, 6.2832, 0, 1.35).rotateX(-0.42).translate(0, 1.15, -0.012), 2, 5],
  ])
}
const HAIRS = ['#241a16', '#3a2418', '#1a1420', '#7c4a24', '#c9973f', '#8a2f1c', '#d9d6de', '#5a3a28', '#ff4fa3']

export function makeCrowd(c, seats, n, uTime, uHype) {
  const shirts = c.ghosts ? ['#b9c4ff', '#d9dcff', '#a8f0e0'] : ['#d9432f', '#2f6f9f', '#f4c542', '#f2f2f0', '#13b8a6', '#7b3fd0', '#ff7ac0', '#33363f', '#3a9c5a', c.trim, c.trim], skins = c.ghosts ? ['#e4e8ff'] : ['#f0c8a4', '#e0a070', '#c98a5e', '#8d5a3b', '#6a4028', '#f3d3bd']
  const geo = fan(), col = new T.Color(), pick = (a) => a[floor(random() * a.length)]
  const at = (name, size, f) => { const a = new Float32Array(n * size); for (let i = 0; i < n; i++) a.set(f(i), i * size); geo.setAttribute(name, new T.InstancedBufferAttribute(a, size)) }
  const rgb = (s) => { col.set(s); return [col.r, col.g, col.b] }
  at('iShirt', 3, () => rgb(pick(shirts))); at('iSkin', 3, () => rgb(pick(skins))); at('iHair', 3, () => rgb(c.ghosts ? '#c9d2ff' : pick(HAIRS)))
  at('iWho', 2, () => [random() < 0.1 ? 5 : 1 + floor(random() * 4), random()])
  const mat = new T.MeshStandardMaterial({ roughness: 0.82, transparent: !!c.ghosts, opacity: c.ghosts ? 0.5 : 1, emissive: c.ghosts ? '#5a68c8' : '#000', emissiveIntensity: 0.6 })
  const accent = new T.Color(c.trim)
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uTime, uHype, uAcc: { value: accent } })
    s.vertexShader = 'uniform float uTime,uHype;uniform vec3 uAcc;attribute vec3 tag,iShirt,iSkin,iHair;attribute vec2 iWho;varying vec3 vC;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      float ph=iWho.y, hp=smoothstep(ph*.55,ph*.55+.35,uHype), beat=abs(sin(uTime*(5.2+ph*2.6)+ph*6.28));
      if(tag.y>.5&&abs(tag.y-iWho.x)>.5) transformed=vec3(0.,1.1,0.);
      if(tag.x>5.5){ float o=.28+hp*(.75+.35*sin(uTime*9.+ph*9.)); transformed.y=1.04+(transformed.y-1.04)*o; }
      if(tag.z>.5){ float s=sign(transformed.x); vec2 q=vec2(abs(transformed.x)-.2,transformed.y-.82); float a=mix(2.55+ph*.25,.0,hp)+sin(uTime*(7.+ph*3.)+ph*8.+s)*.22*hp; q=vec2(q.x*cos(a)+q.y*sin(a),-q.x*sin(a)+q.y*cos(a)); transformed.x=s*(q.x+.2); transformed.y=q.y+.82; }
      float lean=sin(uTime*1.3+ph*20.)*.05+sin(uTime*5.+ph*3.)*.06*hp; transformed.x+=lean*transformed.y; transformed.y+=beat*hp*.3; transformed.y*=1.+(beat-.5)*hp*.06;
      vC=tag.x<.5?iShirt:tag.x<1.5?iSkin:tag.x<2.5?iHair:tag.x<3.5?vec3(.02):tag.x<4.5?vec3(.9):tag.x<5.5?uAcc:vec3(.16,.02,.03);`)
    s.fragmentShader = 'varying vec3 vC;\n' + s.fragmentShader.replace('vec4 diffuseColor = vec4( diffuse, opacity );', 'vec4 diffuseColor = vec4( diffuse*vC, opacity );')
  }
  const o = new T.InstancedMesh(geo, mat, n), m = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler(), v = new T.Vector3(), sc = new T.Vector3(); o.frustumCulled = false
  for (let i = 0; i < n; i++) { const s = seats[i], k = 0.92 + random() * 0.24; o.setMatrixAt(i, m.compose(v.set(s[0], s[1], s[2]), q.setFromEuler(e.set(0, s[3] + (random() - 0.5) * 0.3, 0)), sc.set(k * (0.94 + random() * 0.16), k, k))) }
  return o
}

/** Tiny camera flashes that go off around the stands when something good happens. */
export function sparkles(seats, uTime, uHype) {
  const n = min(110, seats.length), p = new Float32Array(n * 3), b = new T.BufferGeometry()
  for (let i = 0; i < n; i++) p.set([seats[i][0], seats[i][1] + 1.3, seats[i][2]], i * 3)
  b.setAttribute('position', new T.BufferAttribute(p, 3)); b.setAttribute('r', new T.BufferAttribute(Float32Array.from({ length: n }, random), 1))
  const o = new T.Points(b, new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { uTime, uHype }, vertexShader: 'attribute float r;uniform float uTime,uHype;varying float k;void main(){float c=fract(uTime*(.32+r*.25)+r*17.);k=smoothstep(.45,.9,uHype)*step(fract(sin(floor(uTime*(.32+r*.25)+r*17.)*91.7+r*40.)*517.),.55)*exp(-c*16.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=k*900./gl_Position.w;}', fragmentShader: 'varying float k;void main(){vec2 q=gl_PointCoord*2.-1.;float d=length(q),s=max(0.,1.-d);float x=max(0.,1.-abs(q.x)*14.)*s+max(0.,1.-abs(q.y)*14.)*s;gl_FragColor=vec4(vec3(1.,.97,.9)*(s*s*s*1.6+x*.8)*k,1.);}' })); o.frustumCulled = false
  return o
}

/** Specks of dust turning in the light. */
export function dust(W, H, L, color, uTime) {
  const n = 170, p = new Float32Array(n * 3), b = new T.BufferGeometry(); for (let i = 0; i < n; i++) p.set([(random() - 0.5) * W, random() * H, random() * L], i * 3)
  b.setAttribute('position', new T.BufferAttribute(p, 3))
  const o = new T.Points(b, new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { uTime, c: { value: new T.Color(color) }, uK: { value: 1 } }, vertexShader: `uniform float uTime;varying float k;void main(){vec3 p=position;float i=float(gl_VertexID);p.y=mod(p.y+uTime*(.03+fract(i*.37)*.04),${H.toFixed(1)});p.x+=sin(uTime*.23+i)*.3;p.z+=cos(uTime*.19+i*1.7)*.3;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);k=(.35+.65*sin(uTime*.8+i*2.)*sin(uTime*.8+i*2.))*smoothstep(1.,3.,gl_Position.w);gl_PointSize=clamp(17./gl_Position.w,1.5,9.);}`, fragmentShader: 'uniform vec3 c;uniform float uK;varying float k;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(c*k*uK*.3*smoothstep(.5,.0,d),1.);}' })); o.frustumCulled = false
  return o
}

/** An LED ticker. say(text) changes what scrolls past. */
export class Ticker {
  constructor(w, h, color, uTime) {
    const c = this.cv = document.createElement('canvas'); c.width = 2048; c.height = 64; this.t = new T.CanvasTexture(c); this.t.wrapS = T.RepeatWrapping; this.t.colorSpace = T.NoColorSpace
    this.u = { map: { value: this.t }, uTime, c: { value: new T.Color(color) }, k: { value: 1 }, hot: { value: 0 } }
    this.mesh = new T.Mesh(new T.PlaneGeometry(w, h), new T.ShaderMaterial({ uniforms: this.u, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `uniform sampler2D map;uniform float uTime,k,hot;uniform vec3 c;varying vec2 u;void main(){vec2 n=vec2(${Math.round(w * 40)}.,${Math.round(h * 40)}.),g=floor(u*n)+.5,f=fract(u*n)-.5;vec2 s=vec2(g.x/n.x*${(w / h * 64 / 2048).toFixed(4)}+uTime*.028*(1.+hot),g.y/n.y);float a=texture2D(map,s).r,fw=fwidth(u.x*n.x);float dot_=mix(smoothstep(.5,.3,length(f)),.55,smoothstep(.25,.8,fw));vec3 q=mix(c,vec3(1.),hot*.5);gl_FragColor=vec4(vec3(.012)+q*(a*2.2*(1.+hot)+.035)*dot_*k,1.);}` }))
    this.say(this.idle = '')
  }
  say(text) { if (this.text === text) return; this.text = text; const x = this.cv.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, 2048, 64); x.fillStyle = '#fff'; x.font = '54px Anton, Impact, sans-serif'; x.textBaseline = 'middle'; const one = text + '     ', w = x.measureText(one).width || 1, k = max(1, Math.round(2048 / w)); x.save(); x.scale(2048 / (w * k), 1); for (let i = 0; i < k; i++) x.fillText(one, i * w, 34); x.restore(); this.t.needsUpdate = true }
}
