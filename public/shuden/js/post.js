// Cinematic frame pipeline, written for this game so every pass can share one G-buffer.
//   scene (HDR + normal/roughness + velocity) -> AO & contact shadows -> SSR -> light shafts
//   -> temporal AA -> eye adaptation -> velocity motion blur -> bloom pyramid -> filmic grade
import * as THREE from 'three';
import { U } from './env.js';
import { clamp, damp } from './util.js';

const D0 = .02;   // slice of the depth range reserved for the cab, so the desk never z-fights the city
const VS = 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,1.,1.); }';
const COMMON = `
varying vec2 vUv; uniform sampler2D tDepth,tNrm; uniform mat4 uP,uIP,uICP; uniform vec2 uPx; uniform float uFrame;
float raw(vec2 u){ return texture2D(tDepth,u).r; }
vec3 posD(vec2 u,float d){ bool cab=d<${D0}; float z=(cab?d/${D0}:(d-${D0})/${1 - D0})*2.-1.; vec4 p=(cab?uICP:uIP)*vec4(u*2.-1.,z,1.); return p.xyz/p.w; }
vec3 pos(vec2 u){ return posD(u,raw(u)); }
vec3 nrm(vec4 g){ return vec3(g.xy,sqrt(max(0.,1.-dot(g.xy,g.xy)))); }
float ign(vec2 p){ return fract(52.9829189*fract(dot(p+5.588238*mod(uFrame,16.),vec2(.06711056,.00583715)))); }
vec3 safe(vec3 c){ bool ok=c.r>=0.&&c.g>=0.&&c.b>=0.&&c.r+c.g+c.b<4000.; return ok?c:vec3(0.); }
float lum(vec3 c){ return dot(c,vec3(.2126,.7152,.0722)); }`;

const AO = COMMON + `
uniform vec3 uSunV; uniform float uSunK;
void main(){ float d=raw(vUv); if(d>=.99999){ gl_FragColor=vec4(1.); return; }
  vec3 P=posD(vUv,d), N=nrm(texture2D(tNrm,vUv)); float n1=ign(gl_FragCoord.xy), n2=ign(gl_FragCoord.yx+37.);
  // horizon-based ambient occlusion, two slices per pixel, rotated every frame for the temporal pass
  float R=d<${D0}?.16:1.9, rp=clamp(R*uP[1][1]*.5/max(-P.z,.05),3.*uPx.y,.22), occ=0.; vec3 V=normalize(-P);
  for(int s=0;s<2;s++){ float a=(float(s)+n1)*1.5708; vec2 dir=vec2(cos(a),sin(a))*vec2(uPx.x/uPx.y,1.); for(int q=-1;q<2;q+=2){ float hz=0.; for(int i=0;i<4;i++){ float t=(float(i)+n2)/4.; vec2 u=vUv+dir*float(q)*rp*(t*t*.95+.05); vec3 S=pos(u)-P; float l=length(S); float w=clamp(1.-l*l/(R*R),0.,1.); hz=max(hz,(dot(S/max(l,1e-4),N)-.07)*w); } occ+=hz; } }
  float ao=clamp(1.-occ*.25*1.55,0.,1.);
  // contact shadows: a short march toward the sun picks up what the shadow map is too coarse to see
  float cs=1.; if(uSunK>.02&&dot(N,uSunV)>.02&&-P.z<140.&&d>${D0}){ float L=min(.55+.014*-P.z,2.2); vec3 st=uSunV*L/10.; vec3 Q=P+N*(.012+.0016*-P.z)+st*n1; for(int i=0;i<10;i++){ Q+=st; vec4 c=uP*vec4(Q,1.); vec2 u=c.xy/c.w*.5+.5; if(any(greaterThan(abs(u-.5),vec2(.5)))) break; float z=pos(u).z-Q.z; if(z>.02&&z<L*.55){ cs=mix(1.,float(i)/10.,.85); break; } } cs=mix(cs,1.,smoothstep(80.,140.,-P.z)); }
  gl_FragColor=vec4(ao,cs,clamp(-P.z/2000.,0.,1.),1.); }`;
const AOBLUR = COMMON + `uniform sampler2D tAO; void main(){ float d0=-pos(vUv).z; vec2 s=vec2(0.); float w=0.; for(int x=-1;x<=2;x++)for(int y=-1;y<=2;y++){ vec2 u=vUv+(vec2(x,y)-.5)*uPx; vec4 a=texture2D(tAO,u); float k=exp(-abs(a.z*2000.-d0)/(.04*d0+.05)); s+=a.xy*k; w+=k; } gl_FragColor=vec4(s/max(w,1e-3),0.,1.); if(w<1e-3) gl_FragColor.xy=texture2D(tAO,vUv).xy; }`;

const SSR = COMMON + `
uniform sampler2D tColor;
void main(){ gl_FragColor=vec4(0.); float d=raw(vUv); if(d>=.99999||d<${D0}) return; vec4 g=texture2D(tNrm,vUv); float metal=g.z>1.5?1.:0.; float ro=g.z-metal*2.; if(ro>.46) return;
  vec3 P=posD(vUv,d),N=nrm(g),V=normalize(P); float n1=ign(gl_FragCoord.xy),n2=ign(gl_FragCoord.yx+11.); float a=n2*6.283; N=normalize(N+vec3(cos(a),sin(a),0.)*sqrt(n1)*ro*ro*.55);
  vec3 R=reflect(V,N); if(R.z>.35) return; float F=mix(.04,.72,metal)+(1.-mix(.04,.72,metal))*pow(1.-clamp(dot(-V,N),0.,1.),5.);
  float t=.12+.004*-P.z, st=.16+.010*-P.z; t+=st*n1; vec2 hu=vec2(0.); float hit=0.; float pt=0.;
  for(int i=0;i<26;i++){ vec3 Q=P+R*t; vec4 c=uP*vec4(Q,1.); vec2 u=c.xy/c.w*.5+.5; if(c.w<=0.||any(greaterThan(abs(u-.5),vec2(.5)))) break; float rd=raw(u); if(rd>${D0}){ float z=posD(u,rd).z-Q.z; if(z>0.){ if(z<st*2.2+.25){ float lo=pt,hi=t; for(int k=0;k<5;k++){ float m=(lo+hi)*.5; vec3 q=P+R*m; vec4 e=uP*vec4(q,1.); vec2 w=e.xy/e.w*.5+.5; if(pos(w).z-q.z>0.) hi=m; else lo=m; hu=w; } hit=1.; } break; } } pt=t; t+=st; st*=1.19; }
  if(hit>0.){ vec2 e=smoothstep(vec2(0.),vec2(.10),hu)*smoothstep(vec2(1.),vec2(.90),hu); vec3 c=safe(texture2D(tColor,hu).rgb); c/=1.+lum(c)*.45; gl_FragColor=vec4(c,1.)*F*e.x*e.y*smoothstep(.46,.18,ro)*smoothstep(.35,.0,R.z); } }`;

const COMP = COMMON + `
uniform sampler2D tColor,tAO,tSSR,tRays; uniform vec3 uRayCol,uEnvCol; uniform float uHasAO,uHasSSR,uAoCol;
void main(){ vec3 c=texture2D(tColor,vUv).rgb; if(!(c.r+c.g+c.b<4000.)) c=vec3(0.); c=max(c,0.); float d=raw(vUv); if(d<.99999){ float dist=-posD(vUv,d).z; float fog=exp(-dist*.0022);
  if(uHasAO>.5){ vec2 a=texture2D(tAO,vUv).xy; float em=smoothstep(.9,2.4,lum(c)); vec3 alb=clamp(c/(lum(c)+.05)*.35,0.,1.); vec3 ao=mix(vec3(a.x),vec3(1.),alb*(1.-a.x)*.7); /* tinted multi-bounce */ c*=mix(vec3(1.),mix(ao,vec3(1.),em),fog)*mix(1.,mix(a.y,1.,em),fog*.55); }
  if(uHasSSR>.5){ vec4 s=vec4(0.); for(int i=0;i<4;i++) { vec4 q=texture2D(tSSR,vUv+(vec2(i&1,i>>1)-.5)*uPx*1.6); if(q.a>=0.&&q.a<=1.01) s+=vec4(safe(q.rgb),q.a); } s*=.25; c=max(c-uEnvCol*s.a*.55,c*.35)+s.rgb*fog; } }
  c+=uRayCol*texture2D(tRays,vUv).r; gl_FragColor=vec4(min(safe(c),vec3(60.)),1.); }`;

const RAYS = COMMON + `uniform vec2 uSunUv; uniform float uAsp;
void main(){ vec2 dl=(uSunUv-vUv)*.92/28.; vec2 u=vUv+dl*ign(gl_FragCoord.xy); float s=0.,w=1.; for(int i=0;i<28;i++){ if(all(lessThan(abs(u-.5),vec2(.5)))) s+=step(.99999,raw(u))*w; w*=.955; u+=dl; } float r=length((vUv-uSunUv)*vec2(uAsp,1.)); gl_FragColor=vec4(s/17.*exp(-r*1.9)); }`;

const TAA = COMMON + `
uniform sampler2D tColor,tHist,tVel; uniform mat4 uReproj; uniform vec2 uJit; uniform float uReset;
vec3 toY(vec3 c){ return vec3(.25*c.r+.5*c.g+.25*c.b,.5*(c.r-c.b),-.25*c.r+.5*c.g-.25*c.b); } vec3 toR(vec3 c){ float t=c.x-c.z; return vec3(t+c.y,c.x+c.z,t-c.y); }
vec3 tm(vec3 c){ return c/(1.+max(c.r,max(c.g,c.b))); } vec3 itm(vec3 c){ return c/max(1e-4,1.-max(c.r,max(c.g,c.b))); }
vec3 hist(vec2 uv){ // 5-tap Catmull-Rom keeps history sharp
  vec2 sz=1./uPx, p=uv*sz, c=floor(p-.5)+.5, f=p-c; vec2 w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w12=w1+w2; vec2 t0=(c-1.)*uPx,t3=(c+2.)*uPx,t12=(c+w2/w12)*uPx;
  vec4 r=vec4(tm(texture2D(tHist,vec2(t12.x,t0.y)).rgb),1.)*w12.x*w0.y+vec4(tm(texture2D(tHist,vec2(t0.x,t12.y)).rgb),1.)*w0.x*w12.y+vec4(tm(texture2D(tHist,t12).rgb),1.)*w12.x*w12.y+vec4(tm(texture2D(tHist,vec2(t3.x,t12.y)).rgb),1.)*w3.x*w12.y+vec4(tm(texture2D(tHist,vec2(t12.x,t3.y)).rgb),1.)*w12.x*w3.y; return max(r.rgb/r.a,0.); }
void main(){ vec3 m1=vec3(0.),m2=vec3(0.),cc=vec3(0.); float best=2.; vec2 bo=vec2(0.);
  for(int x=-1;x<2;x++)for(int y=-1;y<2;y++){ vec2 o=vec2(x,y)*uPx; vec3 c=toY(tm(texture2D(tColor,vUv+o).rgb)); m1+=c; m2+=c*c; if(x==0&&y==0) cc=c; float d=raw(vUv+o); if(d<best){ best=d; bo=o; } }
  vec4 v=texture2D(tVel,vUv+bo); vec2 vel=v.xy; if(v.a<.5){ vec4 q=uReproj*vec4(vUv*2.-1.,1.,1.); vel=vUv-(q.xy/q.w*.5+.5); }
  vec2 pu=vUv-vel; m1/=9.; m2/=9.; vec3 sg=sqrt(max(m2-m1*m1,0.)); float mv=length(vel/uPx); float g=mix(1.35,.85,clamp(mv*.08,0.,1.));
  vec3 h=toY(hist(pu)); vec3 ex=sg*g+1e-4, dv=h-m1, un=abs(dv/ex); float mx=max(un.x,max(un.y,un.z)); if(mx>1.) h=m1+dv/mx;
  float a=mix(.075,.18,clamp(mv*.05,0.,1.)); if(uReset>.5||any(greaterThan(abs(pu-.5),vec2(.5)))) a=1.; float wc=a/(1.+cc.x*.6),wh=(1.-a)/(1.+h.x*.6); vec3 r=(cc*wc+h*wh)/(wc+wh); gl_FragColor=vec4(max(itm(max(toR(r),0.)),0.),1.); }`;

const MB = COMMON + `
uniform sampler2D tColor,tVel; uniform mat4 uReproj; uniform float uShut;
vec2 velo(vec2 u){ vec4 v=texture2D(tVel,u); if(v.a<.5){ vec4 q=uReproj*vec4(u*2.-1.,1.,1.); return u-(q.xy/q.w*.5+.5); } return v.xy; }
void main(){ vec3 c0=texture2D(tColor,vUv).rgb; float d0=raw(vUv); bool cab=d0<${D0}; vec2 v=velo(vUv);
  // dilate: the fastest neighbour can smear over a still pixel
  if(!cab) for(int i=0;i<4;i++){ vec2 o=vec2(i<2?-1.:1.,(i&1)==0?-1.:1.)*uPx*7.; vec2 q=velo(vUv+o); if(dot(q,q)>dot(v,v)*1.4&&raw(vUv+o)<d0) v=q; }
  v*=uShut; float L=length(v/uPx); if(L<.75||cab){ gl_FragColor=vec4(c0,1.); return; } v*=min(1.,26./L); float z0=posD(vUv,d0).z, j=ign(gl_FragCoord.xy)-.5; vec3 s=c0; float w=1.;
  for(int i=0;i<9;i++){ vec2 u=vUv+v*((float(i)+.5+j)/9.-.5); if(any(greaterThan(abs(u-.5),vec2(.5)))) continue; float d=raw(u); if(d<${D0}) continue; vec2 vs=velo(u)*uShut; float zs=posD(u,d).z; float front=smoothstep(-1.5,.5,zs-z0); float k=mix(1.,clamp(length(vs/uPx)/max(L*.5,1.),0.,1.),front); s+=texture2D(tColor,u).rgb*k; w+=k; } gl_FragColor=vec4(s/w,1.); }`;

const DOWN = `varying vec2 vUv; uniform sampler2D tColor; uniform vec2 uPx; uniform float uFirst; vec3 S(float x,float y){ vec3 c=texture2D(tColor,vUv+vec2(x,y)*uPx).rgb; return uFirst>.5?c/(1.+max(c.r,max(c.g,c.b))*.08):c; }
void main(){ vec3 c=S(0.,0.)*.125+(S(-1.,1.)+S(1.,1.)+S(-1.,-1.)+S(1.,-1.))*.125+(S(-2.,0.)+S(2.,0.)+S(0.,2.)+S(0.,-2.))*.0625+(S(-2.,2.)+S(2.,2.)+S(-2.,-2.)+S(2.,-2.))*.03125; gl_FragColor=vec4(max(c,0.),1.); }`;
const UP = `varying vec2 vUv; uniform sampler2D tColor; uniform vec2 uPx; uniform float uK; void main(){ vec3 s=vec3(0.); for(int x=-1;x<2;x++)for(int y=-1;y<2;y++) s+=texture2D(tColor,vUv+vec2(x,y)*uPx).rgb*float((2-abs(x))*(2-abs(y))); gl_FragColor=vec4(s/16.*uK,1.); }`;
const EXPO = `varying vec2 vUv; uniform sampler2D tColor,tPrev; uniform float uRate; void main(){ float s=0.,w=0.; for(int x=0;x<8;x++)for(int y=0;y<6;y++){ vec2 u=(vec2(x,y)+.5)/vec2(8.,6.); float k=1.-.6*length(u-.5); s+=log(max(dot(texture2D(tColor,u).rgb,vec3(.2126,.7152,.0722)),.002))*k; w+=k; } float l=exp(s/w), p=texture2D(tPrev,vec2(.5)).r; gl_FragColor=vec4(p<=0.?l:mix(p,l,uRate)); }`;
const FINAL = `varying vec2 vUv; uniform sampler2D tColor,tBloom,tExpo; uniform vec2 uPx; uniform float uTime,uBloom,uNight,uAuto,uCA,uSharp,uFade,uGrain,uSpeedLines;
vec3 aces(vec3 v){ v=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*v; vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.4329510)+.238081; v=a/b; return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*v,0.,1.); }
float rnd(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
uniform vec3 uTint; vec3 T(vec2 u){ return texture2D(tColor,u).rgb; }
void main(){ vec2 q=vUv-.5; float r2=dot(q,q); vec2 ca=q*r2*uCA; vec3 c=vec3(T(vUv-ca).r,T(vUv).g,T(vUv+ca).b);
  // contrast-adaptive sharpening restores the bite the temporal filter takes away
  vec3 a=T(vUv+vec2(uPx.x,0.)),b=T(vUv-vec2(uPx.x,0.)),d=T(vUv+vec2(0.,uPx.y)),e=T(vUv-vec2(0.,uPx.y)); vec3 mn=min(c,min(min(a,b),min(d,e))),mx=max(c,max(max(a,b),max(d,e))); vec3 am=sqrt(clamp(min(mn,2.-min(mx,2.))/max(mx,1e-3),0.,1.)); vec3 wg=-am*uSharp; c=max((c+(a+b+d+e)*wg)/(1.+4.*wg),0.);
  c=mix(c,texture2D(tBloom,vUv).rgb,uBloom);
  float l=texture2D(tExpo,vec2(.5)).r; float ex=clamp(mix(.34,.20,uNight)/max(l,.01),.62,2.1); c*=mix(1.,ex,uAuto)*1.12*uTint;
  c*=1.-.9*r2*r2*2.2-r2*.28;                                       // lens falloff
  c=aces(c); 
  // grade: cool shadows, warm highlights, a touch more colour after dark
  float y=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(y),c,1.10+.08*uNight); c=mix(c,c*c*(3.-2.*c),.22); c+=mix(vec3(-.004,.002,.014),vec3(.012,.004,-.010),smoothstep(.0,.75,y))*(1.-y);
  c=mix(c*12.92,1.055*pow(max(c,1e-5),vec3(1./2.4))-.055,step(.0031308,c));
  c+=(rnd(vUv*731.+fract(uTime))-.5)*uGrain*(1.1-y); c+=(rnd(gl_FragCoord.xy+fract(uTime*7.))-.5)/255.; gl_FragColor=vec4(c*uFade,1.); }`;

const ONE = new THREE.Vector3(1, 1, 1);
export const QUALITY = {
  ultra: { scale: 1, dpr: 2, ao: 1, ssr: 1, rays: 1, taa: 1, mb: 1, shadow: 4096, far: 1 },
  high: { scale: 1, dpr: 1.35, ao: 1, ssr: 1, rays: 1, taa: 1, mb: 1, shadow: 2048, far: 1 },
  medium: { scale: .85, dpr: 1, ao: 1, ssr: 0, rays: 1, taa: 1, mb: 1, shadow: 2048, far: 1 },
  low: { scale: .7, dpr: 1, ao: 0, ssr: 0, rays: 0, taa: 1, mb: 0, shadow: 1024, far: 0 },
};

export class Pipeline {
  constructor(renderer, scene, env) {
    this.r = renderer; this.scene = scene; this.env = env; this.gl = renderer.getContext(); renderer.autoClear = false; renderer.toneMapping = THREE.NoToneMapping; renderer.info.autoReset = false;
    this.quad = new THREE.Mesh(new THREE.BufferGeometry()); this.quad.geometry.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); this.quad.geometry.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2)); this.quad.frustumCulled = false; this.qs = new THREE.Scene(); this.qs.add(this.quad); this.qc = new THREE.Camera(); this.qs.matrixWorldAutoUpdate = false;
    this.u = { tDepth: { value: null }, tNrm: { value: null }, uP: { value: new THREE.Matrix4() }, uIP: { value: new THREE.Matrix4() }, uICP: { value: new THREE.Matrix4() }, uFrame: { value: 0 } };
    const M = (fs, un = {}, opt = {}) => { const o = {}; for (const k in un) o[k] = { value: un[k] }; return new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, uniforms: { ...this.u, uPx: { value: new THREE.Vector2() }, ...o }, depthTest: false, depthWrite: false, ...opt }); };
    this.m = { ao: M(AO, { uSunV: new THREE.Vector3(), uSunK: 1 }), blur: M(AOBLUR, { tAO: null }), ssr: M(SSR, { tColor: null }), rays: M(RAYS, { uSunUv: new THREE.Vector2(), uAsp: 1 }), comp: M(COMP, { tColor: null, tAO: null, tSSR: null, tRays: null, uRayCol: new THREE.Color(), uEnvCol: new THREE.Color(), uHasAO: 1, uHasSSR: 1 }), taa: M(TAA, { tColor: null, tHist: null, tVel: null, uReproj: new THREE.Matrix4(), uReset: 1 }), mb: M(MB, { tColor: null, tVel: null, uReproj: new THREE.Matrix4(), uShut: 1 }), down: M(DOWN, { tColor: null, uFirst: 0 }), up: M(UP, { tColor: null, uK: 1 }, { blending: THREE.AdditiveBlending, transparent: true }), expo: M(EXPO, { tColor: null, tPrev: null, uRate: .1 }), final: M(FINAL, { tColor: null, tBloom: null, tExpo: null, uTime: 0, uBloom: .07, uNight: 0, uAuto: 1, uCA: .006, uSharp: .13, uFade: 1, uGrain: .022, uTint: new THREE.Vector3(1, 1, 1) }) };
    this.black = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); this.black.needsUpdate = true;
    const e = () => new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }); this.ex = [e(), e()]; this.frame = 0; this.dyn = 1; this.acc = []; this.pvp = new THREE.Matrix4(); this.reset = true; this.farAge = 99; this.farPos = new THREE.Vector3(1e6, 0, 0);
    // shadow maps must use the full depth range; the world draw then switches to its own slice
    scene.onBeforeRender = () => { if (this.main) this.gl.depthRange(0, 1); }; env.dome.onBeforeRender = () => { if (this.main) this.gl.depthRange(D0, 1); };
    this.setQuality('high');
  }
  setQuality(n) { this.name = n; this.q = QUALITY[n]; this.dyn = 1; const s = this.env.sun.shadow; if (s.mapSize.x !== this.q.shadow) { s.mapSize.set(this.q.shadow, this.q.shadow); s.map?.dispose(); s.map = null; } if (this.w) this.resize(this.w, this.h); this.farAge = 99; }
  resize(w, h) {
    this.w = w; this.h = h; const dpr = Math.min(devicePixelRatio || 1, this.q.dpr); this.r.setPixelRatio(dpr); this.r.setSize(w, h, false); const k = dpr * this.q.scale * this.dyn, W = Math.max(64, Math.round(w * k)), H = Math.max(64, Math.round(h * k)); if (this.W === W && this.H === H) return; this.W = W; this.H = H; this.disposeRT();
    const rt = (a, b, o = {}) => new THREE.WebGLRenderTarget(Math.max(1, a | 0), Math.max(1, b | 0), { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, ...o });
    const g = this.g = rt(W, H, { count: 3, depthBuffer: true }); g.depthTexture = new THREE.DepthTexture(W, H, THREE.UnsignedIntType); for (const i of [1, 2]) { g.textures[i].minFilter = g.textures[i].magFilter = THREE.NearestFilter; } g.textures[0].name = 'color';
    this.t = { ao: rt(W / 2, H / 2), ao2: rt(W / 2, H / 2), ssr: rt(W / 2, H / 2), rays: rt(W / 4, H / 4), comp: rt(W, H), h0: rt(W, H), h1: rt(W, H), mb: rt(W, H) }; this.bl = []; let a = W / 2, b = H / 2; for (let i = 0; i < 6 && b > 6; i++) { this.bl.push(rt(a, b)); a /= 2; b /= 2; } this.reset = true;
  }
  disposeRT() { if (!this.g) return; this.g.depthTexture.dispose(); this.g.dispose(); for (const k in this.t) this.t[k].dispose(); this.bl.forEach(x => x.dispose()); }
  pass(m, dst, set = {}, src) { for (const k in set) m.uniforms[k].value = set[k]; const S = src || dst; m.uniforms.uPx.value.set(1 / (S ? S.width : this.W), 1 / (S ? S.height : this.H)); this.quad.material = m; this.r.setRenderTarget(dst); this.r.render(this.qs, this.qc); }
  // whole-district shadow map, redrawn only when the sun or the train has moved enough
  farShadow(dt, focus) {
    if (!this.q.far || this.env.sun.intensity < .25 || U.uUnder.value > .9) { U.uFarOn.value = 0; return; } this.farAge += dt; if (this.farAge < 9 && this.farPos.distanceTo(focus) < 320) return; this.farAge = 0; this.farPos.copy(focus);
    if (!this.far) { this.far = new THREE.WebGLRenderTarget(2048, 2048, { depthTexture: new THREE.DepthTexture(2048, 2048, THREE.UnsignedIntType), minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }); this.fc = new THREE.OrthographicCamera(-1100, 1100, 1100, -1100, 100, 5200); this.fm = new THREE.MeshBasicMaterial({ colorWrite: false, side: THREE.DoubleSide }); this.fm.onBeforeCompile = s => { for (const k in U) s.uniforms[k] = U[k]; }; }
    const L = this.env.sun.position.clone().sub(this.env.sun.target.position).normalize(); this.fc.position.copy(focus).addScaledVector(L, 2600); this.fc.lookAt(focus); this.fc.updateMatrixWorld(); const hid = []; this.scene.traverseVisible(o => { if ((o.isMesh || o.isPoints || o.isLine) && !o.castShadow) hid.push(o); }); hid.forEach(o => o.visible = false); const sm = this.r.shadowMap.enabled; this.r.shadowMap.enabled = false; this.scene.overrideMaterial = this.fm; this.r.setRenderTarget(this.far); this.gl.depthRange(0, 1); this.r.clear(); const mn = this.main; this.main = false; this.r.render(this.scene, this.fc); this.main = mn; this.scene.overrideMaterial = null; this.r.shadowMap.enabled = sm; hid.forEach(o => o.visible = true);
    U.uFarMat.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(this.fc.projectionMatrix).multiply(this.fc.matrixWorldInverse); U.uFarSh.value = this.far.depthTexture; U.uFarOn.value = 1;
  }
  render(dt, cam, cab, opt = {}) {
    const { r, gl, u, m, t } = this; this.frame++; r.info.reset(); u.uFrame.value = this.frame; cam.updateMatrixWorld(); this.farShadow(dt, U.uFocus.value);
    cam.updateProjectionMatrix(); const vp = U.uVP.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); if (opt.cut) this.reset = true; U.uPVP.value.copy(this.reset ? vp : this.pvp);
    if (cab) { const w = cab.g.matrix; U.uPVC.value.copy(this.reset || !this.pcm ? vp : this.pvp); if (!this.reset && this.pcm) U.uPVC.value.multiply(this.pcm).multiply(new THREE.Matrix4().copy(w).invert()); (this.pcm ??= new THREE.Matrix4()).copy(w); }
    // where was the sky last frame? used for pixels with no surface
    const rot = cam.matrixWorldInverse.clone().setPosition(0, 0, 0); const vr = new THREE.Matrix4().multiplyMatrices(cam.projectionMatrix, rot), rep = new THREE.Matrix4().multiplyMatrices(this.reset || !this.pvr ? vr : this.pvr, vr.clone().invert());
    const n = this.frame % 8 + 1, hal = (i, b) => { let f = 1, q = 0; while (i > 0) { f /= b; q += f * (i % b); i = Math.floor(i / b); } return q; }, jx = this.q.taa ? hal(n, 2) - .5 : 0, jy = this.q.taa ? hal(n, 3) - .5 : 0; const jit = c => { c.projectionMatrix.elements[8] += jx * 2 / this.W; c.projectionMatrix.elements[9] += jy * 2 / this.H; c.projectionMatrixInverse.copy(c.projectionMatrix).invert(); }; jit(cam); u.uP.value.copy(cam.projectionMatrix); u.uIP.value.copy(cam.projectionMatrixInverse);
    if (cab) { const cc = this.cc ??= new THREE.PerspectiveCamera(); cc.fov = cam.fov; cc.aspect = cam.aspect; cc.near = .04; cc.far = 14; cc.updateProjectionMatrix(); jit(cc); cc.matrixWorld.copy(cam.matrixWorld); cc.matrixWorldInverse.copy(cam.matrixWorldInverse); cc.matrixAutoUpdate = cc.matrixWorldAutoUpdate = false; u.uICP.value.copy(cc.projectionMatrixInverse); }
    // ---- geometry
    r.setRenderTarget(this.g); r.setClearColor(0, 0); gl.depthRange(0, 1); r.clear(); if (cab) { cab.scene.environment = this.scene.environment; cab.scene.environmentIntensity = this.scene.environmentIntensity * .5; gl.depthRange(0, D0); cab.glassLayer(false); r.render(cab.scene, this.cc); } this.main = true; r.render(this.scene, cam); this.main = false; if (cab && cab.glass.visible) { gl.depthRange(0, D0); cab.glassLayer(true); r.render(cab.scene, this.cc); cab.glassLayer(false); } gl.depthRange(0, 1); this.sceneCalls = r.info.render.calls; this.sceneTris = r.info.render.triangles;
    const G = this.g.textures; u.tDepth.value = this.g.depthTexture; u.tNrm.value = G[1];
    // ---- screen-space lighting
    const S = this.env.sun, L = S.position.clone().sub(S.target.position).normalize(); if (this.q.ao) { this.m.ao.uniforms.uSunV.value.copy(L).transformDirection(cam.matrixWorldInverse); this.pass(m.ao, t.ao, { uSunK: S.intensity * (1 - U.uUnder.value) }); this.pass(m.blur, t.ao2, { tAO: t.ao.texture }); }
    if (this.q.ssr) this.pass(m.ssr, t.ssr, { tColor: G[0] });
    const sp = U.uSunDir.value.clone().multiplyScalar(1000).add(cam.position).project(cam), fr = U.uSunDir.value.dot(cam.getWorldDirection(new THREE.Vector3())), rk = this.q.rays ? clamp(fr * 1.6 - .25) * this.env.u.uSunVis.value * (1 - U.uUnder.value) * clamp(1 - U.uNight.value * 1.1) : 0; if (rk > .01) { m.rays.uniforms.uSunUv.value.set(sp.x * .5 + .5, sp.y * .5 + .5); this.pass(m.rays, t.rays, { uAsp: cam.aspect }); }
    m.comp.uniforms.uRayCol.value.copy(U.uWarm.value).multiplyScalar(rk * .42); m.comp.uniforms.uEnvCol.value.copy(this.env.u.uHor.value).multiplyScalar(this.scene.environmentIntensity); this.pass(m.comp, t.comp, { tColor: G[0], tAO: t.ao2.texture, tSSR: t.ssr.texture, tRays: rk > .01 ? t.rays.texture : this.black, uHasAO: this.q.ao, uHasSSR: this.q.ssr });
    // ---- temporal resolve, exposure, shutter
    let col = t.comp; if (this.q.taa) { this.pass(m.taa, t.h1, { tColor: t.comp.texture, tHist: t.h0.texture, tVel: G[2], uReproj: rep, uReset: this.reset ? 1 : 0 }); [t.h0, t.h1] = [t.h1, t.h0]; col = t.h0; }
    if (this.q.mb && opt.motionBlur !== false) { this.pass(m.mb, t.mb, { tColor: col.texture, tVel: G[2], uReproj: rep, uShut: this.reset ? 0 : clamp((1 / 110) / Math.max(dt, .004), .15, .8) }); col = t.mb; }
    let src = col; this.bl.forEach((b, i) => { m.down.uniforms.uFirst.value = i === 0 ? 1 : 0; this.pass(m.down, b, { tColor: src.texture }, src); src = b; }); const last = this.bl[this.bl.length - 1]; this.pass(m.expo, this.ex[1], { tColor: last.texture, tPrev: this.ex[0].texture, uRate: this.reset ? 1 : 1 - Math.exp(-dt * 1.7) }); this.ex.reverse(); for (let i = this.bl.length - 1; i > 0; i--) this.pass(m.up, this.bl[i - 1], { tColor: this.bl[i].texture, uK: .82 }, this.bl[i]);
    this.pass(m.final, null, { tColor: col.texture, tBloom: this.bl[0].texture, tExpo: this.ex[0].texture, uTime: U.uTime.value, uNight: U.uNight.value, uBloom: .030 + .022 * U.uNight.value + .02 * U.uWet.value, uFade: opt.fade ?? 1, uTint: this.env.tint ?? ONE }, col); this.pvp.copy(vp); this.pvr = vr; this.reset = false; cam.updateProjectionMatrix();
    this.adapt(dt);
  }
  // hold frame rate by trimming internal resolution; recovers when there is headroom
  adapt(dt) { if (this.noAdapt || dt > .25) return; this.acc.push(dt); if (this.acc.length < 50) return; const a = this.acc.sort((x, y) => x - y)[25]; this.acc = []; const old = this.dyn; if (a > 1 / 48) this.dyn = Math.max(.55, this.dyn - .1); else if (a < 1 / 58 && this.dyn < 1 && (this.calm = (this.calm || 0) + 1) > 6) { this.dyn = Math.min(1, this.dyn + .05); this.calm = 0; } if (old !== this.dyn) this.resize(this.w, this.h); this.stuck = this.dyn <= .56 && a > 1 / 34 ? (this.stuck || 0) + 1 : 0; if (this.stuck > 2 && this.auto) { const o = ['ultra', 'high', 'medium', 'low'], i = o.indexOf(this.name); if (i < 3) this.setQuality(o[i + 1]); this.stuck = 0; } }
}
