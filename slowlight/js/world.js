// Turns a scape description into something you can fly through.
import * as THREE from 'three'
import { NOISE, TEX3 } from './glsl.js'
import { Sun } from './planet.js'
import { mergeParts, lightMaterial, paintMaterial, Ship, randomDesign } from './ship.js'
import { rng } from './scapes.js'

const u = v => ({ value: v }), V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z)

// lighting shared by every custom shader in the near field
export const lit = { uSun: u(V3(1, 0, 0)), uSunCol: u(V3(2, 2, 2)), uSky: u(null), uAmbK: u(1), uTime: u(0), uAccent: u(new THREE.Color()), uN3: u(null), uFog: u(V3()) }
const LIT = /* glsl */`uniform vec3 uSun,uSunCol,uAccent; uniform samplerCube uSky; uniform float uTime,uAmbK; vec3 env(vec3 d,float l){ return textureLod(uSky,d,l).rgb*uAmbK; }`

// ---- rocks -----------------------------------------------------------------------
const ROCK_V = /* glsl */`
in vec4 a; in vec4 b; in vec3 t; in vec4 vc; out vec3 vL,vN,vNo,vW; out vec3 vT; out vec2 vC; out float vF; uniform float uTime,uNear,uFar;
mat3 axis(vec3 k,float g){ float c=cos(g),s=sin(g),o=1.-c; return mat3(c+k.x*k.x*o,k.y*k.x*o+k.z*s,k.z*k.x*o-k.y*s,k.x*k.y*o-k.z*s,c+k.y*k.y*o,k.z*k.y*o+k.x*s,k.x*k.z*o+k.y*s,k.y*k.z*o-k.x*s,c+k.z*k.z*o); }
void main(){ mat3 R=axis(normalize(b.xyz),b.w*uTime+a.w*7.); float d=length(a.xyz-cameraPosition); float s=a.w*smoothstep(uFar,uFar*.72,d); vL=position*(1.+a.w*.02); vNo=normal; vN=R*normal; vec3 w=a.xyz+R*position*s; vW=w; vT=t; vC=vc.rg; vF=a.w; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); if(d<uNear||s<=0.) gl_Position=vec4(2.); }`
const ROCK_F = /* glsl */`
precision highp float; in vec3 vL,vN,vNo,vW,vT; in vec2 vC; in float vF; out vec4 o; uniform sampler2D uRock; uniform float uIce,uHot; uniform vec3 uHotC; uniform vec3 uPl; uniform float uPlR; uniform vec3 uPlN; uniform vec4 uRingS; ${LIT}
void main(){ vec3 q=vL*(.35+.5*clamp(vF*.03,0.,1.)); vec3 w=pow(abs(vNo),vec3(5.)); w/=w.x+w.y+w.z; vec3 tx=texture(uRock,q.zy).rgb, ty=texture(uRock,q.xz).rgb, tz=texture(uRock,q.xy).rgb; vec3 fx=texture(uRock,q.zy*3.7).rgb, fy=texture(uRock,q.xz*3.7).rgb, fz=texture(uRock,q.xy*3.7).rgb;
  vec2 bx=(tx.rg-.5)+(fx.rg-.5)*.7, by=(ty.rg-.5)+(fy.rg-.5)*.7, bz=(tz.rg-.5)+(fz.rg-.5)*.7; vec3 dn=vec3(0.,bx.y,bx.x)*w.x+vec3(by.x,0.,by.y)*w.y+vec3(bz.x,bz.y,0.)*w.z; float h=tx.b*w.x+ty.b*w.y+tz.b*w.z, h2=fx.b*w.x+fy.b*w.y+fz.b*w.z;
  // rotate the bump into world space by reusing the rotation hidden in the two normals
  vec3 N=normalize(vN), No=normalize(vNo); vec3 ax=dFdx(vL), ay=dFdy(vL), wx=dFdx(vW), wy=dFdy(vW); vec3 lp=dn-No*dot(dn,No); float A=dot(ax,ax),B=dot(ax,ay),C=dot(ay,ay),D=dot(lp,ax),E=dot(lp,ay); float det=max(A*C-B*B,1e-14); vec3 wp=(wx*(D*C-E*B)+wy*(E*A-D*B))/det; wp*=length(ax)/max(length(wx),1e-6); N=normalize(N+clamp(wp,vec3(-1.2),vec3(1.2))*1.5);
  vec3 V=normalize(cameraPosition-vW); float ao=vC.x*(.35+.65*h)*(.6+.4*h2); vec3 al=vT*(.45+.75*h)*(.75+.5*h2); al=mix(al,vec3(dot(al,vec3(.33)))*1.6,vC.y*.4);
  float sh=1.; if(uPlR>0.){ vec3 r=uPl-vW; float tt=dot(r,uSun); if(tt>0.) sh=smoothstep(uPlR*.96,uPlR*1.02,length(r-uSun*tt)); }
  float nl=max(dot(N,uSun),0.); vec3 Hh=normalize(V+uSun); float sp=pow(max(dot(N,Hh),0.),mix(22.,90.,uIce)); vec3 c=al*(uSunCol*nl*sh+env(N,6.)*1.6*ao+uAccent*.012);
  c+=uSunCol*sh*sp*mix(.12,.9,uIce)*nl; float fr=pow(1.-max(dot(N,V),0.),4.); c+=env(reflect(-V,N),3.)*fr*mix(.35,1.1,uIce)*ao; if(uIce>.5){ float tr=pow(max(dot(-V,uSun),0.),3.); c+=vT*uSunCol*tr*.5*sh+vT*uSunCol*max(dot(-N,uSun)*.5+.3,0.)*.12*sh; }
  if(uHot>.5){ float cr=smoothstep(.36,.12,h)*smoothstep(.75,.2,vC.x)+smoothstep(.3,.1,h*h2*1.6)*.35; c+=uHotC*cr*(3.+sin(uTime*1.4+vF)*.8); }
  o=vec4(c,1.); }`

export class RockField {
  // one hash grid of rocks that follows the camera; density(p) says how many belong at a point
  constructor(models, tex, o) {
    this.o = o; this.cell = o.cell || 260; this.R = o.cells || 6; this.max = o.max || 2600; this.last = null; this.group = new THREE.Group()
    const far = this.cell * this.R, NEAR = o.lodNear || 150, MID = o.lodMid || 620
    this.mat = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: ROCK_V, fragmentShader: ROCK_F, uniforms: { ...lit, uRock: u(tex.rock), uNear: u(0), uFar: u(far), uIce: u(o.ice ? 1 : 0), uHot: u(o.hot ? 1 : 0), uHotC: u(new THREE.Color(o.hotCol || '#ff4a0c')), uPl: u(V3()), uPlR: u(0) } })
    this.sets = []
    for (let k = 0; k < 4; k++) for (let l = 0; l < 3; l++) {
      const p = models[`rock${k}_${l}`].prims[0], g = new THREE.InstancedBufferGeometry()
      g.setAttribute('position', new THREE.BufferAttribute(p.pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(p.nor, 3)); g.setAttribute('vc', new THREE.BufferAttribute(p.col, 4, true)); g.setIndex(p.idx)
      const n = l === 0 ? 40 : l === 1 ? 260 : this.max / 3 | 0, A = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4), B = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4), T = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3)
      g.setAttribute('a', A); g.setAttribute('b', B); g.setAttribute('t', T); g.instanceCount = 0
      const m = new THREE.Mesh(g, this.mat); m.frustumCulled = false; this.group.add(m); this.sets.push({ g, A, B, T, n, c: 0 })
    }
    this.lod = [NEAR, MID]; this.tint = (o.tints || ['#8a7f74', '#6d655e', '#a3927e', '#5b5a60']).map(c => new THREE.Color(c)); this.cache = new Map(); this.solid = []
  }
  cellRocks(x, y, z) {
    const key = x + ',' + y + ',' + z; let c = this.cache.get(key); if (c) return c
    const r = rng((x * 73856093 ^ y * 19349663 ^ z * 83492791 ^ this.o.seed) >>> 0), s = this.cell; c = []; const p = V3()
    const n = this.o.per || 6
    for (let i = 0; i < n; i++) { p.set((x + r()) * s, (y + r()) * s, (z + r()) * s); const roll = r(), sz = r(), k = r.i(4), t = r.i(this.tint.length), ax = r.dir(), sp = r.r(-.12, .12), dens = this.o.density(p); if (roll < dens) { const size = this.o.min + (this.o.maxSize - this.o.min) * Math.pow(sz, this.o.pow || 5); c.push([p.x, p.y, p.z, size, k, t, ax, sp * Math.min(1, 14 / size)]) } }
    this.cache.set(key, c); if (this.cache.size > 5000) this.cache.clear(); return c
  }
  update(cam) {
    const s = this.cell, cx = Math.floor(cam.x / s), cy = Math.floor(cam.y / s), cz = Math.floor(cam.z / s)
    if (this.last && this.last.distanceToSquared(cam) < 26 * 26) return
    this.last = (this.last || V3()).copy(cam); for (const q of this.sets) q.c = 0; this.solid.length = 0
    const R = this.R, R2 = (R * s) ** 2
    for (let r = 0; r <= R; r++) for (let x = -r; x <= r; x++) for (let y = -r; y <= r; y++) { const edge = Math.abs(x) === r || Math.abs(y) === r; for (let z = -r; z <= r; z += edge ? 1 : 2 * r || 1) {
      if ((x * x + y * y + z * z) > (R + 1) * (R + 1)) continue
      for (const k of this.cellRocks(cx + x, cy + y, cz + z)) {
        const d2 = (k[0] - cam.x) ** 2 + (k[1] - cam.y) ** 2 + (k[2] - cam.z) ** 2; if (d2 > R2) continue
        const e = Math.sqrt(d2) / Math.max(1, k[3] * .14); let l = e < this.lod[0] ? 0 : e < this.lod[1] ? 1 : 2, q = this.sets[k[4] * 3 + l]
        while (q.c >= q.n && l < 2) q = this.sets[k[4] * 3 + ++l]; if (q.c >= q.n) continue
        const i = q.c++; q.A.array.set([k[0], k[1], k[2], k[3]], i * 4); q.B.array.set([...k[6], k[7]], i * 4); const t = this.tint[k[5]]; q.T.array.set([t.r, t.g, t.b], i * 3)
        if (d2 < 400 * 400) this.solid.push(k)
      } } }
    for (const q of this.sets) { q.g.instanceCount = q.c; for (const a of [q.A, q.B, q.T]) { a.clearUpdateRanges(); a.addUpdateRange(0, q.c * a.itemSize); a.needsUpdate = true } }
  }
  dispose() { for (const q of this.sets) q.g.dispose(); this.mat.dispose(); this.group.removeFromParent() }
}

// ---- crystals ----------------------------------------------------------------------
const CRYSTAL_F = /* glsl */`precision highp float; in vec3 vN,vW,vL; in vec4 vv; in float vS; out vec4 o; uniform vec3 uCol; ${LIT}
void main(){ vec3 N=normalize(vN), V=normalize(cameraPosition-vW); if(dot(N,V)<0.) N=-N; float fr=pow(1.-max(dot(N,V),0.),3.); vec3 R=reflect(-V,N); vec3 rf=vec3(env(refract(-V,N,.72),2.).r,env(refract(-V,N,.68),2.).g,env(refract(-V,N,.64),2.).b); float nl=max(dot(N,uSun),0.); float back=pow(max(dot(-V,uSun),0.),2.); float pulse=.75+.25*sin(uTime*.8+vS*9.+vL.z*1.3); vec3 c=uCol*uCol*(.05+.75*pow(vv.r,2.2)*pulse)+uCol*(uSunCol*(nl*.16+back*.5)+rf*1.4)+env(R,1.)*(.12+1.6*fr)+uSunCol*pow(max(dot(R,uSun),0.),140.)*3.; c+=mix(uCol,vec3(1.),.5)*pow(vv.g,3.)*1.2*pulse; o=vec4(c,1.); }`
const INST_V = extra => /* glsl */`in vec4 vc; in vec4 a; in vec4 b; out vec3 vN,vW,vL; out vec4 vv; out float vS; uniform float uTime; vec3 qr(vec4 q,vec3 v){ return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v); } void main(){ vec3 p=position,n=normal; vv=vc; vS=a.w; ${extra} vL=p; vN=qr(b,n); vW=a.xyz+qr(b,p)*a.w; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`

// ---- creatures ---------------------------------------------------------------------
const CREATURE_F = /* glsl */`precision highp float; precision highp sampler3D; in vec3 vN,vW,vL; in vec4 vv; in float vS; out vec4 o; uniform vec3 uSkin,uLumA,uLumB; uniform float uWhale; ${LIT}${TEX3}
void main(){ vec3 N=normalize(vN), V=normalize(cameraPosition-vW); if(dot(N,V)<0.) N=-N; float fr=pow(1.-max(dot(N,V),0.),2.5); float nl=max(dot(N,uSun),0.); float sss=pow(clamp(dot(-V,uSun),0.,1.),2.)*(.25+.75*vv.r); vec3 al=uSkin; float top=vv.b;
  vec4 n=t3(vL*(uWhale>.5?1.3:2.6)), m=t3(vL*(uWhale>.5?4.:8.)); al*=.8+.3*n.x; if(uWhale>.5) al=mix(vec3(.55,.62,.7)*.6,al,smoothstep(.18,.42,top+n.y*.08));
  vec3 q=vL*(uWhale>.5?5.5:9.); vec3 f=fract(q)-.5; float sp=smoothstep(.2,.05,length(f.xy+m.xy*.22))*smoothstep(.0,.35,n.z+.1); float ln=pow(max(1.-abs(n.y+m.x*.25)*3.2,0.),6.); float pl=.55+.45*sin(uTime*1.1-vv.g*9.+vS*3.);
  vec3 lum=mix(uLumA,uLumB,clamp(vv.r+n.x*.4,0.,1.))*(sp*2.4+ln*1.1*(.4+vv.r)+pow(vv.r,7.)*1.1)*pl; vec3 H=normalize(V+uSun); vec3 c=al*(uSunCol*nl+env(N,5.)*1.8)+uSunCol*pow(max(dot(N,H),0.),40.)*.22+env(reflect(-V,N),3.)*fr*.9+uLumA*fr*.28+uSunCol*sss*mix(uLumB,vec3(1.),.3)*.25+lum; o=vec4(c,1.); }`
const RAY_ANIM = 'float t=uTime*1.7+vS*11.+a.w; float w=vc.r; float fl=sin(t-w*2.1)*.62*w*w*3.; p.y+=fl; n=normalize(n+vec3(-sign(p.x)*cos(t-w*2.1)*.7*w,0.,0.)); if(vc.b>.3&&vc.b<.7){ p.x+=sin(t*.6-p.z*1.1)*.12*max(p.z-.7,0.); p.y+=cos(t*.5-p.z*.9)*.09*max(p.z-.7,0.); }'
const WHALE_ANIM = 'float t=uTime*.55+vS*5.+a.w; float k=vc.g; p.y+=sin(t-k*2.6)*.55*k*k*1.2; n=normalize(n+vec3(0.,0.,-cos(t-k*2.6)*.4*k)); if(vc.r>.01&&k<.6){ p.y+=sin(t*.9+1.)*vc.r*.8; p.z+=cos(t*.9)*vc.r*.3; }'

// ---- black hole: bend the light properly ---------------------------------------------
const HOLE_F = /* glsl */`
precision highp float; precision highp sampler3D; in vec3 vW; out vec4 o; uniform vec3 uC,uAx,uA,uB; uniform float uRs,uRout; uniform int uSteps; ${LIT}${TEX3}
void main(){ vec3 ro=(cameraPosition-uC)/uRs, rd=normalize(vW-cameraPosition); float R=uRout; float b=dot(ro,rd), c=dot(ro,ro)-R*R, h=b*b-c; if(h<0.) discard; h=sqrt(h); if(-b+h<0.) discard; vec3 p=ro+rd*max(-b-h,0.); vec3 v=rd; vec3 col=vec3(0.); float T=1.; vec3 L=cross(p,v); float L2=dot(L,L); vec3 X=normalize(cross(uAx,vec3(.3,.1,1.))), Z=cross(uAx,X); bool eaten=false; float glow=0.;
  float jit=fract(52.98*fract(.0671*gl_FragCoord.x+.00584*gl_FragCoord.y));
  for(int i=0;i<uSteps;i++){ float r2=dot(p,p), r=sqrt(r2); if(r<1.02){ eaten=true; break; } if(r>R*1.02&&dot(p,v)>0.) break; float hh=dot(p,uAx); float dt=clamp((r-.85)*.16,.035,.9); dt=min(dt,max(abs(hh)*.45,.06)+.02+max(r-11.,0.)*.3); if(i==0) dt*=jit; 
    vec3 ac=-1.5*L2*p/(r2*r2*r); vec3 np=p+v*dt+ac*dt*dt*.5; v=normalize(v+ac*dt); float h2=dot(np,uAx);
    glow+=dt*.018/(1.+pow(max(r-1.5,0.)*1.7,2.));
    float rc=length(np-uAx*h2); float th=.05+rc*.018; if(rc>2.6&&rc<11.5&&(hh*h2<0.||abs(h2)<th*2.)){ vec3 m=hh*h2<0.?mix(p,np,hh/(hh-h2)):np; float rr=length(m); float ph=atan(dot(m,Z),dot(m,X)); float om=3.2*pow(rr,-1.5); float a=ph-uTime*om*1.4; float a2=ph-uTime*om*1.4; vec4 n=t3(vec3(cos(a)*rr*.55,sin(a)*rr*.55,rr*2.6)), n2=t3(vec3(cos(a2)*rr*1.7,sin(a2)*rr*1.7,rr*7.)); float d=.55+n.x*.5+n2.y*.32; d*=smoothstep(2.6,3.4,rr)*smoothstep(11.5,6.,rr); d=max(d,0.); float w=hh*h2<0.?1.:exp(-h2*h2/(th*th))*dt*2.; vec3 vel=normalize(cross(uAx,m)); float dop=pow(clamp(1.+dot(vel,-v)*.62*pow(3./rr,.5),.2,2.),3.); float tm=pow(3./rr,1.1); vec3 e=mix(uB,uA,clamp(tm*1.15*dop*.8,0.,1.)); e=mix(e,vec3(1.),smoothstep(.9,1.8,tm*dop)*.7); float al=clamp(d*w*.9,0.,1.); col+=T*e*d*w*tm*dop*2.6; T*=1.-al*.75; }
    p=np; if(T<.02) break; }
  vec3 bg=eaten?vec3(0.):texture(uSky,v).rgb; float edge=smoothstep(R,R*.72,length(cross(ro,rd))); if(!eaten){ vec3 q=v*220.; vec3 cc=floor(q); vec3 f=q-cc-.5; float s=step(.9965,fract(sin(dot(cc,vec3(12.9,78.2,37.7)))*43758.5)); bg+=s*exp(-dot(f,f)*14.)*1.6*edge; } 
  col+=uA*glow*.9; float a=mix(1.-T,1.,edge); o=vec4(col+bg*T*edge,a); }`

// ---- soft things ----------------------------------------------------------------------
const PUFF_V = /* glsl */`in vec4 a; in float s; out vec2 q; out float vF,vS; out vec3 vD; uniform vec3 uBox; uniform float uTime; void main(){ vec3 b=uBox; vec3 p=mod(a.xyz*b-cameraPosition+b*.5,b)-b*.5; vD=p; float d=length(p); vF=smoothstep(b.x*.5,b.x*.3,d)*smoothstep(a.w*.35,a.w*1.3,d); vS=s; vec4 e=viewMatrix*vec4(p+cameraPosition,1.); float g=s*6.283+uTime*.01*(s-.5); mat2 R=mat2(cos(g),sin(g),-sin(g),cos(g)); q=position.xy; e.xy+=R*position.xy*a.w; gl_Position=projectionMatrix*e; if(vF<.01) gl_Position=vec4(2.); }`
const PUFF_F = /* glsl */`precision highp float; precision highp sampler3D; in vec2 q; in float vF,vS; in vec3 vD; out vec4 o; uniform vec3 uA,uB; ${LIT}${TEX3} void main(){ float r=length(q); if(r>1.) discard; vec4 n=t3(vec3(q*1.1,vS*17.+uTime*.008)), m=t3(vec3(q*2.7+n.xy*.4,vS*9.)), k=t3(vec3(q*6.+m.xy*.4,vS*31.)); float d=smoothstep(.1,.9,(1.-r)*1.25+n.x*.45+m.y*.26+k.z*.12-.28); vec3 V=normalize(vD); float f=pow(max(dot(V,uSun),0.),5.); vec3 c=mix(uA,uB,.5+n.y*.6)*(.10+.3*d+uSunCol*(.07+.6*f)*(1.-d*.55)); float a=d*vF*.34; o=vec4(c*a,a*.8); }`

export class World {
  constructor(ctx) { this.c = ctx; this.far = new THREE.Scene(); this.near = new THREE.Scene(); this.far.matrixWorldAutoUpdate = true; this.items = []; this.planets = []; this.suns = []; this.v = V3() }

  hullMat(p1, p2, ac, wear = .3) { const m = paintMaterial(this.c.tex); const U = m.userData.u;[p1, p2, ac, '#7d828c', '#15171c', '#0a1a48'].forEach((c, i) => U.uC.value[i].set(c)); U.uFin.value.set(.5, .25, .15, 0); U.uWear.value = wear; return m }
  built(names, scale, cols, glow, k = 3) { // a static structure from the props file
    const G = mergeParts(names.map(n => ({ part: this.c.props[n], m: new THREE.Matrix4() }))), g = new THREE.Group(), mat = this.hullMat(...cols), lm = lightMaterial(); lm.uniforms.uGlow.value.set(glow); lm.uniforms.uK.value = k
    if (G[0]) g.add(new THREE.Mesh(G[0], mat)); if (G[1]) g.add(new THREE.Mesh(G[1], lm)); g.scale.setScalar(scale); this.near.add(g)
    const it = { g, mat, lm, dispose: () => { G.forEach(x => x?.dispose()); mat.dispose(); lm.dispose(); g.removeFromParent() }, update: (dt, t) => { mat.userData.u.uTime.value = t } }
    this.items.push(it); return it
  }

  build(S, baker) {
    this.S = S; const { factory, tier } = this.c
    // hero first and largest; small far worlds get small maps
    S.planets.forEach((s, i) => { const size = s.hero ? tier.hero : s.r > 1500 ? tier.mid : tier.moon; const p = factory.make(s, baker, size); p.name = s.name; p.group.position.set(...s.pos); this.far.add(p.group); this.planets.push(p) })
    S.suns.forEach(s => { const o = new Sun(this.c.noise, s); o.group.position.set(...s.pos); this.far.add(o.group); this.suns.push(o); if (s.pulsar) this.pulsar(o) })
    const hero = this.planets[0]
    for (const f of S.feats) baker.push(() => this['f_' + f.t]?.(f, baker))
    if (S.puffs) baker.push(() => this.puffs(S))
    if (hero?.spec.ring) baker.push(() => this.ringRocks(hero))
    this.L = [0, 1, 2].map(() => new THREE.DirectionalLight()); this.near.add(...this.L)
    this.relight()
  }
  relight() {
    const S = this.S, a = S.suns[0], b = S.suns[1]; const d = this.v.set(...a.pos).normalize(); lit.uSun.value.copy(d); lit.uSunCol.value.set(...a.light); lit.uAccent.value.set(S.accent)
    const k = S.sky, sk = new THREE.Color(k.cA).lerp(new THREE.Color(k.cB), .5); for (const p of this.planets) p.U.uAmb.value.set(sk.r, sk.g, sk.b).multiplyScalar(.1).addScalar(.008)
    this.sunDir = d.clone(); const [A, B, C] = this.L
    A.color.setRGB(...a.light.map(v => v / 2.05)); A.intensity = 5.2; A.position.copy(d).multiplyScalar(100)
    if (b) { B.color.setRGB(...b.light.map(v => v / 2.05)); B.intensity = 3.6; B.position.set(...b.pos).normalize().multiplyScalar(100) } else B.intensity = 0
    const h = this.planets[0]; C.intensity = 0; if (h) { C.color.set(h.spec.pal[3]); C.position.copy(h.group.position).normalize().multiplyScalar(100); C.intensity = .9 }
  }

  // ---- features ----
  f_rocks(f, baker, over = {}) {
    const S = this.S, ice = f.ice, r = rng(S.seed + 5), n = V3(...r.dir()).normalize(); n.y = Math.abs(n.y) + .8; n.normalize(); const N = this.c.cpuNoise
    const field = new RockField(this.c.props, this.c.tex, { seed: S.seed | 0, ice, hot: f.hot, cell: 300, cells: 6, per: 7, min: 2.5, maxSize: 95, pow: 6, max: this.c.tier.rocks,
      tints: ice ? ['#b8dcf0', '#dceefa', '#8fbcd8', '#eef8ff'] : f.hot ? ['#3a2f2c', '#2a2322', '#4a3a34'] : r.pick([['#8a7f74', '#6d655e', '#a3927e', '#5b5a60'], ['#9a6a52', '#7a5546', '#b88a6a'], ['#6c7486', '#8790a2', '#545b6e']]),
      density: p => { if (p.lengthSq() < 170 * 170) return 0; const h = Math.abs(p.dot(n)) / 620, c = N(p.x * .0011, p.y * .0011, p.z * .0011); return Math.max(0, (c * 2.6 + .05) * Math.exp(-h * h)) * .55 * f.n } })
    this.near.add(field.group); this.rocks = field; this.items.push({ update: (dt, t, cam) => field.update(cam), dispose: () => field.dispose() })
  }
  ringRocks(p) {
    const R = p.spec.ring, n = p.ringN, prof = p.profile, C = p.group.position, r = p.r, cols = R.cols
    const v = V3(), field = new RockField(this.c.props, this.c.tex, { seed: (this.S.seed ^ 77) | 0, ice: 1, cell: 130, cells: 7, per: 9, min: .7, maxSize: 26, pow: 7, max: this.c.tier.rocks, tints: cols, lodNear: 120, lodMid: 420,
      density: q => { v.subVectors(q, C); const h = v.dot(n); if (Math.abs(h) > 46) return 0; const x = (v.length() / r - R.inner) / (R.outer - R.inner); if (x < 0 || x > 1) return 0; return prof[(x * 1023 | 0) * 4 + 3] / 255 * Math.exp(-h * h / 420) * 2.2 } })
    field.mat.uniforms.uPlR.value = r; field.mat.uniforms.uPl.value.copy(C); field.group.visible = false; this.near.add(field.group)
    this.items.push({ update: (dt, t, cam) => { const h = Math.abs(v.subVectors(cam, C).dot(n)), x = v.length() / r; const on = h < 1000 && x > R.inner - .35 && x < R.outer + .35; field.group.visible = on; if (on) { field.update(cam); this.inRing = h < 60 && x > R.inner && x < R.outer } else this.inRing = false }, dispose: () => field.dispose() }); this.ringField = field
  }
  f_station(f) { const it = this.built(['station'], f.s, ['#d9d6cf', '#7d8896', this.S.accent], '#ffd79a', 4); it.g.position.set(...f.pos); it.g.rotation.set(-Math.PI / 2 + .5, .3, .2); const up = it.update; it.update = (dt, t) => { up(dt, t); it.g.rotateY(dt * .02) }; it.solid = f.s * 3; this.poi('Halo station', it.g.position, f.s * 10); this.station = it }
  f_gate(f) {
    const it = this.built(['gate'], 13, ['#5d5a52', '#38342f', this.S.accent], this.S.accent, 3); it.g.position.set(...f.pos); it.g.lookAt(0, 0, 0); this.gate = it; it.R = 130; it.n = V3(0, 0, 1).applyQuaternion(it.g.quaternion)
    const m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uTime: lit.uTime, uN3: lit.uN3, uCol: u(new THREE.Color(this.S.accent)), uHit: u(0) }, vertexShader: 'out vec2 q; void main(){ q=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: `precision highp float; precision highp sampler3D; in vec2 q; out vec4 o; uniform vec3 uCol; uniform float uTime,uHit; ${TEX3} void main(){ float r=length(q); if(r>1.) discard; float a=atan(q.y,q.x); vec4 n=t3(vec3(q*3.+vec2(cos(uTime*.1),sin(uTime*.13)),uTime*.12)), m=t3(vec3(cos(a+r*3.-uTime*.4)*2.,sin(a+r*3.-uTime*.4)*2.,r*3.-uTime*.3)); float w=pow(max(1.-abs(n.x+m.y*.6)*1.8,0.),5.); float k=(.05+w*.4)*smoothstep(.1,1.,r)+pow(r,14.)*.7+uHit*exp(-pow((r-uHit*0.)*2.,2.))*2.; o=vec4(uCol*k,1.); }` })
    const d = new THREE.Mesh(new THREE.CircleGeometry(1, 72), m); d.scale.setScalar(9.2); d.rotation.x = 0; it.g.children[0].geometry; it.g.add(d); it.film = m; this.poi('Ancient gate', it.g.position, 130)
    const up = it.update; it.update = (dt, t) => { up(dt, t); m.uniforms.uHit.value *= Math.exp(-dt * 2) }
  }
  f_derelict(f) { const it = this.built(['derelict'], f.s, ['#6f6a62', '#4a4a50', '#8a4030'], '#ff8a50', 1.2); it.mat.userData.u.uWear.value = 1; it.g.position.set(...f.pos); const r = rng(f.s * 1e4 | 0); it.g.rotation.set(r.r(-.6, .6), r() * 6.28, r.r(-.9, .9)); const ax = V3(...r.dir()); const up = it.update; it.update = (dt, t) => { up(dt, t); it.g.rotateOnAxis(ax, dt * .008); it.lm.uniforms.uK.value = Math.sin(t * 3.1) * Math.sin(t * 7.7 + f.s) > .1 ? 1.4 : .1 }; it.solid = f.s * 3; this.poi('Derelict', it.g.position, f.s * 14) }
  f_orbitring(f) {
    const p = this.planets[f.planet], N = 220, rad = p.r * f.r, g = new THREE.Group(), src = mergeParts([{ part: this.c.props.ringmod, m: new THREE.Matrix4() }]), mat = this.hullMat('#cfd2d6', '#707a88', this.S.accent), lm = lightMaterial(); lm.uniforms.uGlow.value.set('#ffd08a'); lm.uniforms.uK.value = 6
    const len = 2 * Math.PI * rad / N / 1.98, q = new THREE.Quaternion(), m = new THREE.Matrix4(), up = V3(0, 1, 0)
    // instancing: patch both materials to read an instance matrix through three's own path
    const A = new THREE.InstancedMesh(src[0], mat, N), B = new THREE.InstancedMesh(src[1], lm, N); lm.defines = {}; lm.vertexShader = lm.vertexShader.replace('vec4 p=modelViewMatrix*vec4(position,1.)', 'vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.)')
    for (let i = 0; i < N; i++) { const a = i / N * Math.PI * 2; q.setFromAxisAngle(up, -a); m.compose(V3(Math.cos(a) * rad, 0, Math.sin(a) * rad), q, V3(len, len, len)); m.multiply(new THREE.Matrix4().makeRotationZ(-Math.PI / 2)); A.setMatrixAt(i, m); B.setMatrixAt(i, m) }
    A.frustumCulled = B.frustumCulled = false; g.add(A, B); g.position.copy(p.group.position); g.quaternion.setFromUnitVectors(up, V3(...rng(this.S.seed).dir()).multiplyScalar(.35).add(V3(0, 1, .1)).normalize()); this.near.add(g)
    this.items.push({ update: (dt, t) => { g.rotateY(dt * .003); mat.userData.u.uTime.value = t }, dispose: () => { src.forEach(x => x?.dispose()); mat.dispose(); lm.dispose(); g.removeFromParent() } }); this.poi('Orbital ring', p.group.position.clone().add(V3(0, 0, rad)), 200)
  }
  f_crystals(f) {
    const r = rng(this.S.seed + 9), n = this.c.tier.lite ? 44 : 80, mat = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: INST_V(''), fragmentShader: CRYSTAL_F, uniforms: { ...lit, uCol: u(new THREE.Color(f.col)) } }), out = []
    for (let k = 0; k < 2; k++) { const p = this.c.props['crystal' + k].prims[0]; out.push(this.instanced(p, mat, n / 2, () => { const d = V3(...r.dir()).multiply(V3(1, .45, 1)).normalize().multiplyScalar(r.r(260, 3600)); d.z -= 700; const q = new THREE.Quaternion().setFromUnitVectors(V3(0, 1, 0), V3(...r.dir())); return [d, Math.pow(r(), 3) * 120 + 10, q] })) }
    this.items.push({ update() {}, dispose: () => { out.forEach(m => { m.geometry.dispose(); m.removeFromParent() }); mat.dispose() } }); this.crystals = out
  }
  instanced(p, mat, n, fn) {
    const g = new THREE.InstancedBufferGeometry(), A = new Float32Array(n * 4), B = new Float32Array(n * 4); g.setAttribute('position', new THREE.BufferAttribute(p.pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(p.nor, 3)); g.setAttribute('vc', new THREE.BufferAttribute(p.col, 4, true)); g.setIndex(p.idx)
    for (let i = 0; i < n; i++) { const [d, s, q] = fn(i); A.set([d.x, d.y, d.z, s], i * 4); B.set([q.x, q.y, q.z, q.w], i * 4) }
    g.setAttribute('a', new THREE.InstancedBufferAttribute(A, 4)); g.setAttribute('b', new THREE.InstancedBufferAttribute(B, 4)); g.instanceCount = n; const m = new THREE.Mesh(g, mat); m.frustumCulled = false; this.near.add(m); return m
  }
  herd(kind, n, sizes, origin, spread, speed, name) {
    const r = rng(this.S.seed + 21 + n), P = this.c.props[kind], whale = kind === 'whale'
    const looks = whale ? [['#28406e', '#4af0ff', '#ff70d0'], ['#3a2a66', '#9a7bff', '#5affe0'], ['#1f4a58', '#ffd070', '#50ffd0']] : [['#2a1c5a', '#48e8ff', '#ff58c8'], ['#0f4a52', '#70ffd0', '#ffe070'], ['#5a1a3a', '#ffb050', '#ff5090']], k = r.pick(looks)
    const mat = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.DoubleSide, vertexShader: INST_V(whale ? WHALE_ANIM : RAY_ANIM), fragmentShader: CREATURE_F, uniforms: { ...lit, uSkin: u(new THREE.Color(k[0])), uLumA: u(new THREE.Color(k[1])), uLumB: u(new THREE.Color(k[2])), uWhale: u(whale ? 1 : 0) } })
    const dir = V3(...r.dir()).setY(r.r(-.12, .12)).normalize(), O = origin.clone(), off = Array.from({ length: n }, () => V3(r.r(-1, 1) * spread, r.r(-.45, .45) * spread, r.r(-1, 1) * spread)), ph = off.map(() => r() * 6.28), sz = off.map((_, i) => (i ? r.r(...sizes) : sizes[1]))
    const m = this.instanced(P.prims[0], mat, n, i => [O.clone().add(off[i]), sz[i], new THREE.Quaternion()]), A = m.geometry.attributes.a, B = m.geometry.attributes.b, q = new THREE.Quaternion(), M = new THREE.Matrix4(), X = V3(), Y = V3(0, 1, 0), d = V3(); let heading = Math.atan2(dir.x, dir.z)
    const it = { pos: O, update: (dt, t, cam) => {
      // wander, and curve gently back toward the traveller so there is always something to look at
      const want = Math.atan2(cam.x - O.x, cam.z - O.z), dist = O.distanceTo(cam); let e = want - heading; e = Math.atan2(Math.sin(e), Math.cos(e)); heading += (dist > spread * 3 ? e * .12 : .05 * Math.sin(t * .1)) * dt
      d.set(Math.sin(heading), .1 * Math.sin(t * .07), Math.cos(heading)).normalize(); O.addScaledVector(d, speed * dt); O.y += (cam.y - O.y) * .02 * dt
      for (let i = 0; i < n; i++) { X.copy(d).applyAxisAngle(Y, .18 * Math.sin(t * .23 + ph[i])); X.y += .14 * Math.sin(t * .31 + ph[i] * 2); X.normalize(); M.lookAt(V3(), X, Y); q.setFromRotationMatrix(M); q.multiply(new THREE.Quaternion().setFromAxisAngle(V3(0, 0, 1), .25 * Math.sin(t * .2 + ph[i]))); const s = spread * .16; A.array.set([O.x + off[i].x + Math.sin(t * .11 + ph[i]) * s, O.y + off[i].y + Math.sin(t * .17 + ph[i] * 3) * s * .6, O.z + off[i].z + Math.cos(t * .13 + ph[i]) * s, sz[i]], i * 4); B.array.set([q.x, q.y, q.z, q.w], i * 4) }
      A.needsUpdate = B.needsUpdate = true }, dispose: () => { m.geometry.dispose(); mat.dispose(); m.removeFromParent() } }
    it.poi = this.poi(name, O, spread); this.items.push(it); return it
  }
  f_whales(f) { this.herd('whale', f.n, [16, 46], V3(...rng(this.S.seed + 3).dir()).multiplyScalar(160).add(V3(40, 20, -620)), 300, 26, 'Star whales') }
  f_rays(f) { this.herd('ray', f.n, [7, 17], V3(-60, 30, -380), 110, 34, 'Void rays') }
  f_traffic(f) {
    const r = rng(this.S.seed + 31), to = this.station ? this.station.g.position.clone() : this.planets[0].group.position.clone().multiplyScalar(.5)
    const n = this.c.tier.lite ? Math.ceil(f.n / 2) : f.n; for (let i = 0; i < n; i++) { const s = new Ship(this.c.parts, this.c.tex, { trail: false }).build(randomDesign(r)); s.hull.castShadow = false; const k = r.r(1.2, 3.4); s.group.scale.setScalar(k); this.near.add(s.group)
      const a = V3(...r.dir()).multiplyScalar(r.r(500, 2200)).add(to), b = V3(...r.dir()).multiplyScalar(r.r(500, 2200)).add(to), L = a.distanceTo(b), sp = r.r(28, 80); let t0 = r() * L; s.group.lookAt(b.clone().sub(a).negate()); const dir = b.clone().sub(a).normalize(); s.group.quaternion.setFromUnitVectors(V3(0, 0, -1), dir)
      this.items.push({ update: (dt, t) => { t0 = (t0 + sp * dt) % L; s.group.position.copy(a).addScaledVector(dir, t0); const e = Math.min(1, t0 / 120, (L - t0) / 120); s.group.scale.setScalar(k * Math.max(.001, e)); s.update(dt, t, .5, 0) }, dispose: () => s.dispose() }) }
  }
  f_blackhole(f) {
    const mat = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, vertexShader: 'out vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }', fragmentShader: HOLE_F,
      uniforms: { ...lit, uC: u(V3(...f.pos)), uAx: u(V3(...f.tilt).normalize()), uA: u(new THREE.Color(f.tint[0])), uB: u(new THREE.Color(f.tint[1])), uRs: u(f.r), uRout: u(15), uSteps: u(this.c.tier.holeSteps) } })
    const m = new THREE.Mesh(new THREE.IcosahedronGeometry(f.r * 15.4, 4), mat); m.position.set(...f.pos); m.frustumCulled = false; m.renderOrder = 1; this.far.add(m); this.hole = { pos: m.position, r: f.r, mat }
    this.items.push({ update: (dt, t, cam) => { const ins = cam.distanceTo(m.position) < f.r * 15.8; mat.side = ins ? THREE.BackSide : THREE.FrontSide; mat.depthTest = !ins }, dispose: () => { m.geometry.dispose(); mat.dispose(); m.removeFromParent() } }); this.poi('Black hole ' + this.S.name, m.position, f.r * 4, 'Even the light goes round.')
  }
  f_shattered(f, baker) {
    // the broken pieces wear the same painted surface the whole planet would have had
    const p = this.c.factory.make(f.spec, baker, this.c.tier.mid), ch = Object.values(this.c.props).filter(o => o.name.startsWith('chunk')), pos = [], nor = [], cen = [], psh = [], inn = [], idx = []; let b = 0
    for (const c of ch) for (const q of c.prims) { const n = q.pos.length / 3; for (let i = 0; i < n; i++) { pos.push(q.pos[i * 3], q.pos[i * 3 + 1], q.pos[i * 3 + 2]); nor.push(q.nor[i * 3], q.nor[i * 3 + 1], q.nor[i * 3 + 2]); cen.push(...c.sock.c); psh.push(...c.sock.p); inn.push(q.mat === 'lava' ? 1 : 0) } for (const i of q.idx) idx.push(b + i); b += n }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('cen', new THREE.Float32BufferAttribute(cen, 3)); g.setAttribute('psh', new THREE.Float32BufferAttribute(psh, 3)); g.setAttribute('inn', new THREE.Float32BufferAttribute(inn, 1)); g.setIndex(idx)
    const mat = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: { ...lit, uCol: u(p.maps.col.texture), uNor: u(p.maps.nor.texture), uR: u(f.r), uC: u(V3(...f.pos)), uGlow: u(new THREE.Color(f.spec.glow || '#ff4a0c')) },
      vertexShader: 'in vec3 cen,psh; in float inn; out vec3 vL,vN,vW; out float vI,vD; uniform vec3 uC; uniform float uR,uTime; mat3 rot(vec3 k,float g){ float c=cos(g),s=sin(g),o=1.-c; return mat3(c+k.x*k.x*o,k.y*k.x*o+k.z*s,k.z*k.x*o-k.y*s,k.x*k.y*o-k.z*s,c+k.y*k.y*o,k.z*k.y*o+k.x*s,k.x*k.z*o+k.y*s,k.y*k.z*o-k.x*s,c+k.z*k.z*o); } void main(){ vec3 k=normalize(psh.zxy+vec3(.1,.2,.05)); mat3 R=rot(k,uTime*.012*(1.+length(psh))*sign(psh.x)+length(psh)*.5); vec3 p=cen+R*(position-cen)+psh*(1.+.05*sin(uTime*.12+cen.x*9.)); vL=position; vN=R*normal; vI=inn; vD=length(position); vec4 w=vec4(uC+p*uR,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }',
      fragmentShader: `precision highp float; precision highp sampler3D; in vec3 vL,vN,vW; in float vI,vD; out vec4 o; uniform samplerCube uCol,uNor; uniform vec3 uGlow,uC; uniform float uR; ${LIT}${TEX3} void main(){ vec3 V=normalize(cameraPosition-vW), N=normalize(vN); vec3 c; float nl=dot(N,uSun);
        if(vI<.5){ vec3 d=normalize(vL); vec4 a=texture(uCol,d); vec3 n=texture(uNor,d).rgb*2.-1.; N=normalize(N+(n-d)*1.3); nl=max(dot(N,uSun),0.); c=a.rgb*a.rgb*(uSunCol*nl+env(N,6.)*1.4+uGlow*.03); c+=uGlow*pow(texture(uNor,d).a,2.)*3.; }
        else { vec4 n=t3(vL*3.), m=t3(vL*9.+n.xyz), k=t3(vL*27.+m.xyz*.6); float dep=smoothstep(1.,.35,vD); vec3 rk=mix(vec3(.10,.075,.07),vec3(.26,.2,.17),.5+m.x*.5)*(.7+.4*k.y); N=normalize(N+m.xyz*.35+k.xyz*.25); nl=max(dot(N,uSun),0.); float cr=pow(max(1.-abs(n.y+m.z*.45)*2.1,0.),3.); float heat=clamp(dep*1.25+cr*.65*(.35+dep)-.12+k.x*.12,0.,1.6); c=rk*(uSunCol*nl+env(N,6.)*1.4); c+=uGlow*heat*heat*(3.2+.8*sin(uTime*.6+n.x*6.)); c+=vec3(1.,.8,.4)*pow(max(heat-.75,0.),2.)*5.; }
        o=vec4(c,1.); }` })
    const m = new THREE.Mesh(g, mat); m.frustumCulled = false; this.far.add(m)
    const core = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { ...lit, uGlow: mat.uniforms.uGlow, uC: mat.uniforms.uC, uS: u(f.r * 1.9) }, vertexShader: 'out vec2 q; uniform vec3 uC; uniform float uS; void main(){ q=position.xy; vec4 c=viewMatrix*vec4(uC,1.); c.xy+=q*uS; gl_Position=projectionMatrix*c; }', fragmentShader: 'precision highp float; in vec2 q; out vec4 o; uniform vec3 uGlow; uniform float uTime; void main(){ float r=length(q); o=vec4(uGlow*(exp(-r*r*7.)*.8+exp(-r*3.)*.12)*smoothstep(1.,.6,r)*(1.+.08*sin(uTime*2.)),1.); }' })); core.frustumCulled = false; core.renderOrder = 3; this.far.add(core)
    this.items.push({ update() {}, dispose: () => { g.dispose(); mat.dispose(); core.geometry.dispose(); core.material.dispose(); m.removeFromParent(); core.removeFromParent(); p.dispose() } }); this.core = { pos: V3(...f.pos), r: f.r }; this.poi(this.S.name + ', what is left of it', this.core.pos, f.r * 1.4, 'Something hit it very hard, very recently.'); this.far.add(p.group); p.group.visible = false
  }
  f_protostars() {
    const r = rng(this.S.seed + 41), n = 26, a = new Float32Array(n * 4), c = new Float32Array(n * 3), cols = [this.S.sky.cC, this.S.sky.cD, '#cfe4ff'].map(x => new THREE.Color(x))
    for (let i = 0; i < n; i++) { const d = V3(...r.dir()).multiply(V3(1, .5, 1)).normalize().multiplyScalar(r.r(1800, 15000)); a.set([d.x, d.y, d.z, r.r(40, 260) * (d.length() / 7000 + .4)], i * 4); const k = r.pick(cols); c.set([k.r, k.g, k.b], i * 3) }
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute('a', new THREE.InstancedBufferAttribute(a, 4)); g.setAttribute('c', new THREE.InstancedBufferAttribute(c, 3)); g.instanceCount = n
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uTime: lit.uTime }, vertexShader: 'in vec4 a; in vec3 c; out vec2 q; out vec3 vc; out float vs; uniform float uTime; void main(){ q=position.xy; vc=c; vs=a.w; vec4 e=viewMatrix*vec4(a.xyz,1.); e.xy+=q*a.w*9.; gl_Position=projectionMatrix*e; }', fragmentShader: 'precision highp float; in vec2 q; in vec3 vc; in float vs; out vec4 o; uniform float uTime; void main(){ float r=length(q); float s=exp(-r*r*900.)*26.+exp(-r*11.)*.9+exp(-r*3.5)*.16; float sp=exp(-abs(q.x)*90.)*exp(-abs(q.y)*7.)+exp(-abs(q.y)*90.)*exp(-abs(q.x)*7.); o=vec4((mix(vc,vec3(1.),exp(-r*30.))*s+vc*sp*.8)*smoothstep(1.,.5,r)*(.9+.1*sin(uTime*3.+vs)),1.); }' })); m.frustumCulled = false; this.far.add(m)
    this.items.push({ update() {}, dispose: () => { g.dispose(); m.material.dispose(); m.removeFromParent() } })
  }
  f_comet() {
    const r = rng(this.S.seed + 51), p0 = V3(r.r(-5000, 5000), r.r(600, 2600), r.r(-9000, -5000)), vel = V3(...r.dir()).setY(r.r(-.1, .1)).normalize().multiplyScalar(70), tail = V3(...this.S.suns[0].pos).normalize().negate()
    const g = new THREE.PlaneGeometry(1, 1, 1, 1), m = new THREE.Mesh(g, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { ...lit, uP: u(p0), uT: u(tail), uV: u(vel) }, vertexShader: 'out vec2 q; uniform vec3 uP,uT; void main(){ q=vec2(position.x+.5,position.y*2.); vec3 a=(viewMatrix*vec4(uP,1.)).xyz, t=mat3(viewMatrix)*uT; vec3 s=normalize(cross(t,normalize(a))); vec3 p=a+t*(q.x*5200.-260.)+s*q.y*620.; gl_Position=projectionMatrix*vec4(p,1.); }',
      fragmentShader: `precision highp float; precision highp sampler3D; in vec2 q; out vec4 o; ${LIT}${TEX3} void main(){ float x=q.x*5200.-260.; vec2 e=vec2(x,q.y*620.); float head=exp(-dot(e,e)/(70.*70.))*7.+exp(-length(e)/70.)*.9; float t=max(q.x-.05,0.); float n=t3(vec3(q.x*3.-uTime*.25,q.y*5.,uTime*.05)).x*.35+t3(vec3(q.x*9.-uTime*.6,q.y*17.,1.)).y*.25; float w=.06+t*.62; float d=exp(-pow(q.y/w,2.)*2.2)*exp(-t*3.6)*smoothstep(0.,.02,t)*(1.+n*1.4)*.42; float ion=exp(-pow((q.y+.02)/(.02+t*.06),2.))*exp(-t*2.4)*smoothstep(0.,.02,t)*.5; o=vec4(vec3(1.,.93,.82)*head+vec3(.95,.85,.68)*d+vec3(.35,.7,1.)*ion*(1.+n),1.); o.rgb*=smoothstep(1.,.45,q.x)*smoothstep(1.,.7,abs(q.y))*smoothstep(0.,.02,q.x); }` })); m.frustumCulled = false; m.renderOrder = 3; this.far.add(m)
    const poi = this.poi('Comet', p0, 100); this.items.push({ update: dt => { p0.addScaledVector(vel, dt) }, dispose: () => { g.dispose(); m.material.dispose(); m.removeFromParent() } }); this.comet = poi
  }
  pulsar(sun) {
    const mat = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { ...lit, uAx: u(V3(0, 1, 0)), uP: u(sun.group.position), uB: u(new THREE.Color(sun.spec.b)) }, vertexShader: 'out vec2 q; uniform vec3 uP,uAx; void main(){ q=position.xy*2.; vec3 a=(viewMatrix*vec4(uP,1.)).xyz, t=mat3(viewMatrix)*uAx; vec3 s=normalize(cross(t,normalize(a))); vec3 p=a+t*q.x*26000.+s*q.y*2600.; gl_Position=projectionMatrix*vec4(p,1.); }',
      fragmentShader: `precision highp float; precision highp sampler3D; in vec2 q; out vec4 o; uniform vec3 uB; ${LIT}${TEX3} void main(){ float x=abs(q.x); float w=.03+x*.5; float n=.8+.35*t3(vec3(x*9.-uTime*3.,q.y*4.,uTime*.3)).x; float d=exp(-pow(q.y/w,2.)*3.)*exp(-x*2.6)*n; float c=exp(-pow(q.y/(w*.22),2.)*2.)*exp(-x*2.); o=vec4(uB*d*1.1+vec3(.8,.92,1.)*c*1.3,1.); }` })
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat); m.frustumCulled = false; m.renderOrder = 3; this.far.add(m); const ax = V3(.5, .8, .1).normalize(), sp = V3(0, 1, .2).normalize()
    this.items.push({ update: dt => { ax.applyAxisAngle(sp, dt * .9); mat.uniforms.uAx.value.copy(ax) }, dispose: () => { m.geometry.dispose(); mat.dispose(); m.removeFromParent() } }); this.poi('Pulsar', sun.group.position, sun.r * 3, 'It has been keeping time for nine million years.')
  }
  puffs(S) {
    const r = rng(S.seed + 61), n = this.c.tier.puffs, a = new Float32Array(n * 4), s = new Float32Array(n); for (let i = 0; i < n; i++) { a.set([r(), r(), r(), r.r(260, 900)], i * 4); s[i] = r() }
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute('a', new THREE.InstancedBufferAttribute(a, 4)); g.setAttribute('s', new THREE.InstancedBufferAttribute(s, 1)); g.instanceCount = n
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, vertexShader: PUFF_V, fragmentShader: PUFF_F, uniforms: { ...lit, uBox: u(V3(7000, 5000, 7000)), uA: u(new THREE.Color(S.sky.cA)), uB: u(new THREE.Color(S.sky.cB)) } })); m.frustumCulled = false; m.renderOrder = 8; this.far.add(m); this.items.push({ update() {}, dispose: () => { g.dispose(); m.material.dispose(); m.removeFromParent() } })
  }
  poi(name, pos, r, note) { const p = { name, pos, r, note: note || '' }; (this.pois ||= []).push(p); return p }

  // ---- every frame ----
  update(dt, t, cam) {
    const S = this.S; lit.uTime.value = t % 3600
    this.suns.forEach(s => s.update(dt, t))
    this.planets.forEach((p, i) => {
      const s = p.spec; if (s.orbit) { const o = s.orbit, c = this.planets[o.of].group.position; o.a += dt * o.speed; p.group.position.set(c.x + Math.cos(o.a) * o.d, c.y + Math.sin(o.a) * o.d * o.tilt, c.z + Math.sin(o.a) * o.d) }
      const L = p.light; L.uSun.value.copy(this.suns[0].group.position).sub(p.group.position).normalize(); L.uSunCol.value.set(...S.suns[0].light); if (this.suns[1]) { L.uSun2.value.copy(this.suns[1].group.position).sub(p.group.position).normalize(); L.uSun2Col.value.set(...S.suns[1].light) }
      let k = 0; for (const q of this.planets) if (q !== p && k < 4 && q.group.position.distanceToSquared(p.group.position) < (p.r * 9) ** 2) { const g = q.group.position; L.uOcc.value[k++].set(g.x, g.y, g.z, q.r) } while (k < 4) L.uOcc.value[k++].w = 0
      p.update(dt, t, cam)
    })
    for (const it of this.items) it.update?.(dt, t, cam)
  }
  // closest solid thing: used to keep the ship out of the scenery
  avoid(p, push) {
    let near = 1e9; const v = this.v
    const ball = (c, r, soft) => { v.subVectors(p, c); const d = v.length(), a = d - r; if (a < near) near = a; if (a < soft) push.addScaledVector(v.divideScalar(d || 1), Math.pow(1 - Math.max(0, a) / soft, 2) * 1.0 + (a < 0 ? -a / soft * 3 : 0)) }
    for (const q of this.planets) ball(q.group.position, q.r * 1.035, q.r * .1)
    for (const s of this.suns) ball(s.group.position, s.r * 1.3, s.r)
    if (this.hole) ball(this.hole.pos, this.hole.r * 3.2, this.hole.r * 3); if (this.core) ball(this.core.pos, this.core.r * 1.25, this.core.r * .4)
    for (const it of this.items) if (it.solid) ball(it.g.position, it.solid, it.solid * .8)
    for (const f of [this.rocks, this.ringField]) if (f?.group.visible) for (const k of f.solid) { const dx = p.x - k[0], dy = p.y - k[1], dz = p.z - k[2], R = k[3] * 1.15 + 6; if (dx * dx + dy * dy + dz * dz < (R * 1.8) ** 2) { ball({ x: k[0], y: k[1], z: k[2] }, R, R * .8) } }
    return near
  }
  dispose() { this.planets.forEach(p => p.dispose()); this.suns.forEach(s => s.dispose()); this.items.forEach(i => i.dispose()); for (const s of [this.far, this.near]) s.clear() }
}
