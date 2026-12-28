// Real sky photographs, real mountains in front of them, and a painted night.
import * as T from 'three'
import { AIR, SHOW, U } from './look.js'

export function makeSky(tex) {
  const uniforms = { ...U, sky: { value: tex.sky }, dusk: { value: tex.dusk ?? tex.sky }, skyF: { value: tex.skyfront }, duskF: { value: tex.duskfront ?? tex.skyfront }, peaks: { value: tex.peaks }, uDusk: { value: 0 }, uNight: { value: 0 }, uTurn: { value: 0 } }
  const m = new T.Mesh(new T.SphereGeometry(900, 48, 32), new T.ShaderMaterial({
    side: T.BackSide, depthWrite: false, depthTest: false, uniforms,
    vertexShader: 'varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 vD;uniform sampler2D sky,dusk,skyF,duskF,peaks;uniform float uDusk,uNight,uTurn;${AIR}${SHOW}
float hash(vec3 p){return fract(sin(dot(p,vec3(12.98,78.23,37.72)))*43758.5453);}
void main(){vec3 v=normalize(vD);float az=degrees(atan(v.x,-v.z)),el=degrees(asin(clamp(v.y,-1.,1.))),s=max(dot(v,uSun),0.);
vec2 uv=vec2(.425+az/360.,1.-(90.-max(el,.6))/91.4);
vec3 c=texture2D(sky,uv).rgb;float fr_=smoothstep(88.,78.,abs(az));c=mix(c,texture2D(skyF,vec2((az+90.)/180.,uv.y)).rgb,fr_);float cl=smoothstep(.25,.6,min(c.r,c.g)/max(c.b,.001)*.75+c.r*.4-.1);c*=mix(vec3(1.25,2.15,3.2),vec3(3.6),cl);
c=mix(c,uHazeA*1.5,smoothstep(9.,0.,el)*.5);
#ifdef LAGOON
if(uDusk>.001){vec3 d=texture2D(dusk,vec2(az/360.+uTurn,1.-(90.-max(el,.4))/91.4)).rgb;float fu=(az/360.+uTurn-.3276)*2.;d=mix(d,texture2D(duskF,vec2(fu,1.-(90.-max(el,.4))/91.4)).rgb,smoothstep(.01,.06,fu)*smoothstep(.99,.94,fu));float w_=dot(d,vec3(.33));d=max(vec3(0.),mix(vec3(w_),d,1.75))*(w_*w_*2.2+.16)*vec3(1.35,.80,.86);d+=vec3(1.,.27,.06)*exp(-max(el,0.)*.10)*(.26+.75*pow(s,6.));c=mix(c,d,uDusk);}
if(uNight>.001){vec3 n=mix(vec3(.030,.075,.16),vec3(.004,.012,.045),smoothstep(0.,55.,el));vec3 g=v*150.,f=fract(g)-.5;float h=hash(floor(g));n+=vec3(.9,.95,1.)*smoothstep(.972,1.,h)*smoothstep(.30,.0,length(f))*(2.6+1.6*sin(uTime*2.+h*900.))*smoothstep(2.,14.,el);
float mw=pow(max(0.,1.-abs(dot(v,normalize(vec3(.5,.45,.74))))*2.6),3.);n+=vec3(.10,.10,.17)*mw*(.3+1.6*texture2D(uLight,v.xz*1.7).b);
n+=vec3(1.,.97,.88)*smoothstep(.99930,.99942,dot(v,uSun))*(1.35-.75*smoothstep(.35,.75,texture2D(uLight,v.xy*3.).b))+vec3(.35,.45,.65)*(pow(s,260.)*.55+pow(s,16.)*.12);c=mix(c,n,uNight);}
#endif
vec2 q=vec2((az+84.)/168.,(el+1.6)/26.6);
if(q.x>.001&&q.x<.999&&q.y>0.&&q.y<1.){vec4 p=texture2D(peaks,q);float e=smoothstep(0.,.05,q.x)*smoothstep(1.,.95,q.x);
#ifdef LAGOON
p.a*=smoothstep(0.,.9,q.y*4.);p.rgb=mix(vec3(.05,.14,.07),vec3(.16,.30,.12),dot(p.rgb,vec3(.5)))*(uSunCol*.22+uAmbT);q.y*=2.1;p.a=texture2D(peaks,vec2(q.x*.9+.05,q.y)).a;c=mix(c,mix(p.rgb,mix(uHazeA,uHazeB,pow(s,3.)*.5),.62),p.a*e*smoothstep(1.,.96,q.y));
#else
c=mix(c,mix(p.rgb*1.9,uHazeA,smoothstep(6.,0.,el)*.45),p.a*e);
#endif
}
if(el<.1)c=mix(uHazeA,uHazeB,pow(s,3.)*.5);
float glow=1.-uNight;c+=uSunCol*.2*glow*(pow(s,mix(300.,1400.,uDusk))*14.+pow(s,mix(14.,26.,uDusk))*.32);
#ifndef LAGOON
float o=uAhead;vec3 wood=mix(vec3(.045,.10,.03),vec3(.9,.95,.45),pow(s,4.)*.8+.06*smoothstep(10.,40.,el));wood*=.55+.9*texture2D(uLight,vec2(az*.03,el*.04)).b;c=mix(wood,c,smoothstep(0.,.55,o)*.93+.07);
#endif
gl_FragColor=vec4(show(c)+(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.,1.);}`,
  }))
  if (tex.dusk) m.material.defines = { LAGOON: '' }
  m.renderOrder = -100; m.frustumCulled = false; m.uniforms = uniforms
  return m
}
