// Getaway: trails of floating blossoms to sip from, each ending in a hoop of flowers.
import * as T from 'three'
import { nature } from './look.js'
import { pathX, heading } from './land.js'

const { rand, clamp, lerp, TAU, seeded } = kit
const PETALS = [0xff2f6d, 0xff7a1f, 0xffc21f, 0xff5fb0, 0xf4f0ff, 0xb14bff], COUNT = 60, HOOPS = 4, REACH = 1.25

/** One open blossom: five ruffled petals, a deep throat and a golden pistil. */
function blossom() {
  const p = [], c = [], idx = [], NR = 6, NC = 6
  for (let k = 0; k < 5; k++) {
    const a = (k / 5) * TAU, base = p.length / 3
    for (let j = 0; j <= NR; j++) for (let i = 0; i <= NC; i++) {
      const t = j / NR, e = (i / NC) * 2 - 1, wide = 0.62 * Math.sin(Math.PI * Math.min(1, 0.10 + t * 0.78)) * (1 + 0.05 * Math.sin(i * 3 + k)), b = a + e * wide * 0.95 / Math.max(0.35, t + 0.25), r = 0.06 + t * (0.52 - 0.05 * e * e), z = 0.30 * Math.pow(t, 0.7) - 0.26 * t * t + 0.035 * Math.sin(e * 6 + k) * t
      p.push(Math.cos(b) * r, Math.sin(b) * r, z); const s = lerp(0.30, 1.05, Math.min(1, t * 1.7)) * (1 - 0.12 * Math.abs(Math.sin(e * 9))); c.push(s, s * lerp(0.35, 1, Math.min(1, t * 1.6)), s * lerp(0.5, 1, Math.min(1, t * 1.6)))
      if (j < NR && i < NC) { const q = base + j * (NC + 1) + i; idx.push(q, q + 1, q + NC + 1, q + NC + 1, q + 1, q + NC + 2) }
    }
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); g.setIndex(idx); g.computeVertexNormals(); return g
}
const pistil = () => { const g = new T.CylinderGeometry(0.018, 0.03, 0.42, 6); g.rotateX(Math.PI / 2); g.translate(0, 0, 0.24); return g }

export function makeTrail(scene, glowers) {
  const glow = { value: 0 }; glowers.push(glow)
  const mat = nature(new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide, roughness: 0.55, envMapIntensity: 0.8 }), { hero: true, key: 'nectar', uniforms: { uGlow: glow }, fragPars: 'uniform float uGlow;', afterLight: '{float b_=saturate(dot(-normalize(vViewPosition),gSunDir));reflectedLight.directDiffuse+=gSun*diffuseColor.rgb*(.10+.25*b_);totalEmissiveRadiance+=diffuseColor.rgb*(.22+uGlow*.75);}' })
  const gold = nature(new T.MeshStandardMaterial({ color: 0xffc83a, roughness: 0.5, emissive: 0x6a4200 }), { hero: true, key: 'gold' })
  const N = COUNT + HOOPS * 26, petals = new T.InstancedMesh(blossom(), mat, N), pist = new T.InstancedMesh(pistil(), gold, N), O = new T.Object3D(), none = new T.Matrix4().makeScale(0, 0, 0), col = new T.Color()
  for (const m of [petals, pist]) { m.frustumCulled = false; m.castShadow = true; m.layers.enable(3); scene.add(m) }
  // A soft halo, so the trail reads against any background
  const halo = new T.Points(new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(new Float32Array(COUNT * 3), 3)), new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { uGlow: glow, H: { value: 900 } }, vertexShader: 'uniform float H;varying float k;void main(){vec4 v=viewMatrix*vec4(position,1.);k=smoothstep(1.5,5.,-v.z)*smoothstep(75.,45.,-v.z);gl_PointSize=min(H*1.5/-v.z,160.);gl_Position=position.y<-50.?vec4(2.,2.,2.,1.):projectionMatrix*v;}', fragmentShader: 'uniform float uGlow;varying float k;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(1.,.82,.50)*pow(max(0.,1.-r),2.4)*k*(.07+.17*uGlow),1.);}' }))
  halo.frustumCulled = false; halo.renderOrder = 9; halo.layers.set(1); scene.add(halo)
  let list = [], hoops = [], next = 0, number = 0, run = 0, spin = 0, on = false, x0 = 0, y0 = 5.5
  const slotsF = Array.from({ length: COUNT }, (_, i) => i), rnd = seeded(8)
  const garland = Array.from({ length: 26 }, (_, i) => [i / 26 * TAU, 0.8 + rnd() * 0.45, rnd() * TAU, Math.floor(rnd() * 6)])
  /** One trail: a gentle curve of blossoms, then a hoop. */
  const lay = () => {
    const n = 8 + Math.min(6, Math.floor(number / 2)), hue = number % 6, x1 = clamp(x0 + rand(-7, 7), -6.8, 6.8), y1 = clamp(y0 + rand(-4.5, 4.5), 1.6, 9.2), w = rand(0.4, Math.min(2.4, 0.6 + number * 0.2)), ph = rand(0, TAU), kind = number % 3
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1), e = t * t * (3 - 2 * t); let x = lerp(x0, x1, e), y = lerp(y0, y1, e)
      if (kind === 1) x += Math.sin(t * Math.PI * 2 + ph) * w; else if (kind === 2) { x += Math.sin(t * TAU) * w; y += (1 - Math.cos(t * TAU)) * w * 0.7 }
      list.push({ s: next + i * 2.7, x: clamp(x, -7.6, 7.6), y: clamp(y, 1.1, 10), hue: (hue + (i % 4 === 3 ? 1 : 0)) % 6, slot: slotsF.pop(), id: number, r: rand(0, TAU), last: i === n - 1 })
      if (list.at(-1).slot === undefined) { list.pop(); break }
    }
    next += n * 2.7 + 1.5; hoops.push({ s: next, x: x1, y: clamp(y1, 2.6, 9), id: number }); x0 = x1; y0 = clamp(y1, 2.6, 9); next += 9 + rand(0, 4); number++
  }
  const facing = (s) => -Math.atan(heading(s))
  const draw = (i, x, y, s, r, size, h, tilt = 0) => { O.position.set(pathX(s) + x, y, -s); O.rotation.set(tilt, facing(s), r); O.scale.setScalar(size); O.updateMatrix(); petals.setMatrixAt(i, O.matrix); pist.setMatrixAt(i, O.matrix); petals.setColorAt(i, col.set(PETALS[h])) }
  const hide = (i) => { petals.setMatrixAt(i, none); pist.setMatrixAt(i, none) }
  const paint = () => {
    const h = halo.geometry.attributes.position; for (let i = 0; i < COUNT; i++) h.setY(i, -99)
    for (const f of list) { const y = f.y + Math.sin(spin * 1.6 + f.s) * 0.10; draw(f.slot, f.x, y, f.s, f.r + spin * 0.6, 0.62, f.hue, -0.12); h.setXYZ(f.slot, pathX(f.s) + f.x, y, -f.s) }
    for (let k = 0; k < HOOPS; k++) { const q = hoops[k]; garland.forEach(([a, z, r, c], i) => { const at = COUNT + k * 26 + i; if (!q) hide(at); else { const g = 1.75 * (1 + (q.done ? q.done * 1.4 : 0)), fade = q.done ? Math.max(0, 1 - q.done * 1.6) : 1, b = a + spin * 0.25; draw(at, q.x + Math.cos(b) * g, q.y + Math.sin(b) * g, q.s + (i % 2) * 0.08, r, z * 0.62 * fade + 0.0001, (c + q.id) % 6) } }) }
    for (const m of [petals, pist]) m.instanceMatrix.needsUpdate = true; petals.instanceColor.needsUpdate = true; h.needsUpdate = true
  }
  return {
    get list() { return list }, get hoops() { return hoops },
    reset(s, active) { on = active; petals.visible = pist.visible = halo.visible = on; list = []; hoops = []; slotsF.length = 0; for (let i = 0; i < N; i++) { hide(i); if (i < COUNT) slotsF.push(i) } next = s + 26; number = 0; run = 0; x0 = 0; y0 = 5.5; if (on) { while (next < s + 95 && hoops.length < HOOPS) lay(); paint() } },
    /** Moves everything along; says what the bird touched. */
    update(s, x, y, dt) {
      const out = { sip: 0, hoop: false, missed: false, run }
      if (!on) return out
      spin += dt; halo.material.uniforms.H.value = innerHeight * Math.min(devicePixelRatio || 1, 2)
      list = list.filter((f) => { const near = Math.abs(f.s - s) < 0.9 && Math.hypot(f.x - x, f.y - y) < REACH; if (near) { out.sip++; run++; hide(f.slot); slotsF.push(f.slot); return false } if (f.s < s - 5) { hide(f.slot); slotsF.push(f.slot); run = 0; return false } return true })
      for (const q of hoops) { if (q.done) q.done += dt; else if (q.s < s && !q.gone) { q.gone = true; if (Math.hypot(q.x - x, q.y - y) < 1.75) { q.done = 0.01; out.hoop = true } else out.missed = true } }
      hoops = hoops.filter((q) => q.s > s - 7)
      while (next < s + 95 && hoops.length < HOOPS && slotsF.length > 15) lay()
      out.run = run; paint(); return out
    },
  }
}
