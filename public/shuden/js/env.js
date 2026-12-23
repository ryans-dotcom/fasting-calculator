// Sky, light, weather and the shared uniforms every material can read.
import * as THREE from 'three';
import { canvas, clamp, lerp, damp, smooth } from './util.js';

export const U = {
  uTime: { value: 0 }, uNight: { value: 0 }, uWet: { value: 0 }, uSnow: { value: 0 }, uUnder: { value: 0 },
  uSunDir: { value: new THREE.Vector3(-1, .2, .2).normalize() }, uWarm: { value: new THREE.Color() }, uLate: { value: 0 },
  uFocus: { value: new THREE.Vector3() }, uVP: { value: new THREE.Matrix4() }, uPVP: { value: new THREE.Matrix4() }, uPVC: { value: new THREE.Matrix4() },
  uFarSh: { value: null }, uFarMat: { value: new THREE.Matrix4() }, uFarOn: { value: 0 },
};

// ---------------------------------------------------------------------------------------------
// Global shader hooks. Every built-in material compiles through these chunks, so every object gets:
//   - surface detail: a physically based normal / roughness / cavity map chosen per material
//   - directional + height fog that matches the sky
//   - city-wide sun shadows beyond the near shadow map
//   - G-buffer outputs (view normal, roughness, metalness, true screen velocity) for the post chain
// ---------------------------------------------------------------------------------------------
const C = THREE.ShaderChunk;
C.fog_pars_vertex = `
varying float vFogDepth; varying vec3 vFogW; varying vec4 vCurP; varying vec4 vPrevP; uniform mat4 uVP,uPVP,uPVC;
#ifdef SURF
varying vec3 vSurfP; varying vec3 vSurfN;
#endif
#ifdef DYN
attribute mat4 prevMatrix;
#endif`;
C.fog_vertex = `
vFogDepth=-mvPosition.z; vFogW=(vec4(mvPosition.xyz,0.)*viewMatrix).xyz;
{ vec4 lp=vec4(transformed,1.), pp=lp;
#ifdef USE_INSTANCING
  lp=instanceMatrix*lp;
  #ifdef DYN
  pp=prevMatrix*pp;
  #else
  pp=lp;
  #endif
#endif
  lp=modelMatrix*lp; pp=modelMatrix*pp; vCurP=uVP*lp; vPrevP=uPVP*pp;
  #ifdef CABVEL
  vPrevP=uPVC*lp;
  #endif
#ifdef SURF
  #ifdef SURF_LOCAL
    vSurfP=position; vSurfN=normal;
  #else
    vSurfP=lp.xyz; vec3 sn=normal;
    #ifdef USE_INSTANCING
    sn=mat3(instanceMatrix)*(sn/vec3(dot(instanceMatrix[0],instanceMatrix[0]),dot(instanceMatrix[1],instanceMatrix[1]),dot(instanceMatrix[2],instanceMatrix[2])));
    #endif
    vSurfN=mat3(modelMatrix)*sn;
  #endif
#endif
}`;
C.fog_pars_fragment = `
layout(location=1) out vec4 gNrm; layout(location=2) out vec4 gVel;
varying float vFogDepth; varying vec3 vFogW; varying vec4 vCurP; varying vec4 vPrevP; float surfK=1.;
uniform vec3 uSunDir; uniform vec3 uWarm; uniform vec3 uFocus;
#ifdef USE_FOG
uniform vec3 fogColor; uniform float fogDensity;
#endif
#ifdef SURF
varying vec3 vSurfP; varying vec3 vSurfN; uniform highp sampler2DArray uSurf; uniform vec4 uSurfI;
#endif`;
C.fog_fragment = `
#ifdef USE_FOG
{ float fl=length(vFogW); vec3 fd=vFogW/max(fl,1e-3);
  // exponential distance haze plus a low-lying layer integrated analytically along the ray
  float ff=pow(fogDensity*fl,1.4); float hb=.022; float dy=fd.y*hb; float hq=fogDensity*.85*exp(-max(cameraPosition.y,0.)*hb)*(abs(dy)>1e-4?(1.-exp(-fl*dy))/dy:fl);
  ff=1.-exp(-ff-clamp(hq,0.,3.)*.55);
  float fs=max(dot(normalize(vFogW.xz+1e-4),normalize(uSunDir.xz)),0.);
  gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(fogColor,uWarm,fs*fs*.85),ff*.97); }
#endif
{ vec2 vl=(vCurP.xy/vCurP.w-vPrevP.xy/vPrevP.w)*.5;
#ifdef OPAQUE
  #ifdef STANDARD
  gNrm=vec4(normalize(normal).xy,roughnessFactor+(metalnessFactor>.35?2.:0.),1.);
  #else
  gNrm=vec4(0.,0.,1.,1.);
  #endif
  gVel=vec4(vl,0.,1.);
#else
  gNrm=vec4(0.); gVel=vec4(0.);
#endif
}`;
// normal, roughness and cavity detail from the shared texture array, projected on the dominant axis
C.normal_fragment_maps += `
#ifdef SURF
{ vec3 an=abs(vSurfN); vec2 suv=(an.y>an.x&&an.y>an.z?vSurfP.xz:(an.x>an.z?vSurfP.zy:vSurfP.xy))*uSurfI.y;
  vec4 sm=texture(uSurf,vec3(suv,uSurfI.x)); vec4 sm2=texture(uSurf,vec3(suv*.173+.37,uSurfI.x)); // second octave breaks up tiling
  float k=surfK*uSurfI.z; vec2 nn=(sm.xy-.5)*2.+(sm2.xy-.5)*.9;
  vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition); vec2 s0=dFdx(suv),s1=dFdy(suv); vec3 q1p=cross(q1,normal),q0p=cross(normal,q0); vec3 T=q1p*s0.x+q0p*s1.x,B=q1p*s0.y+q0p*s1.y; float dt=max(dot(T,T),dot(B,B)); float sc=dt==0.?0.:inversesqrt(dt);
  normal=normalize(normal+(T*nn.x+B*nn.y)*sc*k);
  roughnessFactor=clamp(roughnessFactor*mix(1.,.62+.76*mix(sm.z,sm2.z,.4),min(surfK*uSurfI.w,1.)),.03,1.);
  diffuseColor.rgb*=mix(1.,.72+.5*sm.w*(.7+.6*sm2.w),surfK*.7); }
#endif`;
// far shadows: one orthographic depth map of the whole district, refreshed occasionally
C.shadowmap_pars_fragment += `
uniform sampler2D uFarSh; uniform mat4 uFarMat; uniform float uFarOn;
float farShadow(){ vec3 w=vFogW+cameraPosition; float nd=max(abs(w.x-uFocus.x),abs(w.z-uFocus.z)); if(uFarOn<.5||nd<120.) return 1.; vec3 p=(uFarMat*vec4(w,1.)).xyz; if(any(greaterThan(abs(p.xy-.5),vec2(.495)))) return 1.; float s=0.; vec2 px=vec2(1./2048.); for(int i=0;i<4;i++){ vec2 o=vec2(i<2?-.7:.7,(i&1)==0?-.7:.7); s+=step(p.z-.0022,texture2D(uFarSh,p.xy+o*px).r); } return mix(1.,s*.25,smoothstep(120.,165.,nd)); }`;
C.lights_fragment_begin = C.lights_fragment_begin.replace(/(getShadow\( directionalShadowMap\[ i \][^;]*?\) )(: 1\.0;)/, '$1* farShadow() $2');
export function shared(shader) { for (const k in U) shader.uniforms[k] = U[k]; }
THREE.Material.prototype.onBeforeCompile = function (s) { if (s.uniforms) shared(s); };
// Snippets for hand-written ShaderMaterials so they respect the G-buffer.
export const GOUT = 'layout(location=1) out vec4 gNrm; layout(location=2) out vec4 gVel;\n', GZERO = 'gNrm=vec4(0.); gVel=vec4(0.);';

// ---- surface library: [layer, tiles per metre, normal strength, roughness influence]
export const SURF = { concrete: [0, .30, .55, 1], asphalt: [1, .55, .75, 1], steel: [2, .55, .10, .8], brick: [3, .5, .8, 1], gravel: [4, .85, 1.5, 1], tile: [5, .28, .42, 1], fabric: [6, 3.2, .5, .5], organic: [7, .8, .9, .6] };
function surfaceArray(N = 512) {
  const L = 8, data = new Uint8Array(N * N * L * 4), h = new Float32Array(N * N), g = new Float32Array(N * N), a = new Float32Array(N * N);
  const T = new Float32Array(65536); let sd = 7; for (let i = 0; i < T.length; i++) { sd = Math.imul(sd ^ (sd >>> 15), 2246822519) + 1013904223 | 0; T[i] = ((sd ^ (sd >>> 13)) >>> 0) / 4294967296; } const rnd = (x, y, s) => T[(x * 73 + y * 179 + s * 1031 + ((x * y) & 255)) & 65535];
  const vn = (u, v, p, s, q = p) => { const x = u * p, y = v * q, i = Math.floor(x), j = Math.floor(y); let f = x - i, k = y - j; f = f * f * (3 - 2 * f); k = k * k * (3 - 2 * k); const i1 = (i + 1) % p, j1 = (j + 1) % q, A = rnd(i % p, j % q, s), B = rnd(i1, j % q, s), D = rnd(i % p, j1, s), E = rnd(i1, j1, s); return A + (B - A) * f + (D - A) * k + (A - B - D + E) * f * k; };
  const fbm = (u, v, p, o, s) => { let r = 0, m = .5; for (let i = 0; i < o; i++) { r += m * vn(u, v, p, s + i); p *= 2; m *= .5; } return r; };
  const cell = (u, v, p, s) => { const x = u * p, y = v * p, i = Math.floor(x), j = Math.floor(y); let d1 = 9, d2 = 9, id = 0; for (let b = -1; b < 2; b++) for (let c = -1; c < 2; c++) { const ii = (i + c + p) % p, jj = (j + b + p) % p, dx = i + c + rnd(ii, jj, s) - x, dy = j + b + rnd(ii, jj, s + 5) - y, d = dx * dx + dy * dy; if (d < d1) { d2 = d1; d1 = d; id = rnd(ii, jj, s + 9); } else if (d < d2) d2 = d; } return [Math.sqrt(d1), Math.sqrt(d2), id]; };
  const st = (e0, e1, x) => { x = clamp((x - e0) / (e1 - e0)); return x * x * (3 - 2 * x); };
  const F = [
    (u, v) => { const n = fbm(u, v, 8, 6, 1), c = cell(u, v, 22, 3), pit = c[2] > .7 ? st(.22, .05, c[0]) : 0, seam = Math.min(Math.abs(u - .5), Math.abs(v - .5)); const j = st(.004, .0, seam); return [n * .55 - pit * .22 - j * .3, .55 + n * .6 + pit * .2, .75 + n * .5 - pit * .3 - j * .25]; },
    (u, v) => { const c = cell(u, v, 84, 11), n = fbm(u, v, 6, 5, 14); return [(1 - st(0, .7, c[0])) * .30 + n * .22, .62 + .3 * c[2] + n * .2, .55 + .55 * c[2] * (1 - st(.1, .8, c[0])) + n * .35]; },
    (u, v) => { const n = vn(u, v, 4, 21, 256) * .6 + vn(u, v, 8, 22, 512) * .4, m = fbm(u, v, 5, 4, 23); return [n * .14 + m * .05, .35 + n * .45 + m * .5, .9 + .12 * n]; },
    (u, v) => { const R = 16, C2 = 6, r = Math.floor(v * R), x = u * C2 + (r % 2) * .5, fx = x - Math.floor(x), fy = v * R - r, e = Math.min(Math.min(fx, 1 - fx) * 2.6, Math.min(fy, 1 - fy)), b = st(.03, .14, e), id = rnd(Math.floor(x) % C2, r, 31), n = fbm(u, v, 24, 4, 33); return [b * .5 + n * .2 + id * .05, .9 - b * .25 + n * .1, .55 + b * (.3 + id * .35)]; },
    (u, v) => { const c = cell(u, v, 26, 41), e = c[1] - c[0]; return [st(0, .5, e) * .75 + c[2] * .25, .85 + c[2] * .15, .3 + .55 * st(0, .35, e) + c[2] * .35]; },
    (u, v) => { const R = 12, fx = (u * R) % 1, fy = (v * R) % 1, e = Math.min(Math.min(fx, 1 - fx), Math.min(fy, 1 - fy)), b = st(.015, .06, e), id = rnd(Math.floor(u * R), Math.floor(v * R), 51), n = fbm(u, v, 7, 5, 53); return [b * .20 + n * .16 + (id - .5) * .03, .55 + n * .5 - b * .1 + id * .12, .72 + b * .14 + n * .22 + id * .1]; },
    (u, v) => { const a1 = Math.sin(u * 6.28318 * 40), b1 = Math.sin(v * 6.28318 * 40), n = fbm(u, v, 9, 4, 61); return [(a1 * b1 > 0 ? Math.abs(a1) : Math.abs(b1)) * .16 + n * .3, .85 + n * .2, .75 + n * .4]; },
    (u, v) => { const n = fbm(u, v, 8, 6, 71), r = 1 - Math.abs(n * 2 - 1); const c = cell(u, v, 18, 77); return [r * .5 + (1 - c[0]) * .35, .8 + n * .25, .45 + r * .35 + c[2] * .35]; },
  ];
  for (let l = 0; l < L; l++) { for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const r = F[l](x / N, y / N), i = y * N + x; h[i] = r[0]; g[i] = r[1]; a[i] = r[2]; }
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = y * N + x, dx = h[y * N + (x + 1) % N] - h[y * N + (x + N - 1) % N], dy = h[((y + 1) % N) * N + x] - h[((y + N - 1) % N) * N + x], o = (l * N * N + i) * 4; data[o] = clamp(.5 - dx * 3.4) * 255; data[o + 1] = clamp(.5 - dy * 3.4) * 255; data[o + 2] = clamp(g[i]) * 255; data[o + 3] = clamp(a[i]) * 255; } }
  const t = new THREE.DataArrayTexture(data, N, N, L); t.format = THREE.RGBAFormat; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
}
let uid = 0;
// Give a standard material a physical surface. `local` keeps the pattern glued to moving objects.
export function surf(m, kind, local, k = 1) {
  if (!m.isMeshStandardMaterial || m.defines?.SURF) return m; const inner = m.onBeforeCompile, I = SURF[kind], key = m.customProgramCacheKey.call(m), plain = inner === THREE.Material.prototype.onBeforeCompile;
  m.defines = { ...(m.defines || {}), SURF: 1 }; if (local) m.defines.SURF_LOCAL = 1; const v = { value: new THREE.Vector4(I[0], I[1], I[2] * k, I[3]) };
  m.onBeforeCompile = function (s, r) { inner.call(m, s, r); shared(s); s.uniforms.uSurf = U.uSurf; s.uniforms.uSurfI = v; }; const id = plain ? 'plain' : key.length > 60 ? 'c' + key.length + '_' + (HASH[key] ??= ++uid) : key; m.customProgramCacheKey = () => 'surf_' + id; return m;
}
const HASH = {};
// Replace the generated layers with photo-scanned ones (CC0, Poly Haven): [layer, file, normal gain]
export async function photoSurfaces() {
  if (U.uSurf) return; const t = surfaceArray(), N = 512, d = t.image.data; U.uSurf = { value: t };
  const px = async f => { const b = await createImageBitmap(await (await fetch(new URL(`../tex/${f}.webp`, import.meta.url))).blob(), { colorSpaceConversion: 'none' }), c = canvas(N, N), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(b, 0, 0, N, N); b.close(); return x.getImageData(0, 0, N, N).data; };
  await Promise.all([[0, 0], [1, 8], [3, 9], [4, 2], [7, 1]].map(async ([l, f]) => { try {
    const [c, n] = await Promise.all([px(f + 'c'), px(f + 'n')]); let m = 0; for (let i = 0; i < c.length; i += 4) m += c[i] * .3 + c[i + 1] * .59 + c[i + 2] * .11; m /= N * N;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = (y * N + x) * 4, o = (l * N * N + (N - 1 - y) * N + x) * 4; d[o] = n[i]; d[o + 1] = n[i + 1]; d[o + 2] = n[i + 2]; d[o + 3] = Math.min(255, (c[i] * .3 + c[i + 1] * .59 + c[i + 2] * .11) / m * 176); }
  } catch { } })); t.needsUpdate = true;
}
export function finishMaterials(root) { U.uSurf ??= { value: surfaceArray() }; root.traverse(o => { for (const m of [].concat(o.material || [])) { const [k, l, s] = m.userData.surf || ['tile', false, .6]; if (m.isMeshStandardMaterial && !m.userData.photo) surf(m, k, l, s); } }); }

// Self-lit helper: surface keeps some of its own colour at night, as if under fluorescent tubes.
export function litMaterial(opt, k = 0.5, day = 0) {
  const m = new THREE.MeshStandardMaterial(opt);
  m.onBeforeCompile = s => { shared(s);
    s.fragmentShader = 'uniform float uNight;\n' + s.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*(uNight*${k.toFixed(3)}+${day.toFixed(3)});`); };
  m.customProgramCacheKey = () => 'lit' + k + '_' + day;
  return m;
}

//        hour  zenith    horizon   warm(sunward) sun      sunI  hemiSky  hemiGnd  hI   night
const K = [
  [4.0, '#070b1e', '#1a2140', '#2b2748', '#8fa6ff', .30, '#2b3b75', '#15131f', .55, 1],
  [5.2, '#28406e', '#8f8597', '#f0a273', '#ffa676', .9, '#6f83ae', '#3d3838', .8, .55],
  [6.4, '#4f86c6', '#f3cfae', '#ffc98a', '#ffd2a0', 2.6, '#a9c6ee', '#6d6358', 1.0, .05],
  [9.0, '#3d7fd0', '#c4dcee', '#e8eef0', '#fff1dc', 3.6, '#bcd8f5', '#7d776c', 1.15, 0],
  [15., '#3f7ec9', '#cfdfe8', '#f3e6cc', '#ffecc9', 3.5, '#bcd4f0', '#7d776c', 1.1, 0],
  [16.8, '#4a7dbb', '#f0d3a8', '#ffcf85', '#ffc476', 3.6, '#a9bdd9', '#93734f', 1.0, .05],
  [17.7, '#4a5f9e', '#f0a27c', '#ffa35a', '#ffae6c', 3.3, '#8f94b8', '#7d5642', .95, .28],
  [18.3, '#2f3d78', '#c0748a', '#ff8250', '#ff8a5a', 1.7, '#7a6bae', '#4c3440', .9, .6],
  [18.9, '#17265a', '#55508a', '#d0708a', '#a88cff', .55, '#5560ae', '#2c2538', .85, .88],
  [19.8, '#070f2b', '#222c58', '#43386a', '#9fb2ee', .42, '#3f4c78', '#201c26', .8, 1],
  [23., '#040817', '#141c3a', '#282440', '#9fb2ee', .36, '#354062', '#1a171f', .74, 1],
  [28., '#070b1e', '#1a2140', '#2b2748', '#8fa6ff', .30, '#2b3b75', '#15131f', .55, 1],
].map(r => r.map((v, i) => typeof v === 'string' ? new THREE.Color(v) : v));

const SKY_V = `varying vec3 vD; void main(){ vD=(modelMatrix*vec4(position,0.)).xyz; vec4 p=projectionMatrix*vec4((viewMatrix*vec4(vD*4000.,0.)).xyz,1.); gl_Position=p.xyww; }`;
const SKY_F = GOUT + `
varying vec3 vD; uniform vec3 uZen,uHor,uWarm,uSunCol,uSunDir; uniform float uNight,uTime,uCloud,uWet,uDetail,uSunVis;
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n2(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
void main(){
  vec3 d=normalize(vD); float y=d.y; vec2 hz=normalize(d.xz+1e-5);
  float s=max(dot(hz,normalize(uSunDir.xz)),0.), sd=max(dot(d,uSunDir),0.);
  vec3 hor=mix(uHor,uWarm,s*s*.85);
  vec3 c=mix(hor,uZen,pow(clamp(y*1.55,0.,1.),.55));
  c+=uWarm*pow(sd,6.)*.35*(1.-uNight*.6)*uSunVis;
  if(y<0.) c=hor;
  if(uDetail>.5){
    // stars
    if(y>0.02){ vec2 g=d.xz/(y+.35)*150.; vec2 id=floor(g); float r=h2(id);
      float st=step(.985,r)*smoothstep(.42,.0,length(fract(g)-.5)); st*=.55+.45*sin(uTime*(1.+r*3.)+r*90.);
      c+=vec3(.85,.92,1.)*st*smoothstep(.72,1.,uNight)*smoothstep(.02,.3,y)*(1.-uCloud*.7)*1.4; }
    // moon, over the bay
    vec3 md=normalize(vec3(.62,.42,.55)); float m=dot(d,md);
    float disc=smoothstep(.99968,.99976,m); vec2 mu=(d-md).xz*70.; float cr=.78+.22*fbm(mu*2.2+4.);
    c=mix(c,vec3(1.35,1.3,1.12)*cr,disc*smoothstep(.45,.9,uNight));
    c+=vec3(.55,.62,.9)*(pow(max(m,0.),900.)*.45+pow(max(m,0.),60.)*.07)*uNight;
    // sun
    c+=uSunCol*(smoothstep(.99945,.9997,sd)*7.+pow(sd,420.)*1.1)*uSunVis;
    // clouds
    if(y>.015){ vec2 q=d.xz/(y+.13); float f=fbm(q*.95+vec2(uTime*.004,uTime*.0016)); float f2=fbm(q*2.3-vec2(uTime*.003,0.)+f);
      float cov=mix(.60,.30,uCloud); float a=smoothstep(cov,cov+.30,f*.72+f2*.34)*smoothstep(.015,.16,y);
      float edge=smoothstep(cov+.30,cov+.02,f*.72+f2*.34);
      vec3 cc=mix(uZen*.55+uHor*.4,mix(uHor*1.05,uWarm*1.25,s*.75),.25+.75*edge); cc=mix(cc,uHor*.65+uZen*.35,uCloud*.55);
      cc+=vec3(.20,.11,.16)*uNight*.10; c=mix(c,cc,a*(.80-.25*uNight)); }
    // far mountains and Fuji, west-south-west of the city
    float az=atan(d.z,-d.x)-.27; float e=y;
    float ridge=.020+.016*n2(vec2(az*7.+3.,1.))+.010*n2(vec2(az*21.,4.)); ridge*=smoothstep(1.5,.7,abs(az));
    float ax=abs(az+.004); float fuji=.142*exp(-pow(ax*5.1,.92))-.012; fuji=min(fuji,.1185+.0016*sin(az*160.));
    vec3 far=mix(hor*.62+uZen*.22,uZen*.8+uHor*.12,.45);
    if(e<fuji&&e>-.02){ float snow=smoothstep(.074,.083,e+.012*(n2(vec2(az*90.,e*12.))-.5)+.007*sin(az*70.));
      vec3 sc=mix(uHor*1.02+.10*(1.-uNight),uWarm*1.05,.35)*(az>0.?.86:1.04); c=mix(mix(hor,far,smoothstep(-.02,.09,e)*.75+.2),sc,snow*.88); }
    if(e<ridge&&e>-.02) c=mix(hor,far*.82,.62*smoothstep(-.015,.02,e)+.15);
  }
  // city light dome
  c+=vec3(.36,.23,.20)*exp(-max(y,0.)*9.)*uNight*.20;
  // the light probe also sees a skyline, so glass and steel reflect a city rather than a void
  if(uDetail<.5){ float az=atan(d.z,d.x)*14.; float bh=.05+.16*h2(vec2(floor(az),3.))*h2(vec2(floor(az*.37),5.)); if(y<bh&&y>-.03){ vec2 wq=vec2(az*9.,y*160.); float w=step(.52,h2(floor(wq)))*step(.25,fract(wq.x))*step(.3,fract(wq.y)); c=mix(hor*.42,hor*.62,h2(vec2(floor(az),9.)))+mix(vec3(1.,.72,.42),vec3(.7,.85,1.),h2(vec2(floor(az),1.)))*w*uNight*1.5; } 
    c+=uSunCol*smoothstep(.9925,.997,sd)*14.*uSunVis; c=min(c,vec3(24.)); }
  gl_FragColor=vec4(c,1.); gNrm=vec4(0.); gVel=vec4(0.);
}`;

export class Environment {
  constructor(scene, renderer) {
    this.scene = scene; this.renderer = renderer;
    this.hour = 17.2; this.rain = 0; this.snow = 0; this.cloud = .25; this.t = { rain: 0, snow: 0, cloud: .25 };
    this.u = { uZen: { value: new THREE.Color() }, uHor: { value: new THREE.Color() }, uSunCol: { value: new THREE.Color() }, uCloud: { value: .2 }, uDetail: { value: 1 }, uSunVis: { value: 1 }, ...U };
    const mat = d => new THREE.ShaderMaterial({ vertexShader: SKY_V, fragmentShader: SKY_F, uniforms: { ...this.u, uDetail: { value: d } }, side: THREE.BackSide, depthWrite: false, fog: false });
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), mat(1)); this.dome.frustumCulled = false; this.dome.renderOrder = -10; scene.add(this.dome);
    // reflection probe: a stylised copy of the sky with a dark ground
    this.envScene = new THREE.Scene(); const d2 = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), mat(0)); d2.frustumCulled = false; this.envScene.add(d2);
    this.envGround = new THREE.Mesh(new THREE.CircleGeometry(40, 24).rotateX(-Math.PI / 2).translate(0, -2, 0), new THREE.MeshBasicMaterial({ color: '#333' })); this.envScene.add(this.envGround);
    this.pmrem = new THREE.PMREMGenerator(renderer);
    this.sun = new THREE.DirectionalLight('#fff', 3); this.sun.castShadow = true;
    const s = this.sun.shadow; s.mapSize.set(2048, 2048); s.camera.near = 10; s.camera.far = 900; s.bias = -0.0006; s.normalBias = .35;
    const R = 150; s.camera.left = -R; s.camera.right = R; s.camera.top = R; s.camera.bottom = -R;
    this.hemi = new THREE.HemisphereLight('#fff', '#444', 1); scene.add(this.sun, this.sun.target, this.hemi);
    scene.fog = new THREE.FogExp2('#ccc', .0003); this.envAge = 99; this.flash = 0;
  }
  set(hour, weather, instant) {
    this.hour = hour; Object.assign(this.t, weather); if (instant) { this.rain = this.t.rain; this.snow = this.t.snow; this.cloud = this.t.cloud; this.envAge = 99; }
  }
  update(dt, focus, under) {
    for (const k of ['rain', 'snow', 'cloud']) this[k] = damp(this[k], this.t[k], .25, dt);
    let h = this.hour % 24; if (h < 4) h += 24;
    let i = 0; while (i < K.length - 2 && K[i + 1][0] <= h) i++;
    const a = K[i], b = K[i + 1], f = clamp((h - a[0]) / (b[0] - a[0])), grey = this.cloud > .5 ? (this.cloud - .5) * 1.3 : 0;
    const col = (o, n) => { o.copy(a[n]).lerp(b[n], f); if (grey) { const l = o.r * .3 + o.g * .55 + o.b * .15; o.lerp(new THREE.Color(l * .92, l * .95, l * 1.03), grey); } return o; }, num = n => lerp(a[n], b[n], f);
    const night = num(9); U.uNight.value = night; U.uWet.value = this.rain; U.uSnow.value = damp(U.uSnow.value, this.snow > .3 ? 1 : 0, .4, dt); U.uUnder.value = under; U.uFocus.value.copy(focus);
    U.uLate.value = smooth(20, 25, h);
    col(this.u.uZen.value, 1); col(this.u.uHor.value, 2); col(U.uWarm.value, 3); col(this.u.uSunCol.value, 4); this.u.uCloud.value = this.cloud;
    // sun path: up in the east (over the Skytree), down behind Fuji
    const ph = (h - 6) / 12.25 * Math.PI, el = Math.sin(ph) * .95, day = h > 5 && h < 19.2, dir = U.uSunDir.value;
    dir.set(Math.cos(ph) * .97, Math.max(el, day ? -.12 : -.3), .27 + .25 * Math.max(el, 0)).normalize();
    if (h > 19.2 || h < 5) dir.set(-.96, -.2, .27).normalize();
    this.u.uSunVis.value = clamp(1 - this.cloud * .9) * smooth(19.0, 18.2, h) * (h < 5 ? 0 : 1);
    const moonlit = night > .82, L = moonlit ? new THREE.Vector3(.62, .6, .55).normalize() : dir.clone().setY(Math.max(dir.y, .30)).normalize();
    // snap the shadow camera to a coarse grid to stop crawling edges
    const g = 4, fx = Math.round(focus.x / g) * g, fz = Math.round(focus.z / g) * g;
    this.sun.target.position.set(fx, 8, fz); this.sun.position.set(fx, 8, fz).addScaledVector(L, 420);
    const cut = 1 - under * .985; this.sun.color.copy(this.u.uSunCol.value);
    this.sun.intensity = num(5) * 1.45 * (1 - grey * .75) * cut * (this.sunCut ?? 1);
    this.hemi.color.copy(col(new THREE.Color(), 6)); this.hemi.groundColor.copy(col(new THREE.Color(), 7)); this.hemi.intensity = num(8) * (1 - under * .8) * .72;
    const fog = this.scene.fog; fog.color.copy(this.u.uHor.value); fog.density = lerp(.00024, .00030, night) + this.rain * .00042 + this.snow * .0006;
    fog.color.r += .36 * .2 * night; fog.color.g += .23 * .2 * night; fog.color.b += .20 * .2 * night;
    this.scene.environmentIntensity = lerp(.62, .55, night) * (1 - under * .8);
    this.envAge += dt; if (this.envAge > 12) { this.envAge = 0; this.envGround.material.color.copy(this.hemi.groundColor).multiplyScalar(.5); const old = this.rt; this.rt = this.pmrem.fromScene(this.envScene, .02, .1, 100); this.scene.environment = this.rt.texture; old?.dispose(); }
  }
}
