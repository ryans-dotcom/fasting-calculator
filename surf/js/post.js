// Resolve: copy opaque -> main, underwater volume, bloom, light shafts, lens water, grade, FXAA.
import { THREE, SH, rt } from './gfx.js';
import { COMMON, ENV } from './glsl.js';

export class Post {
  constructor(gfx) {
    this.gfx = gfx;
    this.copy = gfx.pass(`uniform sampler2D uC,uZ;void main(){ivec2 p=ivec2(gl_FragCoord.xy);o=texelFetch(uC,p,0);gl_FragDepth=texelFetch(uZ,p,0).r;}`,
      { uC: { value: null }, uZ: { value: null } }, { mat: { depthTest: true, depthWrite: true, depthFunc: THREE.AlwaysDepth } });
    this.down = gfx.pass(`uniform sampler2D uC;uniform vec2 uT;uniform float uFirst;
      vec3 s(vec2 d){return min(texture(uC,vUv+d*uT).rgb,vec3(60.));}
      float w(vec3 c){return uFirst>.5?1./(1.+max(c.r,max(c.g,c.b))):1.;}
      void main(){vec3 a=s(vec2(-2,2)),b=s(vec2(0,2)),c=s(vec2(2,2)),d=s(vec2(-2,0)),e=s(vec2(0)),f=s(vec2(2,0)),g=s(vec2(-2,-2)),h=s(vec2(0,-2)),i=s(vec2(2,-2)),j=s(vec2(-1,1)),k=s(vec2(1,1)),l=s(vec2(-1,-1)),m=s(vec2(1,-1));
        vec3 A=(j+k+l+m)*.25,B=(a+b+d+e)*.25,C=(b+c+e+f)*.25,D=(d+e+g+h)*.25,E=(e+f+h+i)*.25;float wa=w(A)*.5,wb=w(B)*.125,wc=w(C)*.125,wd=w(D)*.125,we=w(E)*.125;
        o=vec4((A*wa+B*wb+C*wc+D*wd+E*we)/(wa+wb+wc+wd+we),1.);if(any(isnan(o.rgb)))o=vec4(0.);}`, { uC: { value: null }, uT: { value: new THREE.Vector2() }, uFirst: { value: 0 } });
    this.up = gfx.pass(`uniform sampler2D uC,uB;uniform vec2 uT;uniform float uK;
      void main(){vec3 s=vec3(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++)s+=texture(uC,vUv+vec2(x,y)*uT).rgb*float((2-abs(x))*(2-abs(y)));o=vec4(mix(texture(uB,vUv).rgb,s/16.,uK),1.);}`,
      { uC: { value: null }, uB: { value: null }, uT: { value: new THREE.Vector2() }, uK: { value: .6 } });
    this.rays = gfx.pass(`${COMMON}uniform sampler2D uC,uZ;uniform vec2 uSun;uniform float uAsp;
      void main(){vec2 d=(uSun-vUv)/28.;vec2 p=vUv+d*hash12(gl_FragCoord.xy);vec3 s=vec3(0.);float w=1.;
        for(int i=0;i<28;i++){float z=texture(uZ,p).r;vec3 c=min(texture(uC,p).rgb,vec3(20.));vec2 q=(p-uSun)*vec2(uAsp,1.);s+=c*step(.99999,z)*w*exp(-dot(q,q)*7.);w*=.965;p+=d;}
        o=vec4(s/28.,1.);}`, { uC: { value: null }, uZ: { value: null }, uSun: { value: new THREE.Vector2() }, uAsp: { value: 1 } });
    this.u = {
      ...SH, uC: { value: null }, uZ: { value: null }, uB: { value: null }, uR: { value: null }, uRk: { value: 0 }, uBloom: { value: .07 }, uExp: { value: 1 },
      uSat: { value: 1 }, uCon: { value: 1 }, uShadow: { value: new THREE.Vector3(1, 1, 1) }, uHigh: { value: new THREE.Vector3(1, 1, 1) }, uLift: { value: new THREE.Vector3(0, 0, 0) },
      uFlipX: { value: 0 }, uLens: { value: 0 }, uSheet: { value: 0 }, uFoamTex: SH.uFoamTex, uVig: { value: .28 }, uAspect: { value: 1 }, uFade: { value: 0 }, uFadeCol: { value: new THREE.Vector3(0, 0, 0) },
      uInvVP: { value: new THREE.Matrix4() }, uCam: { value: new THREE.Vector3() }, uSpeedBlur: { value: 0 }, uFocus: { value: 0 }, uSlow: { value: 0 }, uPrevVP: { value: new THREE.Matrix4() }, uShafts: { value: 1 },
    };
    this.comp = gfx.pass(`${COMMON}${ENV}
      uniform sampler2D uC,uZ,uB,uR,uFoamTex;uniform float uRk,uBloom,uExp,uSat,uCon,uFlipX,uLens,uSheet,uVig,uAspect,uTime,uFade,uUnder,uNear,uFar,uSpeedBlur,uFocus,uSlow,uShafts;
      uniform vec3 uShadow,uHigh,uLift,uFadeCol,uAbsorb,uScatter,uCam;uniform mat4 uInvVP;uniform vec2 uRes;
      float linZ(float d){return uNear*uFar/(uFar-d*(uFar-uNear));}
      vec3 aces(vec3 v){v=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*v;vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.4329510)+.238081;return saturate(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b));}
      // beads of water running down the lens
      vec3 beads(vec2 uv,float t,float amt){vec2 off=vec2(0.);float m=0.;
        for(int k=0;k<3;k++){float s=k==0?5.:k==1?11.:22.;vec2 p=uv*vec2(uAspect,1.)*s;float col=floor(p.x);p.y+=t*(.10+.5*hash11(col+float(k)*7.))*(k==2?.0:1.)+hash11(col*3.1)*9.;
          vec2 id=floor(p);vec3 h=hash32(id+float(k)*31.);if(h.z>amt*(k==2?1.:.6))continue;vec2 q=fract(p)-.5-(h.xy-.5)*.55;q.y*=.72;float r=(.10+.24*h.x)*min(1.,amt*2.),d=length(q);
          float w=smoothstep(r,r*.55,d);off+=-q*w*(1.4-d/r)*.16/s*4.;m=max(m,w);}
        return vec3(off,m);}
      vec3 under(vec3 c,vec2 uv){
        float zr=texture(uZ,uv).r,z=linZ(zr);vec4 h=uInvVP*vec4(uv*2.-1.,zr*2.-1.,1.);vec3 p=h.xyz/h.w,d=p-uCam;float l=min(length(d),160.);d=normalize(d);
        vec3 T=exp(-(uAbsorb*.8+.022)*l);
        // depth-dependent light and moving shafts from the surface
        vec3 amb=irradiance(vec3(0,1,0));float down=exp(-max(-uCam.y,0.)*.10);
        vec3 S=uScatter*(amb*1.3+uSunCol*.30*pow(saturate(dot(d,uSunDir)*.5+.5),3.))*(.45+.55*saturate(d.y*.8+.5))*down*1.9;
        float sh=0.;float j=hash12(gl_FragCoord.xy+fract(uTime)*60.);
        for(int i=0;i<10;i++){float t=(float(i)+j)*min(l,26.)/10.;vec3 q=uCam+d*t;vec2 g=q.xz-uSunDir.xz/max(uSunDir.y,.2)*q.y;
          float n=texture(uFoamTex,g*.035+vec2(uTime*.012,0.)).a*texture(uFoamTex,g*.06-vec2(0.,uTime*.016)).a;sh+=smoothstep(.16,.42,n)*exp(-t*.07);}
        S+=uSunCol*uScatter*sh*.26*uShafts;
        return c*T+S*(1.-T);}
      void main(){
        vec2 uv=vUv;if(uFlipX>.5)uv.x=1.-uv.x;
        vec2 c0=uv-.5;vec3 bd=vec3(0.);
        if(uLens>.01)bd=beads(uv,uTime,uLens);
        uv+=bd.xy;
        if(uSheet>.01){vec2 w=vec2(texture(uFoamTex,vec2(uv.x*.6,uv.y*.35+uTime*.35)).a,texture(uFoamTex,vec2(uv.x*.6+.5,uv.y*.35+uTime*.35)).a)-.5;uv+=w*uSheet*.16;}
        if(uUnder>.5)uv+=vec2(sin(uv.y*17.+uTime*1.7),cos(uv.x*15.+uTime*1.3))*.0022;
        uv=clamp(uv,.001,.999);
        vec3 c;
        if(uSpeedBlur>.01){vec2 d=(uv-vec2(.5,.52));float k=dot(d,d)*uSpeedBlur*.11;c=vec3(0.);float j=hash12(gl_FragCoord.xy);for(int i=0;i<7;i++)c+=min(texture(uC,uv-d*k*(float(i)+j-3.)/3.).rgb,vec3(40.));c/=7.;}
        else c=texture(uC,uv).rgb;
        if(any(isnan(c)))c=vec3(0.);
        if(uUnder>.5)c=under(c,uv);
        vec3 b=texture(uB,uv).rgb;c=mix(c,b,uBloom*(1.+uUnder*1.2));
        c+=texture(uR,uv).rgb*uRk;
        if(bd.z>0.)c=mix(c,c*1.06+b*.05,bd.z);
        c*=uExp;float r2=dot(c0,c0);c*=mix(1.,smoothstep(1.05,.12,r2*(1.+uSlow*.8)),uVig+uSlow*.25);
        c=aces(c);
        float L=luma(c);c=mix(vec3(L),c,uSat*(1.-uSlow*.12));c=(c-.18)*uCon+.18;
        c*=mix(uShadow,uHigh,smoothstep(.0,.75,L));c+=uLift*(1.-L);
        c=mix(c,uFadeCol,uFade);
        c=pow(saturate(c),vec3(1./2.2));
        c+=(hash12(gl_FragCoord.xy+fract(uTime)*91.)-.5)*(.012+.004*(1.-L));
        o=vec4(c,1.);}`, this.u);
    this.fxaa = gfx.pass(`uniform sampler2D uC;uniform vec2 uT;
      float lm(vec3 c){return dot(c,vec3(.299,.587,.114));}
      void main(){vec3 M=texture(uC,vUv).rgb;float m=lm(M),nw=lm(texture(uC,vUv+vec2(-1,1)*uT).rgb),ne=lm(texture(uC,vUv+vec2(1,1)*uT).rgb),sw=lm(texture(uC,vUv+vec2(-1,-1)*uT).rgb),se=lm(texture(uC,vUv+vec2(1,-1)*uT).rgb);
        float lo=min(m,min(min(nw,ne),min(sw,se))),hi=max(m,max(max(nw,ne),max(sw,se)));
        if(hi-lo<max(.035,hi*.11)){vec3 bl=(texture(uC,vUv+vec2(0,1)*uT).rgb+texture(uC,vUv+vec2(0,-1)*uT).rgb+texture(uC,vUv+vec2(1,0)*uT).rgb+texture(uC,vUv+vec2(-1,0)*uT).rgb)*.25;o=vec4(clamp(M+(M-bl)*.22,0.,1.),1.);return;}
        vec2 d=vec2(-((nw+ne)-(sw+se)),(nw+sw)-(ne+se));float r=max((nw+ne+sw+se)*.03125,.0078);d=clamp(d/(min(abs(d.x),abs(d.y))+r),-8.,8.)*uT;
        vec3 A=.5*(texture(uC,vUv+d*(1./3.-.5)).rgb+texture(uC,vUv+d*(2./3.-.5)).rgb),B=A*.5+.25*(texture(uC,vUv-d*.5).rgb+texture(uC,vUv+d*.5).rgb);float b=lm(B);o=vec4(b<lo||b>hi?A:B,1.);}`,
      { uC: { value: null }, uT: { value: new THREE.Vector2() } });
    this.v = new THREE.Vector3(); this.v4 = new THREE.Vector4();
  }

  resize() {
    this.mips?.forEach((m) => { m.d.dispose(); m.u.dispose(); }); this.rayT?.dispose();
    const { w, h, tier } = this.gfx; this.mips = [];
    let a = w >> 1, b = h >> 1;
    for (let i = 0; i < tier.bloom && a > 4 && b > 4; i++) { this.mips.push({ d: rt(a, b, { type: THREE.HalfFloatType }), u: rt(a, b) }); a >>= 1; b >>= 1; }
    this.rayT = rt(Math.max(2, w >> 2), Math.max(2, h >> 2));
  }

  /** opaque colour and depth become the starting point of the transparent pass */
  begin() { const g = this.gfx; this.copy.uniforms.uC.value = g.opaque.texture; this.copy.uniforms.uZ.value = g.opaque.depthTexture; g.draw(this.copy, g.main); }

  end(cam, target = null) {
    const g = this.gfx, u = this.u, M = this.mips;
    const d = this.down.uniforms; let src = g.main.texture, sw = g.w, sh = g.h;
    M.forEach((m, i) => { d.uC.value = src; d.uT.value.set(1 / sw, 1 / sh); d.uFirst.value = i ? 0 : 1; g.draw(this.down, m.d); src = m.d.texture; sw = m.d.width; sh = m.d.height; });
    const q = this.up.uniforms; let up = M[M.length - 1].d;
    for (let i = M.length - 2; i >= 0; i--) { q.uC.value = up.texture; q.uB.value = M[i].d.texture; q.uT.value.set(1 / up.width, 1 / up.height); q.uK.value = .62; g.draw(this.up, M[i].u); up = M[i].u; }
    u.uB.value = up.texture;
    // light shafts only while the sun is somewhere near the frame
    const s = this.v.copy(SH.uSunDir.value).multiplyScalar(1000).add(cam.position).project(cam), f = cam.getWorldDirection(new THREE.Vector3()).dot(SH.uSunDir.value);
    const k = Math.max(0, Math.min(1, (f - .25) * 3)) * Math.max(0, 1 - Math.max(Math.abs(s.x), Math.abs(s.y)) * .45);
    this.rk = k;
    if (g.tier.godrays && k > .01 && SH.uUnder.value < .5) {
      const r = this.rays.uniforms; r.uC.value = M[0].d.texture; r.uZ.value = g.main.depthTexture; r.uSun.value.set(s.x * .5 + .5, s.y * .5 + .5); r.uAsp.value = g.w / g.h;
      g.draw(this.rays, this.rayT); u.uR.value = this.rayT.texture; u.uRk.value = k * (this.rayGain ?? .05);
    } else { u.uR.value = up.texture; u.uRk.value = 0; }
    u.uC.value = g.main.texture; u.uZ.value = g.main.depthTexture; u.uAspect.value = g.w / g.h;
    u.uInvVP.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse).invert(); u.uCam.value.copy(cam.position);
    g.draw(this.comp, g.ldr);
    this.fxaa.uniforms.uC.value = g.ldr.texture; this.fxaa.uniforms.uT.value.set(1 / g.W, 1 / g.H);
    g.draw(this.fxaa, target);
  }
}
