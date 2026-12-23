// Coastlines. Each break has its own height function, evaluated on the GPU into a polar map around the
// line-up (dense close by, coarse at the horizon), with normals, occlusion and sun shadows baked once.
import { THREE, SH, rt } from './gfx.js';
import { COMMON, ENV, FOG } from './glsl.js';

const LIB = /* glsl */`
vec3 nd(vec2 x){vec2 i=floor(x),f=fract(x),u=f*f*f*(f*(f*6.-15.)+10.),du=30.*f*f*(f*(f-2.)+1.);
  float a=hash12(i),b=hash12(i+vec2(1,0)),c=hash12(i+vec2(0,1)),d=hash12(i+vec2(1,1));
  return vec3(a+(b-a)*u.x+(c-a)*u.y+(a-b-c+d)*u.x*u.y,du*(vec2(b-a,c-a)+(a-b-c+d)*u.yx));}
const mat2 RM=mat2(.8,.6,-.6,.8);
// eroded hills: slopes already built up receive less detail, which carves valleys
float eroded(vec2 p,int oct){float a=0.,b=1.,s=0.;vec2 d=vec2(0.);for(int i=0;i<12;i++){if(i>=oct)break;vec3 n=nd(p);d+=n.yz;a+=b*n.x/(1.+dot(d,d));s+=b;b*=.5;p=RM*p*2.03;}return a/s*2.;}
// knife-edged ridges
float ridged(vec2 p,int oct){float a=.5,s=0.,w=1.;for(int i=0;i<12;i++){if(i>=oct)break;float n=1.-abs(nd(p).x*2.-1.);n*=n;n*=w;w=clamp(n*2.1,0.,1.);s+=a*n;a*=.5;p=RM*p*2.07;}return s;}
float fbmT(vec2 p,int oct){float a=.5,s=0.;for(int i=0;i<12;i++){if(i>=oct)break;s+=a*nd(p).x;a*=.5;p=RM*p*2.03;}return s;}
float smax(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return max(a,b)+h*h*k*.25;}
float smin(float a,float b,float k){return -smax(-a,-b,k);}
// rock tower rising out of the sea
float stack(vec2 p,vec2 c,float r,float h,float s){vec2 d=p-c;float l=length(d)+(fbmT(p*.03+s,4)-.5)*r*1.0+(fbmT(p*.12+s,3)-.5)*r*.25;float e=smoothstep(r,r*.72,l);return e*h*(.62+.5*fbmT(p*.022+s*3.,4)+.25*smoothstep(r*.8,0.,l))-(1.-e)*20.;}
`;

export class Terrain {
  constructor(gfx, def, tex) {
    this.gfx = gfx; const T = gfx.tier.terrain, W = this.W = T >= 380 ? 3072 : T >= 260 ? 2048 : 1280, H = this.H = T >= 380 ? 768 : 512;
    const [a0, a1] = def.sector || [-1.2, 3.6], r0 = this.r0 = def.r0 || 90, r1 = this.r1 = def.r1 || 9000; this.a0 = a0; this.a1 = a1;
    const maps = `#define A0 ${a0.toFixed(4)}\n#define A1 ${a1.toFixed(4)}\n#define R0 ${r0.toFixed(2)}\n#define LK ${Math.log(r1 / r0).toFixed(6)}\n
      vec2 polar(vec2 uv){float a=mix(A0,A1,uv.x),r=R0*exp(uv.y*LK);return vec2(cos(a),sin(a))*r;}
      vec2 unpolar(vec2 p){float a=atan(p.y,p.x);if(a<A0)a+=6.2831853;return vec2((a-A0)/(A1-A0),log(max(length(p),R0)/R0)/LK);}\n`;
    const F = { type: gfx.floatOK ? THREE.FloatType : THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter };
    this.ht = rt(W, H, F); this.nt = rt(W, H, { type: THREE.UnsignedByteType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }); this.nt.texture.anisotropy = 4;
    const land = `${COMMON}${LIB}${maps}${def.glsl}`, strips = (mat, t, n) => { for (let i = 0; i < n; i++) { t.scissorTest = true; t.scissor.set(Math.floor(W * i / n), 0, Math.ceil(W / n) + 1, H); gfx.draw(mat, t); } t.scissorTest = false; };
    const m1 = gfx.pass(`${land}void main(){vec2 p=polar(vUv);float h=land(p);h=mix(-40.,h,smoothstep(0.,.05,vUv.x)*smoothstep(1.,.95,vUv.x)*smoothstep(1.,.97,vUv.y));o=vec4(h,0.,0.,1.);}`);
    strips(m1, this.ht, 12); this.ht.scissorTest = false;
    const m2 = gfx.pass(`${COMMON}${maps}uniform sampler2D uH;uniform vec3 uSunDir;
      float hs(vec2 p){vec2 q=unpolar(p);return q.x<0.||q.x>1.||q.y>1.?-40.:texture(uH,q).r;}
      void main(){vec2 p=polar(vUv);float r=length(p);vec2 T=1./vec2(${W}.,${H}.);float h=texture(uH,vUv).r;
        float ga=(texture(uH,vUv+vec2(T.x,0.)).r-texture(uH,vUv-vec2(T.x,0.)).r)/(2.*T.x*(A1-A0)*r),gr=(texture(uH,vUv+vec2(0.,T.y)).r-texture(uH,vUv-vec2(0.,T.y)).r)/(2.*T.y*LK*r);vec2 c=p/r;
        vec3 n=normalize(vec3(-(gr*c.x-ga*c.y),1.,-(gr*c.y+ga*c.x)));
        float ao=0.;for(int i=0;i<8;i++){float a=float(i)*.785+.3;vec2 d=vec2(cos(a),sin(a));float s1=r*.012+4.,s2=r*.05+14.;ao+=max(0.,(hs(p+d*s1)-h)/s1)*.6+max(0.,(hs(p+d*s2)-h)/s2)*.5;}ao=1./(1.+ao*.30);
        float sh=1.;vec2 sd=normalize(uSunDir.xz);float sl=uSunDir.y/max(length(uSunDir.xz),.05),t=r*.006+3.;
        for(int i=0;i<40;i++){float hh=hs(p+sd*t)-(h+1.+t*sl);sh=min(sh,1.-hh/(t*.05+1.));t*=1.155;if(t>5000.)break;}
        o=vec4(n.xz*.5+.5,ao,clamp(sh,0.,1.));}`, { uH: { value: this.ht.texture }, uSunDir: SH.uSunDir });
    gfx.draw(m2, this.nt); m1.dispose(); m2.dispose();
    // heights back on the CPU for planting things
    const px = gfx.floatOK ? new Float32Array(W * H * 4) : null;
    if (px) { gfx.renderer.readRenderTargetPixels(this.ht, 0, 0, W, H, px); this.hm = new Float32Array(W * H); for (let i = 0; i < W * H; i++) this.hm[i] = px[i * 4]; }
    // mesh
    const na = Math.round(T * (a1 - a0) * .62), nr = Math.round(T * .52), g = new THREE.BufferGeometry(), uv = new Float32Array((na + 1) * (nr + 1) * 2), idx = [];
    for (let j = 0; j <= nr; j++) for (let i = 0; i <= na; i++) { const o = (j * (na + 1) + i) * 2; uv[o] = i / na; uv[o + 1] = j / nr; }
    const top = (i, j) => { if (!this.hm) return 1; let m = -99; for (const [u, v] of [[i / na, j / nr], [(i + .5) / na, (j + .5) / nr], [(i + 1) / na, (j + 1) / nr], [(i + 1) / na, j / nr], [i / na, (j + 1) / nr]]) m = Math.max(m, this.hm[Math.min(H - 1, Math.round(v * (H - 1))) * W + Math.min(W - 1, Math.round(u * (W - 1)))]); return m; };
    for (let j = 0; j < nr; j++) for (let i = 0; i < na; i++) { if (top(i, j) < -9) continue; const a = j * (na + 1) + i, b = a + na + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(uv.length / 2 * 3), 3)); g.setIndex(idx);
    const M = def.mat || {}, V = (a) => new THREE.Vector3(...a);
    this.u = {
      ...SH, uH: { value: this.ht.texture }, uN: { value: this.nt.texture }, uCam: { value: V([0, 0, 0]) }, uSand: { value: tex.sand }, uRock: { value: tex.rock }, uRockN: { value: tex.rockN }, uGreen: { value: tex.green }, uSnow: { value: tex.snow },
      uRockCol: { value: V(M.rock || [1, 1, 1]) }, uRockSat: { value: M.rockSat ?? 1 }, uGreenCol: { value: V(M.green || [1, 1, 1]) }, uSandCol: { value: V(M.sand || [1, 1, 1]) }, uSnowLine: { value: M.snow ?? 1e5 }, uSlope: { value: M.slope ?? .72 }, uStrata: { value: M.strata || 0 }, uForest: { value: M.forest ?? 1 }, uTreeTop: { value: M.treeTop ?? 1e5 }, uBeach: { value: M.beach ?? 4 }, uLandA: { value: M.amb ?? 1 },
    };
    this.mat = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: this.u, side: THREE.DoubleSide,
      vertexShader: `precision highp float;precision highp sampler2D;\n${maps}uniform sampler2D uH;out vec2 vUv;out vec3 vL,vP;void main(){vUv=uv;float h=textureLod(uH,uv,0.).r;vec2 p=polar(uv);vL=vec3(p.x,h,p.y);vP=(modelMatrix*vec4(vL,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,
      fragmentShader: `precision highp float;precision highp sampler2D;in vec2 vUv;in vec3 vL,vP;layout(location=0) out vec4 o;${COMMON}${ENV}${FOG}
        uniform sampler2D uN,uSand,uRock,uRockN,uGreen,uSnow,uFoamTex;uniform vec3 uCam,uRockCol,uGreenCol,uSandCol;uniform float uRockSat,uSnowLine,uSlope,uStrata,uForest,uTreeTop,uBeach,uTime,uLandA;
        vec3 lin(vec3 c){return pow(c,vec3(2.2));}
        void main(){if(vL.y<-7.)discard;vec4 m=texture(uN,vUv);vec2 nx=m.xy*2.-1.;vec3 n=vec3(nx.x,sqrt(max(0.,1.-dot(nx,nx))),nx.y);n=normalize(n);
          float dist=length(uCam-vP);vec2 q=vL.xz;float far=smoothstep(200.,2400.,dist);
          float mac=texture(uFoamTex,q/900.).a,mic=texture(uFoamTex,q/130.).a,big=texture(uFoamTex,q/3100.+.3).a;
          // rock, projected on the dominant wall direction
          vec3 an=abs(n);vec2 wq=an.x>an.z?vL.zy:vL.xy;float sc=mix(26.,90.,far);
          vec3 rk=lin(mix(texture(uRock,wq/sc).rgb,texture(uRock,wq/(sc*4.3)+.4).rgb,.5));vec3 rn=texture(uRockN,wq/sc).xyz*2.-1.;
          rk=mix(vec3(luma(rk)),rk,uRockSat)*uRockCol*(.75+.5*mac);
          if(uStrata>0.){float st=texture(uFoamTex,vec2(vL.y*.021+mic*.05,q.x*.0004+q.y*.0003)).a;rk*=mix(1.,.55+.95*st,uStrata);rk=mix(rk,rk*vec3(.42,.40,.36),uStrata*smoothstep(.45,.75,texture(uFoamTex,vec2(wq.x*.03,wq.y*.004)).a));}
          vec3 gr=lin(mix(texture(uGreen,q/34.).rgb,texture(uGreen,q/150.+.2).rgb,.55))*uGreenCol*(.55+.95*mic)*mix(vec3(1.05,1.05,.75),vec3(.72,1.,.85),big);
          vec3 sd=lin(texture(uSand,q/22.).rgb)*uSandCol*(.9+.2*mic);
          // canopy relief
          vec2 e=vec2(.0035,0.);float cs=mix(58.,190.,far);float c0=texture(uFoamTex,q/cs).b,cx=texture(uFoamTex,q/cs+e).b,cz=texture(uFoamTex,q/cs+e.yx).b;
          float steep=n.y+(mic-.5)*.22+(mac-.5)*.12;
          float veg=smoothstep(uSlope-.10,uSlope+.08,steep)*smoothstep(uBeach-.8,uBeach+2.5,vL.y+(mic-.5)*4.)*(1.-smoothstep(uTreeTop-90.,uTreeTop+60.,vL.y+(mac-.5)*160.));
          vec3 vn=normalize(n+vec3(c0-cx,0.,c0-cz)*7.*uForest);
          vec3 rnn=normalize(n+(an.x>an.z?vec3(0.,rn.y,rn.x):vec3(rn.x,rn.y,0.))*.55);
          float snow=smoothstep(uSnowLine-60.,uSnowLine+130.,vL.y+(mac-.5)*260.)*smoothstep(.42,.60,steep);
          veg*=1.-snow;
          float beach=(1.-smoothstep(uBeach-.5,uBeach+2.,vL.y+(mic-.5)*3.))*smoothstep(.72,.9,n.y);
          vec3 c=mix(rk,gr*mix(1.,.55+.75*c0,uForest),veg),N=mix(rnn,vn,veg);
          c=mix(c,sd,beach);N=normalize(mix(N,n,beach));
          c=mix(c,mix(vec3(.80),lin(texture(uSnow,q/83.).rgb)*.55+lin(texture(uSnow,q.yx/391.).rgb)*.55,.55)*vec3(1.02,1.07,1.14)*(.86+.28*mac),snow);N=normalize(mix(N,normalize(n+rnn*.15),snow));
          // wet band and shore wash
          float run=.55+.35*sin(uTime*.45+q.x*.012)+.5*(mic-.5);float wet=smoothstep(2.2,.4,vL.y);c*=mix(1.,.55,wet*(1.-snow));
          float sh=m.a,nl=saturate(dot(N,uSunDir));
          vec3 amb=irradiance(N)*uLandA*m.b*mix(1.,.6+.5*c0,veg*uForest);
          float back=pow(saturate(dot(normalize(vP-uCam),uSunDir)),4.)*veg*.35;
          vec3 col=c*(uSunCol*sh*(nl+back)*.30+amb*.50);
          float wash=smoothstep(run+.55,run-.25,vL.y)*step(-1.,vL.y);float lc=texture(uFoamTex,q/14.+uTime*.004).r;
          col=mix(col,uSunCol*sh*.16+amb*.30,wash*smoothstep(.25,.6,lc+wash*.35)*.85);
          col+=uFlash*c*vec3(.6,.7,1.)*.5;
          o=vec4(applyFog(col,uCam,vP),1.);}` });
    this.mesh = new THREE.Mesh(g, this.mat); this.mesh.frustumCulled = false;
  }

  /** Ground height at (x, z) in scenery space. */
  height(x, z) {
    if (!this.hm) return -99; let a = Math.atan2(z, x); if (a < this.a0) a += Math.PI * 2; const u = (a - this.a0) / (this.a1 - this.a0), v = Math.log(Math.max(Math.hypot(x, z), this.r0) / this.r0) / Math.log(this.r1 / this.r0);
    if (u < 0 || u > 1 || v > 1) return -99; const X = u * (this.W - 1), Y = v * (this.H - 1), i = Math.min(this.W - 2, X | 0), j = Math.min(this.H - 2, Y | 0), fx = X - i, fy = Y - j, h = this.hm, W = this.W;
    return (h[j * W + i] * (1 - fx) + h[j * W + i + 1] * fx) * (1 - fy) + (h[(j + 1) * W + i] * (1 - fx) + h[(j + 1) * W + i + 1] * fx) * fy;
  }

  dispose() { this.ht.dispose(); this.nt.dispose(); this.mesh.geometry.dispose(); this.mat.dispose(); }
}

/** The reef: an endless floor that slides under the wave, with caustics and living coral. */
export class Reef {
  constructor(gfx, def, tex) {
    this.def = def; const n = gfx.tier.terrain >= 380 ? 150 : 100, g = new THREE.PlaneGeometry(2, 2, n, n).rotateX(-Math.PI / 2);
    const V = (a) => new THREE.Vector3(...a);
    this.u = { ...SH, uCam: { value: V([0, 0, 0]) }, uOff: { value: new THREE.Vector2() }, uDepth: { value: def.depth }, uRel: { value: def.relief ?? 1 }, uD: { value: tex.floor }, uDN: { value: tex.floorN }, uS: { value: tex.sand }, uCol: { value: V(def.tint || [1, 1, 1]) }, uCover: { value: def.cover ?? .6 }, uGlow: { value: 0 } };
    const FL = `float reefH(vec2 q){float a=textureLod(uFoamTex,q/88.,2.).a,b=textureLod(uFoamTex,q/31.+.3,2.).a,c=textureLod(uFoamTex,q/9.5,1.5).b;float k=smoothstep(.42,.66,a+uCover*.22-.12);return -uDepth+uRel*((a-.5)*1.7+k*(b*1.3+c*.42-.25)+(b-.5)*.3);}\n`;
    this.floorGLSL = FL;
    this.mat = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: this.u, side: THREE.DoubleSide,
      vertexShader: `precision highp float;precision highp sampler2D;uniform sampler2D uFoamTex;uniform vec2 uOff;uniform vec3 uCam;uniform float uDepth,uRel,uCover;out vec3 vP;out vec2 vQ;${FL}
        void main(){vec2 s=position.xz;s=s*(.12+.88*dot(s,s)*.5)*150.;vec2 w=floor(uCam.xz/1.)+s;vQ=w+uOff;vP=vec3(w.x,reefH(vQ),w.y);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,
      fragmentShader: `precision highp float;precision highp sampler2D;in vec3 vP;in vec2 vQ;layout(location=0) out vec4 o;${COMMON}${ENV}uniform sampler2D uD,uDN,uS,uFoamTex,uCaustic;uniform vec3 uCam,uCol,uAbsorb;uniform vec2 uOff;uniform float uDepth,uRel,uTime,uCover;${FL}
        void main(){float e=.35;vec3 n=normalize(vec3(reefH(vQ-vec2(e,0.))-reefH(vQ+vec2(e,0.)),2.*e,reefH(vQ-vec2(0.,e))-reefH(vQ+vec2(0.,e))));
          vec3 dn=texture(uDN,vQ/4.5).xyz*2.-1.;float a=texture(uFoamTex,vQ/88.).a;float k=smoothstep(.40,.60,a+uCover*.22-.12+(texture(uFoamTex,vQ/7.).a-.5)*.2);
          vec3 c1=pow(texture(uD,vQ/4.5).rgb,vec3(2.2))*uCol*1.35,c2=pow(texture(uS,vQ/6.).rgb,vec3(2.2))*1.25;
          float hue=texture(uFoamTex,vQ/23.).a;c1*=mix(vec3(1.25,.85,.8),vec3(.75,1.05,1.2),smoothstep(.35,.65,hue));
          vec3 c=mix(c2,c1,k);n=normalize(n+vec3(dn.x,0.,dn.y)*mix(.15,.8,k));
          float d=max(-vP.y,0.);vec2 cq=vQ-uSunDir.xz/max(uSunDir.y,.25)*vP.y;
          float t=uTime*.055;float ca=min(texture(uCaustic,cq/7.+vec2(t,t*.6)).r,texture(uCaustic,cq/8.3+vec2(-t*.8,t*.7)+.4).g)*3.4;ca+=.35*texture(uCaustic,cq/3.1-t).r;
          vec3 tr=exp(-uAbsorb*d*1.1);float nl=saturate(dot(n,normalize(uSunDir+vec3(0.,.6,0.))));
          o=vec4(c*(uSunCol*nl*(.09+.40*ca*exp(-d*.05))+irradiance(vec3(0,1,0))*.42*(.6+.4*n.y))*tr,1.);}` });
    this.mesh = new THREE.Mesh(g, this.mat); this.mesh.frustumCulled = false;
  }
  update(cam, offX, offZ) { this.u.uCam.value.copy(cam.position); this.u.uOff.value.set(offX, offZ); }
  dispose() { this.mesh.geometry.dispose(); this.mat.dispose(); }
}
