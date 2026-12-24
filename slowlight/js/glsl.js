// Shared GLSL and the tiling 3D noise texture.
import * as THREE from 'three'

export const HASH = /* glsl */`
uvec3 pcg3(uvec3 v){ v=v*1664525u+1013904223u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; v^=v>>16u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; return v; }
vec3 h33(vec3 p){ return vec3(pcg3(uvec3(ivec3(floor(p))+70000)))*(1./4294967295.); }
float h13(vec3 p){ return h33(p).x; }
`
export const NOISE = HASH + /* glsl */`
float gn(vec3 p){
  vec3 i=floor(p), f=p-i, u=f*f*f*(f*(f*6.-15.)+10.);
  #define G(o) dot(h33(i+o)*2.-1., f-o)
  return mix(mix(mix(G(vec3(0,0,0)),G(vec3(1,0,0)),u.x),mix(G(vec3(0,1,0)),G(vec3(1,1,0)),u.x),u.y),
             mix(mix(G(vec3(0,0,1)),G(vec3(1,0,1)),u.x),mix(G(vec3(0,1,1)),G(vec3(1,1,1)),u.x),u.y),u.z);
}
const mat3 RM=mat3(.00,.80,.60,-.80,.36,-.48,-.60,-.48,.64);
float fbm(vec3 p,int n){ float a=.5,s=0.; for(int i=0;i<n;i++){ s+=a*gn(p); p=RM*p*2.03+11.7; a*=.5; } return s; }
float ridged(vec3 p,int n){ float a=.5,s=0.,w=1.; for(int i=0;i<n;i++){ float r=1.-abs(gn(p))*1.6; r=max(r,0.); r*=r; s+=a*r*w; w=clamp(r*1.6,0.,1.); p=RM*p*2.07+5.3; a*=.52; } return s; }
vec3 fbm3(vec3 p,int n){ return vec3(fbm(p,n),fbm(p+vec3(31.7,12.1,5.),n),fbm(p+vec3(-9.2,47.3,21.),n)); }
// F1, F2, cell id
vec3 worley(vec3 p){
  vec3 i=floor(p), f=p-i; float a=9.,b=9.,id=0.;
  for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){ vec3 o=vec3(x,y,z), h=h33(i+o); vec3 r=o+h-f; float d=dot(r,r); if(d<a){b=a;a=d;id=h.x;} else if(d<b) b=d; }
  return vec3(sqrt(a),sqrt(b),id);
}
`
// direction of a texel for cube face rendering, straight from the GL cube-map table
export const FACE = /* glsl */`
uniform int uFace; uniform float uRes;
vec3 faceDir(vec2 fc){ vec2 q=fc/uRes*2.-1.; vec3 d;
  if(uFace==0) d=vec3(1.,-q.y,-q.x); else if(uFace==1) d=vec3(-1.,-q.y,q.x);
  else if(uFace==2) d=vec3(q.x,1.,q.y); else if(uFace==3) d=vec3(q.x,-1.,-q.y);
  else if(uFace==4) d=vec3(q.x,-q.y,1.); else d=vec3(-q.x,-q.y,-1.);
  return normalize(d); }
`
export const TRI = /* glsl */`out vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`

// 64^3, four independent tiling gradient noises, 8 cells per side
export function makeNoise3D() {
  const N = 64, C = 8, out = new Uint8Array(N * N * N * 4)
  let s = 1234567
  const rnd = () => ((s = Math.imul(s ^ (s >>> 15), 2246822519) + 3266489917 | 0) >>> 0) / 4294967296
  const g = new Float32Array(C * C * C * 4 * 3)
  for (let i = 0; i < g.length; i += 3) {
    const z = rnd() * 2 - 1, a = rnd() * 6.2832, r = Math.sqrt(1 - z * z)
    g[i] = r * Math.cos(a); g[i + 1] = r * Math.sin(a); g[i + 2] = z
  }
  const w = [], S = N / C
  for (let i = 0; i < S; i++) { const f = (i + .5) / S; w.push([f, f * f * f * (f * (f * 6 - 15) + 10)]) }
  let o = 0
  for (let z = 0; z < N; z++) for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const X = x / S | 0, Y = y / S | 0, Z = z / S | 0, [fx, ux] = w[x % S], [fy, uy] = w[y % S], [fz, uz] = w[z % S]
    for (let c = 0; c < 4; c++) {
      let v = 0
      for (let k = 0; k < 8; k++) {
        const dx = k & 1, dy = k >> 1 & 1, dz = k >> 2
        const q = ((((Z + dz) % C) * C + (Y + dy) % C) * C + (X + dx) % C) * 12 + c * 3
        v += (g[q] * (fx - dx) + g[q + 1] * (fy - dy) + g[q + 2] * (fz - dz)) * (dx ? ux : 1 - ux) * (dy ? uy : 1 - uy) * (dz ? uz : 1 - uz)
      }
      out[o++] = Math.max(0, Math.min(255, (v * .85 + .5) * 255))
    }
  }
  const t = new THREE.Data3DTexture(out, N, N, N)
  t.format = THREE.RGBAFormat; t.type = THREE.UnsignedByteType
  t.minFilter = t.magFilter = THREE.LinearFilter
  t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping
  t.needsUpdate = true
  return t
}
// sample helpers for that texture; t3 returns about -1..1
export const TEX3 = /* glsl */`
uniform highp sampler3D uN3;
vec4 t3(vec3 p){ return texture(uN3,p*.125)*2.35-1.175; }
vec4 t3s(vec3 p){ p=p*8.+.5; vec3 i=floor(p), f=p-i; f=f*f*(3.-2.*f); return texture(uN3,(i+f-.5)/64.)*2.35-1.175; }
`
