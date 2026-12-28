// The valley: its shape, and everything that grows in it. All of it is built once, in slices that are reused every lap.
import * as T from 'three'
import atlas from './atlas.json'
import shapes from './shapes.json'
import { AIR, LAP, U, nature, openAt } from './look.js'

const { seeded, lerp, clamp, TAU } = kit
export const SLICE = 40, SLICES = LAP / SLICE
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z)
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t) }
const wave = (n, s, o = 0) => Math.sin((TAU * n * s) / LAP + o)

// ---- Shape of the valley, as functions of the distance flown (s) and the sideways position (x) ----
export const pathX = (s) => 8.5 * wave(3, s) + 2.6 * wave(8, s, 1.3)
export const heading = (s) => (pathX(s + 1) - pathX(s - 1)) / 2
const river = (s) => pathX(s) + lerp(2.6 * wave(7, s, 0.6), 0, openAt(s))
const bankL = (s) => lerp(4.6 + 1.1 * wave(11, s, 2), 44 + 13 * wave(5, s, 1), openAt(s))
const bankR = (s) => lerp(4.4 + 1.2 * wave(13, s), Math.max(5.5, 25 + 21 * wave(9, s, 2.2)), openAt(s))
const hash = (a, b) => { const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return n - Math.floor(n) }
const noise = (x, s, cell) => {
  const n = Math.round(LAP / cell), u = x / cell, v = (((s % LAP) + LAP) % LAP) / cell, i = Math.floor(u), j = Math.floor(v)
  const f = u - i, g = v - j, a = f * f * (3 - 2 * f), b = g * g * (3 - 2 * g), k = (p, q) => hash(p, (j + q) % n)
  return lerp(lerp(k(i, 0), k(i + 1, 0), a), lerp(k(i, 1), k(i + 1, 1), a), b)
}
/** How far (x, s) is from the water's edge. Negative means in the water. */
export const shore = (x, s) => { const d = x - river(s); return d > 0 ? d - bankR(s) : -d - bankL(s) }
export function ground(x, s) {
  const e = shore(x, s), o = openAt(s)
  if (e < 0) return -lerp(1.5, 5.5, o) * (1 - Math.exp(e / lerp(1.7, 8, o))) + 0.04 + (noise(x, s, 4) - 0.5) * 0.5 * smooth(0, -3, e)
  const n = noise(x, s, 8) * 0.7 + noise(x, s, 4) * 0.3, left = x < river(s)
  const wood = 1.15 * (1 - Math.exp(-e / 1.9)) + e * 0.045 + n * 1.3 * smooth(0, 6, e) + smooth(26, 95, e) * 20 * (0.6 + noise(x, s, 48))
  const lake = 0.7 * (1 - Math.exp(-e / 3)) + e * 0.028 + n * 1.1 * smooth(0, 8, e) + smooth(left ? 26 : 60, 170, e) * (left ? 26 : 17) * (0.45 + noise(x, s, 60))
  return lerp(wood, lake, o) + 0.04
}

// ---- Small geometry helpers ----
const unpack = (b, C) => { const s = atob(b), a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return new C(a.buffer) }
function shape(name) {
  const d = shapes[name], q = unpack(d.p, Uint16Array), p = new Float32Array(q.length), g = new T.BufferGeometry()
  for (let i = 0; i < q.length; i++) p[i] = d.lo[i % 3] + (q[i] / 65535) * d.s
  g.setAttribute('position', new T.BufferAttribute(p, 3))
  if (d.u) g.setAttribute('uv', new T.BufferAttribute(Float32Array.from(unpack(d.u, Uint16Array), (v) => v / 65535), 2))
  g.setIndex(new T.BufferAttribute(unpack(d.i, Uint16Array), 1))
  g.computeVertexNormals()
  return g
}

/** Collects leafy cards that all share one picture and one draw call. */
class Cards {
  p = []; n = []; uv = []; c = []; w = []; i = []
  /** flat: two triangles per card instead of four, for the distance. */
  constructor(flat) { this.flat = flat }
  /** A strip of cards along `line`, `side` wide. shade: brightness. from/to: part of the picture used. */
  strip(line, side, key, normal, shade, sway = () => 1) {
    const r = atlas[key], base = this.p.length / 3, m = line.length - 1
    line.forEach((q, k) => {
      const t = k / m, sd = typeof side === 'function' ? side(t, k) : side, nn = normal(t, q), b = typeof shade === 'function' ? shade(t) : shade
      for (const e of [-1, 1]) {
        this.p.push(q.x + sd.x * e, q.y + sd.y * e, q.z + sd.z * e); this.n.push(nn.x, nn.y, nn.z)
        this.uv.push(e < 0 ? r[0] : r[2], lerp(r[1], r[3], t)); this.c.push(b, b, b); this.w.push(sway(t))
      }
      if (k < m) { const a = base + k * 2; this.i.push(a, a + 1, a + 2, a + 2, a + 1, a + 3) }
    })
  }
  /** One branch, rooted at `at`, growing along `dir`. */
  branch(at, dir, size, roll, key, normal, shade, bend = this.flat ? 0 : 0.12) {
    const r = atlas[key], up = dir.clone().normalize(), side = V(-up.z, 0, up.x); if (side.lengthSq() < 0.01) side.set(1, 0, 0)
    side.normalize().applyAxisAngle(up, roll); const out = V().crossVectors(side, up), h = size, w = (size * r[4]) / r[5] / 2
    const mid = at.clone().addScaledVector(up, h / 2).addScaledVector(out, h * bend), tip = at.clone().addScaledVector(up, h)
    this.strip(this.flat ? [at, tip] : [at, mid, tip], side.multiplyScalar(w), key, normal, shade, (t) => t)
  }
  geometry() {
    const g = new T.BufferGeometry(), f = (n, a, k) => g.setAttribute(n, new T.Float32BufferAttribute(a, k))
    f('position', this.p, 3); f('normal', this.n, 3); f('uv', this.uv, 2); f('color', this.c, 3); f('sway', this.w, 1); g.setIndex(this.i)
    return g
  }
}

// ---- Trees ----
function trunk(rnd, H, R, far) {
  const N = far ? 8 : 24, M = far ? 9 : 30, LS = far ? 2 : 7, LR = far ? 3 : 7, p = [], uv = [], c = [], idx = []
  const b1 = rnd() * TAU, b2 = rnd() * TAU, lean = 1.1 + rnd() * 1.6, roots = 5 + Math.floor(rnd() * 3), ph = rnd() * TAU, lump = [0, 1, 2, 3].map(() => [rnd() * TAU, 1 + Math.floor(rnd() * 4), 0.25 + rnd() * 0.7])
  const centre = (y) => V(Math.sin(y * 0.19 + b1) * lean - Math.sin(b1) * lean, y, Math.sin(y * 0.15 + b2) * lean * 0.7 - Math.sin(b2) * lean * 0.7)
  const at = (y, a) => {
    const t = y / H, flare = Math.exp(-Math.max(y, 0) / 1.5), ridge = Math.pow(0.5 + 0.5 * Math.cos(a * roots + ph + y * 0.12), 1.6)
    let r = R * (1 - t * 0.42) * (1 + flare * (0.35 + ridge * 1.25) + ridge * 0.13)
    for (const [o, k, f] of lump) r *= 1 + 0.045 * Math.sin(a * k + y * f + o)
    return centre(y).add(V(Math.cos(a) * r, 0, Math.sin(a) * r))
  }
  for (let j = 0; j <= M; j++) {
    const y = -1.4 + (H + 1.4) * Math.pow(j / M, 1.35)
    for (let i = 0; i <= N; i++) { const q = at(y, (i / N) * TAU); p.push(q.x, q.y, q.z); uv.push((i / N) * 2, y / 5.2); const k = lerp(0.42, 1, smooth(-0.6, 2.4, y)); c.push(k, k, k) }
    if (j < M) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i, b = a + N + 1; idx.push(a, b, a + 1, a + 1, b, b + 1) }
  }
  // Limbs reaching out into the canopy
  const limbs = []
  for (let k = 0; k < 6; k++) {
    const y0 = H * (0.5 + 0.09 * k), a = (k / 6) * TAU * 1.9 + rnd(), len = 7 + rnd() * 5, s = at(y0, a), dir = V(Math.cos(a), 0.55 + rnd() * 0.4, Math.sin(a))
    const curve = new T.CatmullRomCurve3([centre(y0), s.clone().addScaledVector(dir, len * 0.25), s.clone().addScaledVector(dir, len * 0.6).add(V(0, -0.7, 0)), s.clone().addScaledVector(dir, len)])
    limbs.push(curve)
    const base = p.length / 3
    for (let j = 0; j <= LS; j++) {
      const t = j / LS, q = curve.getPoint(t), tg = curve.getTangent(t), sx = V(-tg.z, 0, tg.x).normalize(), sy = V().crossVectors(tg, sx), r = R * 0.34 * (1 - t * 0.85)
      for (let i = 0; i <= LR; i++) { const g = (i / LR) * TAU; const v = q.clone().addScaledVector(sx, Math.cos(g) * r).addScaledVector(sy, Math.sin(g) * r); p.push(v.x, v.y, v.z); uv.push(i / LR, (t * len) / 5); c.push(0.8, 0.8, 0.8) }
      if (j < LS) for (let i = 0; i < LR; i++) { const e = base + j * (LR + 1) + i, f = e + LR + 1; idx.push(e, e + 1, f, e + 1, f + 1, f) }
    }
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); g.setIndex(idx); g.computeVertexNormals()
  // Hide the seam where the bark wraps around
  const n = g.attributes.normal; for (let j = 0; j <= M; j++) { const a = j * (N + 1), b = a + N, q = V().fromBufferAttribute(n, a).add(V().fromBufferAttribute(n, b)).normalize(); n.setXYZ(a, q.x, q.y, q.z); n.setXYZ(b, q.x, q.y, q.z) }
  return { g, at, centre, limbs }
}

function forestTree(seed, i, far) {
  // Same seed, same tree: the distant version lines up with the near one
  const grow = seeded(seed), H = 25, R = 1.25 + grow() * 0.45, t = trunk(grow, H, R, far), rnd = seeded(seed + 500), k = new Cards(far), kinds = [['beech', 'oak'], ['oak', 'beech2'], ['tiny', 'beech'], ['beech2', 'tiny']][i % 4]
  // Canopy
  for (const l of t.limbs) for (let n = 0; n < (far ? 7 : 15); n++) {
    const u = 0.35 + rnd() * 0.75, c = l.getPoint(Math.min(1, u)), a = rnd() * TAU, d = V(Math.cos(a), rnd() * 1.1 - 0.35, Math.sin(a)), hub = c.clone().add(V(0, -1.2, 0))
    k.branch(c, d, (3.6 + rnd() * 2.2) * (far ? 1.35 : 1), rnd() * TAU, kinds[n % 2], (_, q) => q.clone().sub(hub).normalize(), 0.62 + rnd() * 0.5)
  }
  // Vines hanging from the limbs
  for (let n = 0; n < 13; n++) {
    const l = t.limbs[n % 6], c = l.getPoint(0.18 + rnd() * 0.8), len = 4.5 + rnd() * 6, a = rnd() * TAU, w = 0.42 + rnd() * 0.3, key = ['weep', 'ivy2', 'weep2', 'ivy1'][Math.floor(rnd() * 4)]
    const line = (far ? [0, 4] : [0, 1, 2, 3, 4]).map((j) => c.clone().add(V(Math.sin(j + a) * 0.18, -len * (1 - j / 4), Math.cos(j * 1.3 + a) * 0.18)))
    for (const e of far ? [0] : [0, 1]) k.strip(line, V(Math.cos(a + e * 1.57) * w, 0, Math.sin(a + e * 1.57) * w), key, () => V(Math.cos(a), 0.6, Math.sin(a)).normalize(), 0.85 + rnd() * 0.3, (t) => (1 - t) * 1.6)
  }
  // Ivy climbing the trunk
  for (let n = 0; n < (far ? 4 : 11); n++) {
    const a0 = (n / 11) * TAU + rnd() * 0.5, y0 = -0.4 + rnd() * 3 * (n % 2), len = 5 + rnd() * 9, tw = (rnd() - 0.5) * 0.09, w = 0.55 + rnd() * 0.45, line = [], sides = []
    for (let q = 0, S = far ? 3 : 9; q <= S; q++) { const j = (q * 9) / S, y = y0 + (len * j) / 9, a = a0 + tw * y + Math.sin(j * 1.1 + n) * 0.09, c = t.centre(y), v = t.at(y, a), o = v.clone().sub(c).setY(0).normalize(); line.push(v.addScaledVector(o, 0.1 + 0.07 * (j % 2))); sides.push(V(-o.z, 0, o.x).multiplyScalar(w * (1 - (j / 9) * 0.5))) }
    k.strip(line, (_, j) => sides[j], n % 4 === 3 ? 'weep' : 'ivy1', (_, q) => q.clone().sub(t.centre(q.y)).setY(0.35).normalize(), (u) => lerp(0.62, 1.15, u), () => 0.05)
  }
  // Sprigs standing off the bark
  if (!far) for (let n = 0; n < 26; n++) {
    const y = 0.2 + Math.pow(rnd(), 1.4) * 12, a = rnd() * TAU, c = t.centre(y), q = t.at(y, a), o = q.clone().sub(c).setY(0).normalize()
    k.branch(q, o.clone().multiplyScalar(0.8).add(V(rnd() - 0.5, rnd() * 1.2 - 0.5, rnd() - 0.5)), 0.7 + rnd() * 0.85, rnd() * TAU, ['beech2', 'beech', 'oak'][n % 3], () => o.clone().setY(0.5).normalize(), 0.85 + rnd() * 0.45)
  }
  return { trunk: t.g, leaves: k.geometry() }
}

/** A round leafy crown; also used for bushes. */
function crown(rnd, k, c, rx, ry, count, size, keys, core = 0.45) {
  for (let n = 0; n < count; n++) {
    const y = 1 - (2 * (n + 0.5)) / count, a = n * 2.39996, r = Math.sqrt(1 - y * y), d = V(Math.cos(a) * r, y, Math.sin(a) * r), f = core + rnd() * (0.82 - core)
    const at = c.clone().add(V(d.x * rx * f, d.y * ry * f, d.z * rx * f)), dir = d.clone().add(V(rnd() - 0.5, rnd() * 0.7 - 0.1, rnd() - 0.5).multiplyScalar(0.9))
    k.branch(at, dir, size * (0.75 + rnd() * 0.5), rnd() * TAU, keys[n % keys.length], (_, q) => V((q.x - c.x) / rx, (q.y - c.y) / ry + 0.15, (q.z - c.z) / rx).normalize(), lerp(0.5, 1.1, smooth(-0.7, 0.8, d.y)) * (0.85 + rnd() * 0.3))
  }
}
function lakeTree(rnd, keys, cards, big, flat) {
  const k = new Cards(flat)
  for (const [x, y, z, r, q] of [[0, 4.3, 0, 2.7, 0.44], [1.7, 3.7, 0.5, 1.9, 0.2], [-1.6, 3.8, -0.6, 2, 0.2], [0.2, 5.8, -0.2, 1.8, 0.16]]) crown(rnd, k, V(x, y, z), r, r * 0.88, Math.round(cards * q), big, keys)
  return k.geometry()
}
function stem() {
  const g = new T.CylinderGeometry(0.16, 0.34, 4.4, 9, 5); g.translate(0, 1.9, 0)
  const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setX(i, p.getX(i) + Math.sin(p.getY(i) * 1.1) * 0.16)
  g.setAttribute('color', new T.Float32BufferAttribute(new Array(p.count * 3).fill(0.75), 3)); return g
}

// ---- Everything together ----
export function buildLand(tex, scene) {
  const rnd = seeded(41)
  const leaf = nature(new T.MeshLambertMaterial({ map: tex.leaves, normalMap: tex.leavesN, normalScale: new T.Vector2(0.85, 0.85), vertexColors: true, alphaTest: 0.42, alphaToCoverage: true, side: T.DoubleSide }), { leaf: true, sway: 0.075 })
  const herb = nature(new T.MeshLambertMaterial({ map: tex.leaves, normalMap: tex.leavesN, normalScale: new T.Vector2(0.7, 0.7), vertexColors: true, alphaTest: 0.42, alphaToCoverage: true, side: T.DoubleSide }), { leaf: true, sway: 0.05, near: 1, rect: true })
  const fern = nature(new T.MeshLambertMaterial({ map: tex.fern, color: 0xe4ffb4, alphaTest: 0.4, alphaToCoverage: true, side: T.DoubleSide }), { leaf: true, near: 1, key: 'fern' })
  const bark = nature(new T.MeshStandardMaterial({ map: tex.bark, normalMap: tex.barkN, normalScale: new T.Vector2(1.5, 1.5), roughness: 0.93, vertexColors: true, envMapIntensity: 0.6 }), {
    key: 'bark', uniforms: { uMoss: { value: tex.moss } }, fragPars: 'uniform sampler2D uMoss;',
    frag: `#include <map_fragment>
{float h=texture2D(uMoss,vWP.xz*.07+vWP.y*.05).g,m=smoothstep(.30,.62,h+.32*exp(-max(vWP.y-1.,0.)*.22)-.08);diffuseColor.rgb*=1.25;
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.115,.185,.028)*(.45+1.9*dot(diffuseColor.rgb,vec3(1.1))),m*.86);}`,
  })
  const triplanar = (o) => nature(new T.MeshStandardMaterial({ roughness: 0.86, envMapIntensity: 0.7, side: o.side ?? T.FrontSide }), {
    key: `rock${o.scale}${o.moss}`, uniforms: { uRock: { value: tex.rock }, uRockN: { value: tex.rockN }, uMoss: { value: tex.moss } }, fragPars: 'uniform sampler2D uRock,uRockN,uMoss;',
    frag: `vec3 wn_=normalize((vec4(normalize(vNormal),0.)*viewMatrix).xyz),bw_=pow(abs(wn_),vec3(5.));bw_/=bw_.x+bw_.y+bw_.z;vec3 rp_=vWP*${o.scale};
{vec3 r=texture2D(uRock,rp_.zy).rgb*bw_.x+texture2D(uRock,rp_.xz).rgb*bw_.y+texture2D(uRock,rp_.xy).rgb*bw_.z;float g=dot(r,vec3(.33));r=mix(vec3(g),r,.55)*${(o.tone ?? 1).toFixed(2)};
vec3 ms=texture2D(uMoss,vWP.xz*.31).rgb;float m=smoothstep(.35,.8,wn_.y+(ms.g-.3)*1.1)*${o.moss.toFixed(2)};r=mix(r,vec3(.12,.20,.03)*(.4+2.4*ms.g),m);r*=mix(.38,1.,smoothstep(.0,.35,vWP.y));diffuseColor.rgb*=r;}`,
    afterNormal: `{vec3 a=texture2D(uRockN,rp_.zy).xyz*2.-1.,b=texture2D(uRockN,rp_.xz).xyz*2.-1.,c=texture2D(uRockN,rp_.xy).xyz*2.-1.;vec3 n=normalize(wn_+1.1*(vec3(0.,a.y,a.x)*bw_.x+vec3(b.x,0.,b.y)*bw_.y+vec3(c.x,c.y,0.)*bw_.z));normal=normalize((viewMatrix*vec4(n,0.)).xyz)*(gl_FrontFacing?1.:-1.);}`,
  })
  const stone = triplanar({ scale: 0.42, moss: 0.85 }), wall = triplanar({ scale: 0.085, moss: 0.8, side: T.DoubleSide, tone: 1.15 })
  const soil = nature(new T.MeshStandardMaterial({ map: tex.moss, normalMap: tex.mossN, roughness: 0.95, envMapIntensity: 0.5 }), {
    key: 'soil', uniforms: { uPeb: { value: tex.pebbles } }, fragPars: 'uniform sampler2D uPeb;',
    frag: `{vec2 q=vWP.xz;vec3 a=texture2D(map,q*.16).rgb,b=texture2D(map,q*.037+.3).rgb,p=texture2D(uPeb,q*.21).rgb*texture2D(uPeb,q*.047+.2).g*2.3;
float o=openAt(vWP.z),n=b.g;vec3 wood=mix(vec3(.050,.052,.022),vec3(.085,.135,.026),smoothstep(.22,.5,n))*(.35+2.2*a.g),mead=mix(vec3(.060,.125,.018),vec3(.115,.165,.030),smoothstep(.25,.55,n))*(.5+1.7*a.g);
vec3 hill=vec3(.026,.052,.014)*(.3+2.4*n*a.g*2.);float fa=smoothstep(28.,75.,vFogDepth)*o,f1=texture2D(uLight,q/64.).b,f2=texture2D(uLight,q.yx/47.+.4).b,sp=.35+1.3*a.g;
mead=mix(mead,vec3(.62,.055,.03)*sp,fa*smoothstep(.55,.64,f1)*.6);mead=mix(mead,vec3(.17,.15,.62)*sp,fa*smoothstep(.56,.66,f2)*.55);mead=mix(mead,vec3(.72,.46,.05)*sp,fa*smoothstep(.45,.36,f1)*smoothstep(.45,.5,f2)*.5);
mead=mix(mead,hill,smoothstep(3.,8.,vWP.y));vec3 g=mix(wood,mead,o);
float e=smoothstep(.62,.16,vWP.y+(a.g-.3)*.9);vec3 c=mix(g,mix(p,p*vec3(1.35,1.22,.98)+.05,o*.8),e);c*=mix(.52,1.,smoothstep(.02,.4,vWP.y));diffuseColor.rgb=c;}`,
    afterLight: `if(vWP.y<.1){vec2 q=vWP.xz*.115;float c=texture2D(uLight,q+uTime*vec2(.021,.013)).r*.6+texture2D(uLight,q.yx*1.27-uTime*vec2(.017,.02)).r;c=c*c;reflectedLight.directDiffuse+=gSun*diffuseColor.rgb*c*1.9*smoothstep(.05,-.35,vWP.y);}`,
  })

  const trees = [0, 1, 2, 3].map((i) => forestTree(90 + i, i)), treesLo = [0, 1, 2, 3].map((i) => forestTree(90 + i, i, true))
  const crowns = [['beech', 'tiny'], ['oak', 'beech2'], ['tiny', 'tiny']].map((k) => lakeTree(rnd, k, 120, 1.75)), crownsLo = [['beech', 'tiny'], ['oak', 'beech2'], ['tiny', 'tiny']].map((k) => lakeTree(rnd, k, 38, 2.9, true))
  const farCrowns = [['beech', 'oak'], ['oak', 'beech2']].map((k) => lakeTree(rnd, k, 17, 3.9, true))
  const bushKinds = [['beech', 'tiny'], ['tiny', 'tiny'], ['heart', 'beech2'], ['weed', 'oak']], bush = (n, size, flat) => bushKinds.map((k) => { const c = new Cards(flat); crown(rnd, c, V(0, 0.62, 0), 0.95, 0.72, n, size, k, 0.3); return c.geometry() })
  const bushes = bush(46, 0.72), bushesLo = bush(15, 1.15, true)
  const stemG = stem(), rocks = [0, 1, 2, 3, 4].map((i) => shape('rock' + i)), ferns = [shape('fernA'), shape('fernB')], cliffs = [shape('cliff0'), shape('cliff1')]
  for (const f of ferns) { const n = f.attributes.normal, p = f.attributes.position; for (let i = 0; i < n.count; i++) { const q = V(p.getX(i), 0.28, p.getZ(i)).normalize(); n.setXYZ(i, q.x, q.y, q.z) } }
  // One clump: three leaning cards
  const tuft = (() => { const p = [], n = [], uv = [], c = [], w = [], idx = []; for (let k = 0; k < 3; k++) { const a = (k / 3) * Math.PI + 0.3, dx = Math.cos(a), dz = Math.sin(a), b = p.length / 3; for (const [e, y] of [[-0.5, 0], [0.5, 0], [-0.5, 1], [0.5, 1]]) { const l = (k - 1) * 0.16 * y; p.push(dx * e - dz * l, y - 0.06, dz * e + dx * l); const q = V(dx * e * 0.8 - dz * l * 2, 0.75, dz * e * 0.8 + dx * l * 2).normalize(); n.push(q.x, q.y, q.z); uv.push(e + 0.5, y); const s = lerp(0.7, 1.4, y); c.push(s, s, s); w.push(y) } idx.push(b, b + 1, b + 2, b + 2, b + 1, b + 3) } const g = new T.BufferGeometry(); for (const [k, a, s] of [['position', p, 3], ['normal', n, 3], ['uv', uv, 2], ['color', c, 3], ['sway', w, 1]]) g.setAttribute(k, new T.Float32BufferAttribute(a, s)); g.setIndex(idx); return g })()
  // Lily pads with a notch, and a few white blooms
  const pad = (() => { const g = new T.CircleGeometry(0.5, 14, 0.25, TAU - 0.5); g.rotateX(-Math.PI / 2); return g })()
  const padMat = nature(new T.MeshStandardMaterial({ color: 0x5c9426, roughness: 0.42, side: T.DoubleSide }), { near: 1.6, key: 'pad' })
  const bloom = (() => { const p = [], n = []; for (let r = 0; r < 3; r++) for (let k = 0; k < 8; k++) { const a = (k / 8) * TAU + r * 0.4, t = 0.35 + r * 0.42, l = 0.26 - r * 0.05, d = V(Math.cos(a) * Math.cos(t), Math.sin(t), Math.sin(a) * Math.cos(t)), s = V(-Math.sin(a), 0, Math.cos(a)).multiplyScalar(0.05), m = d.clone().multiplyScalar(l * 0.55), e = d.clone().multiplyScalar(l); for (const q of [V(), m.clone().add(s), m.clone().sub(s), m.clone().add(s), e, m.clone().sub(s)]) { p.push(q.x, q.y + 0.04, q.z); n.push(d.x * 0.3, 1, d.z * 0.3) } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); return g })()
  const bloomMat = nature(new T.MeshLambertMaterial({ color: 0xffeef4, side: T.DoubleSide }), { near: 1.6, key: 'bloom' })
  // Waterfalls on the lake cliffs
  const fallMat = new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, uniforms: { ...U, r: { value: tex.ripple } }, vertexShader: 'varying vec2 u;varying vec3 w;void main(){u=uv;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}', fragmentShader: `varying vec2 u;varying vec3 w;uniform sampler2D r;${AIR}void main(){float a=texture2D(r,vec2(u.x*1.3,u.y*.5+uTime*.42)).b,b=texture2D(r,vec2(u.x*2.7+.3,u.y*.9+uTime*.7)).r;float e=smoothstep(0.,.18,u.x)*smoothstep(1.,.82,u.x);float k=smoothstep(.12,.62,a*.7+b*.5)*e;gl_FragColor=vec4(haze(vec3(.72,.84,.92)*(.7+.7*b),w,distance(w,cameraPosition)),k*.9*smoothstep(1.,.93,u.y));}` })

  const water = new T.Group(), slices = []
  const O = new T.Object3D(), M = new T.Matrix4()
  const inst = (group, geo, mat, list, { layer = 0, cast = false, receive = true, rect } = {}) => {
    if (!list.length) return
    if (rect) geo = geo.clone().setAttribute('aRect', new T.InstancedBufferAttribute(new Float32Array(rect), 4))
    const m = new T.InstancedMesh(geo, mat, list.length)
    list.forEach((q, i) => { O.position.set(q.x, q.y, q.z); O.rotation.set(q.tx ?? 0, q.r ?? 0, q.tz ?? 0); O.scale.set(q.sx ?? q.s, q.sy ?? q.s, q.sz ?? q.s); O.updateMatrix(); m.setMatrixAt(i, O.matrix); if (q.c) m.setColorAt(i, q.c) })
    m.layers.set(layer); m.castShadow = cast; m.receiveShadow = receive; m.computeBoundingSphere(); m.matrixAutoUpdate = false
    group.add(m); return m
  }

  // Layers: 0 seen by all, 1 the eye only, 2 the mirror only, 3 casts shadows
  /** The same plants twice: detailed close by, simple far away, in the mirror and in the shadows. */
  const pair = (slice, group, hi, lo, mat, list, cast) => {
    const a = inst(group, hi, mat, list), b = inst(group, lo, mat, list, { cast }); if (!a) return
    slice.lod.push((near) => { a.layers.mask = near ? 2 : 0; b.layers.mask = (near ? 4 : 6) | (cast ? 8 : 0) })
  }

  const buildSlice = (k) => {
    const g = new T.Group(), detail = new T.Group(), slice = { g, detail, k, lod: [], near: null }, s0 = k * SLICE, NX = 96, NZ = 20
    g.add(detail)
    // Ground and water share one grid, so the shoreline is exact
    const p = [], n = [], idx = [], wp = [], wi = [], wa = []
    for (let j = 0; j <= NZ; j++) {
      const s = s0 + (SLICE * j) / NZ, mid = pathX(s)
      for (let i = 0; i <= NX; i++) {
        const u = (i / NX) * 2 - 1, x = mid + Math.sign(u) * (Math.pow(Math.abs(u), 2.35) * 262 + Math.abs(u) * 14), h = ground(x, s), e = 0.35
        p.push(x, h, -(s - s0)); const nx = ground(x - e, s) - ground(x + e, s), nz = ground(x, s + e) - ground(x, s - e), l = Math.hypot(nx, 2 * e, nz); n.push(nx / l, (2 * e) / l, nz / l)
        wp.push(x, 0, -(s - s0)); wa.push(-h, (x - river(s)) / 10, s / 10)
      }
    }
    for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { const a = j * (NX + 1) + i, b = a + NX + 1, t = [a, a + 1, b, b, a + 1, b + 1]; idx.push(...t); if (Math.min(p[a * 3 + 1], p[a * 3 + 4], p[b * 3 + 1], p[b * 3 + 4]) < 0.12) wi.push(...t) }
    const tg = new T.BufferGeometry(); tg.setAttribute('position', new T.Float32BufferAttribute(p, 3)); tg.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); tg.setAttribute('uv', new T.Float32BufferAttribute(p.filter((_, i) => i % 3 !== 1).map((v) => v * 0.16), 2)); tg.setIndex(idx)
    const land = new T.Mesh(tg, soil); land.receiveShadow = true; g.add(land)
    const wg = new T.BufferGeometry(); wg.setAttribute('position', new T.Float32BufferAttribute(wp, 3)); wg.setAttribute('flow', new T.Float32BufferAttribute(wa, 3)); wg.setIndex(wi)
    const w = new T.Mesh(wg, tex.waterMaterial); w.renderOrder = 5; w.layers.set(1); water.add(w)

    const put = (x, s, extra) => ({ x, y: ground(x, s), z: -(s - s0), r: rnd() * TAU, ...extra })
    const tint = (a = 0.18) => new T.Color().setRGB(1 + (rnd() - 0.5) * a * 1.6, 1 + (rnd() - 0.5) * a, 1 + (rnd() - 0.5) * a)
    // Big trees along the river
    const big = trees.map(() => [])
    for (const side of [-1, 1]) for (let row = 0; row < 5; row++) for (let q = 0; q < 3; q++) {
      const s = s0 + ((q + 0.15 + rnd() * 0.7) / 3) * SLICE; if (openAt(s) > 0.3 || (row > 2 && rnd() < 0.25)) continue
      const edge = (side < 0 ? river(s) - bankL(s) : river(s) + bankR(s)), x = edge + side * (3 + row * 9.5 + rnd() * 6), sc = 0.82 + rnd() * 0.42
      if (Math.abs(x - pathX(s)) < 6.6 + 1.9 * sc) continue
      big[Math.floor(rnd() * 4)].push(put(x, s, { s: sc, c: tint(0.2) }))
    }
    big.forEach((l, i) => { const bare = l.map((q) => ({ ...q, c: undefined })); pair(slice, g, trees[i].trunk, treesLo[i].trunk, bark, bare, true); pair(slice, g, trees[i].leaves, treesLo[i].leaves, leaf, l) })
    // Lakeside trees, and the wooded slopes behind them
    const near = crowns.map(() => []), stems = [], far = farCrowns.map(() => [])
    for (let q = 0; q < 34; q++) {
      const s = s0 + rnd() * SLICE; if (openAt(s) < 0.35) continue
      const side = q % 2 ? 1 : -1, d = 3 + Math.pow(rnd(), 1.3) * 52, x = side < 0 ? river(s) - bankL(s) - d : river(s) + bankR(s) + d + (rnd() < 0.7 ? 9 : 0)
      if (Math.abs(x - pathX(s)) < 13 || noise(x, s, 20) < 0.44) continue
      const t = put(x, s, { s: 0.85 + rnd() * 0.75, c: tint(0.35) }); near[q % 3].push(t); stems.push({ ...t, c: undefined })
    }
    for (let q = 0, m = openAt(s0 + 20) > 0.4 ? 430 : 90; q < m; q++) {
      const s = s0 + rnd() * SLICE, o = openAt(s), side = q % 2 ? 1 : -1, d = lerp(44, 50, o) + Math.pow(rnd(), 1.15) * 150, x = side < 0 ? river(s) - bankL(s) - d : river(s) + bankR(s) + d, h = ground(x, s)
      if (noise(x, s, 24) < lerp(0.1, 0.2, o)) continue
      far[q % 2].push({ x, y: h - 0.9, z: -(s - s0), r: rnd() * TAU, s: 1.3 + rnd() * 1.1, c: tint(0.4) })
    }
    near.forEach((l, i) => pair(slice, g, crowns[i], crownsLo[i], leaf, l, true)); inst(g, stemG, bark, stems); far.forEach((l, i) => inst(g, farCrowns[i], leaf, l, { receive: false }))
    // Bushes
    const bs = bushes.map(() => [])
    for (let q = 0; q < 74; q++) {
      const s = s0 + rnd() * SLICE, o = openAt(s), side = q % 2 ? 1 : -1, d = 1.2 + Math.pow(rnd(), 1.5) * lerp(34, 46, o), x = side < 0 ? river(s) - bankL(s) - d : river(s) + bankR(s) + d
      if (Math.abs(x - pathX(s)) < 5.4 || rnd() < o * 0.62) continue
      bs[Math.floor(rnd() * 4)].push(put(x, s, { s: lerp(1.1, 1.5, rnd()) * (0.8 + d * 0.022), sy: (0.9 + rnd() * 0.7) * (1 + d * 0.012), c: tint(0.45) }))
    }
    bs.forEach((l, i) => pair(slice, g, bushes[i], bushesLo[i], leaf, l, true))
    // Rocks at the waterline
    const rk = rocks.map(() => [])
    for (let q = 0; q < 34; q++) {
      const s = s0 + rnd() * SLICE, o = openAt(s); if (rnd() < o * 0.55) continue
      const side = q % 2 ? 1 : -1, d = (rnd() - 0.42) * 3.4, x = side < 0 ? river(s) - bankL(s) - d : river(s) + bankR(s) + d, z = 0.22 + Math.pow(rnd(), 2.2) * 0.85
      rk[q % 5].push(put(x, s, { y: Math.max(ground(x, s), -0.25) + 0.04, s: z, tx: rnd() * 0.6, tz: rnd() * 0.6 }))
    }
    rk.forEach((l, i) => inst(detail, rocks[i], stone, l, { layer: 1 }))
    // Ferns and flowers
    const fr = [[], []], tufts = [], rect = []
    const add = (key, x, s, size) => { const r = atlas[key]; tufts.push(put(x, s, { sx: r[4] * size, sz: r[4] * size, sy: r[5] * size * (0.85 + rnd() * 0.35), c: tint(0.26) })); rect.push(r[0], r[1], r[2] - r[0], r[3] - r[1]) }
    for (let q = 0, m = openAt(s0 + 20) > 0.5 ? 2300 : 1600; q < m; q++) {
      const s = s0 + rnd() * SLICE, o = openAt(s), side = q % 2 ? 1 : -1, d = 0.25 + Math.pow(rnd(), 1.45) * lerp(22, 34, o), x = side < 0 ? river(s) - bankL(s) - d : river(s) + bankR(s) + d, a = noise(x, s, 8), b = noise(x + 90, s, 12), z = rnd()
      if (o < 0.5) {
        const key = a < 0.3 ? (z < 0.6 ? 'periwinkle' : 'sorrel') : a < 0.46 ? (z < 0.35 ? 'foxglove' : z < 0.7 ? 'broad' : 'sorrel') : a < 0.62 ? (z < 0.45 ? 'fern' : z < 0.8 ? 'dock' : 'celandine') : a < 0.75 ? (z < 0.6 ? 'broad' : 'weed') : z < 0.3 ? 'grass' : z < 0.65 ? 'celandine' : z < 0.85 ? 'heart' : 'fern'
        if (q % 21 === 0) fr[q % 2].push(put(x, s, { s: 3 + rnd() * 2.2 })); else add(key, x, s, 0.62 + rnd() * 0.42)
      } else {
        const key = z < 0.16 ? 'grass' : b < 0.27 ? 'corn' : b < 0.4 ? (z < 0.6 ? 'corn' : 'daisy') : b < 0.52 ? (z < 0.7 ? 'poppy' : 'gold') : b < 0.66 ? (z < 0.6 ? 'poppy' : 'pinkf') : b < 0.78 ? 'gold' : z < 0.55 ? 'lupin' : 'daisy'
        add(key, x, s, 0.52 + rnd() * 0.3)
      }
    }
    const h = inst(detail, tuft, herb, tufts, { layer: 1, rect }); if (h) h.frustumCulled = true
    fr.forEach((l, i) => inst(detail, ferns[i], fern, l, { layer: 1 }))
    // Lily pads
    const pads = [], blooms = []
    for (let q = 0; q < 26; q++) {
      const s = s0 + rnd() * SLICE; if (openAt(s) < 0.7) continue
      const side = rnd() < 0.5 ? 1 : -1, off = 3.4 + rnd() * 13, x = pathX(s) + side * off; if (shore(x, s) > -1.2) continue
      for (let j = 0; j < 13; j++) { const a = rnd() * TAU, d = Math.sqrt(rnd()) * 3.2, px = x + Math.cos(a) * d, z = -(s - s0) + Math.sin(a) * d; pads.push({ x: px, y: 0.035 + j * 0.0012, z, r: rnd() * TAU, s: 0.45 + rnd() * 0.75, c: tint(0.5) }); if (rnd() < 0.17) blooms.push({ x: px + 0.2, y: 0.05, z, r: rnd(), s: 0.9 + rnd() * 0.7, c: rnd() < 0.4 ? new T.Color(1, 0.62, 0.78) : undefined }) }
    }
    inst(detail, pad, padMat, pads, { layer: 1 }); if (blooms.length) { blooms.forEach((q) => { q.c ??= new T.Color(1, 1, 1) }); inst(detail, bloom, bloomMat, blooms, { layer: 1 }) }
    // Cliffs on the left of the lake
    const cl = cliffs.map(() => [])
    if (openAt(s0) > 0.75 && openAt(s0 + SLICE) > 0.7) for (let q = 0; q < 4; q++) {
      const s = s0 + (q + rnd() * 0.5) * 10, x = river(s) - bankL(s) - 27 - rnd() * 6, i = q % 2, sc = 5.2 + rnd() * 1.6
      cl[i].push({ x, y: ground(x, s) - 3.5, z: -(s - s0), r: (i ? Math.PI / 2 : 0) + 0.35 + (rnd() - 0.5) * 0.5, s: sc, sy: sc * 0.95 })
      if (k % 3 === 0 && q === 1) { const f = new T.Mesh(new T.PlaneGeometry(4.4, 17, 1, 1), fallMat); f.position.set(x + 11, ground(x, s) + 5.5, -(s - s0) + 2); f.rotation.y = 1.05; f.layers.set(0); f.renderOrder = 4; g.add(f) }
    }
    cl.forEach((l, i) => inst(g, cliffs[i], wall, l))
    g.traverse((m) => { if (m !== g) { m.updateMatrix(); m.matrixAutoUpdate = false } })
    scene.add(g)
    slice.w = w; slices.push(slice)
  }
  scene.add(water)

  return {
    steps: SLICES, buildSlice, slices, leaf, stone, rocks, bushes,
    /** Puts every slice where the next lap needs it, and hides what cannot be seen. */
    update(s, behind = 0) {
      const reach = lerp(230, 560, U.uOpen.value)
      for (const c of slices) {
        const lap = Math.ceil((s - 16 - behind - (c.k + 1) * SLICE) / LAP), at = c.k * SLICE + lap * LAP, d = at - s
        const seen = d < reach
        c.g.visible = c.w.visible = seen
        if (!seen) continue
        c.g.position.z = c.w.position.z = -at
        c.detail.visible = d < U.uNear.value * 1.6
        const near = d < U.uNear.value * 1.15; if (near !== c.near) { c.near = near; for (const f of c.lod) f(near) }
      }
    },
  }
}
