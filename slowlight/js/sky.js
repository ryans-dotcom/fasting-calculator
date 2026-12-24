// The nebula sky: ray-marched once into a cube map per star system, then drawn cheaply every frame.
import * as THREE from 'three'
import { HASH, TEX3, FACE, TRI } from './glsl.js'
import { cubeTarget } from './bake.js'

const u = v => ({ value: v })

const BAKE = /* glsl */`
precision highp float; precision highp sampler3D;
out vec4 o;
${HASH}${FACE}${TEX3}
uniform vec3 cA,cB,cC,cD,cBg,uOff; uniform vec3 L[3]; uniform vec3 LC[3];
uniform float uDens,uDust,uWarp,uFreq,uSharp,uBand,uFil,uStars,uGal,uGlow; uniform vec3 uAxis; uniform int uSteps;

vec3 rot(vec3 p){ return vec3(.36*p.x+.48*p.y-.8*p.z,-.8*p.x+.6*p.y,.48*p.x+.64*p.y+.6*p.z); }
float shape(vec3 p,out vec4 w){          // coarse density, cheap enough to use for lighting
  vec4 a=t3s(p*.55+uOff); vec3 q=p+a.xyz*uWarp; w=t3s(q*.9+uOff*1.7);
  float band=uBand*abs(dot(normalize(p),uAxis))*2.4;
  float r=1.-abs(w.y)*1.7;
  return w.x*.7+a.w*.55+uFil*(r*r-.5)*.8-band-.1;
}
float detail(vec3 p,vec4 w){
  vec3 q=rot(p)*2.1+w.xyz*.55; vec4 a=t3(q); vec3 q2=rot(q)*2.13+a.yzx*.35; vec4 b=t3(q2); vec4 c=t3(rot(q2)*2.2+b.xyz*.25);  vec4 d=t3(rot(q2)*4.7);
  float rid=(1.-abs(a.z)*1.9)*.5+(1.-abs(b.w)*1.9)*.28;
  return mix(a.x*.5+b.y*.3+c.z*.18+d.x*.1, rid*.9-.36+c.x*.16+d.y*.1, uFil);
}
float galaxy(vec3 d,vec3 c,vec3 up,float sz,float tilt,out float core){
  vec3 x=normalize(cross(up,c)), y=cross(c,x); vec2 p=vec2(dot(d,x),dot(d,y))/sz; core=0.; if(dot(d,c)<0.||dot(p,p)>9.) return 0.;
  p.y/=tilt; float r=length(p), a=atan(p.y,p.x); float arm=pow(.5+.5*cos(a*2.-log(r+.08)*5.5),2.2);
  float n=t3(vec3(p*5.,sz*900.)).x*.5+.7; core=exp(-r*7.); return (exp(-r*2.6)*(.25+arm)*n)*smoothstep(3.,1.5,r);
}
void main(){
  vec3 d=faceDir(gl_FragCoord.xy); vec3 col=vec3(0.); float T=1.;
  float n=h13(vec3(gl_FragCoord.xy,float(uFace)*17.));
  float t0=.55,t1=3.6; float dt=(t1-t0)/float(uSteps); float t=t0+dt*n;
  for(int i=0;i<uSteps;i++){
    vec3 p=d*t*uFreq; vec4 w; float s=shape(p,w); float dd=s+detail(p,w);
    float fade=smoothstep(t0,t0+.7,t)*smoothstep(t1,t1-.9,t);
    float den=smoothstep(.02,.02+uSharp,dd)*fade;
    float dust=smoothstep(.15,.75,w.z*.7+w.w*.5+dd*.55-.12)*fade*uDust;
    float hf=smoothstep(-.75,.55,s)*fade; vec3 hc=mix(cA,cB,smoothstep(-.6,.7,w.x-w.z*.6)); float hl=0.; for(int k=0;k<3;k++){ vec3 v=L[k]-d*t; hl+=LC[k].g/(.35+dot(v,v)); } col+=T*hc*hf*(.03+.16*hl)*dt*uDens; T*=exp(-hf*dt*.12);
    if(den+dust>.003){
      vec3 lit=vec3(0.);
      for(int k=0;k<3;k++){ vec3 v=L[k]-d*t; float r2=dot(v,v); vec4 q; float sh=shape(p+normalize(v)*.2*uFreq,q); 
        lit+=LC[k]*exp(-max(0.,sh+.22)*2.6-dust*.8)/(.16+r2*1.5); }
      float edge=den*(1.-den)*4.;
      vec3 e=mix(cA,cB,smoothstep(-.35,.4,w.w+dd*.35)); e=mix(e,cC,smoothstep(.45,1.1,dd)*.85); e=mix(e,cD,edge*.55*smoothstep(-.2,.45,w.y+.1)); e=mix(vec3(dot(e,vec3(.3,.5,.2))),e,.92);
      vec3 em=e*(uGlow*den*(.2+1.6*den*den)+lit*(den*.25+edge*edge*1.25));
      em+=dust*lit*cD*cD*.04; float br=dot(em,vec3(.33)); em=mix(em,cC*br*1.25,smoothstep(.12,.9,br)*.55);
      float a=1.-exp(-(den*2.2+dust*9.)*dt*uDens);
      col+=T*em*dt*uDens*3.4*(1.-.75*dust); T*=1.-a;
      if(T<.01) break;
    }
    t+=dt;
  }
  // what is behind the gas
  vec4 g=t3s(d*2.3+uOff); vec3 bg=cBg*(.35+.65*smoothstep(-.6,.9,g.x+g.y*.5))*1.;
  float b=abs(dot(d,uAxis)); float milky=exp(-b*b*14.)*(.55+.45*g.z)*uStars; bg+=mix(cBg*6.,cA,.35)*milky*.35;
  float st=0.; vec3 sc=vec3(0.);
  for(int k=0;k<2;k++){ float R=uRes*(k==0?.5:.31); vec3 q=d*R, c=floor(q); vec3 h=h33(c+float(k)*91.); float on=step(1.-(.012+.05*milky)*(k==0?1.:.55),h.x); vec3 f=q-c-.5-(h.yzx-.5)*.5; float m=on*exp(-dot(f,f)*22.)*(.12+1.3*pow(h.y,7.)); sc+=m*mix(vec3(1.,.72,.5),vec3(.6,.78,1.),h.z); }
  bg+=sc*(.6+milky)*1.2;
  for(int k=0;k<9;k++){ vec3 h=h33(vec3(float(k)*3.7+uOff.x*10.,5.,uOff.y*7.))*2.-1., h2=h33(vec3(float(k)*9.1,uOff.z*9.,2.)); float core; float gl=galaxy(d,normalize(h),normalize(h2-.5),.012+.05*h2.x*h2.x*uGal,.25+.7*h2.y,core); bg+=(mix(vec3(.45,.6,1.),vec3(1.,.75,.6),h2.z)*gl*.7+vec3(1.,.85,.65)*core*1.6)*(k==0?1.:.55)*uGal; }
  o=vec4(col+bg*T, T);
}`

const DRAW_V = /* glsl */`out vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*1000.,1.); gl_Position=p.xyww; }`
const DRAW_F = /* glsl */`
precision highp float; precision highp sampler3D; in vec3 vD; out vec4 o; uniform samplerCube uSky; ${TEX3}
uniform float uTime,uGain,uFlash; uniform vec3 uFlashDir;
void main(){ vec3 d=normalize(vD);
  // the gas drifts: two slightly displaced looks at the same map, cross-faded for ever
  vec3 w=t3(d*1.7+3.).xyz, w2=t3(d*5.+9.).xyz*.35; float a=fract(uTime*.012), b=fract(a+.5);
  vec3 ca=texture(uSky,d+(w+w2)*(a-.5)*.045).rgb, cb=texture(uSky,d+(w+w2)*(b-.5)*.045).rgb; vec3 c=mix(ca,cb,abs(a*2.-1.));
  float l=dot(c,vec3(.33)); vec4 n=t3(d*26.); vec4 n2=t3(d*61.); c*=1.+(n.x*.16+n2.y*.12)*smoothstep(.02,.4,l);
  if(uFlash>.002){ float f=max(dot(d,uFlashDir),0.); c+=c*uFlash*(pow(f,24.)*14.+pow(f,5.)*1.5); }
  o=vec4(c*uGain,1.); }`

export class Sky {
  constructor(noise, tier) {
    this.rt = cubeTarget(tier.sky, { type: THREE.HalfFloatType, mips: true })
    this.bakeMat = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3, vertexShader: TRI, fragmentShader: BAKE, depthTest: false, depthWrite: false,
      uniforms: {
        uN3: u(noise), uFace: u(0), uRes: u(1), cA: u(new THREE.Color()), cB: u(new THREE.Color()), cC: u(new THREE.Color()), cD: u(new THREE.Color()), cBg: u(new THREE.Color()), uOff: u(new THREE.Vector3()),
        L: u([0, 1, 2].map(() => new THREE.Vector3())), LC: u([0, 1, 2].map(() => new THREE.Vector3())), uDens: u(1), uDust: u(.5), uWarp: u(.6), uFreq: u(1), uSharp: u(.5), uBand: u(0), uFil: u(.4), uStars: u(1), uGal: u(1), uGlow: u(.5),
        uAxis: u(new THREE.Vector3(0, 1, 0)), uSteps: u(tier.skySteps)
      }
    })
    this.mat = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: DRAW_V, fragmentShader: DRAW_F, depthWrite: false, depthTest: false, side: THREE.BackSide, uniforms: { uSky: u(this.rt.texture), uN3: u(noise), uTime: u(0), uGain: u(1), uFlash: u(0), uFlashDir: u(new THREE.Vector3(0, 0, 1)) } })
    this.mesh = new THREE.Mesh(new THREE.BoxGeometry(2, 2, 2), this.mat)
    this.mesh.frustumCulled = false; this.mesh.renderOrder = -100
  }
  bake(baker, s, tiles) {
    baker.cube(this.rt, this.bakeMat, tiles, () => {
      const U = this.bakeMat.uniforms
      for (const k of ['cA', 'cB', 'cC', 'cD', 'cBg']) U[k].value.set(s[k])
      U.uOff.value.set(...s.off); U.uAxis.value.set(...s.axis).normalize()
      s.lights.forEach((l, i) => { U.L.value[i].set(...l.p); const c = new THREE.Color(l.c); U.LC.value[i].set(c.r, c.g, c.b).multiplyScalar(l.i) })
      for (const [k, v] of Object.entries({ uDens: s.dens, uDust: s.dust, uWarp: s.warp, uFreq: s.freq, uSharp: s.sharp, uBand: s.band, uFil: s.fil, uStars: s.stars, uGal: s.gal, uGlow: s.glow })) U[k].value = v
    })
  }
}

// Foreground stars: crisp at any resolution, and they smear into streaks when you accelerate.
export class Stars {
  constructor(count) {
    const g = new THREE.InstancedBufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3])
    const a = new Float32Array(count * 4), c = new Float32Array(count * 3); let s = 99
    const R = () => ((s = Math.imul(s ^ (s >>> 15), 2246822519) + 3266489917 | 0) >>> 0) / 4294967296
    for (let i = 0; i < count; i++) {
      const z = R() * 2 - 1, t = R() * 6.2832, r = Math.sqrt(1 - z * z)
      a.set([r * Math.cos(t), z, r * Math.sin(t), Math.pow(R(), 11) + .02], i * 4)
      const k = R(), col = k < .3 ? [1, .74, .52] : k < .5 ? [1, .92, .8] : k < .8 ? [.85, .92, 1] : [.58, .74, 1]; c.set(col, i * 3)
    }
    g.setAttribute('a', new THREE.InstancedBufferAttribute(a, 4)); g.setAttribute('c', new THREE.InstancedBufferAttribute(c, 3)); g.instanceCount = count
    this.mat = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uRes: u(new THREE.Vector2()), uStretch: u(0), uDir: u(new THREE.Vector3(0, 0, -1)), uTime: u(0), uGain: u(1), uTint: u(new THREE.Color(1, 1, 1)) },
      vertexShader: /* glsl */`in vec4 a; in vec3 c; out vec2 q; out vec2 vh; out vec3 vc; uniform vec2 uRes; uniform float uStretch,uTime,uGain; uniform vec3 uDir,uTint;
        void main(){ vec3 d=a.xyz; mat3 V=mat3(viewMatrix); vec4 A=projectionMatrix*vec4(V*d*900.,1.);
          // streak: where this star would appear a moment later as we rush along uDir
          vec3 d2=normalize(d-uDir*uStretch*(.25+.75*a.w)); vec4 B=projectionMatrix*vec4(V*d2*900.,1.);
          if(A.w<=0.||B.w<=0.){ gl_Position=vec4(2.); return; }
          vec2 pa=A.xy/A.w, pb=B.xy/B.w; vec2 ax=(pb-pa)*uRes; float l=length(ax); vec2 t=l>.5?ax/l:vec2(1.,0.), n=vec2(-t.y,t.x);
          float m=a.w, sz=(1.25+3.4*m)*uRes.y/1080.+.45; float tw=.8+.2*sin(uTime*(2.+m*9.)+d.x*300.);
          vec2 off=(position.x<0.?-t*sz:t*sz+ax)+n*position.y*sz; q=position.xy*vec2(l*.5+sz,sz); vh=vec2(l*.5,sz); 
          gl_Position=vec4(pa+off/uRes*2.*vec2(1.),0.,1.); gl_Position.z=1.;
          vc=mix(c,uTint,clamp(uStretch*1.4,0.,.75))*(.22+7.*m)*tw*uGain/(1.+l*.012); }`,
      fragmentShader: /* glsl */`precision highp float; in vec2 q,vh; in vec3 vc; out vec4 o; void main(){ vec2 p=vec2(max(abs(q.x)-vh.x,0.),q.y)/vh.y; float e=max(exp(-dot(p,p)*5.5)-.004,0.); o=vec4(vc*e,1.); }`
    })
    this.mesh = new THREE.Mesh(g, this.mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = -90
  }
}
