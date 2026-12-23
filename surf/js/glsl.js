// Shader chunks shared by water, terrain, sea floor, spray and post.
import { NU, NT, STAGE } from './waveprofile.js';
import { COURSE_N, COURSE_DX } from './wavefield.js';

export const COMMON = /* glsl */`
#define PI 3.14159265
#define saturate(x) clamp(x,0.,1.)
float sq(float x){return x*x;}
float hash11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float hash12(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
vec2 hash22(vec2 p){vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));p3+=dot(p3,p3.yzx+33.33);return fract((p3.xx+p3.yz)*p3.zy);}
vec3 hash32(vec2 p){vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));p3+=dot(p3,p3.yxz+33.33);return fract((p3.xxy+p3.yzz)*p3.zyx);}
float vnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(hash12(i),hash12(i+vec2(1,0)),f.x),mix(hash12(i+vec2(0,1)),hash12(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vnoise(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
float luma(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
`;

export const ENV = /* glsl */`
uniform sampler2D uEnv; uniform float uEnvMax; uniform vec3 uSunDir,uSunCol; uniform float uAmb;
vec2 envUV(vec3 d){return vec2(atan(d.z,d.x)*.15915494+.5,asin(clamp(d.y,-1.,1.))*.31830989+.5);}
vec3 envLod(vec3 d,float l){return textureLod(uEnv,envUV(d),l).rgb;}
vec3 irradiance(vec3 n){return (textureLod(uEnv,envUV(normalize(n+vec3(0,.25,0))),uEnvMax-3.).rgb*.6+textureLod(uEnv,envUV(normalize(n+vec3(0,.7,0))),uEnvMax-2.).rgb*.4)*uAmb;}
`;

export const FOG = /* glsl */`
uniform float uFogD; uniform vec3 uFogTint; uniform float uFlash;
vec3 applyFog(vec3 c,vec3 ro,vec3 p){
  vec3 d=p-ro;float l=length(d);d/=max(l,1e-3);
  float hh=max(p.y,0.);
  float f=1.-exp(-l*uFogD*exp(-hh*.0022));
  vec3 fc=envLod(normalize(vec3(d.x,max(d.y,.0)*.5+.035,d.z)),uEnvMax-5.)*uFogTint;
  fc+=uSunCol*.035*pow(saturate(dot(d,uSunDir)),6.);
  return mix(c,fc,f);
}
`;

export const WAVE = /* glsl */`
#define NU ${NU}
#define NT ${NT}
uniform highp sampler2D uProf; uniform highp sampler2D uSect;
uniform float uXc,uV,uWz,uTime,uH0,uRag;
vec4 sect(float x){
  float q=clamp(x/${COURSE_DX.toFixed(1)}+24.,0.,${(COURSE_N - 1.001).toFixed(3)});int i=int(q);
  return mix(texelFetch(uSect,ivec2(i,0),0),texelFetch(uSect,ivec2(i+1,0),0),q-float(i));
}
float stageOf(float x,float H){return (uXc-x)/(uV*sqrt(H/9.81));}
float crestZ(float x,float w){float d=x-uXc;return w-(sqrt(d*d+3600.)-60.)*.22;}
float envelope(float x){float d=(x-uXc)/210.;d*=d;return exp(-d*d);}
vec4 profAt(float u,float T,float h){
  float q=clamp((asinh((T-${STAGE.T0.toFixed(4)})/${STAGE.TK.toFixed(4)})-(${STAGE.Q_LO.toFixed(6)}))/${STAGE.Q_SPAN.toFixed(6)},0.,1.)*float(NT-1);
  float qj=min(floor(q),float(NT-2)),wj=q-qj;int j=int(qj);
  float p=clamp(u,0.,1.)*float(NU-1),pi=min(floor(p),float(NU-2)),wi=p-pi;int i=int(pi);
  vec4 a=mix(mix(texelFetch(uProf,ivec2(i,j),0),texelFetch(uProf,ivec2(i+1,j),0),wi),mix(texelFetch(uProf,ivec2(i,j+1),0),texelFetch(uProf,ivec2(i+1,j+1),0),wi),wj);
  j+=NT;
  vec4 b=mix(mix(texelFetch(uProf,ivec2(i,j),0),texelFetch(uProf,ivec2(i+1,j),0),wi),mix(texelFetch(uProf,ivec2(i,j+1),0),texelFetch(uProf,ivec2(i+1,j+1),0),wi),wj);
  return mix(a,b,h);
}
float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(hash11(i),hash11(i+1.),f)*2.-1.;}
`;

export const FULLSCREEN_VS = /* glsl */`out vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`;
