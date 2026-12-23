// HDR pipeline: MSAA scene target -> half-res ambient occlusion -> mip bloom -> composite
// (AO, bloom, sun shafts, filmic tone curve, grade, grain, vignette).
import { THREE, V } from './util.js';
import { U } from './mats.js';
const vs = 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
export class Post {
  constructor(r) {
    this.r = r; this.q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.q.frustumCulled = false; this.sc = new THREE.Scene(); this.sc.add(this.q); this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const M = (u, f) => new THREE.ShaderMaterial({ uniforms: u, vertexShader: vs, fragmentShader: 'varying vec2 v;' + f, depthTest: false, depthWrite: false });
    this.ao = M({ tD: { value: null }, res: { value: new THREE.Vector2() }, nf: { value: new THREE.Vector2() }, pr: { value: new THREE.Vector2() }, }, `uniform highp sampler2D tD;uniform vec2 res,nf,pr;
      float lz(vec2 p){float z=texture2D(tD,p).r*2.-1.;return 2.*nf.x*nf.y/(nf.y+nf.x-z*(nf.y-nf.x));}
      vec3 P(vec2 p){float z=lz(p);return vec3((p*2.-1.)*pr*z,z);}
      void main(){vec3 c=P(v);if(c.z>140.){gl_FragColor=vec4(1.);return;}
        vec2 e=1./res;vec3 a=P(v+vec2(e.x,0))-c,b=c-P(v-vec2(e.x,0)),f=P(v+vec2(0,e.y))-c,g=c-P(v-vec2(0,e.y));
        vec3 N=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(f.z)<abs(g.z)?f:g));if(N.z>0.)N=-N;
        vec2 px=floor(gl_FragCoord.xy);float an=fract(52.9829189*fract(dot(mod(px,4.),vec2(.06711056,.00583715))+dot(mod(px,4.),vec2(.25,.0625))))*6.283;
        float R=.9,o=0.;vec2 rs=R/(c.z*pr);rs=min(rs,vec2(.12));
        for(int i=0;i<12;i++){float t=(float(i)+.6)/12.;float k=an+float(i)*2.39996;vec2 q=v+vec2(cos(k),sin(k))*rs*t*.5;vec3 d=P(q)-c;float l=length(d);o+=max(0.,dot(d,N)/(l+1e-4)-.12)*smoothstep(R*1.6,R*.3,l);}
        float ao=clamp(1.-o/12.*2.3,0.,1.);gl_FragColor=vec4(mix(ao,1.,smoothstep(70.,140.,c.z)));}`);
    this.dn = M({ t: { value: null }, e: { value: new THREE.Vector2() }, first: { value: 0 } }, `uniform sampler2D t;uniform vec2 e;uniform float first;vec3 S(vec2 o){vec3 c=min(texture2D(t,v+o*e).rgb,vec3(30.));if(first>.5){float l=max(c.r,max(c.g,c.b));c*=smoothstep(.95,2.2,l);}return c;}
      void main(){vec3 c=S(vec2(0))*4.+S(vec2(-1,-1))+S(vec2(1,-1))+S(vec2(-1,1))+S(vec2(1,1))+(S(vec2(2,0))+S(vec2(-2,0))+S(vec2(0,2))+S(vec2(0,-2)))*2.;gl_FragColor=vec4(c/16.,1.);}`);
    this.up = M({ t: { value: null }, e: { value: new THREE.Vector2() } }, `uniform sampler2D t;uniform vec2 e;void main(){vec3 c=texture2D(t,v).rgb*4.;for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){float w=i==0||j==0?(i==j?0.:2.):1.;c+=texture2D(t,v+vec2(i,j)*e).rgb*w;}gl_FragColor=vec4(c/16.,1.);}`);
    this.up.blending = THREE.AdditiveBlending; this.up.transparent = true;
    this.fin = M({ t: { value: null }, tA: { value: null }, tB: { value: null }, res: { value: new THREE.Vector2() }, useA: { value: 1 }, sun: { value: new THREE.Vector3() }, sunC: { value: new THREE.Color() }, time: U.uTime, exp: { value: 1 }, sat: { value: 1 }, tint: { value: new THREE.Color(1, 1, 1) }, bloom: { value: .1 }, fade: { value: new THREE.Vector4(0, 0, 0, 0) }, blur: { value: 0 }, frost: { value: 0 } }, `
      uniform sampler2D t,tA,tB;uniform vec2 res;uniform vec3 sun,sunC,tint;uniform float useA,time,exp,sat,bloom,blur,frost;uniform vec4 fade;
      float hh(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      vec3 aces(vec3 x){const mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=a*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081);return clamp(b*x,0.,1.);}
      void main(){vec3 c;vec2 k=v-.5;float r2=dot(k,k);
        if(blur>.01){c=vec3(0);float j=hh(gl_FragCoord.xy);for(int i=0;i<8;i++){c+=texture2D(t,.5+k*(1.-blur*r2*.5*(float(i)+j)/8.)).rgb;}c/=8.;}else c=texture2D(t,v).rgb;
        if(useA>.5){float a=0.;vec2 e=2./res;for(int i=-2;i<2;i++)for(int j=-2;j<2;j++)a+=texture2D(tA,v+(vec2(i,j)+.5)*e).r;a/=16.;c*=mix(a,1.,.12);}
        c+=texture2D(tB,v).rgb*bloom;
        if(sun.z>0.){vec2 d=(sun.xy-v)/20.;vec2 p=v+d*hh(gl_FragCoord.xy+fract(time));float a=0.,w=1.;for(int i=0;i<20;i++){vec3 s=texture2D(t,p).rgb;a+=w*smoothstep(1.1,3.,dot(s,vec3(.33)));w*=.94;p+=d;}c+=sunC*a*.018*sun.z;}
        c*=exp*tint;c=aces(c);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat);
        c=pow(c,vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.22);
        c*=1.-r2*.62;
        if(frost>0.){float f=smoothstep(.75-frost*.75,1.,sqrt(r2)*1.4+.05*sin(v.x*61.+3.*sin(v.y*37.))*sin(v.y*53.+2.*sin(v.x*41.))+hh(gl_FragCoord.xy)*.03);c=mix(c,vec3(.82,.93,1.),f*frost);}
        c+=(hh(gl_FragCoord.xy+fract(time)*61.)-.5)*.022;
        c=mix(c,fade.rgb,fade.a);gl_FragColor=vec4(c,1.);}`);
  }
  size(w, h, q) {
    [this.rt, this.art, ...(this.mips || [])].forEach(x => { x?.depthTexture?.dispose(); x?.dispose(); });
    const o = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter };
    this.rt = new THREE.WebGLRenderTarget(w, h, { ...o, samples: q.msaa }); this.rt.depthTexture = new THREE.DepthTexture(w, h, THREE.UnsignedIntType);
    this.art = new THREE.WebGLRenderTarget(w >> 1, h >> 1); this.mips = []; let a = w, b = h; for (let i = 0; i < 6; i++) { a = Math.max(2, a >> 1); b = Math.max(2, b >> 1); this.mips.push(new THREE.WebGLRenderTarget(a, b, { ...o, depthBuffer: false })); }
    this.w = w; this.h = h; this.quality = q;
  }
  pass(m, rt) { this.q.material = m; this.r.setRenderTarget(rt); this.r.render(this.sc, this.cam); }
  render(scene, cam) {
    const r = this.r, F = this.fin.uniforms; r.autoClear = true; r.info.autoReset = false; r.info.reset();
    r.setRenderTarget(this.rt); r.render(scene, cam); r.shadowMap.needsUpdate = false;
    if (this.quality.ao) { const u = this.ao.uniforms; u.tD.value = this.rt.depthTexture; u.res.value.set(this.w / 2, this.h / 2); u.nf.value.set(cam.near, cam.far); const t = Math.tan(cam.fov * Math.PI / 360); u.pr.value.set(t * cam.aspect, t); this.pass(this.ao, this.art); }
    let src = this.rt.texture, w = this.w, h = this.h; const d = this.dn.uniforms;
    this.mips.forEach((m, i) => { d.t.value = src; d.e.value.set(1 / w, 1 / h); d.first.value = i ? 0 : 1; this.pass(this.dn, m); src = m.texture; w = m.width; h = m.height; });
    r.autoClear = false; for (let i = this.mips.length - 1; i > 0; i--) { const m = this.mips[i]; this.up.uniforms.t.value = m.texture; this.up.uniforms.e.value.set(1 / m.width, 1 / m.height); this.pass(this.up, this.mips[i - 1]); } r.autoClear = true;
    const p = V().copy(cam.position).addScaledVector(U.uSunDir.value, 500).project(cam), f = V().copy(U.uSunDir.value).transformDirection(cam.matrixWorldInverse);
    F.sun.value.set(p.x * .5 + .5, p.y * .5 + .5, f.z < 0 && this.quality.rays ? Math.max(0, 1 - Math.max(Math.abs(p.x), Math.abs(p.y)) * .55) * this.rays : 0);
    F.t.value = this.rt.texture; F.tA.value = this.art.texture; F.useA.value = this.quality.ao ? 1 : 0; F.tB.value = this.mips[0].texture; F.res.value.set(this.w, this.h); this.pass(this.fin, null);
  }
}
