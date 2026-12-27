// Builds a whole district around a track: road, buildings, signs, bridges, tunnels, sky.
import * as T from 'three'
import { shader, lit, copies, mat4, box, bar, dress, join, col, U } from './gfx.js'
import { place, seeded, STEP, curveAt } from './sim.js'
import { cells } from './art.js'

/* ---------- sky ---------- */
export function makeSky() {
  const m = new T.Mesh(new T.SphereGeometry(4000, 48, 32), shader({
    side: T.BackSide, depthWrite: false,
    vert: 'varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
    frag: /* glsl */ `varying vec3 vD;
    float line(float a,float n,float lo,float hi,float seed){float i=floor(a*n);float h=h1(i+seed);float f=fract(a*n);float t=h1(i*3.7+seed);h=lo+(hi-lo)*h*h;if(t>.8&&abs(f-.5)<.04)h+=.02;return h;}
    void main(){vec3 d=normalize(vD);vec3 c=skyGrad(d);float az=atan(d.x,-d.z)/6.28318+.5;
      vec2 cu=d.xz/(abs(d.y)+.14);float cl=fbm(cu*1.4+uTime*.006);float cl2=fbm(cu*3.1-uTime*.01+4.);float cm=smoothstep(.42,.85,cl*.7+cl2*.36)*smoothstep(.0,.16,d.y);
      vec3 st=vec3(0.);vec2 sg=vec2(az*420.,d.y*160.);vec2 si=floor(sg);float sh=h2(si);if(sh>.972&&d.y>.06){float r=length(fract(sg)-.5-(vec2(h2(si+3.),h2(si+9.))-.5)*.6);st=mix(vec3(.7,.85,1.),vec3(1.,.8,.7),h2(si+5.))*smoothstep(.16,.0,r)*(.5+.5*sin(uTime*2.+sh*900.))*2.2;}
      c+=st*(1.-cm)*(1.-uRain);
      float md=acos(clamp(dot(d,uMoon),-1.,1.));vec3 mt=normalize(cross(uMoon,vec3(0.,1.,0.)));vec2 mp=vec2(dot(d,mt),d.y-uMoon.y)/.085;
      float disc=smoothstep(.086,.083,md);float tex=.72+.38*fbm(mp*2.3+3.)-.3*smoothstep(.45,.75,fbm(mp*1.3+9.));
      c=mix(c,mix(vec3(1.5,1.35,1.2),uHor*2.2+.5,.28)*tex*1.15,disc*(1.-uRain*.75));c+=(uHor*.8+.12)*exp(-md*5.5)*.5+vec3(1.,.8,.7)*exp(-md*22.)*.22*(1.-uRain*.7);
      vec3 cc=mix(uMid*.8+uHor*.55,uHor*1.25+uA*.12,smoothstep(.5,.05,d.y));c=mix(c,cc*(.55+.8*cl2)+uFlash*vec3(.5,.55,.9)*cl,cm*(.62+uRain*.3));
      for(int i=0;i<4;i++){float fi=float(i);float ba=.2+.2*fi+sin(uTime*(.09+.03*fi)+fi*2.)*.07;float x=az-ba-(d.y)*(.12*sin(uTime*.13+fi*1.7));float w=.0025+d.y*.012;c+=neon(h1(fi+2.))*exp(-pow(x/w,2.))*exp(-d.y*2.6)*.35*step(0.,d.y);}
      for(int k=0;k<3;k++){float fk=float(k);float n=90.+fk*70.;float a=az+fk*.013;float h=line(a,n,.012,.17-fk*.035,fk*40.+3.);if(d.y<h){vec3 b=mix(uHor*.62,uMid*.35,.35+fk*.25);vec2 g=vec2(a*n*7.,d.y*(330.));float li=step(.66,h2(floor(g)+fk*31.))*step(.25,fract(g.x))*step(.3,fract(g.y));float hh=h1(floor(a*n)+fk);b+=mix(vec3(1.,.72,.42),neon(hh),step(.55,hh))*li*(.2+.22*fk)*smoothstep(-.03,.03,d.y);
        if(h-d.y<.0016)b+=neon(hh)*step(.7,hh)*1.4;c=mix(c,b,.72+.1*fk);}}
      gl_FragColor=vec4(c,1.);}`,
  }))
  m.frustumCulled = false; m.renderOrder = -10
  return m
}

/* ---------- road ---------- */
const ROAD_F = /* glsl */ `
uniform sampler2D uRefl;uniform mat4 uReflM;uniform float uHalf,uLen,uElev,uPS,uPX,uGrid;uniform vec4 uCars[8];uniform vec3 uCarC[8];uniform vec4 uTunA;
varying vec2 vUv;varying vec3 vW,vN;
void main(){
  float x=vUv.x,s=vUv.y,ax=abs(x);vec3 V=cameraPosition-vW;float dist=length(V);V/=dist;
  float px=max(fwidth(x),.0001),ps=max(fwidth(s),.0001);
  float tun=max(smoothstep(uTunA.x-6.,uTunA.x+6.,s)*smoothstep(uTunA.y+6.,uTunA.y-6.,s),smoothstep(uTunA.z-6.,uTunA.z+6.,s)*smoothstep(uTunA.w+6.,uTunA.w-6.,s));
  float n=vn(vW.xz*5.)*.5+vn(vW.xz*19.)*.5,big=fbm(vec2(x*.17,s*.041)+3.);
  float walk=smoothstep(uHalf-.05,uHalf+.05,ax);
  vec3 a=vec3(.020,.020,.030)*(.55+.9*n);a*=1.-.3*smoothstep(.5,.0,abs(abs(mod(x+3.9*4.,3.9)-1.95)-.95));
  float pud=smoothstep(.5-uRain*.1,.6,big)*(1.-tun);float wet=mix(uWet*.62,1.,pud)*mix(1.,.55,tun);
  // paint
  float lw=.075+px*.5;float lane=0.;for(int i=-1;i<=1;i++)lane=max(lane,smoothstep(lw+px,lw-px,abs(x-float(i)*3.9))*(i==0?1.:1.));
  float dash=smoothstep(.0,ps+.05,fract(s/11.)*11.)*smoothstep(4.6+ps,4.6,fract(s/11.)*11.);lane*=dash;
  float edge=smoothstep(.09+px,.09-px*.5,abs(ax-(uHalf-.55)));
  float worn=smoothstep(.25,.55,vn(vW.xz*2.3)+.18);
  float mark=max(lane,edge)*worn;
  if(uStreet>.5){float q=mod(s,460.)-230.;float z=smoothstep(3.,2.9,abs(q))*step(ax,uHalf-.9)*smoothstep(.02,.02+px,abs(fract(x/1.05)-.5)-.24);mark=max(mark,z*worn*.8);}
  float fin=smoothstep(3.2,3.1,abs(s-uLen))*(1.-walk);float chk=mod(floor(x/1.05)+floor((s-uLen)/1.05),2.);
  float grid=0.;if(s<uGrid&&s>6.){float r=mod(s-14.+2.7,17.);float side=step(0.,-x)*step(8.5,0.)+1.;grid=smoothstep(.09+px,.09,abs(fract((s-16.4)/8.5+.5)-.5)*8.5)*smoothstep(1.35,1.3,abs(ax-3.2));}
  vec3 c=mix(a,vec3(.36,.37,.42),mark);c=mix(c,vec3(.02)+chk*1.3,fin);c=mix(c,vec3(.8),grid*.8);
  if(walk>.0){vec2 g=vec2(x*1.6,s*1.6);float t=smoothstep(.0,.06+fwidth(g.x),min(fract(g.x),fract(g.y)));vec3 w=vec3(.045,.043,.055)*(.6+.6*h2(floor(g)))*mix(.6,1.,t);float tac=smoothstep(.22,.2,abs(ax-uHalf-1.1));w=mix(w,vec3(.35,.25,.03)*(.7+.3*step(.5,fract(s*4.))),tac*uStreet);
    w+=mix(neon(h1(floor(s/11.)+step(0.,x)*50.)),vec3(1.,.85,.6),.35)*.10*uStreet*smoothstep(uHalf+.5,uHalf+5.,ax)*(.6+.5*h1(floor(s/11.)));c=mix(c,w,walk);wet*=mix(1.,.8,walk);if(uElev>.5)c=mix(c,vec3(.03),walk);}
  // light falling on the ground
  float sl=mod(s,36.)-18.;vec3 L=uLamp*.95*exp(-(sl*sl/70.+pow(ax-uHalf+.8,2.)/22.))*(1.-tun);
  L+=(uHor*.35+uMid*.3)*(1.-tun*.7)+uFlash;
  L+=tun*mix(uLamp,vec3(1.),.2)*(.55+.45*smoothstep(3.5,0.,abs(mod(s,12.)-6.)));
  float ds=s-uPS,dx=x-uPX;if(ds>1.5){float w=1.+ds*.115;float b=exp(-pow(dx/w,2.)*1.3)*smoothstep(1.5,7.,ds)/(1.+pow(ds/30.,2.));float two=exp(-pow((abs(dx)-.62)/(.35+ds*.05),2.));L+=vec3(.92,.96,1.15)*(b*3.1+two*b*2.);}
  c*=.28+L*2.4;
  for(int i=0;i<8;i++){vec4 k=uCars[i];if(k.w>0.){vec2 d=vec2(x-k.x,s-k.y);float g=exp(-(pow(max(abs(d.x)-.55,0.),2.)*1.5+pow(max(abs(d.y)-1.5,0.),2.)*.75));c+=uCarC[i]*g*k.w*(.13+n*.24);float b=exp(-(d.x*d.x*.5+pow(d.y+4.6,2.)*.12));c+=vec3(1.,.02,.05)*b*.16*k.z;c*=1.-.85*smoothstep(1.05,.7,abs(d.x))*smoothstep(2.3,1.9,abs(d.y));}}
  // the mirror
  vec2 rip=(vec2(fbm(vW.xz*4.6+uTime*uRain*2.),fbm(vW.zx*4.9+9.-uTime*uRain*2.))-.47);
  if(uRain>.05&&dist<70.){vec2 g=vW.xz*1.7;for(int k=0;k<2;k++){vec2 id=floor(g),f=fract(g)-.5;float h=h2(id+float(k)*17.);float t=fract(uTime*1.4+h);float r=length(f-(vec2(h2(id+2.),h2(id+5.))-.5)*.5);float w=sin((r-t*.45)*48.)*smoothstep(.09,.0,abs(r-t*.45))*(1.-t);rip+=normalize(f+.001)*w*.75*uRain*smoothstep(70.,20.,dist);g=g*1.6+7.3;}}
  float rough=mix(1.,.12,pud);vec4 q=uReflM*vec4(vW,1.);vec2 r=q.xy/q.w+rip*mix(vec2(.012,.05),vec2(.0035,.012),pud)*(.35+6./(6.+dist))+vec2(0.,(n-.5)*.02*rough);
  vec3 R=vec3(0.);float ww=0.;for(int i=-2;i<=3;i++){float f=float(i);float w=exp(-f*f*.22);R+=min(texture2D(uRefl,r+vec2(0.,f*.017*rough),rough*2.6).rgb,vec3(9.))*w;ww+=w;}R/=ww;
  float fr=mix(.2,1.,pow(1.-max(dot(V,vec3(0.,1.,0.)),0.),3.2));
  c+=R*fr*wet*mix(.78,1.12,pud)*(1.-mark*.55)*uReflOn;c+=(1.-uReflOn)*skyGrad(reflect(-V,vec3(0.,1.,0.)))*fr*wet*.5;
  gl_FragColor=vec4(fogged(c,vW),1.);
}`
const RAIL_F = /* glsl */ `varying vec2 vUv;varying vec3 vW,vN;uniform float uElev;
void main(){float y=vUv.x,s=vUv.y,k=vN.x;float h=uElev>.5?1.15:.95;vec3 c=vec3(.035,.035,.05)*(.6+y)*(1.+2.*uLamp*exp(-pow(mod(s,36.)-18.,2.)/60.));
  float py=fwidth(y)+.004;float seg=smoothstep(.0,.05,fract(s/6.))*smoothstep(1.,.95,fract(s/6.));
  vec3 strip=mix(uA,uB,step(0.,vN.y));c+=strip*smoothstep(.055+py,.03,abs(y-.86))*2.3*seg*(.8+.2*sin(s*.02-uTime*3.));
  if(k>.05){float f=fract((s/5.2)-abs(y-.42)*.62*1.+0.);float m=smoothstep(.0,.03,f)*smoothstep(.46,.42,f)*smoothstep(.36,.33,abs(y-.42));float run=.35+.65*step(.5,fract(s/41.6-uTime*1.7));c=mix(c,mix(uA,vec3(1.,.9,.3),.35)*4.2*run,m*min(1.,k));}
  gl_FragColor=vec4(fogged(c,vW),1.);}`

export const roadUniforms = { uHalf: { value: 8.4 }, uLen: { value: 1 }, uElev: { value: 0 }, uPS: { value: 0 }, uPX: { value: 0 }, uGrid: { value: 80 }, uCars: { value: Array.from({ length: 8 }, () => new T.Vector4()) }, uCarC: { value: Array.from({ length: 8 }, () => new T.Color()) }, uTunA: { value: new T.Vector4(-1e6, -1e6, -1e6, -1e6) } }

/** A long skin that follows the track. cross: [x, y, u] points; nrm(i) can add data per row. */
function ribbon(track, cross, a, b, nrm) {
  const i0 = Math.max(0, Math.floor(a / STEP)), i1 = Math.min(track.n - 1, Math.ceil(b / STEP)), back = a < 0 ? Math.ceil(-a / STEP) : 0
  const R = i1 - i0 + 1 + back, C = cross.length, p = new Float32Array(R * C * 3), n = new Float32Array(R * C * 3), u = new Float32Array(R * C * 2), ix = [], o = {}
  for (let r = 0; r < R; r++) {
    const s = (i0 + r - back) * STEP; place(track, s, 0, o); const c = Math.cos(o.h), sn = Math.sin(o.h)
    for (let q = 0; q < C; q++) { const [X, Y, uu] = cross[q], k = r * C + q; p[k * 3] = o.x + c * X; p[k * 3 + 1] = o.y + Y; p[k * 3 + 2] = o.z + sn * X; const N = nrm?.(s, X) ?? [0, 1, 0]; n.set(N, k * 3); u[k * 2] = uu ?? X; u[k * 2 + 1] = s; if (r && q) { const e = k, w = k - 1, d = k - C, f = k - C - 1; ix.push(f, d, w, w, d, e) } }
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('normal', new T.BufferAttribute(n, 3)); g.setAttribute('uv', new T.BufferAttribute(u, 2)); g.setIndex(ix)
  return g
}
const RIB_V = 'varying vec2 vUv;varying vec3 vW,vN;void main(){vUv=uv;vN=normal;vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}'

/* ---------- buildings ---------- */
const facade = (map) => shader({
  uniforms: { map: { value: map } },
  vert: /* glsl */ `attribute vec4 aB;attribute vec3 aC;varying vec2 vF;varying vec3 vW;flat varying vec3 vN,vC;flat varying vec4 vB;flat varying float vFw,vSide;
  void main(){vec3 p=position;p.xz*=aB.xy;p.y=p.y*(aB.z+34.)-34.;vB=aB;vC=aC;vFw=abs(normal.x)>.5?aB.y:aB.x;vF=vec2((normal.x>.5?-p.z:normal.x<-.5?p.z:normal.z>.5?p.x:-p.x)+vFw*.5,p.y);vSide=normal.x+normal.z*2.;
  vec4 w=instanceMatrix*vec4(p,1.);vW=w.xyz;vN=normalize(mat3(instanceMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}`,
  frag: /* glsl */ `uniform sampler2D map;varying vec2 vF;varying vec3 vW;flat varying vec3 vN,vC;flat varying vec4 vB;flat varying float vFw,vSide;
  void main(){float sd=vB.w;vec3 v=normalize(vW-cameraPosition);vec3 body=mix(vec3(.030,.030,.045),vec3(.055,.045,.05),h1(sd*3.1));
  if(vN.y>.5){gl_FragColor=vec4(fogged(body*.5+uHor*.05,vW),1.);return;}
  float st=floor(h1(sd*7.7)*6.);float cw=st==1.?4.2:st==2.?1.3:st==4.?1.7:mix(1.7,2.9,h1(sd*2.3)),fh=st==4.?3.8:3.3;
  vec2 g=vec2(vF.x/cw,(vF.y-4.6)/fh);vec2 id=floor(g),f=fract(g);vec2 fw=fwidth(g);float lod=smoothstep(.3,.95,max(fw.x,fw.y));
  vec4 r=st<1.?vec4(.16,.84,.24,.82):st<2.?vec4(.02,.98,.3,.78):st<3.?vec4(.26,.74,.04,.96):st<4.?vec4(.1,.62,.3,.86):st<5.?vec4(.05,.95,.05,.95):vec4(.2,.8,.2,.7);
  vec2 aa=fw*.7+.012;float m=smoothstep(r.x-aa.x,r.x+aa.x,f.x)*smoothstep(r.y+aa.x,r.y-aa.x,f.x)*smoothstep(r.z-aa.y,r.z+aa.y,f.y)*smoothstep(r.w+aa.y,r.w-aa.y,f.y);
  float k=h2(id+floor(sd*91.)+vSide*17.),fl=h1(id.y*1.7+sd*50.);float occ=mix(.26,.5,h1(sd*5.));float on=step(1.-occ,k);if(fl<.09)on=1.;if(fl>.93)on=0.;
  float area=(r.y-r.x)*(r.w-r.z);m=mix(m,area,lod);on=mix(on,occ,lod);
  float hue=h2(id*1.3+sd*13.);vec3 wc=mix(vec3(1.,.66,.33),vec3(.72,.87,1.),step(.62,hue));wc=mix(wc,neon(fract(hue*9.)),step(.86,hue)*.85);wc=mix(wc,vec3(1.,.72,.42),h1(sd*8.)*.4);
  float room=.45+.75*smoothstep(r.z,r.w,f.y)+.5*smoothstep(.1,.0,abs(f.y-r.w+.12));room*=mix(.55+.75*h2(id+3.),1.,lod);room*=1.-.45*step(.7,h2(floor(vec2(f.x*5.,f.y*3.))+id*7.))*(1.-lod);
  vec3 R=reflect(v,vN);float fr=.05+.6*pow(1.-abs(dot(v,vN)),3.);
  float st0=max(vF.y,0.);vec3 spill=mix(vC,neon(h1(sd*4.4)),.4);
  vec3 c=body*(uHor*.9+uMid*.6+.1)+spill*exp(-st0/11.)*.10*uStreet+spill*.03*exp(-st0/40.);
  float wall=1.-smoothstep(.5,1.2,max(fwidth(vF.x),fwidth(vF.y))*3.);
  { // what the wall is made of, seen up close
    float ml=vn(vF*vec2(.7,.22)+sd*31.);c*=.7+.6*ml;
    vec2 pn=st==3.||st==0.?vec2(vF.x/.42,vF.y/.21):vec2(vF.x/1.45,(vF.y-4.6)/1.1);vec2 pf=fract(pn+vec2(mod(floor(pn.y),2.)*.5*step(.5,float(st==3.||st==0.)),0.));vec2 pw=fwidth(pn)+.03;float seam=min(smoothstep(0.,pw.x+.03,pf.x),smoothstep(0.,pw.y+.05,pf.y));c*=mix(1.,.55+.5*seam+.12*h2(floor(pn)),wall);
    float ledge=smoothstep(.93,.95,f.y)-smoothstep(.02,.05,f.y)*0.;c=mix(c,c*2.1+spill*.02,ledge*wall*step(4.6,vF.y));c*=1.-.55*smoothstep(.93,.86,f.y)*smoothstep(.8,.92,f.y)*wall;
    float ac=step(.72,h2(id+sd*3.))*smoothstep(r.x,r.x+.02,f.x)*smoothstep(r.x+.36,r.x+.34,f.x)*smoothstep(.03,.05,f.y)*smoothstep(.2,.18,f.y)*step(4.6,vF.y);float fan=smoothstep(.09,.07,length((f-vec2(r.x+.24,.115))*vec2(cw/fh,1.)));c=mix(c,vec3(.16,.16,.19)*(.5+uHor+spill*.6)*(1.-fan*.75),ac*wall);
    float fr3=smoothstep(r.x-.05,r.x-.03,f.x)*smoothstep(r.y+.05,r.y+.03,f.x)*smoothstep(r.z-.04,r.z-.025,f.y)*smoothstep(r.w+.04,r.w+.025,f.y);c=mix(c,c*1.9+.006,fr3*(1.-m)*wall);
  }
  c+=m*(1.-on)*skyGrad(R)*fr*1.5;c+=wc*m*on*room*1.05*step(4.6,vF.y);
  // tubes along the edges, crowns and running light strips
  float e=min(vF.x,vFw-vF.x);float pe=fwidth(vF.x);float t1=h1(sd*6.1);
  float hor=vB.z-vF.y;float near=smoothstep(.16+pe,.05,e);
  if(t1<.24)c+=vC*near*4.*(.7+.3*sin(uTime*2.+sd*40.));
  if(t1>.16&&t1<.42)c+=vC*smoothstep(.28+fwidth(vF.y),.1,abs(hor-.5))*4.5;
  if(t1>.8&&vB.z>24.){float q=abs(fract(vF.x/vFw*3.)-.5)*vFw/3.;float run=smoothstep(.0,.5,fract(vF.y*.035-uTime*.35+floor(vF.x/vFw*3.)*.33));c+=vC*smoothstep(.13+pe,.03,q)*run*run*5.*step(5.,vF.y);}
  if(t1>.42&&t1<.52){float b=fract(vF.y/(fh*4.));c+=vC*smoothstep(.03,.012,abs(b-.5))*2.6*step(6.,vF.y);}
  // shops at street level
  if(uStreet>.5&&vF.y<4.6){float sw=5.4;float sx=vF.x/sw,si=floor(sx),sf=fract(sx);float sh=h2(vec2(si,sd*77.+vSide));vec3 sc=mix(neon(sh),vec3(1.,.86,.62),step(.5,fract(sh*5.)));
    float fr2=smoothstep(.02,.03,sf)*smoothstep(.98,.97,sf);float gl=fr2*smoothstep(.25,.35,vF.y)*smoothstep(3.15,3.05,vF.y);
    vec2 q=vec2(sf*sw,vF.y);float ty=fract(sh*11.);vec3 shop;
    if(ty<.34){vec2 g3=vec2(q.x*4.2,q.y*1.9);vec2 i3=floor(g3)+si*9.;vec2 f3=fract(g3);vec3 goods=vec3(h2(i3),h2(i3+4.),h2(i3+8.));goods=mix(goods,goods*goods*1.6,.6);float bx=smoothstep(.06,.14,f3.x)*smoothstep(.94,.86,f3.x)*smoothstep(.1,.18,f3.y)*smoothstep(.86,.78,f3.y);vec3 bg=vec3(.95,.97,1.)*.75;shop=mix(bg,goods*1.15,bx);shop*=.7+.6*smoothstep(1.,3.1,q.y);shop+=smoothstep(.07,.03,abs(q.y-2.95))*2.2;}
    else if(ty<.64){vec3 warm=vec3(1.,.58,.24);float n1=vn(q*vec2(1.2,.8)+si*5.);shop=warm*(.35+.9*exp(-pow((q.y-2.3)/.9,2.)))*(.55+.7*n1);float sl=smoothstep(.02,.05,abs(fract(q.x*2.2)-.5));shop*=.45+.55*sl;float nor=step(1.95,q.y)*step(q.y,2.75)*step(.15,sf)*step(sf,.85);float cut=smoothstep(.02,.04,abs(fract((sf-.15)/.7*5.)-.0));vec3 nc=mix(vec3(.55,.02,.05),vec3(.03,.06,.4),step(.5,fract(sh*17.)));shop=mix(shop,nc*(.9+.4*sin(q.x*9.+uTime))*1.2,nor*cut);float pp=smoothstep(.34,.3,length((q-vec2(1.6+2.2*fract(sh*23.),1.05))*vec2(1.,.62)));shop*=1.-.85*pp*step(q.y,1.75);}
    else if(ty<.88){vec2 g3=vec2(q.x*1.35,q.y);float cab=smoothstep(.06,.1,fract(g3.x))*smoothstep(.94,.9,fract(g3.x));vec3 k3=neon(h2(vec2(floor(g3.x),si)));float scr=smoothstep(1.,1.05,q.y)*smoothstep(1.75,1.7,q.y)*cab*smoothstep(.18,.22,fract(g3.x))*smoothstep(.82,.78,fract(g3.x));shop=mix(uC,uA,.5)*.22+.1*vec3(1.)*smoothstep(2.2,3.1,q.y);shop=mix(shop,k3*.16,cab*step(q.y,2.1));shop=mix(shop,k3*(.8+1.6*vn(vec2(q.x*9.,q.y*9.-uTime*3.))),scr);shop+=k3*smoothstep(.05,.02,abs(q.y-2.05))*cab*2.4;shop+=uB*smoothstep(.05,.02,abs(q.y-2.9))*2.6;}
    else{shop=vec3(.09,.09,.12)*(.55+.45*smoothstep(.1,.3,abs(fract(q.y*7.)-.5)))*(.5+uHor);}
    shop*=smoothstep(.0,.03,abs(sf-.5)-.008);
    float fas=smoothstep(3.2,3.25,vF.y)*smoothstep(4.3,4.25,vF.y)*fr2;float ci=floor(fract(sh*29.)*16.);vec2 cu=vec2(mod(ci,2.)*.25,1.-(1024.+(floor(ci/2.)+1.)*96.)/2048.)+vec2(sf*.98+.01,clamp((vF.y-3.22)/1.06,.02,.98))*vec2(.25,.046875);vec3 tx=texture2D(map,cu,-.3).rgb;
    c=mix(c,shop,gl);c=mix(c,tx*(tx*.35+.95),fas);c=mix(c,c*.25,smoothstep(3.25,3.2,vF.y)*smoothstep(2.95,3.15,vF.y)*(1.-gl)*fr2);if(vF.y<0.)c=vec3(.02);}
  if(uStreet<.5){float d=max(-vF.y,0.);c+=mix(uLamp,vC,.5)*exp(-pow((d-30.)/9.,2.))*.35;}
  gl_FragColor=vec4(fogged(c,vW),1.);}`,
})

const signMat = (map) => shader({
  uniforms: { map: { value: map } },
  vert: /* glsl */ `attribute vec4 aUv,aUv2;attribute vec4 aFx;varying vec2 vU;varying vec4 vR,vR2,vFx;varying vec3 vW,vC;varying float vF;attribute vec3 aC;
  void main(){vR=aUv;vR2=aUv2;vFx=aFx;vU=uv;vC=aC;vF=abs(normal.z);vec4 w=instanceMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
  frag: /* glsl */ `uniform sampler2D map;varying vec2 vU;varying vec4 vR,vR2,vFx;varying vec3 vW,vC;varying float vF;
  void main(){vec3 c;if(vF<.5)c=vC*1.7;else if(vFx.x>.5){ // a video wall
      vec2 u=vU;float t=uTime*.22+vFx.y*7.;float ph=fract(t);float gl=step(.93,h1(floor(uTime*9.)+vFx.y*50.));u.x+=gl*(h1(floor(u.y*18.)+floor(uTime*20.))-.5)*.12;
      vec2 a=vR.xy+vR.zw*fract(u),b=vR2.xy+vR2.zw*fract(u);float w=smoothstep(.0,.06,ph-.94+(u.y)*.0)+0.;float odd=mod(floor(t),2.);vec3 A=texture2D(map,a,-.5).rgb,B=texture2D(map,b,-.5).rgb;float wipe=smoothstep(0.,.05,ph*1.6-.05*sin(u.y*9.)-u.x*.4-.0);c=odd<.5?mix(B,A,wipe):mix(A,B,wipe);
      vec2 px=u*vec2(120.,120.*vFx.w);vec2 f=fract(px)-.5;float lod=smoothstep(.25,.7,max(fwidth(px.x),fwidth(px.y)));c*=mix(1.55*smoothstep(.62,.2,length(f)),1.,lod);c*=1.55+.25*sin(vU.y*7.-uTime*4.);
    }else{c=texture2D(map,vR.xy+vR.zw*vU,-.4).rgb;c*=c*.35+.75;float s=vFx.y;float fl=1.;if(s>.9)fl=.35+.65*step(.25,fract(sin(floor(uTime*14.)+s*90.)*43.));else if(s>.75)fl=.72+.28*sin(uTime*5.+s*60.);c*=vFx.z*fl;}
    gl_FragColor=vec4(fogged(c,vW),1.);}`,
})

/* ---------- small things that repeat ---------- */
const GEO = {}
function furniture() {
  if (GEO.lamp) return
  const D = '#15151d'
  GEO.lamp = join([box(0.14, 7.6, 0.14, 0, 3.8, 0, D), box(2.5, 0.1, 0.16, -1.2, 7.6, 0, D), box(1.7, 0.07, 0.3, -1.6, 7.52, 0, '#ffffff', 7, 5), box(0.05, 2.2, 0.05, 0.1, 4.8, 0, '#ffffff', 6, 3.2), box(0.3, 0.5, 0.3, 0, 0.25, 0, D)])
  GEO.vend = join([box(1.05, 1.9, 0.75, 0, 0.95, 0, '#d8dce8'), box(0.92, 1.05, 0.03, 0, 1.25, -0.39, '#eaf4ff', 4, 1.5), ...Array.from({ length: 18 }, (_, i) => box(0.1, 0.22, 0.04, -0.37 + (i % 6) * 0.148, 0.95 + Math.floor(i / 6) * 0.32, -0.41, ['#e0142a', '#1450ff', '#12b04a', '#ff8a10', '#7a1aff', '#ffffff'][(i * 5) % 6], 4, 0.9)), box(0.92, 0.1, 0.03, 0, 1.83, -0.39, '#ffffff', 7, 2.4)])
  const lan = new T.SphereGeometry(0.42, 14, 10).scale(1, 1.15, 1)
  GEO.lantern = join([dress(lan, '#ff2a10', 4, 1.9), dress(new T.TorusGeometry(0.4, 0.02, 4, 16).rotateX(Math.PI / 2), '#ffb050', 4, 2.5), dress(new T.CylinderGeometry(0.2, 0.24, 0.1, 12).translate(0, 0.48, 0), '#0a0608'), dress(new T.CylinderGeometry(0.24, 0.2, 0.1, 12).translate(0, -0.48, 0), '#0a0608')])
  const blossom = [], r = seeded(5), tint = new T.Color(); for (let i = 0; i < 74; i++) { const a = i * 2.4, e = Math.sqrt((i + 0.5) / 74), lump = 1 + 0.22 * Math.sin(a * 3), x = Math.cos(a) * e * 2.5 * lump, z = Math.sin(a) * e * 2.5 * lump, y = 4.1 + Math.sqrt(1 - e * e) * 1.9 * (i % 3 ? 1 : -0.32) + r() * 0.35, k = 0.34 + r() * 0.34; blossom.push(dress(new T.IcosahedronGeometry(k, 0).rotateX(r() * 6).rotateY(r() * 6).translate(x, y, z), tint.set(['#ff7ab8', '#ffa6d2', '#ff5aa0', '#ffc4e2'][i % 4]), 0, (y < 4.3 ? 3.4 : 1.2) * (0.55 + r() * 0.9))) }
  GEO.tree = join([bar([0, 0, 0], [0.1, 3.6, 0], 0.26, '#1a1014'), bar([0.1, 2.4, 0], [1.5, 4.4, 0.5], 0.13, '#1a1014'), bar([0.1, 2.6, 0], [-1.4, 4.5, -0.6], 0.13, '#1a1014'), bar([0.1, 2.8, 0], [0.3, 4.6, 1.4], 0.11, '#1a1014'), box(0.5, 0.06, 0.5, 0, 0.05, 0, '#ffffff', 7, 3), ...blossom])
  GEO.person = join([dress(new T.CapsuleGeometry(0.2, 0.85, 4, 8).translate(0, 0.78, 0), '#14121c', 0, 0.4), dress(new T.SphereGeometry(0.13, 8, 6).translate(0, 1.56, 0), '#5a4038'), dress(new T.SphereGeometry(0.62, 14, 5, 0, 7, 0, 1.15).scale(1, 0.6, 1).translate(0, 1.62, 0), '#8f98b8', 2), dress(new T.TorusGeometry(0.565, 0.012, 4, 22).rotateX(Math.PI / 2).translate(0, 1.775, 0), '#ffffff', 6, 1.5), bar([0.0, 1.0, 0], [0, 2, 0], 0.02, '#333'), box(0.14, 0.09, 0.02, 0.18, 1.2, -0.2, '#cfe8ff', 4, 1.3)])
  const tr = '#d01508', post = (x) => dress(new T.CylinderGeometry(0.42, 0.5, 9.4, 18).translate(x, 4.7, 0), tr, 0, 1.6), top = []
  for (let i = 0; i < 16; i++) { const a = (i / 16) * 2 - 1, b = ((i + 1) / 16) * 2 - 1; const y = (u) => 9.6 + u * u * 0.85; top.push(bar([a * 12.6, y(a), 0], [b * 12.6, y(b), 0], 0.72, tr, 0, 1.6), bar([a * 12.9, y(a) + 0.5, 0], [b * 12.9, y(b) + 0.5, 0], 0.4, '#0c0608'), bar([a * 12.6, y(a) - 0.42, 0.38], [b * 12.6, y(b) - 0.42, 0.38], 0.09, '#ff7a2a', 4, 4.2)) }
  GEO.torii = join([post(-10.2), post(10.2), ...top, box(21.6, 0.55, 0.5, 0, 7.6, 0, tr, 0, 1.6), box(1.6, 1.5, 0.4, 0, 8.6, 0, '#120608'), box(1.3, 1.2, 0.44, 0, 8.6, 0, '#ffb040', 4, 1.4), ...[-10.2, 10.2].flatMap((x) => [box(1.3, 0.7, 1.3, x, 0.35, 0, '#0c0a10'), box(0.09, 8, 0.09, x - Math.sign(x) * 0.52, 4.9, 0, '#ff5a1a', 4, 3.6)])])
  GEO.pylon = join([-9.9, 9.9].flatMap((x) => [box(0.5, 9.6, 0.5, x, 4.8, 0, '#2a2d3a'), box(0.06, 9, 0.06, x, 4.8, 0.3, '#ffffff', 6, 2.4)]).concat([box(20.6, 0.4, 0.4, 0, 9.5, 0, '#2a2d3a'), box(20.6, 0.3, 0.3, 0, 7.4, 0, '#2a2d3a'), ...Array.from({ length: 16 }, (_, i) => bar([-9.9 + i * 1.24, i % 2 ? 9.5 : 7.4, 0], [-8.66 + i * 1.24, i % 2 ? 7.4 : 9.5, 0], 0.13, '#2a2d3a'))]))
  GEO.box = new T.BoxGeometry(1, 1, 1); GEO.cube = new T.BoxGeometry(1, 1, 1).translate(0, 0.5, 0)
  GEO.tank = join([dress(new T.CylinderGeometry(1.1, 1.1, 2, 14).translate(0, 2.3, 0), '#2a2a36'), dress(new T.ConeGeometry(1.2, 0.6, 14).translate(0, 3.6, 0), '#1c1c26'), ...[-0.7, 0.7].flatMap((x) => [-0.7, 0.7].map((z) => box(0.1, 1.4, 0.1, x, 0.7, z, '#1c1c26'))), bar([1.8, 0, 0], [1.8, 6.5, 0], 0.09, '#22222c'), box(0.3, 0.3, 0.3, 1.8, 6.6, 0, '#ff1a20', 4, 6)])
  GEO.portal = (() => { const s = new T.Shape([[-34, -6], [34, -6], [34, 26], [-34, 26]].map(([a, b]) => new T.Vector2(a, b))), h = new T.Path(); h.moveTo(11, -5); h.lineTo(-11, -5); h.lineTo(-11, 3); h.absarc(0, 0, 11.4, Math.PI - 0.27, 0.27, true); h.lineTo(11, -5); s.holes.push(h); const o = [dress(new T.ExtrudeGeometry(s, { depth: 2, bevelEnabled: false }).translate(0, 0, -2), '#1a1a26', 0, 0.3)]; for (let i = 0; i < 40; i++) { const a = Math.PI * (i / 40), b = Math.PI * ((i + 1) / 40); for (const [r, k, v] of [[11.75, 6, 4], [12.5, 7, 3]]) o.push(bar([Math.cos(a) * r, Math.sin(a) * r, 0.1], [Math.cos(b) * r, Math.sin(b) * r, 0.1], 0.2, '#ffffff', k, v)) } for (let i = 0; i < 12; i++) o.push(box(3.6, 0.35, 0.1, -27 + i * 4.9, 17 + (i % 2) * 2.4, 0.1, '#ffffff', i % 2 ? 6 : 7, 2.4)); return join(o) })()
}
function towerGeo() { // the orange lattice tower, 333 metres of it
  const o = [], w = (y) => 38 * Math.exp(-y / 72) + 2.2, c = (y) => (Math.floor(y / 36) % 2 ? '#ffd8b0' : '#ff5a12')
  const ys = []; for (let y = 0; y < 250; y += Math.max(6, w(y) * 0.42)) ys.push(y); ys.push(250)
  for (let i = 0; i < ys.length - 1; i++) { const a = ys[i], b = ys[i + 1], A = w(a), B = w(b), m = 2.1, t = 0.55 + A * 0.02; for (const [x, z] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) { o.push(bar([x * A, a, z * A], [x * B, b, z * B], t * 1.7, c(a), 4, m)); const [x2, z2] = [z, -x]; o.push(bar([x * A, a, z * A], [x2 * B, b, z2 * B], t * 0.6, c(a), 4, m * 0.7), bar([x2 * A, a, z2 * A], [x * B, b, z * B], t * 0.6, c(a), 4, m * 0.7), bar([x * B, b, z * B], [x2 * B, b, z2 * B], t * 0.8, c(a), 4, m * 0.8)) } }
  o.push(box(26, 11, 26, 0, 128, 0, '#20202c'), box(26.6, 3, 26.6, 0, 130, 0, '#fff0d0', 4, 2.4), box(26.6, 0.8, 26.6, 0, 123.5, 0, '#ffffff', 6, 4), box(10, 7, 10, 0, 226, 0, '#20202c'), box(10.4, 2, 10.4, 0, 227, 0, '#fff0d0', 4, 2.4), box(1.6, 80, 1.6, 0, 292, 0, '#ffd8b0', 4, 1.9), box(3, 3, 3, 0, 332, 0, '#ff1020', 4, 8))
  return join(o)
}
function skytreeGeo() {
  const o = [], w = (y) => 24 * (1 - y / 560) + 5
  for (let k = 0; k < 3; k++) for (let i = 0; i < 16; i++) { const y = i * 28, y2 = y + 28, n = 12; for (let q = 0; q < n; q++) if ((q + i) % 3 === k) { const a = (q / n) * 6.283, b = ((q + (i % 2 ? 1 : -1)) / n) * 6.283; o.push(bar([Math.cos(a) * w(y), y, Math.sin(a) * w(y)], [Math.cos(b) * w(y2), y2, Math.sin(b) * w(y2)], 0.95, ['#8a6aff', '#5ad0ff', '#c04aff'][k], 4, 1.5)) } }
  for (const [y, r, h] of [[330, 24, 16], [350, 21, 10], [430, 14, 14]]) o.push(dress(new T.CylinderGeometry(r, r * 0.72, h, 30).translate(0, y, 0), '#20202e', 0, 0.6), dress(new T.CylinderGeometry(r + 0.4, r + 0.4, 2.6, 30).translate(0, y + h * 0.28, 0), '#e8d8ff', 4, 2.6), dress(new T.TorusGeometry(r + 0.8, 0.6, 6, 40).rotateX(Math.PI / 2).translate(0, y - h * 0.4, 0), '#ffffff', 6, 5))
  o.push(box(5, 460, 5, 0, 230, 0, '#2a2440', 0, 1), box(3, 120, 3, 0, 500, 0, '#d8c8ff', 4, 1.6), box(5, 5, 5, 0, 562, 0, '#ff1020', 4, 8))
  return join(o)
}
function wheelBig() { // the big wheel on the bay
  const o = [], R = 52, n = 48
  for (let i = 0; i < n; i++) { const a = (i / n) * 6.283, b = ((i + 1) / n) * 6.283, p = (r, t, z = 0) => [Math.cos(t) * r, Math.sin(t) * r, z]; for (const z of [-2, 2]) { o.push(bar(p(R, a, z), p(R, b, z), 0.6, i % 6 < 3 ? '#19e8ff' : '#ff3aa0', 4, 3.2)); if (i % 2 === 0) o.push(bar(p(3, a, z), p(R, a, z), 0.28, ['#19e8ff', '#7a5aff', '#ff3aa0', '#ffd02a'][(i / 2) % 4], 4, 2.2)) } if (i % 2 === 0) o.push(box(3, 3, 5, Math.cos(a) * (R + 3), Math.sin(a) * (R + 3), 0, i % 4 ? '#ffe2b0' : '#c8ecff', 4, 1.8)); for (const r of [18, 34]) o.push(bar(p(r, a, 2), p(r, b, 2), 0.35, r === 18 ? '#ffd02a' : '#7a5aff', 4, 2.6)) }
  return join(o)
}

/* ---------- the district ---------- */
const VIEW = 1150, CH = 320
export class City {
  constructor(sheet) {
    this.root = new T.Group(); this.sheet = sheet
    this.mats = { lit: lit({ side: T.DoubleSide }), facade: facade(sheet), sign: signMat(sheet), solid: lit() }
    this.road = shader({ vert: RIB_V, frag: ROAD_F, uniforms: roadUniforms, side: T.DoubleSide })
    this.rail = shader({ vert: RIB_V, frag: RAIL_F, uniforms: { uElev: roadUniforms.uElev }, side: T.DoubleSide })
    this.pad = shader({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, vert: 'varying vec2 vU;varying vec3 vW;void main(){vU=uv;vec4 w=instanceMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}', frag: 'varying vec2 vU;varying vec3 vW;void main(){float x=abs(vU.x-.5)*2.;float f=fract(vU.y*4.+x*.9-uTime*3.);float m=smoothstep(.0,.08,f)*smoothstep(.5,.4,f)*step(x,.94);float e=smoothstep(.9,.97,x)*step(x,1.);float d=length(vW-cameraPosition);gl_FragColor=vec4(mix(uB,vec3(1.),.25)*(m*2.8+e*2.4)*smoothstep(0.,.12,vU.y)*smoothstep(1.,.88,vU.y)*exp(-d*.004),1.);}' })
    this.tunnel = shader({ side: T.DoubleSide, vert: RIB_V, frag: 'varying vec2 vUv;varying vec3 vW,vN;void main(){float a=vUv.x,s=vUv.y;vec2 g=vec2(a*26.,s*.8);float t=smoothstep(.0,.09+fwidth(g.x),fract(g.x))*smoothstep(.0,.09+fwidth(g.y),fract(g.y));float hi=abs(a-.5);vec3 c=mix(vec3(.05,.05,.065),vec3(.11,.10,.11),smoothstep(.3,.42,hi))*mix(.6,1.,t);float p=mod(s,12.)-6.;float pool=.35+1.2*exp(-p*p/7.);c*=uLamp*pool*1.6;float bar=smoothstep(2.3,2.1,abs(p))*smoothstep(.022,.014,abs(hi-.17));c+=mix(uLamp,vec3(1.),.3)*bar*7.;float rn=smoothstep(.007+fwidth(a),.003,abs(hi-.40));c+=uA*rn*4.5;float rn2=smoothstep(.007+fwidth(a),.003,abs(hi-.375));c+=uB*rn2*3.*step(.4,fract(s*.02-uTime*1.2));float ar=smoothstep(.5,.3,abs(mod(s,48.)-24.));c+=uC*ar*3.5;gl_FragColor=vec4(fogged(c,vW),1.);}' })
    this.water = shader({ vert: 'varying vec3 vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}', frag: 'varying vec3 vW;void main(){vec3 v=normalize(vW-cameraPosition);float d=length(vW-cameraPosition);vec2 p=vW.xz*.09;float a=vn(p+uTime*.35)+.5*vn(p*2.7-uTime*.5),b=vn(p.yx*1.1+uTime*.3+7.)+.5*vn(p*3.1+uTime*.4);vec3 n=normalize(vec3((a-.75)*.34,1.,(b-.75)*.34));vec3 r=reflect(v,n);r.y=abs(r.y);vec3 c=vec3(.004,.008,.02)+skyGrad(r)*(.12+.8*pow(1.-abs(dot(v,n)),4.));float m=pow(max(dot(r,uMoon),0.),160.);c+=vec3(1.4,1.2,1.1)*m*2.;float col=floor(atan(v.x,-v.z)*60.);float sp=pow(vn(vec2(vW.x*.12+a*2.,vW.z*.12+b*2.)),5.);c+=neon(h1(col))*sp*2.6*step(.4,h1(col+7.))*smoothstep(1700.,150.,d);gl_FragColor=vec4(fogged(c,vW),1.);}' })
    this.dragonM = shader({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide, vert: 'attribute vec3 aC;varying vec3 vN,vW,vC;varying vec3 vP;void main(){vP=position;vC=aC;vec4 w=instanceMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(instanceMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}', frag: 'varying vec3 vN,vW,vC,vP;void main(){vec3 v=normalize(cameraPosition-vW);float f=pow(1.-abs(dot(normalize(vN),v)),1.6);float sc=smoothstep(.1,.0,abs(fract(vP.z*2.+abs(fract(atan(vP.y,vP.x)*3.2)-.5))-.5));float l=.7+.3*sin(vW.y*3.-uTime*9.);gl_FragColor=vec4(vC*(f*1.5+sc*.8+.05)*l,1.);}' })
  }
  clear() {
    this.root.traverse((o) => { if (o.isInstancedMesh) o.dispose(); if (o.geometry && !Object.values(GEO).includes(o.geometry)) o.geometry.dispose() })
    this.root.clear(); this.chunks = []; this.dragon = null; this.wheel = null; this.trains = []
  }
  build(track, theme, race) {
    furniture(); this.clear()
    const { root, mats } = this, rnd = seeded(race.seed * 13 + 5), half = track.half, end = track.len + 1200, street = theme.street, A = col(theme.a), B = col(theme.b), C = col(theme.c), hue = () => { const r = rnd(); return r < 0.4 ? A : r < 0.75 ? B : C }
    const zone = (s, type, pad = 0) => track.zones.some((z) => (!type || z.type === type) && s > z.a - pad && s < z.b + pad), o = {}
    const chunk = (s) => { const i = Math.max(0, Math.floor((s + 200) / CH)); return (this.chunks[i] ??= { s: i * CH - 200 + CH / 2, build: [], sign: [], items: {} }) }
    const put = (geo, s, x, y = 0, turn = 0, k = 1, x2 = {}) => { place(track, s, x, o); const list = (chunk(s).items[geo] ??= []); list.push({ m: mat4(o.x, o.y + y, o.z, -o.h + turn, k, x2.sy ?? k, x2.sz ?? k), aPaint: x2.paint ?? U.uLamp.value, aGlow: x2.glow ?? hue() }); return list.at(-1) }

    // Road, rails, tunnels, bridge.
    const W = street ? half + 24 : half + 1
    const add = (geo, mat, layer = 0) => { const m = new T.Mesh(geo, mat); m.frustumCulled = false; m.layers.set(layer); root.add(m); return m }
    add(ribbon(track, [-W, -half - 4, -half, 0, half, half + 4, W].filter((v, i, a) => !i || v > a[i - 1]).map((x) => [x, 0]), -160, end), this.road, 1).renderOrder = -2
    roadUniforms.uHalf.value = half; roadUniforms.uLen.value = track.len; roadUniforms.uElev.value = street ? 0 : 1
    const tz = track.zones.filter((z) => z.type === 'tunnel'); roadUniforms.uTunA.value.set(tz[0]?.a ?? -1e6, tz[0]?.b ?? -1e6, tz[1]?.a ?? -1e6, tz[1]?.b ?? -1e6)
    const rh = street ? 0.95 : 1.15
    for (const d of [-1, 1]) {
      add(ribbon(track, [[d * (half + 0.12), 0, 0], [d * (half + 0.12), rh, 1]], -160, end, (s) => { const k = curveAt(track, Math.max(0, s)); return [Math.max(0, Math.min(1, (-k * d - 0.0016) * 600)), d, 0] }), this.rail)
      if (!street) add(ribbon(track, [[d * (half + 1), -2.4, 0.1], [d * (half + 1), rh, 0.3]], -160, end, () => [0, d, 0]), this.rail)
    }
    if (!street) add(ribbon(track, [[-half - 1, -2.4, 0], [half + 1, -2.4, 0]], -160, end, () => [0, 0, 0]), this.rail)
    for (const z of tz) {
      const arc = []; for (let i = 0; i <= 26; i++) { const a = -0.16 + (Math.PI + 0.32) * (i / 26); arc.push([-Math.cos(a) * 11.4, Math.sin(a) * 11.4 * 0.86 + 0.4, i / 26]) }
      add(ribbon(track, arc, z.a, z.b), this.tunnel)
      put('portal', z.a, 0); put('portal', z.b, 0, 0, Math.PI)
    }

    // Overhead things.
    const over = (s) => zone(s, 'tunnel', 30)
    for (let s = 6; s < end; s += 36) if (!over(s)) for (const d of [-1, 1]) put('lamp', s + (d > 0 ? 18 : 0), d * (half + (street ? 0.9 : 0.6)), 0, d > 0 ? 0 : Math.PI, 1, { glow: d > 0 ? A : B })
    for (const z of track.zones) if (z.type === 'torii') for (let s = z.a; s < z.b; s += 15) put('torii', s, 0)
    put('torii', track.len, 0, 0, 0, 1.02)
    const sign = (s, x, y, w, h, d, turn, cell, fx, color, cell2) => { place(track, s, x, o); chunk(s).sign.push({ m: mat4(o.x, o.y + y, o.z, -o.h + turn, w, h, d), aUv: cell, aUv2: cell2 ?? cell, aFx: fx, aC: color }) }
    const any = (l) => l[Math.floor(rnd() * l.length)]
    if (theme.gantry) for (let s = 260; s < end; s += 520) if (!over(s)) { put('pylon', s, 0); for (const d of [-1, 1]) sign(s, d * 4.7, 8.5, 8.2, 2.05, 0.2, 0, any(cells.gantry), [0, 0.1, 1.15, 1], col('#0a2a18')) }
    if (theme.gates || street) for (let s = 330 + rnd() * 100; s < track.len; s += theme.gates ? 640 : 1150) if (!zone(s, null, 40)) { put('pylon', s, 0, 0, 0, 1, { sy: 0.9, glow: A }); sign(s, 0, 9.4, 16, 5, 0.5, 0, any(cells.gate), [0, 0.8, 1.6, 1], A) }
    if (theme.lanterns) for (let s = 90; s < end; s += theme.lanterns >= 1 ? 26 : 52) if (!zone(s, null, 14)) for (let i = 0; i <= 14; i++) { const u = i / 7 - 1; put('lantern', s, u * (half + 3.4), 6.6 + u * u * 2.3, 0, i % 7 === 0 ? 1.25 : 0.85) }

    // Buildings on both sides.
    const near = (s, x, w, d) => { // is this plot clear of the road where it bends?
      place(track, s, x, o); const bx = o.x, bz = o.z, i0 = Math.max(0, Math.floor(s / STEP) - 45), i1 = Math.min(track.n - 1, i0 + 90), r = Math.hypot(w, d) / 2 + half + 2.2
      for (let i = i0; i < i1; i += 2) if ((track.px[i] - bx) ** 2 + (track.pz[i] - bz) ** 2 < r * r) return false
      return true
    }
    const block = (s, x, w, d, h, turn = 0) => { place(track, s, x, o); const c = hue(), m = mat4(o.x, o.y, o.z, -o.h + turn); chunk(s).build.push({ m, aB: [w, d, h, rnd() + 0.001], aC: c }); return c }
    for (const side of [-1, 1]) {
      for (let s = -120; s < end;) {
        const front = 10 + rnd() * 13, mid = s + front / 2
        s += front + (rnd() < 0.12 ? 5 : 0.6)
        if (zone(mid, 'tunnel', 12) || zone(mid, 'bridge', 60)) continue
        const depth = 12 + rnd() * 6, gap = street ? 5 + rnd() * 0.6 : 7 + rnd() * 12, x = side * (half + gap + depth / 2)
        const h = (street ? 11 + rnd() ** 1.6 * 34 : 4 + rnd() * 26) * theme.tall
        if (!near(mid, x, depth, front)) continue
        const c = block(mid, x, depth, front, h), face = side * (half + gap)
        if (h > 20 && rnd() < 0.5) block(mid, x + side * 1.5, depth * 0.66, front * 0.66, h + 5 + rnd() * 12)
        else if (rnd() < 0.45) put('tank', mid, x + side * 2, h, rnd() * 6)
        // Signs: blades that stick out over the pavement, boards above the shops, video walls.
        const k = theme.signs
        if (street) {
          for (let n = 0; n < 3; n++) if (rnd() < k * 0.42) { const sh = 3.6 + rnd() * 5, sw = sh * 0.25, y = 5.6 + sh / 2 + rnd() * Math.max(1, Math.min(h, 26) - sh - 6); sign(mid + (rnd() - 0.5) * front * 0.9, face - side * (sw / 2 + 0.25), y, sw, sh, 0.32, 0, any(cells.v), [0, rnd(), 1.25 + rnd() * 0.6, 1], hue()) }
          if (rnd() < k * 0.5) { const w = Math.min(front * 0.8, 6 + rnd() * 5); sign(mid, face - side * 0.2, 5.5, w, w * 0.188, 0.3, -side * Math.PI / 2, any(cells.h), [0, rnd(), 1.5, 1], hue()) }
          if (rnd() < 0.1 + theme.crowd * 0.12) put('vend', mid + (rnd() - 0.5) * front * 0.7, face - side * 0.6, 0, side * -Math.PI / 2 + Math.PI, 1, { paint: hue() })
        }
        if (rnd() < theme.screens * (h > 14 ? 0.42 : 0.16)) { const w = 6 + rnd() * 6, asp = 0.72 + rnd() * 0.6, y = Math.min(h - 1, 8 + (w * asp) / 2 + rnd() * 9), i = Math.floor(rnd() * 6); sign(mid - front * 0.35, face - side * (street ? 0.6 : -1), Math.max(y, street ? 9 : 5), w, w * asp, 0.5, -side * 0.72, cells.screen[i], [1, rnd(), 1.4, asp], c, cells.screen[(i + 1 + Math.floor(rnd() * 5)) % 6]) }
      }
      // Taller rows behind.
      for (let s = -60; s < end; s += 26 + rnd() * 22) { const w = 16 + rnd() * 12, x = side * (half + 34 + rnd() * 16), h = (26 + rnd() ** 1.5 * 74) * theme.tall; if (!zone(s, 'tunnel', 20) && !zone(s, 'bridge', 120) && near(s, x, w, w)) { block(s, x, w, w, h, rnd() * 0.3); if (rnd() < theme.screens * 0.3 && h > 40) { const i = Math.floor(rnd() * 6), sw = 14 + rnd() * 8; sign(s - w * 0.52, x - side * w * 0.3, h * 0.62, sw, sw * 0.8, 0.6, -side * 0.35, cells.screen[i], [1, rnd(), 1.4, 0.8], hue(), cells.screen[(i + 2) % 6]) } } }
      for (let s = 0; s < end; s += 70 + rnd() * 70) { const w = 24 + rnd() * 18, x = side * (100 + rnd() * 120), h = (80 + rnd() * 130) * Math.min(1.25, theme.tall); if (!zone(s, 'bridge', 0) && near(s, x, w, w)) block(s, x, w, w, h, rnd()) }
      if (theme.crowd) for (let s = 0; s < track.len + 200; s += (2.4 + rnd() * 6) / theme.crowd) if (!zone(s, null, 6)) put('person', s, side * (half + 1.7 + rnd() * 2.6), 0, rnd() * 6, 0.94 + rnd() * 0.12)
      if (theme.trees) for (let s = 12 + side * 6; s < end; s += 24 / Math.min(1.2, theme.trees)) if (!zone(s, null, 6)) put('tree', s, side * (half + 2.6), 0, rnd() * 6, 0.95 + rnd() * 0.4)
    }

    // Railway bridges over the street, with trains.
    const railAt = (s) => { place(track, s, 0, o); const g = new T.Group(); g.position.set(o.x, o.y + 10.4, o.z); g.rotation.y = -o.h; const deck = [box(150, 1.1, 5.4, 0, 0, 0, '#1b2030', 0, 0.5)]; for (const d of [-1, 1]) { deck.push(box(150, 1.3, 0.2, 0, 1.1, d * 2.7, '#232a3e', 0, 0.8), box(150, 0.09, 0.06, 0, 0.62, d * 2.84, '#ffffff', 6, 4.2), box(150, 0.09, 0.06, 0, -0.4, d * 2.84, '#ffffff', 6, 3)); for (let i = -12; i <= 12; i++) deck.push(box(0.16, 1.7, 0.1, i * 6, 0.8, d * 2.8, '#2c3550')) } for (const x of [-half - 2.4, half + 2.4]) deck.push(box(1.2, 10.4, 2.4, x, -5.3, 0, '#1a1c28', 0, 0.4)); const dm = new T.Mesh(join(deck), lit({ uniforms: { ...mats.solid.uniforms, uGlow: { value: B }, uPaint: { value: A } } })); g.add(dm)
      const t = []; for (let c = 0; c < 6; c++) { const X = c * 19.4 - 48; t.push(box(18.8, 3, 2.9, X, 2.6, 0, '#9aa4b8', 0, 0.6), box(18.8, 0.3, 2.96, X, 1.6, 0, '#ffffff', 7, 1.8)); for (let w = 0; w < 6; w++) t.push(box(2.1, 1.05, 3, X - 7.6 + w * 3.05, 2.95, 0, '#fff0cc', 4, 2.1)) } t.push(box(0.1, 1.2, 2.2, -57.6, 2.8, 0, '#fffbe0', 4, 3)); const tm = new T.Mesh(join(t), lit({ uniforms: { ...mats.solid.uniforms, uGlow: { value: B }, uPaint: { value: B } } })); g.add(tm); this.trains.push({ m: tm, at: rnd() * 200, s }); for (const q of [dm, tm]) q.frustumCulled = false; root.add(g); g.userData.s = s; (this.big ??= []).push(g) }
    this.big = []
    if (theme.cross) for (let s = 560; s < track.len; s += 1250) railAt(s)
    // Suspension bridge.
    for (const z of track.zones.filter((q) => q.type === 'bridge')) {
      const parts = [], T1 = z.a + 380, T2 = z.b - 380, top = 62, P = (s, x, y) => { place(track, s, x, o); return [o.x, o.y + y, o.z] }
      for (const s of [T1, T2]) { for (const d of [-1, 1]) { parts.push(bar(P(s, d * (half + 3), -60), P(s, d * (half + 2.2), top), 2.6, '#c8d2e8', 0, 2.6)); parts.push(bar(P(s, d * (half + 1.4), 0), P(s, d * (half + 0.8), top), 0.22, '#ffffff', 6, 5)) } for (const y of [22, 42, 60]) parts.push(bar(P(s, -half - 3, y), P(s, half + 3, y), 2.2, '#c8d2e8', 0, 2.6), bar(P(s, -half - 2, y - 1.2), P(s, half + 2, y - 1.2), 0.25, '#ffffff', 7, 5)) }
      const hy = (s) => { if (s < T1) return top * ((s - z.a) / (T1 - z.a)) ** 1.7; if (s > T2) return top * ((z.b - s) / (z.b - T2)) ** 1.7; const u = ((s - T1) / (T2 - T1)) * 2 - 1; return 7 + (top - 7) * u * u }
      const rain = ['#ff2a50', '#ff8a1a', '#ffe22e', '#2eff8a', '#19c8ff', '#7a5aff', '#ff3ad0']
      for (const d of [-1, 1]) for (let s = z.a; s < z.b; s += 12) { const x = d * (half + 2.4), c = rain[Math.floor(((s - z.a) / (z.b - z.a)) * 21) % 7]; parts.push(bar(P(s, x, hy(s)), P(s + 12, x, hy(s + 12)), 0.5, c, 4, 3.4)); if (hy(s) > 4) parts.push(bar(P(s, x, 0), P(s, x, hy(s)), 0.1, c, 4, 1.3)) }
      const m = new T.Mesh(join(parts), lit({ uniforms: { ...mats.solid.uniforms, uGlow: { value: B }, uPaint: { value: col('#fff') } } })); m.frustumCulled = false; root.add(m); this.big.push(Object.assign(m, { userData: { s: (z.a + z.b) / 2, far: 2600 } }))
    }
    if (theme.water) { const w = new T.Mesh(new T.PlaneGeometry(14000, 14000).rotateX(-Math.PI / 2), this.water); place(track, track.len / 2, 0, o); w.position.set(o.x, -46, o.z); w.layers.set(1); root.add(w) }
    // Landmarks stand beside the road so you race towards them, then past them.
    const mark = (geo, s, x, k, spin) => { place(track, s, x, o); const m = new T.Mesh(geo, lit({ uniforms: { ...mats.solid.uniforms, uFog: { value: 0.0007 }, uGlow: { value: B }, uPaint: { value: A } } })); m.position.set(o.x, o.y - (spin ? -44 : 6), o.z); m.scale.setScalar(k); m.rotation.y = -o.h; m.frustumCulled = false; root.add(m); if (spin) { this.wheel = m; const st = new T.Mesh(join([bar([-22, -60, 5], [0, 0, 4], 1.6, '#c8d2e8', 0, 2), bar([22, -60, 5], [0, 0, 4], 1.6, '#c8d2e8', 0, 2), dress(new T.CylinderGeometry(4, 4, 6, 24).rotateX(Math.PI / 2), '#ffffff', 6, 4)]), m.material); st.position.copy(m.position); st.scale.copy(m.scale); st.rotation.copy(m.rotation); root.add(st) } }
    if (theme.landmark === 'tower') { mark(towerGeo(), track.len * 0.42, -120, 0.92); mark(towerGeo(), track.len + 900, 90, 1) }
    if (theme.landmark === 'skytree') { mark(skytreeGeo(), track.len * 0.55, 150, 0.8); mark(skytreeGeo(), track.len + 950, -130, 0.8) }
    if (theme.landmark === 'wheel') mark(wheelBig(), track.len * 0.3 - 330, 110, 1.1, true)
    if (race.dragon) this.makeDragon(theme)

    // Boost pads.
    if (track.pads.length) { const m = copies(new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), this.pad, track.pads.map((p) => { place(track, p.s, p.x, o); return { m: new T.Matrix4().compose(new T.Vector3(o.x, o.y + 0.05, o.z), new T.Quaternion().setFromEuler(new T.Euler(Math.atan(o.g), -o.h, 0, 'YXZ')), new T.Vector3(3.3, 1, 11)) } })); m.layers.set(1); root.add(m) }

    // Pack each chunk into a handful of draw calls.
    for (const c of this.chunks) if (c) {
      c.g = new T.Group(); root.add(c.g)
      if (c.build.length) c.g.add(copies(GEO.cube, mats.facade, c.build, { aB: 4, aC: 3 }))
      if (c.sign.length) c.g.add(copies(GEO.box, mats.sign, c.sign, { aUv: 4, aUv2: 4, aFx: 4, aC: 3 }))
      for (const [k, list] of Object.entries(c.items)) c.g.add(copies(GEO[k], mats.lit, list, { aPaint: 3, aGlow: 3 }))
    }
    this.track = track; this.theme = theme
  }
  makeDragon(theme) {
    const n = 90, seg = new T.CylinderGeometry(1, 1, 1.5, 14, 1, true).rotateX(Math.PI / 2), fin = new T.ConeGeometry(0.4, 1.5, 4).rotateX(-0.7).translate(0, 1.4, 0)
    const g = new T.BufferGeometry(), a = seg.toNonIndexed(), b = fin.toNonIndexed(); for (const k of ['position', 'normal']) g.setAttribute(k, new T.BufferAttribute(new Float32Array([...a.attributes[k].array, ...b.attributes[k].array]), 3))
    const A = col(theme.b, 1), B = col(theme.a, 1); this.dragon = copies(g, this.dragonM, Array.from({ length: n }, (_, i) => ({ m: new T.Matrix4(), aC: A.clone().lerp(B, i / n).multiplyScalar(1.6) })), { aC: 3 })
    const head = [dress(new T.ConeGeometry(1.5, 4.4, 8).rotateX(-Math.PI / 2).translate(0, 0, -2.2), '#ffc040', 4, 1.1), dress(new T.SphereGeometry(1.7, 12, 8), '#ff7a20', 4, 0.9)]
    for (const d of [-1, 1]) head.push(dress(new T.SphereGeometry(0.42, 10, 8).translate(d * 1.05, 0.95, -1.3), '#ffffff', 4, 9), bar([d * 0.8, 1.2, 0], [d * 2, 3.4, 3.2], 0.34, '#ffe08a', 4, 2.6), bar([d * 2, 3.4, 3.2], [d * 1.7, 5, 5], 0.22, '#ffe08a', 4, 2.6), bar([d * 1, -0.2, -3], [d * 3.6, 0.8, 1], 0.12, '#ff5a30', 4, 4), bar([d * 3.6, 0.8, 1], [d * 4.6, -0.6, 6], 0.1, '#ff5a30', 4, 4))
    head.push(bar([0, -1.2, -0.6], [0, -1.5, -3.8], 0.8, '#ff5a20', 4, 1.4))
    this.head = new T.Mesh(join(head), this.mats.solid); this.head.scale.setScalar(1.5); this.head.frustumCulled = false; this.root.add(this.dragon, this.head)
  }
  update(s, dt, t) {
    for (const c of this.chunks) if (c) c.g.visible = c.s > s - CH * 0.5 - 170 && c.s < s + VIEW
    for (const b of this.big) b.visible = Math.abs(b.userData.s - s) < (b.userData.far ?? VIEW)
    for (const q of this.trains) { q.at = (q.at + dt * 26) % 330; q.m.position.x = 165 - q.at }
    if (this.wheel) this.wheel.rotation.z = t * 0.06
    if (this.dragon) {
      const p = new T.Vector3(), q = new T.Vector3(), o = {}, m = new T.Matrix4(), up = new T.Vector3(0, 1, 0), at = (i, v) => { const S = s + 128 - i * 1.7 + Math.sin(t * 0.3) * 26; place(this.track, Math.max(0, S), Math.sin(S * 0.045 - t * 1.1) * 11, o); return v.set(o.x, o.y + 17 + Math.sin(S * 0.062 - t * 1.6) * 5.5, o.z) }
      for (let i = 0; i < this.dragon.count; i++) { at(i, p); at(i - 1, q); m.lookAt(p, q, up); const r = 1.75 * Math.min(1, (i + 6) / 14) * (1 - (i / this.dragon.count) ** 2 * 0.86); m.scale(new T.Vector3(r, r, 1.2)); m.setPosition(p); this.dragon.setMatrixAt(i, m) }
      this.dragon.instanceMatrix.needsUpdate = true; at(-2, p); at(-3.5, q); this.head.position.copy(p); this.head.lookAt(q.multiplyScalar(-1).add(p).add(p))
    }
  }
}
