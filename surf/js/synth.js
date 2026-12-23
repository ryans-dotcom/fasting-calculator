// Procedural tiling textures rendered once at start-up: sea foam, caustics, spray sprites.
import { rt, THREE } from './gfx.js';
import { COMMON } from './glsl.js';

const TILE = /* glsl */`
vec2 h2(vec2 p,float P){p=mod(p,P);return hash22(p+P*7.);}
float tnoise(vec2 p,float P){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h2(i,P).x,h2(i+vec2(1,0),P).x,f.x),mix(h2(i+vec2(0,1),P).x,h2(i+vec2(1,1),P).x,f.x),f.y);}
float tfbm(vec2 p,float P){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*tnoise(p,P);p*=2.;P*=2.;a*=.5;}return s;}
// distance to the nearest cell wall, plus the id of the cell
vec3 cell(vec2 p,float P){vec2 n=floor(p),f=fract(p),mg,mr;float md=8.;vec2 id=vec2(0);
  for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=vec2(i,j),o=h2(n+g,P)*.86+.07,r=g+o-f;float d=dot(r,r);if(d<md){md=d;mr=r;mg=g;id=n+g;}}
  md=8.;for(int j=-2;j<=2;j++)for(int i=-2;i<=2;i++){vec2 g=mg+vec2(i,j),o=h2(n+g,P)*.86+.07,r=g+o-f;if(dot(mr-r,mr-r)>1e-5)md=min(md,dot(.5*(mr+r),normalize(r-mr)));}
  return vec3(md,h2(id,P));}
`;

export function makeFoam(gfx, size = 1024) {
  const t = rt(size, size, { type: THREE.UnsignedByteType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping });
  t.texture.anisotropy = 8;
  const m = gfx.pass(`${COMMON}${TILE}
    float lace(vec2 uv){
      vec2 w=vec2(tfbm(uv*5.,5.),tfbm(uv*5.+17.3,5.))-.5;
      vec2 w2=vec2(tfbm(uv*17.,17.),tfbm(uv*17.+5.1,17.))-.5;
      vec3 a=cell((uv+w*.17)*6.,6.);vec3 b=cell((uv+w*.10+w2*.02)*15.,15.);vec3 c=cell((uv+w2*.022)*38.,38.);
      float big=tfbm(uv*4.+9.,4.);
      float A=1.-smoothstep(.0,.42+.3*a.y,a.x);A*=A;
      float B=1.-smoothstep(.0,.46,b.x);B*=B;float C=1.-smoothstep(0.,.5,c.x);
      float s=A*(.42+.75*tnoise(uv*9.+3.,9.))+B*(.30+.30*big)+C*.14;
      s*=.40+.85*smoothstep(.28,.68,big);
      return s;}
    void main(){
      float l=lace(vUv);l=1.-exp(-l*l*1.5-l*.42);
      vec3 bub=cell((vUv+(vec2(tfbm(vUv*24.,24.),tfbm(vUv*24.+3.,24.))-.5)*.02)*90.,90.);
      float fine=(1.-smoothstep(0.,.45,bub.x))*.6+tfbm(vUv*60.,60.)*.6;
      float bill=0.;float P=7.,a=.55;vec2 p=vUv*7.;for(int i=0;i<4;i++){vec3 c=cell(p+(tnoise(p*2.,P*2.)-.5)*.35,P);bill+=a*sqrt(saturate(c.x*2.1));p*=2.;P*=2.;a*=.5;}
      o=vec4(saturate(l),saturate(fine),saturate(bill),tfbm(vUv*9.,9.));}`);
  gfx.draw(m, t); m.dispose(); t.texture.userData.rt = t; return t.texture;
}

export function makeCaustics(gfx, size = 512) {
  const t = rt(size, size, { type: THREE.UnsignedByteType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping });
  const m = gfx.pass(`${COMMON}${TILE}
    float net(vec2 uv,float s,float k){vec2 w=vec2(tfbm(uv*s,s),tfbm(uv*s+7.7,s))-.5;vec3 c=cell((uv+w*.14)*s*1.6+k,s*1.6);return pow(1.-saturate(c.x*2.4),6.);}
    void main(){float a=net(vUv,5.,0.),b=net(vUv+.37,5.,0.),c=net(vUv,10.,0.);o=vec4(a*.8+c*.35,b*.8+c*.3,tfbm(vUv*8.,8.),1.);}`);
  gfx.draw(m, t); m.dispose(); return t.texture;
}

/** 4 x 2 atlas: top row droplet clusters, bottom row soft mist and torn sheets. rgb = normal-ish, a = density. */
export function makeSpray(gfx, size = 1024) {
  const t = rt(size, size / 2, { type: THREE.UnsignedByteType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
  const m = gfx.pass(`${COMMON}
    float dens(vec2 uv){
      vec2 g=floor(uv*vec2(4.,2.)),p=fract(uv*vec2(4.,2.))*2.-1.;float k=g.x+g.y*4.,r=length(p),d=0.;
      if(g.y>.5){ // droplets thrown from a clump, sizes follow a steep power law
        for(int i=0;i<46;i++){vec3 h=hash32(vec2(float(i)*3.1,k*17.+1.));float a=h.x*6.2832,q=pow(h.y,.62)*.86;float s=mix(.012,.085,pow(h.z,7.))*(1.2-q*.7);
          vec2 c=vec2(cos(a),sin(a))*q;c+=.05*(hash22(vec2(k,float(i)))-.5);d=max(d,smoothstep(s,s*.45,length((p-c)*vec2(1.,1.+.5*h.x))));}
        float n=fbm(p*2.6+k*9.);d=max(d,smoothstep(.62,.05,r+n*.55-.12)*.8*smoothstep(.2,.62,fbm(p*7.+k*3.)));
      }else{ float n=fbm(p*2.1+k*13.),n2=fbm(p*5.5+k*5.+n*1.5);
        d=smoothstep(1.,.05,r+(n-.5)*1.05)*(.32+.95*n2);d*=smoothstep(1.,.72,r); }
      return saturate(d*smoothstep(1.,.86,max(abs(p.x),abs(p.y))));}
    void main(){float d=dens(vUv);vec2 e=vec2(.0035,0.);vec2 g=vec2(dens(vUv+e)-dens(vUv-e),dens(vUv+e.yx*2.)-dens(vUv-e.yx*2.));
      vec2 p=fract(vUv*vec2(4.,2.))*2.-1.;vec2 n=clamp(-g*1.6+p*.75,-1.,1.);o=vec4(n*.5+.5,fbm(vUv*40.),d);}`);
  gfx.draw(m, t); m.dispose(); return t.texture;
}
