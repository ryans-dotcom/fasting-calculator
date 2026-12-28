// Light, haze, sky and the final picture. Everything in the scene shares the uniforms in U.
import * as T from 'three'

/** The world repeats every LAP metres. In the Hollow: river forest first, then the open lake. */
export const LAP = 960
export const SUN = new T.Vector3(0.62, 0.74, -0.62).normalize()
/** Which world is loaded: the Hollow, or the Lagoon (open sky all the way round). */
export const place = { lagoon: false }
const step01 = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t) }
/** 0 under the trees, 1 under open sky. The shader copy below must match. */
export const openAt = (s) => { if (place.lagoon) return 1; const m = ((s % LAP) + LAP) % LAP; return step01(430, 505, m) * (1 - step01(880, 950, m)) }

const col = (r, g, b) => ({ value: new T.Color(r, g, b) })
export const U = {
  uTime: { value: 0 }, uLight: { value: null }, uSun: { value: SUN.clone() }, uOpen: { value: 0 }, uAhead: { value: 0 }, uNear: { value: 62 }, uIsle: { value: 0 }, uEx: { value: 1 },
  uSunCol: col(5, 4, 2.6), uAmbT: col(0.4, 0.5, 0.35), uAmbB: col(0.1, 0.12, 0.05), // sunlight, light from above, light from below
  uHazeA: col(0.40, 0.56, 0.80), uHazeB: col(1, 0.93, 0.80), uHazeK: { value: 0.00165 }, // open-air haze: away from the sun, towards it, how thick
}

// ---- Shader pieces that every material uses ----
/** Film-like response, then the screen's own encoding. Done per material, so every edge is smoothed in the final colours. */
export const SHOW = `
uniform float uEx;
vec3 show(vec3 x){x*=uEx;const mat3 A=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);
x=A*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);x=clamp(B*x,0.,1.);return mix(x*12.92,1.055*pow(x,vec3(1./2.4))-.055,step(.0031308,x));}`
export const AIR = `
uniform float uTime,uOpen,uAhead,uIsle,uHazeK;uniform sampler2D uLight;uniform vec3 uSun,uSunCol,uAmbT,uAmbB,uHazeA,uHazeB;
float openAt(float z){if(uIsle>.5)return 1.;float s=mod(-z,${LAP}.);return smoothstep(430.,505.,s)*(1.-smoothstep(880.,950.,s));}
// Sunlight falling through a canopy that is never drawn: pools of light with deep shade between them.
float dapple(vec3 p){
  float o=openAt(p.z);if(o>.99)return 1.;
  vec2 q=p.xz-uSun.xz/uSun.y*p.y;q.y=mod(q.y,${LAP}.);
  float a=texture2D(uLight,q/40.+vec2(sin(uTime*.31)*.004,uTime*.0011)).g,b=texture2D(uLight,q.yx/16.+vec2(uTime*.0013,sin(uTime*.4)*.005)).g,w=texture2D(uLight,q/120.+.37).b;
  float d=smoothstep(.34,.80,a*.80+b*.42+(w-.5)*.9);
  return mix(.015+d*1.15,1.,max(o,smoothstep(17.,27.,p.y)*.75));}
vec4 hazeAt(vec3 p,float dist){
  vec3 v=normalize(p-cameraPosition);float o=.5*(uOpen+openAt(p.z)),k=max(dot(v,uSun),0.);
  float dens=mix(.0072,uHazeK,smoothstep(0.,.8,o))*mix(1.,exp(-max(p.y,0.)*.03),.6);
  float f=1.-exp(-max(dist-9.,0.)*dens);
  vec3 shade=mix(vec3(.060,.115,.060),uHazeA,o),lit=mix(vec3(.72,.70,.36),uHazeB,o);
  return vec4(mix(shade,lit,pow(k,3.)*mix(.62,.5,o)),f);}
vec3 haze(vec3 c,vec3 p,float dist){vec4 h=hazeAt(p,dist);return mix(c,h.rgb,h.a);}
`
const C = T.ShaderChunk
C.fog_pars_vertex = '#ifdef USE_FOG\nvarying float vFogDepth;varying vec3 vWP;\n#endif'
C.fog_vertex = `#ifdef USE_FOG
vFogDepth=-mvPosition.z;vec4 wP_=vec4(transformed,1.);
#ifdef USE_INSTANCING
wP_=instanceMatrix*wP_;
#endif
vWP=(modelMatrix*wP_).xyz;
#endif`
C.fog_pars_fragment = `#ifdef USE_FOG
uniform vec3 fogColor;uniform float fogNear,fogFar;varying float vFogDepth;varying vec3 vWP;
${AIR}${SHOW}
#endif
vec3 gSun=vec3(0.),gSunDir=vec3(0.,1.,0.);`
C.fog_fragment = '#ifdef USE_FOG\ngl_FragColor.rgb=show(haze(gl_FragColor.rgb,vWP,vFogDepth));\n#endif'
{
  const from = 'vDirectionalShadowCoord[ i ] ) : 1.0;\n\t\t#endif'
  if (!C.lights_fragment_begin.includes(from)) throw new Error('three.js changed its directional light shader')
  C.lights_fragment_begin = C.lights_fragment_begin.replace(from, `${from}
		#ifdef USE_FOG
		#ifdef HERO
		directLight.color *= mix( .30, .48, dapple( vWP ) );
		#else
		directLight.color *= dapple( vWP );
		#endif
		#endif
		gSun = directLight.color; gSunDir = directLight.direction;`)
}

/**
 * Hooks a three.js material into the shared light.
 *  near: shrink away at a distance   vert, frag, afterNormal, afterLight: extra shader code   uniforms: extra uniforms
 */
export function nature(m, o = {}) {
  m.customProgramCacheKey = () => JSON.stringify([o.near, o.key, o.hero])
  if (o.hero) (m.defines ??= {}).HERO = ''
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U, o.uniforms)
    s.vertexShader = `uniform float uTime,uNear;${o.vertPars ?? ''}\n` + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
${o.near ? `{vec4 wA_=vec4(0.,0.,0.,1.);
#ifdef USE_INSTANCING
wA_=instanceMatrix*wA_;
#endif
wA_=modelMatrix*wA_;transformed*=1.-smoothstep(uNear*${(o.near * 0.78).toFixed(3)},uNear*${o.near.toFixed(3)},distance(wA_.xz,cameraPosition.xz));}` : ''}${o.vert ?? ''}`)
    let f = s.fragmentShader
    if (o.fragPars) f = f.replace('void main() {', `${o.fragPars}\nvoid main() {`)
    if (o.frag) f = f.replace('#include <map_fragment>', o.frag)
    if (o.afterNormal) f = f.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n${o.afterNormal}`)
    if (o.afterLight) f = f.replace('#include <lights_fragment_end>', `#include <lights_fragment_end>\n${o.afterLight}`)
    s.fragmentShader = f
  }
  return m
}

/**
 * Leaves, flowers and far trees. The pictures already hold every leaf's own light and shade, so the light on a card is worked
 * out at its corners and each pixel costs one texture read. That is what leaves room for full sharpness on a phone.
 *  sway: metres of movement   near: shrink away at a distance   rect: per-instance picture   face: turn towards the eye   glow: light through leaves
 */
export function foliage(map, size, o = {}) {
  return new T.ShaderMaterial({
    uniforms: { ...U, map: { value: map }, uSize: { value: new T.Vector2(...size) }, uCut: { value: o.cut ?? 0.42 }, uGain: { value: o.gain ?? 1 } }, side: T.DoubleSide, alphaToCoverage: true,
    vertexShader: `attribute vec3 color;attribute float sway;${o.rect ? 'attribute vec4 aRect;' : ''}varying vec2 vUv;varying vec3 vL,vT;varying vec4 vH;uniform float uNear;${AIR}
void main(){
  vUv=${o.rect ? 'aRect.xy+uv*aRect.zw' : 'uv'};
  vec4 root=modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.);vec3 p=position,n=normal;
  ${o.near ? `p*=1.-smoothstep(uNear*${(o.near * 0.78).toFixed(3)},uNear*${o.near.toFixed(3)},distance(root.xz,cameraPosition.xz));` : ''}
  ${o.face ? `vec2 e=normalize(cameraPosition.xz-root.xz);mat3 im=mat3(instanceMatrix);vec3 sc=vec3(length(im[0]),length(im[1]),1.);vec4 w=root+vec4((vec3(e.y,0.,-e.x)*p.x*sc.x)+vec3(0.,p.y*sc.y,0.),0.);vec3 N=normalize(vec3(e.y,0.,-e.x)*(p.x)*1.4+vec3(e.x,.55,e.y));`
    : `vec4 w=modelMatrix*instanceMatrix*vec4(p,1.);vec3 N=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*n);`}
  ${o.sway ? `{float g=uTime*1.35+root.x*.21+root.z*.17+p.y*.35;w.xyz+=vec3(sin(g)+.45*sin(g*2.7+p.x*3.),.25*sin(g*1.7+p.z*2.),cos(g*.8)*.7+.4*sin(g*3.1+p.x*2.))*sway*${o.sway.toFixed(3)};}` : ''}
  vec3 V=cameraPosition-w.xyz;float dist=length(V);V/=dist;
  float o=openAt(w.z),vis=dapple(w.xyz),nl=dot(N,uSun),b=max(-dot(V,uSun),0.);
  vec3 tone=color;
  #ifdef USE_INSTANCING_COLOR
  tone*=instanceColor;
  #endif
  vec3 amb=mix(uAmbB,uAmbT,N.y*.5+.5);
  vec3 S=uSunCol*vis*mix(.40,.62,o);float rim=clamp(nl*.70+.30,0.,1.);
  vL=(S*rim*rim+amb*mix(.62,.85,o))*tone;
  vT=S*${(o.glow ?? 1).toFixed(2)}*(.05+.70*b*b*b)*clamp(.62-nl*.42,0.,1.)*tone;
  vH=hazeAt(w.xyz,dist);gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: `uniform sampler2D map;uniform vec2 uSize;uniform float uCut,uGain;varying vec2 vUv;varying vec3 vL,vT;varying vec4 vH;${SHOW}
void main(){
  vec4 t=texture2D(map,vUv);vec2 q=vUv*uSize;float l=.5*log2(max(dot(dFdx(q),dFdx(q)),dot(dFdy(q),dFdy(q)))+1e-6),a=t.a*(1.+max(l,0.)*.28);
  a=clamp((a-uCut)/max(fwidth(a),.0001)+.5,0.,1.);if(a<.04)discard;
  float leaf=smoothstep(.95,1.25,t.g/max(t.r,.001))*step(t.b,t.g);
  vec3 c=t.rgb*uGain*(vL+vT*mix(vec3(.6),vec3(1.05,1.35,.30),leaf));
  c*=mix(vec3(1.),vec3(.80,1.,.78),leaf);gl_FragColor=vec4(show(mix(c,vH.rgb,vH.a)),a);}`,
  })
}

/** Soft light and reflections for shiny things, made from a simple painted dome. */
export function environments(renderer, count, lagoon) {
  const pm = new T.PMREMGenerator(renderer), sc = new T.Scene(), k = { value: 0 }
  sc.add(new T.Mesh(new T.SphereGeometry(10, 48, 32), new T.ShaderMaterial({
    side: T.BackSide, uniforms: { k, uSun: { value: SUN }, isle: { value: lagoon ? 1 : 0 } },
    vertexShader: 'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 d;uniform float k,isle;uniform vec3 uSun;
float h(vec3 p){return fract(sin(dot(floor(p),vec3(12.98,78.2,37.7)))*43758.5);}
void main(){vec3 v=normalize(d);float u=v.y,s=max(dot(v,uSun),0.);
vec3 F=mix(vec3(.05,.09,.03),vec3(.22,.34,.12),smoothstep(-.2,.6,u));F*=mix(.35,1.5,h(v*7.+3.));F+=vec3(2.2,2.2,1.5)*smoothstep(.35,.95,u)*step(.55,h(v*9.));F=mix(F,vec3(.04,.08,.08),smoothstep(0.,-.35,u));
vec3 O=mix(vec3(.75,.86,1.),vec3(.16,.34,.85),smoothstep(0.,.7,u));O=mix(O,vec3(1.3),smoothstep(.55,.62,h(floor(v*5.)+.5))*smoothstep(.15,.4,u)*.8);O=mix(O,mix(vec3(.10,.24,.08),vec3(.55,.80,.86),isle),smoothstep(.12,.04,u));O=mix(O,mix(vec3(.05,.30,.30),vec3(.10,.62,.66),isle),smoothstep(.02,-.15,u));
if(isle>.5&&k>.2){O=k<.7?mix(vec3(1.9,.85,.34),vec3(.22,.26,.55),smoothstep(-.05,.55,u))*(u<0.?.45:1.):mix(vec3(.05,.10,.18),vec3(.008,.02,.06),smoothstep(-.1,.6,u));F=O;}
vec3 c=mix(F,O,isle>.5?1.:k);if(isle<.5||k<.7)c+=vec3(1.,.9,.7)*(pow(s,40.)*mix(9.,16.,k)+pow(s,6.)*.8);gl_FragColor=vec4(c,1.);}`,
  })))
  const list = []
  for (let i = 0; i < count; i++) { k.value = i / (count - 1); list.push(pm.fromScene(sc, 0.02, 0.1, 50).texture) }
  pm.dispose(); return list
}

// ---- Final picture: glow, crisp detail, a little richness ----
const quad = new T.Mesh(new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)))
quad.frustumCulled = false
const flat = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), stage = new T.Scene().add(quad)
const pass = (uniforms, frag, extra) => new T.ShaderMaterial({ uniforms, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 uv_;void main(){uv_=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'varying vec2 uv_;' + frag, ...extra })

export class Picture {
  constructor(r) {
    this.r = r
    this.main = new T.WebGLRenderTarget(4, 4, { samples: 4 })
    this.mips = [0, 1, 2, 3].map(() => new T.WebGLRenderTarget(4, 4, { depthBuffer: false }))
    this.down = pass({ t: { value: null }, p: { value: new T.Vector2() }, first: { value: 0 } }, `uniform sampler2D t;uniform vec2 p;uniform float first;
void main(){vec3 c=texture2D(t,uv_).rgb*4.;c+=texture2D(t,uv_+p).rgb;c+=texture2D(t,uv_+p*vec2(-1.,1.)).rgb;c+=texture2D(t,uv_+p*vec2(1.,-1.)).rgb;c+=texture2D(t,uv_-p).rgb;c*=.125;
if(first>.5){float l=max(c.r,max(c.g,c.b));c*=c*smoothstep(.70,1.,l);}gl_FragColor=vec4(c,1.);}`)
    this.up = pass({ t: { value: null }, p: { value: new T.Vector2() } }, `uniform sampler2D t;uniform vec2 p;
void main(){vec3 c=texture2D(t,uv_).rgb*2.;c+=texture2D(t,uv_+p).rgb;c+=texture2D(t,uv_+p*vec2(-1.,1.)).rgb;c+=texture2D(t,uv_+p*vec2(1.,-1.)).rgb;c+=texture2D(t,uv_-p).rgb;gl_FragColor=vec4(c/6.*.8,1.);}`, { blending: T.AdditiveBlending, transparent: true })
    this.end = pass({ t: { value: null }, b: { value: null }, p: { value: new T.Vector2() }, sharp: { value: 0.5 }, asp: { value: 1 }, flash: { value: 0 }, warm: { value: new T.Vector3(1, 1, 1) } }, `uniform sampler2D t,b;uniform vec2 p;uniform float sharp,asp,flash;uniform vec3 warm;
void main(){
  vec3 c=texture2D(t,uv_).rgb,n=texture2D(t,uv_+vec2(0.,p.y)).rgb,s=texture2D(t,uv_-vec2(0.,p.y)).rgb,e=texture2D(t,uv_+vec2(p.x,0.)).rgb,w=texture2D(t,uv_-vec2(p.x,0.)).rgb;
  vec3 lo=min(c,min(min(n,s),min(e,w))),hi=max(c,max(max(n,s),max(e,w))),k=sqrt(clamp(min(lo,1.-hi)/max(hi,.001),0.,1.))*-.2*sharp;
  c=clamp((c+(n+s+e+w)*k)/(1.+4.*k),0.,1.);
  c+=texture2D(b,uv_).rgb*.42*(1.-c*.6);
  float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.12)*warm;c=clamp(c,0.,1.);c=mix(c,c*c*(3.-2.*c),.16);
  vec2 d=(uv_-.5)*vec2(min(asp,1.5),1.);c*=1.-.22*smoothstep(.35,1.05,length(d));
  gl_FragColor=vec4(c+flash,1.);}`)
  }
  size(w, h, samples) {
    if (this.main.samples !== samples) { this.main.samples = samples; this.main.dispose() }
    this.main.setSize(w, h); this.end.uniforms.asp.value = w / h; this.end.uniforms.p.value.set(1 / w, 1 / h)
    this.mips.forEach((m, i) => m.setSize(Math.max(2, w >> (i + 2)), Math.max(2, h >> (i + 2))))
  }
  draw(mat, target) { quad.material = mat; this.r.setRenderTarget(target); this.r.render(stage, flat) }
  finish() {
    const { r, down, up, end, mips } = this, was = r.autoClear
    r.autoClear = false
    let src = this.main
    mips.forEach((m, i) => { down.uniforms.t.value = src.texture; down.uniforms.p.value.set(1 / src.width, 1 / src.height); down.uniforms.first.value = i ? 0 : 1; this.draw(down, m); src = m })
    for (let i = mips.length - 1; i > 0; i--) { up.uniforms.t.value = mips[i].texture; up.uniforms.p.value.set(1 / mips[i].width, 1 / mips[i].height); this.draw(up, mips[i - 1]) }
    end.uniforms.t.value = this.main.texture; end.uniforms.b.value = mips[0].texture
    this.draw(end, null)
    r.autoClear = was
  }
}
