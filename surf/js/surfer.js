// The rider: a skinned human posed procedurally every frame. Feet are pinned to the board, legs and
// arms are solved with IK, the spine leads the turn, and everything runs through springs.
import { THREE } from './gfx.js';
import { asset, clamp, lerp, smooth, damp } from './util.js';
import { SHAPES, deckY } from './board.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const Y = V(0, 1, 0);

export async function loadBody(url) {
  const src = asset(url), raw = atob(src.startsWith('data:') ? src.slice(src.indexOf(',') + 1) : (await (await fetch(src)).json()).rows.join('')), bytes = new Uint8Array(raw.length); for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
  const buf = bytes.buffer, dv = new DataView(buf), hl = dv.getUint32(0, true);
  const head = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, hl)).trim()), base = 4 + hl, parts = {};
  for (const p of head.parts) {
    const q = new Uint16Array(buf, base + p.o[0], p.n * 3), pos = new Float32Array(p.n * 3);
    for (let i = 0; i < p.n; i++) for (let k = 0; k < 3; k++) pos[i * 3 + k] = p.min[k] + q[i * 3 + k] / 65535 * (p.max[k] - p.min[k]);
    const nq = new Int8Array(buf, base + p.o[1], p.n * 4), nor = new Float32Array(p.n * 3), ex = new Float32Array(p.n);
    for (let i = 0; i < p.n; i++) { for (let k = 0; k < 3; k++) nor[i * 3 + k] = nq[i * 4 + k] / 127; ex[i] = nq[i * 4 + 3] / 127; }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setAttribute('ex', new THREE.BufferAttribute(ex, 1));
    g.setAttribute('uv', new THREE.BufferAttribute(new Uint16Array(buf, base + p.o[2], p.n * 2), 2, true));
    g.setAttribute('skinIndex', new THREE.BufferAttribute(new Uint8Array(buf, base + p.o[3], p.n * 4), 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(new Uint8Array(buf, base + p.o[4], p.n * 4), 4, true));
    g.setIndex(new THREE.BufferAttribute(new Uint16Array(buf, base + p.o[5], p.ni), 1)); parts[p.name] = g;
  }
  return { joints: head.joints, parts };
}

export const RIDERS = {
  kai: { name: 'Kai', goofy: 1, skin: 'skin_kai', hair: 'hair_kai', brow: 'brow_m', tint: '#e9cdb8', hairCol: '#4a3426', suit: { kind: 'shorts', a: '#123a5c', b: '#ff7a45', c: '#f3ead8' } },
  maya: { name: 'Maya', skin: 'skin_maya', hair: 'hair_maya', brow: 'brow_f', tint: '#f0cdb0', hairCol: '#c79a62', suit: { kind: 'suit', a: '#15191f', b: '#e8567a', c: '#f6efe6' } },
  zeke: { name: 'Zeke', skin: 'skin_zeke', hair: 'hair_zeke', brow: 'brow_m', tint: '#ffffff', hairCol: '#1c1512', suit: { kind: 'suit', a: '#15181d', b: '#2f86c9', c: '#e8edf0', side: 1 } },
  noa: { name: 'Noa', goofy: 1, skin: 'skin_noa', hair: 'hair_noa', brow: 'brow_f', tint: '#ffffff', hairCol: '#241812', suit: { kind: 'suit', a: '#101a26', b: '#2fb9ad', c: '#eaf4f2', side: 1 } },
};

/** Marks rider pixels in the alpha channel so the water never refracts them from above the surface. */
export function tagged(m) { const f = m.onBeforeCompile, k = m.customProgramCacheKey?.() || ''; m.onBeforeCompile = (s, r) => { f?.call(m, s, r); s.fragmentShader = s.fragmentShader.replace('#include <dithering_fragment>', '#include <dithering_fragment>\ngl_FragColor.a=.5;'); }; m.customProgramCacheKey = () => 'tag' + k; return m; }

export class Rider {
  constructor(body, tex, look, boardId) {
    this.group = new THREE.Group(); this.look = look; this.J = body.joints; this.bi = Object.fromEntries(this.J.map((j, i) => [j.n, i]));
    this.h = this.J.map((j) => V(...j.h)); this.t = this.J.map((j) => V(...j.t));
    this.bones = this.J.map((j) => { const b = new THREE.Bone(); b.name = j.n; b.matrixAutoUpdate = false; return b; });
    const root = new THREE.Group(); root.matrixAutoUpdate = false; this.root = root; this.bones.forEach((b, i) => { b.matrix.makeTranslation(this.h[i]); root.add(b); });
    this.group.add(root); root.updateMatrixWorld(true);
    this.skel = new THREE.Skeleton(this.bones, this.h.map((h) => new THREE.Matrix4().makeTranslation(-h.x, -h.y, -h.z)));
    const S = look.suit, col = (c) => new THREE.Color(c);
    const wet = (m, k) => { m.envMapIntensity = k; return m; };
    const mats = {
      skin: wet(new THREE.MeshPhysicalMaterial({ map: tex.skin, color: col(look.tint), roughness: .46, clearcoat: .35, clearcoatRoughness: .3, sheen: .25, sheenRoughness: .5, sheenColor: new THREE.Color(.6, .25, .15) }), .9),
      hair: new THREE.MeshStandardMaterial({ map: tex.hair, color: col(look.hairCol), roughness: .42, alphaTest: .42, side: THREE.DoubleSide }),
      brow: new THREE.MeshStandardMaterial({ map: tex.brow, color: col(look.hairCol), roughness: .8, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }),
      eyes: new THREE.MeshStandardMaterial({ map: tex.eyes, roughness: .12 }),
    };
    mats.cloth = this.clothMat(S, true); mats.suit = this.clothMat(S, false);
    for (const k in mats) if (k !== 'brow') tagged(mats[k]);
    this.meshes = {};
    for (const [k, g] of Object.entries(body.parts)) {
      const m = new THREE.SkinnedMesh(g, mats[k]); m.bindMode = 'detached'; m.bind(this.skel, new THREE.Matrix4()); m.frustumCulled = false; m.castShadow = k !== 'brow' && k !== 'eyes'; m.receiveShadow = true; this.group.add(m); this.meshes[k] = m;
    }
    this.mats = mats; this.shape = SHAPES[boardId];
    this.P = this.J.map(() => V()); this.Q = this.J.map(() => new THREE.Quaternion());
    this.s = { prone: 1, crouch: .3, lean: 0, twist: 0, look: 0, barrel: 0, air: 0, grab: 0, stall: 0, arms: 0, wipe: 0, pump: 0, om: 0, stand: 0, comp: 0, tail: 0, cheer: 0 };
    this.stance = 1; this.t0 = 0; this.time = 0; this.up = V(0, 1, 0); this.hand = [V(), V()]; this.handV = [V(), V()]; this.first = true;
    this.occ = Array.from({ length: 20 }, () => new THREE.Vector4());
    // lengths
    const L = (a, b) => this.h[this.bi[a]].distanceTo(this.h[this.bi[b]]);
    this.len = { th: L('LeftUpLeg', 'LeftLeg'), sh: L('LeftLeg', 'LeftFoot'), ua: L('LeftArm', 'LeftForeArm'), fa: L('LeftForeArm', 'LeftHand'), ank: this.h[this.bi.LeftFoot].y, hipW: this.h[this.bi.LeftUpLeg].x, hipDrop: this.h[this.bi.Hips].y - this.h[this.bi.LeftUpLeg].y };
    this.scale = this.h[this.bi.LeftUpLeg].y / .92;
    // leash
    const lg = new THREE.BufferGeometry(); this.leashN = 22; lg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(this.leashN * 5 * 3), 3)); lg.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(this.leashN * 5 * 3), 3));
    const li = []; for (let i = 0; i < this.leashN - 1; i++) for (let k = 0; k < 5; k++) { const a = i * 5 + k, b = i * 5 + (k + 1) % 5; li.push(a, b, a + 5, b, b + 5, a + 5); } lg.setIndex(li);
    this.leash = new THREE.Mesh(lg, tagged(new THREE.MeshStandardMaterial({ color: 0x20262c, roughness: .4 }))); this.leash.frustumCulled = false; this.group.add(this.leash);
  }

  clothMat(S, cloth) {
    const m = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: cloth ? .72 : .5, side: cloth ? THREE.DoubleSide : THREE.FrontSide, clearcoat: cloth ? 0 : .25, clearcoatRoughness: .45 });
    m.onBeforeCompile = (sh) => {
      sh.uniforms.cA = { value: new THREE.Color(S.a) }; sh.uniforms.cB = { value: new THREE.Color(S.b) }; sh.uniforms.cC = { value: new THREE.Color(S.c) };
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float ex;varying vec3 vRest;varying float vEx;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvRest=position;vEx=ex;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vRest;varying float vEx;uniform vec3 cA,cB,cC;float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}')
        .replace('#include <color_fragment>', cloth ? `
          vec3 c=cA;float an=atan(vRest.z,abs(vRest.x)-.09);float y=vEx;
          c=mix(c,cC,smoothstep(.012,.0,abs(y-.80+.05*sin(an*2.))-.022));c=mix(c,cB,smoothstep(.01,.0,abs(y-.90+.05*sin(an*2.))-.055));
          vec2 g=vec2(vRest.x*1.0+vRest.z*.7,vRest.y)*17.;vec2 id=floor(g),f=fract(g)-.5;float r=hh(id);vec2 o=(vec2(hh(id+3.),hh(id+7.))-.5)*.3;f-=o;float a=atan(f.y,f.x)+r*6.;float pet=.20+.10*cos(a*5.);
          float fl=smoothstep(pet,pet-.05,length(f))*step(.45,r)*step(y,.70)*step(.06,y);c=mix(c,mix(cA,cC,.35),fl*.9);
          c=mix(c,cC,smoothstep(.055,.045,y));c*=.93+.07*sin(vRest.y*900.);diffuseColor.rgb=c;` : `
          vec3 c=cA;float x=abs(vRest.x),y=vRest.y;
          float sh=smoothstep(.004,-.004,abs(y-1.18-.55*x+.4*vRest.z)-.016)*step(vRest.z,.6);c=mix(c,cB,sh);
          float side=${S.side ? '1.' : '0.'}*smoothstep(.003,-.003,abs(x-.115-.05*sin(y*9.))-.007)*step(y,.98)*step(.58,y);c=mix(c,cC,side*.9);
          float yoke=smoothstep(1.24,1.25,y+.35*x);c=mix(c,mix(cA,cB,.30),yoke);
          c*=.96+.04*hh(floor(vRest.xy*700.));diffuseColor.rgb=c;`);
    };
    m.customProgramCacheKey = () => (cloth ? 'cloth' : 'suit') + (S.side || 0); return m;
  }

  // rotation taking the rest frame (dir, pole) to the target frame
  frameQ(d0, p0, d1, p1, out) {
    const mk = (d, p) => { const z = d.clone().normalize(), x = p.clone().cross(z); if (x.lengthSq() < 1e-8) x.set(1, 0, 0).cross(z); x.normalize(); return new THREE.Matrix4().makeBasis(x, z.clone().cross(x), z); };
    return out.setFromRotationMatrix(mk(d1, p1).multiply(mk(d0, p0).transpose()));
  }

  basisQ(right, up, fwd, out) { return out.setFromRotationMatrix(new THREE.Matrix4().makeBasis(right, up, fwd)); }

  limb(a, b, c, root, target, pole, restPole) {
    // two-bone IK, then orient both bones
    const { bi, h, P, Q } = this, l1 = h[bi[a]].distanceTo(h[bi[b]]), l2 = h[bi[b]].distanceTo(h[bi[c]]);
    const d = target.clone().sub(root); let L = d.length(); const mx = (l1 + l2) * .998; if (L > mx) { d.multiplyScalar(mx / L); L = mx; } if (L < Math.abs(l1 - l2) + .02) L = Math.abs(l1 - l2) + .02;
    d.normalize(); const ca = clamp((l1 * l1 + L * L - l2 * l2) / (2 * l1 * L), -1, 1), k = l1 * Math.sqrt(1 - ca * ca);
    const p = pole.clone().addScaledVector(d, -pole.dot(d)); if (p.lengthSq() < 1e-6) p.set(0, 0, 1); p.normalize();
    const knee = root.clone().addScaledVector(d, l1 * ca).addScaledVector(p, k), end = root.clone().addScaledVector(d, L);
    P[bi[a]].copy(root); P[bi[b]].copy(knee); P[bi[c]].copy(end);
    this.frameQ(h[bi[b]].clone().sub(h[bi[a]]), restPole, knee.clone().sub(root), p, Q[bi[a]]);
    this.frameQ(h[bi[c]].clone().sub(h[bi[b]]), restPole, end.clone().sub(knee), p, Q[bi[b]]);
    return end;
  }

  /**
   * o: board frame { pos, fwd, up } in world space, plus st = physics state for posture.
   * Everything is computed in world space and written straight to the bones.
   */
  update(dt, o) {
    const { bi, h, P, Q, s, len } = this, sc = this.scale; this.time += dt; const T = this.time;
    const ph = o.st, inst = this.first; this.first = false;
    const to = (k, v, r) => { s[k] = inst ? v : damp(s[k], v, r, dt); };
    to('crouch', ph.crouch, 12); to('lean', ph.lean, 10); to('barrel', ph.barrel || 0, 5); to('air', ph.air || 0, 9); to('grab', ph.grab || 0, 10); to('stall', ph.stall || 0, 6); to('om', ph.om || 0, 7); to('wipe', ph.wipe ? 1 : 0, 9); to('pump', ph.pump || 0, 6); to('cheer', ph.cheer || 0, 5);
    s.prone = ph.prone; to('comp', ph.gload || 1, 14); to('tail', ph.slide || 0, 8);
    const f = o.fwd.clone().normalize(), n = o.up.clone().normalize(), side = n.clone().cross(f).normalize(); // side points at the wave
    const st = this.stance; // +1 chest to the wave
    const B = (x, y, z) => o.pos.clone().addScaledVector(side, x).addScaledVector(n, y).addScaledVector(f, z);
    const SH = this.shape, back = SH.len > 2.3 ? .12 : 0;
    // ---- balance axis: between the wave face and the true vertical, tipped into the turn
    const steep = Math.abs(f.y), target = V(0, 1, 0).multiplyScalar(.62 * (1 - .8 * steep)).addScaledVector(n, .55 + .5 * steep).addScaledVector(side, s.lean * .92).addScaledVector(f, -.10 * s.stall + .05).normalize();
    if (s.air > .3) target.copy(n).addScaledVector(Y, .4).normalize();
    if (inst) this.up.copy(target); else this.up.lerp(target, 1 - Math.exp(-dt * 13)).normalize();
    const U = this.up.clone();
    // ---- feet
    const front = st > 0 ? 'Right' : 'Left', rear = st > 0 ? 'Left' : 'Right';
    const deck = (z) => deckY(SH, z);
    const zf = .30 * sc - back, zb = -.41 * sc - back - .08 * s.stall, stand = 1 - s.prone, pop = smooth(0, 1, stand);
    const ank = len.ank + .004;
    const ff = B(st * -.02, deck(zf) + ank, zf), fb = B(st * -.05, deck(zb) + ank, zb);
    if (s.prone > 0) { const arc = Math.sin(pop * Math.PI) * .16; ff.lerp(B(.08, deck(-.6) + .10, -SH.len * .5 - .02), 1 - pop).addScaledVector(n, arc); fb.lerp(B(-.08, deck(-.6) + .10, -SH.len * .5 - .02), 1 - smooth(.15, .95, stand)).addScaledVector(n, arc * .5); }
    // ---- pelvis
    const legMax = len.th + len.sh, breathe = Math.sin(T * 1.7) * .008;
    const pumpY = s.pump * Math.sin(ph.pumpPhase || 0) * .10;
    const c = clamp(s.crouch + .16 * clamp(s.comp - 1.2, 0, 1) - pumpY + s.barrel * .18, 0, 1.02);
    const hipH = lerp(.93, .47, c) * legMax * .985 + breathe;
    const mid = ff.clone().lerp(fb, .52);
    const pelvis = mid.clone().addScaledVector(U, hipH).addScaledVector(side, -st * lerp(.03, .19, c)).addScaledVector(f, lerp(0, -.05, c) + .05 * s.pump);
    // chest opens towards the nose; turns are led by the shoulders
    const lead = clamp(s.om * .16, -.5, .5), openHip = .42 + .1 * c + lead * .5 * -st, openChest = .78 + lead * -st * 1.15 + .15 * s.barrel;
    const face = (ang, up) => { const q = side.clone().multiplyScalar(st * Math.cos(ang)).addScaledVector(f, Math.sin(ang)); return q.addScaledVector(up, -q.dot(up)).normalize(); };
    const hipF = face(openHip, U), bend = lerp(.16, .95, c) + .12 * s.barrel - .25 * s.air * (1 - s.grab) + .15 * s.grab;
    // spine leans forward over the knees
    const chestUp = U.clone().multiplyScalar(Math.cos(bend)).addScaledVector(hipF, Math.sin(bend)).addScaledVector(side, s.lean * .22).normalize();
    const hipUp = U.clone().multiplyScalar(Math.cos(bend * .55)).addScaledVector(hipF, Math.sin(bend * .55)).normalize();
    let hf = face(openHip, hipUp), cf = face(openChest, chestUp), lookF = f.clone().addScaledVector(Y, .06 - .05 * s.lean).addScaledVector(side, clamp(s.om * .14, -.55, .55) + s.barrel * .05).normalize();
    // ---- prone / paddling
    if (s.prone > 0) {
      const w = 1 - pop, pc = B(0, deck(-.1) + .13 * sc, -.16 * sc - back), arch = V().copy(f).multiplyScalar(.93).addScaledVector(n, .36).normalize();
      const lift = Math.sin(pop * Math.PI) * .30; pelvis.lerp(pc.addScaledVector(n, lift), w);
      hipUp.lerp(f.clone().addScaledVector(n, .05 + lift * .4), w).normalize(); chestUp.lerp(arch, w).normalize();
      hf.lerp(n.clone().multiplyScalar(-1), w); hf.addScaledVector(hipUp, -hf.dot(hipUp)).normalize(); cf.lerp(n.clone().multiplyScalar(-1), w); cf.addScaledVector(chestUp, -cf.dot(chestUp)).normalize();
    }
    // ---- wipeout: tumble
    if (s.wipe > .01) {
      const w = s.wipe, a = T * 2.3, ax = V(Math.sin(1.3), .7, Math.cos(2.1)).normalize(), q = new THREE.Quaternion().setFromAxisAngle(ax, a).multiply(new THREE.Quaternion().setFromAxisAngle(V(1, 0, .3).normalize(), Math.sin(T * 1.3) * .8 + a * .4));
      const u2 = V(0, 1, 0).applyQuaternion(q), f2 = V(0, 0, 1).applyQuaternion(q);
      const bp = o.body || o.pos; pelvis.lerp(bp, w); hipUp.lerp(u2, w).normalize(); hf.lerp(f2, w); hf.addScaledVector(hipUp, -hf.dot(hipUp)).normalize();
      const cu = u2.clone().addScaledVector(f2, .45 + .35 * Math.sin(T * 1.9)).normalize(); chestUp.lerp(cu, w).normalize(); cf.lerp(f2, w); cf.addScaledVector(chestUp, -cf.dot(chestUp)).normalize(); lookF.lerp(f2, w).normalize();
      const loose = (sx, k) => pelvis.clone().addScaledVector(hipUp, -legMax * (.72 + .18 * Math.sin(T * 2.1 + k))).addScaledVector(hf, .28 * Math.sin(T * 2.6 + k * 2)).addScaledVector(hipUp.clone().cross(hf), sx * .20);
      ff.lerp(loose(st > 0 ? -1 : 1, 0), w); fb.lerp(loose(st > 0 ? 1 : -1, 2), w);
    }
    // ---- torso chain
    const qh = new THREE.Quaternion(), qc = new THREE.Quaternion(), ql = new THREE.Quaternion();
    this.basisQ(hipUp.clone().cross(hf), hipUp, hf, qh); this.basisQ(chestUp.clone().cross(cf), chestUp, cf, qc);
    const hu = chestUp.clone().multiplyScalar(.25).addScaledVector(s.wipe > .5 ? hipUp : Y, .8).normalize(), lf = lookF.clone(); lf.addScaledVector(hu, -lf.dot(hu) * .9).normalize(); hu.addScaledVector(lf, -hu.dot(lf)).normalize(); this.basisQ(hu.clone().cross(lf), hu, lf, ql);
    // necks only turn so far
    const ang = qc.angleTo(ql); if (ang > 1.25) ql.copy(qc.clone().slerp(ql, 1.25 / ang));
    const setQ = (name, q) => { const i = bi[name], p = this.J[i].p; Q[i].copy(q); if (p >= 0) P[i].copy(h[i]).sub(h[p]).applyQuaternion(Q[p]).add(P[p]); };
    P[bi.Hips].copy(pelvis); Q[bi.Hips].copy(qh);
    setQ('Spine', qh.clone().slerp(qc, .30)); setQ('Spine1', qh.clone().slerp(qc, .66)); setQ('Spine2', qc); setQ('Neck', qc.clone().slerp(ql, .42)); setQ('Head', ql);
    // ---- legs
    const right = qh, hipJ = (sd) => h[bi[sd + 'UpLeg']].clone().sub(h[bi.Hips]).applyQuaternion(qh).add(pelvis);
    const kneeOut = (sd) => { const isF = sd === front, q = hipF.clone().multiplyScalar(1).addScaledVector(f, isF ? .75 : -.10).addScaledVector(U, .15); if (s.prone > 0) q.lerp(n.clone().negate(), 1 - pop); if (s.wipe > .01) q.lerp(hf, s.wipe); return q.normalize(); };
    const foot = (sd, tgt) => {
      const end = this.limb(sd + 'UpLeg', sd + 'Leg', sd + 'Foot', hipJ(sd), tgt, kneeOut(sd), V(0, 0, 1)), isF = sd === front;
      const dir = side.clone().multiplyScalar(st * (isF ? .74 : .97)).addScaledVector(f, isF ? .67 : .12).normalize(), up = n.clone();
      if (!isF && s.stall > .1) up.addScaledVector(f, -.1);
      if (s.prone > 0) { const w = 1 - pop; dir.lerp(f.clone().negate().addScaledVector(n, -.4), w).normalize(); up.lerp(f.clone().negate().addScaledVector(n, .2).negate(), w); }
      if (s.wipe > .01) { dir.lerp(hipUp.clone().negate().addScaledVector(hf, .7), s.wipe).normalize(); up.lerp(hf.clone().addScaledVector(hipUp, .7), s.wipe); }
      up.addScaledVector(dir, -up.dot(dir)).normalize(); const qf = new THREE.Quaternion(); this.basisQ(up.clone().cross(dir), up, dir, qf);
      Q[bi[sd + 'Foot']].copy(qf); P[bi[sd + 'Foot']].copy(end); setQ(sd + 'ToeBase', qf);
    };
    foot(front, ff); foot(rear, fb);
    // ---- arms, as targets relative to the shoulders
    const chestR = chestUp.clone().cross(cf).normalize(), wave = side, reach = len.ua + len.fa;
    const arm = (sd, k) => {
      const isF = sd === front, sg = sd === 'Left' ? 1 : -1, sh = bi[sd + 'Shoulder'], am = bi[sd + 'Arm'];
      const out = chestR.clone().multiplyScalar(sg), sw = Math.sin(T * 1.3 + k * 2.1) * .03;
      const j0 = h[am].clone().sub(h[bi.Spine2]).applyQuaternion(qc).add(P[bi.Spine2]);
      const t = V(), pole = V();
      if (isF) { // points where the board is going
        t.copy(f).multiplyScalar(.70).addScaledVector(chestUp, -.20 + sw + .22 * Math.max(0, s.lean) - .10 * c).addScaledVector(wave, st * .20 + s.lean * .30).addScaledVector(cf, .16);
        pole.copy(chestUp).multiplyScalar(-.8).addScaledVector(out, .5).addScaledVector(f, -.4);
      } else { // counterbalance, bent and loose
        t.copy(f).multiplyScalar(-.46 + .10 * c).addScaledVector(chestUp, -.02 - sw + .16 * c - .12 * s.lean * st).addScaledVector(cf, .36).addScaledVector(out, .20);
        pole.copy(chestUp).multiplyScalar(-.7).addScaledVector(f, -.8);
      }
      // trailing hand strokes the face in a deep frontside turn or in the tube
      const touch = (st > 0 ? 1 : 0) * Math.max(smooth(.45, .9, s.lean) * .8, s.barrel * .9, s.stall * .7);
      if (!isF && touch > .01) { t.lerp(wave.clone().multiplyScalar(.74).addScaledVector(chestUp, -.16).addScaledVector(f, -.40), touch); }
      if (isF && s.barrel > .01) t.lerp(f.clone().multiplyScalar(.86).addScaledVector(chestUp, -.22).addScaledVector(wave, st * -.10), s.barrel);
      if (isF && st < 0 && s.barrel > .01) { const rail = B(.24, deck(.02) + .02, .10).sub(j0).divideScalar(reach); t.lerp(rail, s.barrel); } // backside: grab the rail
      if (s.air > .01) { const up = isF ? f.clone().multiplyScalar(.35).addScaledVector(chestUp, .55).addScaledVector(out, .45) : f.clone().multiplyScalar(-.45).addScaledVector(chestUp, .50).addScaledVector(out, .45); t.lerp(up, s.air * .85); }
      if (isF && s.grab > .01) { const rail = B(st * .23, deck(.05) + .02, .02).sub(j0).divideScalar(reach); t.lerp(rail, s.grab); }
      if (s.cheer > .01) t.lerp(chestUp.clone().multiplyScalar(.85).addScaledVector(out, .38), s.cheer);
      if (s.prone > 0) {
        const w = 1 - pop, cyc = T * 5.4 + (k ? Math.PI : 0), reachP = f.clone().multiplyScalar(.62 * Math.cos(cyc) + .12).addScaledVector(n, .34 * Math.max(-.62, Math.sin(cyc)) - .16).addScaledVector(out.clone(), .48);
        const push = B(-sg * .20 * (st > 0 ? 1 : 1), deck(.25) + .03, .22).sub(j0).divideScalar(reach); // hands on the deck during the pop
        const pw = smooth(0, .12, stand) * (1 - smooth(.35, .75, stand)); t.lerp(reachP, w * (1 - pw)); t.lerp(push, pw); pole.lerp(n.clone().multiplyScalar(.6).addScaledVector(out, .9), w);
      }
      if (s.wipe > .01) t.lerp(out.clone().multiplyScalar(.6 + .2 * Math.sin(T * 2.7 + k)).addScaledVector(chestUp, .55 * Math.sin(T * 2.2 + k * 2.4)).addScaledVector(cf, .3), s.wipe);
      const l = t.length(); if (l > .97) t.multiplyScalar(.97 / l);
      // spring the hands so they trail the body
      const want = t.multiplyScalar(reach), cur = this.hand[k], vel = this.handV[k]; if (inst) cur.copy(want); else { const K = 130, D = 19, h1 = Math.min(dt, .03); vel.addScaledVector(want.clone().sub(cur), K * h1).multiplyScalar(Math.exp(-D * h1)); cur.addScaledVector(vel, h1); if (cur.distanceTo(want) > .9) cur.copy(want); }
      // collarbone follows a raised arm
      const lift = clamp(cur.dot(chestUp) / reach, -.3, .9) * .38, q = qc.clone().premultiply(new THREE.Quaternion().setFromAxisAngle(cf, sg * lift)); setQ(sd + 'Shoulder', q);
      const root = h[am].clone().sub(h[sh]).applyQuaternion(q).add(P[sh]);
      this.limb(sd + 'Arm', sd + 'ForeArm', sd + 'Hand', root, j0.clone().add(cur), pole.normalize(), V(0, -.25, -1).normalize());
      const qa = Q[bi[sd + 'ForeArm']]; const hand = qa.clone(); setQ(sd + 'Hand', hand);
      const curl = .16 + .10 * k + .9 * (isF ? s.grab : 0), wr = this.h[bi[sd + 'Hand']], ax = V(0, 0, 0);
      for (const fg of ['Index', 'Middle', 'Ring', 'Pinky', 'Thumb']) { let q0 = hand.clone(); for (let i = 1; i <= 3; i++) { const b = bi[`${sd}Hand${fg}${i}`]; const dir = this.t[b].clone().sub(this.h[b]).normalize(); ax.copy(dir).cross(V(-sg * .35, -.75, -.1)).normalize(); const a = (fg === 'Thumb' ? .25 : 1) * curl * (fg === 'Pinky' ? 1.35 : fg === 'Ring' ? 1.18 : 1); q0 = q0.multiply(new THREE.Quaternion().setFromAxisAngle(ax, a)); setQ(`${sd}Hand${fg}${i}`, q0); } }
    };
    arm(front, 0); arm(rear, 1);
    // ---- write bones
    const one = V(1, 1, 1); for (let i = 0; i < this.bones.length; i++) this.bones[i].matrix.compose(P[i], Q[i], one);
    this.root.updateMatrixWorld(true);
    // ---- leash
    const an = P[bi[rear + 'Foot']].clone().addScaledVector(n, .05), tl = B(0, deck(-SH.len * .44) + .01, -SH.len * .46), A = this.leash.geometry.attributes.position.array, NN = this.leash.geometry.attributes.normal.array;
    const wob = Math.sin(T * 7), m1 = an.clone().addScaledVector(f, -.10).addScaledVector(side, -.16 * st + .04 * wob).addScaledVector(n, .02), m2 = tl.clone().addScaledVector(f, -.30).addScaledVector(side, .14 * st + .05 * wob).addScaledVector(Y, -.06), pt = V(), tg = V(), e1 = V(), e2 = V();
    for (let i = 0; i < this.leashN; i++) { const q = i / (this.leashN - 1), a = 1 - q; pt.set(0, 0, 0).addScaledVector(an, a * a * a).addScaledVector(m1, 3 * a * a * q).addScaledVector(m2, 3 * a * q * q).addScaledVector(tl, q * q * q); tg.set(0, 0, 0).addScaledVector(an, -a * a).addScaledVector(m1, a * a - 2 * a * q).addScaledVector(m2, 2 * a * q - q * q).addScaledVector(tl, q * q).normalize(); e1.copy(tg).cross(Y).normalize(); e2.copy(tg).cross(e1);
      for (let k = 0; k < 5; k++) { const an2 = k / 5 * 6.283, x = Math.cos(an2), y = Math.sin(an2), j = (i * 5 + k) * 3; for (const [m, g] of [['x', 0], ['y', 1], ['z', 2]]) { const nn = e1[m] * x + e2[m] * y; NN[j + g] = nn; A[j + g] = pt[m] + nn * .0042; } } }
    this.leash.geometry.attributes.position.needsUpdate = this.leash.geometry.attributes.normal.needsUpdate = true;
    // ---- spheres used for the shadow and reflection on the water
    const O = this.occ, cap = (i, a, b, r) => { O[i * 2].set(a.x, a.y, a.z, r); O[i * 2 + 1].set(b.x, b.y, b.z, r); }, top = P[bi.Head].clone().addScaledVector(hu, .10);
    cap(0, P[bi.Hips], P[bi.Spine2], .155); cap(1, P[bi.Head], top, .10); cap(2, P[bi.LeftUpLeg], P[bi.LeftLeg], .085); cap(3, P[bi.LeftLeg], P[bi.LeftFoot], .06); cap(4, P[bi.RightUpLeg], P[bi.RightLeg], .085); cap(5, P[bi.RightLeg], P[bi.RightFoot], .06);
    cap(6, P[bi.LeftArm], P[bi.LeftForeArm], .055); cap(7, P[bi.LeftForeArm], P[bi.LeftHand], .048); cap(8, P[bi.RightArm], P[bi.RightForeArm], .055); cap(9, P[bi.RightForeArm], P[bi.RightHand], .048);
    O[0].w = O[1].w = .16; this.boardCap = [B(0, .04, SH.len * .36), B(0, .04, -SH.len * .40)];
    this.headPos = P[bi.Head].clone().addScaledVector(hu, .10); this.headDir = lf; this.pelvis = pelvis; this.chest = P[bi.Spine2];
  }

  dispose() { for (const m of Object.values(this.mats)) m.dispose(); this.leash.geometry.dispose(); this.leash.material.dispose(); }
}
