// Everyone in the park, the player included, is one instanced body posed in the vertex shader.
import { THREE, V, RNG, TAU, mat4, damp, Builder } from './util.js';
import { patch } from './mats.js';

export const MAXP = 330;
function bodyGeo() {
  const P = [], Nn = [], I = [], D = [], v = V(), nm = new THREE.Matrix3();
  const add = (g, m, part, slot, opt = 0) => { const k = P.length / 3, p = g.attributes.position, n = g.attributes.normal; nm.getNormalMatrix(m); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(m); P.push(v.x, v.y, v.z); v.fromBufferAttribute(n, i).applyMatrix3(nm).normalize(); Nn.push(v.x, v.y, v.z); D.push(part, slot, opt); } for (const i of g.index.array) I.push(k + i); };
  const la = (pts, seg = 12) => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])).reverse().reverse(), seg), sp = (a = 14, b = 10) => new THREE.SphereGeometry(1, a, b), E = mat4([0, 0, 0]);
  const S = (x, y, z, a, b, c, r) => mat4([x, y, z], r, [a, b, c]);
  // torso: hips (trousers) then shirt with a soft hem, shoulders and collar
  add(la([[.001, .8], [.1, .81], [.155, .87], [.17, .95], [.163, 1.02], [.158, 1.05]], 16), S(0, 0, 0, 1, 1, .68), 0, 2);
  add(la([[.150, .965], [.178, .955], [.172, 1.02], [.162, 1.1], [.172, 1.2], [.192, 1.3], [.198, 1.37], [.18, 1.42], [.12, 1.465], [.07, 1.485], [.055, 1.48]], 26), S(0, 0, 0, 1, 1, .66), 0, 1);
  add(la([[.052, 1.42], [.047, 1.5], [.05, 1.57]], 10), E, 0, 0);
  // head
  add(sp(20, 16), S(0, 1.655, .008, .088, .118, .1), 1, 0); add(sp(12, 8), S(0, 1.6, .03, .062, .052, .062), 1, 0);
  add(sp(8, 6), S(0, 1.645, .108, .014, .022, .016), 1, 0); for (const s of [1, -1]) { add(sp(8, 6), S(s * .088, 1.65, 0, .012, .028, .018), 1, 0); add(sp(8, 6), S(s * .033, 1.672, .092, .016, .011, .012), 1, 5); add(sp(6, 5), S(s * .033, 1.672, .102, .0075, .0085, .005), 1, 6); add(sp(6, 4), S(s * .034, 1.694, .098, .02, .0045, .008), 1, 4); }
  add(sp(8, 5), S(0, 1.603, .09, .024, .006, .008), 1, 9);
  // hair: short / long / cap + short back
  add(new THREE.SphereGeometry(1, 16, 9, 0, TAU, 0, 1.62), S(0, 1.672, -.008, .097, .118, .112, [-.34, 0, 0]), 1, 4, 1); add(sp(10, 7), S(0, 1.752, .045, .07, .03, .045), 1, 4, 1);
  add(new THREE.SphereGeometry(1, 16, 9, 0, TAU, 0, 1.6), S(0, 1.674, -.006, .1, .122, .114, [-.3, 0, 0]), 1, 4, 2); add(sp(12, 10), S(0, 1.55, -.055, .1, .17, .062), 1, 4, 2);
  add(new THREE.SphereGeometry(1, 16, 8, 0, TAU, 0, 1.5), S(0, 1.69, 0, .1, .102, .112), 1, 7, 3); add(sp(12, 6), S(0, 1.7, .12, .072, .009, .075), 1, 7, 3); add(sp(12, 8), S(0, 1.65, -.03, .093, .085, .086), 1, 4, 3);
  // wide sun hat
  add(new THREE.SphereGeometry(1, 16, 8, 0, TAU, 0, 1.55), S(0, 1.7, 0, .1, .11, .108), 1, 8, 4); add(new THREE.CylinderGeometry(.2, .21, .012, 22), S(0, 1.712, 0, 1, 1, 1), 1, 8, 4); add(sp(12, 8), S(0, 1.64, -.03, .094, .1, .086), 1, 4, 4);
  for (const s of [1, -1]) {
    const a = s > 0 ? 2 : 3, l = s > 0 ? 4 : 5;
    add(la([[.001, 1.0], [.028, 1.01], [.034, 1.08], [.036, 1.14], [.04, 1.2], [.043, 1.3], [.044, 1.38]], 10), S(s * .205, 0, 0, 1, 1, 1), a, 0);
    add(la([[.05, 1.22], [.058, 1.215], [.058, 1.3], [.06, 1.37], [.045, 1.42], [.001, 1.435]], 18), S(s * .2, 0, 0, 1, 1, 1), a, 1);
    add(sp(10, 8), S(s * .205, .95, .008, .024, .058, .034), a, 0); add(sp(6, 5), S(s * .19, .965, .034, .01, .028, .012, [.5, 0, 0]), a, 0);
    add(la([[.036, .08], [.04, .12], [.055, .28], [.05, .4], [.055, .5], [.06, .56]], 12), S(s * .085, 0, 0, 1, 1, 1), l, 3);
    add(la([[.062, .44], [.079, .435], [.082, .6], [.088, .78], [.09, .88], [.06, .96], [.001, .98]], 12), S(s * .085, 0, 0, 1, 1, 1), l, 2);
    add(sp(14, 8), S(s * .088, .045, .045, .047, .045, .125), l, 10); add(sp(14, 6), S(s * .088, .014, .045, .05, .016, .13), l, 5);
  }
  // backpack
  add(sp(22, 16), S(0, 1.22, -.2, .15, .2, .1), 0, 7, 5); add(sp(12, 8), S(0, 1.13, -.29, .1, .08, .045), 0, 7, 5); for (const s of [1, -1]) add(new THREE.TorusGeometry(.13, .016, 5, 16, 3.5), S(s * .1, 1.3, -.02, 1, 1.05, 1.05, [0, 1.57, .1]), 0, 7, 5);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(Nn, 3)); g.setAttribute('aId', new THREE.Float32BufferAttribute(D, 3)); g.setIndex(I); return g;
}
const PARS = `attribute vec3 aId;attribute vec4 aAnim,aLook;attribute vec3 aCs,aCp,aCk,aCh;varying vec3 vPC;uniform float uHead;
  void fw(inout vec3 p,inout vec3 n,vec3 o,float a){float c=cos(a),s=-sin(a);p-=o;p.yz=vec2(p.y*c-p.z*s,p.y*s+p.z*c);n.yz=vec2(n.y*c-n.z*s,n.y*s+n.z*c);p+=o;}
  void ry(inout vec3 p,inout vec3 n,float a){float c=cos(a),s=sin(a);p.xz=vec2(p.x*c+p.z*s,-p.x*s+p.z*c);n.xz=vec2(n.x*c+n.z*s,-n.x*s+n.z*c);}
  void rz(inout vec3 p,inout vec3 n,vec3 o,float a){float c=cos(a),s=sin(a);p-=o;p.xy=vec2(p.x*c-p.y*s,p.x*s+p.y*c);n.xy=vec2(n.x*c-n.y*s,n.x*s+n.y*c);p+=o;}
  void pose(inout vec3 p,inout vec3 n){
    float ph=aAnim.x,w=aAnim.y,st=aAnim.z,ar=aAnim.w,pt=aId.x,sd=mod(pt,2.)<.5?1.:-1.,op=aId.z;
    if((op>.5&&op<4.5&&abs(op-aLook.x)>.5)||(op>4.5&&aLook.y<.5)||(aLook.z>.5&&abs(pt-1.)<.5)){p=vec3(0.,1.2,0.);return;}
    if(gl_InstanceID==0&&abs(pt-1.)<.5)p=vec3(0.,1.5,0.)+(p-vec3(0.,1.5,0.))*uHead;
    if(pt>3.5){float a=ph+(sd>0.?0.:3.14159);float hip=mix(sin(a)*.5*w,1.5,st),kn=mix(-(.12+max(0.,sin(a+1.9))*.85)*w-.02,-1.42,st);vec3 h=vec3(p.x,.9,0.);fw(p,n,vec3(p.x,.5,.0),kn*smoothstep(.57,.43,p.y));fw(p,n,h,hip*smoothstep(1.,.82,p.y));if(st>.5)rz(p,n,vec3(sd*.085,.9,0.),0.);}
    else if(pt>1.5){float a=ph+(sd>0.?3.14159:0.);float up=ar>.75?1.:0.,hold=(ar>.25&&ar<.75&&sd<0.)?1.:0.;
      float sh=mix(sin(a)*.42*w,.75,st),el=mix(.18+.3*w,.7,st);sh=mix(sh,2.85+sin(uTime*7.+ph)*.12,up);el=mix(el,.25,up);sh=mix(sh,.95,hold);el=mix(el,1.35,hold);
      vec3 o=vec3(sd*.2,1.39,0.);fw(p,n,vec3(p.x,1.17,0.),el*smoothstep(1.25,1.1,p.y));fw(p,n,o,sh*smoothstep(1.47,1.33,p.y));rz(p,n,o,sd*mix(.09,-.02,up)*smoothstep(1.47,1.3,p.y));}
    if(pt<3.5){float tw=sin(ph)*.09*w;ry(p,n,tw*smoothstep(.9,1.4,p.y));fw(p,n,vec3(0.,.95,0.),-.05*w-.12*st*0.);}
    if(abs(pt-1.)<.5)ry(p,n,sin(uTime*.6+ph*3.)*.35*(1.-w));
    p.y+=(abs(cos(ph))*.045-.02)*w+sin(uTime*1.7+ph)*.004*step(.9,p.y);
  }
  vec3 pcol(){float s=aId.y;if(s<.5)return aCk;if(s<1.5)return aCs;if(s<2.5)return aCp;if(s<3.5)return aLook.w>.5?aCp*.95:aCk;if(s<4.5)return aCh;if(s<5.5)return vec3(.86);if(s<6.5)return vec3(.03);if(s<7.5)return aCp*.5+vec3(.32,.05,.03);if(s<8.5)return vec3(.72,.55,.3);if(s<9.5)return aCk*vec3(.72,.42,.4);return mix(vec3(.75),aCs,.35);}`;

const SHIRT = ['#d23c34', '#f0eee6', '#2b63b5', '#e9ae2d', '#2f8a5b', '#e8788f', '#33404f', '#7b4fa3', '#ee7a2f', '#5cb6c9', '#a7c24b', '#8f2f42'], PANT = ['#2d3a55', '#4a5a73', '#7d6a4f', '#c2b290', '#33343a', '#5a6b45', '#7c8ea6'], SKIN = ['#f3cdb0', '#e5b18c', '#c98d64', '#a86d46', '#7c4c30', '#5a3523'], HAIR = ['#1b1512', '#3a2417', '#6a4424', '#a9793d', '#d6b16a', '#8c3a1c', '#8d8a86'];

export class Crowd {
  constructor(scene, seed) {
    const g = this.g = bodyGeo(), r = this.r = new RNG(seed), n = MAXP;
    const at = (k, s) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(n * s), s); g.setAttribute(k, a); return a; };
    this.anim = at('aAnim', 4); this.look = at('aLook', 4); const cs = at('aCs', 3), cp = at('aCp', 3), ck = at('aCk', 3), ch = at('aCh', 3); this.anim.setUsage(THREE.DynamicDrawUsage); this.scale = new Float32Array(n);
    const c = new THREE.Color(), put = (a, i, h, j = .06) => { c.set(h).offsetHSL(r.r(-.01, .01), 0, r.r(-j, j) * .5); a.setXYZ(i, c.r, c.g, c.b); };
    for (let i = 0; i < n; i++) { put(cs, i, r.pick(SHIRT)); put(cp, i, r.pick(PANT)); put(ck, i, r.pick(SKIN), .03); put(ch, i, r.pick(HAIR), .02); this.look.setXYZW(i, r.pick([1, 1, 2, 2, 3, 4]), r.chance(.25) ? 1 : 0, 0, r.chance(.5) ? 1 : 0); this.scale[i] = r.chance(.18) ? r.r(.66, .8) : r.r(.93, 1.06); this.anim.setX(i, r.f() * 6); }
    put(cs, 0, '#e8452f', 0); put(cp, 0, '#3f5680', 0); put(ck, 0, '#d9a27a', 0); this.look.setXYZW(0, 3, 1, 0, 0); this.scale[0] = 1;
    const V0 = { beginnormal_vertex: 'vec3 pp=position;vec3 objectNormal=normal;pose(pp,objectNormal);vPC=pcol();', begin_vertex: 'vec3 transformed=pp;' };
    this.uHead = { value: 1 }; const uniforms = { uHead: this.uHead }, m = patch(new THREE.MeshStandardMaterial({ roughness: .72 }), 'people', { uniforms, vpars: PARS, v: V0, fpars: 'varying vec3 vPC;', f: { map_fragment: 'diffuseColor.rgb*=vPC;', opaque_fragment: 'float rim=pow(1.-max(dot(normal,normalize(vViewPosition)),0.),3.);outgoingLight+=diffuseColor.rgb*uSunCol*rim*.22;\n#include <opaque_fragment>' } });
    const d = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }); patch(d, 'peopleD', { uniforms, vpars: PARS, v: { begin_vertex: 'vec3 pp=position,nn=vec3(0.,1.,0.);pose(pp,nn);vec3 transformed=pp;' } });
    const ms = this.mesh = new THREE.InstancedMesh(g, m, n); ms.customDepthMaterial = d; ms.castShadow = ms.receiveShadow = true; ms.frustumCulled = false; ms.count = 1; scene.add(ms);
    const bb = new Builder(); bb.ball(.17, 0, 1.32, 0, 'paint', '#fff', [1, 1.2, 1]); bb.cone(.03, .05, 0, 1.1, 0, 'paint', '#fff'); bb.cyl(.004, .004, 1.1, 0, .55, 0, 'paint', '#fff', null, 4); const gb = bb.geoms().paint;
    this.bal = new THREE.InstancedMesh(gb, patch(new THREE.MeshPhysicalMaterial({ roughness: .3, clearcoat: 1, transparent: true, opacity: .93 }), 'balloon'), 60); this.bal.count = 0; this.bal.castShadow = true; this.bal.frustumCulled = false; scene.add(this.bal); for (let i = 0; i < 60; i++) this.bal.setColorAt(i, new THREE.Color(r.pick(['#e23b36', '#2f77d8', '#f4c02c', '#40b06a', '#f07fb0', '#8a55c9'])));
    this.walkers = []; this.static = [];
  }
  setup(layout, terrain, count, rides) {
    const r = this.r, nodes = [], find = p => { let n = nodes.find(q => Math.hypot(q.x - p.x, q.z - p.z) < .8); if (!n) nodes.push(n = { x: p.x, z: p.z, e: [] }); return n; };
    layout.paths.forEach(p => { for (let i = 1; i < p.pts.length; i++) { const a = find(p.pts[i - 1]), b = find(p.pts[i]); if (a !== b) { a.e.push([b, p.w]); b.e.push([a, p.w]); } } }); this.nodes = nodes; this.walkers = []; this.static = [];
    let k = 1; for (let i = 0; i < count; i++, k++) { const a = r.pick(nodes), [b, w] = r.pick(a.e), t = r.f(); this.walkers.push({ i: k, a, b, w, t, off: r.r(-.36, .36), v: r.r(.85, 1.45), x: a.x + (b.x - a.x) * t, z: a.z + (b.z - a.z) * t, yaw: 0, stop: 0, y: 0, vy: 0, vx: 0, vz: 0, rot: 0, rs: 0, flo: 0, flee: 0, fol: 0, bal: r.chance(.16), walk: 1 }); }
    rides.forEach(rd => { const { e, front: f } = rd.plot, L = Math.hypot(f.x - e.x, f.z - e.z), n = Math.min(9, Math.floor((L - 4) / 1.1)); const dx = (f.x - e.x) / L, dz = (f.z - e.z) / L; for (let i = 0; i < n; i++, k++) { const d = 1.2 + i * 1.12 + r.r(-.15, .15), s = r.r(.55, .9) * (i % 2 ? 1 : -1) * .9; this.static.push({ i: k, x: f.x - dx * d - dz * s, z: f.z - dz * d + dx * s, yaw: Math.atan2(dx, dz) + r.r(-.6, .6) }); } });
    this.firstRider = k; this.seated = [];
  }
  sit(list) { this.seated = list; } // [{seat, }]
  update(dt, game) {
    const M = _m, ms = this.mesh, frozen = game.pow.frozen; let nb = 0;
    for (const w of this.walkers) {
      let hop = 0; if (w.flee > 0) w.flee -= dt; if (w.y > 0 || w.vy > 0) { hop = 1; w.vy -= (game.world.lowG ? 5 : 14) * dt; w.y += w.vy * dt; w.x += w.vx * dt; w.z += w.vz * dt; w.rot += w.rs * dt; if (w.y <= 0) { w.y = w.vy = w.rot = 0; w.stop = 0; } }
      if (w.flo) { w.flo += dt; w.y = .001 + Math.min(80, (w.flo - 1) ** 1.6 * 1.1); w.vy = 0; w.rot = Math.sin(w.flo * 1.3) * .5; w.x += Math.sin(w.flo + w.i) * dt * .6; if (w.y >= 80) { w.flo = 0; w.y = w.rot = 0; w.a = this.nodes[w.i % this.nodes.length]; [w.b, w.w] = w.a.e[0]; w.t = 0; w.x = w.a.x; w.z = w.a.z; } }
      else if (w.set) { w.x = w.set.x; w.z = w.set.z; w.yaw = w.set.yaw; w.walk = w.set.walk; } else if (hop) w.walk = 0; else if (frozen) { /* mid-stride */ }
      else if (w.fol) { const p = game.pl, a = w.fol * 2.4, R = 1.5 + w.fol * .16, tx = p.x - Math.sin(p.yaw) * 1.6 + Math.sin(a) * R, tz = p.z - Math.cos(p.yaw) * 1.6 + Math.cos(a) * R, dx = tx - w.x, dz = tz - w.z, d = Math.hypot(dx, dz), v = Math.min(d * 2.5, 9); if (d > .1) { w.x += dx / d * v * dt; w.z += dz / d * v * dt; } w.yaw = d > .8 ? Math.atan2(dx, dz) : w.yaw + dt * 3; w.walk = damp(w.walk, Math.max(.7, Math.min(1.3, v / 2)), 6, dt); }
      else if (w.stop > 0 && !(w.flee > 0)) { w.stop -= dt; w.walk = damp(w.walk, 0, 8, dt); }
      else {
        w.walk = damp(w.walk, 1, 6, dt); const dx = w.b.x - w.a.x, dz = w.b.z - w.a.z, L = Math.hypot(dx, dz); w.t += w.v * (w.flee > 0 ? 4.5 : 1) * dt / L;
        if (w.t >= 1) { const o = w.b.e.filter(e => e[0] !== w.a), c = o.length ? o[Math.floor(Math.random() * o.length)] : w.b.e[0]; w.a = w.b;[w.b, w.w] = c; w.t = 0; if (Math.random() < .06) w.stop = 2 + Math.random() * 6; }
        const ux = (w.b.x - w.a.x), uz = (w.b.z - w.a.z), l = Math.hypot(ux, uz), o = w.off * w.w, tx = w.a.x + ux * w.t - uz / l * o, tz = w.a.z + uz * w.t + ux / l * o, px = w.x, pz = w.z; const kf = w.flee > 0 ? 5 : 2.2; w.x = damp(w.x, tx, kf, dt); w.z = damp(w.z, tz, kf, dt);
        const p = game.pl; if (p && !game.ride) { const ex = w.x - p.x, ez = w.z - p.z, d = Math.hypot(ex, ez); if (d < .75 && d > .01) { w.x += ex / d * (.75 - d); w.z += ez / d * (.75 - d); } }
        const mx = w.x - px, mz = w.z - pz; if (mx * mx + mz * mz > 1e-7) { let d = Math.atan2(mx, mz) - w.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); w.yaw += d * Math.min(1, dt * 6); }
      }
      const i = w.i, s = this.scale[i], st = w.set, wy = st ? st.y : w.y, rx = st ? st.rx : w.rot; _q.setFromEuler(_e.set(rx, w.yaw, 0, 'YXZ')); _p.set(w.x, .02 + wy, w.z); if (rx) { _s.set(0, s, 0); _p.add(_s); _p.sub(_s.applyQuaternion(_q)); } ms.setMatrixAt(i, M.compose(_p, _q, _s.set(s, s, s)));
      this.anim.setXYZW(i, this.anim.getX(i) + (frozen ? 0 : dt * w.v * 4.6 / s * w.walk * (w.flee > 0 || w.fol ? 1.9 : 1)), w.walk, 0, wy > .01 || w.flee > 0 || st || (w.fol && Math.sin(game.time * 4 + i) > 0) ? 1 : w.bal ? .5 : 0);
      if (w.bal && nb < 59 && !(wy > .01) && !st) { this.bal.setMatrixAt(++nb, M.compose(_p.set(w.x + (-Math.cos(w.yaw) * .2 + Math.sin(w.yaw) * .36) * s, 1.28 * s, w.z + (Math.sin(w.yaw) * .2 + Math.cos(w.yaw) * .36) * s), _q.setFromEuler(_e.set(Math.sin(game.time + i) * .12, 0, Math.cos(game.time * .8 + i) * .12)), _s.set(1, 1, 1))); }
    }
    for (const q of this.static) { const s = this.scale[q.i]; ms.setMatrixAt(q.i, M.compose(_p.set(q.x, .02, q.z), _q.setFromAxisAngle(_y, q.yaw), _s.set(s, s, s))); this.anim.setY(q.i, 0); }
    let k = this.firstRider || 1; for (const s of this.seated) { if (k >= MAXP) break; if (s === game.seat || s.userData.gone) continue; M.multiplyMatrices(s.matrixWorld, OFF); const sc = Math.max(.85, this.scale[k]); M.scale(_s.set(sc, sc, sc)); ms.setMatrixAt(k, M); this.anim.setXYZW(k, this.anim.getX(k), 0, 1, (s.userData.arms || 0) > ((k * 7) % 10) / 10 ? 1 : 0); k++; }
    ms.count = k; ms.instanceMatrix.needsUpdate = this.anim.needsUpdate = true;
    const p = game.pl; if (p.balloon && !p.hideBody) { this.bal.setMatrixAt(0, M.compose(_p.copy(p.hand), _q.setFromEuler(_e.set(Math.sin(game.time * 1.1) * .13 - p.speed * .06, 0, .06)), _s.set(1, 1, 1))); } else this.bal.setMatrixAt(0, M.makeScale(0, 0, 0));
    this.bal.count = nb + 1; this.bal.instanceMatrix.needsUpdate = true;
  }
  player(matrix, phase, walk, sit, arms, first) { this.mesh.setMatrixAt(0, matrix); this.anim.setXYZW(0, phase, walk, sit, arms); const h = first ? 1 : 0; if (this.look.getZ(0) !== h) { this.look.setZ(0, h); this.look.setY(0, first ? 0 : 1); this.look.needsUpdate = true; } }
}
export const OFF = new THREE.Matrix4().makeTranslation(0, -.83, -.04);
const _m = new THREE.Matrix4(), _p = V(), _q = new THREE.Quaternion(), _s = V(), _y = V(0, 1, 0), _e = new THREE.Euler();
