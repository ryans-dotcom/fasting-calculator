// Procedural Tokyo: warped street grid, zoned buildings, neon, trees and traffic.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { U, shared, GOUT, GZERO } from './env.js';
import { WEST, EAST, ODAIBA, isLand } from './network.js';
import { clamp, lerp, smooth, hash, rng, canvas, canvasTex, setMat, mat, Baker, BOX, JP } from './util.js';

export const PITCH = 92, ROAD = 15, BIG = 26;       // block pitch, street width, avenue width
export const warpX = z => 46 * Math.sin(z * .0021 + .6) + 18 * Math.sin(z * .0062);
export const warpZ = x => 46 * Math.sin(x * .0019 + 1.7) + 16 * Math.sin(x * .0058 + 2.);
export function toWorld(u, v) { let x = u, z = v; for (let i = 0; i < 6; i++) { x = u - warpX(z); z = v - warpZ(x); } return [x, z]; }
const isBig = k => ((k % 4) + 4) % 4 === 0;

// x, z, rx, rz, kind (1 park, 2 palace with moat)
export const PARKS = [
  [-1815, 470, 165, 190, 1], [-1215, 375, 215, 120, 1], [-70, -30, 345, 300, 2], [455, -1150, 88, 190, 1],
  [325, 1165, 82, 130, 1], [-75, 1130, 130, 135, 1], [1560, 1995, 260, 70, 1], [-850, -1130, 130, 90, 1],
];
const inPark = (x, z, pad = 0) => PARKS.some(p => ((x - p[0]) / (p[2] + pad)) ** 2 + ((z - p[1]) / (p[3] + pad)) ** 2 < 1);

// skyline: x, z, radius, height
const CORE = [[-1960, -190, 250, 190], [-1500, -330, 150, 75], [-1330, 1070, 210, 135], [-850, -1470, 200, 125], [330, -60, 60, 130], [620, -60, 150, 140], [470, 600, 130, 165], [-240, 690, 170, 170], [-250, 1990, 200, 125], [-560, 430, 150, 115], [800, -620, 120, 60], [1760, 900, 230, 120], [1430, 1840, 220, 70], [-120, 420, 160, 85], [260, 480, 140, 110], [-180, -820, 160, 65], [560, -1250, 100, 50], [-700, 1700, 150, 65]];
const LOW = [[1050, -950, 260], [-2150, 1050, 420], [150, -1450, 300], [-2200, -330, 350], [900, 350, 160], [-500, -1300, 220]];

const FACADE_PARS = `
varying vec3 vL; varying vec3 vN2; varying vec3 vDim; varying vec4 vInfo; varying vec3 vWp;
uniform float uNight,uTime,uLate,uSnow,uWet;
float hh(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float bx(float x,float a,float b,float w){return smoothstep(a-w,a+w,x)*(1.-smoothstep(b-w,b+w,x));}
`;

function buildingMaterial() {
  const m = new THREE.MeshStandardMaterial({ color: '#fff', roughness: .85, metalness: 0 });
  m.onBeforeCompile = s => {
    shared(s);
    s.vertexShader = `attribute vec4 aInfo; varying vec3 vL; varying vec3 vN2; varying vec3 vDim; varying vec4 vInfo; varying vec3 vWp;\n` + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      vDim=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz)); vL=position*vDim; vN2=normal; vInfo=aInfo; vWp=(instanceMatrix*vec4(position,1.)).xyz;`);
    s.fragmentShader = FACADE_PARS + s.fragmentShader
      .replace('#include <color_fragment>', `#include <color_fragment>
      vec3 glow=vec3(0.); float gloss=.86, metal=0.;
      float seed=vInfo.x, sty=vInfo.y, base=vInfo.z;
      if(abs(vN2.y)<.5){
        bool side=abs(vN2.x)>.5; float W=side?vDim.z:vDim.x; float u=(side?vL.z*sign(vN2.x):vL.x*-sign(vN2.z))+W*.5; float v=vL.y+vDim.y*.5+base;
        float fh=sty<1.5?3.9:3.1, cw=sty<.5?1.55:(sty<1.5?3.2:(sty<2.5?3.6:2.6));
        cw*=.72+.75*hh(vec3(seed*7.,3.,2.)); cw=W/max(1.,floor(W/cw)); vec2 g=vec2(u/cw,v/fh), id=floor(g), f=fract(g); vec2 fw=fwidth(g);
        vec2 lo,hi; if(sty<.5){lo=vec2(.045,.05);hi=vec2(.955,.93);} else if(sty<1.5){lo=vec2(.05,.34);hi=vec2(.95,.86);} else if(sty<2.5){lo=vec2(.14,.10);hi=vec2(.86,.80);} else {lo=vec2(.20,.28);hi=vec2(.80,.80);} if(sty>.5){ float q=hh(vec3(seed*5.,1.,9.)); if(q<.3){lo.x=.30;hi.x=.70;lo.y=.12;} else if(q<.55&&sty<2.5){lo.x=.0;hi.x=1.;} }
        float win=bx(f.x,lo.x,hi.x,fw.x*.6)*bx(f.y,lo.y,hi.y,fw.y*.6); float cov=(hi.x-lo.x)*(hi.y-lo.y);
        float far=smoothstep(.35,1.1,max(fw.x,fw.y)); win=mix(win,cov,far);
        float r=hh(vec3(id,seed*91.)), r2=hh(vec3(id.yx,seed*37.+5.)), fr=hh(vec3(id.y,seed*17.,3.)), bay=hh(vec3(floor(id.x/4.),id.y,seed*7.));
        float occ=sty<1.5?mix(.56,.26,uLate):mix(.44,.30,uLate); float on=sty<1.5?step(.34+.4*uLate,bay)*step(r,.88)*step(.12,fr):step(r,occ);
        on=mix(on,occ,smoothstep(.55,1.6,max(fw.x,fw.y)));
        vec3 lc=sty<1.5?mix(vec3(1.,.93,.80),vec3(.80,.92,1.),step(.62,hh(vec3(seed,2.,fr)))):mix(vec3(1.,.70,.38),vec3(1.,.88,.68),r2); if(r2>.965)lc=vec3(.45,.65,1.); 
        float grad=mix(.42+.75*smoothstep(.1,.85,f.y),.8,far); float mull=sty<1.5?1.:1.-.45*bx(f.x,.485,.515,fw.x); 
        glow=lc*on*win*grad*mull*uNight*(sty<1.5?.80:.86)*(.18+1.0*r2*r2+.15*fr); { float bl=step(.62,hh(vec3(id*1.7,seed*5.))); float dp=fract(r*17.); glow*=mix(1.,mix(.30,.62+.38*step(.5,fract(f.y*22.)),1.-far)*step(1.-dp,f.y)+step(f.y,1.-dp),bl*(1.-far)); float ob=hh(vec3(floor(g*vec2(7.,3.)),seed)); glow*=1.-.45*step(f.y,.42)*step(.5,ob)*(1.-far); }
        // spandrels, balconies, panel joints
        vec3 wall=diffuseColor.rgb; float n=hh(floor(vWp*vec3(.6,1.7,.6))); wall*=.94+.08*n;
        if(sty>1.5&&sty<2.5){ float rail=bx(f.y,.0,.30,fw.y); wall=mix(wall,wall*mix(.62,1.12,step(.5,hh(vec3(seed,9.,1.)))),rail*(1.-far)); wall*=1.-.35*bx(f.y,.80,1.,fw.y)*(1.-far); win*=mix(1.-rail*.85,.8,far);}
        else wall*=1.-.22*(1.-far)*max(bx(f.y,.0,.035,fw.y),(sty<.5?.6:.0)*bx(f.x,.0,.045,fw.x));
        float stain=smoothstep(vDim.y+base,vDim.y*.4+base,v); wall*=.90+.1*stain;
        vec3 glass=sty<.5?mix(vec3(.10,.17,.23),vec3(.16,.24,.26),hh(vec3(seed,4.,4.))):vec3(.09,.11,.14); glass*=.75+.5*r;
        diffuseColor.rgb=mix(wall,glass,win); gloss=mix(.86,.05+.09*r,win*(1.-far*.4)); surfK=1.-win*.93; metal=win*(sty<1.5?.72:.45);
        // street level: shopfronts
        if(v<4.4&&sty>.5){ float k=floor(u/6.5); vec3 q=vec3(hh(vec3(k,seed*13.,1.)),hh(vec3(k,seed*13.,2.)),hh(vec3(k,seed*13.,3.))); float fs=fract(u/6.5);
          float sh=bx(fs,.05,.95,.01)*bx(v,.35,2.9,.03), bd=bx(fs,.02,.98,.01)*bx(v,3.05,4.1,.03); vec3 hue=clamp(abs(fract(q.y+vec3(0.,.33,.67))*6.-3.)-1.,0.,1.);
          float open=step(q.x,.78-.3*uLate); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.13),sh); diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.85),hue,.75),bd);
          glow=vec3(1.,.86,.62)*sh*open*(.75+.5*hh(floor(vec3(u*2.2,v*2.2,seed*3.))))*uNight*1.25+mix(vec3(1.),hue,.8)*bd*open*uNight*1.15; }
        // crown light on tall towers
        if(vDim.y>95.&&v>vDim.y+base-2.2&&hh(vec3(seed,8.,8.))>.45) glow+=mix(vec3(.45,.75,1.),vec3(1.,.55,.75),step(.5,hh(vec3(seed,6.,6.))))*uNight*1.6;
      } else { // roofs
        vec2 q=vL.xz; float e=min(vDim.x*.5-abs(q.x),vDim.z*.5-abs(q.y)); float n=hh(vec3(floor(q*.7),seed)); vec3 rf=mix(vec3(.30,.31,.33),vec3(.25,.36,.33),step(.72,hh(vec3(seed,1.,7.)))); 
        rf*=.88+.2*n; rf=mix(rf,vec3(.55,.55,.54),1.-smoothstep(.35,.5,e)); diffuseColor.rgb=mix(rf,vec3(.86,.89,.95),uSnow*.9); gloss=mix(.92,.35,uWet); }
      glow*=1.-.0*uWet;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=gloss;')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor=metal;')
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=glow;');
  };
  m.userData.surf = ['tile', false, .9]; return m;
}

function groundMaterial(net) {
  const m = new THREE.MeshStandardMaterial({ color: '#fff', roughness: .95 });
  const tr = []; // trenches where the metro dives below street level
  for (const l of net.links) if (l.opt.depth !== undefined) { const n = l.centre.length, ok = i => l.ys[i] < 1.2 && l.ys[i] > -5.9; let a = -1; for (let i = 0; i <= n; i++) { if (i < n && ok(i)) { if (a < 0) a = i; } else if (a >= 0) { tr.push(new THREE.Vector4(...l.centre[a], ...l.centre[i - 1])); a = -1; } } }
  while (tr.length < 4) tr.push(new THREE.Vector4(9e4, 9e4, 9e4 + 1, 9e4));
  m.onBeforeCompile = s => {
    shared(s); s.uniforms.uTr = { value: tr.slice(0, 4) }; s.uniforms.uPk = { value: PARKS.map(p => new THREE.Vector4(p[0], p[1], p[2], p[3])) };
    s.vertexShader = 'varying vec3 vWp;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvWp=(modelMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader = `varying vec3 vWp; uniform float uNight,uTime,uWet,uSnow; uniform vec4 uTr[4]; uniform vec4 uPk[${PARKS.length}];
      float hh(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
      float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
      float bx(float x,float a,float b,float w){return smoothstep(a-w,a+w,x)*(1.-smoothstep(b-w,b+w,x));}
    ` + s.fragmentShader.replace('#include <color_fragment>', `
      for(int i=0;i<4;i++){ vec2 a=uTr[i].xy,b=uTr[i].zw,p=vWp.xz-a,q=b-a; float t=dot(p,q)/dot(q,q); if(t>0.&&t<1.&&abs(p.x*q.y-p.y*q.x)/length(q)<5.25) discard; }
      float X=vWp.x,Z=vWp.z; vec2 g=vec2(X+46.*sin(Z*.0021+.6)+18.*sin(Z*.0062),Z+46.*sin(X*.0019+1.7)+16.*sin(X*.0058+2.))/${PITCH.toFixed(1)};
      vec2 id=floor(g+.5), f=(g-id)*${PITCH.toFixed(1)}; float px=length(fwidth(vWp.xz))*.6;
      vec2 big=step(abs(mod(id,4.)),vec2(.5)); vec2 hw=mix(vec2(${(ROAD / 2).toFixed(1)}),vec2(${(BIG / 2).toFixed(1)}),big); vec2 cw=hw-2.6; // carriageway
      vec2 r=1.-smoothstep(cw-px,cw+px,abs(f)); float road=max(r.x,r.y), walk=max(1.-smoothstep(hw.x-px,hw.x+px,abs(f.x)),1.-smoothstep(hw.y-px,hw.y+px,abs(f.y)));
      float n=vn(vWp.xz*.35), n2=vn(vWp.xz*2.3); float park=0.,moat=0.,path=0.;
      for(int i=0;i<${PARKS.length};i++){ vec2 q=(vWp.xz-uPk[i].xy)/uPk[i].zw; float d=length(q); float a=atan(q.y,q.x); d*=1.+.05*sin(a*5.+float(i)); if(d<1.){ park=1.; path=max(path,1.-smoothstep(1.2,2.2,abs(length(vWp.xz-uPk[i].xy)-uPk[i].z*.55+sin(a*4.)*14.))); if(i==2&&d>.80&&d<.93) moat=1.; } }
      vec3 c=mix(vec3(.34,.34,.35),vec3(.42,.41,.40),n); c=mix(c,mix(vec3(.50,.49,.47),vec3(.44),step(.5,hh(floor(vWp.xz/1.2)))),walk);
      vec3 as=vec3(.115,.118,.128)*(.85+.25*n+.1*n2); c=mix(c,as,road);
      float both=r.x*r.y; vec2 af=abs(f); float mk=0.; float fade=exp(-px*2.2);
      // lane dashes, edge lines
      vec2 al=f.yx; mk=max(mk,(1.-both)*(r.x*(1.-r.y))*mix(step(.5,fract(al.x/9.)),1.,big.x)*(1.-smoothstep(.09,.09+px,af.x)));
      mk=max(mk,(1.-r.x)*r.y*mix(step(.5,fract(al.y/9.)),1.,big.y)*(1.-smoothstep(.09,.09+px,af.y)));
      mk=max(mk,(1.-r.y)*r.x*big.x*step(.55,fract(al.x/8.))*(1.-smoothstep(.08,.08+px,abs(af.x-5.2)))); mk=max(mk,(1.-r.x)*r.y*big.y*step(.55,fract(al.y/8.))*(1.-smoothstep(.08,.08+px,abs(af.y-5.2))));
      // zebra crossings
      mk=max(mk,r.x*bx(af.y,cw.y+1.2,cw.y+4.6,px)*step(.5,fract(f.x/1.3))); mk=max(mk,r.y*bx(af.x,cw.x+1.2,cw.x+4.6,px)*step(.5,fract(f.y/1.3)));
      // the great scramble outside Shibuya station
      { vec2 q=vWp.xz-vec2(-1360.,985.); q=mat2(.93,-.36,.36,.93)*q; float R=max(abs(q.x),abs(q.y)); if(R<34.){ c=mix(as,c,smoothstep(33.,34.,R)); road=1.; mk=0.; float dg=step(abs(abs(q.x)-abs(q.y)),3.4)*step(.5,fract((q.x+q.y*sign(q.x*q.y)*-1.)/1.9)); float ed=step(23.,R)*step(R,29.)*step(.5,fract((abs(q.x)>abs(q.y)?q.y:q.x)/1.5)); mk=max(dg*step(R,23.),ed); } }
      c=mix(c,vec3(.72),mk*.82*fade*(1.-park)*mix(1.,.3,uSnow));
      vec3 gr=mix(vec3(.13,.21,.09),vec3(.20,.27,.11),n)*(.8+.4*n2); gr=mix(gr,vec3(.46,.40,.32),path); 
      c=mix(c,gr,park); c=mix(c,vec3(.035,.07,.075),moat);
      float sn=uSnow*(1.-road*.75*(1.-park))*(1.-moat)*smoothstep(.18,.5,n+.25); c=mix(c,vec3(.80,.84,.92),sn);
      diffuseColor.rgb=c;
      // sodium and LED pools under the street lamps, plus the general glow of shop-lined streets
      float sp=31.; vec2 lx=vec2(abs(af.x-hw.x+1.),abs(fract(f.y/sp+.5)-.5)*sp), ly=vec2(abs(af.y-hw.y+1.),abs(fract(f.x/sp+.5)-.5)*sp);
      float pool=exp(-dot(lx,lx)*.012)+exp(-dot(ly,ly)*.012); vec3 lampc=mix(vec3(1.,.66,.34),vec3(.95,.90,.80),step(.5,hh(id+7.)));
      vec3 glow=lampc*pool*.42*(1.-park*.8)*(c+.05)*2.4; vec3 neon=mix(vec3(1.,.74,.52),.5+.5*cos(6.28*(vn(vWp.xz*.05)*1.4+vec3(0.,.33,.67))),.28+.3*uWet);
      glow+=neon*walk*.075*(1.-park)*(.4+vn(vWp.xz*.02)); float pud=smoothstep(.45,.62,n)*uWet;
      glow+=neon*road*uWet*(.10+.5*pud)*pow(vn(vec2(X*.9+Z*.2,Z*.06+X*.02)),2.)*1.3*(.12+.88*pow(1.-abs(normalize(cameraPosition-vWp).y),2.)); glow*=uNight; surfK=(1.-moat)*(1.-uWet*road*.75)*mix(1.,.5,uSnow);`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(mix(.95,mix(.42,.06,pud),uWet*(1.-park)),.06,moat);')
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=glow;');
  };
  m.userData.surf = ['asphalt', false, 1]; return m;
}

function waterMesh() {
  const m = new THREE.MeshStandardMaterial({ color: '#0d2733', roughness: .08, metalness: .55 });
  m.onBeforeCompile = s => {
    shared(s); s.vertexShader = 'varying vec3 vWp;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvWp=(modelMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader = `varying vec3 vWp; uniform float uTime,uNight;
      float hh(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
      float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
      float wv(vec2 p){return vn(p*.09+uTime*.22)+.55*vn(p*.23-uTime*.31)+.25*vn(p*.7+uTime*.6);}
      ` + s.fragmentShader.replace('#include <normal_fragment_maps>', `
      float dst=length(vFogW); float amp=1.1/(1.+dst*.004); vec2 e=vec2(.6,0.); float w0=wv(vWp.xz); vec3 wn=normalize(vec3((w0-wv(vWp.xz+e.xy))*amp,1.,(w0-wv(vWp.xz+e.yx))*amp)); normal=normalize((viewMatrix*vec4(wn,0.)).xyz);`)
      .replace('#include <emissivemap_fragment>', `
      // smeared city lights and a sun road on the water
      vec3 vd=normalize(vFogW); float st=vn(vec2(dot(vWp.xz,vec2(vd.z,-vd.x))*.10,dot(vWp.xz,vd.xz)*.012+uTime*.05)); st=pow(st,5.)*(.5+vn(vWp.xz*.6+uTime*.5))*pow(1.-abs(vd.y),3.);
      vec3 nc=.55+.45*cos(6.28*(vn(vec2(dot(vWp.xz,vec2(vd.z,-vd.x))*.03,2.))+vec3(0.,.3,.62))); totalEmissiveRadiance+=mix(vec3(1.,.75,.5),nc,.45)*st*uNight*.95;
      float gl=pow(max(dot(normalize(vd.xz),normalize(uSunDir.xz)),0.),26.); totalEmissiveRadiance+=uWarm*gl*smoothstep(1.05,1.5,wv(vWp.xz*2.))*1.5*(1.-uNight);`);
  };
  const w = new THREE.Mesh(new THREE.PlaneGeometry(14000, 14000).rotateX(-Math.PI / 2).translate(1000, -2.6, 0), m); m.userData.surf = ['asphalt', false, 0]; w.receiveShadow = false; return w;
}

// ---------- neon -------------
const VS = ['居酒屋', 'カラオケ', 'ラーメン', '焼肉', '寿司', '喫茶', '薬', 'ホテル', '本', '酒場', 'ゲーム', '銭湯', '麺処', '写真館', '牛丼', '天ぷら', '時計', '歯科', '質', 'バー月', '占い', '餃子', '珈琲', '花屋', '眼鏡', 'おでん', '純喫茶', 'ビリヤード', '整体', '英会話', '電気', '猫カフェ'];
const HS = ['夜空ビール', 'まるねこ電機', 'TOKYO RADIO', '銀河交通', 'さくら銀行', '月光堂', 'ハナビ', 'ひかり製菓', 'NEKO COLA', '深夜食堂', 'うみかぜ', '日の出証券', 'PIKA PIKA', '未来生命', 'ORIZURU', '終電で帰ろう'];
const PAL = [['#e8112d', '#fff'], ['#ffd21f', '#c4000f'], ['#0b57d0', '#fff'], ['#fff', '#d3002b'], ['#101018', '#ff3d8b'], ['#0a7d4b', '#fff'], ['#101018', '#39e6ff'], ['#ff6a13', '#fff'], ['#fff', '#12307a'], ['#101018', '#ffe45c'], ['#7a1fa2', '#ffe'], ['#101018', '#ff6b4a']];
function vAtlas() {
  return canvasTex(2048, 1024, c => {
    c.textAlign = 'center'; c.textBaseline = 'middle';
    for (let i = 0; i < 32; i++) {
      const x = (i % 16) * 128, y = (i / 16 | 0) * 512, [bg, fg] = PAL[(i * 7) % PAL.length], t = [...VS[i]];
      c.fillStyle = bg; c.fillRect(x, y, 128, 512); c.strokeStyle = fg; c.lineWidth = 5; c.strokeRect(x + 7, y + 7, 114, 498);
      const s = Math.min(104, 470 / t.length); c.font = `900 ${s}px ${JP}`; c.fillStyle = fg; if (bg === '#101018') { c.shadowColor = fg; c.shadowBlur = 14; }
      t.forEach((ch, k) => { const cy = y + 256 + (k - (t.length - 1) / 2) * Math.min(s * 1.1, 480 / t.length); if (ch === 'ー') { c.save(); c.translate(x + 64, cy); c.rotate(Math.PI / 2); c.fillText(ch, 0, 0); c.restore(); } else c.fillText(ch, x + 64, cy); }); c.shadowBlur = 0;
    }
  });
}
function hAtlas() {
  return canvasTex(2048, 1024, c => {
    c.textAlign = 'center'; c.textBaseline = 'middle'; const r = rng(5);
    for (let i = 0; i < 16; i++) {
      const x = (i % 4) * 512, y = (i / 4 | 0) * 256, [bg, fg] = PAL[(i * 5 + 3) % PAL.length]; c.save(); c.beginPath(); c.rect(x, y, 512, 256); c.clip();
      const g = c.createLinearGradient(x, y, x + 512, y + 256); g.addColorStop(0, bg); g.addColorStop(1, bg === '#101018' ? '#2a1640' : bg); c.fillStyle = g; c.fillRect(x, y, 512, 256);
      c.globalAlpha = .16; c.fillStyle = fg; const k = i % 4;
      if (k === 0) for (let a = 0; a < 18; a++) { c.beginPath(); c.moveTo(x + 256, y + 270); c.arc(x + 256, y + 270, 420, Math.PI + a * Math.PI / 9, Math.PI + (a + .5) * Math.PI / 9); c.fill(); }
      if (k === 1) for (let a = 0; a < 26; a++) { c.beginPath(); c.arc(x + r() * 512, y + r() * 256, 8 + r() * 34, 0, 7); c.fill(); }
      if (k === 2) for (let a = 0; a < 7; a++) for (let b = 0; b < 12; b++) { c.lineWidth = 5; c.strokeStyle = fg; for (let q = 1; q < 4; q++) { c.beginPath(); c.arc(x + b * 48 + (a % 2) * 24, y + a * 44 + 20, q * 8, Math.PI, 0); c.stroke(); } }
      if (k === 3) { c.beginPath(); c.arc(x + 420, y + 120, 130, 0, 7); c.fill(); }
      c.globalAlpha = 1; c.fillStyle = fg; const t = HS[i]; let s = 118; c.font = `900 ${s}px ${JP}`; const w = c.measureText(t).width; s = Math.min(118, 118 * 450 / w); c.font = `900 ${s}px ${JP}`; if (bg === '#101018') { c.shadowColor = fg; c.shadowBlur = 22; } c.fillText(t, x + 256, y + 132); c.restore();
    }
  });
}
function signMaterial(map, nx, ny) {
  const m = new THREE.MeshStandardMaterial({ map, roughness: .5 });
  m.onBeforeCompile = s => { shared(s);
    s.vertexShader = 'attribute vec2 aCell; varying float vF; varying vec3 vN3;\n' + s.vertexShader.replace('#include <uv_vertex>', `#include <uv_vertex>\n vMapUv=(uv+vec2(mod(aCell.x,${nx}.),${ny - 1}.-floor(aCell.x/${nx}.)))/vec2(${nx}.,${ny}.); vF=aCell.y; vN3=normal;`);
    s.fragmentShader = 'uniform float uNight,uTime; varying float vF; varying vec3 vN3;\n' + s.fragmentShader.replace('#include <emissivemap_fragment>', `
      if(abs(vN3.z)<.5) diffuseColor.rgb=vec3(.12); else { float fl=1.; if(vF>.93) fl=.55+.45*step(.35,fract(sin(floor(uTime*13.+vF*50.))*43758.5)); if(vF<.12) fl=.6+.4*sin(uTime*3.+vF*200.); totalEmissiveRadiance+=diffuseColor.rgb*(uNight*1.15*fl+.06); }`); };
  return m;
}

// ---------- world mask: 0 free, 1 water, 2 park, 3 landmark, 4 trench -------
export class Mask {
  constructor(reserved, net) {
    this.o = -3600; this.c = 12; this.n = 600; this.d = new Uint8Array(this.n * this.n);
    for (let j = 0; j < this.n; j++) for (let i = 0; i < this.n; i++) { const x = this.o + i * 12 + 6, z = this.o + j * 12 + 6; let v = 0; if (!isLand(x, z)) v = 1; else if (inPark(x, z)) v = 2; for (const r of reserved) if ((x - r[0]) ** 2 + (z - r[1]) ** 2 < (r[2] + 6) ** 2) v = 3; this.d[j * this.n + i] = v; }
    for (const l of net.links) if (l.opt.depth !== undefined) l.centre.forEach((p, i) => { if (l.ys[i] < 3 && l.ys[i] > -5.9) this.d[this.idx(p[0], p[1])] = 4; });
  }
  idx(x, z) { return clamp(Math.floor((z - this.o) / 12), 0, this.n - 1) * this.n + clamp(Math.floor((x - this.o) / 12), 0, this.n - 1); }
  at(x, z) { return this.d[this.idx(x, z)]; }
}

const CONC = m => (m.userData.surf = ['concrete', false, 1], m);
export function buildCity(scene, net, reserved, q) {
  const city = { mats: {} }, group = new THREE.Group(); scene.add(group);
  // ---- land
  const gm = groundMaterial(net), quay = CONC(new THREE.MeshStandardMaterial({ color: '#77746e', roughness: .9, side: THREE.DoubleSide }));
  for (const P of [WEST, EAST, ODAIBA]) {
    const sh = new THREE.Shape(P.map(p => new THREE.Vector2(p[0], -p[1]))), g = new THREE.ShapeGeometry(sh).rotateX(-Math.PI / 2), m = new THREE.Mesh(g, gm); m.receiveShadow = true; group.add(m);
    const b = new Baker(); P.forEach((p, i) => { const r = P[(i + 1) % P.length]; b.quad(new THREE.Vector3(p[0], -4, p[1]), new THREE.Vector3(r[0], -4, r[1]), new THREE.Vector3(r[0], .5, r[1]), new THREE.Vector3(p[0], .5, p[1]), '#888'); }); group.add(new THREE.Mesh(b.geometry(), quay));
  }
  city.water = waterMesh(); group.add(city.water);
  const mask = city.mask = new Mask(reserved, net);

  // ---- buildings
  const B = [], roofs = [], signsV = [], signsH = [], trees = [], lamps = [], red = [], gables = [];
  const TINT = ['#f3f1ec', '#ecebe8', '#e4e7ea', '#f0e9dc', '#cfd6da', '#d7c8b2', '#d9d2c5', '#c8c6c2', '#b9b2a6', '#a99a8a', '#e6e2da', '#8f8f94', '#b7a08c', '#9c7a66', '#c9bda8', '#787d86', '#dcd6cf', '#a8b0b5'];
  const add = (x, z, ry, w, h, d, sty, seed, base, tint) => B.push({ x, z, ry, w, h, d, sty, seed, base, tint });
  const R = 2750;
  for (let i = -38; i <= 38; i++) for (let j = -38; j <= 38; j++) {
    const u0 = i * PITCH + (isBig(i) ? BIG : ROAD) / 2, u1 = (i + 1) * PITCH - (isBig(i + 1) ? BIG : ROAD) / 2, v0 = j * PITCH + (isBig(j) ? BIG : ROAD) / 2, v1 = (j + 1) * PITCH - (isBig(j + 1) ? BIG : ROAD) / 2;
    const [cx, cz] = toWorld((u0 + u1) / 2, (v0 + v1) / 2), rr = Math.hypot(cx + 100, cz - 50); if (rr > R + 350) continue;
    const r = rng(i * 7919 + j * 104729 + 11);
    let dens = 0; for (const c of CORE) { const d = Math.hypot(cx - c[0], cz - c[1]) / c[2]; dens = Math.max(dens, c[3] * Math.exp(-d * d * 1.1)); }
    let low = 0; for (const c of LOW) low = Math.max(low, 1 - smooth(c[2] * .6, c[2], Math.hypot(cx - c[0], cz - c[1])));
    const near = net.trackDist(cx, cz, 130), out = rr > 2350;
    let nu = dens > 70 ? 2 : out ? 2 : low > .5 ? 4 : 3, nv = dens > 70 ? (r() < .5 ? 1 : 2) : out ? 2 : low > .5 ? 4 : (r() < .5 ? 2 : 3);
    if (dens > 120 && r() < .4) nu = nv = 1;
    const du = (u1 - u0) / nu, dv = (v1 - v0) / nv;
    const lot = (uu, vv, lu, lv, depth, a, b) => {
      const [x, z] = toWorld(uu, vv); let w = lu - .8 - r() * 1.6, d = lv - .8 - r() * 1.6; const seed = r(), hr = r(), need = () => Math.hypot(w, d) * .5 + 7.2;
      let td = net.trackDist(x, z, 60), bad = mask.at(x, z) || mask.at(x + w * .4, z + d * .4) || mask.at(x - w * .4, z - d * .4) || mask.at(x + w * .4, z - d * .4) || mask.at(x - w * .4, z + d * .4) || td < need();
      if (bad) { if (depth < 2 && Math.max(lu, lv) > 13) { const su = lu > 13 ? 2 : 1, sv = lv > 13 ? 2 : 1; for (let p = 0; p < su; p++) for (let q = 0; q < sv; q++) lot(uu + (p - (su - 1) / 2) * lu / su, vv + (q - (sv - 1) / 2) * lv / sv, lu / su, lv / sv, depth + 1, a, b); return; }
        if (mask.at(x, z)) return; let tries = 0; while (td < need() && tries++ < 4) { w *= .8; d *= .8; } if (td < need() || w < 5 || d < 5) { if (td > 11 && r() < .45) trees.push([x, z, .8 + r() * .5]); return; } }
      const ry = Math.atan2(-(46 * .0021 * Math.cos(z * .0021 + .6)), 1);
      let h = 9 + hr * hr * 26 + dens * (.35 + .75 * r()) * (near < 45 ? .7 : 1); h *= lerp(1, .38, low); if (out) h = Math.min(h, 16 + r() * 30);
      if (depth) h = Math.min(h, Math.max(w, d) * 4.5); const inner = nu > 2 && a > 0 && a < nu - 1 && nv > 2 && b > 0 && b < nv - 1; if (r() < .035 && h < 60) { trees.push([x, z, 1.1]); return; }
      const tint = TINT[(seed * 97 | 0) % TINT.length];
      if (low > .5 && h < 10.5) { gables.push([x, z, ry + (r() < .5 ? Math.PI / 2 : 0), Math.min(w, d) * .92, 5 + r() * 2.5, Math.min(w, d) * .92, seed]); return; }
      const sty = h > 62 ? (r() < .62 ? 0 : 1) : h > 30 ? (r() < .45 ? 1 : r() < .75 ? 2 : 0) : (r() < .5 ? 2 : 3);
      if (h > 75) { // tower on a podium, sometimes with a set-back crown
        add(x, z, ry, w, 14, d, 1, seed, 0, tint); const s = .62 + r() * .24, hh2 = h - 14; add(x, z, ry, w * s, hh2 * (r() < .5 ? 1 : .8), d * s, sty, seed, 14, tint); const H = B[B.length - 1].h + 14; if (B[B.length - 1].h < hh2) add(x, z, ry, w * s * .72, hh2 * .2, d * s * .72, sty, seed, H, tint);
        red.push([x, 14 + hh2 + 3, z]); roofs.push([x, 14 + hh2, z, ry, w * s * .4, 3, d * s * .4]);
      } else { add(x, z, ry, w, h, d, sty, seed, 0, tint);
        const n = 1 + (r() * 3 | 0); for (let k = 0; k < n && !out; k++) roofs.push([x + (r() - .5) * w * .6, h, z + (r() - .5) * d * .6, ry, 1.6 + r() * 3, 1.2 + r() * 2.4, 1.6 + r() * 3]);
        if (h > 48) red.push([x, h + 2, z]); }
      // neon: vertical blades on the corners, tall signs facing the railway
      if (h > 10 && h < 80 && near < 125 && !inner) {
        const c = Math.cos(ry), s = Math.sin(ry), L = (px, pz) => [x + px * c + pz * s, z - px * s + pz * c], nS = low > .5 ? 1 : dens > 25 ? 3 : 2;
        for (let k = 0; k < nS; k++) if (r() < .55 + dens * .005) { const sx = r() < .5 ? -1 : 1, onX = r() < .5, sh = Math.min(h * .55, 6 + r() * 9), y = 5 + sh / 2 + r() * Math.max(0, h - sh - 6), [px, pz] = onX ? L(sx * (w / 2 + .85), (r() - .5) * d * .8) : L((r() - .5) * w * .8, sx * (d / 2 + .85)); signsV.push([px, y, pz, ry + (onX ? 0 : Math.PI / 2), 1.5, sh, .35, (r() * 32) | 0, r()]); }
        if (h > 13 && r() < .30) { // rooftop hoarding turned to the nearest track
          let best = [0, 1], bd = 1e9; for (let q = 0; q < 12; q++) { const an = q * Math.PI / 6, dd = net.trackDist(x + Math.sin(an) * 20, z + Math.cos(an) * 20, 130); if (dd < bd) { bd = dd; best = an; } }
          const bw = Math.min(16, Math.max(w, d) * .95); signsH.push([x, h + bw * .25 + 1.6, z, best, bw, bw / 2, .5, (r() * 16) | 0, r()]); }
      }
    };
    for (let a = 0; a < nu; a++) for (let b = 0; b < nv; b++) lot(u0 + du * (a + .5), v0 + dv * (b + .5), du, dv, 0, a, b);
    // street lamps + trees along the avenues
    if (rr < 2300) for (let k = 0; k < 3; k++) { const vv = lerp(v0, v1, (k + .5) / 3), uu = lerp(u0, u1, (k + .5) / 3); for (const [p, qv, an] of [[u0 - 1, vv, 0], [uu, v0 - 1, Math.PI / 2]]) { const [x, z] = toWorld(p, qv); if (mask.at(x, z) || net.trackDist(x, z, 12) < 8) continue; if (near < 500 && k === 1) lamps.push([x, z, an]); else if ((isBig(i) && an === 0) || (isBig(j) && an !== 0) || r() < .12) trees.push([x, z, .62 + r() * .3]); } }
  }
  const mkInst = (geo, m, arr, fn, shadow = true) => { const im = new THREE.InstancedMesh(geo, m, Math.max(1, arr.length)); im.count = arr.length; arr.forEach((a, i) => fn(im, a, i)); im.castShadow = shadow; im.receiveShadow = true; im.frustumCulled = false; group.add(im); return im; };
  { // split by sector so whole districts are frustum culled
    const cells = new Map(); for (const b of B) { const k = Math.floor(b.x / 700) + ',' + Math.floor(b.z / 700); (cells.get(k) || cells.set(k, []).get(k)).push(b); } const bm = buildingMaterial(), col = new THREE.Color();
    for (const arr of cells.values()) { const geo = new THREE.BoxGeometry(1, 1, 1), info = new Float32Array(arr.length * 4); const im = new THREE.InstancedMesh(geo, bm, arr.length);
      arr.forEach((b, i) => { setMat(im, i, b.x, b.base + b.h / 2, b.z, b.ry, b.w, b.h, b.d); info.set([b.seed, b.sty, b.base, 0], i * 4); im.setColorAt(i, col.set(b.tint)); }); geo.setAttribute('aInfo', new THREE.InstancedBufferAttribute(info, 4)); im.castShadow = im.receiveShadow = true; im.computeBoundingSphere(); group.add(im); }
    city.count = B.length + gables.length;
  }
  { // low wooden houses with tiled gables
    const b = new Baker(); b.box(0, .5, 0, 1, 1, 1, '#d8cfbd'); const s = new THREE.Shape([new THREE.Vector2(-.6, 1), new THREE.Vector2(.6, 1), new THREE.Vector2(0, 1.55)]); b.add(new THREE.ExtrudeGeometry(s, { depth: 1.14, bevelEnabled: false }), mat(0, 0, -.57), '#3a4450');
    for (const x of [-.28, .28]) for (const sgn of [-1, 1]) b.box(x, .55, sgn * .502, .26, .3, .01, '#ffbf70');
    const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .8 }); m.onBeforeCompile = s => { shared(s); s.fragmentShader = 'uniform float uNight,uSnow;\n' + s.fragmentShader.replace('#include <emissivemap_fragment>', 'if(vColor.r>.95&&vColor.b<.2) totalEmissiveRadiance+=vec3(1.,.62,.28)*uNight*.95;'); };
    mkInst(b.geometry(), m, gables, (im, g, i) => setMat(im, i, g[0], 0, g[1], g[2], g[3], g[4], g[5]));
  }
  { // rooftop plant: AC units and water tanks
    const m = new THREE.MeshStandardMaterial({ color: '#a9adb0', roughness: .7 }); mkInst(BOX, m, roofs, (im, g, i) => setMat(im, i, g[0], g[1] + g[5] / 2, g[2], g[3], g[4], g[5], g[6]));
  }
  { // signs
    const cellAttr = (g, arr, k) => g.setAttribute('aCell', new THREE.InstancedBufferAttribute(new Float32Array(arr.flatMap(s => [s[k], s[k + 1]])), 2)); city.vTex = vAtlas(); city.hTex = hAtlas();
    const gv = new THREE.BoxGeometry(1, 1, 1); cellAttr(gv, signsV, 7); mkInst(gv, signMaterial(city.vTex, 16, 2), signsV, (im, s, i) => setMat(im, i, s[0], s[1], s[2], s[3], s[4], s[5], s[6]), false);
    const gh = new THREE.BoxGeometry(1, 1, 1); cellAttr(gh, signsH, 7); mkInst(gh, signMaterial(city.hTex, 4, 4), signsH, (im, s, i) => setMat(im, i, s[0], s[1], s[2], s[3], s[4], s[5], s[6]), false);
  }
  // ---- trees: parks, embankments, and a cherry avenue wherever the line runs clear
  const r = rng(77); PARKS.forEach((p, k) => { const n = p[2] * p[3] / (k === 2 ? 130 : 75); for (let i = 0; i < n; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * (k === 2 ? .78 : .97), x = p[0] + Math.cos(a) * d * p[2], z = p[1] + Math.sin(a) * d * p[3]; if (net.trackDist(x, z, 14) > 10 && mask.at(x, z) === 2) trees.push([x, z, .85 + r() * .7]); } });
  for (const P of [WEST, EAST, ODAIBA]) for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L > 1500 && Math.abs(a[0]) > 3000) continue; for (let s = 6; s < L; s += 13) { const t = s / L, nx = -(b[1] - a[1]) / L, nz = (b[0] - a[0]) / L; for (const o of [7, -7]) { const x = lerp(a[0], b[0], t) + nx * o, z = lerp(a[1], b[1], t) + nz * o; if (Math.abs(x) < 3000 && Math.abs(z) < 2500 && isLand(x, z) && net.trackDist(x, z, 14) > 9) trees.push([x, z, .8 + r() * .5]); } } }
  for (const l of net.links) for (let i = 8; i < l.centre.length - 8; i += 6) { const p = l.centre[i], q = l.centre[i + 1], dx = q[0] - p[0], dz = q[1] - p[1], L = Math.hypot(dx, dz), st = l.station; if (l.ys[i] < 6 || hash(l.id, i >> 5, 3) < .45) continue; for (const sd of [-1, 1]) { const o = 10.5 + r() * 2, x = p[0] + dz / L * o * sd, z = p[1] - dx / L * o * sd; if (st && Math.hypot(x - st.x, z - st.z) < 88) continue; if (!mask.at(x, z) && net.trackDist(x, z, 14) > 9.4) trees.push([x, z, 1.05 + r() * .5]); } }
  {
    const mkTree = (det, blobs) => { const parts = [], trunk = new THREE.CylinderGeometry(.16, .3, 4.4, 6).translate(0, 2.2, 0); const paint = (g, v) => { const n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const k = v < 0 ? 0 : v + g.attributes.normal.getY(i) * .16; a.set([k, k, k], i * 3); } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g.index ? g.toNonIndexed() : g; };
    parts.push(paint(trunk, -1)); const rr = rng(4); for (let i = 0; i < blobs; i++) { const g = new THREE.IcosahedronGeometry((blobs < 6 ? 2.1 : 1.15 + rr() * .75), det); const p = g.attributes.position; for (let k = 0; k < p.count; k++) { const f = 1 + .16 * Math.sin(p.getX(k) * 5 + i) * Math.cos(p.getZ(k) * 4.3 + p.getY(k) * 3); p.setXYZ(k, p.getX(k) * f, p.getY(k) * f * .82, p.getZ(k) * f); } const nn = g.attributes.normal; for (let k = 0; k < p.count; k++) { const L = Math.hypot(p.getX(k), p.getY(k), p.getZ(k)) || 1; nn.setXYZ(k, p.getX(k) / L, p.getY(k) / L, p.getZ(k) / L); } const a = i * 2.4, q = i ? 1.1 + (i % 3) * .55 : 0; g.translate(Math.cos(a) * q, 4.7 + rr() * 2 + (i ? 0 : 1.5), Math.sin(a) * q); parts.push(paint(g, .80 + rr() * .24)); } return mergeGeometries(parts.map(p => { p.deleteAttribute('uv'); return p; })); };
    const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 });
    m.onBeforeCompile = s => { shared(s); s.vertexShader = 'uniform float uTime; varying float vK;\n' + s.vertexShader.replace('#include <color_vertex>', '#include <color_vertex>\n vK=step(.01,color.r); if(vK<.5) vColor=vec3(.16,.11,.09);').replace('#include <begin_vertex>', '#include <begin_vertex>\n transformed.x+=sin(uTime*1.3+instanceMatrix[3].x)*.05*max(0.,position.y-2.);'); s.fragmentShader = 'uniform float uNight; varying float vK; float h3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);} float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}\n' + s.fragmentShader.replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=diffuseColor.rgb*vK*(.03+.035*uNight);').replace('#include <color_fragment>', `#include <color_fragment>\n if(vK>.5){ float ln=.6*n3(vSurfP*4.3)+.55*n3(vSurfP*11.); ln=smoothstep(.3,.85,ln); float ed=abs(dot(normalize(vNormal),normalize(vViewPosition))); if(vFogDepth<90.&&ed<.10+.50*ln) discard; diffuseColor.rgb*=.62+.62*ln; }`); };
    m.userData.surf = ['organic', false, 1];
    // near trees: a real trunk, limbs, and crowns built from scanned leaf clusters
    const leafTree = () => { const P = [], N = [], C = [], T = [], rr = rng(9), add = (g, col, nor) => { g = g.index ? g.toNonIndexed() : g; const p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv; for (let i = 0; i < p.count; i++) { P.push(p.getX(i), p.getY(i), p.getZ(i)); nor ? N.push(...nor(p.getX(i), p.getY(i), p.getZ(i))) : N.push(n.getX(i), n.getY(i), n.getZ(i)); C.push(col, col, col); T.push(u.getX(i), u.getY(i)); } };
      add(new THREE.CylinderGeometry(.13, .28, 3.6, 7).translate(0, 1.8, 0), 0); for (let i = 0; i < 6; i++) { const a = i * 1.047 + rr(), L = 2.4 + rr(); add(new THREE.CylinderGeometry(.03, .11, L, 5).translate(0, L / 2, 0).rotateZ(.5 + rr() * .5).rotateY(a).translate(0, 3 + rr() * .5, 0), 0); }
      for (let i = 0; i < 46; i++) { const y = 1 - 2 * (i + .5) / 46, a = i * 2.39996, q = Math.sqrt(1 - y * y), R = .62 + .38 * rr(), x = Math.cos(a) * q * 2.5 * R, z = Math.sin(a) * q * 2.5 * R, h = 5.3 + y * 1.9 * R, s = 1.9 + rr() * 1.1, g = new THREE.PlaneGeometry(s, s); g.rotateZ(rr() * 6.3); g.lookAt(new THREE.Vector3(x + (rr() - .5) * 2.4, y * 1.6 + (rr() - .5) * 1.6, z + (rr() - .5) * 2.4)); g.translate(x, h, z); add(g, .72 + .3 * (y * .5 + .5) + rr() * .1, (X, Y, Z) => { const v = new THREE.Vector3(X, (Y - 5) * 1.2, Z).normalize(); return [v.x, v.y, v.z]; }); }
      const g = new THREE.BufferGeometry(); for (const [k, a, n] of [['position', P, 3], ['normal', N, 3], ['color', C, 3], ['uv', T, 2]]) g.setAttribute(k, new THREE.Float32BufferAttribute(a, n)); return g; };
    const cl = new THREE.TextureLoader().load(new URL('../tex/clump.webp', import.meta.url).href); cl.colorSpace = THREE.SRGBColorSpace; cl.anisotropy = 4; const leafM = new THREE.MeshStandardMaterial({ map: cl, alphaTest: .45, side: THREE.DoubleSide, vertexColors: true, roughness: .75 }); leafM.userData.photo = 1;
    leafM.onBeforeCompile = s => { shared(s); s.vertexShader = 'uniform float uTime; varying float vK;\n' + s.vertexShader.replace('#include <color_vertex>', '#include <color_vertex>\n vK=step(.01,color.r); if(vK<.5) vColor=vec3(.10,.075,.06);').replace('#include <begin_vertex>', '#include <begin_vertex>\n transformed.x+=sin(uTime*1.3+instanceMatrix[3].x+position.z)*.05*max(0.,position.y-2.);'); s.fragmentShader = 'uniform float uNight; varying float vK;\n' + s.fragmentShader.replace('#include <map_fragment>', 'if(vK>.5){ vec4 q=texture2D(map,vMapUv); diffuseColor.rgb*=mix(vec3(dot(q.rgb,vec3(.33)))*1.7,q.rgb*1.9,.35); diffuseColor.a=q.a; }').replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\n normal=normalize(vNormal);').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=diffuseColor.rgb*vK*(.07+.03*uNight);'); };
    // distant trees are drawn per sector with a light mesh; those within 150 m swap to the detailed one
    const lo = mkTree(0, 3), cells = new Map(), T = trees.map((t, i) => ({ x: t[0], z: t[1], s: t[2], ry: hash(i, 1) * 6.3, sy: t[2] * (.9 + hash(i, 2) * .3), h: hash(i, 9), c: new THREE.Color() }));
    for (const t of T) { const k = Math.floor(t.x / 420) + ',' + Math.floor(t.z / 420); (cells.get(k) || cells.set(k, []).get(k)).push(t); }
    const secs = []; for (const arr of cells.values()) { const im = new THREE.InstancedMesh(lo, m, arr.length); arr.forEach((t, i) => { setMat(im, i, t.x, 0, t.z, t.ry, t.s, t.sy, t.s); im.setColorAt(i, t.c); t.im = im; t.i = i; }); im.castShadow = im.receiveShadow = true; im.computeBoundingSphere(); group.add(im); secs.push({ im, arr }); }
    const HN = 420, near = new THREE.InstancedMesh(leafTree(), leafM, HN); near.count = 0; near.frustumCulled = false; near.castShadow = near.receiveShadow = true; near.setColorAt(0, new THREE.Color()); group.add(near); let last = new THREE.Vector3(1e6, 0, 0), shown = [];
    const paintNear = () => { shown.forEach((t, i) => near.setColorAt(i, t.c)); near.instanceColor.needsUpdate = true; };
    city.treeLod = p => { if (Math.hypot(p.x - last.x, p.z - last.z) < 35) return; last.set(p.x, 0, p.z); const dirty = new Set(); for (const t of shown) { setMat(t.im, t.i, t.x, 0, t.z, t.ry, t.s, t.sy, t.s); dirty.add(t.im); } shown = []; for (const { im, arr } of secs) { const b = im.boundingSphere; if (Math.hypot(b.center.x - p.x, b.center.z - p.z) > b.radius + 125) continue; for (const t of arr) if (shown.length < HN && (t.x - p.x) ** 2 + (t.z - p.z) ** 2 < 15000) { shown.push(t); setMat(im, t.i, t.x, -50, t.z, 0, 0, 0, 0); dirty.add(im); } } shown.forEach((t, i) => setMat(near, i, t.x, 0, t.z, t.ry, t.s, t.sy, t.s)); near.count = shown.length; near.instanceMatrix.needsUpdate = true; dirty.forEach(i => i.instanceMatrix.needsUpdate = true); paintNear(); };
    city.setSeason = s => { const P = { spring: ['#ffc4d6', '#ffb1c9', '#ffd9e4', '#7ea254'], summer: ['#4d8a3c', '#3c7434', '#6a9d44', '#356b3a'], autumn: ['#f2b32c', '#e98a24', '#d9572a', '#c8a33a'], winter: ['#dfe8f2', '#eaf1f8', '#c9d5e2', '#f2f6fa'] }[s]; for (const t of T) { t.c.set(P[t.h < .34 ? 0 : t.h < .62 ? 1 : t.h < .82 ? 2 : 3]); t.im.setColorAt(t.i, t.c); } secs.forEach(q => q.im.instanceColor.needsUpdate = true); paintNear(); };
    city.treeCount = T.length;
  }
  { // street lamps
    const b = new Baker(); b.cyl(0, 3.4, 0, .07, 6.8, '#555b60', .05, 5); b.box(0, 6.8, .7, .08, .08, 1.5, '#555b60'); b.box(0, 6.74, 1.4, .22, .08, .6, '#ffffff'); const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .6 }); m.onBeforeCompile = s => { shared(s); s.fragmentShader = 'uniform float uNight;\n' + s.fragmentShader.replace('#include <emissivemap_fragment>', 'if(vColor.r>.95) totalEmissiveRadiance+=vec3(1.,.82,.55)*uNight*4.;'); };
    mkInst(b.geometry(), m, lamps, (im, l, i) => setMat(im, i, l[0], 0, l[1], l[2]), false);
  }
  { // aviation beacons
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(red.flat(), 3));
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { ...U }, vertexShader: `uniform float uTime,uNight; varying float vA; void main(){ vec4 p=modelViewMatrix*vec4(position,1.); float ph=fract(sin(position.x*12.9+position.z*78.2)*4375.); vA=uNight*(.25+.75*pow(.5+.5*sin(uTime*1.9+ph*1.5),3.)); gl_Position=projectionMatrix*p; gl_PointSize=clamp(900./-p.z,2.2,9.); }`, fragmentShader: GOUT + `varying float vA; void main(){ ${GZERO} float d=length(gl_PointCoord-.5); gl_FragColor=vec4(1.,.07,.05,1.)*vA*smoothstep(.5,.0,d)*2.; }` });
    const p = new THREE.Points(g, m); p.frustumCulled = false; group.add(p);
  }
  // ---- traffic, simulated deterministically around the camera
  {
    const b = new Baker(); b.box(0, .62, 0, 1.75, .72, 4.3, '#ffffff'); b.box(0, 1.2, -.15, 1.55, .58, 2.3, '#0d1116'); for (const s of [-.6, .6]) { b.box(s, .68, 2.16, .36, .2, .06, '#fff2d0'); b.box(s, .72, -2.16, .4, .18, .06, '#ff0800'); } for (const x of [-.8, .8]) for (const z of [-1.35, 1.35]) b.box(x, .32, z, .22, .64, .64, '#0a0a0a');
    b.box(0, .02, 7.5, 2.6, .01, 9, '#fff0c1');
    const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .35, metalness: .3, transparent: true }); m.onBeforeCompile = s => { shared(s);
      s.vertexShader = 'varying vec3 vO; varying float vT;\n' + s.vertexShader.replace('#include <color_vertex>', `#include <color_vertex>\n vO=position; vT=0.; if(color.r>.99&&color.g>.99&&color.b>.99) vColor=instanceColor; else vColor=color; if(position.y<.03&&position.z>2.5) vT=3.; else if(color.r>.95&&color.g<.05) vT=2.; else if(color.r>.95&&color.b<.75&&color.b>.5&&position.z>2.) vT=1.;`);
      s.fragmentShader = 'uniform float uNight; varying vec3 vO; varying float vT;\n' + s.fragmentShader.replace('#include <emissivemap_fragment>', `float nn=.12+uNight; if(vT>2.5){ float a=uNight*smoothstep(12.,4.,vO.z)*smoothstep(1.3,.2,abs(vO.x)); diffuseColor=vec4(0.,0.,0.,a*.55); } else if(vT>1.5) totalEmissiveRadiance+=vec3(1.,.05,.02)*3.*nn; else if(vT>.5) totalEmissiveRadiance+=vec3(1.,.93,.75)*4.5*nn;`).replace('#include <opaque_fragment>', 'if(vT>2.5) outgoingLight=vec3(1.,.9,.66)*.9;\n#include <opaque_fragment>'); };
    m.userData.surf = ['steel', true, .3]; const N = 900, im = new THREE.InstancedMesh(b.geometry(), m, N); im.frustumCulled = false; im.castShadow = false; group.add(im); const cc = ['#f4f4f2', '#15171a', '#b9bdc2', '#8a1c1f', '#24416b', '#f2c200', '#e9e9e6', '#33383e'].map(c => new THREE.Color(c)); im.setColorAt(0, cc[0]);
    const cam = new THREE.Vector3(); city.traffic = im;
    city.update = (t, focus) => { city.treeLod(focus);
      let n = 0; const W = 430, cu = focus.x + warpX(focus.z), cv = focus.z + warpZ(focus.x), k0 = Math.round(cu / PITCH), k1 = Math.round(cv / PITCH), span = 5;
      for (let ax = 0; ax < 2 && n < N; ax++) for (let k = -span; k <= span; k++) {
        const line = (ax ? k1 : k0) + k, big = isBig(line), mid = ax ? cu : cv;
        for (const dir of [-1, 1]) for (let ln = 0; ln < (big ? 2 : 1); ln++) {
          const sp = big ? 10 + ln * 2 : 7.5, gap = big ? 38 : 74, off = (big ? 3.1 + ln * 3.6 : 2.3) * dir, sh = t * sp, i0 = Math.ceil((mid - W - sh * dir) / gap), i1 = Math.floor((mid + W - sh * dir) / gap);
          for (let i = i0; i <= i1 && n < N; i++) { const h = hash(i, line * 4 + ln + (dir > 0 ? 1000 : 0), ax); if (h < .3) continue; const a = i * gap + sh * dir + (h - .5) * gap * .5, base = line * PITCH + (ax ? -off : off), [x, z] = ax ? toWorld(a, base) : toWorld(base, a); const mk = mask.at(x, z); if (mk) continue;
            const e = ax ? toWorld(a + 2 * dir, base) : toWorld(base, a + 2 * dir); setMat(im, n, x, .03, z, Math.atan2(e[0] - x, e[1] - z)); im.setColorAt(n, cc[(h * 977 | 0) % 8]); n++; }
        } }
      im.count = n; im.instanceMatrix.needsUpdate = true; im.instanceColor.needsUpdate = true;
    };
  }
  return city;
}
