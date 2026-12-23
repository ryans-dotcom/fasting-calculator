// Park layout, height field, painted path mask, ground/water shading, grass and scatter.
import { THREE, V, RNG, TAU, noise, fbm, ridge, clamp, smooth, lerp, Builder } from './util.js';
import { U, patch, pave, textures } from './mats.js';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { makeTree, leafMat } from './flora.js';

const SZ = 900, N = 361, MASK = 360;
const segD = (x, z, a, b) => { const dx = b.x - a.x, dz = b.z - a.z, t = clamp(((x - a.x) * dx + (z - a.z) * dz) / (dx * dx + dz * dz || 1)); return Math.hypot(x - a.x - dx * t, z - a.z - dz * t); };
const P2 = (x, z) => ({ x, z });

export function makeLayout(r) {
  const kind = r.pick(['ring', 'lagoon', 'boulevard']), m = r.chance(.5) ? 1 : -1, paths = [], plots = [], lakes = [], links = [];
  const line = (pts, w) => paths.push({ pts: pts.map(p => P2(p.x * m, p.z)), w });
  const big = (x, z, rot, e) => plots.push({ big: true, x: x * m, z, rot: m < 0 ? -rot : rot, hw: 72, hd: 36, e: P2(e.x * m, e.z) });
  const flat = (x, z, e) => plots.push({ x: x * m, z, r: 16, rot: Math.atan2((e.x - x) * m, e.z - z), e: P2(e.x * m, e.z) });
  if (kind !== 'boulevard') {
    const R = [], j = [0, 1, 2, 3, 4, 5, 6, 7].map(i => (i % 2 ? r.r(60, 68) : r.r(58, 66)));
    const c = new THREE.CatmullRomCurve3(j.map((q, i) => V(Math.sin(i * TAU / 8) * q, 0, Math.cos(i * TAU / 8) * q)), true); const pts = c.getPoints(48).slice(0, 48); pts.push(pts[0]);
    line(pts, 6); const c0 = kind === 'lagoon' ? 27 : 0;
    if (c0) { const q = []; for (let i = 0; i <= 24; i++) q.push(P2(Math.sin(i / 24 * TAU) * c0, Math.cos(i / 24 * TAU) * c0)); line(q, 5); lakes.push({ x: 0, z: 0, r: 21, center: 1 }); }
    [0, 12, 24, 36].forEach(i => { const p = pts[i], l = Math.hypot(p.x, p.z); line([P2(p.x / l * c0, p.z / l * c0), P2(p.x * .7 + p.x / l * c0 * .3, p.z * .7 + p.z / l * c0 * .3), p], i ? 5 : 8); });
    line([pts[0], P2(0, 98), P2(0, 126)], 9);
    const q = c0 ? 47 : 40; [6, 18, 30, 42].forEach(i => { const p = pts[i], l = Math.hypot(p.x, p.z); flat(p.x / l * q * .97, p.z / l * q * .97, p); });
    big(0, -119, 0, P2(pts[24].x, pts[24].z)); big(119, 0, -Math.PI / 2, P2(pts[12].x, pts[12].z)); big(-119, 0, Math.PI / 2, P2(pts[36].x, pts[36].z)); flat(49, 98, P2(0, 98)); flat(-49, 98, P2(0, 98));
  } else {
    line([P2(0, 126), P2(0, 80), P2(0, 55), P2(0, 30), P2(0, 5), P2(0, -20), P2(0, -45), P2(0, -66)], 11);
    const lp = [P2(0, 80), P2(50, 80), P2(61, 70), P2(63, 30), P2(62, 0), P2(63, -20), P2(61, -55), P2(50, -66), P2(0, -66), P2(-50, -66), P2(-61, -55), P2(-63, -20), P2(-62, 0), P2(-63, 30), P2(-61, 70), P2(-50, 80), P2(0, 80)]; line(lp, 5.5);
    line([P2(-63, 30), P2(0, 30), P2(63, 30)], 5); line([P2(-63, -20), P2(0, -20), P2(63, -20)], 5);
    for (const s of [1, -1]) { flat(33 * s, 55, P2(0, 55)); flat(33 * s, 5, P2(0, 5)); flat(33 * s, -44, P2(0, -45)); }
    big(0, -119, 0, P2(0, -66)); big(119, 0, -Math.PI / 2, P2(62, 0)); big(-119, 0, Math.PI / 2, P2(-62, 0));
  }
  const s = r.chance(.5) ? 1 : -1; lakes.push({ x: 116 * s, z: -116, r: 30 }); if (r.chance(.6)) lakes.push({ x: -112 * s, z: 112, r: 28 });
  const plaza = kind === 'lagoon' ? null : { x: 0, z: kind === 'ring' ? 0 : 30, r: 14 };
  const queues = plots.map(p => { const d = p.big ? p.hd + 1 : p.r + 1, f = P2(p.x + Math.sin(p.rot) * d, p.z + Math.cos(p.rot) * d); p.front = f; return [p.e, f]; });
  return { kind, paths, plots, lakes, plaza, queues, gate: P2(0, 122) };
}

export class Terrain {
  constructor(world, layout, r, quality) {
    this.w = world; this.L = layout; this.G = new THREE.Group(); this.r = r; this.seed = r.i(1, 9999); this.waterY = -.75;
    this.segs = []; layout.paths.forEach(p => { for (let i = 1; i < p.pts.length; i++) this.segs.push([p.pts[i - 1], p.pts[i], p.w / 2]); }); layout.queues.forEach(q => this.segs.push([q[0], q[1], 1.7]));
    this.makeHeight(); this.makeMask(); this.makeGround(); this.makeWater(); if (quality.grass) this.makeGrass(quality.grass); this.scatter(quality);
  }
  pathDist(x, z) { let d = 1e9; for (const s of this.segs) d = Math.min(d, segD(x, z, s[0], s[1]) - s[2]); const p = this.L.plaza; if (p) d = Math.min(d, Math.hypot(x - p.x, z - p.z) - p.r); return d; }
  plotDist(x, z) { let d = 1e9; for (const p of this.L.plots) { if (p.big) { const s = Math.sin(p.rot), c = Math.cos(p.rot), dx = x - p.x, dz = z - p.z, lx = Math.abs(dx * c - dz * s) - p.hw, lz = Math.abs(dx * s + dz * c) - p.hd; d = Math.min(d, Math.max(lx, lz)); } else d = Math.min(d, Math.hypot(x - p.x, z - p.z) - p.r); } return d; }
  raw(x, z) {
    const t = this.w.terrain, s = this.seed, R = Math.max(Math.abs(x), Math.abs(z)) * .55 + Math.hypot(x, z) * .45, o = smooth(158, 230, R), far = smooth(170, 420, R), n = fbm(x * .012 + s, z * .012, 4);
    let h = (fbm(x * .045 + s, z * .045 + s, 3) - .42) * 3.2 * (1 - o);
    if (t === 'hills') h += o * (n * 34 * (.4 + far) + 2) + far * 30 * fbm(x * .006, z * .006 + s, 3);
    else if (t === 'mesa') { const q = fbm(x * .009 + s, z * .009, 4), st = smooth(.52, .57, q) * 34 + smooth(.62, .66, q) * 28; h += o * (n * 6 + st * (.5 + far) * (.88 + .12 * noise(x * .15, z * .15))); }
    else if (t === 'peaks') h += o * (ridge(x * .0062 + s, z * .0062, 6, s) * 95 * (.22 + far) + n * 8);
    else if (t === 'island') { const e = smooth(150, 185, R + (n - .5) * 40); h = lerp(h, -9, e); const q = noise(x * .008 + s, z * .008, 0, 5); h += far * smooth(.7, .85, q) * 46 * (.7 + .3 * ridge(x * .02, z * .02, 4, s)); }
    else if (t === 'volcano') { const vx = x + 40, vz = z + 330, d = Math.hypot(vx, vz); h += o * (ridge(x * .01 + s, z * .01, 5, s) * 28 * (.3 + far)); const v = Math.max(0, 190 - d) * .72 * (.86 + .2 * ridge(x * .02, z * .02, 4, s)); h += d < 26 ? 105 - (26 - d) * .8 : v * smooth(230, 160, d); }
    else if (t === 'moon') { h += o * n * 24 + far * 18; h += this.craters(x, z); }
    return h;
  }
  craters(x, z) { let h = 0; const c = this.cr ??= Array.from({ length: 46 }, () => ({ x: this.r.r(-400, 400), z: this.r.r(-400, 400), r: this.r.r(5, 34) })); for (const k of c) { const d = Math.hypot(x - k.x, z - k.z) / k.r; if (d < 1.6) h += k.r * .2 * (d < 1 ? (d * d - 1) * .8 + .28 : .28 * smooth(1.6, 1, d)); } return h; }
  makeHeight() {
    const H = this.H = new Float32Array(N * N);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const x = (i / (N - 1) - .5) * SZ, z = (j / (N - 1) - .5) * SZ; let h = this.raw(x, z);
      if (Math.abs(x) < 190 && Math.abs(z) < 190) { h *= smooth(1.5, 14, Math.min(this.pathDist(x, z), this.plotDist(x, z))); if (this.w.terrain !== 'moon') for (const l of this.L.lakes) { const d = Math.hypot(x - l.x, z - l.z) + (l.center ? 0 : (noise(x * .08, z * .08) - .5) * 9); h = lerp(h, -4 * smooth(l.r + 1, l.r * .55, d) - (d < l.r + 1 ? .3 : 0), smooth(l.r + 6, l.r - 1, d)); } }
      H[j * N + i] = h;
    }
    this.hTex = new THREE.DataTexture(H, N, N, THREE.RedFormat, THREE.FloatType); this.hTex.magFilter = this.hTex.minFilter = THREE.NearestFilter; this.hTex.needsUpdate = true;
  }
  h(x, z) { const u = clamp((x / SZ + .5) * (N - 1), 0, N - 1.001), v = clamp((z / SZ + .5) * (N - 1), 0, N - 1.001), i = u | 0, j = v | 0, a = u - i, b = v - j, H = this.H, k = j * N + i; return lerp(lerp(H[k], H[k + 1], a), lerp(H[k + N], H[k + N + 1], a), b); }
  makeMask() {
    const S = 2048, c = this.canvas = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d'), X = v => (v / MASK + .5) * S, k = S / MASK, L = this.L;
    g.fillStyle = '#000'; g.fillRect(0, 0, S, S); g.globalCompositeOperation = 'lighter'; g.lineCap = g.lineJoin = 'round';
    const stroke = (pts, w, col) => { g.strokeStyle = col; g.lineWidth = w * k; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(X(p.x), X(p.z)) : g.moveTo(X(p.x), X(p.z))); g.stroke(); };
    const disc = (p, col, e = 0) => { g.fillStyle = col; g.beginPath(); g.arc(X(p.x), X(p.z), (p.r + e) * k, 0, TAU); g.fill(); };
    L.paths.forEach(p => { stroke(p.pts, p.w + .7, '#00f'); stroke(p.pts, p.w, '#f00'); }); L.queues.forEach(q => { stroke(q, 3.9, '#00f'); stroke(q, 3.2, '#0f0'); }); if (L.plaza) { disc(L.plaza, '#00f', .35); disc(L.plaza, '#f00'); } L.plots.forEach(p => p.big || disc({ x: p.x, z: p.z, r: 13.6 }, '#00004d'));
    this.paint = (x, z, r) => { disc({ x, z, r }, '#00004d'); this.mask.needsUpdate = true; };
    this.mask = new THREE.CanvasTexture(c); this.mask.flipY = false; this.mask.anisotropy = 8; this.mask.generateMipmaps = true;
  }
  makeGround() {
    const w = this.w, t = textures(), pv = pave(w.pave), g = new THREE.PlaneGeometry(SZ, SZ, N - 1, N - 1).rotateX(-Math.PI / 2), P = g.attributes.position; for (let i = 0; i < P.count; i++) P.setY(i, this.H[i]); g.computeVertexNormals();
    const C = c => ({ value: new THREE.Color(c) }), snow = w.snowy ? 1 : 0;
    const m = patch(new THREE.MeshStandardMaterial({ roughness: .95 }), 'ground', {
      uniforms: { gM: { value: this.mask }, gA: { value: t.ground.map }, gAn: { value: t.ground.normal }, gR: { value: t.rock.map }, gRn: { value: t.rock.normal }, gP: { value: pv.map }, gPn: { value: pv.normal }, c0: C(w.ground[0]), c1: C(w.ground[1]), c2: C(w.ground[2]), cR: C(w.rock), cP: C(w.paveC), cQ: C(w.pal[2]), kSnow: { value: snow }, kIsl: { value: w.terrain === 'island' ? 1 : 0 }, kLava: { value: w.terrain === 'volcano' ? 1 : 0 }, kMesa: { value: w.terrain === 'mesa' ? 1 : 0 }, gHole: this.hole = { value: new THREE.Vector3(0, 0, -1) }, kPav: { value: w.pave === 'plank' ? .3 : .62 } },
      vpars: 'varying vec3 wP,wN;', v: { begin_vertex: '#include <begin_vertex>\nwP=position;wN=normal;' },
      fpars: `varying vec3 wP,wN;uniform sampler2D gM,gA,gAn,gR,gRn,gP,gPn;uniform vec3 c0,c1,c2,cR,cP,cQ,gHole;uniform float kSnow,kIsl,kLava,kMesa,kPav;vec3 gN;float gRo;vec3 gE;
        vec3 un(vec4 t){return t.xyz*2.-1.;}`,
      f: { map_fragment: `if(distance(wP.xz,gHole.xy)<gHole.z)discard;{
        vec2 p=wP.xz;float dist=length(vViewPosition),fa=smoothstep(140.,30.,dist);vec4 n1=texture2D(uNoise,p*.006),n2=texture2D(uNoise,p*.043);
        vec4 a=texture2D(gA,p*.42),a2=texture2D(gA,p.yx*.093);float det=mix(a2.r,a.r,.35+.4*fa)*1.55;
        float mx=smoothstep(.38,.62,n1.r*.6+n2.g*.4);vec3 base=mix(c0,c1,mx);base=mix(base,c2,smoothstep(.62,.75,n2.r*.7+n1.g*.3)*.55);base*=det;
        vec3 nn=un(texture2D(gAn,p*.42))*vec3(fa,fa,1.);float ro=.96;
        float sl=1.-wN.y,rk=smoothstep(.16,.34,sl+(n2.r-.5)*.14);
        vec3 bw=pow(abs(wN),vec3(4.));bw/=bw.x+bw.y+bw.z;vec3 rt=texture2D(gR,wP.zy*.05).rgb*bw.x+texture2D(gR,p*.05).rgb*bw.y+texture2D(gR,wP.xy*.05).rgb*bw.z;rt*=.6+.8*texture2D(gR,wP.zy*.3).r*bw.x+.8*texture2D(gR,wP.xy*.3).r*(bw.z+bw.y);
        vec3 rc=cR*rt*1.35;rc=mix(rc,rc*mix(vec3(.62,.5,.45),vec3(1.3,1.12,.95),smoothstep(.3,.7,texture2D(uNoise,vec2(wP.y*.045+n1.r*.12,.3)).r)),kMesa);
        base=mix(base,rc,rk*(1.-kSnow*.35));
        if(kSnow>.5)ro=mix(.62,.9,rk);
        float bch=kIsl*smoothstep(.75,-.15,wP.y+(n2.g-.5)*.5);base=mix(base,c1*det*1.05,bch);
        float wet=smoothstep(-.25,-.8,wP.y)*(1.-kLava);base*=1.-wet*.45;ro=mix(ro,.35,wet);
        gE=vec3(0);if(kLava>.5){float v=abs(texture2D(uNoise,p*.011+.2).r-.5)*2.;float cr=smoothstep(.055,.0,v+(n2.b-.5)*.05)*smoothstep(172.,195.,max(abs(p.x),abs(p.y)));cr=max(cr,smoothstep(-.4,-1.1,wP.y));cr*=.6+.7*texture2D(uNoise,p*.05+uTime*.006).g;gE=vec3(2.6,.42,.04)*cr*1.6;base*=1.-cr;}
        vec4 k=texture2D(gM,p/${MASK}.+.5);if(max(abs(p.x),abs(p.y))>178.)k=vec4(0);float e=(n2.b-.5)*.10;float cu=smoothstep(.45,.55,k.b),pa=smoothstep(.45,.55,k.r+k.g*step(k.r,.5)),qu=smoothstep(.45,.55,k.g)*(1.-smoothstep(.45,.55,k.r));
        float worn=smoothstep(.02,.4,k.b)*(1.-cu);base=mix(base,mix(c2,c1,.45)*det*1.15,worn*.6);
        vec4 pt=texture2D(gP,p*kPav);vec3 pc=mix(cP,mix(cP,cQ,.55),qu)*pt.rgb*1.75*(.82+.36*n2.r)*(.9+.2*n1.g);vec3 cc=cP*.62*(.7+.5*texture2D(gR,p*.8).r);
        base=mix(base,cc,cu);base=mix(base,pc,pa);nn=mix(nn,vec3(0,0,1),cu);nn=mix(nn,un(texture2D(gPn,p*kPav)),pa*fa);
        ro=mix(ro,mix(.86,.5+.3*n2.g,pa),cu);
        if(kSnow>.5){float dr=smoothstep(.55,.68,n2.r*.6+n1.b*.4)*cu;base=mix(base,c0*det*.9,dr*.8);}
        diffuseColor.rgb*=base;gRo=ro;gN=normalize(wN+vec3(nn.x,0.,nn.y)*.75*(1.-rk)+(texture2D(gRn,wP.xy*.1+wP.z*.07).xyz-.5)*rk*1.1);
      }`, roughnessmap_fragment: 'float roughnessFactor=gRo;', normal_fragment_maps: 'normal=normalize((viewMatrix*vec4(gN,0.)).xyz);', emissivemap_fragment: 'totalEmissiveRadiance+=gE;' } });
    const ms = this.ground = new THREE.Mesh(g, m); ms.receiveShadow = true; this.G.add(ms);
  }
  waterMat(o = {}) {
    const w = this.w, lava = w.terrain === 'volcano';
    return patch(new THREE.MeshPhysicalMaterial({ color: '#fff', roughness: .06, metalness: 0, transparent: true, ior: 1.33, envMapIntensity: 1.2 }), 'water' + (o.plain ? 'P' : ''), {
      uniforms: { hT: { value: this.hTex }, wY: { value: o.y ?? this.waterY }, dC: { value: new THREE.Color(o.deep || (w.id === 'coral' ? '#02505f' : w.snowy ? '#0b2036' : '#0d3336')) }, sC: { value: new THREE.Color(o.shallow || (w.id === 'coral' ? '#2fd0c4' : '#3a6f62')) } },
      vpars: 'varying vec3 wP;', v: { begin_vertex: '#include <begin_vertex>\nwP=(modelMatrix*vec4(position,1.)).xyz;' },
      fpars: `varying vec3 wP;uniform sampler2D hT;uniform float wY;uniform vec3 dC,sC;
        float hh(vec2 p){vec2 u=(p/${SZ}.+.5)*${N - 1}.;vec2 i=floor(u),f=u-i;vec4 q;q.x=texelFetch(hT,ivec2(i),0).r;q.y=texelFetch(hT,ivec2(i)+ivec2(1,0),0).r;q.z=texelFetch(hT,ivec2(i)+ivec2(0,1),0).r;q.w=texelFetch(hT,ivec2(i)+ivec2(1,1),0).r;return mix(mix(q.x,q.y,f.x),mix(q.z,q.w,f.x),f.y);}`,
      f: { map_fragment: o.plain ? 'float dp=1.2;{float f=smoothstep(.55,.75,texture2D(uNoise,wP.xz*.3+uTime*.05).g);diffuseColor=vec4(mix(mix(sC,dC,.6),vec3(.9),f*.35),.93);}' : `float dp=max(0.,wY-hh(wP.xz));if(abs(wP.x)>${SZ / 2 - 2}.||abs(wP.z)>${SZ / 2 - 2}.)dp=9.;{vec3 c=mix(sC,dC,1.-exp(-dp*.55));float n=texture2D(uNoise,wP.xz*.11+uTime*.012).g;float fo=smoothstep(.55,.0,dp+(n-.5)*.7)*smoothstep(.35,.6,texture2D(uNoise,wP.xz*.22-uTime*.02).b+.12*sin(uTime*.8-dp*9.));diffuseColor=vec4(mix(c,vec3(.93,.97,1.),fo),clamp(.35+dp*.9,0.,.97)*smoothstep(0.,.12,dp));}`,
        normal_fragment_maps: `{vec2 p=wP.xz;float d=length(vViewPosition),k=.42/(1.+d*.012);vec3 a=texture2D(uNoise,p*.045+uTime*vec2(.011,.007)).rgb,b=texture2D(uNoise,p*.16-uTime*vec2(.018,-.013)).rgb;float e=.008;
          float h0=a.g+b.g*.4;float hx=texture2D(uNoise,(p*.045+vec2(e,0.))+uTime*vec2(.011,.007)).g+texture2D(uNoise,(p*.16+vec2(e*3.5,0.))-uTime*vec2(.018,-.013)).g*.4,hz=texture2D(uNoise,(p*.045+vec2(0.,e))+uTime*vec2(.011,.007)).g+texture2D(uNoise,(p*.16+vec2(0.,e*3.5))-uTime*vec2(.018,-.013)).g*.4;
          normal=normalize((viewMatrix*vec4(normalize(vec3((h0-hx)*k*3.2,1.,(h0-hz)*k*3.2)),0.)).xyz);}` } });
  }
  makeWater() {
    if (this.w.terrain === 'moon' || this.w.terrain === 'volcano') return;
    const add = (x, z, s) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s, 1, 1).rotateX(-Math.PI / 2), this.wm ??= this.waterMat()); m.position.set(x, this.waterY, z); m.receiveShadow = true; m.renderOrder = 1; this.G.add(m); };
    if (this.w.terrain === 'island') add(0, 0, 2600); else this.L.lakes.forEach(l => add(l.x, l.z, l.r * 2.6));
  }
  makeGrass(count) {
    const w = this.w; if (!w.grass) return; const r = new RNG(3), S = 56;
    const mk = (n, flower) => {
      const g = new THREE.InstancedBufferGeometry(); let p, idx;
      if (!flower) { p = [-1, 0, 0, 1, 0, 0, -.8, .4, 0, .8, .4, 0, -.45, .75, 0, .45, .75, 0, 0, 1, 0]; idx = [0, 1, 2, 2, 1, 3, 2, 3, 4, 4, 3, 5, 4, 5, 6]; }
      else { p = [-.12, 0, 0, .12, 0, 0, 0, .9, 0]; idx = [0, 1, 2]; for (let i = 0; i < 6; i++) { const a = i / 6 * TAU, k = p.length / 3; p.push(0, .9, 0, Math.cos(a - .4) * 3.4, 1.02, Math.sin(a - .4) * 3.4, Math.cos(a + .4) * 3.4, 1.02, Math.sin(a + .4) * 3.4); idx.push(k, k + 1, k + 2); } }
      g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(p.map((_, i) => i % 3 === 1 ? 1 : 0), 3)); g.setIndex(idx);
      const o = new Float32Array(n * 4), q = Math.sqrt(n); for (let i = 0; i < n; i++) { o[i * 4] = ((i % Math.floor(q)) + r.f()) / q * S; o[i * 4 + 1] = (Math.floor(i / q) + r.f()) / q * S; o[i * 4 + 2] = r.f() * TAU; o[i * 4 + 3] = r.f(); }
      g.setAttribute('aO', new THREE.InstancedBufferAttribute(o, 4)); g.instanceCount = n;
      const m = patch(new THREE.MeshStandardMaterial({ roughness: .75, side: THREE.DoubleSide }), 'grass' + flower, {
        uniforms: { hT: { value: this.hTex }, gM: { value: this.mask }, uC: this.camU ??= { value: new THREE.Vector3() }, g0: { value: new THREE.Color(w.grass[0]) }, g1: { value: new THREE.Color(w.grass[1]) }, dens: { value: w.grass[2] }, f0: { value: new THREE.Color(w.flowers[0]) }, f1: { value: new THREE.Color(w.flowers[1] || w.flowers[0]) }, f2: { value: new THREE.Color(w.flowers[2] || w.flowers[0]) } },
        vpars: `attribute vec4 aO;uniform sampler2D hT,gM;uniform vec3 uC,g0,g1,f0,f1,f2;uniform float dens;varying vec3 vG;
          float hh(vec2 p){vec2 u=(p/${SZ}.+.5)*${N - 1}.;vec2 i=floor(u),f=u-i;return mix(mix(texelFetch(hT,ivec2(i),0).r,texelFetch(hT,ivec2(i)+ivec2(1,0),0).r,f.x),mix(texelFetch(hT,ivec2(i)+ivec2(0,1),0).r,texelFetch(hT,ivec2(i)+ivec2(1,1),0).r,f.x),f.y);}`,
        v: { begin_vertex: `vec2 q=mod(aO.xy-uC.xz,${S}.)-${S / 2}.+uC.xz;float dc=length(q-uC.xz);vec3 k=texture2D(gM,q/${MASK}.+.5).rgb;vec4 nz=texture2D(uNoise,q*.021);float hy=hh(q);
          float s=(1.-smoothstep(.02,.25,max(k.b,max(k.r,k.g))))*smoothstep(${S / 2}.,${S / 2 - 10}.,dc)*step(-.45,hy)*step(max(abs(q.x),abs(q.y)),178.);s*=step(aO.w,${flower ? 'smoothstep(.48,.66,nz.g)*.75' : 'dens*(.55+.75*nz.r)'});
          float H=${flower ? '.34+.2*aO.w' : '(.13+.30*nz.r*nz.g*2.2+.13*aO.w)'},W=${flower ? '.016' : '.017+dc*.0011'};float ca=cos(aO.z),sa=sin(aO.z);
          vec3 b=vec3(position.x*W,position.y*H,position.z*W);b=vec3(b.x*ca-b.z*sa,b.y,b.x*sa+b.z*ca);
          float wv=texture2D(uNoise,q*.018-uTime*.035*vec2(1.,.6)).r-.35;float bd=position.y*position.y;b.xz+=(vec2(1.,.5)*wv*.42*uWind+vec2(sa,ca)*.12)*bd*H*2.2;b.y-=bd*abs(wv)*.09;
          vec3 transformed=vec3(q.x,hy-.02,q.y)+b*s;if(s<.01)transformed=vec3(0.,-99.,0.);
          ${flower ? 'float fk=fract(aO.w*37.+nz.b*2.);vG=position.y<.85?g0*.7:(fk<.4?f0:fk<.7?f1:f2);' : 'vG=mix(g0*.42,mix(g0,g1,clamp(nz.g*.9+aO.w*.35-.15,0.,1.)),position.y)*(.85+.3*aO.w);'}` },
        fpars: 'varying vec3 vG;', f: { map_fragment: 'diffuseColor.rgb*=vG;', normal_fragment_begin: '#include <normal_fragment_begin>\nnormal=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);', opaque_fragment: 'float bl=pow(max(dot(normalize(-vViewPosition),uSunView),0.),4.);outgoingLight+=vG*uSunCol*bl*.45;\n#include <opaque_fragment>' } });
      const ms = new THREE.Mesh(g, m); ms.frustumCulled = false; ms.receiveShadow = true; this.G.add(ms);
    };
    mk(count, 0); mk(Math.floor(count * .035), 1);
  }
  scatter(q) {
    const w = this.w, r = this.r, spots = {}, types = w.trees, keep = this.trunks = [];
    const bag = types.flatMap(([t, k]) => Array(Math.round(k * 10)).fill(t)); const V2 = 3;
    const put = (x, z, s, t) => { const k = (t || r.pick(bag)) + ':' + r.i(0, V2 - 1), y = this.h(x, z); (spots[k] ??= []).push(new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), r.f() * TAU), V(s, s * r.r(.9, 1.15), s))); return y; };
    const wild = { mesa: .35, luna: .3, cinder: .55 }[w.id] ?? 1;
    for (let i = 0, n = 0; i < 6000 && n < 210 * wild; i++) { const x = r.r(-172, 172), z = r.r(-172, 172), pd = this.pathDist(x, z); if (pd < 2.4 || this.plotDist(x, z) < 2.5 || this.h(x, z) < -.2) continue; if (pd > 14 && r.chance(.3)) continue; put(x, z, r.r(.75, 1.2)); if (w.id !== 'luna') keep.push({ x, z, r: .45 }); n++; }
    for (let i = 0, n = 0; i < 9000 && n < q.far * wild; i++) { const x = r.r(-400, 400), z = r.r(-400, 400), R = Math.max(Math.abs(x), Math.abs(z)); if (R < 172 || r.f() < smooth(200, 400, R) * .6) continue; const h = this.h(x, z), sl = Math.abs(this.h(x + 2, z) - h) + Math.abs(this.h(x, z + 2) - h); if (h < .2 || sl > 3 || (w.terrain === 'peaks' && h > 60) || noise(x * .02, z * .02) < .3) continue; put(x, z, r.r(.9, 1.6)); n++; }
    // bushes hugging fences
    if (!['luna', 'frost', 'cinder'].includes(w.id)) for (let i = 0, n = 0; i < 3000 && n < 130; i++) { const x = r.r(-160, 160), z = r.r(-160, 160), d = this.plotDist(x, z); if (d < .6 || d > 2.4 || this.pathDist(x, z) < 1) continue; put(x, z, r.r(.7, 1.1), w.id === 'mesa' ? 'scrub' : 'bush'); n++; }
    const M = { wood: this.woodM ??= patch(new THREE.MeshStandardMaterial({ vertexColors: true, map: textures().rock.map, normalMap: textures().rock.normal, roughness: .95 }), 'bark') };
    M.matte = M.wood; M.crystal = patch(new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .12, emissive: '#3a6aa0', emissiveIntensity: .5, transparent: true, opacity: .85, flatShading: true }), 'crystal');
    let sd = 1; for (const k in spots) {
      const t = k.split(':')[0], T = makeTree(t, this.seed + sd++ * 77, w), L = spots[k]; T.wood.instance(M, L).children.forEach(c => { c.receiveShadow = true; this.G.add(c); });
      if (T.leaf) { const col = null, mt = leafMat(T.kind, col), im = new THREE.InstancedMesh(T.leaf, mt, L.length); L.forEach((m, i) => { im.setMatrixAt(i, m); im.setColorAt(i, new THREE.Color().setHSL(0, 0, r.r(.72, 1))); }); im.customDepthMaterial = mt.userData.depth; im.castShadow = im.receiveShadow = true; im.computeBoundingSphere(); this.G.add(im); }
    }
    // rocks
    const rock = s => { let g = new THREE.IcosahedronGeometry(1, 4); g.deleteAttribute('uv'); g.deleteAttribute('normal'); g = mergeVertices(g, 1e-4); const P = g.attributes.position, v = V(); for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i); const n = fbm(v.x * 1.3 + 9 + s, v.y * 1.3 + v.z * 1.7 + s, 4); v.multiplyScalar(.62 + n * .8); v.y *= .7; P.setXYZ(i, v.x, v.y, v.z); } g.computeVertexNormals(); const b = new Builder(); b.add(g, 'stone', w.rock); return b; };
    const RM = { stone: patch(new THREE.MeshStandardMaterial({ vertexColors: true, map: textures().rock.map, normalMap: textures().rock.normal, roughness: .93 }), 'bark') };
    for (let s = 0; s < 3; s++) { const L = []; for (let i = 0; i < 400 && L.length < 45; i++) { const x = r.r(-240, 240), z = r.r(-240, 240); if (this.pathDist(x, z) < 1.5 || this.plotDist(x, z) < 2) continue; const k = r.r(.2, 1.1) * (Math.max(Math.abs(x), Math.abs(z)) > 175 ? 3 : 1); L.push(new THREE.Matrix4().compose(V(x, this.h(x, z), z), new THREE.Quaternion().setFromEuler(new THREE.Euler(r.f() * .5, r.f() * TAU, 0)), V(k, k, k))); } this.G.add(rock(s * 7).instance(RM, L)); }
  }
}
