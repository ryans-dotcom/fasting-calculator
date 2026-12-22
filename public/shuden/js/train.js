// Rolling stock (all drawn from shared instanced pools) and the people who ride it.
import * as THREE from 'three';
import { U, shared, litMaterial } from './env.js';
import { hash, rng, canvasTex, mat, Baker, BOX, clamp, lerp, LED, JP } from './util.js';

export const CAR = 20.2, HALF = 9.8, DOORS = [-7.35, -2.45, 2.45, 7.35];
const PROFILE = [[1.18, .92], [1.42, .98], [1.475, 1.3], [1.475, 2.95], [1.40, 3.24], [1.18, 3.5], [.7, 3.66], [0, 3.7]];

function shellGeometry(cab) {
  const b = new Baker(), S = '#c4cace', R = '#a9b0b5', K = '#2b2f33', full = [...PROFILE, ...PROFILE.slice(0, -1).reverse().map(p => [-p[0], p[1]])];
  // rings along the car; the cab end leans back and rounds in
  const rings = cab ? [[-HALF, 1, 0], [8.7, 1, 0], [9.25, .985, 0], [9.6, .94, 0], [9.8, .86, 0]] : [[-HALF, 1, 0], [HALF, 1, 0]];
  const pt = (r, p) => new THREE.Vector3(p[0] * r[1], .92 + (p[1] - .92) * (1 - (1 - r[1]) * .35), r[0] - (r[0] > 8.8 ? Math.max(0, p[1] - 1.9) * .22 * ((r[0] - 8.8)) : 0));
  for (let i = 1; i < rings.length; i++) for (let k = 0; k < full.length - 1; k++) { const roof = (full[k][1] + full[k + 1][1]) / 2 > 3.3; b.quad(pt(rings[i - 1], full[k]), pt(rings[i - 1], full[k + 1]), pt(rings[i], full[k + 1]), pt(rings[i], full[k]), roof ? R : S); }
  const cap = (r, s, c) => { for (let k = 0; k < full.length - 1; k++) { const o = new THREE.Vector3(0, 1.9, pt(r, [0, 1.9])[`z`]), A = pt(r, full[k]), B = pt(r, full[k + 1]); s > 0 ? b.quad(o, A, B, o.clone(), c) : b.quad(o, B, A, o.clone(), c); } };
  cap(rings[0], -1, '#40464b'); cap(rings[rings.length - 1], 1, '#dfe3e5');
  // doors: raised panels with dark seams
  for (const s of [-1, 1]) for (const z of DOORS) { b.box(s * 1.478, 2.12, z, .03, 2.02, 1.36, '#d5dadd'); b.box(s * 1.482, 2.12, z, .03, 2.02, .03, '#33383c'); for (const e of [-.69, .69]) b.box(s * 1.48, 2.12, z + e, .03, 2.04, .03, '#5a6166'); b.box(s * 1.5, 3.2, z, .05, .05, .5, '#8c9398'); }
  // underframe, bogies, wheels
  b.box(0, .84, 0, 2.5, .2, 18.8, K); for (let i = 0; i < 6; i++) b.box((i % 2 ? .55 : -.55), .56, -4.4 + i * 1.75, 1.3, .5, 1.3, ['#3a3f44', '#4a5055', '#32363a'][i % 3]);
  for (const z of [-6.9, 6.9]) { b.box(0, .5, z, 2.0, .26, 2.9, '#22262a'); for (const w of [-1.05, 1.05]) { for (const s of [-1, 1]) b.add(new THREE.CylinderGeometry(.43, .43, .12, 16).rotateZ(Math.PI / 2), mat(s * .55, .43, z + w), '#7b7f82'); b.box(0, .43, z + w, 1.3, .14, .14, '#444'); } }
  // roof: air-conditioning packs and vents
  for (const z of [-4.2, 4.2]) { b.box(0, 3.86, z, 1.95, .36, 3.4, '#b4babd'); for (let i = -2; i <= 2; i++) b.box(0, 4.05, z + i * .62, 1.7, .03, .08, '#6d7478'); }
  if (!cab) { const P = '#4c5358'; b.box(0, 3.85, -8, 1.5, .12, 1.4, P); b.beam(new THREE.Vector3(0, 3.9, -8.4), new THREE.Vector3(0, 4.55, -7.6), .08, P); b.beam(new THREE.Vector3(0, 4.55, -7.6), new THREE.Vector3(0, 5.18, -8.2), .07, P); b.box(0, 5.2, -8.2, 1.7, .05, .22, '#222'); }
  if (cab) { // face: black glass mask, buffers, coupler, anti-climber
    b.box(0, .7, 9.55, 2.4, .5, .3, '#3b4045'); b.box(0, .78, 9.95, .3, .3, .7, '#24282b'); for (const s of [-1, 1]) b.box(s * 1.1, 1.28, 9.62, .1, .5, .14, '#555');
  }
  return b.geometry();
}
function liveryGeometry(cab) {
  const b = new Baker(), z1 = cab ? 8.7 : HALF; for (const s of [-1, 1]) { b.box(s * 1.485, 1.44, (z1 - HALF) / 2, .02, .2, z1 + HALF, '#fff'); b.box(s * 1.40, 3.17, (z1 - HALF) / 2, .1, .14, z1 + HALF, '#fff', 0, 0, s * .28); for (const z of DOORS) b.box(s * 1.5, 1.44, z, .02, .2, 1.36, '#fff'); }
  for (const z of [-7.6, 0, 7.2]) b.box(0, 3.715, z, .95, .03, z ? 2.2 : 4.2, '#fff');
  if (cab) { b.box(0, 1.5, 9.74, 2.3, .52, .14, '#fff'); for (let i = 0; i < 7; i++) for (let k = 0; k < 15; k++) { const r = .055 * (1 - i / 8); b.box(-1.05 + k * .15, 1.82 + i * .09, 9.79 - i * .01, r * 2, r * 2, .02, '#fff'); } for (const s of [-1, 1]) b.box(s * 1.18, 2.4, 9.45, .12, 1.7, .3, '#fff', s * .3); }
  return b.geometry();
}
const interiorTex = () => canvasTex(2048, 204, (c, W, H) => {
  const r = rng(12), px = W / 19.6, win = (z, w, y, h) => { const x = (z + 9.8 - w / 2) * px, ww = w * px, yy = (3.15 - y) / 1.95 * H, hh = h / 1.95 * H; c.save(); c.beginPath(); c.roundRect(x, yy, ww, hh, 7); c.clip(); const g = c.createLinearGradient(0, yy, 0, yy + hh); g.addColorStop(0, '#fffdf2'); g.addColorStop(.12, '#fff4d8'); g.addColorStop(.6, '#e8d3a6'); g.addColorStop(1, '#a98e63'); c.fillStyle = g; c.fillRect(x, yy, ww, hh);
    c.fillStyle = '#c9b48a'; c.fillRect(x, yy + hh * .1, ww, 3); if (ww > 90) { c.fillStyle = '#3c7d5a'; c.fillRect(x, yy + hh * .8, ww, hh); for (let q = x + 8; q < x + ww; q += 17) { c.strokeStyle = '#8c7a58'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(q, yy + hh * .1); c.lineTo(q, yy + hh * .24); c.stroke(); c.beginPath(); c.arc(q, yy + hh * .3, 4, 0, 7); c.stroke(); } for (let i = 0; i < 3; i++) { c.fillStyle = ['#d94f5c', '#4f86d9', '#e3b23c', '#fff'][r() * 4 | 0]; c.fillRect(x + ww * (.1 + .3 * i), yy + 3, 26, 13); } }
    const n = Math.round(ww / 24); for (let i = 0; i < n; i++) if (r() < .62) { const sx = x + r() * ww, hy = yy + hh * (.34 + r() * .3), k = 7 + r() * 2.5; c.fillStyle = ['#2b2a33', '#39332f', '#23303f', '#4a2f33', '#30382f'][r() * 5 | 0]; c.beginPath(); c.arc(sx, hy, k, 0, 7); c.fill(); c.beginPath(); c.roundRect(sx - k * 1.7, hy + k * .8, k * 3.4, hh, 8); c.fill(); } c.restore(); c.strokeStyle = '#1c2024'; c.lineWidth = 4; c.beginPath(); c.roundRect(x, yy, ww, hh, 7); c.stroke(); };
  for (const d of DOORS) for (const s of [-.33, .33]) win(d + s, .5, 2.95, .95); for (const z of [-4.9, 0, 4.9]) win(z, 3.05, 2.95, 1.05); for (const z of [-9, 9]) win(z, .95, 2.95, 1.05);
});
export const LIVERY = ['#80c241', '#f15a22', '#ffd400', '#00b2e5', '#e60012', '#8f76d6', '#009bbf', '#f39700'];
const DEST = ['終電', '回送', '試運転', '回送'];

const _m = new THREE.Matrix4(), ZERO = new THREE.Matrix4().makeScale(0, 0, 0), _c = new THREE.Color();
export class CarPool {
  constructor(scene, nMid = 70, nCab = 64) {
    this.free = { mid: [...Array(nMid).keys()], cab: [...Array(nCab).keys()] }; this.sets = {};
    const shell = new THREE.MeshStandardMaterial({ vertexColors: true, metalness: .55, roughness: .34 }), liv = litMaterial({ roughness: .4, metalness: .15 }, .22), tex = interiorTex();
    shell.onBeforeCompile = s => { shared(s); s.vertexShader = 'varying vec3 vO;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvO=position;'); s.fragmentShader = 'varying vec3 vO; uniform float uNight,uUnder,uSnow;\n' + s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n float cr=smoothstep(.5,.4,abs(fract(vO.y*9.)-.5))*step(vO.y,1.3)*step(.95,vO.y); diffuseColor.rgb*=1.-.12*cr; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.9,.93,.97),uSnow*step(3.55,vO.y)*.8);').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.9,.8)*max(uNight,uUnder)*mix(.10,.20,smoothstep(3.2,3.6,vO.y));'); };
    shell.userData.surf = ['steel', true, 1]; liv.userData.surf = ['steel', true, .5];
    const glass = new THREE.MeshStandardMaterial({ map: tex, alphaTest: .5, roughness: .12, metalness: .2 }); glass.onBeforeCompile = s => { shared(s); s.fragmentShader = 'uniform float uNight,uUnder;\n' + s.fragmentShader.replace('#include <emissivemap_fragment>', 'float gn=max(uNight,uUnder); totalEmissiveRadiance+=diffuseColor.rgb*(.10+1.15*gn); diffuseColor.rgb*=.42;'); }; this.glassTex = tex; glass.userData.surf = ['steel', true, .15];
    const gb = new Baker(), v = (x, y, z) => new THREE.Vector3(x, y, z); for (const s of [-1, 1]) { const x = s * 1.5; gb.quad(v(x, 1.2, s > 0 ? HALF : -HALF), v(x, 1.2, s > 0 ? -HALF : HALF), v(x, 3.15, s > 0 ? -HALF : HALF), v(x, 3.15, s > 0 ? HALF : -HALF), '#fff'); } const gg = gb.geometry();
    const lights = new Baker(); for (const s of [-1, 1]) { lights.add(new THREE.CircleGeometry(.13, 16), mat(s * .92, 3.12, 9.66), '#fff'); lights.add(new THREE.CircleGeometry(.10, 16), mat(s * .66, 3.14, 9.68), '#fff'); }
    const lightMat = new THREE.MeshBasicMaterial({ toneMapped: false }); lightMat.onBeforeCompile = s => { shared(s); s.vertexShader = 'attribute float aL; varying float vL2;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvL2=aL;'); s.fragmentShader = 'varying float vL2;\n' + s.fragmentShader.replace('#include <color_fragment>', 'diffuseColor.rgb=vL2>.5?vec3(6.,5.8,5.2):(vL2<-.5?vec3(4.5,.12,.06):vec3(.2));'); };
    const mask = new Baker(); { const g = new THREE.PlaneGeometry(2.36, 1.42, 10, 6), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setXYZ(i, x * (1 - Math.max(0, y) * .10), y + 2.62, 9.82 - Math.pow(Math.abs(x), 3) * .12 - Math.max(0, y + .1) * .2); } g.computeVertexNormals(); mask.add(g, new THREE.Matrix4(), '#07090c'); }
    const maskMat = new THREE.MeshStandardMaterial({ color: '#0a0d11', roughness: .08, metalness: .4 });
    maskMat.userData.surf = ['steel', true, .1]; const ledTex = canvasTex(256, 256, c => { c.fillStyle = '#080808'; c.fillRect(0, 0, 256, 256); c.font = `48px ${LED}`; c.textAlign = 'center'; c.textBaseline = 'middle'; DEST.forEach((t, i) => { c.fillStyle = i ? '#ffb02e' : '#7dff9a'; c.fillText(t, 128, i * 64 + 34); }); }); const ledG = new THREE.PlaneGeometry(.86, .215).translate(0, 3.13, 9.69), ledMat = new THREE.MeshBasicMaterial({ map: ledTex }); ledMat.onBeforeCompile = s => { shared(s); s.vertexShader = 'attribute float aD;\n' + s.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\nvMapUv=vec2(uv.x,(uv.y+3.-aD)*.25);'); s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', 'diffuseColor.rgb*=1.8;'); };
    const mk = (geo, m, n, shadow = true) => { const im = new THREE.InstancedMesh(geo, m, n); for (let i = 0; i < n; i++) im.setMatrixAt(i, ZERO); im.castShadow = shadow; im.receiveShadow = shadow; im.frustumCulled = false; scene.add(im); return im; };
    const lg = lights.geometry(); lg.setAttribute('aL', this.aL = new THREE.InstancedBufferAttribute(new Float32Array(nCab), 1)); ledG.setAttribute('aD', this.aD = new THREE.InstancedBufferAttribute(new Float32Array(nCab), 1));
    const lm = liveryGeometry(false), lc = liveryGeometry(true); this.sets.mid = [mk(shellGeometry(false), shell, nMid), mk(lm, liv, nMid, false), mk(gg.clone(), glass, nMid, false)]; this.sets.cab = [mk(shellGeometry(true), shell, nCab), mk(lc, liv, nCab, false), mk(gg, glass, nCab, false), mk(lg, lightMat, nCab, false), mk(mask.geometry(), maskMat, nCab, false), mk(ledG, ledMat, nCab, false)];
    for (const t of ['mid', 'cab']) this.sets[t][1].setColorAt(0, _c);
  }
  alloc(type, color, light = 0, dest = 1) { const i = this.free[type].pop(); if (i === undefined) return null; this.sets[type][1].setColorAt(i, _c.set(color)); this.sets[type][1].instanceColor.needsUpdate = true; if (type === 'cab') { this.aL.setX(i, light); this.aD.setX(i, dest); this.aL.needsUpdate = this.aD.needsUpdate = true; } return { type, i }; }
  room(cars) { return this.free.cab.length >= 2 && this.free.mid.length >= cars - 2; }
  set(c, m) { for (const s of this.sets[c.type]) { s.setMatrixAt(c.i, m); s.instanceMatrix.needsUpdate = true; } }
  release(c) { this.set(c, ZERO); this.free[c.type].push(c.i); }
  hide(c) { this.set(c, ZERO); }
}

// A string of cars following a list of track segments.
const A = {}, B = {}, f = new THREE.Vector3(), l = new THREE.Vector3(), up = new THREE.Vector3();
export class Consist {
  constructor(pool, n, color, dest) { this.pool = pool; this.n = n; this.color = color; this.cars = []; this.mats = []; for (let i = 0; i < n; i++) { this.cars.push(pool.alloc(i === 0 || i === n - 1 ? 'cab' : 'mid', color, i === 0 ? 1 : i === n - 1 ? -1 : 0, dest)); this.mats.push(new THREE.Matrix4()); } this.trail = []; this.length = n * CAR; }
  // trail: segments newest first; s: nose distance along trail[0]
  place(seg, s) { this.trail = [seg]; this.s = s; let back = s, cur = seg; while (back < this.length + 10) { const p = cur.kind === 'conn' ? cur.inSeg : cur.prevs?.[0]; if (!p) break; this.trail.push(p); back += p.len; cur = p; } }
  at(back, o) { let s = this.s - back, i = 0; while (s < 0 && i < this.trail.length - 1) { i++; s += this.trail[i].len; } const g = this.trail[i]; g.at(Math.max(0, s), o); if (s < 0) { o.x += o.tx * s; o.y += o.ty * s; o.z += o.tz * s; } o.seg = g; return o; }
  advance(ds, choose) { this.s += ds; while (this.s > this.trail[0].len) { const n = choose(this.trail[0]); this.s -= this.trail[0].len; this.trail.unshift(n); let tot = this.s; let k = 1; while (k < this.trail.length && tot < this.length + 20) { tot += this.trail[k].len; k++; } this.trail.length = Math.min(this.trail.length, k + 1); } while (this.s < 0 && this.trail.length > 1) { this.trail.shift(); this.s += this.trail[0].len; } }
  update(roll = 0, sway = 0) { for (let i = 0; i < this.n; i++) { const c = i * CAR + CAR / 2; this.at(c - 6.9, A); this.at(c + 6.9, B); f.set(A.x - B.x, A.y - B.y, A.z - B.z).normalize(); l.set(f.z, 0, -f.x).normalize(); up.crossVectors(f, l); const m = this.mats[i]; const r = roll + sway * Math.sin(U.uTime.value * 3.1 + i * 1.7); up.addScaledVector(l, r).normalize(); l.crossVectors(up, f).normalize(); m.makeBasis(l, up, f).setPosition((A.x + B.x) / 2, (A.y + B.y) / 2, (A.z + B.z) / 2); if (i === this.n - 1) { m.multiply(FLIP); } if (this.cars[i]) this.pool.set(this.cars[i], m); } }
  release() { this.cars.forEach(c => c && this.pool.release(c)); this.cars = []; }
}
const FLIP = new THREE.Matrix4().makeRotationY(Math.PI);

// Sliding doors and lit openings on the platform side of the player's train.
export class Doors {
  constructor(scene, cars) { this.n = cars * 4; const T = '#eef1f2'; const leaf = new Baker(); leaf.box(0, 0, 0, .05, 2.0, .67, T); leaf.box(.02, .38, 0, .03, .95, .5, '#1c2733'); leaf.box(.027, -.58, 0, .02, .2, .67, '#80c241'); this.leaf = new THREE.InstancedMesh(leaf.geometry(), litMaterial({ vertexColors: true, metalness: .3, roughness: .35 }, .3), this.n * 2); const hole = new Baker(); hole.box(0, 0, 0, .012, 2.0, 1.34, '#fff'); const hm = new THREE.MeshBasicMaterial({ map: canvasTex(128, 192, c => { const g = c.createLinearGradient(0, 0, 0, 192); g.addColorStop(0, '#fffef6'); g.addColorStop(.7, '#f0dcb4'); g.addColorStop(1, '#8b8276'); c.fillStyle = g; c.fillRect(0, 0, 128, 192); c.fillStyle = '#c7b48c'; c.fillRect(20, 20, 4, 170); c.fillRect(104, 20, 4, 170); c.fillStyle = '#b9a67f'; c.fillRect(44, 60, 40, 60); }) }); this.hole = new THREE.InstancedMesh(hole.geometry(), hm, this.n); this.leaf.frustumCulled = this.hole.frustumCulled = false; scene.add(this.leaf, this.hole); this.off = false; }
  update(open, mats) { if (open < .002) { if (!this.off) { for (let i = 0; i < this.n; i++) { this.hole.setMatrixAt(i, ZERO); this.leaf.setMatrixAt(i * 2, ZERO); this.leaf.setMatrixAt(i * 2 + 1, ZERO); } this.off = true; this.leaf.instanceMatrix.needsUpdate = this.hole.instanceMatrix.needsUpdate = true; } return; } this.off = false; const e = open * open * (3 - 2 * open); let i = 0; mats.forEach((m, c) => { const s = c === mats.length - 1 ? -1 : 1; for (const z of DOORS) { this.hole.setMatrixAt(i, _m.multiplyMatrices(m, mat(s * 1.515, 2.12, z))); for (const k of [-1, 1]) this.leaf.setMatrixAt(i * 2 + (k > 0 ? 1 : 0), _m.multiplyMatrices(m, mat(s * 1.545, 2.12, z + k * (.335 + e * .64), s < 0 ? Math.PI : 0))); i++; } }); this.leaf.instanceMatrix.needsUpdate = this.hole.instanceMatrix.needsUpdate = true; }
}

// ---- passengers ----
const COAT = ['#20242c', '#2f3b52', '#5c4636', '#8a2f3a', '#c9b79a', '#3f5a48', '#e0dcd2', '#6b6f78', '#b8552f', '#30304a', '#d98ca0', '#4d7ea8'];
export class People {
  constructor(scene, max = 260) {
    const b = new Baker(), cyl = (x, y, z, r, h, c, r2) => b.add(new THREE.CylinderGeometry(r2 ?? r, r, h, 8), mat(x, y, z), c); for (const s of [-1, 1]) { cyl(s * .1, .42, 0, .075, .84, '#1d2027', .09); b.box(s * .1, .04, .05, .11, .08, .26, '#111'); cyl(s * .27, 1.1, 0, .05, .62, '#fff', .065); }
    b.add(new THREE.CylinderGeometry(.2, .24, .72, 10), mat(0, 1.12, 0, 0, 1, 1, .72), '#fff'); b.add(new THREE.SphereGeometry(.2, 10, 6), mat(0, 1.46, 0, 0, 1, .45, .72), '#fff'); cyl(0, 1.53, 0, .06, .12, '#e2b48f'); b.add(new THREE.SphereGeometry(.125, 12, 9), mat(0, 1.67, .01, 0, 1, 1.12, 1), '#e8bd9a'); b.add(new THREE.SphereGeometry(.137, 12, 9, 0, 6.3, 0, 1.75), mat(0, 1.69, -.018, 0, 1, 1.1, 1.04), '#1b1614'); for (const s of [-1, 1]) b.box(s * .045, 1.68, .128, .018, .026, .01, '#15100e'); b.box(.33, .78, .02, .1, .3, .36, '#3b2a20');
    const g = b.geometry(); this.aW = new THREE.InstancedBufferAttribute(new Float32Array(max * 2), 2); g.setAttribute('aW', this.aW); const m = litMaterial({ vertexColors: true, roughness: .85 }, .42); const base = m.onBeforeCompile; m.onBeforeCompile = s => { base(s); s.vertexShader = 'attribute vec2 aW; uniform float uTime;\n' + s.vertexShader.replace('#include <color_vertex>', 'vColor=color; if(color.r>.99&&color.b>.99) vColor=instanceColor;').replace('#include <begin_vertex>', `#include <begin_vertex>\n float ph=uTime*9.5+aW.y*40.; float lg=1.-smoothstep(.75,.95,position.y); float ar=step(.22,abs(position.x))*step(.7,position.y)*step(position.y,1.45); transformed.z+=aW.x*sin(ph)*sign(position.x)*(lg*(.85-position.y)*.55-ar*(1.42-position.y)*.4); transformed.y+=aW.x*abs(cos(ph))*.04; transformed.x+=sin(uTime*.8+aW.y*30.)*.012*position.y*(1.-aW.x);`); }; m.customProgramCacheKey = () => 'people'; m.userData.surf = ['fabric', true, 1];
    this.im = new THREE.InstancedMesh(g, m, max); this.im.frustumCulled = false; this.im.castShadow = true; scene.add(this.im); this.im.setColorAt(0, _c); this.max = max; this.list = []; this.r = rng(9);
  }
  clear(tag) { this.list = tag === undefined ? [] : this.list.filter(p => p.tag !== tag); }
  spawn(o) { if (this.list.length >= this.max) return null; const p = { x: 0, z: 0, y: 1.12, h: 0, sp: 0, s: .93 + this.r() * .14, col: COAT[this.r() * COAT.length | 0], k: this.r(), path: [], delay: 0, ...o }; this.list.push(p); return p; }
  // fill a platform side with waiting riders, clustered around where the doors will stop
  fill(S, side, n, tag, nose) { for (let i = 0; i < n; i++) { const c = this.r() * 6 | 0, d = DOORS[this.r() * 4 | 0], z0 = (nose === undefined ? 0 : nose) + (2.5 - c) * CAR + d, q = this.r() * 5 | 0; const x = 5.0 + q * .62 + this.r() * .2, z = z0 + (this.r() < .5 ? -1.15 : 1.15) + (this.r() - .5) * .35; this.spawn({ S, side, x: this.r() < .82 ? x : 5.2 + this.r() * 3.6, z: this.r() < .82 ? z : (this.r() - .5) * 124, h: this.r() < .75 ? -Math.PI / 2 : this.r() * 6.3, tag, wait: true }); } }
  update(dt) { const q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(), p = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0); let n = 0; this.list = this.list.filter(o => !o.dead); for (const o of this.list) { let w = 0; if (o.delay > 0) o.delay -= dt; else if (o.path.length) { const t = o.path[0], dx = t[0] - o.x, dz = t[1] - o.z, d = Math.hypot(dx, dz), st = (o.fast || 1.9) * dt; o.h = Math.atan2(dx, dz); w = 1; if (d <= st) { o.x = t[0]; o.z = t[1]; o.path.shift(); if (!o.path.length && o.vanish) o.dead = true; } else { o.x += dx / d * st; o.z += dz / d * st; } } if (o.delay > 0 && o.hidden) continue; o.hidden = false; p.set(o.x * o.side, o.y, o.z).applyMatrix4(o.S.matrix); q.setFromAxisAngle(Y, o.h * o.side + Math.atan2(o.S.ux, o.S.uz)); s.setScalar(o.s); this.im.setMatrixAt(n, _m.compose(p, q, s)); this.im.setColorAt(n, _c.set(o.col)); this.aW.setXY(n, w, o.k); n++; } this.im.count = n; this.im.instanceMatrix.needsUpdate = this.aW.needsUpdate = true; if (this.im.instanceColor) this.im.instanceColor.needsUpdate = true; }
}
