// Sky dome (gradient, sun, volumetric-looking clouds, stars, aurora, planet) and image-based light.
import { THREE, V } from './util.js';
import { U, textures } from './mats.js';

export class Sky {
  constructor(renderer) {
    this.r = renderer;
    this.u = { uTime: U.uTime, uNoise: { value: textures().noise }, sun: U.uSunDir, zen: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, sunC: { value: new THREE.Color() }, gnd: { value: new THREE.Color() }, cloud: { value: .5 }, cloudC: { value: new THREE.Color() }, stars: { value: 0 }, aur: { value: 0 }, planet: { value: 0 }, space: { value: 0 }, storm: { value: 0 }, disc: { value: 1 } };
    const m = new THREE.ShaderMaterial({ uniforms: this.u, side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false,
      vertexShader: 'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
      fragmentShader: `varying vec3 d;uniform sampler2D uNoise;uniform vec3 sun,zen,hor,sunC,gnd,cloudC;uniform float uTime,cloud,stars,aur,planet,space,storm,disc;
      float n(vec2 p){return texture2D(uNoise,p).r;}
      float cl(vec2 p){float a=n(p*.05)*.62+texture2D(uNoise,p*.13+.3).g*.26+texture2D(uNoise,p*.31).b*.12;return a;}
      float h31(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
      void main(){vec3 r=normalize(d);float y=r.y,s=max(dot(r,sun),0.);
        vec3 c=mix(hor,zen,pow(clamp(y,0.,1.),.52));
        c+=sunC*(pow(s,6.)*.16*(1.-clamp(y,0.,1.)*.6)+pow(s,48.)*.35);
        vec3 st=vec3(0);
        {vec3 g=floor(r*190.);float k=h31(g);vec3 f=fract(r*190.)-.5;st=vec3(smoothstep(.9965,1.,k)*smoothstep(.5,.0,length(f))*3.)*(.7+.3*sin(uTime*2.+k*900.))*mix(vec3(1.,.85,.7),vec3(.75,.88,1.),fract(k*77.));
         float mw=texture2D(uNoise,r.xz*.6+r.y).r*exp(-pow(dot(r,normalize(vec3(.6,.4,-.7)))*3.2,2.));st+=mw*vec3(.10,.10,.16);}
        c+=st*stars*smoothstep(-.02,.25,y);
        if(planet>.5){vec3 pd=normalize(vec3(-.45,.42,-.78));float a=dot(r,pd);if(a>.9){vec3 q=(r-pd*a)/.17;float l=length(q);if(l<1.){vec3 N=normalize(q-pd*sqrt(1.-l*l)*-1.);N=normalize(q+(-pd)*sqrt(max(0.,1.-l*l)));float w=texture2D(uNoise,N.xy*.35+uTime*.0008).r;float cw=texture2D(uNoise,N.yz*.5+vec2(uTime*.002,.4)).g;
          vec3 e=mix(vec3(.02,.12,.38),vec3(.12,.28,.08),smoothstep(.5,.56,w));e=mix(e,vec3(1.),smoothstep(.52,.72,cw)*.85);float li=clamp(dot(N,sun)*1.2+.15,0.02,1.);c=mix(c,e*li*1.6,smoothstep(1.,.985,l));}c+=vec3(.2,.45,1.)*exp(-abs(l-1.)*14.)*.35;}}
        c+=sunC*disc*smoothstep(.99955,.9998,s)*22.;
        if(y>0.01&&cloud>0.){vec2 p=r.xz/(y+.09)*2.2+uTime*.006;float cov=mix(.72,.36,max(cloud,storm));
          float a=smoothstep(cov,cov+.2,cl(p));float b=cl(p+sun.xz*.35/(abs(sun.y)+.35));float lit=clamp(1.-(b-cov)*2.6,0.12,1.);
          vec3 cc=mix(cloudC*.42+hor*.18,cloudC,lit)+sunC*pow(s,10.)*.5*(1.-a*.6);
          cc=mix(cc,vec3(.10,.11,.14),storm*.85);
          c=mix(c,cc,a*smoothstep(.01,.17,y)*.94);}
        c=mix(c,vec3(.10,.115,.14),storm*.55);
        if(aur>0.&&y>0.){float A=0.;vec3 ac=vec3(0);for(int i=0;i<14;i++){float h=.9+float(i)*.09;vec2 p=r.xz/(y+.12)*h;float w=texture2D(uNoise,p*.035+vec2(uTime*.0012,0.)).r;float l=exp(-pow(abs(w-.5)*34.,2.));float ray=.45+.75*texture2D(uNoise,p*vec2(.35)+uTime*.004).b;ac+=l*ray*mix(vec3(.08,1.,.45),vec3(.55,.15,1.),float(i)/14.)*exp(-float(i)*.12);}
          c+=ac*.16*aur*smoothstep(.05,.3,y);}
        if(y<0.)c=mix(c,gnd,smoothstep(0.,-.12,y));
        vec3 sp=st*1.4+sunC*(pow(s,900.)*8.+smoothstep(.9995,.9998,s)*30.);
        c=mix(c,sp+vec3(.002,.003,.007),space);
        gl_FragColor=vec4(c,1.);}` });
    this.mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), m); this.mesh.frustumCulled = false; this.mesh.renderOrder = -10;
    this.pm = new THREE.PMREMGenerator(renderer);
  }
  set(w) {
    const u = this.u, s = w.sky, az = s.az * Math.PI / 180, el = s.el * Math.PI / 180;
    U.uSunDir.value.set(Math.cos(el) * Math.sin(az), Math.sin(el), Math.cos(el) * Math.cos(az)).normalize();
    for (const k of ['zen', 'hor', 'gnd', 'cloudC']) u[k].value.set(s[k]).multiplyScalar(s.exp ?? 1);
    u.sunC.value.set(s.sun).multiplyScalar(s.sunI ?? 1); u.cloud.value = s.cloud; u.stars.value = s.stars || 0; u.aur.value = s.aurora || 0; u.planet.value = s.planet ? 1 : 0; u.space.value = u.storm.value = 0; u.disc.value = 1;
    U.uSunCol.value.set(s.sun).multiplyScalar(s.fogSun ?? .8); U.uSunAmt.value = s.fogAmt ?? .55;
    this.bake();
  }
  bake() {
    const sc = new THREE.Scene(), old = this.env; u0(this.u.disc, 0, () => { sc.add(this.mesh.clone()); this.env = this.pm.fromScene(sc, .02, .1, 10); }); old?.dispose(); return this.env.texture;
  }
}
const u0 = (u, v, f) => { const o = u.value; u.value = v; f(); u.value = o; };
