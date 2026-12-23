// The water: one continuous mesh from horizon to horizon with the breaking wave folded into it.
import { THREE, SH, rt } from './gfx.js';
import { COMMON, ENV, FOG, WAVE } from './glsl.js';
import { NU, NT, buildLight } from './waveprofile.js';
import { COURSE_N, profileData } from './wavefield.js';

const VS = /* glsl */`
in float ax; in float au;
uniform float uCx,uSpace; uniform sampler2D uD0,uD1,uD2; uniform vec3 uL; uniform float uChop,uFaceChop;
uniform sampler2D uFoamTex; uniform vec3 uCam;
out vec3 vP,vN,vTs; out vec2 vMat; out float vT,vU,vH,vHol,vFoam,vFace,vEnv,vLumpA; out vec4 vScr;
vec3 lastP; vec4 lastProf;
vec3 waveAt(float x,float u,out vec4 pr,out float T,out vec4 sc,out float e){
  sc=sect(x);T=stageOf(x,sc.x);
  // torn, uneven lip
  float rag=(n1(x*1.1/sqrt(uH0))*.13+n1(x*2.9/sqrt(uH0))*.05)*uRag*smoothstep(-.35,.35,T)*(1.-smoothstep(3.,6.,T));
  float lipZone=smoothstep(.30,.42,u)*(1.-smoothstep(.50,.60,u));
  pr=profAt(u,T+rag*lipZone,sc.y);
  e=envelope(x);
  vec3 p=vec3(x,pr.y*sc.x*e,pr.x*sc.x+crestZ(x,sc.w));
  float k=u<0.?-u:u>1.?u-1.:0.;
  if(k>0.){float d=2.2*uSpace*(exp(k*7.6)-1.);p.z+=u<0.?-d:d;p.y*=exp(-d/(4.*sc.x));pr.w+=(u<0.?-d:d)/sc.x;pr.z*=exp(-d/((u<0.?22.:3.)*sc.x));}
  return p;
}
void main(){
  float a=abs(ax),x=uCx+sign(ax)*uSpace*2.9*(exp(a*7.3)-1.),u=au;
  vec4 pr,sc,q,s2;float T,e,t2,e2;
  vec3 P=waveAt(x,u,pr,T,sc,e);
  float ex=max(.05,.02*abs(x-uCx))*1.2,eu=.0035;
  vec3 Px=waveAt(x+ex,u,q,t2,s2,e2)-waveAt(x-ex,u,q,t2,s2,e2);
  vec3 Pu=waveAt(x,u+eu,q,t2,s2,e2)-waveAt(x,u-eu,q,t2,s2,e2);
  vec3 N=-normalize(cross(Px,Pu)),Ts=normalize(Pu),Tx=normalize(Px);
  float mz=uWz+crestZ(x,sc.w)+pr.w*sc.x;
  vMat=vec2(x,mz);
  float core=step(0.,u)*step(u,1.);
  // how much this vertex belongs to the standing-up face rather than open water
  float face=core*smoothstep(.10,.40,abs(pr.y))*e; face=max(face,core*smoothstep(.12,.5,1.-N.y));
  float dist=length(P-uCam);
  float lod=max(0.,log2(max(dist*.012,.02)*24./uL.x*1.));
  vec3 d0=textureLod(uD0,vMat/uL.x,lod).xyz;
  vec3 d1=textureLod(uD1,vMat/uL.y,lod+2.).xyz*exp(-dist*.006);
  vec3 d2=textureLod(uD2,vMat/uL.z,3.).xyz*exp(-dist*.03);
  float k=mix(uChop,uFaceChop,face);
  vec3 D=d0*mix(uChop,uFaceChop*.7,face)+(d1+d2)*k;
  P+=N*D.y+(Tx*D.x+Ts*D.z)*(1.-face);
  // whitewater boils: displace along the normal with rolling billows
  float bore=pr.z*smoothstep(.25,.7,pr.z)*smoothstep(1.1,2.6,T+ (1.-sc.y)*1.4)*core;
  vec2 rc=vec2(x,pr.w*sc.x+uWz*.35);vec2 bu=rc/(2.6*sqrt(sc.x));
  float bl=textureLod(uFoamTex,bu*.13+.2,2.5).a*.9+textureLod(uFoamTex,bu*.30,2.).b*.75+textureLod(uFoamTex,bu*.83+vec2(uTime*.07,0.),1.5).b*.42;
  float lump=(bl-1.02)*bore*smoothstep(-.02,.22,pr.y)*.52*sc.x*(1.-.5*smoothstep(4.,18.,T));
  P+=N*lump+vec3(0.,max(0.,lump)*.45,0.);
  vLumpA=bore*mix(.55,1.45,saturate((bl-.6)/.9));
  vP=P;vN=N;vTs=Ts;vT=T;vU=u;vH=sc.x;vHol=sc.y;vFoam=pr.z;vFace=face;vEnv=e;
  gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);vScr=gl_Position;
}`;

const FS = /* glsl */`
precision highp float; precision highp sampler2D;
in vec3 vP,vN,vTs; in vec2 vMat; in float vT,vU,vH,vHol,vFoam,vFace,vEnv,vLumpA; in vec4 vScr;
layout(location=0) out vec4 o;
uniform sampler2D uS0,uS1,uS2,uFoamTex,uOpaque,uOpaqueZ,uLight; uniform vec3 uL,uCam; uniform float uChop,uNear,uFar,uUnder,uRough,uGlow,uNight;
uniform vec3 uAbsorb,uScatter,uDeep,uFoamCol; uniform vec2 uRes; uniform vec4 uOcc[20]; uniform vec4 uOccB; uniform int uNOcc; uniform highp mat4 projectionMatrix; uniform vec2 uLightSize; uniform float uStreak,uDrift,uRider; uniform vec4 uGlowAt[6];
${'' /* light tables are stored as [mellow | hollow] rows */}
vec4 lightAt(){
  float q=clamp((asinh((vT-1.4)/1.2)-QLO)/QSP,0.,1.),h=uLightSize.y*.5;
  float v0=(q*(h-1.)+.5)/uLightSize.y,u=(clamp(vU,0.,1.)*(uLightSize.x-1.)+.5)/uLightSize.x;
  return mix(textureLod(uLight,vec2(u,v0),0.),textureLod(uLight,vec2(u,v0+.5),0.),clamp(vHol,0.,1.));
}
vec3 relief(vec2 p,float e){float h=texture(uFoamTex,p).b;return vec3(h,(texture(uFoamTex,p+vec2(e,0.)).b-h)/e,(texture(uFoamTex,p+vec2(0.,e)).b-h)/e);}
float linZ(float d){return uNear*uFar/(uFar-d*(uFar-uNear));}
// closest approach of a ray to a segment: (distance along the ray, gap)
vec2 rayCap(vec3 o,vec3 d,vec3 a,vec3 b){vec3 u=b-a,w=o-a;float uu=dot(u,u)+1e-5,du=dot(d,u),dw=dot(d,w),uw=dot(u,w),D=uu-du*du;float s=D>1e-4?clamp((uw-du*dw)/D,0.,1.):0.;float t=max(s*du-dw,0.);s=clamp((uw+t*du)/uu,0.,1.);t=max(s*du-dw,0.);return vec2(s*du-dw,length(w+d*t-u*s));}
vec3 posAt(vec2 uv,float z){return uCam+(vec4((uv*2.-1.)*z/vec2(projectionMatrix[0][0],projectionMatrix[1][1]),-z,0.)*viewMatrix).xyz;}
float ggx(float nh,float a){float a2=a*a,d=nh*nh*(a2-1.)+1.;return a2/(PI*d*d);}
void main(){
  vec3 V=uCam-vP;float dist=length(V);V/=dist;
  vec3 N=normalize(vN);bool under=!gl_FrontFacing;
  vec3 Ts=normalize(vTs-N*dot(vTs,N)),Tx=normalize(cross(Ts,N));if(Tx.x<0.)Tx=-Tx;
  float inCore=step(0.,vU)*step(vU,1.);
  // ---- detail normal
  float nearF=exp(-dist*.010),nn=exp(-dist*.045);
  vec2 s=texture(uS0,vMat/uL.x).xy*mix(uChop,.16,vFace)+texture(uS1,vMat/uL.y).xy*mix(uChop,.34,vFace)*(.25+.75*nearF)+texture(uS2,vMat/uL.z).xy*mix(uChop,.60,vFace)*nn;
  // water being drawn up a steep face stretches into ribs
  // the falling edge of the lip frays into threads
  float lipD=abs(vU-.46),lipE=smoothstep(-.25,.35,vT)*(1.-smoothstep(3.2,4.6,vT))*vEnv,lipF=0.;
  if(lipE>.01&&lipD<.06){float iq=1./sqrt(uH0);float th=texture(uFoamTex,vec2(vMat.x*1.15*iq,vT*.10+uTimeF*.03)).b*.45+texture(uFoamTex,vec2(vMat.x*3.4*iq+vU*2.,vU*7.-uTimeF*.25)).r*.65;
    if(lipD<.020*lipE*smoothstep(.34,.80,th))discard;lipF=lipE*(1.-smoothstep(.008,.045,lipD+.012*th));}
  float rib=vFace*smoothstep(-7.,-.5,vT)*(1.-smoothstep(3.2,5.,vT));
  vec2 ru=vec2(vMat.x*.62,vMat.y*.060)/pow(uH0*.4,.6);
  float r0=texture(uFoamTex,ru).a,r1=texture(uFoamTex,ru+vec2(.012,0.)).a,r2=texture(uFoamTex,ru*vec2(3.1,1.7)+.31).a,r3=texture(uFoamTex,ru*vec2(3.1,1.7)+.31+vec2(.012,0.)).a;
  s.x+=((r1-r0)*2.6+(r3-r2)*1.3)*rib*uStreak*(.35+.65*nearF);
  vec3 n=normalize(N-Tx*s.x-Ts*s.y);
  vec4 L=lightAt();
  float cor=inCore*vEnv*smoothstep(1.,.90,vU)*smoothstep(0.,.12,vU);
  float sunVis=mix(1.,L.x,cor*smoothstep(-9.,-3.,vT)*step(0.,vU)),skyVis=mix(1.,L.y,cor);
  float sunThick=mix(0.,L.z*vH,cor),thin=mix(9.,(L.w+6.*exp(-max(vP.y/vH,0.)*5.2))*vH,cor);
  // ---- shadow and reflection of the surfer (a chain of spheres)
  float occS=1.,occR=1.;
  vec3 gN=under?-n:n; vec3 R=reflect(-V,gN);
  if(uNOcc>0){vec3 cb=uOccB.xyz-vP;float tb=dot(cb,uSunDir),rb=uOccB.w;bool sH=tb>-rb&&length(cb-uSunDir*max(tb,0.))<rb+.4;float tr2=dot(cb,R);bool rH=tr2>-rb&&length(cb-R*max(tr2,0.))<rb+.3;
    if(sH||rH)for(int i=0;i<uNOcc;i++){vec4 A=uOcc[i*2],B=uOcc[i*2+1];vec2 q;
      if(sH){q=rayCap(vP,uSunDir,A.xyz,B.xyz);if(q.x>-.1)occS*=smoothstep(A.w*.75-.01*q.x,A.w*1.12+.045*q.x+.015,q.y);}
      if(rH){q=rayCap(vP,R,A.xyz,B.xyz);if(q.x>0.)occR*=1.-.85*(1.-smoothstep(A.w*.7,A.w*1.2+.04*q.x,q.y));}}}
  sunVis*=occS;
  vec3 sunC=uSunCol*sunVis;
  vec3 ambUp=irradiance(vec3(0,1,0))*skyVis,ambN=irradiance(n)*mix(.35,1.,skyVis);

  if(under){
    // looking up through the surface
    vec3 nn2=-n;vec3 T2=refract(-V,nn2,1.333);float c=saturate(dot(V,nn2));
    float fr=T2==vec3(0.)?1.:.02+.98*pow(1.-c,4.);
    vec3 outc=T2==vec3(0.)?vec3(0.):envLod(T2,1.)+uSunCol*6.*pow(saturate(dot(T2,uSunDir)),900.);
    float body=exp(-min(thin,6.)*.35);
    vec3 inC=uScatter*(ambUp*1.2+uSunCol*.18);
    vec3 col=mix(outc*mix(vec3(1.),vec3(.55,.95,1.),.5)*body,inC*1.3,fr);
    float fo=saturate(vFoam*1.2);float lc=texture(uFoamTex,vMat/6.).r;
    float a=smoothstep(1.-fo,1.-fo+.35,lc)*step(.02,fo);
    col=mix(col,(ambUp*.35+uSunCol*.12)*vec3(.7,.95,1.),a*.75);
    o=vec4(col,1.);return;
  }

  float nv=saturate(dot(n,V));nv=max(nv,.02);
  float rough=uRough*mix(1.,.62,vFace)+.10*smoothstep(20.,700.,dist)+.05*(1.-exp(-dist*.02));
  // ---- refraction
  vec2 uv=vScr.xy/vScr.w*.5+.5;float zS=vScr.w;
  vec3 vn=(viewMatrix*vec4(normalize(mix(N,n,.14)),0.)).xyz; // fine ripples would shred what is seen through them
  vec2 off=vn.xy*vec2(uRes.y/uRes.x,1.)*.55/(1.+zS*.25);
  float zO=linZ(texture(uOpaqueZ,uv).r),wet=max(zO-zS,0.);
  off*=smoothstep(0.,1.2,wet);
  // shrink the offset until it lands on something under this surface, never on the rider, the far shore or the sky
  vec2 uv2=uv;float z2=zO,zLim=zS+4.*max(zO-zS,0.)+2.;
  for(int i=0;i<4;i++){vec2 q=clamp(uv+off,.002,.998);float z=linZ(texture(uOpaqueZ,q).r);
    if(z>=zS&&(z<zLim||zO>uFar*.5)&&!(z<uFar*.5&&dot(posAt(q,z)-vP,N)>.02)&&!(uRider>.5&&texture(uOpaque,q).a<.75)){uv2=q;z2=z;break;}off*=.42;}
  wet=max(z2-zS,0.)*length(uCam-vP)/max(zS,.01);
  vec3 bg=texture(uOpaque,uv2).rgb;
  bool sky=z2>uFar*.9;
  // looking through the standing wave: the exit is the back of the wave, not the sea floor
  float bodyPath=thin*1.05+.10;
  float seeThru=cor*vFace*smoothstep(-6.,-2.,vT);
  float path=mix(wet,min(wet,bodyPath),seeThru);
  if(sky)path=mix(max(path,60.),bodyPath,seeThru);
  // light that comes through the wave is blurred by it
  vec3 back0=envLod(normalize(-V+vec3(n.x*.25,.12+n.y*.1,n.z*.2)),4.5);
  float farB=sky?1.:smoothstep(bodyPath+1.,bodyPath+8.,wet);
  bg=mix(bg,mix(bg,back0,smoothstep(.10,.9,bodyPath)),seeThru*farB);
  vec3 tr=exp(-uAbsorb*path)*mix(1.,exp(-path*.45),seeThru);
  // ---- light scattered inside the water
  float back=pow(saturate(dot(-V,uSunDir)*.5+.5),4.);
  vec3 sunIn=uSunCol*exp(-uAbsorb*(sunThick*1.15+.2))*occS;
  // direct light entering a lit surface vs light transmitted from the far side
  float litTop=sunVis*saturate(dot(N,uSunDir)+.25);
  vec3 through=sunIn*(1.-sunVis*.6)*cor*smoothstep(-9.,-2.,vT);
  float phase=.30+2.4*back;
  vec3 scat=uScatter*(ambUp*1.05+uSunCol*litTop*.42+through*phase*.85*smoothstep(3.2*vH*.5,0.,sunThick*.5));
  vec3 inC=scat*(1.-exp(-(uAbsorb+.10)*path*1.35));
  vec3 body=bg*tr+inC;
  // thin lip edges glow
  body+=uScatter*through*exp(-sunThick*1.6)*(.5+3.2*back)*.55*vFace;

  // ---- reflection
  float al=rough;float F=.02+.98*pow(1.-nv,5.*exp(-2.2*al))/(1.+18.*pow(al,1.5));
  vec3 Rr=R;Rr.y=abs(Rr.y)+.02;Rr=normalize(Rr);
  vec3 rf=envLod(Rr,clamp(log2(1.+al*42.),0.,uEnvMax-3.));
  // the wave face itself blocks the low sky for the trough in front of it
  float fz=max(vP.z-crestZ(vP.x,0.),0.05),wall=max(vH*.88*vEnv-vP.y,0.)/fz*smoothstep(-10.,-2.,vT);
  float blk=(1.-smoothstep(wall*.55,wall*1.25+1e-4,Rr.y/max(-Rr.z,.05)))*step(Rr.z,0.)*(1.-vFace)*step(.5,vU)*smoothstep(.0,.04,wall);
  vec3 wallC=uScatter*(ambUp*.9+uSunCol*.14)+uDeep*ambUp*.5;
  // inside the tube only the opening down the line is bright
  float tube=cor*smoothstep(.5,1.4,vT)*smoothstep(.55,.62,vU)*(1.-smoothstep(.9,1.,vU));
  float open=smoothstep(-.15,.75,R.x+R.z*.35-.25*(vT-1.))*mix(1.,.65,saturate(vT*.2));
  rf=mix(rf,mix(wallC*1.2,rf,open),tube);
  rf=mix(rf,wallC,blk*.88);
  rf*=occR;
  vec3 col=mix(body,rf,F*mix(1.,.9,vFace));
  // sun glitter
  vec3 h=normalize(V+uSunDir);float nh=saturate(dot(n,h)),nl=saturate(dot(n,uSunDir));
  float ag=clamp(al*1.0+.012,.03,.4);
  float sp=ggx(nh,ag)*(.02+.98*pow(1.-saturate(dot(V,h)),5.))*.25/max(.12,nv*nl+.12);
  col+=sunC*min(sp*nl,60.)*.9;

  // ---- foam
  float J=texture(uS0,vMat/uL.x).w*.5+texture(uS1,vMat/uL.y).w*.5;
  float caps=smoothstep(.62,.30,J)*uChop*.85*(1.-vFace);
  float old=texture(uFoamTex,vMat/97.).a;
  float drift=(1.-inCore*vFace)*smoothstep(.50,.72,old)*uDrift*exp(-abs(vP.x-uXcF)/160.)*smoothstep(-.5,2.,vP.z);
  float cov=vFoam*mix(1.,vEnv,inCore);
  cov=max(cov,max(caps,drift));cov=max(cov,lipF*.72);
  // streaks of foam sucked up the face
  float fs=texture(uFoamTex,vec2(vMat.x*.34,vMat.y*.075)/pow(uH0*.4,.5)).r;
  float streak=rib*smoothstep(.30,.85,fs)*smoothstep(-3.5,.6,vT)*.30;
  float lc=(texture(uFoamTex,vMat/7.3).r*.62+texture(uFoamTex,vMat.yx/2.3+.4).r*.36+texture(uFoamTex,vMat/19.+.7).r*.24)*(.62+.42*texture(uFoamTex,vMat/.93).g);
  float thick=smoothstep(.55,1.,cov);
  float a=smoothstep(1.02-cov,1.02-cov+mix(.46,.60,thick),lc+thick*.34)*smoothstep(.02,.10,cov);
  a=max(a,smoothstep(.86,.99,cov));a=max(a,streak*(.35+.65*texture(uFoamTex,vMat*vec2(.9,.2)).r));
  // foam relief: projected along three axes so it never smears on steep or folded surfaces
  float bo=smoothstep(.02,.4,vLumpA),relF=exp(-dist*.012);vec3 fn=N;float b0=.5,c0=.5,fzz=.5;
  if(bo>.001){
    float wy=smoothstep(.25,.8,abs(N.y)),sz=2.3*sqrt(uH0);vec3 fp=vec3(vP.x,vP.y,vP.z+uWzF*.35)/sz;
    vec3 A0=relief(fp.xz,.014),B0=relief(vec2(fp.x+fp.z*.7,fp.y),.014),A1=relief(fp.xz*3.7+.37,.03),B1=relief(vec2(fp.x+fp.z*.7,fp.y)*3.7+.37,.03);
    vec2 fz=mix(vec2(fp.x+fp.z*.7,fp.y),fp.xz,step(.5,wy))*13.;vec3 C1=relief(fz+vec2(0.,uTimeF*.25),.05);fzz=C1.x;
    b0=mix(B0.x,A0.x,wy);c0=mix(B1.x,A1.x,wy);
    float nk=exp(-dist*.05)*.9;vec2 ga=A0.yz*.45+A1.yz*.75+C1.yz*nk,gb=B0.yz*.45+B1.yz*.75+C1.yz*nk;vec3 g3=mix(vec3(gb.x,gb.y,gb.x*.7),vec3(ga.x,0.,ga.y),wy)*.24;
    g3-=N*dot(g3,N);float gl=length(g3);g3*=min(1.,1.5/max(gl,1e-4));fn=normalize(N-g3*bo*relF*thick);
    // shredded silhouette
    float ed=1.-smoothstep(.0,.42,abs(dot(N,V)));if(vLumpA>.12&&c0*.35+b0*.30+fzz*.35+.05<ed*(.34+.5*bo)&&vU<.60&&vU>.0)discard;
  }else{
    vec2 fe=vec2(.012,0.),bu=vMat/5.2;b0=texture(uFoamTex,bu).b;c0=texture(uFoamTex,bu*3.7).b;
    vec2 fg=(vec2(texture(uFoamTex,bu+fe.xy).b-b0,texture(uFoamTex,bu+fe.yx).b-b0)*4.2*thick+vec2(texture(uFoamTex,bu*3.7+fe.xy*1.5).b-c0,texture(uFoamTex,bu*3.7+fe.yx*1.5).b-c0)*2.2)*relF*.16;
    fn=normalize(N-Tx*fg.x-Ts*fg.y);
  }
  float fine=texture(uFoamTex,vMat/1.1).g;
  float cav=mix(1.,(.50+.45*b0+.28*c0)*(.70+.30*saturate(vLumpA)),thick*smoothstep(.04,.6,vLumpA));
  float wrapL=saturate((dot(fn,uSunDir)+.35)/1.35);
  float sv=mix(sunVis,1.,.15);
  vec3 fc=uFoamCol*(uSunCol*sv*wrapL*.225+irradiance(normalize(fn+vec3(0.,.45,0.)))*mix(.42,1.,skyVis)*.36+uSunCol*uScatter*.35*back*(1.-sunVis))*cav*(.80+.28*mix(fine,fzz*1.1,bo));
  fc=mix(fc,max(fc,body*1.12+uFoamCol*.02*ambUp),cor*step(vLumpA,.2)); // lace on a lit sheet of water lets the light through
  // aerated water just under the foam goes pale and minty
  float halo=smoothstep(.0,.75,cov)*(1.-a)*.55;
  col=mix(col,(uScatter*3.0+.05)*(uSunCol*sunVis*.22+ambUp*.55),halo*.75);
  col=mix(col,fc,a);
  // ---- bioluminescence
  if(uGlow>0.){
    float act=saturate(cov*1.15)*(.35+.65*a)+rib*smoothstep(.45,.8,fs)*.30;
    for(int i=0;i<6;i++){float d=length(vP-uGlowAt[i].xyz);act+=uGlowAt[i].w*exp(-d*d*1.4)*(.45+lc);}
    float tw=.75+.5*texture(uFoamTex,vMat/3.1+uTimeF*.03).g;
    col+=vec3(.035,.42,1.)*act*uGlow*tw*mix(1.,.55,a);
    col+=vec3(.10,.75,1.)*pow(saturate(act*tw*1.05),4.)*uGlow*.55;
  }
  col+=uFlash*vec3(.6,.7,1.)*(.05+.5*F+.35*a);
  col=applyFog(col,uCam,vP);
  o=vec4(col,1.);
}`;

export class Water {
  constructor(gfx, fft) {
    this.gfx = gfx; this.fft = fft;
    if (!SH.uProf.value) {
      const t = new THREE.DataTexture(profileData(), NU, NT * 2, THREE.RGBAFormat, THREE.FloatType);
      t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; SH.uProf.value = t;
    }
    this.sect = new THREE.DataTexture(new Float32Array(COURSE_N * 4), COURSE_N, 1, THREE.RGBAFormat, THREE.FloatType);
    this.sect.minFilter = this.sect.magFilter = THREE.NearestFilter; SH.uSect.value = this.sect;
    const c = gfx.tier.cols, rows = this.rowParams(gfx.tier.rows), r = rows.length;
    const ax = new Float32Array(c * r), au = new Float32Array(c * r), idx = new Uint32Array((c - 1) * (r - 1) * 6);
    let k = 0;
    for (let j = 0; j < r; j++) for (let i = 0; i < c; i++) { ax[j * c + i] = i / (c - 1) * 2 - 1; au[j * c + i] = rows[j]; }
    for (let j = 0; j < r - 1; j++) for (let i = 0; i < c - 1; i++) { const a = j * c + i; idx[k++] = a; idx[k++] = a + c; idx[k++] = a + 1; idx[k++] = a + 1; idx[k++] = a + c; idx[k++] = a + c + 1; }
    const g = new THREE.BufferGeometry();
    g.setAttribute('ax', new THREE.BufferAttribute(ax, 1)); g.setAttribute('au', new THREE.BufferAttribute(au, 1));
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(c * r * 3), 3)); g.setIndex(new THREE.BufferAttribute(idx, 1));
    const f = fft.out;
    this.u = {
      ...SH, uCx: { value: 0 }, uSpace: { value: 1 }, uCam: { value: new THREE.Vector3() },
      uD0: { value: f[0].textures[0] }, uD1: { value: f[1].textures[0] }, uD2: { value: f[2].textures[0] },
      uS0: { value: f[0].textures[1] }, uS1: { value: f[1].textures[1] }, uS2: { value: f[2].textures[1] },
      uL: { value: new THREE.Vector3(...fft.sizes) }, uChop: { value: 1 }, uFaceChop: { value: .12 },
      uOpaque: { value: null }, uOpaqueZ: { value: null }, uLight: { value: null }, uLightSize: { value: new THREE.Vector2(1, 1) },
      uRough: { value: .06 }, uGlow: { value: 0 }, uNight: { value: 0 }, uDeep: { value: new THREE.Vector3(.01, .05, .07) }, uFoamCol: { value: new THREE.Vector3(.95, .97, 1) },
      uOcc: { value: Array.from({ length: 20 }, () => new THREE.Vector4(0, -99, 0, .1)) }, uOccB: { value: new THREE.Vector4(0, -99, 0, 1.7) }, uNOcc: { value: 0 }, uStreak: { value: 1 }, uRider: { value: 1 }, uDrift: { value: .30 },
      uGlowAt: { value: Array.from({ length: 6 }, () => new THREE.Vector4(0, -99, 0, 0)) },
      uXcF: SH.uXc, uTimeF: SH.uTime, uWzF: SH.uWz,
    };
    const defs = `#define QLO ${Math.asinh((-16 - 1.4) / 1.2).toFixed(6)}\n#define QSP ${(Math.asinh((30 - 1.4) / 1.2) - Math.asinh((-16 - 1.4) / 1.2)).toFixed(6)}\nuniform float uH0,uXcF,uTimeF,uWzF;float crestZ(float x,float w){float d=x-uXcF;return w-(sqrt(d*d+3600.)-60.)*.22;}\n`;
    this.mat = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3, uniforms: this.u, side: THREE.DoubleSide,
      vertexShader: `precision highp float;precision highp int;precision highp sampler2D;\n${COMMON}${WAVE}${VS}`,
      fragmentShader: FS.replace('uniform sampler2D uS0', `${COMMON}${ENV}${FOG}${defs}uniform sampler2D uS0`),
    });
    this.mesh = new THREE.Mesh(g, this.mat); this.mesh.frustumCulled = false;
    this.scene = new THREE.Scene(); this.scene.add(this.mesh);
  }

  rowParams(n) {
    // Rows bunch up on the lip and the face, thin out on the flats, and run off to the horizon.
    const w = (u) => u < .22 ? .5 : u < .42 ? 1.2 : u < .5 ? 1.7 : u < .62 ? 1.2 : u < .9 ? 1.25 : .7;
    const out = [], core = Math.round(n * .66), side = Math.round(n * .17);
    for (let i = 0; i < side; i++) out.push(-Math.pow(1 - i / side, 1.0));
    let tot = 0; const S = 800, cum = [0]; for (let i = 0; i < S; i++) { tot += w((i + .5) / S); cum.push(tot); }
    let k = 0; for (let i = 0; i <= core; i++) { const t = i / core * tot; while (k < S - 1 && cum[k + 1] < t) k++; out.push((k + (t - cum[k]) / (cum[k + 1] - cum[k])) / S); }
    for (let i = 1; i <= side; i++) out.push(1 + i / side);
    return out;
  }

  setField(f) { this.sect.image.data.set(f.sections); this.sect.needsUpdate = true; SH.uH0.value = f.H0; this.u.uSpace.value = Math.max(1, Math.sqrt(f.H0 / 2.5)); }

  setSun(dir) {
    const m = Math.hypot(dir.y, dir.z), L = buildLight(profileData(), dir.z, Math.max(dir.y, .02), Math.max(m, .1));
    this.u.uLight.value?.dispose();
    const half = new Uint16Array(L.data.length); for (let i = 0; i < half.length; i++) half[i] = THREE.DataUtils.toHalfFloat(L.data[i]);
    const t = new THREE.DataTexture(half, L.width, L.height, THREE.RGBAFormat, THREE.HalfFloatType);
    t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; this.u.uLight.value = t; this.u.uLightSize.value.set(L.width, L.height);
    this.light = L;
  }

  dispose() { this.mesh.geometry.dispose(); this.mat.dispose(); this.sect.dispose(); this.u.uLight.value?.dispose(); }
}
