// Ship designs: options, assembly from the Blender parts, paint, exhaust and trails.
import * as THREE from 'three'
import { GLTFLoader } from '../vendor/GLTFLoader.js'
import { NOISE } from './glsl.js'

const u = v => ({ value: v })
const IDS = { paint1: 0, paint2: 1, accent: 2, metal: 3, dark: 4, solar: 5, rock: 3, lava: 3, crystal: 3, glow: 6, engine: 7, glass: 8 }

// ---- the catalogue --------------------------------------------------------------
export const PARTS = {
  cockpit: [['needle', 'Needle'], ['raptor', 'Raptor'], ['bubble', 'Bubble'], ['hauler', 'Cab'], ['manta', 'Manta'], ['fork', 'Fork'], ['hammer', 'Hammerhead'], ['rocket', 'Rocket']],
  hull: [['scout', 'Scout'], ['strike', 'Strike'], ['hauler', 'Hauler'], ['saucer', 'Saucer'], ['truss', 'Truss'], ['corvette', 'Corvette'], ['organic', 'Leviathan']],
  wing: [['none', 'None'], ['delta', 'Delta'], ['swept', 'Swept'], ['xfoil', 'X-foil'], ['crescent', 'Crescent'], ['pods', 'Pods'], ['solar', 'Solar sail'], ['ring', 'Ring'], ['feather', 'Feather'], ['box', 'Box']],
  engine: [['bell', 'Big bell'], ['twin', 'Twin'], ['quad', 'Quad'], ['torus', 'Torus'], ['pylons', 'Outriggers'], ['slot', 'Slot'], ['hex', 'Hex cells'], ['spike', 'Aerospike']],
  tail: [['none', 'None'], ['fin', 'Fin'], ['twin', 'V-tail'], ['tee', 'T-tail'], ['shark', 'Shark'], ['halo', 'Halo'], ['trident', 'Trident']],
}
export const EXTRAS = [['dish', 'Comms dish'], ['mast', 'Antenna mast'], ['radar', 'Radar disc'], ['cargo', 'Cargo pods'], ['tanks', 'Fuel tanks'], ['floods', 'Floodlights'], ['scanner', 'Survey scanner'], ['thrusters', 'Side thrusters'], ['ram', 'Ram ring'], ['figurehead', 'Whale figurehead']]
export const FINISH = { // rough, metal, clearcoat, special
  satin: ['Satin', .42, .15, .35, 0], matte: ['Matte', .82, 0, 0, 0], gloss: ['Gloss', .3, .05, 1, 0], metallic: ['Metallic', .38, .7, 1, 1], chrome: ['Chrome', .07, 1, 0, 0], brushed: ['Brushed', .36, 1, 0, 2], pearl: ['Pearl', .3, .35, 1, 3], carbon: ['Carbon', .42, .3, 1, 4], holo: ['Hologram', .16, .85, 1, 5], galaxy: ['Galaxy', .25, .1, 1, 6], ember: ['Molten', .6, .2, .2, 7], circuit: ['Circuit', .4, .4, .6, 8],
}
export const PATTERNS = [['none', 'Plain'], ['stripes', 'Racing'], ['chevron', 'Chevron'], ['bands', 'Bands'], ['split', 'Split'], ['fade', 'Fade'], ['tiger', 'Tiger'], ['camo', 'Camo'], ['digital', 'Digital'], ['hex', 'Hex'], ['scales', 'Scales'], ['splash', 'Splash'], ['checker', 'Checker'], ['bolt', 'Lightning'], ['dots', 'Dots']]
export const TRAILS = [['none', 'None'], ['ribbon', 'Ribbon'], ['rainbow', 'Rainbow'], ['spark', 'Stardust'], ['pulse', 'Pulse'], ['helix', 'Helix'], ['aurora', 'Aurora']]
export const SLIDERS = [['len', 'Length', .7, 1.5], ['wid', 'Width', .8, 1.35], ['nose', 'Cockpit size', .75, 1.35], ['span', 'Wingspan', .5, 1.8], ['chord', 'Wing depth', .6, 1.5], ['sweep', 'Wing sweep', -40, 40], ['angle', 'Wing angle', -35, 45], ['wpos', 'Wing position', -1.6, 2.2], ['eng', 'Engine size', .7, 1.6], ['tsize', 'Tail size', .5, 1.8]]
export const SWATCHES = ['#f4f1ea', '#c9ced6', '#7d8694', '#3a404c', '#14161c', '#7a1f24', '#d8322f', '#ff6a2b', '#ffab2e', '#ffd95a', '#e9dcb8', '#b58a54', '#6b4a32', '#3d5a34', '#58b368', '#a7e05f', '#1f8f86', '#34d3c0', '#8fe3ff', '#2f9bff', '#2448c8', '#1b2358', '#6a48e0', '#b18cff', '#e05ad8', '#ff5c93', '#ffb3c7', '#5a1846']

export const BASIC = { name: 'Sparrow', cockpit: 'needle', hull: 'scout', wing: 'delta', wing2: 'none', engine: 'twin', tail: 'fin', ventral: false, extras: [], c1: '#f4f1ea', c2: '#3a404c', c3: '#ff6a2b', glow: '#8fe3ff', flame: '#5ab8ff', glass: '#1a3350', finish: 'satin', pattern: 'none', pscale: 1, wear: .35, num: '07', trail: 'ribbon', s: { len: 1, wid: 1, nose: 1, span: 1, chord: 1, sweep: 0, angle: 0, wpos: 0, eng: 1, tsize: 1 } }
const D = (o, s = {}) => ({ ...BASIC, ...o, extras: o.extras || [], s: { ...BASIC.s, ...s } })
export const PRESETS = [
  D({}),
  D({ name: 'Marigold', cockpit: 'raptor', hull: 'strike', wing: 'swept', engine: 'slot', tail: 'twin', c1: '#ffab2e', c2: '#14161c', c3: '#f4f1ea', glow: '#ffd95a', flame: '#ff8a3c', finish: 'gloss', pattern: 'chevron', num: '21', trail: 'ribbon' }, { angle: 6 }),
  D({ name: 'Moonwhale', cockpit: 'manta', hull: 'organic', wing: 'crescent', engine: 'torus', tail: 'shark', c1: '#1b2358', c2: '#8fe3ff', c3: '#34d3c0', glow: '#5affe0', flame: '#48e8ff', finish: 'pearl', pattern: 'fade', num: '', trail: 'aurora' }, { span: 1.1 }),
  D({ name: 'Old Reliable', cockpit: 'hauler', hull: 'hauler', wing: 'none', engine: 'quad', tail: 'none', extras: ['dish', 'floods', 'mast', 'thrusters'], c1: '#e9dcb8', c2: '#6b4a32', c3: '#1f8f86', glow: '#ffd9a0', flame: '#ff9a4c', finish: 'matte', pattern: 'bands', wear: .9, num: '88', trail: 'none' }),
  D({ name: 'Tangerine Moon', cockpit: 'rocket', hull: 'scout', wing: 'pods', engine: 'bell', tail: 'trident', ventral: true, c1: '#d8322f', c2: '#f4f1ea', c3: '#ffd95a', glow: '#fff0c0', flame: '#ffc060', finish: 'gloss', pattern: 'checker', num: '5', trail: 'pulse' }, { len: .95, tsize: .9 }),
  D({ name: 'Visitor', cockpit: 'bubble', hull: 'saucer', wing: 'none', engine: 'spike', tail: 'halo', extras: ['radar'], c1: '#c9ced6', c2: '#6a48e0', c3: '#a7e05f', glow: '#a8ff70', flame: '#a8ff70', glass: '#0f3a2a', finish: 'chrome', num: '', trail: 'rainbow' }, { nose: .9, tsize: .8 }),
  D({ name: 'Icarus', cockpit: 'fork', hull: 'truss', wing: 'solar', engine: 'hex', tail: 'none', extras: ['dish', 'scanner'], c1: '#f4f1ea', c2: '#c9ced6', c3: '#ffab2e', glow: '#ffe0a0', flame: '#8fd0ff', finish: 'satin', num: 'IX', trail: 'spark' }, { angle: 10 }),
  D({ name: 'Nightingale', cockpit: 'raptor', hull: 'corvette', wing: 'feather', wing2: 'box', engine: 'pylons', tail: 'twin', c1: '#14161c', c2: '#3a404c', c3: '#e05ad8', glow: '#ff70e8', flame: '#d070ff', finish: 'galaxy', pattern: 'none', num: '', trail: 'helix' }, { len: .95 }),
  D({ name: 'Heliotrope', cockpit: 'hammer', hull: 'strike', wing: 'ring', engine: 'torus', tail: 'none', extras: ['ram'], c1: '#b18cff', c2: '#1b2358', c3: '#ffd95a', glow: '#ffe890', flame: '#c890ff', finish: 'holo', num: '', trail: 'rainbow' }),
]
const NAMES = ['Lark', 'Comet Eater', 'Quiet Thunder', 'Paper Lantern', 'Second Breakfast', 'Long Weekend', 'Velvet Hammer', 'Magpie', 'Slow Tuesday', 'Firefly', 'Good Omen', 'Kingfisher', 'Star Pudding', 'Wild Honey', 'Night Swim', 'Copper Fox', 'Bluebottle', 'Lucky Penny', 'Sea Glass', 'Wandering Albatross', 'Loose Change', 'Big Friendly', 'Dragonfruit', 'Afterglow', 'Thimble']
export function randomDesign(r = Math.random) {
  const p = a => a[Math.floor(r() * a.length)], k = n => p(PARTS[n])[0], rr = (a, b) => a + (b - a) * r()
  const hue = r(), hsl = (h, s, l) => '#' + new THREE.Color().setHSL((h + 1) % 1, s, l).getHexString(), light = r() < .5
  const c1 = r() < .3 ? p(['#f4f1ea', '#c9ced6', '#14161c', '#e9dcb8']) : hsl(hue, rr(.45, .85), light ? rr(.55, .7) : rr(.2, .42))
  return D({ name: p(NAMES), cockpit: k('cockpit'), hull: k('hull'), wing: r() < .1 ? 'none' : k('wing'), wing2: r() < .25 ? p(['delta', 'swept', 'box', 'crescent']) : 'none', engine: k('engine'), tail: k('tail'), ventral: r() < .2, extras: EXTRAS.map(e => e[0]).filter(() => r() < .16),
    c1, c2: r() < .5 ? p(['#14161c', '#3a404c', '#f4f1ea', '#1b2358']) : hsl(hue + rr(-.08, .08), .5, light ? .2 : .75), c3: hsl(hue + p([.33, .5, .42, .58, .12]), .9, .6), glow: hsl(r(), .9, .75), flame: hsl(r(), .95, .65), glass: hsl(r(), .5, .16),
    finish: p(Object.keys(FINISH)), pattern: r() < .35 ? 'none' : p(PATTERNS)[0], pscale: rr(.6, 1.6), wear: r() * r(), num: r() < .6 ? String(Math.floor(r() * 99) + 1).padStart(2, '0') : '', trail: p(TRAILS)[0]
  }, { len: rr(.85, 1.25), wid: rr(.9, 1.15), nose: rr(.9, 1.15), span: rr(.75, 1.4), chord: rr(.8, 1.25), sweep: rr(-18, 25), angle: rr(-12, 22), wpos: rr(-.6, .8), eng: rr(.85, 1.25), tsize: rr(.7, 1.4) })
}
export const fixDesign = d => { const o = { ...BASIC, ...d, extras: Array.isArray(d?.extras) ? d.extras.filter(e => EXTRAS.some(x => x[0] === e)) : [], s: { ...BASIC.s, ...(d?.s || {}) } }; for (const k of ['cockpit', 'hull', 'wing', 'engine', 'tail']) if (!PARTS[k].some(p => p[0] === o[k])) o[k] = BASIC[k]; if (!PARTS.wing.some(p => p[0] === o.wing2)) o.wing2 = 'none'; if (!FINISH[o.finish]) o.finish = 'satin'; for (const [k, , a, b] of SLIDERS) o.s[k] = Math.min(b, Math.max(a, +o.s[k] || 0)); return o }

// ---- loading -------------------------------------------------------------------
// Some hosts will not serve .glb files to everyone, so the same bytes may sit beside it as text (see pack-text.mjs).
export async function loadModels(url, onProgress) {
  let text = false, res = await fetch(url).catch(() => null)
  if (!res?.ok) { text = true; res = await fetch(url + '.json'); if (!res.ok) throw new Error(url + ' ' + res.status) }
  const total = +res.headers.get('content-length') || 0, reader = res.body.getReader(), chunks = []; let got = 0
  for (;;) { const { done, value } = await reader.read(); if (done) break; chunks.push(value); got += value.length; onProgress?.(text ? got * .75 : got, text ? 0 : total) }
  let buf = new Uint8Array(got), o = 0; for (const c of chunks) { buf.set(c, o); o += c.length }
  if (text) { const s = atob(JSON.parse(new TextDecoder().decode(buf)).glb); buf = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) buf[i] = s.charCodeAt(i) }
  const g = await new GLTFLoader().parseAsync(buf.buffer, ''); g.scene.updateMatrixWorld(true)
  const out = {}, v = new THREE.Vector3(), nm = new THREE.Matrix3()
  g.scene.traverse(m => {
    if (!m.isMesh) return
    let root = m; while (root.parent && root.parent !== g.scene) root = root.parent
    const e = out[root.name] ||= { name: root.name, sock: root.userData.s ? JSON.parse(root.userData.s) : {}, prims: [] }
    const P = m.geometry.attributes, n = P.position.count, pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2), col = new Uint8Array(n * 4)
    nm.getNormalMatrix(m.matrixWorld)
    for (let i = 0; i < n; i++) {
      v.fromBufferAttribute(P.position, i).applyMatrix4(m.matrixWorld).toArray(pos, i * 3)
      if (P.normal) v.fromBufferAttribute(P.normal, i).applyMatrix3(nm).normalize().toArray(nor, i * 3)
      if (P.uv) { uv[i * 2] = (P.uv.getX(i) - .5) * 32; uv[i * 2 + 1] = (P.uv.getY(i) - .5) * 32 }
      if (P.color) { col[i * 4] = P.color.getX(i) * 255; col[i * 4 + 1] = P.color.getY(i) * 255; col[i * 4 + 2] = P.color.getZ(i) * 255 } else col[i * 4] = 255
    }
    const ix = m.geometry.index
    e.prims.push({ mat: m.material.name.replace(/\.\d+$/, ''), pos, nor, uv, col, idx: ix ? Array.from(ix.array) : Array.from({ length: n }, (_, i) => i) })
    m.geometry.dispose()
  })
  return out
}

// merge placed parts into three geometries: hull (all opaque slots), lights, glass
export function mergeParts(items) {
  const sets = [[], [], []]
  for (const it of items) for (const p of it.part.prims) { const id = IDS[p.mat] ?? 3; sets[id >= 8 ? 2 : id >= 6 ? 1 : 0].push([it, p, id]) }
  const v = new THREE.Vector3(), nm = new THREE.Matrix3()
  return sets.map(set => {
    if (!set.length) return null
    let n = 0, k = 0; for (const [, p] of set) { n += p.pos.length / 3; k += p.idx.length }
    const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2), col = new Uint8Array(n * 4), idx = n > 65535 ? new Uint32Array(k) : new Uint16Array(k)
    let a = 0, b = 0
    for (const [{ m }, p, id] of set) {
      const c = p.pos.length / 3, flip = m.determinant() < 0; nm.getNormalMatrix(m)
      for (let i = 0; i < c; i++) {
        v.fromArray(p.pos, i * 3).applyMatrix4(m).toArray(pos, (a + i) * 3); v.fromArray(p.nor, i * 3).applyMatrix3(nm).normalize().toArray(nor, (a + i) * 3)
        col[(a + i) * 4] = p.col[i * 4]; col[(a + i) * 4 + 1] = p.col[i * 4 + 1]; col[(a + i) * 4 + 2] = p.col[i * 4 + 2]; col[(a + i) * 4 + 3] = id * 28
      }
      uv.set(p.uv, a * 2)
      for (let i = 0; i < p.idx.length; i += 3) { idx[b++] = a + p.idx[i]; idx[b++] = a + p.idx[i + (flip ? 2 : 1)]; idx[b++] = a + p.idx[i + (flip ? 1 : 2)] }
      a += c
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setAttribute('vc', new THREE.BufferAttribute(col, 4, true)); g.setIndex(new THREE.BufferAttribute(idx, 1))
    return g
  })
}

// ---- paint ---------------------------------------------------------------------
const PAINT_HEAD = /* glsl */`
varying vec4 vc_; varying vec3 vShip; varying vec2 vU; varying vec3 vShipN;
uniform sampler2D uHull,uDecal; uniform vec3 uC[6]; uniform vec4 uFin; uniform float uPat,uPScale,uWear,uTime,uDecalOn,uPanel; uniform vec3 uGlowC; uniform vec4 uDecalBox,uDecalW;
${NOISE}
float gId,gAO,gGap; vec3 gHull; float gSpecial; vec3 gEmit; float gPaint;
vec2 hexd(vec2 p,out vec2 id){ const vec2 s=vec2(1.,1.732); vec4 c=floor(vec4(p,p-vec2(.5,1.))/s.xyxy)+.5; vec4 h=vec4(p-c.xy*s,p-(c.zw+.5)*s); vec2 q=dot(h.xy,h.xy)<dot(h.zw,h.zw)?h.xy:h.zw; id=dot(h.xy,h.xy)<dot(h.zw,h.zw)?c.xy:c.zw+.5; q=abs(q); return vec2(max(dot(q,s*.5),q.x),0.); }
float pattern(vec3 p,vec3 n){ // 0 = base colour, 1 = accent, 2 = second colour
  float k=uPScale; float z=p.z/k, x=p.x/k, y=p.y/k; float ax=abs(p.x);
  if(uPat<.5) return 0.;
  if(uPat<1.5){ return n.y>-.3&&ax>.14*k&&ax<.36*k?1.:0.; }
  if(uPat<2.5){ float f=fract((z+ax/k*.8)*.55); float s=z*.55+ax/k*.4; return f<.28?1.:0.; }
  if(uPat<3.5){ float f=fract(z*.42); return f<.16?1.:(f<.24?2.:0.); }
  if(uPat<4.5) return p.x>0.?2.:0.;
  if(uPat<5.5){ float t=smoothstep(-3.5*k,3.5*k,p.z+gn(p*1.3)*.6); return t*2.; }
  if(uPat<6.5){ float w=gn(vec3(x*1.4,y*1.4,z*.8))*1.6; float s=sin(z*5.2+w*3.4+ax*1.8); return s>.42+.25*gn(p*3./k)?2.:0.; }
  if(uPat<7.5){ float a=fbm(p*.75/k,3), b=fbm(p*.75/k+9.,3); return a>.09?2.:(b>.13?1.:0.); }
  if(uPat<8.5){ vec3 q=floor(p*5./k)/5.; float a=fbm(q*1.1,2)+ (h13(q*5.+50.)-.5)*.16; return a>.1?2.:(a<-.17?1.:0.); }
  if(uPat<9.5){ vec2 id; vec2 h=hexd((abs(n.y)>.5?p.xz:p.yz)*2.6/k,id); float r=h13(vec3(id*2.+40.,3.)); return h.x>.46?1.:(r>.72?2.:0.); }
  if(uPat<10.5){ vec2 q=(abs(n.y)>.45?p.xz:p.yz)*3.2/k; q.x+=mod(floor(q.y),2.)*.5; vec2 f=vec2(fract(q.x)-.5,fract(q.y)); float r=length(vec2(f.x,f.y*.9)); return r>.44&&r<.54?1.:(h13(vec3(floor(q),7.))>.78?2.:0.); }
  if(uPat<11.5){ float d=fbm(p*1.6/k,4)*1.6; float s=smoothstep(1.6,-3.,p.z)*.0; return (p.z*.35+d*2.)<-.6?2.:((p.z*.35+d*2.)<-.42?1.:0.); }
  if(uPat<12.5){ vec2 q=floor((abs(n.y)>.5?p.xz:p.yz)*1.7/k); return mod(q.x+q.y,2.)<.5?2.:0.; }
  if(uPat<13.5){ float t=fract(z*.9)*2.-1.; float zig=abs(fract(z*.9)-.5)*.55; float d=abs((n.y>.4?ax:abs(p.y)+.2)/k-.42-zig); return d<.075?1.:0.; }
  vec2 q=(abs(n.y)>.5?p.xz:p.yz)*2.8/k; q.x+=mod(floor(q.y),2.)*.5; float r=length(fract(q)-.5); return r<.27?1.:0.;
}`
const PAINT_COLOR = /* glsl */`
gId=floor(vc_.a*255./28.+.5); gAO=vc_.r; gPaint=gId<2.5?1.:0.; gSpecial=gPaint>.5?uFin.w:0.; gEmit=vec3(0.);
gHull=texture2D(uHull,vU*.25).rgb; float hb=smoothstep(.02,.004,max(fwidth(vU.x),fwidth(vU.y))*.25); gGap=mix(.75,gHull.b,uPanel);
vec3 base=uC[int(gId+.5)]; vec3 N0=normalize(vShipN);
if(gId<.5){ float m=pattern(vShip,N0); base=m<1.?mix(base,m<=1.?uC[2]:base,uPat>5.4&&uPat<5.6?0.:step(.99,m)):base; if(uPat>4.6&&uPat<5.6) base=mix(uC[0],uC[1],clamp(m*.5,0.,1.)); else if(m>1.5) base=uC[1]; else if(m>.5) base=uC[2]; }
float tone=.86+.2*vc_.b; if(gPaint>.5) base*=tone*(.8+.26*gGap);
if(gId>4.5&&gId<5.5){ vec2 c=abs(fract(vU*3.)-.5); float ln=smoothstep(.47,.5,max(c.x,c.y)); vec2 c2=abs(fract(vU*vec2(3.,12.))-.5); base=mix(vec3(.012,.03,.1),vec3(.3,.33,.4),max(ln,smoothstep(.46,.5,c2.y)*.35)); }
if(uDecalOn>.5&&gId<3.5){ vec2 q=vec2(9.); if(N0.y>.6&&uDecalW.z>0.) q=vec2(abs(vShip.x)-uDecalW.x,uDecalW.y-vShip.z)/uDecalW.zw*vec2(sign(vShip.x),1.); else if(abs(N0.x)>.45) q=vec2((uDecalBox.x-vShip.z)*sign(N0.x),vShip.y-uDecalBox.y)/uDecalBox.zw; q+=.5; if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){ float a=texture2D(uDecal,q).r; base=mix(base,dot(uC[0],vec3(.3,.59,.11))>.18?vec3(.012,.013,.02):vec3(.86,.87,.9),a*.93); } }
float dirt=fbm(vShip*vec3(1.6,2.4,.7)+3.,4); float wearN=fbm(vShip*7.,3)*.8+.5; float edge=vc_.g*vc_.g*smoothstep(1.15-uWear*.65,1.32-uWear*.62,wearN+.35); float chip=smoothstep(0.,.05,wearN-1.06+uWear*.4)*smoothstep(.15,.5,uWear);
float bare=gPaint*clamp(edge+chip,0.,1.)*step(.01,uWear); base=mix(base,vec3(.42,.42,.44),bare); base*=1.-uWear*.5*smoothstep(-.1,.45,dirt)*gPaint; base*=mix(1.,.55+.45*gAO,.5+.5*uWear);
if(gSpecial>3.5&&gSpecial<4.5){ vec2 q=vU*14.; float a=step(.5,fract((q.x+q.y)*.5)); base*=mix(.5,1.15,a); }
if(gSpecial>5.5&&gSpecial<6.5){ vec3 q=vShip*.8+vec3(0.,0.,uTime*.05); vec3 w=fbm3(q,3); float f=fbm(q*1.5+w*1.6,5); vec3 g1=mix(base*.12,uC[2],smoothstep(-.05,.5,f)); g1=mix(g1,uGlowC,smoothstep(.15,.6,w.y)*.7); vec3 c=floor(vShip*26.), h=h33(c); float st=step(.965,h.x)*exp(-dot(fract(vShip*26.)-.5,fract(vShip*26.)-.5)*22.)*(.5+.5*sin(uTime*2.+h.y*40.)); gEmit=(g1*.42+st*6.)*(1.-bare); base*=.12; }
if(gSpecial>6.5&&gSpecial<7.5){ vec3 q=vShip*1.5; vec3 w=worley(q+fbm3(q,2)*.35); float cr=smoothstep(.16,0.,w.y-w.x); gEmit=uGlowC*cr*cr*(3.+1.5*sin(uTime*1.3+w.z*20.))*(1.-bare); base*=.35; }
if(gSpecial>7.5){ vec2 q=(abs(N0.y)>.5?vShip.xz:vShip.yz)*3.; vec2 i=floor(q),f=fract(q)-.5; float h=h13(vec3(i,9.)); if(h>.5) f.x=-f.x; float d=abs(abs(f.x+f.y)-.5); float ln=smoothstep(.06,.02,d); float nd=smoothstep(.14,.1,length(f))*step(.7,h); float pul=pow(.5+.5*sin(uTime*2.-vShip.z*1.8+h*3.),6.); gEmit=uGlowC*(ln*(.25+2.6*pul)+nd*1.4)*(1.-bare); }
diffuseColor.rgb=base;`

export function paintMaterial(tex) {
  const uniforms = { uHull: u(tex.hull), uDecal: u(null), uC: u([0, 1, 2, 3, 4, 5].map(() => new THREE.Color())), uFin: u(new THREE.Vector4(.4, .1, .5, 0)), uPat: u(0), uPScale: u(1), uWear: u(.3), uTime: u(0), uDecalOn: u(0), uPanel: u(1), uGlowC: u(new THREE.Color()), uDecalBox: u(new THREE.Vector4(0, 0, 1.6, .7)), uDecalW: u(new THREE.Vector4()) }
  const m = new THREE.MeshPhysicalMaterial({ clearcoat: 1, clearcoatRoughness: .08, iridescence: 1, iridescenceIOR: 1.9 })
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, uniforms)
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 vc; varying vec4 vc_; varying vec3 vShip; varying vec2 vU; varying vec3 vShipN;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvc_=vc; vShip=position; vU=uv; vShipN=normal;')
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + PAINT_HEAD)
      .replace('#include <color_fragment>', PAINT_COLOR)
      .replace('#include <roughnessmap_fragment>', `float roughnessFactor=gPaint>.5?uFin.x:(gId<3.5?.38:gId<4.5?.62:.16); roughnessFactor=mix(roughnessFactor,.5,bare); roughnessFactor=clamp(roughnessFactor+(gHull.b-.7)*.16*uPanel+dirt*.12*uWear,.05,1.); if(gSpecial>1.5&&gSpecial<2.5) roughnessFactor=clamp(roughnessFactor+gn(vec3(vU.x*90.,vU.y*2.5,1.))*.22,.12,.8);`)
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor=gPaint>.5?uFin.y:(gId<3.5?.9:gId<4.5?.5:.55); metalnessFactor=mix(metalnessFactor,1.,bare);')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        { vec2 hn=(gHull.rg*2.-1.)*uPanel*(gId<4.5?1.:0.)*1.15; vec3 dp1=dFdx(vViewPosition), dp2=dFdy(vViewPosition); vec2 du1=dFdx(vU), du2=dFdy(vU); vec3 p2=cross(dp2,normal), p1=cross(normal,dp1); vec3 T=p2*du1.x+p1*du2.x, B=p2*du1.y+p1*du2.y; float im=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-12)); vec3 nn=normal-(T*hn.x+B*hn.y)*im;
          if(gSpecial>.5&&gSpecial<1.5) nn+=(h33(vShip*90.)-.5)*.16*smoothstep(.02,.002,fwidth(vShip.z)); if(gSpecial>2.5&&gSpecial<3.5) nn+=(h33(vShip*120.)-.5)*.05; normal=normalize(nn); }`)
      .replace('#include <lights_physical_fragment>', `#include <lights_physical_fragment>
        material.clearcoat=gPaint*uFin.z*(1.-bare); float ir=(gSpecial>2.5&&gSpecial<3.5)?.75:((gSpecial>4.5&&gSpecial<5.5)?1.:0.);
        #ifdef USE_IRIDESCENCE
          material.iridescence=ir;
        #endif
        if(ir>.9){ float f=1.-abs(dot(normal,geometryViewDir)); vec3 rb=.5+.5*cos(6.283*(f*1.5+vShip.z*.09+vShip.y*.12+vec3(0.,.33,.67))); material.specularColor=mix(material.specularColor,rb,.8); material.diffuseColor=mix(material.diffuseColor,rb*.25,.5); }
        else if(ir>.5){ float f=1.-abs(dot(normal,geometryViewDir)); material.specularColor=mix(material.specularColor,uC[2]*1.2,f*f*.8); material.diffuseColor=mix(material.diffuseColor,uC[1],f*.55); }`)
      .replace('#include <aomap_fragment>', '#include <aomap_fragment>\nreflectedLight.indirectDiffuse*=gAO; reflectedLight.indirectSpecular*=mix(gAO*gAO,1.,.12); reflectedLight.directDiffuse*=.5+.5*gAO;')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=gEmit;')
  }
  // geometryViewDir is declared by lights_fragment_begin, which runs after lights_physical_fragment
  const f = m.onBeforeCompile; m.onBeforeCompile = s => { f(s); s.fragmentShader = s.fragmentShader.replaceAll('geometryViewDir))); vec3 rb', 'normalize(vViewPosition)))); vec3 rb').replace('dot(normal,geometryViewDir)); vec3 rb', 'dot(normal,normalize(vViewPosition))); vec3 rb').replace('dot(normal,geometryViewDir)); material', 'dot(normal,normalize(vViewPosition))); material') }
  m.customProgramCacheKey = () => 'paint'
  m.userData.u = uniforms
  return m
}
const LIGHT_V = 'attribute vec4 vc; varying vec4 vv; varying vec3 vN2; void main(){ vv=vc; vec4 p=modelViewMatrix*vec4(position,1.); vN2=normalize(normalMatrix*normal); gl_Position=projectionMatrix*p; }'
export function lightMaterial() {
  return new THREE.ShaderMaterial({ uniforms: { uGlow: u(new THREE.Color()), uFlame: u(new THREE.Color()), uPower: u(1), uTime: u(0), uK: u(3) }, vertexShader: LIGHT_V,
    fragmentShader: 'varying vec4 vv; varying vec3 vN2; uniform vec3 uGlow,uFlame; uniform float uPower,uTime,uK; void main(){ float id=floor(vv.a*255./28.+.5); vec3 c=id<6.5?uGlow*uK*(.8+.4*vv.b):uFlame*(1.2+9.*uPower)+vec3(uPower*uPower*4.); gl_FragColor=vec4(c,1.); }' })
}
export function glassMaterial() {
  const m = new THREE.MeshPhysicalMaterial({ color: '#1a3350', roughness: .04, metalness: 0, transparent: true, opacity: .8, clearcoat: 1, clearcoatRoughness: .02, specularIntensity: 1 })
  m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', 'float fr=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.5); diffuseColor.a=clamp(mix(.5,.97,fr)+dot(outgoingLight,vec3(.35)),0.,1.); outgoingLight/=max(diffuseColor.a,.4);\n#include <opaque_fragment>') }
  m.customProgramCacheKey = () => 'glass'
  return m
}

// ---- exhaust --------------------------------------------------------------------
const PLUME_V = /* glsl */`attribute vec4 noz; varying vec2 q; varying float vF; uniform float uLen; void main(){
  vec4 a=modelViewMatrix*vec4(noz.xyz,1.), b=modelViewMatrix*vec4(noz.xyz+vec3(0.,0.,1.),1.); vec3 ax=normalize(b.xyz-a.xyz), v=normalize(a.xyz); vec3 s=cross(ax,v); float l=length(s); vF=l; s=l>.05?s/l:vec3(1.,0.,0.); 
  float R=noz.w; q=position.xy; vec3 p; 
  if(position.z<.5){ float L=R*uLen; p=a.xyz+ax*(q.x*.5+.5)*L+s*q.y*R*2.1; } else { p=a.xyz+vec3(q*R*5.5,R*.6); q+=10.; }
  gl_Position=projectionMatrix*vec4(p,1.); }`
const PLUME_F = /* glsl */`varying vec2 q; varying float vF; uniform vec3 uCol; uniform float uPower,uTime,uBoost; ${NOISE}
void main(){ vec3 c; if(q.x<5.){ float x=q.x*.5+.5, y=abs(q.y); float n=gn(vec3(x*7.-uTime*13.,q.y*3.,uTime*3.)); float w=mix(.44,.16+.2*uBoost,pow(x,.6))*(1.+n*.16); float core=exp(-pow(y/(w*.36+.001),2.)*1.4), sh=exp(-pow(y/w,2.)*1.5); float fall=pow(max(1.-x,0.),1.5); float d=pow(.5+.5*cos(x*34.),3.)*exp(-x*4.5)*core; 
    c=uCol*sh*fall*(1.1+n*.6)+mix(uCol,vec3(1.),.75)*core*pow(fall,2.)*2.6+vec3(1.)*d*1.6; c*=smoothstep(.0,.03,x)*uPower*smoothstep(.02,.35,vF)*1.6; }
  else { vec2 p=q-10.; float r=length(p); c=(uCol*exp(-r*r*7.)*.5+vec3(1.)*exp(-r*r*60.)*1.2)*uPower*smoothstep(1.,.6,r); }
  gl_FragColor=vec4(c,1.); }`

class Trail { // ribbons left in the world behind the wing tips
  constructor() {
    this.N = 56; this.K = 2; const n = this.N * 2 * this.K
    this.pos = new Float32Array(n * 3); this.dir = new Float32Array(n * 3); const q = new Float32Array(n * 3), idx = []
    for (let k = 0; k < this.K; k++) for (let i = 0; i < this.N; i++) for (let s = 0; s < 2; s++) { const j = (k * this.N + i) * 2 + s; q.set([i / (this.N - 1), s * 2 - 1, k], j * 3); if (i < this.N - 1 && !s) { idx.push(j, j + 1, j + 2, j + 1, j + 3, j + 2) } }
    const g = this.g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('dir', new THREE.BufferAttribute(this.dir, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('q', new THREE.BufferAttribute(q, 3)); g.setIndex(idx)
    this.mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uCol: u(new THREE.Color()), uCol2: u(new THREE.Color()), uStyle: u(1), uTime: u(0), uA: u(1), uW: u(.12) },
      vertexShader: 'attribute vec3 dir,q; varying vec3 vq; uniform float uW,uStyle,uTime; void main(){ vq=q; vec3 P=position; if(uStyle>4.5&&uStyle<5.5){ vec3 a=normalize(cross(dir,vec3(.1,1.,.2))), b=cross(a,normalize(dir)); float t=q.x*26.-uTime*7.+q.z*3.1416; P+=(a*cos(t)+b*sin(t))*.55*smoothstep(0.,.2,q.x); } vec4 p=modelViewMatrix*vec4(P,1.); vec3 d=mat3(modelViewMatrix)*dir; vec3 s=normalize(cross(d,p.xyz)+1e-5); float w=uW*1.5*smoothstep(2.,26.,-p.z)*(uStyle>5.5?9.*(.2+q.x):uStyle>2.5&&uStyle<3.5?4.:1.); p.xyz+=s*q.y*w; gl_Position=projectionMatrix*p; }',
      fragmentShader: `varying vec3 vq; uniform vec3 uCol,uCol2; uniform float uStyle,uTime,uA; ${NOISE} void main(){ float x=vq.x,y=abs(vq.y); float f=pow(1.-x,2.2)*smoothstep(0.,.03,x); vec3 c=uCol*(exp(-y*y*30.)*.7+exp(-y*y*5.)*.28);
        if(uStyle>1.5&&uStyle<2.5) c=(.5+.5*cos(6.283*(vq.y*.42+vec3(0.,.33,.67)+.1)))*smoothstep(1.,.7,y)*1.5;
        else if(uStyle>2.5&&uStyle<3.5){ vec3 g=vec3(x*46.-uTime*1.5,vq.y*3.,vq.z*9.); vec3 h=h33(floor(g)); vec2 o=fract(g.xy)-.5-(h.xy-.5)*.6; c=mix(uCol,uCol2,h.z)*exp(-dot(o,o)*40.)*step(.55,h.z)*9.*(.5+.5*sin(uTime*9.+h.x*50.)); }
        else if(uStyle>3.5&&uStyle<4.5) c*=.25+3.*pow(.5+.5*sin(x*60.-uTime*16.),8.);
        else if(uStyle>5.5){ float n=gn(vec3(x*9.-uTime*1.2,vq.z*7.,uTime*.4)); c=mix(uCol,uCol2,.5+.5*sin(x*8.+n*2.))*smoothstep(1.,.0,abs(vq.y+n*.7))*(.6+.5*gn(vec3(x*60.,3.,uTime)))*.55; }
        gl_FragColor=vec4(c*f*uA,1.); }` })
    this.mesh = new THREE.Mesh(g, this.mat); this.mesh.frustumCulled = false; this.hist = []; this.t = 0
  }
  reset() { this.hist.length = 0 }
  update(dt, tips, origin) {
    this.t += dt; const h = this.hist
    if (!h.length || this.t > .022) { this.t = 0; h.unshift(tips.map(t => t.clone())); if (h.length > this.N) h.pop() } else h[0] = tips.map(t => t.clone())
    const d = new THREE.Vector3()
    for (let k = 0; k < this.K; k++) for (let i = 0; i < this.N; i++) {
      const a = h[Math.min(i, h.length - 1)][k], b = h[Math.min(i + 1, h.length - 1)][k], c = h[Math.max(0, Math.min(i, h.length - 1) - 1)][k]; d.subVectors(c, b)
      for (let s = 0; s < 2; s++) { const j = ((k * this.N + i) * 2 + s) * 3; this.pos[j] = a.x - origin.x; this.pos[j + 1] = a.y - origin.y; this.pos[j + 2] = a.z - origin.z; this.dir[j] = d.x; this.dir[j + 1] = d.y; this.dir[j + 2] = d.z }
    }
    this.g.attributes.position.needsUpdate = this.g.attributes.dir.needsUpdate = true; this.mesh.position.copy(origin)
  }
}

// ---- a whole ship ----------------------------------------------------------------
const b2t = (x, y, z) => new THREE.Vector3(x, z, -y) // Blender axes to game axes
export class Ship {
  constructor(parts, tex, { trail = true } = {}) {
    this.parts = parts; this.group = new THREE.Group(); this.paint = paintMaterial(tex); this.lights = lightMaterial(); this.glass = glassMaterial()
    this.hull = new THREE.Mesh(undefined, this.paint); this.lamps = new THREE.Mesh(undefined, this.lights); this.canopy = new THREE.Mesh(undefined, this.glass)
    this.hull.castShadow = this.hull.receiveShadow = true; this.canopy.castShadow = true
    this.plumeMat = new THREE.ShaderMaterial({ vertexShader: PLUME_V, fragmentShader: PLUME_F, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { uCol: u(new THREE.Color()), uPower: u(.5), uTime: u(0), uLen: u(6), uBoost: u(0) } })
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0, -1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1], 3)); g.setIndex([0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7]); this.plumeGeo = g
    this.plume = new THREE.Mesh(g, this.plumeMat); this.plume.frustumCulled = false; this.plume.renderOrder = 20; this.canopy.renderOrder = 10
    this.group.add(this.hull, this.lamps, this.canopy, this.plume)
    if (trail) { this.trail = new Trail(); this.trail.mesh.renderOrder = 19 }
    this.tips = [new THREE.Vector3(), new THREE.Vector3()]; this.power = .4; this.boost = 0
  }
  build(d) {
    this.design = d; const P = this.parts, S = d.s, items = [], noz = [], M = () => new THREE.Matrix4()
    const put = (name, m, k = 1) => { const p = P[name]; if (!p) return null; items.push({ part: p, m }); for (const n of p.sock.noz || []) { const v = b2t(n[0], n[1], n[2]).applyMatrix4(m); noz.push([v.x, v.y, v.z, n[3] * k]) } return p.sock }
    const hull = P['hull_' + d.hull], hs = hull.sock, W = S.wid, L = S.len
    put('hull_' + d.hull, M().makeScale(W, W, L))
    const H = v => new THREE.Vector3(v.x * W, v.y * W, v.z * L)
    const nose = put('cockpit_' + d.cockpit, M().makeTranslation(0, 0, -hs.f * L).scale(new THREE.Vector3(W, W, W * S.nose)))
    put('engine_' + d.engine, M().makeTranslation(0, 0, -hs.r * L).scale(new THREE.Vector3(W * S.eng, W * S.eng, W * S.eng)), W * S.eng)
    this.tips[0].set(1.6 * W, 0, -hs.r * L)
    const wing = (id, k, dz, ang) => {
      if (id === 'none') return; const abs = P['wing_' + id].sock.abs, a = H(b2t(...hs.wing)); if (abs) a.set(1.3 * k * W, 0, a.z)
      const sh = M().set(1, 0, 0, 0, 0, 1, 0, 0, abs ? 0 : Math.tan(S.sweep * Math.PI / 180), 0, 1, 0, 0, 0, 0, 1)
      const m = M().makeTranslation(a.x * (abs ? 1 : .98), a.y, a.z - dz).multiply(M().makeRotationZ(abs ? 0 : ang * Math.PI / 180)).multiply(sh).multiply(M().makeScale(k * (abs ? W : S.span), k * (abs ? W : 1), k * S.chord))
      put('wing_' + id, m, k); put('wing_' + id, M().makeScale(-1, 1, 1).multiply(m), k)
      // find the tip for the trail
      if (k > .9) { let best = -1; const v = new THREE.Vector3(); for (const p of P['wing_' + id].prims) for (let i = 0; i < p.pos.length; i += 9) { v.fromArray(p.pos, i).applyMatrix4(m); if (v.x > best) { best = v.x; this.tips[0].copy(v) } }
        // room for the number on top of the wing
        if (['delta', 'swept', 'xfoil', 'box'].includes(id)) { const cx = a.x + (best - a.x) * .4; let lo = 1e9, hi = -1e9; for (const p of P['wing_' + id].prims) for (let i = 0; i < p.pos.length; i += 3) { v.fromArray(p.pos, i).applyMatrix4(m); if (Math.abs(v.x - cx) < .45) { lo = Math.min(lo, v.z); hi = Math.max(hi, v.z) } } if (hi > lo) { const h = Math.min(.95, (hi - lo) * .5, (best - a.x) * .3); this.wingNo.set(cx, (lo + hi) / 2, h * 2.286, h) } } }
    }
    this.wingNo = new THREE.Vector4(); wing(d.wing, 1, S.wpos, S.angle); wing(d.wing2, .52, S.wpos + (hs.f + hs.wing[1] * -1) * L * .62 + .4, S.angle * .5 + 4)
    this.tips[1].copy(this.tips[0]); this.tips[1].x *= -1
    if (d.tail !== 'none') { const t = H(b2t(0, ...hs.tail)); put('tail_' + d.tail, M().makeTranslation(0, t.y - .02, t.z).scale(new THREE.Vector3(1, S.tsize, S.tsize))); if (d.ventral) { const b = H(b2t(0, hs.tail[0], hs.belly[1])); put('tail_' + d.tail, M().makeTranslation(0, b.y + .02, b.z).scale(new THREE.Vector3(1, -S.tsize * .8, S.tsize * .8))) } }
    for (const e of d.extras) {
      const p = P['extra_' + e]; if (!p) continue; const s = p.sock, dy = -(s.dy || 0) * L
      if (s.at === 'top') { const t = H(b2t(0, ...hs.top)); put('extra_' + e, M().makeTranslation(0, t.y - .03, t.z + dy)) }
      if (s.at === 'belly') { const t = H(b2t(0, ...hs.belly)); put('extra_' + e, M().makeTranslation(0, t.y + .03, t.z + dy)) }
      if (s.at === 'side') { const t = H(b2t(...hs.side)); const m = M().makeTranslation(t.x - .05, t.y, t.z + dy); put('extra_' + e, m); put('extra_' + e, M().makeScale(-1, 1, 1).multiply(m)) }
      if (s.at === 'front') put('extra_' + e, M().makeTranslation(0, 0, -hs.f * L).scale(new THREE.Vector3(W, W, 1)))
      if (s.at === 'nose') put('extra_' + e, M().makeTranslation(0, .06, -hs.f * L - nose.len * W * S.nose - .1))
    }
    const G = mergeParts(items);[this.hull, this.lamps, this.canopy].forEach((m, i) => { m.geometry?.dispose(); m.geometry = G[i] || new THREE.BufferGeometry(); m.visible = !!G[i] })
    this.plumeGeo.setAttribute('noz', new THREE.InstancedBufferAttribute(new Float32Array(noz.flat()), 4)); this.plumeGeo.instanceCount = noz.length; this.noz = noz
    this.hull.geometry.computeBoundingBox(); const b = this.box = this.hull.geometry.boundingBox; if (this.lamps.visible) { this.lamps.geometry.computeBoundingBox(); b.union(this.lamps.geometry.boundingBox) } if (this.canopy.visible) { this.canopy.geometry.computeBoundingBox(); b.union(this.canopy.geometry.boundingBox) }
    this.size = b.getSize(new THREE.Vector3()); this.radius = this.size.length() / 2; this.center = b.getCenter(new THREE.Vector3())
    this.decalZ = -hs.f * L + (d.hull === 'hauler' ? 1.75 * L : 1.05 * W); this.recolor(d); return this
  }
  recolor(d) {
    this.design = d; const U = this.paint.userData.u, C = U.uC.value, f = FINISH[d.finish]
    C[0].set(d.c1); C[1].set(d.c2); C[2].set(d.c3); C[3].set('#8a8f98'); C[4].set('#16181d'); C[5].set('#0a1a48'); U.uGlowC.value.set(d.glow)
    U.uFin.value.set(f[1], f[2], f[3], f[4]); U.uPat.value = PATTERNS.findIndex(p => p[0] === d.pattern); U.uPScale.value = d.pscale; U.uWear.value = d.wear
    this.lights.uniforms.uGlow.value.set(d.glow); this.lights.uniforms.uFlame.value.set(d.flame); this.plumeMat.uniforms.uCol.value.set(d.flame)
    this.glass.color.set(d.glass)
    if (this.trail) { const i = TRAILS.findIndex(t => t[0] === d.trail); this.trail.mat.uniforms.uStyle.value = i; this.trail.mesh.visible = i > 0; this.trail.mat.uniforms.uCol.value.set(d.flame); this.trail.mat.uniforms.uCol2.value.set(d.glow) }
    const num = String(d.num || '').slice(0, 6); U.uDecalOn.value = num ? 1 : 0
    if (num && num !== this._num) {
      this._num = num; const c = document.createElement('canvas'); c.width = 512; c.height = 224; const x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, 512, 224); x.fillStyle = '#fff'; x.font = '700 200px "Saira", "Arial Narrow", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; const w = x.measureText(num).width; x.setTransform(Math.min(1, 480 / w), 0, 0, 1, 256, 124); x.fillText(num, 0, 0)
      U.uDecal.value?.dispose(); const t = new THREE.CanvasTexture(c); t.anisotropy = 4; U.uDecal.value = t
    }
    U.uDecalBox.value.set(this.decalZ, d.hull === 'hauler' ? .66 * d.s.wid : .1, 1.37 * d.s.wid, .6 * d.s.wid); U.uDecalW.value.copy(this.wingNo)
  }
  update(dt, time, power, boost) {
    const k = 1 - Math.exp(-dt * 6); this.power += (power - this.power) * k; this.boost += (boost - this.boost) * k
    const f = .94 + .06 * Math.sin(time * 37) * Math.sin(time * 23)
    this.paint.userData.u.uTime.value = time; this.lights.uniforms.uTime.value = time; this.lights.uniforms.uPower.value = this.power * f
    const q = this.plumeMat.uniforms; q.uTime.value = time % 100; q.uPower.value = (.25 + this.power * 1.1 + this.boost * .9) * f; q.uLen.value = 1.5 + this.power * 9 + this.boost * 16; q.uBoost.value = this.boost
    if (this.trail) { this.trail.mat.uniforms.uTime.value = time % 100 }
  }
  trailUpdate(dt, speed) { if (!this.trail?.mesh.visible) return; this.group.updateMatrixWorld(); this.trail.mat.uniforms.uA.value = Math.min(1, speed / 60); this.trail.update(dt, this.tips.map(t => t.clone().applyMatrix4(this.group.matrixWorld)), this.group.position) }
  dispose() { for (const m of [this.hull, this.lamps, this.canopy]) { m.geometry.dispose(); m.material.dispose() } this.plumeGeo.dispose(); this.plumeMat.dispose(); this.group.removeFromParent() }
}
