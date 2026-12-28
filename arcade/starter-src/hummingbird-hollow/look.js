// Light, haze, sky and the final picture. Everything in the scene shares the uniforms in U.
import * as T from 'three'

/** The world repeats every LAP metres: river forest first, then the open lake. */
export const LAP = 960
export const SUN = new T.Vector3(0.62, 0.74, -0.62).normalize()
const step01 = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t) }
/** 0 in the forest, 1 on the lake. The shader copy below must match. */
export const openAt = (s) => { const m = ((s % LAP) + LAP) % LAP; return step01(430, 505, m) * (1 - step01(880, 950, m)) }

export const U = {
  uTime: { value: 0 }, uLight: { value: null }, uSun: { value: SUN }, uOpen: { value: 0 }, uAhead: { value: 0 },
  uSunCol: { value: new T.Color() }, uSkyCol: { value: new T.Color() }, uNear: { value: 62 },
}

// ---- Shader pieces that every lit material uses ----
const C = T.ShaderChunk
C.fog_pars_vertex = '#ifdef USE_FOG\nvarying float vFogDepth;varying vec3 vWP;\n#endif'
C.fog_vertex = `#ifdef USE_FOG
vFogDepth=-mvPosition.z;vec4 wP_=vec4(transformed,1.);
#ifdef USE_INSTANCING
wP_=instanceMatrix*wP_;
#endif
vWP=(modelMatrix*wP_).xyz;
#endif`
export const AIR = `
uniform float uTime,uOpen,uAhead;uniform sampler2D uLight;uniform vec3 uSun,uSunCol,uSkyCol;
float openAt(float z){float s=mod(-z,${LAP}.);return smoothstep(430.,505.,s)*(1.-smoothstep(880.,950.,s));}
// Sunlight falling through a canopy that is never drawn: soft discs slide over everything below it.
float dapple(vec3 p){
  float o=openAt(p.z);if(o>.99)return 1.;
  vec2 q=p.xz-uSun.xz/uSun.y*p.y;q.y=mod(q.y,${LAP}.);
  float a=texture2D(uLight,q/40.+vec2(sin(uTime*.31)*.004,uTime*.0011)).g,b=texture2D(uLight,q.yx/24.+vec2(uTime*.0013,sin(uTime*.4)*.005)).g;
  float d=clamp(a*1.05+b*.62,0.,1.25);
  return mix(.05+d*1.15,1.,max(o,smoothstep(15.,26.,p.y)*.8));}
vec3 haze(vec3 c,vec3 p,float dist){
  vec3 v=normalize(p-cameraPosition);float o=.5*(uOpen+openAt(p.z)),k=max(dot(v,uSun),0.);
  float dens=mix(.0118,.00165,smoothstep(0.,.8,o))*mix(1.,exp(-max(p.y,0.)*.03),.6);
  float f=1.-exp(-max(dist-7.,0.)*dens);
  vec3 shade=mix(vec3(.125,.185,.085),vec3(.40,.56,.80),o),lit=mix(vec3(.98,.84,.44),vec3(1.0,.93,.80),o);
  return mix(c,mix(shade,lit,pow(k,3.)*mix(.72,.5,o)),f);}
`
C.fog_pars_fragment = `#ifdef USE_FOG
uniform vec3 fogColor;uniform float fogNear,fogFar;varying float vFogDepth;varying vec3 vWP;
${AIR}
#endif
vec3 gSun=vec3(0.),gSunDir=vec3(0.,1.,0.);`
C.fog_fragment = '#ifdef USE_FOG\ngl_FragColor.rgb=haze(gl_FragColor.rgb,vWP,vFogDepth);\n#endif'
{
  const from = 'vDirectionalShadowCoord[ i ] ) : 1.0;\n\t\t#endif'
  if (!C.lights_fragment_begin.includes(from)) throw new Error('three.js changed its directional light shader')
  C.lights_fragment_begin = C.lights_fragment_begin.replace(from, `${from}
		#ifdef USE_FOG
		#ifdef HERO
		directLight.color *= mix( .5, 1., dapple( vWP ) );
		#else
		directLight.color *= dapple( vWP );
		#endif
		#endif
		gSun = directLight.color; gSunDir = directLight.direction;`)
}

const WIND = `
vec4 wA_=vec4(0.,0.,0.,1.);
#ifdef USE_INSTANCING
wA_=instanceMatrix*wA_;
#endif
wA_=modelMatrix*wA_;`

/**
 * Hooks a material into the shared light. Options:
 *  leaf: light shines through, and cards are shaded as rounded clumps
 *  sway: metres of movement in the wind   near: shrink away at a distance   rect: per-instance atlas cell
 *  vert, frag, afterNormal, afterLight: extra shader code   uniforms: extra uniforms
 */
export function nature(m, o = {}) {
  m.customProgramCacheKey = () => JSON.stringify([o.leaf, o.sway, o.near, o.rect, o.key, o.hero])
  if (o.hero) (m.defines ??= {}).HERO = ''
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U, o.uniforms)
    s.vertexShader = `uniform float uTime,uNear;${o.sway ? 'attribute float sway;' : ''}${o.rect ? 'attribute vec4 aRect;' : ''}${o.vertPars ?? ''}\n` + s.vertexShader
      .replace('#include <uv_vertex>', `#include <uv_vertex>\n${o.rect ? 'vMapUv=aRect.xy+uv*aRect.zw;\n#ifdef USE_NORMALMAP\nvNormalMapUv=vMapUv;\n#endif\n' : ''}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n${o.sway || o.near ? WIND : ''}
${o.sway ? `{float g=uTime*1.35+wA_.x*.21+wA_.z*.17+position.y*.35;transformed+=vec3(sin(g)+.45*sin(g*2.7+position.x*3.),.25*sin(g*1.7+position.z*2.),cos(g*.8)*.7+.4*sin(g*3.1+position.x*2.))*sway*${o.sway.toFixed(3)};}` : ''}
${o.near ? `transformed*=1.-smoothstep(uNear*${(o.near * 0.78).toFixed(3)},uNear*${o.near.toFixed(3)},distance(wA_.xz,cameraPosition.xz));` : ''}${o.vert ?? ''}`)
    let f = s.fragmentShader
    if (o.fragPars) f = f.replace('void main() {', `${o.fragPars}\nvoid main() {`)
    if (o.leaf) f = f
      .replace('#include <map_fragment>', `#include <map_fragment>
{vec2 tx=vMapUv*vec2(2048.,3072.);float l=.5*log2(max(dot(dFdx(tx),dFdx(tx)),dot(dFdy(tx),dFdy(tx)))+1e-6);diffuseColor.a*=1.+max(l,0.)*.32;}`)
      .replace('#include <normal_fragment_begin>', C.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0'))
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
{float b=saturate(dot(-normalize(vViewPosition),gSunDir));reflectedLight.directDiffuse+=gSun*diffuseColor.rgb*mix(.3,1.,step(diffuseColor.r,diffuseColor.g*1.2))*vec3(.98,1.12,.30)*(.07+.50*b*b*b)*(.65+.35*saturate(dot(-normal,gSunDir)));}`)
    if (o.frag) f = f.replace('#include <map_fragment>', o.frag)
    if (o.afterNormal) f = f.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n${o.afterNormal}`)
    if (o.afterLight) f = f.replace('#include <lights_fragment_end>', `#include <lights_fragment_end>\n${o.afterLight}`)
    s.fragmentShader = f
  }
  return m
}

/** Soft light and reflections for shiny things, made from a simple painted dome. */
export function environments(renderer, count) {
  const pm = new T.PMREMGenerator(renderer), sc = new T.Scene(), k = { value: 0 }
  sc.add(new T.Mesh(new T.SphereGeometry(10, 48, 32), new T.ShaderMaterial({
    side: T.BackSide, uniforms: { k, uSun: U.uSun },
    vertexShader: 'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 d;uniform float k;uniform vec3 uSun;
float h(vec3 p){return fract(sin(dot(floor(p),vec3(12.98,78.2,37.7)))*43758.5);}
void main(){vec3 v=normalize(d);float u=v.y,s=max(dot(v,uSun),0.);
vec3 F=mix(vec3(.10,.16,.05),vec3(.34,.46,.17),smoothstep(-.2,.6,u));F*=mix(.45,1.5,h(v*7.+3.));F+=vec3(1.4,1.35,.85)*smoothstep(.45,.95,u)*step(.5,h(v*9.));F=mix(F,vec3(.05,.10,.09),smoothstep(0.,-.35,u));
vec3 O=mix(vec3(.75,.86,1.),vec3(.18,.36,.85),smoothstep(0.,.7,u));O=mix(O,vec3(.95),smoothstep(.55,.62,h(floor(v*5.)+.5))*smoothstep(.15,.4,u)*.7);O=mix(O,vec3(.10,.24,.10),smoothstep(.12,.04,u));O=mix(O,vec3(.05,.26,.28),smoothstep(.02,-.15,u));
vec3 c=mix(F,O,k);c+=vec3(1.,.9,.7)*(pow(s,40.)*mix(7.,16.,k)+pow(s,6.)*.8);gl_FragColor=vec4(c,1.);}`,
  })))
  const list = []
  for (let i = 0; i < count; i++) { k.value = i / (count - 1); list.push(pm.fromScene(sc, 0.02, 0.1, 50).texture) }
  return list
}

/** Real sky photograph with a real mountain range in front of it. */
export function makeSky(tex) {
  const m = new T.Mesh(new T.SphereGeometry(900, 48, 32), new T.ShaderMaterial({
    side: T.BackSide, depthWrite: false, depthTest: false, uniforms: { ...U, sky: { value: tex.sky }, peaks: { value: tex.peaks } },
    vertexShader: 'varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 vD;uniform sampler2D sky,peaks;${AIR}
void main(){vec3 v=normalize(vD);float az=degrees(atan(v.x,-v.z)),el=degrees(asin(clamp(v.y,-1.,1.)));
vec2 uv=vec2(.425+az/360.,1.-(90.-max(el,.6))/91.4);
vec3 c=texture2D(sky,uv).rgb;float cl=smoothstep(.25,.6,min(c.r,c.g)/max(c.b,.001)*.75+c.r*.4-.1);c*=mix(vec3(1.5,2.35,3.1),vec3(3.0),cl);
c=mix(c,vec3(.62,.76,.98),smoothstep(9.,0.,el)*.55);
vec2 q=vec2((az+84.)/168.,(el+1.6)/26.6);
if(q.x>.001&&q.x<.999&&q.y>0.&&q.y<1.){vec4 p=texture2D(peaks,q);float e=smoothstep(0.,.05,q.x)*smoothstep(1.,.95,q.x);c=mix(c,mix(p.rgb*1.75,vec3(.42,.58,.82),smoothstep(6.,0.,el)*.5),p.a*e);}
else if(el<.1)c=vec3(.30,.44,.46);
float s=max(dot(v,uSun),0.);c+=vec3(1.,.85,.6)*(pow(s,300.)*14.+pow(s,14.)*.35);
float o=uAhead;vec3 wood=mix(vec3(.30,.38,.17),vec3(1.25,1.1,.55),pow(s,3.));c=mix(wood*mix(.8,1.25,smoothstep(0.,30.,el)),c,smoothstep(0.,.55,o)*.9+.1);
gl_FragColor=vec4(c,1.);}`,
  }))
  m.renderOrder = -100; m.frustumCulled = false
  return m
}

// ---- Final picture: bloom, film-like contrast, soft edges at speed ----
const quad = new T.Mesh(new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)))
quad.frustumCulled = false
const flat = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), stage = new T.Scene().add(quad)
const pass = (uniforms, frag, extra) => new T.ShaderMaterial({ uniforms, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 uv_;void main(){uv_=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'varying vec2 uv_;' + frag, ...extra })

export class Picture {
  constructor(r) {
    this.r = r
    const o = { type: T.HalfFloatType, depthBuffer: false }
    this.main = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: 4 })
    this.mips = [0, 1, 2, 3, 4].map(() => new T.WebGLRenderTarget(4, 4, o))
    this.down = pass({ t: { value: null }, p: { value: new T.Vector2() }, first: { value: 0 } }, `uniform sampler2D t;uniform vec2 p;uniform float first;
void main(){vec3 c=texture2D(t,uv_).rgb*4.;c+=texture2D(t,uv_+p*vec2(1.,1.)).rgb;c+=texture2D(t,uv_+p*vec2(-1.,1.)).rgb;c+=texture2D(t,uv_+p*vec2(1.,-1.)).rgb;c+=texture2D(t,uv_-p).rgb;c*=.125;
if(first>.5){c=min(c,vec3(9.));float l=max(c.r,max(c.g,c.b));c*=smoothstep(.75,1.7,l);}gl_FragColor=vec4(c,1.);}`)
    this.up = pass({ t: { value: null }, p: { value: new T.Vector2() } }, `uniform sampler2D t;uniform vec2 p;
void main(){vec3 c=vec3(0.);for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)c+=texture2D(t,uv_+p*vec2(x,y)).rgb*(x==0?2.:1.)*(y==0?2.:1.);gl_FragColor=vec4(c/16.,1.);}`, { blending: T.AdditiveBlending, transparent: true })
    this.end = pass({ t: { value: null }, b: { value: null }, ex: { value: 1 }, rush: { value: 0 }, asp: { value: 1 }, time: U.uTime, flash: { value: 0 } }, `uniform sampler2D t,b;uniform float ex,rush,asp,time,flash;
vec3 film(vec3 x){const mat3 A=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=A*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);return clamp(B*x,0.,1.);}
void main(){vec2 d=uv_-vec2(.5,.52);float r=length(d*vec2(min(asp,1.6),1.)*1.15),k=smoothstep(.42,1.05,r)*rush;
vec3 c;if(k>.002){c=vec3(0.);float j=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5);for(int i=0;i<7;i++)c+=texture2D(t,uv_-d*k*((float(i)+j)/7.)).rgb;c/=7.;}else c=texture2D(t,uv_).rgb;
c+=texture2D(b,uv_).rgb*.11;c*=ex*(1.-.26*smoothstep(.45,1.15,r));c=film(c);
float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.16);c=clamp(c,0.,1.);c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));
c+=flash;c+=(fract(sin(dot(gl_FragCoord.xy+fract(time)*61.,vec2(12.9898,78.233)))*43758.5)-.5)*.014;gl_FragColor=vec4(c,1.);}`)
  }
  size(w, h, samples) {
    if (this.main.samples !== samples) { this.main.samples = samples; this.main.dispose() }
    this.main.setSize(w, h); this.end.uniforms.asp.value = w / h
    this.mips.forEach((m, i) => m.setSize(Math.max(2, w >> (i + 1)), Math.max(2, h >> (i + 1))))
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
