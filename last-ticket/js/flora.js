// Procedural vegetation: branching trunks plus soft-lit leaf cards.
import { THREE, V, RNG, TAU, Builder, noise } from './util.js';
import { patch, textures } from './mats.js';

function leafTex(kind) {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'), r = new RNG(5);
  const leaf = (x, y, L, w, a, sh) => { g.save(); g.translate(x, y); g.rotate(a); const gr = g.createLinearGradient(0, -w, 0, w); gr.addColorStop(0, `rgb(${sh},${sh},${sh})`); gr.addColorStop(1, `rgb(${sh * .72},${sh * .72},${sh * .72})`); g.fillStyle = gr; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(L * .45, -w, L, 0); g.quadraticCurveTo(L * .45, w, 0, 0); g.fill(); g.strokeStyle = `rgba(255,255,255,.25)`; g.lineWidth = 1; g.beginPath(); g.moveTo(0, 0); g.lineTo(L, 0); g.stroke(); g.restore(); };
  if (kind === 'needle') { for (let k = 0; k < 9; k++) { const y0 = 128, a0 = -.9 + k * .225; for (let i = 0; i < 26; i++) { const t = i / 26, x = 8 + t * 236 * Math.cos(a0 * .55), y = y0 + t * 210 * Math.sin(a0 * .55), s = 130 + r.f() * 110; leaf(x, y, 26 * (1 - t * .5), 2.6, a0 + 1, s); leaf(x, y, 26 * (1 - t * .5), 2.6, a0 - 1, s); } } }
  else if (kind === 'palm') { g.strokeStyle = '#999'; g.lineWidth = 5; g.beginPath(); g.moveTo(0, 128); g.lineTo(252, 128); g.stroke(); for (let i = 0; i < 40; i++) { const x = 6 + i * 6, L = 118 * Math.sin(Math.min(1, .25 + i / 26) * 1.57) * (1 - Math.max(0, i - 26) / 18), s = 150 + r.f() * 100; leaf(x, 128, L, 5, .95, s); leaf(x, 128, L, 5, -.95, s * .9); } }
  else if (kind === 'blossom') { for (let i = 0; i < 120; i++) { const a = r.f() * TAU, d = Math.sqrt(r.f()) * 108, x = 128 + Math.cos(a) * d, y = 128 + Math.sin(a) * d, s = 190 + r.f() * 65; for (let k = 0; k < 5; k++) leaf(x, y, 13, 8, k * 1.256 + a, s); g.fillStyle = 'rgb(210,120,130)'; g.beginPath(); g.arc(x, y, 2, 0, TAU); g.fill(); } }
  else for (let i = 0; i < 150; i++) { const a = r.f() * TAU, d = Math.sqrt(r.f()) * 98; leaf(128 + Math.cos(a) * d, 128 + Math.sin(a) * d, 18 + r.f() * 16, 7 + r.f() * 4, r.f() * TAU, 120 + r.f() * 130); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
const TX = {};
const LEAFV = { begin_vertex: `#include <begin_vertex>
  #ifdef USE_INSTANCING
  vec3 iw=instanceMatrix[3].xyz;
  #else
  vec3 iw=vec3(0.);
  #endif
  float sw=uv1.x;transformed+=vec3(sin(uTime*1.3+iw.x*.3+position.y*.4),sin(uTime*2.1+position.x*2.)*.4,cos(uTime*1.1+iw.z*.3+position.x*.5))*sw*uWind;` };
export function leafMat(kind, col) {
  const map = TX[kind] ??= leafTex(kind);
  const m = patch(new THREE.MeshStandardMaterial({ map, vertexColors: true, alphaTest: .42, side: THREE.DoubleSide, roughness: .7, color: new THREE.Color(1.9, 1.9, 1.9) }), 'leaf', {
    vpars: 'attribute vec2 uv1;', v: LEAFV,
    f: { normal_fragment_begin: '#include <normal_fragment_begin>\n#ifdef DOUBLE_SIDED\n normal*=faceDirection;\n#endif', opaque_fragment: `float bl=pow(max(dot(normalize(-vViewPosition),uSunView),0.),3.);outgoingLight+=diffuseColor.rgb*uSunCol*(.10+bl*.7)*max(0.,.6+.4*directLight0);\n#include <opaque_fragment>`, lights_fragment_begin: `#include <lights_fragment_begin>
     float directLight0=1.;
     #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
       directLight0=getShadow(directionalShadowMap[0],directionalLightShadows[0].shadowMapSize,directionalLightShadows[0].shadowIntensity,directionalLightShadows[0].shadowBias,directionalLightShadows[0].shadowRadius,vDirectionalShadowCoord[0]);
     #endif` },
  });
  const d = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map, alphaTest: .42 });
  d.onBeforeCompile = s => { s.uniforms.uTime = { value: 0 }; };
  m.userData.depth = d; return m;
}
class Cards { constructor() { this.p = []; this.n = []; this.u = []; this.c = []; this.w = []; this.i = []; }
  // quad centred at c with axes a,b ; normal n0 per-card for soft shading
  add(c, a, b, n0, col, sway = .03, uv0 = [0, 0, 1, 1]) { const k = this.p.length / 3; for (const [s, t] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { this.p.push(c.x + a.x * s + b.x * t, c.y + a.y * s + b.y * t, c.z + a.z * s + b.z * t); const nn = n0(V(this.p.at(-3), this.p.at(-2), this.p.at(-1))); this.n.push(nn.x, nn.y, nn.z); this.u.push(s < 0 ? uv0[0] : uv0[2], t < 0 ? uv0[1] : uv0[3]); this.c.push(col.r, col.g, col.b); this.w.push(sway, 0); } this.i.push(k, k + 1, k + 2, k, k + 2, k + 3); }
  geo() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); g.setAttribute('uv1', new THREE.Float32BufferAttribute(this.w, 2)); g.setIndex(this.i); return g; }
}
const rv = r => { const z = r.r(-1, 1), a = r.f() * TAU, s = Math.sqrt(1 - z * z); return V(s * Math.cos(a), z, s * Math.sin(a)); };

// returns {wood:geometry(s) via builder, leaf:geometry, leafKind}
export function makeTree(type, seed, w) {
  const r = new RNG(seed), b = new Builder(), c = new Cards(), L0 = new THREE.Color(w.leaf[0]), L1 = new THREE.Color(w.leaf[1]);
  const col = (t, sh = 1) => L0.clone().lerp(L1, t).multiplyScalar(sh * r.r(.8, 1.15));
  let kind = 'leaf', bark = '#5d4a38', matK = 'wood';
  const branch = (p, d, len, rad, depth, tips, bend = .35) => {
    const pts = [p.clone()], q = p.clone(), dir = d.clone(); for (let i = 0; i < 4; i++) { dir.addScaledVector(rv(r), bend * .5).add(V(0, .07, 0)).normalize(); q.addScaledVector(dir, len / 4); pts.push(q.clone()); }
    for (let i = 0; i < 4; i++) { const r0 = rad * (1 - i * .13), r1 = rad * (1 - (i + 1) * .13); const a = pts[i], e = pts[i + 1], dd = e.clone().sub(a), l = dd.length(); b.add(new THREE.CylinderGeometry(r1, r0, l * 1.04, depth ? 5 : 9, 1, true), matK, bark, new THREE.Matrix4().compose(a.clone().add(e).multiplyScalar(.5), new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), dd.normalize()), V(1, 1, 1))); }
    if (depth >= 2) tips.push(pts[4], pts[2]); else { tips.push(pts[4]); const n = depth ? 3 : 6; for (let i = 0; i < n; i++) { const at = pts[depth ? r.i(2, 4) : r.i(2, 4)], a = i / n * TAU + r.f(); branch(at, dir.clone().multiplyScalar(.55).add(V(Math.cos(a), r.r(.05, .6), Math.sin(a))).normalize(), len * r.r(.5, .72), rad * .5, depth + 1, tips, bend); } }
  };
  const canopy = (tips, size, center, per = 5, flat = 1) => { const nf = p => p.clone().sub(center).multiply(V(1, 1.2, 1)).normalize().add(V(0, .25, 0)).normalize(); let R = 0; tips.forEach(t => R = Math.max(R, t.distanceTo(center)));
    tips.forEach(t => { for (let i = 0; i < per; i++) { const o = t.clone().add(rv(r).multiplyScalar(size * .8).multiply(V(1, flat, 1))), n = rv(r), u = V().crossVectors(n, rv(r)).normalize().multiplyScalar(size * r.r(.75, 1.2)), v = V().crossVectors(n, u).normalize().multiplyScalar(u.length()); const dep = Math.min(1, o.distanceTo(center) / R); c.add(o, u, v, nf, col(r.f(), .5 + dep * .55), .05); } }); };
  if (type === 'oak' || type === 'birch' || type === 'cherry') {
    const birch = type === 'birch'; bark = birch ? '#cfc8bb' : type === 'cherry' ? '#4a3530' : '#5a4735'; if (type === 'cherry') kind = 'blossom';
    const tips = []; const H = birch ? 4.6 : type === 'cherry' ? 2.4 : 3.2; branch(V(0, -.3, 0), V(r.r(-.1, .1), 1, r.r(-.1, .1)).normalize(), H, birch ? .15 : .32, 0, tips, type === 'cherry' ? .8 : .3);
    b.cone(birch ? .25 : .55, 1.1, 0, .1, 0, matK, bark, null, 9);
    canopy(tips, birch ? .62 : .95, V(0, H * 1.25, 0), birch ? 4 : 5, type === 'cherry' ? .6 : .85);
  } else if (type === 'pine') {
    kind = 'needle'; bark = '#4d3b2e'; const H = r.r(8, 11); b.cyl(.05, .26, H, 0, H / 2 - .2, 0, matK, bark, null, 8);
    for (let y = 1.3; y < H; y += .55) { const R = (1 - y / H) * 2.7 + .25, n = Math.max(4, Math.round(R * 4.2)); for (let i = 0; i < n; i++) { const a = i / n * TAU + y * 2.4 + r.f() * .4, d = V(Math.cos(a), -.32 - r.f() * .12, Math.sin(a)), s = V(-Math.sin(a), 0, Math.cos(a)), l = R * r.r(.82, 1.1); c.add(V(0, y, 0).addScaledVector(d, l * .5), d.clone().multiplyScalar(l * .5), s.multiplyScalar(l * .42).add(V(0, r.r(-.12, .12), 0)), p => V(p.x, .9, p.z).normalize(), w.snowy ? col(r.f(), .7).lerp(new THREE.Color('#f2f7ff'), i % 2 ? .78 : .2) : col(r.f(), .7 + .4 * y / H), .03); } }
  } else if (type === 'palm') {
    kind = 'palm'; bark = '#8b735a'; const H = r.r(6, 8.5), lean = r.r(.8, 2.4), pts = []; for (let i = 0; i <= 8; i++) { const t = i / 8; pts.push(V(lean * t * t, H * t - .3, 0)); }
    for (let i = 0; i < 24; i++) { const f = t => V(lean * t * t, H * t - .3, 0), a = f(i / 24), e = f((i + 1) / 24), k = .24 - .11 * i / 24; b.add(new THREE.CylinderGeometry(k * 1.12, k * .92, a.distanceTo(e) * 1.05, 9, 1), matK, i % 2 ? '#8b735a' : '#776049', new THREE.Matrix4().compose(a.clone().add(e).multiplyScalar(.5), new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), e.clone().sub(a).normalize()), V(1, 1, 1))); }
    const top = pts[8]; for (let i = 0; i < 4; i++) b.ball(.16, top.x + Math.cos(i * 1.6) * .22, top.y - .2, Math.sin(i * 1.6) * .22, 'matte', '#5b3d22', null, null, 8);
    for (let i = 0; i < 18; i++) { const a = i * 2.4, up = r.r(-.15, .85), len = r.r(2.6, 3.3), S = 5; let q = top.clone(), pit = up; const side = V(-Math.sin(a), 0, Math.cos(a)); for (let k = 0; k < S; k++) { const d = V(Math.cos(a) * Math.cos(pit), Math.sin(pit), Math.sin(a) * Math.cos(pit)), l = len / S, m = q.clone().addScaledVector(d, l / 2); c.add(m, d.clone().multiplyScalar(l / 2), side.clone().multiplyScalar(.62), () => V(Math.cos(a) * .3, 1, Math.sin(a) * .3).normalize(), col(r.f() * .5 + k * .08, .95), .02 + k * .03, [k / S, 0, (k + 1) / S, 1]); q.addScaledVector(d, l); pit -= .36; } }
  } else if (type === 'bush' || type === 'scrub') {
    const tips = []; for (let i = 0; i < 9; i++) { const p = rv(r).multiply(V(.8, .45, .8)); p.y = Math.abs(p.y) + .2; tips.push(p); b.beam([0, -.1, 0], p, .02, 'wood', bark, 4); } canopy(tips, .42, V(0, .2, 0), type === 'bush' ? 8 : 4);
  } else if (type === 'cactus') {
    const G = '#5f7f45', arm = (pts, R) => { const cv = new THREE.CatmullRomCurve3(pts), g = new THREE.TubeGeometry(cv, 14, R, 16), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const k = i % 17, s = 1 + .13 * (k % 2 ? -1 : 1), t = Math.floor(i / 17) / 14, o = cv.getPointAt(t); P.setXYZ(i, o.x + (P.getX(i) - o.x) * s, o.y + (P.getY(i) - o.y) * s, o.z + (P.getZ(i) - o.z) * s); } g.computeVertexNormals(); b.add(g, 'matte', G); b.ball(R * .99, pts.at(-1).x, pts.at(-1).y, pts.at(-1).z, 'matte', G, null, null, 12); };
    const H = r.r(3, 5); arm([V(0, -.3, 0), V(0, H * .5, 0), V(0, H, 0)], .3); for (let i = 0; i < r.i(1, 3); i++) { const a = r.f() * TAU, y = H * r.r(.35, .55), x = Math.cos(a), z = Math.sin(a); arm([V(0, y, 0), V(x * .6, y + .05, z * .6), V(x * .85, y + .5, z * .85), V(x * .88, y + r.r(1, 1.8), z * .88)], .19); }
  } else if (type === 'dead') { bark = '#2c2523'; branch(V(0, -.3, 0), V(.1, 1, 0).normalize(), 2.8, .24, 0, [], .9); }
  else if (type === 'crystal') for (let i = 0; i < 7; i++) { const a = r.f() * TAU, h = r.r(.8, 3.2), t = r.r(0, .55); b.add(new THREE.CylinderGeometry(0, h * .13, h * .25, 6).translate(0, h * .62, 0), 'crystal', w.leaf[i % 2], new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(Math.cos(a) * t, a, Math.sin(a) * t))); b.add(new THREE.CylinderGeometry(h * .13, h * .1, h, 6), 'crystal', w.leaf[i % 2], new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(Math.cos(a) * t, a, Math.sin(a) * t))); }
  return { wood: b, leaf: c.i.length ? c.geo() : null, kind };
}
