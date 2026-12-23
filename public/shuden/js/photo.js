// Photo-scanned materials and HDR skies (CC0 scans from Poly Haven) for the maze.
import * as THREE from 'three';
import { U, shared, GOUT } from './env.js';
import { canvas, clamp, lerp, damp } from './util.js';

export const M = { concrete: 0, moss: 1, ballast: 2, leaves: 3, grass: 4, rust: 5, cracked: 6, iron: 7, asphalt: 8, brick: 9 };
const LAYERS = 10, url = f => new URL(`../tex/${f}.webp`, import.meta.url);
const bitmap = async f => createImageBitmap(await (await fetch(url(f))).blob(), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' });

export async function loadPhoto(renderer, N, tick) {
  const A = new Uint8Array(N * N * LAYERS * 4), B = new Uint8Array(N * N * LAYERS * 4), c = canvas(N, N), x = c.getContext('2d', { willReadFrequently: true }); let done = 0;
  const put = (b, D, l) => { x.drawImage(b, 0, 0, N, N); const s = new Uint32Array(x.getImageData(0, 0, N, N).data.buffer), d = new Uint32Array(D.buffer); for (let y = 0; y < N; y++) d.set(s.subarray(y * N, y * N + N), (l * N + N - 1 - y) * N); b.close(); };
  await Promise.all(Array.from({ length: LAYERS }, async (_, l) => { const [a, n] = await Promise.all([bitmap(l + 'c'), bitmap(l + 'n')]); put(a, A, l); put(n, B, l); tick?.(++done / LAYERS); }));
  const arr = (D, srgb) => { const t = new THREE.DataArrayTexture(D, N, N, LAYERS); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy()); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t; };
  const map = async (f, srgb = true) => { const t = new THREE.Texture(await bitmap(f)); t.flipY = false; t.colorSpace = srgb ? THREE.SRGBColorSpace : ''; t.anisotropy = 8; t.needsUpdate = true; return t; };
  const [ivy, clump, grass] = await Promise.all(['ivy', 'clump', 'grass'].map(f => map(f)));
  U.uAlb = { value: arr(A, true) }; U.uNrm = { value: arr(B) }; return { ivy, clump, grass };
}

// One uber-material for every scanned solid. Vertex attribute aM = [layer, tiles per metre, tint, growth].
// growth > 0 lets moss creep in from ledges and damp spots, growth < 0 lets leaf litter drift in.
const PV = `attribute vec4 aM; varying vec4 vM; varying vec3 vWP,vWN;
#ifdef PULSE
varying float vPu;
#endif
`;
const PF = `varying vec4 vM; varying vec3 vWP,vWN; uniform highp sampler2DArray uAlb,uNrm; vec4 pN; float pH;
float ph2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float pn2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(ph2(i),ph2(i+vec2(1,0)),f.x),mix(ph2(i+vec2(0,1)),ph2(i+vec2(1,1)),f.x),f.y);}
float pfb(vec2 p){return pn2(p)*.5+pn2(p*2.1+7.)*.28+pn2(p*4.7+3.)*.22;}
vec2 pUV(vec3 p,vec3 n){ vec3 a=abs(n); return a.y>a.x&&a.y>a.z?p.xz:(a.x>a.z?p.zy:p.xy); }
`;
export function photoMat(o = {}) {
  const local = !!o.local, m = new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0, side: o.side ?? THREE.FrontSide });
  m.onBeforeCompile = s => { shared(s);
    s.vertexShader = PV + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      { vec4 q=vec4(transformed,1.); vec3 n=normal;
      #ifdef USE_INSTANCING
        q=instanceMatrix*q; n=mat3(instanceMatrix)*n;
      #endif
      q=modelMatrix*q; vM=aM; vWP=${local ? 'position' : 'q.xyz'}; vWN=${local ? 'normal' : 'normalize(mat3(modelMatrix)*n)'}; }`);
    s.fragmentShader = PF + s.fragmentShader.replace('#include <color_fragment>', `
      { vec2 uv=pUV(vWP,vWN); float up=vWN.y; vec2 u1=uv*vM.y; float L=floor(vM.x+.5);
        vec4 a=texture(uAlb,vec3(u1,L)); pN=texture(uNrm,vec3(u1,L));
        // a second, rotated sample at another scale hides the repeat of the scan
        vec2 u2=mat2(.8,.6,-.6,.8)*uv*vM.y*.37+.31; vec4 a2=texture(uAlb,vec3(u2,L)); float mx=smoothstep(.35,.65,pfb(uv*.11+L)); a.rgb=mix(a.rgb,a2.rgb,mx*.55);
        if(L<.5){ vec3 mn=textureLod(uAlb,vec3(u1,0.),7.).rgb; a.rgb=mix(mn,a.rgb,.62); pN.rg=mix(vec2(.5),pN.rg,.8); }
        if(L>3.5&&L<4.5){ a.rgb=mix(textureLod(uAlb,vec3(u1,4.),8.).rgb*(.6+.9*pfb(uv*.35)),a.rgb,.28); }
        float mac=pfb(uv*.045); vec3 c=a.rgb*mix(.62,1.28,mac)*vM.z; float lum=dot(a.rgb,vec3(.3,.6,.1));
        float wall=1.-smoothstep(.4,.7,abs(up));
        // rain streaks run down the face; the foot of every wall stays damp and dark
        float st=pn2(vec2(uv.x*.55+pn2(uv*.3)*.5,uv.y*.03))*(.55+.6*pn2(vec2(uv.x*2.1+9.,uv.y*.05))); c*=mix(1.,mix(1.08,.5,smoothstep(.28,.72,st)),wall*${local ? '.35' : '.85'});
        float damp1=wall*smoothstep(5.,0.,vWP.y)*${local ? '0.' : '1.'}; c*=1.-.45*damp1; pN.b=mix(pN.b,pN.b*.55,max(damp1*.8,wall*smoothstep(.4,.75,st)*.5));
        float g=abs(vM.w); if(g>.01){ float lay=vM.w>0.?1.:3.; vec2 ug=uv*(vM.w>0.?.22:.42); vec4 b=texture(uAlb,vec3(ug,lay)); vec4 bn=texture(uNrm,vec3(ug,lay)); float f=pfb(uv*.16+3.)*.75+pfb(uv*.6)*.25;
          float k=g*(.55+.75*max(up,0.)+.45*damp1)+f-.98+(.32-lum)*.5; k=smoothstep(.0,.16,k)*(L>3.5&&L<4.5?.45:1.); c=mix(c,b.rgb*(vM.w>0.?vec3(.62,.78,.40):vec3(1.05)),k); pN=mix(pN,bn,k); }
        c=mix(c,vec3(.72,.76,.82),uSnowK*smoothstep(.3,.8,up)*smoothstep(.3,.6,pfb(uv*.4)+up*.2)); pH=lum; diffuseColor.rgb=c; }`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=clamp(pN.b*mix(1.,.55,uWetK),.05,1.);')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor=(vM.x>6.5&&vM.x<7.5)?.55:0.;')
      .replace('#include <normal_fragment_maps>', `
      { vec2 suv=pUV(vWP,vWN); vec2 nn=(pN.rg-.5)*2.*${(o.bump ?? 1.15).toFixed(2)};
        vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition); vec2 s0=dFdx(suv),s1=dFdy(suv); vec3 q1p=cross(q1,normal),q0p=cross(normal,q0); vec3 T=q1p*s0.x+q0p*s1.x,B=q1p*s0.y+q0p*s1.y; float dt=max(dot(T,T),dot(B,B)); float sc=dt==0.?0.:inversesqrt(dt); normal=normalize(normal+(T*nn.x+B*nn.y)*sc); }`);
    s.fragmentShader = 'uniform float uWetK,uSnowK;\n' + s.fragmentShader; s.uniforms.uWetK = U.uWetK; s.uniforms.uSnowK = U.uSnowK; };
  m.userData.photo = 1; m.customProgramCacheKey = () => 'photo' + local + (o.bump ?? 1.15); return m;
}
U.uWetK = { value: 0 }; U.uSnowK = { value: 0 };

// Leaf cards: alpha-tested, double sided, lit through from behind, moving in the wind.
export function leafMat(map, o = {}) {
  const m = new THREE.MeshStandardMaterial({ map, alphaTest: o.cut ?? .5, side: THREE.DoubleSide, roughness: .58, bumpMap: map, bumpScale: o.bump ?? 2.5 });
  m.onBeforeCompile = s => { shared(s); s.vertexShader = 'attribute vec4 aU; uniform float uTime;\n' + s.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\n vec2 au=aU.xy+vec2(uv.x,1.-uv.y)*aU.zw; vMapUv=au; vBumpMapUv=au;').replace('#include <begin_vertex>', `#include <begin_vertex>
     { vec3 ip=instanceMatrix[3].xyz; float w=${o.root === 'top' ? '(1.-uv.y)' : 'uv.y'}; float t=uTime*1.3+dot(ip,vec3(.13,.07,.11)); transformed.z+=w*w*(sin(t)*.05+sin(t*2.7+uv.x*5.)*.02)*${(o.sway ?? 1).toFixed(2)}; }`);
    s.fragmentShader = 'uniform vec3 uSunDir;\n' + s.fragmentShader.replace('uniform vec3 uSunDir; uniform vec3 uWarm;', 'uniform vec3 uWarm;').replace('#include <fog_pars_fragment>', THREE.ShaderChunk.fog_pars_fragment.replace('uniform vec3 uSunDir;', '')).replace('#include <normal_fragment_begin>', `#include <normal_fragment_begin>\n${o.up ? 'normal=normalize(mix(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz,.65));' : ''}`)
      .replace('#include <emissivemap_fragment>', `{ vec3 vd=normalize(-vViewPosition); float th=pow(max(dot(vd,normalize((viewMatrix*vec4(uSunDir,0.)).xyz)),0.),3.); totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.1,1.2,.5)*(.04+th*.6); }`); };
  m.userData.photo = 1; m.customProgramCacheKey = () => 'leaf' + (o.root || '') + (o.up ? 1 : 0) + (o.sway ?? 1); return m;
}

// ---- image based lighting from captured skies ----
const SKYV = 'varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*vec4((viewMatrix*vec4(position*4000.,0.)).xyz,1.); gl_Position=p.xyww; }';
const SKYF = GOUT + 'varying vec3 vD; uniform sampler2D tSky; uniform float uK; uniform vec3 uHz; void main(){ vec3 d=normalize(vD); vec2 u=vec2(atan(d.z,d.x)/6.2831853+.5,asin(clamp(d.y,-1.,1.))/3.1415927+.5); vec3 c=textureLod(tSky,u,0.).rgb*uK; c=mix(c,uHz,smoothstep(.16,-.02,d.y)); gl_FragColor=vec4(c,1.); gNrm=vec4(0.); gVel=vec4(0.); }';
export const SKIES = {
  day: { sun: [.5947, .2334], col: '#fff0d8', power: 7.5, fog: '#b9c3c4', warm: '#f2e2c0', dens: .0011, k: 1.0, env: 1.0, hemi: 1.5, tint: [1.34, 1.25, 1.1], night: 0, wet: .15 },
  sunset: { sun: [.6079, .40], col: '#ffb070', power: 7, fog: '#b59a8c', warm: '#ffb877', dens: .0014, k: .85, env: .95, hemi: 1.0, tint: [1.3, 1.16, 1.02], night: .25, wet: .2 },
  overcast: { sun: [.5908, .33], col: '#dfe8f2', power: 1.5, fog: '#8d9a9e', warm: '#aab4b4', dens: .0017, k: .9, env: 1.1, hemi: .6, tint: [.98, 1.02, 1.0], night: .18, wet: .75 },
};
export class PhotoSky {
  constructor(scene, renderer) {
    this.scene = scene; this.pm = new THREE.PMREMGenerator(renderer); this.cache = {}; this.u = { uSunVis: { value: 1 }, uHor: { value: new THREE.Color() }, tSky: { value: null }, uK: { value: 1 }, uHz: { value: new THREE.Color() } };
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), new THREE.ShaderMaterial({ vertexShader: SKYV, fragmentShader: SKYF, uniforms: this.u, side: THREE.BackSide, depthWrite: false })); this.dome.frustumCulled = false; this.dome.renderOrder = -10; scene.add(this.dome);
    this.sun = new THREE.DirectionalLight('#fff', 3); this.sun.castShadow = true; const s = this.sun.shadow; s.mapSize.set(2048, 2048); s.camera.near = 10; s.camera.far = 700; s.bias = -.0005; s.normalBias = .22; const R = 105; s.camera.left = -R; s.camera.right = R; s.camera.top = R; s.camera.bottom = -R;
    this.hemi = new THREE.HemisphereLight('#d9d6c8', '#8a7a5c', .3); scene.add(this.sun, this.sun.target, this.hemi); scene.fog = new THREE.FogExp2('#aaa', .001);
  }
  async load(k) {
    if (this.cache[k]) return this.cache[k]; const b = await bitmap('sky_' + k), W = b.width, H = b.height, c = canvas(W, H), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(b, 0, 0); b.close(); const p = x.getImageData(0, 0, W, H).data, d = new Uint16Array(W * H * 4), lut = Uint16Array.from({ length: 256 }, (_, i) => THREE.DataUtils.toHalfFloat(Math.pow(i / 255, 4) * 81)), one = lut[84];
    for (let y = 0; y < H; y++) for (let i = 0; i < W; i++) { const s = (y * W + i) * 4, o = ((H - 1 - y) * W + i) * 4; d[o] = lut[p[s]]; d[o + 1] = lut[p[s + 1]]; d[o + 2] = lut[p[s + 2]]; d[o + 3] = one; }
    const t = new THREE.DataTexture(d, W, H, THREE.RGBAFormat, THREE.HalfFloatType); t.mapping = THREE.EquirectangularReflectionMapping; t.minFilter = t.magFilter = THREE.LinearFilter; t.wrapS = THREE.RepeatWrapping; t.needsUpdate = true; return this.cache[k] = { t, env: this.pm.fromEquirectangular(t).texture };
  }
  async use(k) {
    const q = await this.load(k), S = this.S = SKIES[k], az = (S.sun[0] - .5) * Math.PI * 2, el = (.5 - S.sun[1]) * Math.PI; this.dir = new THREE.Vector3(Math.cos(az) * Math.cos(el), Math.sin(el), Math.sin(az) * Math.cos(el)); U.uSunDir.value.copy(this.dir); this.u.tSky.value = q.t; this.u.uK.value = S.k; this.u.uHz.value.set(S.fog); this.u.uHor.value.set(S.fog).multiplyScalar(.4); U.uWarm.value.set(S.warm);
    this.scene.environment = q.env; this.scene.environmentIntensity = S.env; this.sun.color.set(S.col); this.sun.intensity = S.power; this.hemi.intensity = S.hemi; this.tint = new THREE.Vector3(...S.tint); this.scene.fog.color.set(S.fog); this.scene.fog.density = S.dens; U.uNight.value = S.night; U.uWet.value = 0; U.uSnow.value = 0; U.uUnder.value = 0; U.uWetK.value = S.wet; this.u.uSunVis.value = k === 'overcast' ? .1 : 1; }
  update(f) { const g = 3, x = Math.round(f.x / g) * g, z = Math.round(f.z / g) * g; U.uFocus.value.set(x, 0, z); this.sun.target.position.set(x, 10, z); this.sun.position.set(x, 10, z).addScaledVector(this.dir, 330); }
}
