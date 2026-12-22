// Everything the trains touch: viaducts, ballast, rails, wires, signals, tunnels and stations.
import * as THREE from 'three';
import { U, shared, litMaterial } from './env.js';
import { LINES, PLATFORM, GAUGE_OFF, TUNNEL_CEIL } from './network.js';
import { clamp, lerp, hash, rng, canvasTex, mat, setMat, Baker, BOX, JP, LED } from './util.js';

const v = (x, y, z) => new THREE.Vector3(x, y, z);

// Sweep a list of cross-section faces along points. Each face: [o1,y1,o2,y2,colour]; o = metres to the left.
function sweep(b, P, faces, keep) {
  const c = new THREE.Color(); let dist = 0; const cum = P.map((p, i) => i ? dist += Math.hypot(p.x - P[i - 1].x, p.z - P[i - 1].z) : 0);
  for (const f of faces) {
    let prev = -1; const get = typeof f === 'function' ? f : () => f;
    for (let i = 0; i < P.length; i++) {
      const p = P[i], F = get(p, i); if (!F || (keep && !keep(p, i, F))) { prev = -1; continue; }
      const [o1, y1, o2, y2, k] = F, lx = p.tz, lz = -p.tx; c.set(k);
      const n = [y1 - y2, o2 - o1], L = Math.hypot(...n) || 1, nx = n[0] / L * lx, ny = n[1] / L, nz = n[0] / L * lz;
      b.pos.push(p.x + lx * o1, p.y + y1, p.z + lz * o1, p.x + lx * o2, p.y + y2, p.z + lz * o2); b.nor.push(nx, ny, nz, nx, ny, nz); b.col.push(c.r, c.g, c.b, c.r, c.g, c.b); b.uv.push(o1, cum[i], o2, cum[i]);
      if (prev >= 0) b.idx.push(prev, b.n, prev + 1, prev + 1, b.n, b.n + 1); prev = b.n; b.n += 2;
    }
  }
}
const pathOf = (seg, step) => { const o = []; for (let i = 0; i < seg.n; i += step) o.push({ x: seg.p[i * 3], y: seg.p[i * 3 + 1], z: seg.p[i * 3 + 2], tx: seg.t[i * 3], tz: seg.t[i * 3 + 2] }); const e = seg.n - 1; if (e % step) o.push({ x: seg.p[e * 3], y: seg.p[e * 3 + 1], z: seg.p[e * 3 + 2], tx: seg.t[e * 3], tz: seg.t[e * 3 + 2] }); for (const p of o) { const l = Math.hypot(p.tx, p.tz); p.tx /= l; p.tz /= l; } return o; };
const centrePath = l => { const o = [], n = l.centre.length; for (let i = 0; i < n; i += (i + 2 < n || i === n - 1) ? 2 : 1) { const a = l.centre[Math.max(0, i - 1)], c = l.centre[Math.min(n - 1, i + 1)], dx = c[0] - a[0], dz = c[1] - a[1], L = Math.hypot(dx, dz); o.push({ x: l.centre[i][0], y: l.ys[i], z: l.centre[i][1], tx: dx / L, tz: dz / L, s: i * l.step }); } return o; };

function ballastMaterial() {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 });
  m.onBeforeCompile = s => { shared(s); s.vertexShader = 'varying vec3 vWp; varying vec2 vU;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvWp=position; vU=uv;');
    s.fragmentShader = `varying vec3 vWp; varying vec2 vU; uniform float uSnow,uWet; float hh(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}\n` + s.fragmentShader.replace('#include <color_fragment>', `
      float px=length(fwidth(vWp.xz)), fd=exp(-px*3.); float n=hh(floor(vWp.xz*13.)), n1=hh(floor(vWp.xz*.8)); vec3 c=mix(vec3(.30,.27,.245),vec3(.26,.235,.21)*(.45+1.1*n),fd)*(.93+.14*n1);
      float o=vU.x; float tr=vColor.r>.5?min(abs(o-${GAUGE_OFF}),abs(o+${GAUGE_OFF})):abs(o); float sl=smoothstep(1.32,1.28,tr)*mix(.42,step(fract(vU.y/.64),.40),fd); c=mix(c,vec3(.47,.455,.43)*(.9+.2*hh(vec2(floor(vU.y/.64),1.))),sl);
      c*=1.-.32*exp(-pow((abs(tr)-.53)*6.,2.)); c=mix(c,vec3(.8,.84,.92),uSnow*.72*smoothstep(.1,.5,n1+.3)*(1.-.75*exp(-pow((abs(tr)-.53)*3.,2.)))); c*=1.-.3*uWet; diffuseColor.rgb=c*1.15; surfK=1.-sl*.8;`); };
  m.userData.surf = ['gravel', false, 1]; return m;
}
function concreteMaterial() {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .9 });
  m.onBeforeCompile = s => { shared(s); s.vertexShader = 'varying vec3 vWp; varying vec3 vWn;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vec4 wp0=vec4(position,1.); vec3 wn0=normal;\n#ifdef USE_INSTANCING\n wp0=instanceMatrix*wp0; wn0=mat3(instanceMatrix)*wn0;\n#endif\n vWp=(modelMatrix*wp0).xyz; vWn=wn0;');
    s.fragmentShader = `varying vec3 vWp; varying vec3 vWn; uniform float uSnow,uWet,uNight; float hh(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
      float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}\n` + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      float a=vWp.x+vWp.z; diffuseColor.rgb*=.80+.18*vn(vec2(a*.5,vWp.y*.35))+.10*vn(vec2(a*3.1,vWp.y*.5)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.9,.96),uSnow*.85*smoothstep(.6,.9,normalize(vWn).y)); diffuseColor.rgb*=1.-.2*uWet;`)
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.72,.5)*uNight*.05;'); };
  m.userData.surf = ['concrete', false, 1]; return m;
}
function tunnelMaterial() {
  const m = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide });
  m.onBeforeCompile = s => { shared(s); s.vertexShader = 'varying vec2 vU; varying vec3 vWp;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvU=uv; vWp=position;');
    s.fragmentShader = 'varying vec2 vU; varying vec3 vWp; float hh(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}\n' + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      float k=abs(fract(vU.y/14.)-.5)*2.; float pool=pow(k,3.); if(vColor.b>.8) { diffuseColor.rgb*=.62+.12*sin(vU.y*.4); } else { diffuseColor.rgb*=(.10+1.0*pool)*(.8+.3*hh(floor(vWp.xz*2.+vWp.y*3.))); diffuseColor.rgb*=1.-.35*step(.96,fract(vU.y/3.5)); }`); };
  return m;
}

export function stationSign(c, S, x, y, w, h) {   // the classic white board with a line-colour stripe
  const col = LINES[S.line][2]; c.fillStyle = '#fbfbf8'; c.fillRect(x, y, w, h); c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillStyle = col; c.fillRect(x, y + h * .70, w, h * .15); c.fillStyle = '#1b1b1b'; c.fillRect(x + w / 2 - h * .085, y + h * .69, h * .17, h * .17); c.fillStyle = '#fbfbf8'; c.fillRect(x + w / 2 - h * .05, y + h * .725, h * .10, h * .10);
  c.fillStyle = '#161616'; let s = h * .40; c.font = `900 ${s}px ${JP}`; const tw = c.measureText(S.jp).width; if (tw > w * .8) { s *= w * .8 / tw; c.font = `900 ${s}px ${JP}`; } c.fillText(S.jp, x + w / 2, y + h * .27);
  c.font = `700 ${h * .115}px ${JP}`; c.fillText(S.kana, x + w / 2, y + h * .565); c.font = `700 ${h * .115}px ${JP}`; c.fillText(S.name, x + w / 2, y + h * .93);
}

export function buildRails(scene, net, q) {
  const rail = {}, group = new THREE.Group(); scene.add(group);
  const mBal = ballastMaterial(), mCon = concreteMaterial(), mRail = new THREE.MeshStandardMaterial({ color: '#9aa0a8', metalness: .9, roughness: .28 }), mTun = tunnelMaterial();
  mRail.userData.surf = ['steel', false, 1];
  const add = (b, m, cast) => { if (!b.n) return; const x = b.mesh(m, cast); x.geometry.computeBoundingSphere(); group.add(x); };
  const C1 = '#b5b1a8', C2 = '#9c988f', C3 = '#cbc7bd';
  const railFaces = o => [[o - .535 - .036, 0, o - .535 + .036, 0, '#fff'], [o + .535 - .036, 0, o + .535 + .036, 0, '#fff'], ...[-.535, .535].flatMap(g => [[o + g + .036, 0, o + g + .06, -.17, '#fff'], [o + g - .06, -.17, o + g - .036, 0, '#fff']])];
  const piers = [], gantries = [], wires = [];
  const under = p => p.y <= -5.6;

  for (const l of net.links) {
    const P = centrePath(l), bal = new Baker(), con = new Baker(), rl = new Baker(), tun = new Baker(), st = l.station, inSt = p => st && Math.abs((p.x - st.x) * st.ux + (p.z - st.z) * st.uz) < PLATFORM / 2 + 4;
    sweep(bal, P, [[-4.6, -.17, 4.6, -.17, '#ffffff']]);
    sweep(rl, P, [...railFaces(GAUGE_OFF), ...railFaces(-GAUGE_OFF)]);
    const down = p => p.y < 5.2 ? -p.y - .3 : -1.75;
    const open = f => p => (p.y > 1.2) ? f(p) : null;
    const wall = sg => { const a = 4.6 * sg, b2 = 4.92 * sg, F = (o1, y1, o2, y2, c) => sg > 0 ? [o1, y1, o2, y2, c] : [o2, y2, o1, y1, c]; // keep winding outward
      return [open(p => inSt(p) ? null : F(a, .95, b2, .95, C3)), open(p => inSt(p) ? null : F(a, -.3, a, .95, C2)), open(p => F(b2, .95, b2 + .02 * sg, down(p), C1))]; };
    sweep(con, P, [...wall(1), ...wall(-1), open(p => p.y < 5.2 ? null : [4.92, -1.75, 2.6, -2.5, C2]), open(p => p.y < 5.2 ? null : [2.6, -2.5, -2.6, -2.5, C2]), open(p => p.y < 5.2 ? null : [-2.6, -2.5, -4.92, -1.75, C2])]);
    if (l.opt.depth !== undefined) {
      const tr = p => p.y <= 1.25, hw = p => inSt(p) ? 10.3 : 4.95, top = p => under(p) ? TUNNEL_CEIL - .1 : -p.y + .95;
      const TC = '#6d6a64', TS = '#e9ecec';
      const T = f => p => tr(p) && !under(p) ? f(p) : null, Fl = (sg, o1, y1, o2, y2, c) => sg > 0 ? [o1, y1, o2, y2, c] : [-o2, y2, -o1, y1, c];
      sweep(con, P, [1, -1].flatMap(sg => [T(p => Fl(sg, 4.95, -.4, 4.95, top(p), C2)), T(p => Fl(sg, 4.95, top(p), 5.35, top(p), C3)), T(p => Fl(sg, 5.35, top(p), 5.35, -p.y - .3, C1))]));
      sweep(tun, P, [1, -1].flatMap(sg => [p => under(p) ? [sg * hw(p), -.4, sg * hw(p), top(p), inSt(p) ? TS : TC] : null]).concat([p => under(p) ? [hw(p), top(p), -hw(p), top(p), inSt(p) ? TS : '#4f4d49'] : null]));
      // portal frames and the end walls of the underground station
      for (let i = 1; i < P.length; i++) { const p = P[i], pr = P[i - 1], ry = Math.atan2(p.tx, p.tz), L = (o, y) => [p.x + p.tz * o, p.y + y, p.z - p.tx * o];
        if (under(p) !== under(pr)) { con.box(p.x, p.y + TUNNEL_CEIL - .1 + .75, p.z, 10.8, 1.6, .7, C3, ry); }
        if (inSt(p) !== inSt(pr)) for (const sg of [-1, 1]) tun.box(...L(sg * 7.65, 2.5), 5.3, 6, .3, TS, ry); }
    }
    add(bal, mBal, false); add(con, mCon, true); add(rl, mRail, false); add(tun, mTun, false);
    // supports and overhead line
    let acc = 0, last = null; const wl = [];
    for (let i = 0; i < P.length; i++) { const p = P[i], pr = P[i - 1]; if (i) acc += Math.hypot(p.x - pr.x, p.z - pr.z);
      if (i % 5 === 2 && p.y > 5.2) piers.push([p.x, p.y - 2.5, p.z, Math.atan2(p.tx, p.tz)]);
      if (i % 9 === 4 && !under(p) && p.y > -2) { gantries.push([p.x, p.y, p.z, Math.atan2(p.tx, p.tz), inSt(p)]); } }
    for (const sg of [1, -1]) for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], o = sg * GAUGE_OFF, h = p => under(p) ? 5.0 : 5.25; const A = [a.x + a.tz * o, a.y + h(a), a.z - a.tx * o], B = [b.x + b.tz * o, b.y + h(b), b.z - b.tx * o]; wires.push(...A, ...B);
      if (under(b)) continue; const sag = k => { const f = (((k - 4) % 9) + 9) % 9 / 9; return .75 + .75 * (2 * f - 1) ** 2; }; wires.push(A[0], A[1] + sag(i - 1), A[2], B[0], B[1] + sag(i), B[2]); if (i % 2) wires.push(...B, B[0], B[1] + sag(i), B[2]); }
  }
  // junction trackwork
  const byJ = {}; net.conns.forEach(c => (byJ[c.junction] ??= []).push(c));
  for (const k in byJ) {
    const bal = new Baker(), con = new Baker(), rl = new Baker(); byJ[k].forEach((c, ci) => {
      const P = pathOf(c, 2), lift = -.17 - ci * .014; sweep(bal, P, [[-2.35, lift, 2.35, lift, '#000000']]); sweep(rl, P, railFaces(0));
      const mine = s => s !== c; const clear = (p, o) => net.trackDist(p.x + p.tz * o, p.z - p.tx * o, 40, mine) > 2.95;
      const ok = sg => P.map(p => clear(p, sg * 2.75)), okL = ok(1), okR = ok(-1);
      for (const [sg, k2] of [[1, okL], [-1, okR]]) { const F = (o1, y1, o2, y2, c) => sg > 0 ? [o1, y1, o2, y2, c] : [o2, y2, o1, y1, c]; sweep(con, P, [F(2.35 * sg, .95, 2.65 * sg, .95, C3), F(2.35 * sg, -.3, 2.35 * sg, .95, C2), F(2.65 * sg, .95, 2.66 * sg, -1.75, C1)], (p, i) => k2[i]); }
      sweep(con, P, [[2.66, -1.75 - ci * .01, -2.66, -1.75 - ci * .01, C2]]);
      for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i]; wires.push(a.x, a.y + 5.25, a.z, b.x, b.y + 5.25, b.z); if (i % 6 === 3 && ci % 2 === 0) piers.push([a.x, a.y - 1.75, a.z, Math.atan2(a.tx, a.tz), .55]); }
    }); add(bal, mBal, false); add(con, mCon, true); add(rl, mRail, false);
  }
  { const b = new Baker(); b.box(0, -.5, 0, 6.6, 1, 1.9, C2); b.box(0, -1.4, 0, 4.2, .9, 1.7, C2); b.box(0, -6, 0, 2.3, 9, 1.5, C1); const P2 = piers, im = new THREE.InstancedMesh(b.geometry(), mCon, P2.length); P2.forEach((p, i) => setMat(im, i, p[0], p[1], p[2], p[3], p[4] ?? 1, p[1] / 6.0 > 1.6 ? p[1] / 6 : 1, 1)); im.castShadow = im.receiveShadow = true; im.frustumCulled = false; group.add(im); }
  { const b = new Baker(), g = '#6c757a'; for (const s of [-1, 1]) { b.box(4.75 * s, 3, 0, .22, 8, .22, g); b.box(GAUGE_OFF * s, 6.35, 0, .07, 1.5, .07, g); b.box((GAUGE_OFF + .9) * s, 5.75, 0, 1.8, .06, .06, g, 0, 0, .3 * s); b.box(GAUGE_OFF * s, 6.75, 0, .16, .3, .16, '#e8e2d2'); } b.box(0, 7.0, 0, 9.7, .14, .14, g); b.box(0, 6.45, 0, 9.7, .1, .1, g); for (let i = -7; i < 7; i++) b.box(i * .67 + .33, 6.72, 0, .06, .85, .06, g, 0, 0, i % 2 ? .85 : -.85);
    const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .55, metalness: .5 }), im = new THREE.InstancedMesh(b.geometry(), m, gantries.length); gantries.forEach((p, i) => setMat(im, i, p[0], p[1], p[2], p[3], 1, 1, 1)); im.castShadow = true; im.frustumCulled = false; group.add(im); }
  { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(wires, 3)); const w = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: '#16181c', transparent: true, opacity: .75 })); w.frustumCulled = false; group.add(w); }

  // ---- signals
  rail.signals = []; const o = {};
  for (const s of net.segs) { s.signals = []; const S = s.stop ? s.stop - 60 : -999, pts = [s.len - 14]; for (let d = s.len - 300; d > 60; d -= 290) pts.push(d); for (const d of pts) { if (Math.abs(d - S) < PLATFORM / 2 + 10) continue; s.at(d, o); if (o.y < -4) continue; const sig = { seg: s, s: d, fork: d > s.len - 20, i: rail.signals.length, aspect: -1 }; sig.x = o.x + o.tz * 2.28; sig.z = o.z - o.tx * 2.28; sig.y = o.y; sig.ry = Math.atan2(-o.tx, -o.tz); rail.signals.push(sig); s.signals.push(sig); } s.signals.sort((a, b) => a.s - b.s); }
  { const b = new Baker(); b.cyl(0, 2, 0, .07, 5, '#777d80', .07, 6); b.box(0, 4.5, 0, .5, 1.5, .16, '#0b0c0d'); for (let i = 0; i < 3; i++) b.box(0, 5.12 - i * .45, .16, .3, .03, .22, '#0b0c0d'); const n = rail.signals.length, im = new THREE.InstancedMesh(b.geometry(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .6 }), n), lamp = new THREE.InstancedMesh(new THREE.CircleGeometry(.14, 14), new THREE.MeshBasicMaterial({ toneMapped: false }), n * 3); rail.lamp = lamp;
    const off = new THREE.Color('#15170f'); rail.signals.forEach((s, i) => { setMat(im, i, s.x, s.y, s.z, s.ry); for (let k = 0; k < 3; k++) { const f = .1; setMat(lamp, i * 3 + k, s.x + Math.sin(s.ry) * f, s.y + 4.95 - k * .45, s.z + Math.cos(s.ry) * f, s.ry); lamp.setColorAt(i * 3 + k, off); } }); im.frustumCulled = lamp.frustumCulled = false; group.add(im, lamp);
    const on = [new THREE.Color(.1, 5, 1.6), new THREE.Color(5.5, 3, .1), new THREE.Color(6, .25, .1)]; rail.setAspect = (s, a) => { if (s.aspect === a) return; s.aspect = a; for (let k = 0; k < 3; k++) lamp.setColorAt(s.i * 3 + k, k === a ? on[a] : off); lamp.instanceColor.needsUpdate = true; }; rail.signals.forEach(s => rail.setAspect(s, 0)); }

  // ---- stations
  const nS = net.stations.length, atlas = canvasTex(2048, 1280, c => net.stations.forEach((S, i) => stationSign(c, S, (i % 4) * 512, (i / 4 | 0) * 128, 512, 128)));
  rail.signTex = atlas; const con = new Baker(), can = new Baker(), glow = new Baker(), sign = new Baker(), ads = new Baker(), vend = new Baker(), wood = new Baker();
  const M = new THREE.Matrix4(); const at = (b, S, x, y, z, sx, sy, sz, c, ry = 0) => b.add(BOX, M.clone().multiply(mat(x, y, z, ry, sx, sy, sz)), c);
  net.stations.forEach((S, si) => {
    M.makeBasis(v(S.uz, 0, -S.ux), v(0, 1, 0), v(S.ux, 0, S.uz)).setPosition(S.x, S.y, S.z); S.matrix = M.clone(); const H = PLATFORM / 2, col = LINES[S.line][2], P = (x, y, z) => v(x, y, z).applyMatrix4(M), r = rng(si + 40), ug = S.under;
    const face = (b, x, y, z, w, h, dir, uv) => { const s = dir * w / 2; b.quad(P(x, y - h / 2, z + s), P(x, y - h / 2, z - s), P(x, y + h / 2, z - s), P(x, y + h / 2, z + s), '#fff', uv); };   // faces along ±x
    const faceZ = (b, x, y, z, w, h, dir, uv) => { const s = dir * w / 2; b.quad(P(x - s, y - h / 2, z), P(x + s, y - h / 2, z), P(x + s, y + h / 2, z), P(x - s, y + h / 2, z), '#fff', uv); };
    const cu = (si % 4) / 4, cv = 1 - ((si / 4 | 0) + 1) / 10, SU = [cu, cv, cu + .25, cv, cu + .25, cv + .1, cu, cv + .1];
    const adUV = k => { const a = (k % 4) / 4, b = 1 - ((k / 4 | 0) + 1) / 4; return [a, b, a + .25, b, a + .25, b + .25, a, b + .25]; };
    for (const s of [1, -1]) {
      at(con, S, s * 6.75, .55, 0, 6.05, 1.1, PLATFORM, '#a9a69f'); at(con, S, s * 6.78, 1.105, 0, 5.98, .02, PLATFORM, '#c9c5bb');
      at(con, S, s * 3.86, 1.12, 0, .2, .02, PLATFORM, '#ffffff'); at(vend, S, s * 4.65, 1.125, 0, .32, .025, PLATFORM, '#e8b400');
      if (!ug) for (let z = -H + 7; z < H; z += 14) { at(con, S, s * 7.2, -S.y / 2, z, 1, S.y, 1, '#a5a198'); }
      // back wall, canopy, columns, light tubes
      if (!ug) { at(can, S, s * 9.72, 2.2, 0, .1, 2.2, PLATFORM, '#dfe3e4'); at(can, S, s * 9.7, 3.36, 0, .2, .12, PLATFORM, col); at(can, S, s * 7.0, 5.05, 0, 6.2, .14, PLATFORM - 6, '#e9ebea'); at(can, S, s * 3.95, 5.0, 0, .14, .42, PLATFORM - 6, col); }
      for (let z = -H + 7; z < H - 3; z += 13.7) { at(can, S, s * 7.9, 3.1, z, .3, 4, .3, ug ? '#8f9aa0' : '#e5e8e8'); at(can, S, s * 7.9, 1.6, z, .33, .5, .33, col); if (!ug) at(can, S, s * 6.6, 4.8, z, 5.2, .28, .16, '#cfd4d5'); }
      for (let z = -H + 5; z < H - 4; z += 4.6) at(glow, S, s * 5.6, ug ? 5.2 : 4.93, z, .16, .07, 3.1, '#f3f7ff');
      const wx = ug ? s * 10.1 : s * 9.64;
      for (let i = 0; i < 7; i++) { const z = -60 + i * 20; if (i % 2 === 0) face(sign, wx - s * .04, 2.75, z, 4.4, 1.1, -s, SU); else face(ads, wx - s * .04, 2.35, z, 3.4, 1.7, -s, adUV((si * 3 + i) % 16)); }
      for (let i = 0; i < 4; i++) { const z = -48 + i * 32; for (const d of [1, -1]) faceZ(sign, s * 6.3, 4.05, z + d * .05, 3.1, .78, d, SU); at(can, S, s * 6.3, 4.05, z, 3.2, .84, .08, '#24282b'); }
      for (let i = 0; i < 4; i++) { const z = -52 + i * 33 + r() * 6; at(wood, S, s * 8.9, 1.55, z, .5, .08, 2.6, '#3a6ea5'); at(wood, S, s * 9.12, 1.95, z, .08, .6, 2.6, '#3a6ea5'); at(wood, S, s * 8.9, 1.3, z, .1, .5, 2.2, '#555'); const c = ['#d8232a', '#f4f4f4', '#1857b8'][i % 3]; at(vend, S, s * 9.2, 2.05, z + 6, .8, 1.9, 1.05, c); at(glow, S, s * 8.78, 2.35, z + 6, .03, .95, .85, '#dff1ff'); }
      at(can, S, s * 6.3, 4.45, 6, .1, .6, .1, '#444'); at(glow, S, s * 6.3, 3.95, 6, .7, .7, .1, '#fffbe8');
    }
    if (!ug) { // glazed concourse bridging the tracks
      for (const z of [-H + 9]) { at(con, S, 0, 6.9, z, 21.5, .5, 11, '#b9b5ab'); at(can, S, 0, 10.7, z, 22.3, .4, 12, '#dfe2e2'); at(glow, S, 0, 8.8, z, 20.8, 3.1, 10.2, '#ffe9c4'); for (let x = -10.5; x <= 10.5; x += 2.1) for (const d of [-1, 1]) at(can, S, x, 8.8, z + d * 5.2, .16, 3.4, .16, '#5d666b'); at(can, S, 0, 7.9, z + 5.25, 21, .1, .1, '#5d666b'); at(can, S, 0, 7.9, z - 5.25, 21, .1, .1, '#5d666b'); for (const s of [-1, 1]) { at(con, S, s * 10.9, (6.6 - S.y) / 2 + .1, z, 1.2, S.y + 6.6, 9, '#b0aca2'); }
        for (const d of [1, -1]) { faceZ(sign, 0, 9.4, z + d * 5.4, 7.2, 1.8, d, SU); at(can, S, 0, 9.4, z + d * 5.33, 7.4, 2, .06, '#24282b'); } } }
    at(con, S, 0, -.02, 0, .01, .01, .01, '#fff');
  });
  add(con, mCon, true); add(can, litMaterial({ vertexColors: true, roughness: .6 }, .34), true); add(wood, litMaterial({ vertexColors: true, roughness: .7 }, .3), true); add(vend, litMaterial({ vertexColors: true, roughness: .5 }, .6), true);
  const mg = new THREE.MeshStandardMaterial({ vertexColors: true, color: '#fff' }); mg.onBeforeCompile = s => { shared(s); s.fragmentShader = 'uniform float uNight,uUnder;\n' + s.fragmentShader.replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=vColor*(vColor.b<.7?.85:1.9)*(.12+.88*max(uNight,uUnder));'); }; add(glow, mg, false);
  const sm = (t, k) => { const m = new THREE.MeshStandardMaterial({ map: t, roughness: .5 }); m.onBeforeCompile = s => { shared(s); s.fragmentShader = 'uniform float uNight,uUnder;\n' + s.fragmentShader.replace('#include <emissivemap_fragment>', `totalEmissiveRadiance+=diffuseColor.rgb*(.08+${k}*max(uNight,uUnder));`); }; return m; };
  add(sign, sm(atlas, .75), false); rail.adsBaker = ads; rail.addAds = tex => add(ads, sm(tex, .8), false);
  return rail;
}
