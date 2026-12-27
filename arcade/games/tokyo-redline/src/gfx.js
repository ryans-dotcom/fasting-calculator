// The renderer: shared shader code, mirrored wet-road pass, bloom, film finish.
import * as T from 'three'

export const col = (c, k = 1) => new T.Color(c).multiplyScalar(k)
/** Values every shader in the city can read. */
export const U = {
  uTime: { value: 0 }, uFog: { value: 0.0021 }, uTop: { value: col('#05041a') }, uMid: { value: col('#1c0f4a') }, uHor: { value: col('#7a1f7e') },
  uA: { value: col('#ff2a8a') }, uB: { value: col('#19d3ff') }, uC: { value: col('#b44dff') }, uLamp: { value: col('#ffb3e6') },
  uRefl: { value: null }, uReflM: { value: new T.Matrix4() }, uReflOn: { value: 1 }, uWet: { value: 0.7 }, uRain: { value: 0 }, uStreet: { value: 1 },
  uMoon: { value: new T.Vector3(0.35, 0.42, -0.84).normalize() }, uFlash: { value: 0 }, uTun: { value: 0 },
}
export const COMMON = /* glsl */ `
uniform float uTime,uFog,uWet,uRain,uStreet,uFlash,uReflOn,uTun;
uniform vec3 uTop,uMid,uHor,uA,uB,uC,uLamp,uMoon;
float h1(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+17.1;a*=.5;}return s;}
vec3 neon(float h){return h<.4?uA:h<.75?uB:uC;}
vec3 skyGrad(vec3 d){float y=max(d.y,0.);vec3 c=mix(uHor*.5,uMid,smoothstep(0.,.26,y));c=mix(c,uTop,smoothstep(.16,.75,y));return c+uFlash*vec3(.35,.4,.6)*(1.-y*.6);}
vec3 fogged(vec3 c,vec3 w){vec3 v=w-cameraPosition;float d=length(v);float f=1.-exp(-pow(d*uFog*(1.+uRain*.35),1.7));return mix(c,skyGrad(v/max(d,.01)),f);}
`
export function shader(o) {
  const { vert, frag, uniforms = {}, ...rest } = o
  return new T.ShaderMaterial({ uniforms: { ...U, ...uniforms }, vertexShader: COMMON + vert, fragmentShader: COMMON + frag, ...rest })
}

export function setTheme(t, rain) {
  U.uTop.value.set(t.top); U.uMid.value.set(t.mid); U.uHor.value.set(t.hor)
  U.uA.value.set(t.a); U.uB.value.set(t.b); U.uC.value.set(t.c); U.uLamp.value.set(t.lamp)
  U.uWet.value = Math.min(1, t.wet + rain * 0.35); U.uRain.value = rain; U.uStreet.value = t.street
}

/* ---------- pipeline ---------- */
const FULL = 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}'
const pass = (frag, uniforms, extra = {}) => new T.ShaderMaterial({ vertexShader: FULL, fragmentShader: 'varying vec2 vUv;' + frag, uniforms, depthTest: false, depthWrite: false, ...extra })

export class Pipeline {
  constructor(renderer) {
    this.r = renderer
    this.tier = 2; this.scale = 1; this.cap = 5e6
    this.quad = new T.Mesh(new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)).setAttribute('uv', new T.BufferAttribute(new Float32Array([0, 0, 2, 0, 0, 2]), 2)))
    this.quad.frustumCulled = false
    this.flat = new T.Scene(); this.flat.add(this.quad)
    this.cam = new T.Camera(); this.mirror = new T.PerspectiveCamera()
    this.down = pass(`uniform sampler2D t;uniform vec2 px;uniform float first;
      vec3 S(vec2 o){vec3 c=min(texture2D(t,vUv+o*px).rgb,vec3(24.));if(first>.5){float l=max(c.r,max(c.g,c.b));c*=smoothstep(.8,2.2,l);}return c;}
      vec4 K(vec3 c){float w=first>.5?1./(1.+max(c.r,max(c.g,c.b))*.6):1.;return vec4(c*w,w);}
      void main(){vec4 s=K(S(vec2(-1.)))+K(S(vec2(1.,-1.)))+K(S(vec2(-1.,1.)))+K(S(vec2(1.)));s+=K(S(vec2(0.)))*2.;
      s+=(K(S(vec2(-2.,0.)))+K(S(vec2(2.,0.)))+K(S(vec2(0.,-2.)))+K(S(vec2(0.,2.))))*.5;gl_FragColor=vec4(s.rgb/s.a,1.);}`, { t: { value: null }, px: { value: new T.Vector2() }, first: { value: 0 } })
    this.up = pass(`uniform sampler2D t;uniform vec2 px;uniform float k;void main(){vec3 s=texture2D(t,vUv).rgb*4.;
      s+=(texture2D(t,vUv+vec2(px.x,0.)).rgb+texture2D(t,vUv-vec2(px.x,0.)).rgb+texture2D(t,vUv+vec2(0.,px.y)).rgb+texture2D(t,vUv-vec2(0.,px.y)).rgb)*2.;
      s+=texture2D(t,vUv+px).rgb+texture2D(t,vUv-px).rgb+texture2D(t,vUv+vec2(px.x,-px.y)).rgb+texture2D(t,vUv+vec2(-px.x,px.y)).rgb;gl_FragColor=vec4(s/16.*k,1.);}`, { t: { value: null }, px: { value: new T.Vector2() }, k: { value: 1 } }, { blending: T.AdditiveBlending, transparent: true })
    this.film = pass(/* glsl */ `
      uniform sampler2D t,b;uniform float time,blur,ab,lines,rain,fade,bloom,aspect,hurt;uniform vec3 tint;uniform vec2 focus;
      float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
      vec2 drops(vec2 uv,float n,float sp){vec2 g=vec2(n*aspect,n*.55);vec2 p=uv*g;float cx=floor(p.x);p.y+=time*sp*(.35+h2(vec2(cx,3.)))+h2(vec2(cx,9.))*9.;vec2 id=floor(p),f=fract(p)-.5;float r=h2(id);if(r>.38)return vec2(0.);
        f-=vec2(h2(id+4.)-.5,h2(id+7.)-.5)*.5;f.y*=.62;float d=length(f),s=.05+.12*h2(id+2.);return d<s?-f*(1.-d/s)*1.1/g*2.2:vec2(0.);}
      vec3 tone(vec3 x){ // keeps neon colours saturated on their way to white
        float m=max(x.r,max(x.g,x.b))+1e-4;vec3 hue=x/m;float y=1.-exp(-m*1.12);vec3 a=hue*y;vec3 w=1.-exp(-x*1.12);vec3 c=mix(a,w,.42);return mix(c,vec3(y),smoothstep(3.,14.,m)*.55);}
      void main(){
        vec2 uv=vUv;if(rain>.01)uv+=(drops(uv,9.,.18)+drops(uv+.37,17.,.09))*rain;
        vec2 c=uv-focus;float r=length(c*vec2(aspect>1.?1.:aspect,1.));
        float bl=blur*smoothstep(.1,.85,r),ca=ab*(.25+r*r*3.);
        vec3 col=vec3(0.);float j=h2(gl_FragCoord.xy+fract(time)*61.);
        for(int i=0;i<8;i++){float f=(float(i)+j)/8.;vec2 o=c*(1.-bl*f);col+=vec3(texture2D(t,focus+o*(1.-ca)).r,texture2D(t,focus+o).g,texture2D(t,focus+o*(1.+ca)).b);}
        col/=8.;
        vec3 gl=texture2D(b,uv).rgb;col+=gl*bloom*.42;
        if(lines>.01){float a=atan(c.y,c.x*aspect);float n=h2(vec2(floor(a*70.),floor(time*22.)));float s=smoothstep(.985,1.,n)*smoothstep(.36,.8,r+h2(vec2(floor(a*70.),1.))*.12);col+=s*lines*mix(vec3(.6,.9,1.),tint,.5)*.55;}
        col*=mix(1.,.3,smoothstep(.45,1.12,r*1.15));
        col=tone(col);
        col=max(col-.012,0.)*1.012;col=mix(col,col*col*(3.-2.*col),.55);
        float l=dot(col,vec3(.2,.7,.1));col=mix(vec3(l),col,1.2);
        col+=vec3(.004,.002,.010)*(1.-l);
        col=mix(col,vec3(.9,.05,.12),hurt*smoothstep(.25,.8,r)*.5);
        col=pow(max(col,0.),vec3(1./2.2));
        col+=(h2(gl_FragCoord.xy*.7+fract(time*7.)*91.)-.5)*.028;
        gl_FragColor=vec4(col*fade,1.);
      }`, { t: { value: null }, b: { value: null }, time: { value: 0 }, blur: { value: 0 }, ab: { value: 0.002 }, lines: { value: 0 }, rain: { value: 0 }, fade: { value: 1 }, bloom: { value: 1 }, aspect: { value: 1.6 }, hurt: { value: 0 }, tint: { value: col('#fff') }, focus: { value: new T.Vector2(0.5, 0.52) } })
    this.plane = new T.Plane(); this.clip = new T.Vector4(); this.q = new T.Vector4()
  }
  size(w, h) {
    const want = Math.min(devicePixelRatio || 1, 2), d = Math.min(want, Math.sqrt(this.cap / (w * h))) * this.scale, W = Math.max(2, Math.round(w * d)), H = Math.max(2, Math.round(h * d))
    this.r.setPixelRatio(1); this.r.setSize(W, H, false)
    for (const t of [this.main, this.refl, ...(this.mips ?? [])]) t?.dispose()
    const rt = (x, y, o = {}) => new T.WebGLRenderTarget(Math.max(1, x | 0), Math.max(1, y | 0), { type: T.HalfFloatType, depthBuffer: false, ...o })
    this.main = rt(W, H, { depthBuffer: true, samples: this.tier === 2 ? 4 : this.tier === 1 ? 2 : 0 })
    const rk = this.tier === 2 ? 0.6 : this.tier === 1 ? 0.42 : 0.3
    this.refl = rt(W * rk, H * rk, { depthBuffer: true, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter })
    this.mips = []
    for (let i = 0, x = W / 2, y = H / 2; i < (this.tier ? 7 : 6) && Math.min(x, y) > 3; i++, x /= 2, y /= 2) this.mips.push(rt(x, y))
    this.film.uniforms.aspect.value = W / H
    U.uRefl.value = this.refl.texture
  }
  draw(mat, target) { this.quad.material = mat; this.r.setRenderTarget(target); this.r.render(this.flat, this.cam) }
  /** Draws the scene as seen in a wet road through point p facing up along n. */
  reflect(scene, cam, p, n) {
    const m = this.mirror, view = new T.Vector3().subVectors(p, cam.position)
    if (view.dot(n) > 0) return
    m.position.copy(view.reflect(n).negate().add(p))
    const rot = new T.Matrix4().extractRotation(cam.matrixWorld), look = new T.Vector3(0, 0, -1).applyMatrix4(rot).add(cam.position)
    const tgt = new T.Vector3().subVectors(p, look).reflect(n).negate().add(p)
    m.up.set(0, 1, 0).applyMatrix4(rot).reflect(n); m.lookAt(tgt)
    m.near = cam.near; m.far = cam.far; m.updateMatrixWorld(); m.projectionMatrix.copy(cam.projectionMatrix)
    U.uReflM.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(m.projectionMatrix).multiply(m.matrixWorldInverse)
    // Cut away everything under the road.
    this.plane.setFromNormalAndCoplanarPoint(n, p).applyMatrix4(m.matrixWorldInverse)
    const c = this.clip.set(this.plane.normal.x, this.plane.normal.y, this.plane.normal.z, this.plane.constant), P = m.projectionMatrix.elements, q = this.q
    q.x = (Math.sign(c.x) + P[8]) / P[0]; q.y = (Math.sign(c.y) + P[9]) / P[5]; q.z = -1; q.w = (1 + P[10]) / P[14]
    c.multiplyScalar(2 / c.dot(q)); P[2] = c.x; P[6] = c.y; P[10] = c.z + 1; P[14] = c.w
    m.projectionMatrixInverse.copy(m.projectionMatrix).invert()
    m.layers.set(0)
    this.r.setRenderTarget(this.refl); this.r.clear(); this.r.render(scene, m)
  }
  render(scene, cam) {
    const { r, mips } = this
    cam.layers.enable(1)
    r.setRenderTarget(this.main); r.clear(); r.render(scene, cam)
    r.autoClear = false
    let src = this.main
    mips.forEach((m, i) => { const u = this.down.uniforms; u.t.value = src.texture; u.px.value.set(1 / src.width, 1 / src.height); u.first.value = i ? 0 : 1; this.draw(this.down, m); src = m })
    for (let i = mips.length - 1; i > 0; i--) { const u = this.up.uniforms; u.t.value = mips[i].texture; u.px.value.set(1 / mips[i].width, 1 / mips[i].height); u.k.value = 0.72; this.draw(this.up, mips[i - 1]) }
    this.film.uniforms.t.value = this.main.texture; this.film.uniforms.b.value = mips[0].texture; this.film.uniforms.time.value = U.uTime.value % 100
    this.draw(this.film, null)
    r.autoClear = true
  }
}

/* ---------- lit material: cars, street furniture, towers ---------- */
/*
 * One material draws every solid thing. Each vertex says what it is made of (aMat.x):
 * 0 matte, 1 paint, 2 glass, 3 chrome, 4 lamp that is always on, 5 brake lamp, 6 underglow colour lamp.
 * Shiny surfaces reflect a neon street worked out in the shader, so light slides over the bodywork as it moves.
 */
const LIT_V = /* glsl */ `
attribute vec3 color;attribute vec2 aMat;
#ifdef USE_INSTANCING
attribute vec3 aPaint;attribute vec3 aGlow;
#else
uniform vec3 uPaint,uGlow;
#endif
varying vec3 vC,vN,vNo,vVo,vPo,vW,vPaint,vGlow;varying vec2 vM;
void main(){
  #ifdef USE_INSTANCING
  mat4 M=modelMatrix*instanceMatrix;vPaint=aPaint;vGlow=aGlow;
  #else
  mat4 M=modelMatrix;vPaint=uPaint;vGlow=uGlow;
  #endif
  vec4 w=M*vec4(position,1.);vW=w.xyz;vC=color;vM=aMat;vNo=normal;vPo=position;
  vN=normalize(mat3(M)*normal);
  #ifdef CAR
  vVo=position-(inverse(M)*vec4(cameraPosition,1.)).xyz;
  #else
  vVo=vW-cameraPosition;
  #endif
  gl_Position=projectionMatrix*viewMatrix*w;
}`
const LIT_F = /* glsl */ `
uniform vec3 uFlip;uniform float uS,uBrake,uLat,uShow;
varying vec3 vC,vN,vNo,vVo,vPo,vW,vPaint,vGlow;varying vec2 vM;
// The street around a car, as seen in its paint.
vec3 street(vec3 p,vec3 r,float soft){
  vec3 c=skyGrad(normalize(r+vec3(0.,.0,0.)))*(r.y>0.?.9:.25);
  if(r.y>.04){float t=(8.-p.y)/r.y;float z=uS-p.z-r.z*t,x=p.x+uLat+r.x*t;float f=abs(fract(z/18.)-.5)*18.;
    float bar=smoothstep(1.6+soft*3.,.3,f-.2)*smoothstep(2.6+soft*3.,1.2,abs(abs(x)-5.2)-.2);c+=mix(uLamp,vec3(1.),.35)*bar*3.4/(1.+t*.04);
    float run=smoothstep(.55+soft,.1,abs(abs(x)-9.6))*.9;c+=neon(h1(floor(z/40.)))*run;}
  float ax=max(abs(r.x),.02),t=(11.-sign(r.x)*(p.x+uLat))/ax;float z=uS-p.z-r.z*t,y=p.y+r.y*t;
  if(y>0.&&y<34.&&abs(r.x)>.05){vec2 g=vec2(z/5.5,y/3.2),i=floor(g),f=fract(g);float side=r.x>0.?31.:0.;float h=h2(i+side);
    float m=smoothstep(0.,.18+soft*.3,f.x)*smoothstep(1.,.82-soft*.3,f.x)*smoothstep(0.,.2+soft*.3,f.y)*smoothstep(1.,.8-soft*.3,f.y);
    float k=step(.52,h)*m*exp(-y*.045)*smoothstep(90.,20.,t);c+=mix(neon(fract(h*7.3)),vec3(1.,.85,.65),step(.86,h))*k*2.3;}
  if(r.y<0.){float q=-p.y/min(r.y,-.02);c=mix(c,uHor*.12+vGlow*exp(-abs(p.x+r.x*q)*.35)*.35,smoothstep(0.,-.12,r.y));}
  return mix(c,vec3(.02)+uLamp*.12*step(.8,fract((uS-p.z)/12.)),uTun*.6);
}
void main(){
  vec3 n=normalize(vN),v=normalize(vW-cameraPosition);if(!gl_FrontFacing)n=-n;
  float kind=floor(vM.x+.5);vec3 c;
  float up=n.y*.5+.5;
  vec3 amb=mix(uHor*.3,uMid*.7+uHor*.22,up)+uLamp*.13*max(n.y,0.)+uA*.16*max(n.x,0.)+uB*.16*max(-n.x,0.)+uFlash*.5;
  if(kind<.5){c=vC*(amb+.05)*(1.+vM.y);}
  else if(kind<3.5){
    #ifdef CAR
    vec3 no=normalize(vNo),vo=normalize(vVo);if(dot(no,vo)>0.)no=-no;vec3 R=reflect(vo,no);float nv=max(dot(-vo,no),0.);
    float fr=pow(1.-nv,5.);
    if(kind<1.5){
      vec3 base=mix(vPaint,uFlip,pow(1.-nv,2.2)*.75)*vC;
      float key=max(dot(no,normalize(vec3(-.35,.8,.45))),0.);
      vec3 H=normalize(normalize(vec3(-.35,.8,.45))-vo);float fl=pow(max(dot(no,H),0.),18.);
      c=base*(amb*.55+key*mix(uLamp,vec3(1.),.5)*.42)+base*fl*.55;
      float sp=h2(floor(vPo.zy*520.+vPo.x*241.));c+=base*step(.972,sp)*(.06+fl*2.2)*(1.-smoothstep(3.5,8.,length(vW-cameraPosition)));
      c+=street(vPo,R,.0)*(.11+.85*fr)+street(vPo,R,.8)*base*.42;
      c+=vGlow*smoothstep(.55,.1,vPo.y)*max(-no.y*.5+.5,.2)*.55;
    }else if(kind<2.5){c=vC*.05+street(vPo,R,.05)*(.16+.8*fr);}
    else{c=vC*street(vPo,R,.6)*1.1+vC*amb*.3;}
    #else
    vec3 R=reflect(v,n);c=vC*amb+skyGrad(R)*(.3+.6*pow(1.-max(dot(-v,n),0.),4.));if(kind<1.5)c+=vPaint*vC*amb*2.;
    #endif
  }else if(kind<4.5)c=vC*vM.y;
  else if(kind<5.5)c=vC*vM.y*(.75+uBrake*2.4);
  else if(kind<6.5)c=vGlow*vM.y;
  else c=vPaint*vM.y;
  gl_FragColor=vec4(fogged(c,vW),1.);
}`
export const lit = (o = {}, car = false) => shader({ vert: LIT_V, frag: LIT_F, defines: car ? { CAR: 1 } : {}, uniforms: { uPaint: { value: col('#fff') }, uFlip: { value: col('#f0f') }, uGlow: { value: col('#0ff') }, uS: { value: 0 }, uLat: { value: 0 }, uBrake: { value: 0 }, uShow: { value: 0 } }, ...o })

/* ---------- geometry kit ---------- */
/** Gives a geometry one material and colour so it can be merged with others. */
export function dress(geo, color, kind = 0, value = 0) {
  const g = geo.index ? geo.toNonIndexed() : geo, n = g.attributes.position.count, c = new T.Color(color), a = new Float32Array(n * 3), m = new Float32Array(n * 2)
  for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; m[i * 2] = kind; m[i * 2 + 1] = value }
  g.setAttribute('color', new T.BufferAttribute(a, 3)); g.setAttribute('aMat', new T.BufferAttribute(m, 2))
  g.deleteAttribute('uv')
  return g
}
export function join(list) {
  const out = new T.BufferGeometry()
  for (const [name, size] of [['position', 3], ['normal', 3], ['color', 3], ['aMat', 2]]) {
    const a = new Float32Array(list.reduce((s, g) => s + g.attributes.position.count, 0) * size); let o = 0
    for (const g of list) { a.set(g.attributes[name].array, o); o += g.attributes[name].array.length }
    out.setAttribute(name, new T.BufferAttribute(a, size))
  }
  return out
}
export const box = (w, h, d, x, y, z, color, kind = 0, value = 0) => dress(new T.BoxGeometry(w, h, d).translate(x, y, z), color, kind, value)
/** A bar between two points, for lattices and cables. */
export function bar(a, b, r, color, kind = 0, value = 0) {
  const A = new T.Vector3(...a), B = new T.Vector3(...b), l = A.distanceTo(B)
  return dress(new T.BoxGeometry(r, r, l).applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 0, 1), B.clone().sub(A).normalize())).translate((A.x + B.x) / 2, (A.y + B.y) / 2, (A.z + B.z) / 2), color, kind, value)
}
/** Many copies in one draw call. list: {m: Matrix4, paint, glow} plus extra attributes as arrays. */
export function copies(geo, mat, list, extra = {}) {
  const g = new T.BufferGeometry()
  for (const k in geo.attributes) g.setAttribute(k, geo.attributes[k])
  if (geo.index) g.setIndex(geo.index)
  const mesh = new T.InstancedMesh(g, mat, list.length)
  list.forEach((o, i) => mesh.setMatrixAt(i, o.m))
  for (const [name, size] of Object.entries(extra)) { const a = new Float32Array(list.length * size); list.forEach((o, i) => { const v = o[name]; if (size === 1) a[i] = v; else if (v?.isColor) a.set([v.r, v.g, v.b], i * 3); else if (v) a.set(v, i * size) }); g.setAttribute(name, new T.InstancedBufferAttribute(a, size)) }
  mesh.frustumCulled = false
  return mesh
}
export const mat4 = (x, y, z, ry = 0, sx = 1, sy = sx, sz = sx) => new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), ry), new T.Vector3(sx, sy, sz))
