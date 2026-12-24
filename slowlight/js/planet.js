// Planets: surfaces painted into cube maps from noise, then lit with clouds, oceans, city lights, rings and real scattering.
import * as THREE from 'three'
import { NOISE, FACE, TRI, TEX3 } from './glsl.js'
import { cubeTarget } from './bake.js'

const u = v => ({ value: v })
export const KINDS = ['terra', 'desert', 'lava', 'ice', 'gas', 'moon', 'exotic', 'city', 'opal']

// ---- pass 1: height and masks ------------------------------------------------
// r height 0..1, g second field (moisture / band / tone), b glow, a third field
const HEIGHT = kind => /* glsl */`
precision highp float; out vec4 o; ${NOISE}${FACE}
uniform vec3 uSeed; uniform float uF,uSea,uRough,uX;
float crater(vec3 d,float s,float keep,out float ray){
  vec3 p=d*s+uSeed*3.1, i=floor(p), f=p-i; float h=0.; ray=0.;
  for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){ vec3 g=vec3(x,y,z), r=h33(i+g); vec3 k=h33(i+g+57.); if(k.x>keep) continue;
    float R=.16+.34*k.y*k.y; vec3 v=g+r-f; float q=length(v)/R; if(q>2.4) continue;
    float bowl=q<1.?(q*q-1.)*.9:0.; float rim=exp(-pow((q-1.)/.17,2.))*.42; float peak=exp(-q*q*42.)*.34*step(.3,k.y); float ej=exp(-max(q-1.,0.)*2.6)*.1*step(1.,q);
    h+=(bowl+rim+peak+ej)*R*(.6+.4*k.z); if(k.z>.72){ float a=gn(normalize(v)*7.+k*9.); ray+=smoothstep(2.4,.9,q)*(.35+a)*.8*step(.8,q)+smoothstep(1.,.5,q)*.35; } }
  return h; }
void main(){
  vec3 d=faceDir(gl_FragCoord.xy); vec3 p=d*uF+uSeed; float h=.5,m=.5,e=0.,k=.5;
#if ${kind}==0 || ${kind}==6 || ${kind}==7
  vec3 w=fbm3(p*.9+7.,4); vec3 q=p+w*.75; float c=fbm(q,9)*1.25+fbm(p*.45-3.,3)*.5; float r=ridged(q*2.1+3.,8);
  float land=smoothstep(uSea-.5-.02,uSea-.5+.32,c); h=.5+c*.55+land*(r-.3)*.42*uRough+land*fbm(q*9.,4)*.05;
  m=.5+.75*fbm(p*1.35+w*.6+21.,6); k=.5+.8*fbm(p*3.1+40.,5);
  #if ${kind}==6
    vec3 v=worley(q*5.+w*2.); vec3 v2=worley(q*13.+w*3.); e=(smoothstep(.09,.0,v.y-v.x)*.8+smoothstep(.07,.0,v2.y-v2.x)*.45)*smoothstep(.35,.62,m)*land; k=v.z;
  #endif
  #if ${kind}==7
    float pop=smoothstep(.05,.5,fbm(p*2.3+11.,6)+.32)*land; vec3 a=worley(d*26.+uSeed); vec3 b=worley(d*74.+uSeed); vec3 g=worley(d*190.+uSeed);
    float road=smoothstep(.05,.0,a.y-a.x)+.8*smoothstep(.07,.0,b.y-b.x)*pop+.6*smoothstep(.12,.0,g.y-g.x)*pop; e=clamp(road*(.25+pop)+pop*pop*step(.45,g.z)*.8+pop*.12,0.,1.)*land; k=mix(k*.4,g.z,pop); h+=pop*(b.z*.012+g.z*.008);
  #endif
#elif ${kind}==1
  vec3 w=fbm3(p*.8,4); vec3 q=p+w*.9; float c=fbm(q,8); float can=1.-ridged(q*1.25+9.,7); float s=c*.8+can*.35; 
  float st=s*9.; float f=fract(st); s=mix(s,(floor(st)+smoothstep(.55,1.,f))/9.,.55*uRough); 
  float dune=gn(vec3(q.x*3.,q.y*26.+gn(q*6.)*3.,q.z*3.)); float flat_=smoothstep(.1,-.25,c); h=.5+s*.42+dune*.018*flat_; m=.5+.8*fbm(q*2.+14.,6); k=fract(st*.5)*.6+.4*(.5+fbm(p*vec3(2.,17.,2.),4)); float ray; h+=crater(d,5.,.12,ray)*.2;
#elif ${kind}==2
  vec3 w=fbm3(p*1.1,5); vec3 q=p+w*.7; vec3 a=worley(q*1.7); vec3 b=worley(q*4.6+w*1.4); float cr=pow(smoothstep(.15*uX+.05,0.,a.y-a.x),1.6), c2=pow(smoothstep(.1*uX+.04,0.,b.y-b.x),1.8);
  float r=ridged(q*2.,8), f=fbm(q*3.,7); float heat=smoothstep(-.2,.45,fbm(p*.8+30.,4)+uX*.45-.18);
  e=clamp((cr+c2*.55)*heat*(.55+.9*(.5+f))+smoothstep(.22,.5,f)*heat*heat*.35,0.,1.); h=.45+.3*r+.12*f-.28*max(cr,c2*.6); m=.5+.7*f; k=a.z;
#elif ${kind}==3
  vec3 w=fbm3(p*.7,4); h=.5+fbm(p*1.4+w*.5,8)*.35; float ln=0.; vec3 q=p;
  for(int i=0;i<6;i++){ float fi=float(i); q=RM*q*1.22+3.1; float n=abs(gn(q*1.1+w*.55+fi*7.)+.06*gn(q*7.)); float wd=.012+.02*h13(vec3(fi,3.,uSeed.x)); ln=max(ln,smoothstep(wd*2.4,wd*.3,n)*(1.-.1*fi)); h+=(smoothstep(wd*3.,wd,n)-1.6*smoothstep(wd,0.,n))*.045; }
  m=ln; float ch=worley(p*3.+w*2.).x; k=.5+.8*fbm(p*2.2+17.,6); h+=smoothstep(.5,.1,ch)*fbm(p*14.,5)*.14; e=ln*smoothstep(.45,.9,k)*uX; float ray; h+=crater(d,7.,.1,ray)*.12;
#elif ${kind}==4
  // gas: stretch the domain along the equator, stir it, then drop in some storms
  vec3 q=d; float sw=0.;
  for(int i=0;i<7;i++){ vec3 r=h33(vec3(float(i)*7.3,uSeed.x*9.,2.)); float la=(r.x-.5)*1.5, lo=r.y*6.283; vec3 c=normalize(vec3(cos(lo)*cos(la),sin(la),sin(lo)*cos(la))); float R=(i==0?.34*uX:.05+.13*r.z*r.z); vec3 v=q-c; v.y*=1.7; float g=exp(-dot(v,v)/(R*R)); float an=g*(la>0.?5.:-5.)*(1.+.4*r.z); float cs=cos(an), sn=sin(an); q=mix(q,q*cs+cross(c,q)*sn+c*dot(c,q)*(1.-cs),1.); sw=max(sw,smoothstep(.55,.95,g)*(i==0?1.:.6)); }
  vec3 s=vec3(q.x*uF,q.y*uF*3.2,q.z*uF)+uSeed; vec3 w=vec3(0.);
  for(int i=0;i<4;i++){ w=fbm3(s*(.8+float(i)*.45)+w*vec3(1.5,.32,1.5)*uRough+float(i)*9.,4); }
  float lat=q.y+w.y*.075*uRough+w.x*.02; float bands=gn(vec3(lat*7.+uSeed.x,uSeed.y,.5))*.9+gn(vec3(lat*17.,uSeed.z,1.5))*.5+gn(vec3(lat*41.,uSeed.x,2.5))*.22;
  float fine=fbm(vec3(q.x*uF*3.,q.y*uF*16.,q.z*uF*3.)+w*1.7+uSeed,6); m=clamp(.5+bands*.62+fine*.24*uRough+w.z*.18*uRough,0.,1.); h=.5+fine*.24+w.x*.16+bands*.06; k=sw; e=smoothstep(.1,.6,abs(w.x+fine*.5));
#elif ${kind}==5
  float r1,r2,r3,r4; float n=fbm(p*1.2,8); h=.5+n*.3+crater(d,2.2,.45,r1)*.55+crater(d,5.,.5,r2)*.32+crater(d,12.,.55,r3)*.15+crater(d,30.,.6,r4)*.065+fbm(p*17.,4)*.02; m=clamp(.5+.9*fbm(p*.8+5.,5)-.0,0.,1.); k=clamp(r1*.6+r2*.6+r3*.35,0.,1.); e=0.;
#elif ${kind}==8
  vec3 q=p*.8; for(int i=0;i<5;i++){ q+=.62*sin(q.yzx*1.7+float(i)*1.9+uSeed)+.3*fbm3(q*.7,3); } float v=q.x+q.y*.7+q.z*.4; m=.5+.5*sin(v*1.35); k=.5+.5*sin(v*3.7+q.z*2.); float r=ridged(q*.9,6); h=.5+.1*sin(v*2.7)+r*.16; e=pow(smoothstep(.72,1.,r),2.)*uX;
#endif
  o=vec4(h,m,e,k); }`

// ---- pass 2: colour (a = shininess) -------------------------------------------
const COLOR = kind => /* glsl */`
precision highp float; out vec4 o; ${NOISE}${FACE}
uniform samplerCube uH; uniform vec3 P[8]; uniform vec3 uSeed; uniform float uSea,uF,uX,uCap;
vec3 ramp(float x){ x=clamp(x,0.,1.)*7.; int i=int(min(floor(x),6.)); return mix(P[i],P[i+1],smoothstep(0.,1.,x-float(i))); }
void main(){
  vec3 d=faceDir(gl_FragCoord.xy); vec4 H=texture(uH,d); float h=H.r,m=H.g,e=H.b,k=H.a; vec3 c; float s=0.; float n=fbm(d*uF*9.+uSeed,5); float lat=abs(d.y)+n*.07;
#if ${kind}==0 || ${kind}==6 || ${kind}==7
  // P: abyss, sea, shallows, shore, lowland dry, lowland wet, highland, snow
  float sea=uSea; float dp=(sea-h);
  if(h<sea){ float t=dp/.34; c=mix(P[2],P[1],smoothstep(0.,.2,t)); c=mix(c,P[0],smoothstep(.12,.85,t)); c=mix(c,P[3],smoothstep(.045,0.,t)*.55); s=1.; }
  else { float t=(h-sea)/(1.-sea); vec3 low=mix(P[4],P[5],smoothstep(.36,.62,m+n*.25)); c=mix(P[3],low,smoothstep(.0,.05,t+n*.02)); c=mix(c,P[6],smoothstep(.3,.52,t+n*.16)); c*=.82+.36*k; c=mix(c,P[7],smoothstep(.62,.76,t+n*.16+lat*.22)); s=.05; }
  float cap=smoothstep(uCap,uCap+.09,lat+(h-sea)*.35); c=mix(c,P[7]*(.92+.12*n),cap); s=mix(s,.35,cap);
  #if ${kind}==7
    float pop=smoothstep(.0,.5,e); if(h>=sea) c=mix(c,mix(vec3(.2,.21,.23),vec3(.52,.5,.48),k),pop*.8*(1.-cap)); if(h>=sea) s=mix(s,.45,pop);
  #endif
#elif ${kind}==1
  c=ramp((h-.26)*1.75+(k-.5)*.22+n*.1); c=mix(c,P[7],smoothstep(.62,.86,m)*.35); c*=.86+.28*k; s=.04; c=mix(c,vec3(.95,.93,.9),smoothstep(uCap,uCap+.05,lat));
#elif ${kind}==2
  c=ramp(clamp((h-.35)*1.6+n*.3,0.,1.)*.55); c=mix(c,P[7],smoothstep(.62,.8,m)*.25); s=.3*smoothstep(.55,.35,h);
#elif ${kind}==3
  c=ramp((h-.3)*1.5+n*.12); c=mix(c,P[1],m*.75); c=mix(c,P[0],smoothstep(.55,.95,k)*.35); s=.55-.3*m;
#elif ${kind}==4
  c=ramp(m); c=mix(c,P[7],k*.55); c=mix(c,c*1.25,smoothstep(.5,.8,h)); c*=.86+.3*smoothstep(.3,.75,h); s=0.;
#elif ${kind}==5
  c=ramp((h-.3)*1.1+m*.45-.12); c=mix(c,P[7],k*.5); c*=.88+.3*n; s=.03;
#elif ${kind}==8
  c=ramp(m); c=mix(c,ramp(k),.35); c*=.8+.5*h; s=.5;
#endif
  o=vec4(sqrt(clamp(c,0.,1.)),s); }`

// ---- pass 3: normal (rgb) and glow (a) ----------------------------------------
const NORMAL = /* glsl */`
precision highp float; out vec4 o; ${FACE}
uniform samplerCube uH; uniform float uBump,uSea;
void main(){ vec3 d=faceDir(gl_FragCoord.xy); float px=1.5/uRes; vec3 t=normalize(abs(d.y)<.9?cross(d,vec3(0.,1.,0.)):cross(d,vec3(1.,0.,0.))), b=cross(d,t);
  float s=uSea; float a=max(texture(uH,d+t*px).r,s)-max(texture(uH,d-t*px).r,s), c=max(texture(uH,d+b*px).r,s)-max(texture(uH,d-b*px).r,s);
  vec3 n=normalize(d-(t*a+b*c)*uBump/(2.*px)); o=vec4(n*.5+.5,texture(uH,d).b); }`

// ---- clouds: r low deck, g high wisps -----------------------------------------
const CLOUD = /* glsl */`
precision highp float; out vec4 o; ${NOISE}${FACE}
uniform vec3 uSeed; uniform float uCover,uF,uSwirl;
void main(){ vec3 d=faceDir(gl_FragCoord.xy), q=d; 
  for(int i=0;i<9;i++){ vec3 r=h33(vec3(float(i)*5.1,uSeed.y*7.,8.)); float la=(r.x<.5?-1.:1.)*(.2+.75*r.z), lo=r.y*6.283; vec3 c=normalize(vec3(cos(lo)*cos(la),sin(la),sin(lo)*cos(la))); float R=.1+.24*r.z; vec3 v=q-c; float l=length(v)/R; float an=exp(-l*l*1.2)*4.6*uSwirl*sign(la); float cs=cos(an), sn=sin(an); q=q*cs+cross(c,q)*sn+c*dot(c,q)*(1.-cs); }
  vec3 p=vec3(q.x,q.y*1.7,q.z)*uF+uSeed; vec3 w=fbm3(p*.8+3.,4); p+=w*vec3(1.1,.4,1.1); float a=fbm(p,8); float r=ridged(p*1.7+5.,6); float v=a*1.05+(r-.42)*.42+uCover;
  float lo_=smoothstep(-.02,.42,v); float hi=smoothstep(.1,.75,fbm(vec3(q.x*2.,q.y*7.,q.z*2.)*uF*.7+w*2.2+30.,7)+.25+uCover*.6)*.7; o=vec4(lo_,hi,0.,1.); }`

const pass = (frag, uniforms) => new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: TRI, fragmentShader: frag, depthTest: false, depthWrite: false, uniforms: { uFace: u(0), uRes: u(1), ...uniforms } })

// ---- drawing -------------------------------------------------------------------
const VERT = /* glsl */`out vec3 vP; out vec3 vW; uniform float uR; void main(){ vP=position; vec4 w=modelMatrix*vec4(position*uR,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`
const LIGHT = /* glsl */`
uniform vec3 uC,uSun,uSunCol,uSun2,uSun2Col; uniform float uR; uniform vec4 uOcc[4]; uniform vec4 uRing; uniform sampler2D uRingTex; uniform float uRingA;
float soft(vec3 p,vec3 l,vec4 s){ vec3 v=s.xyz-p; float t=dot(v,l); if(t<=0.||s.w<=0.) return 1.; float d=length(v-l*t); return smoothstep(s.w*.9,s.w*1.12+t*.012,d); }
float eclipse(vec3 p,vec3 l){ float s=1.; for(int i=0;i<4;i++) s*=soft(p,l,uOcc[i]); return s; }
float ringShade(vec3 p,vec3 l){ if(uRingA<=0.) return 1.; float dn=dot(l,uRing.xyz); float t=dot(uC-p,uRing.xyz)/dn; if(t<0.) return 1.; vec3 h=p+l*t-uC; float r=(length(h)/uR-uRingA)/(uRing.w-uRingA); if(r<0.||r>1.) return 1.; return 1.-texture(uRingTex,vec2(r,.5)).a*.88; }
`
const SURF = /* glsl */`
precision highp float; precision highp sampler3D; in vec3 vP; in vec3 vW; out vec4 o; ${TEX3}${LIGHT}
uniform samplerCube uCol,uNor,uCld; uniform mat3 uSpin,uCSpin; uniform float uTime,uCloud,uGas,uNight,uGlowAlways,uDetail,uShine; uniform vec3 uGlow,uCloudCol,uAir,uAmb,uFlow;
vec3 lite(vec3 N,vec3 B,vec3 L,vec3 lc,float sh){ float g=dot(B,L); float a=max(dot(N,L),0.); a*=smoothstep(-.06,.16,g); return lc*a*sh; }
void main(){
  vec3 B=normalize(vP), d=uSpin*B, V=normalize(cameraPosition-vW); float dist=length(cameraPosition-vW);
  vec4 c,nm; 
  if(uGas>.5){ // bands slide past each other: two phases of the same map, cross-faded
    float sp=sin(d.y*uFlow.x+uFlow.y)*.6+sin(d.y*uFlow.x*2.3)*.4; float ph=uTime*uFlow.z, a=fract(ph), b=fract(ph+.5); 
    float A=(a-.5)*sp*.16, D=(b-.5)*sp*.16; vec3 d1=vec3(d.x*cos(A)-d.z*sin(A),d.y,d.x*sin(A)+d.z*cos(A)), d2=vec3(d.x*cos(D)-d.z*sin(D),d.y,d.x*sin(D)+d.z*cos(D)); float w=abs(a*2.-1.);
    c=mix(texture(uCol,d1),texture(uCol,d2),w); nm=mix(texture(uNor,d1),texture(uNor,d2),w); 
  } else { c=texture(uCol,d); nm=texture(uNor,d); }
  vec3 al=c.rgb*c.rgb; vec3 n=normalize(nm.rgb*2.-1.); float water=smoothstep(.8,.95,c.a);
  float px=dist/uR; float near=smoothstep(1.6,.05,px)*uDetail;
  if(near>.01){ vec3 q=d*uR*.03; vec4 a=t3(q)+t3(q*3.1)*.6+t3(q*9.7)*.4; n=normalize(n+a.xyz*.26*near*(1.-water*.8)); al*=1.+a.w*.3*near*(1.-water*.7); }
  vec3 N=normalize(n*uSpin); if(water>.5) N=normalize(mix(N,B,.6)+t3(d*uR*.05+uTime*.02).xyz*.018);
  float g=dot(B,uSun); float sh=eclipse(vW,uSun)*ringShade(vW,uSun);
  float cl=0.,hi=0.,cs=1.; vec3 cd=uCSpin*B; vec3 Lc=uCSpin*uSun;
  if(uCloud>0.){ vec3 off=(Lc-cd*dot(Lc,cd)); vec3 pv=uCSpin*(V-B*dot(V,B))/max(dot(V,B),.25)*-.004; vec4 k=texture(uCld,cd-pv); vec4 det=t3(cd*uR*.012)*.5+t3(cd*uR*.045)*.3; float e=det.x*.16*smoothstep(2.5,.2,px); cl=smoothstep(.04,.85,k.r+e*k.r)*uCloud; hi=k.g*uCloud*.5; 
    float s1=texture(uCld,cd-pv+off*.006).r, s2=texture(uCld,cd-pv+off*.018).r; cs=exp(-max(0.,s1-k.r*.55)*1.3-s2*.55*k.r); float gs=texture(uCld,cd+off*.012).r*uCloud; sh*=1.-0.; al*=1.; c.a*=1.-cl; sh=sh; al*=mix(1.,.42,gs*smoothstep(-.05,.3,g)); }
  vec3 l1=lite(N,B,uSun,uSunCol,sh); vec3 l2=lite(N,B,uSun2,uSun2Col,1.); vec3 amb=uAmb*(.6+.4*dot(N,V))+uAir*.05*smoothstep(-.3,.6,g)*uSunCol;
  vec3 col=al*(l1+l2+amb);
  vec3 Hh=normalize(V+uSun); float nh=max(dot(N,Hh),0.); float rough=mix(.36,.085,water); float a2=rough*rough; a2*=a2; float D=a2/(3.14159*pow(nh*nh*(a2-1.)+1.,2.)); float F=.03+.97*pow(1.-max(dot(V,Hh),0.),5.);
  col+=uSunCol*min(D*F*.25,40.)*c.a*uShine*max(dot(N,uSun),0.)*sh*smoothstep(-.02,.1,g);
  float fr=pow(1.-max(dot(N,V),0.),5.); col+=water*fr*uAir*uSunCol*.22*smoothstep(-.1,.3,g);
  float dark=smoothstep(.08,-.16,g); float gl=nm.a; col+=(uGlow*gl*gl+uGlow*uGlow.r*.0)*mix(dark*uNight,1.,uGlowAlways)*(1.-cl*.75);
  if(uCloud>0.){ vec3 cc=uCloudCol*(lite(B,B,uSun,uSunCol,sh)*(.35+.75*cs)*1.12+l2*.8+amb*1.2+uGlow*gl*dark*uNight*.12); col=mix(col,cc,clamp(cl+hi*(1.-cl)*.6,0.,.97)); }
  o=vec4(col,1.); }`

// single scattering with the Chapman approximation for the light path
const AIR = /* glsl */`
precision highp float; in vec3 vP; in vec3 vW; out vec4 o; uniform vec3 uBeta; uniform float uRa,uMie,uDensity,uAurora,uTime; uniform vec3 uAurCol,uAurCol2; uniform mat3 uSpin; precision highp sampler3D; ${TEX3}${LIGHT}
float chap(float X,float h,float c){ float q=sqrt(X+h); if(c>=0.) return q/(q*c+1.)*exp(-h); float x0=sqrt(max(1.-c*c,0.))*(X+h); return 2.*sqrt(x0)*exp(min(X-x0,30.))-q/(1.-c*q)*exp(-h); }
vec2 sph(vec3 ro,vec3 rd,float r){ float b=dot(ro,rd); float c=dot(ro,ro)-r*r; float h=b*b-c; if(h<0.) return vec2(1e9,-1e9); h=sqrt(h); return vec2(-b-h,-b+h); }
vec3 sc(vec3 ro,vec3 rd,float a,float b,float H,vec3 L,vec3 lc,out vec3 od){
  float X=uR/H; const int N=14; float dt=(b-a)/float(N); vec3 s=vec3(0.); od=vec3(0.); float mu=dot(rd,L); float ph=.0597*(1.+mu*mu); float g=.78; float pm=.119*(1.-g*g)/((2.+g*g))*(1.+mu*mu)/pow(1.+g*g-2.*g*mu,1.5)*3.;
  float jit=fract(52.98*fract(.0671*gl_FragCoord.x+.00584*gl_FragCoord.y));
  for(int i=0;i<N;i++){ vec3 p=ro+rd*(a+dt*(float(i)+jit)); float r=length(p); float h=max(r-uR,0.)/H; float de=exp(-h)*dt/H*uDensity; vec3 k=(uBeta+uMie)*de; od+=k*.5; float cx=chap(X,h,dot(p,L)/r)*uDensity; float shd=eclipse(p+uC,L)*ringShade(p+uC,L);
    vec3 tr=exp(-(uBeta*1.0+uMie*1.1)*min(cx,60.)-od); s+=tr*de*(uBeta*ph*2.9+uMie*pm*1.7+uBeta*.02)*shd; od+=k*.5; }
  return s*lc; }
void main(){
  vec3 ro=cameraPosition-uC, rd=normalize(vW-cameraPosition); vec2 A=sph(ro,rd,uRa), S=sph(ro,rd,uR); if(A.y<0.) discard; float a=max(A.x,0.), b=A.y; bool hit=S.x>0.&&S.x<1e8; if(hit) b=S.x; float H=(uRa-uR)*.2; vec3 od,od2; 
  vec3 c=sc(ro,rd,a,b,H,uSun,uSunCol,od); if(uSun2Col.r+uSun2Col.b>.01) c+=sc(ro,rd,a,b,H,uSun2,uSun2Col,od2);
  if(uAurora>0.){ // curtains over the poles
    float hs=uR+(uRa-uR)*.35; for(int i=0;i<9;i++){ float f=(float(i)+.5)/9.; vec2 Q=sph(ro,rd,hs+(uRa-uR)*.55*f); for(int s=0;s<2;s++){ float t=s==0?Q.x:Q.y; if(t<0.||t>1e8||(hit&&t>S.x)) continue; vec3 p=uSpin*normalize(ro+rd*t); float la=abs(p.y); vec4 n=t3(vec3(p.x*3.,p.z*3.,uTime*.02)); float ring=exp(-pow((la-.86-n.x*.07)/.055,2.)); float cur=pow(1.-abs(t3(vec3(p.x*7.+n.y*1.2,p.z*7.+n.z*1.2,uTime*.05+4.)).x),7.); float day=smoothstep(.15,-.25,dot(normalize(ro+rd*t),uSun)); c+=mix(uAurCol,uAurCol2,f)*ring*cur*(1.-f)*day*uAurora*.42; } } }
  float al=1.-exp(-dot(od,vec3(.3333))); o=vec4(c,clamp(al*(hit?1.:.85),0.,1.)); }`

const RING_F = /* glsl */`
precision highp float; precision highp sampler3D; in vec3 vP; in vec3 vW; out vec4 o; ${TEX3}
uniform vec3 uC,uSun,uSunCol,uAmb; uniform float uR,uIn,uOut,uTime; uniform sampler2D uTex; uniform float uFade;
void main(){ vec3 q=vW-uC; float rr=length(q)/uR; float x=(rr-uIn)/(uOut-uIn); if(x<0.||x>1.) discard; vec4 t=texture(uTex,vec2(x,.5)); vec3 V=normalize(cameraPosition-vW); float dist=length(cameraPosition-vW);
  float gr=smoothstep(3500.,300.,dist); vec4 n=t3(q*.02)*.6+t3(q*.071)*.5+t3(q*.23)*.4*gr; float a=t.a*(1.+n.x*.35*gr);
  // clumps and spokes
  a*=1.+.14*t3(vec3(q*.0045)).y;
  float tt=dot(-q,uSun); vec3 cl=q+uSun*tt; float sh=tt>0.?smoothstep(uR*.97,uR*1.03,length(cl)):1.;
  float side=dot(V,vec3(0.))+sign(dot(V,normalize(cross(dFdx(vW),dFdy(vW))))); float lit=.62+.38*abs(uSun.y); float mu=dot(-V,uSun); float fwd=pow(max(mu,0.),14.)*3.2+pow(max(mu,0.),3.)*.7; vec3 c=t.rgb*(uSunCol*sh*(lit*.55+fwd*(1.-a*.6))+uAmb*.7);
  float gz=abs(dot(V,normalize(cross(dFdx(vW),dFdy(vW))))); a=1.-pow(1.-clamp(a,0.,.98),1./max(gz,.12)*.6+.4); a*=smoothstep(uFade*.12,uFade,dist);
  o=vec4(c*a,a); }`

export class PlanetFactory {
  constructor(noise, tier) {
    this.noise = noise; this.tier = tier; this.temp = new Map(); this.mats = {}
    const s = () => ({ uSeed: u(new THREE.Vector3()), uF: u(1.5), uSea: u(0), uRough: u(1), uX: u(0), uCap: u(2) })
    this.passes = kind => {
      const k = KINDS.indexOf(kind)
      return this.mats[kind] ||= { h: pass(HEIGHT(k), s()), c: pass(COLOR(k), { ...s(), uH: u(null), P: u([0, 1, 2, 3, 4, 5, 6, 7].map(() => new THREE.Color())) }) }
    }
    this.nor = pass(NORMAL, { uH: u(null), uBump: u(.05), uSea: u(0) })
    this.cloud = pass(CLOUD, { uSeed: u(new THREE.Vector3()), uCover: u(0), uF: u(2), uSwirl: u(1) })
    this.sphere = new THREE.SphereGeometry(1, tier.seg * 2, tier.seg)
    this.shell = new THREE.IcosahedronGeometry(1, 5)
    this.black = new THREE.CubeTexture(); this.pool = new Map()
    const px = new Uint8Array([0, 0, 0, 0]); this.none = new THREE.DataTexture(px, 1, 1); this.none.needsUpdate = true
    this.noCube = cubeTarget(1, { mips: false })
  }
  tempFor(n) { if (!this.temp.has(n)) this.temp.set(n, cubeTarget(n, { type: THREE.HalfFloatType, mips: false })); return this.temp.get(n) }
  take(n, fmt) { const k = n + (fmt || ''); const p = this.pool.get(k); return p?.pop() || cubeTarget(n, fmt ? { format: THREE.RGFormat } : {}) }
  give(t, n, fmt) { const k = n + (fmt || ''); if (!this.pool.has(k)) this.pool.set(k, []); this.pool.get(k).push(t) }

  // materials the bake will need, so they can be compiled ahead of time without a hitch
  prep(spec) { const p = this.passes(spec.kind); return [p.h, p.c, this.nor, this.cloud] }

  make(spec, baker, size) {
    const n = Math.max(64, size), { h, c } = this.passes(spec.kind), H = this.tempFor(n)
    const col = this.take(n), nor = this.take(n), cn = Math.max(64, n >> (n > 512 ? 1 : 0)), cld = spec.cloud ? this.take(cn, 'rg') : null
    const tiles = Math.max(1, Math.round(n / 256))
    baker.cube(H, h, tiles * 2, () => { const U = h.uniforms; U.uSeed.value.set(...spec.seed); U.uF.value = spec.freq; U.uSea.value = spec.sea ?? 0; U.uRough.value = spec.rough ?? 1; U.uX.value = spec.x ?? 0 })
    baker.cube(col, c, tiles, () => { const U = c.uniforms; U.uH.value = H.texture; U.uSeed.value.set(...spec.seed); U.uF.value = spec.freq; U.uSea.value = spec.sea ?? 0; U.uX.value = spec.x ?? 0; U.uCap.value = spec.cap ?? 2; spec.pal.forEach((p, i) => U.P.value[i].set(p)) })
    baker.cube(nor, this.nor, 1, () => { const U = this.nor.uniforms; U.uH.value = H.texture; U.uBump.value = spec.bump ?? .06; U.uSea.value = ['terra', 'exotic', 'city'].includes(spec.kind) ? spec.sea : 0 })
    if (cld) baker.cube(cld, this.cloud, tiles, () => { const U = this.cloud.uniforms; U.uSeed.value.set(spec.seed[1] + 9, spec.seed[2], spec.seed[0]); U.uCover.value = spec.cover ?? 0; U.uF.value = spec.cfreq ?? 1.9; U.uSwirl.value = spec.swirl ?? 1 })
    return new Planet(this, spec, { col, nor, cld, n, cn })
  }
}

export class Planet {
  constructor(f, spec, maps) {
    this.f = f; this.spec = spec; this.maps = maps; this.r = spec.r; this.group = new THREE.Group(); this.angle = spec.spin0 || 0
    const L = this.light = {
      uC: u(new THREE.Vector3()), uSun: u(new THREE.Vector3(1, 0, 0)), uSunCol: u(new THREE.Vector3(3, 3, 3)), uSun2: u(new THREE.Vector3(1, 0, 0)), uSun2Col: u(new THREE.Vector3()), uR: u(spec.r),
      uOcc: u([0, 1, 2, 3].map(() => new THREE.Vector4())), uRing: u(new THREE.Vector4(0, 1, 0, 2)), uRingTex: u(f.none), uRingA: u(0)
    }
    const U = this.U = {
      ...L, uN3: u(f.noise), uCol: u(maps.col.texture), uNor: u(maps.nor.texture), uCld: u((maps.cld || f.noCube).texture), uSpin: u(new THREE.Matrix3()), uCSpin: u(new THREE.Matrix3()), uTime: u(0),
      uCloud: u(spec.cloud || 0), uGas: u(spec.kind === 'gas' ? 1 : 0), uNight: u(spec.night ?? 0), uGlowAlways: u(spec.glowAlways ?? 0), uDetail: u(spec.kind === 'gas' ? .0 : 1), uShine: u(spec.shine ?? 1), uGlow: u(new THREE.Color(spec.glow || '#000').multiplyScalar(spec.glowI ?? 1)),
      uCloudCol: u(new THREE.Color(spec.cloudCol || '#fff')), uAir: u(new THREE.Color(spec.air?.color || '#000')), uAmb: u(new THREE.Vector3(.01, .01, .012)), uFlow: u(new THREE.Vector3(9 + spec.seed[0] % 5, spec.seed[1], .02))
    }
    this.surf = new THREE.Mesh(f.sphere, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VERT, fragmentShader: SURF, uniforms: U }))
    this.surf.frustumCulled = false; this.group.add(this.surf)
    if (spec.air) {
      const c = new THREE.Color(spec.air.color), d = spec.air.density ?? 1
      const beta = new THREE.Vector3(c.r, c.g, c.b).multiplyScalar(.26 / Math.max(.08, (c.r + c.g + c.b) / 3) * .5)
      this.ra = spec.r * (1 + (spec.air.height ?? .07))
      this.airMat = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VERT.replace('position*uR', 'position*uRs'). replace('uniform float uR;', 'uniform float uRs;'), fragmentShader: AIR, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
        uniforms: { ...L, uN3: U.uN3, uSpin: U.uSpin, uTime: U.uTime, uBeta: u(beta), uRa: u(this.ra), uRs: u(this.ra * 1.012), uMie: u(spec.air.mie ?? .05), uDensity: u(d), uAurora: u(spec.aurora ?? 0), uAurCol: u(new THREE.Color(spec.aurCol || '#3dffa8')), uAurCol2: u(new THREE.Color(spec.aurCol2 || '#b14dff')) } })
      this.air = new THREE.Mesh(f.shell, this.airMat); this.air.frustumCulled = false; this.air.renderOrder = 5; this.group.add(this.air)
    }
    if (spec.ring) this.addRing(spec.ring)
    this.axis = new THREE.Vector3(...(spec.axis || [.2, 1, .1])).normalize()
    this.tilt = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), this.axis); this._q = new THREE.Quaternion(); this._m = new THREE.Matrix4()
  }
  addRing(R) {
    // radial profile: gaps, ringlets and a slow colour drift
    const N = 1024, d = new Uint8Array(N * 4); let s = Math.floor(R.seed * 1e6) + 7
    const rnd = () => ((s = Math.imul(s ^ (s >>> 15), 2246822519) + 3266489917 | 0) >>> 0) / 4294967296
    const layer = (n) => { const a = Array.from({ length: n + 2 }, rnd); return x => { const f = x * n, i = f | 0, t = f - i; return a[i] + (a[i + 1] - a[i]) * t * t * (3 - 2 * t) } }
    const ls = [layer(6), layer(17), layer(53), layer(160), layer(420)], gaps = Array.from({ length: 5 }, () => [rnd(), .004 + rnd() * rnd() * .04])
    const cols = R.cols.map(c => new THREE.Color(c)), t = new THREE.Color()
    for (let i = 0; i < N; i++) {
      const x = i / (N - 1); let a = ls[0](x) * .5 + ls[1](x) * .32 + ls[2](x) * .22 + ls[3](x) * .16 + ls[4](x) * .12
      a = Math.pow(Math.max(0, a - .22) * 1.35, 1.25) * (R.dens ?? 1)
      for (const [g, w] of gaps) a *= 1 - Math.exp(-(((x - g) / w) ** 2)) * .96
      a *= Math.min(1, x / .04) * Math.min(1, (1 - x) / .06)
      const k = Math.min(.999, Math.max(0, ls[1](x) * .6 + x * .4)) * (cols.length - 1), j = k | 0; t.copy(cols[j]).lerp(cols[j + 1], k - j).multiplyScalar(.75 + .5 * ls[3](x))
      d.set([t.r, t.g, t.b].map(v => Math.min(255, Math.max(0, v * 255))), i * 4); d[i * 4 + 3] = Math.min(245, a * 255)
    }
    const tex = new THREE.DataTexture(d, N, 1); tex.magFilter = tex.minFilter = THREE.LinearFilter; tex.needsUpdate = true
    this.ringTex = tex; this.profile = d
    const n = new THREE.Vector3(...(this.spec.axis || [.2, 1, .1])).normalize(); this.ringN = n
    this.light.uRing.value.set(n.x, n.y, n.z, R.outer); this.light.uRingTex.value = tex; this.light.uRingA.value = R.inner
    const g = new THREE.RingGeometry(R.inner * .98, R.outer * 1.02, 180, 1); g.rotateX(-Math.PI / 2)
    const m = this.ringMat = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VERT, fragmentShader: RING_F, side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      uniforms: { uC: this.light.uC, uSun: this.light.uSun, uSunCol: this.light.uSunCol, uAmb: this.U.uAmb, uR: this.light.uR, uN3: this.U.uN3, uIn: u(R.inner), uOut: u(R.outer), uTex: u(tex), uTime: this.U.uTime, uFade: u(420) } })
    this.ring = new THREE.Mesh(g, m); this.ring.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), n); this.ring.frustumCulled = false; this.ring.renderOrder = 4; this.group.add(this.ring)
  }
  update(dt, time, cam) {
    const s = this.spec; this.angle += dt * (s.spin ?? .004)
    const set = (m3, a) => { this._q.setFromAxisAngle(this.axis, a).multiply(this.tilt).invert(); m3.setFromMatrix4(this._m.makeRotationFromQuaternion(this._q)) }
    set(this.U.uSpin.value, this.angle); set(this.U.uCSpin.value, this.angle * 1.25 + time * .0012)
    this.U.uTime.value = time
    this.light.uC.value.copy(this.group.position)
    if (this.air) {
      const D = cam.distanceTo(this.group.position), inside = D < this.ra * 1.03
      this.airMat.side = inside ? THREE.BackSide : THREE.FrontSide; this.airMat.depthTest = !inside
      this.air.renderOrder = 5 - D * 1e-6
    }
    if (this.ring) { // the ring must be sorted against the air: the near half covers it
      const above = cam.clone().sub(this.group.position); this.ring.renderOrder = above.length() > this.r * (s.ring.inner + .1) ? 6 : 4
    }
  }
  dispose() {
    const { col, nor, cld, n, cn } = this.maps
    this.f.give(col, n); this.f.give(nor, n); if (cld) this.f.give(cld, cn, 'rg')
    this.surf.material.dispose(); this.airMat?.dispose(); if (this.ring) { this.ringTex.dispose(); this.ring.geometry.dispose(); this.ringMat.dispose() }
    this.group.removeFromParent()
  }
}

// ---- stars ------------------------------------------------------------------------
const SUN_F = /* glsl */`
precision highp float; precision highp sampler3D; in vec3 vP; in vec3 vW; out vec4 o; ${TEX3} uniform vec3 uA,uB; uniform float uTime,uI;
void main(){ vec3 d=normalize(vP), V=normalize(cameraPosition-vW); float mu=max(dot(d,V),0.); vec3 p=d*5.; vec4 w=t3(p*.8+uTime*.02); vec4 a=t3(p*2.+w.xyz*.8+uTime*.035), b=t3(p*6.+a.xyz*.7-uTime*.05), c=t3(p*17.+uTime*.06); float g=.5+a.x*.4+b.y*.28+c.z*.16; float spots=smoothstep(.35,.62,w.w*.8+a.w*.3); g=mix(g,.08,spots*.75);
  vec3 col=mix(uB,uA,smoothstep(.1,.95,g)); col+=uA*pow(max(1.-abs(b.w)*1.6,0.),5.)*.9; col*=mix(.45,1.15,pow(mu,.5)); o=vec4(col*uI,1.); }`
const CORONA_F = /* glsl */`
precision highp float; precision highp sampler3D; in vec2 q; out vec4 o; ${TEX3} uniform vec3 uA,uB; uniform float uTime,uI,uK;
void main(){ float r=length(q); if(r>1.) discard; vec2 e=q/r; float x=r*uK; float lim=max(x-1.,0.); vec4 n=t3(vec3(e*2.2,x*.5-uTime*.06)), m=t3(vec3(e*6.,x*.9-uTime*.09)); float ray=.65+n.x*.6+m.y*.4; float g=exp(-lim*2.1)*1.2*ray+.16/(1.+lim*lim*1.6)+exp(-lim*13.)*1.6; float prom=pow(max(1.-abs(n.y+m.x*.4)*2.4,0.),3.)*exp(-lim*6.)*1.6; g*=smoothstep(1.,.35,r)*smoothstep(.985,1.0,x); vec3 c=mix(uB,uA,exp(-lim*3.))*g+uB*prom*step(1.,x); o=vec4(c*uI,1.); }`

export class Sun {
  constructor(noise, spec) {
    this.spec = spec; this.r = spec.r; this.group = new THREE.Group()
    const A = u(new THREE.Color(spec.a)), B = u(new THREE.Color(spec.b)), T = this.T = u(0), N = u(noise)
    this.body = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 32), new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VERT, fragmentShader: SUN_F, uniforms: { uA: A, uB: B, uTime: T, uN3: N, uI: u(spec.i ?? 9), uR: u(spec.r) } }))
    const K = 5
    this.corona = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uA: A, uB: B, uTime: T, uN3: N, uI: u((spec.i ?? 9) * .42), uK: u(K), uS: u(spec.r * K) },
      vertexShader: 'out vec2 q; uniform float uS; void main(){ q=position.xy; vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.); vec3 f=normalize(c.xyz), r=normalize(cross(f,vec3(0.,1.,0.))), t=cross(r,f); gl_Position=projectionMatrix*vec4(c.xyz+(r*q.x+t*q.y)*uS,1.); }', fragmentShader: CORONA_F }))
    for (const m of [this.body, this.corona]) { m.frustumCulled = false; this.group.add(m) }
    this.corona.renderOrder = 2
  }
  update(dt, time) { this.T.value = time }
  dispose() { this.body.geometry.dispose(); this.body.material.dispose(); this.corona.geometry.dispose(); this.corona.material.dispose(); this.group.removeFromParent() }
}
