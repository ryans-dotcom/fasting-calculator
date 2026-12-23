// Captured HDR skies, re-oriented so the sun sits where each break needs it, plus a prefiltered
// environment for reflections and ambient light. Aurora is procedural.
import { THREE, SH, rt } from './gfx.js';
import { COMMON, ENV } from './glsl.js';

const SAMPLE = /* glsl */`
uniform sampler2D uBase,uGain; uniform float uYaw,uFlip,uLift; uniform vec3 uTint; uniform float uAurora,uTimeA,uGainK;
vec3 skyTex(vec3 d,float l){
  float u=uYaw+uFlip*atan(d.z,d.x)*.15915494; float el=asin(clamp(d.y,-1.,1.))*57.29578;
  el=max(el-uLift*exp(-el*.05),-3.5); float v=1.-(90.-el)/94.;
  vec2 q=vec2(u,v);
  vec3 b=textureLod(uBase,q,max(l,0.)).rgb; float g=textureLod(uGain,q,0.).r;
  return pow(b,vec3(2.2))*exp2(g*4.*uGainK)*uTint;
}
vec3 aurora(vec3 d){
  if(d.y<.02||uAurora<=0.)return vec3(0.);
  vec3 c=vec3(0.);float t=uTimeA*.03;d.xz=mat2(.42,.91,-.91,.42)*d.xz;
  // three curtains, marched upward from their bright lower edge
  for(int k=0;k<3;k++){float fk=float(k);
    for(int i=0;i<22;i++){float h=float(i)/22.;float y=(.95+h*1.15+fk*.12);vec2 p=d.xz/(d.y+.10)*y;
      p=mat2(.88,.47,-.47,.88)*p;p.x+=fk*3.7;
      float w=fbm(vec2(p.x*.55+t*.8+fk*9.,t*.5))*3.2+.9*sin(p.x*.7+t+fk*2.);
      float e=abs(p.y-1.1-fk*1.9-w+1.2);float band=exp(-e*e*26.);
      float ray=.35+.65*smoothstep(.3,.8,fbm(vec2(p.x*7.+t*3.,fk*3.+t*2.)));
      float fall=exp(-h*3.6)*smoothstep(0.,.05,h+.02);
      vec3 col=mix(vec3(.08,1.,.42),vec3(.52,.10,.95),smoothstep(.18,.85,h));
      c+=col*band*ray*fall;}}
  return c*uAurora*.34*smoothstep(.02,.16,d.y);
}`;

export class Sky {
  constructor(gfx) {
    this.gfx = gfx;
    const u = this.u = {
      ...SH, uBase: { value: null }, uGain: { value: null }, uYaw: { value: 0 }, uFlip: { value: -1 }, uLift: { value: 0 }, uTint: { value: new THREE.Vector3(1, 1, 1) },
      uAurora: { value: 0 }, uTimeA: SH.uTime, uGainK: { value: 1 }, uSea: { value: new THREE.Vector3(.02, .06, .08) }, uDisc: { value: 1 }, uMoon: { value: 0 },
    };
    const w = gfx.tier.env;
    this.env = rt(w, w / 2, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, wrapS: THREE.RepeatWrapping });
    this.bake = gfx.pass(`${COMMON}${SAMPLE}uniform vec3 uSea;
      void main(){float a=(vUv.x-.5)*6.2831853,e=(vUv.y-.5)*PI;vec3 d=vec3(cos(a)*cos(e),sin(e),sin(a)*cos(e));
        vec3 up=vec3(d.x,max(d.y,.012),d.z);vec3 c=min(skyTex(up,1.),vec3(14.))+aurora(up);
        if(d.y<0.){vec3 r=skyTex(vec3(d.x,-d.y*.6+.06,d.z),3.);float f=.04+.5*pow(1.-saturate(-d.y),6.);c=mix(c,mix(uSea*luma(skyTex(vec3(0,1,0),5.))*3.,r,f),smoothstep(0.,-.03,d.y));}
        o=vec4(c,1.);}`, u);
    const geo = new THREE.SphereGeometry(1, 48, 32);
    this.mat = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3, side: THREE.BackSide, depthWrite: false, depthTest: true, uniforms: u,
      vertexShader: 'out vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}',
      fragmentShader: `precision highp float;precision highp sampler2D;in vec3 vD;layout(location=0) out vec4 o;uniform float uDisc,uMoon;
        ${COMMON}${ENV}uniform float uFlash;${SAMPLE}
        void main(){vec3 d=normalize(vD);vec3 c=d.y>-.012?min(skyTex(d,-1.),vec3(16.)):envLod(d,0.);c+=aurora(d);
          float m=dot(d,uSunDir),ang=acos(clamp(m,-1.,1.));
          c+=uSunCol*uDisc*(smoothstep(.0125,.0085,ang)*22.+.35*exp(-ang*38.)+.06*exp(-ang*9.));
          if(uMoon>0.){float q=ang/.022;if(q<1.){vec3 t=normalize(cross(uSunDir,vec3(0,1,0))),b=cross(t,uSunDir);vec2 p=vec2(dot(d,t),dot(d,b))/.022;
             float z=sqrt(1.-q*q);float sh=.72+.5*fbm(p*2.3+4.)*(.4+.6*z);c=mix(c,vec3(5.2,5.4,5.8)*sh*uMoon,smoothstep(1.,.94,q));}}
          c+=uFlash*vec3(.5,.55,.8)*(.3+.9*fbm(d.xz*3./(d.y+.3)))*smoothstep(-.05,.3,d.y);
          o=vec4(c,1.);}`,
    });
    this.mesh = new THREE.Mesh(geo, this.mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = 1000;
    this.cache = {};
  }

  async load(id, base) {
    if (this.cache[id]) return this.cache[id];
    const o = { srgb: false, aniso: 2 };
    const [b, g] = await Promise.all([this.gfx.loadTexture(`${base}${id}.webp`, o), this.gfx.loadTexture(`${base}${id}_g.webp`, { ...o, nomips: true })]);
    for (const t of [b, g]) { t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.ClampToEdgeWrapping; }
    return (this.cache[id] = { b, g });
  }

  /** s: { id, sunU, el, az, sun:[r,g,b], tint, aurora, disc, moon, ambient } */
  apply(s, tex) {
    const u = this.u, az = s.az;
    u.uBase.value = tex.b; u.uGain.value = tex.g;
    u.uYaw.value = s.sunU + az / (Math.PI * 2);        // sun column lands on azimuth az (flip = -1)
    u.uTint.value.set(...(s.tint || [1, 1, 1])); u.uAurora.value = s.aurora || 0; u.uGainK.value = s.gain ?? 1; u.uLift.value = s.lift || 0;
    u.uDisc.value = s.disc ?? 1; u.uMoon.value = s.moon || 0; u.uSea.value.set(...(s.sea || [.02, .06, .08]));
    const el = s.el * Math.PI / 180;
    SH.uSunDir.value.set(Math.cos(el) * Math.cos(az), Math.sin(el), Math.cos(el) * Math.sin(az));
    SH.uSunCol.value.set(...s.sun); SH.uAmb.value = s.ambient ?? 1;
    this.gfx.draw(this.bake, this.env);
    SH.uEnv.value = this.env.texture; SH.uEnvMax.value = Math.log2(this.env.width);
    this.pmrem ||= new THREE.PMREMGenerator(this.gfx.renderer);
    this.env.texture.mapping = THREE.EquirectangularReflectionMapping;
    this.ibl?.dispose(); this.ibl = this.pmrem.fromEquirectangular(this.env.texture);
    this.env.texture.mapping = THREE.UVMapping;
    return this.ibl.texture;
  }
}
