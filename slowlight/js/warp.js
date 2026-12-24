// Hyperspace, and the dust that tells you how fast you are going.
import * as THREE from 'three'
import { TEX3, HASH } from './glsl.js'
const u = v => ({ value: v })

export class Tunnel {
  constructor(noise) {
    this.mat = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3, side: THREE.BackSide, transparent: true, depthTest: false, depthWrite: false,
      uniforms: { uN3: u(noise), uX: u(new THREE.Vector3(1, 0, 0)), uY: u(new THREE.Vector3(0, 1, 0)), uAx: u(new THREE.Vector3(0, 0, -1)), uMix: u(0), uT: u(0), uK: u(0), c1: u(new THREE.Color('#12507e')), c2: u(new THREE.Color('#c04088')), c3: u(new THREE.Color('#ffe0b0')), d1: u(new THREE.Color()), d2: u(new THREE.Color()), d3: u(new THREE.Color()) },
      vertexShader: 'out vec3 vD; void main(){ vD=position; gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*500.,1.); }',
      fragmentShader: /* glsl */`precision highp float; precision highp sampler3D; in vec3 vD; out vec4 o; ${HASH}${TEX3}
      uniform vec3 uX,uY,uAx,c1,c2,c3,d1,d2,d3; uniform float uMix,uT,uK;
      void main(){ vec3 d=normalize(vD); float ca=dot(d,uAx); vec2 e=vec2(dot(d,uX),dot(d,uY)); float sa=max(length(e),.004); e/=sa; float z=ca/sa; float tw=z*.10+uT*.22; e=mat2(cos(tw),sin(tw),-sin(tw),cos(tw))*e;
        float zz=z*.42+uT*3.4; vec3 a=mix(c1,d1,uK), b=mix(c2,d2,uK), c=mix(c3,d3,uK);
        vec4 n=t3(vec3(e*1.15,zz*.55)); vec4 m=t3(vec3(e*2.6+n.xy*.55,zz*1.15+n.z*.4)); vec4 k=t3(vec3(e*6.5+m.xy*.4,zz*1.9)); vec4 q=t3(vec3(e*15.,zz*.22));
        float wall=clamp(.42+n.x*.55+m.y*.38+k.z*.2,0.,1.6); float fil=pow(max(1.-abs(m.x+k.y*.45)*1.7,0.),4.); float st=pow(max(q.x*.6+q.y*.5,0.),2.6)*2.2;
        float an=atan(e.y,e.x)*57.; float cell=floor(an); vec3 h=h33(vec3(cell+200.,3.,1.)); float pz=fract(zz*(.05+.09*h.y)+h.z); float line=smoothstep(.5,.12,abs(fract(an)-.5))*step(.86,h.x)*smoothstep(0.,.1,pz)*smoothstep(1.,.35,pz)*smoothstep(.05,.3,sa);
        float depth=exp(-max(z,0.)*.055); float beh=smoothstep(-1.,.25,ca)*.65+.35;
        vec3 col=mix(a,b,clamp(.5+n.y*.75+m.w*.3,0.,1.))*(wall*wall*wall*1.25)+b*st*.7+c*fil*(.5+wall)*.9+mix(c,vec3(1.),.4)*line*1.5; col*=(.2+.9*depth)*beh*.62;
        float ctr=exp(-sa*7.5)*step(0.,ca); col+=mix(c,vec3(1.),.45)*(ctr*1.1+exp(-sa*26.)*step(0.,ca)*5.); col+=b*exp(-sa*2.2)*step(0.,ca)*.28;
        col=max(mix(vec3(dot(col,vec3(.3,.5,.2))),col,1.55),0.); o=vec4(col*1.1,uMix); }`
    })
    this.mesh = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 3), this.mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = 90; this.mesh.visible = false
  }
  colors(now, next) { const U = this.mat.uniforms; U.c1.value.set(now.cA); U.c2.value.set(now.cB); U.c3.value.set(now.cC); U.d1.value.set(next.cA); U.d2.value.set(next.cB); U.d3.value.set(next.cC); U.c3.value.lerp(U.c2.value, .45); U.d3.value.lerp(U.d2.value, .45); for (const k of ['c1', 'c2', 'd1', 'd2']) U[k].value.multiplyScalar(1.35) }
}

export class Motes {
  constructor(n) {
    const g = new THREE.InstancedBufferGeometry(), a = new Float32Array(n * 4); for (let i = 0; i < n * 4; i++) a[i] = Math.random()
    g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute('a', new THREE.InstancedBufferAttribute(a, 4)); g.instanceCount = n
    this.mat = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uVel: u(new THREE.Vector3()), uBox: u(260), uRes: u(new THREE.Vector2()), uCol: u(new THREE.Color('#cfe0ff')), uA: u(1) },
      vertexShader: 'in vec4 a; out vec2 q; out float vA; uniform vec3 uVel; uniform float uBox,uA; uniform vec2 uRes; void main(){ vec3 p=mod(a.xyz*uBox-cameraPosition+uBox*.5,uBox)-uBox*.5; float d=length(p); vec4 A=projectionMatrix*viewMatrix*vec4(p+cameraPosition,1.), B=projectionMatrix*viewMatrix*vec4(p+cameraPosition-uVel,1.); q=position.xy; vA=0.; if(A.w<2.||B.w<2.){ gl_Position=vec4(2.); return; } vec2 s=(B.xy/B.w-A.xy/A.w)*uRes; float l=length(s); vec2 t=l>.5?s/l:vec2(1.,0.), n=vec2(-t.y,t.x); float w=(.35+a.w*.75)*uRes.y/1080.*(1.+14./d)+.25; vec2 off=(position.x<0.?-t*w:s+t*w)+n*position.y*w; gl_Position=vec4((A.xy/A.w+off/uRes*2.)*A.w,A.z,A.w); vA=uA*smoothstep(uBox*.5,uBox*.3,d)*smoothstep(16.,60.,d)*.7*(.25+.75*a.w)/(1.+l*.018); }',
      fragmentShader: 'precision highp float; in vec2 q; in float vA; out vec4 o; uniform vec3 uCol; void main(){ o=vec4(uCol*vA*exp(-q.y*q.y*3.)*smoothstep(1.,.6,abs(q.x)),1.); }' })
    this.mesh = new THREE.Mesh(g, this.mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = 30
  }
}
