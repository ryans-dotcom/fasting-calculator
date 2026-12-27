// The courts: walls, floor, lights, whatever is outside the glass, and the people watching.
import * as T from 'three'
import { W, L, H, SHORT, SERVICE } from './physics.js'
import { BUMPERS } from './match.js'
import { makeCrowd, sparkles, dust, Ticker } from './crowd.js'

const { sin, cos, PI, random, floor, max, min } = Math
export const COURTS = {
  gym: { name: 'Rec Center Court 2', wall: 'plaster', a: '#e9e2d0', b: '#2f6f9f', c: '#d9432f', side: 'solid', wood: ['#d9a05c', '#c98f4c', '#e2ae6c'], zone: '#2f6f9f', line: '#c8321f', ceil: '#cfc8b8', key: '#fff1d8', keyI: 2.5, sky: '#dfe8ff', ground: '#c29a6a', hemi: 1.35, pts: 7, fog: '#2a2621', crowd: 26, ball: '#1f6bff', trim: '#d9432f', music: 'gym' },
  club: { name: 'Downtown Athletic', wall: 'club', a: '#20355f', b: '#16264a', c: '#ff5a5f', side: 'solid', wood: ['#b97f49', '#a86f3d', '#c58d57'], zone: '#d8434a', line: '#ffffff', ceil: '#141c33', key: '#ffe9d2', keyI: 2.3, sky: '#8fb0ff', ground: '#8a5a3c', hemi: 1.1, pts: 10, fog: '#0c1222', crowd: 60, ball: '#ffd21f', trim: '#ff5a5f', strip: 1, music: 'club' },
  castle: { name: 'The Crypt', wall: 'stone', a: '#59566e', b: '#38354a', c: '#8c1428', side: 'solid', wood: ['#5a3b2e', '#4c3026', '#664536'], zone: '#7a1226', line: '#d9c08a', ceil: '#1d1a28', key: '#c8d0ff', keyI: 1.7, sky: '#8a8fd0', ground: '#4a2a28', hemi: 0.95, pts: 12, ptc: '#ff9a4a', fog: '#120f1c', crowd: 40, ghosts: 1, ball: '#9dff3a', trim: '#c9a24a', torches: 1, music: 'castle' },
  lab: { name: 'Test Chamber 9', wall: 'lab', a: '#dfe6ec', b: '#b9c4cf', c: '#ff5a36', side: 'glass', wood: ['#8d99a6', '#83909d', '#97a3b0'], zone: '#ff5a36', line: '#1c232b', ceil: '#c9d2da', key: '#f2f8ff', keyI: 2.3, sky: '#e4f2ff', ground: '#8794a1', hemi: 1.25, pts: 7, fog: '#1a222b', crowd: 0, racks: 1, ball: '#ff4a1c', trim: '#ff5a36', strip: 1, stripC: '#59d8ff', music: 'lab' },
  arena: { name: 'The Glass House', wall: 'glassy', a: '#123c46', b: '#0d2c36', c: '#f0c040', side: 'glass', wood: ['#cf9457', '#bf8447', '#dba468'], zone: '#137a6a', line: '#ffffff', ceil: '#0b1a20', key: '#fff4dd', keyI: 2.7, sky: '#9fe0e0', ground: '#8f6a48', hemi: 0.95, pts: 10, fog: '#06161b', crowd: 420, ball: '#ffe21f', trim: '#f0c040', strip: 1, beams: 1, music: 'arena' },
  throne: { name: 'The Summit', wall: 'marble', a: '#22183c', b: '#160f2a', c: '#f0b429', side: 'glass', wood: ['#3c2a52', '#33234a', '#46325e'], zone: '#f0b429', line: '#ffd978', ceil: '#0e0a1c', key: '#ffe7b8', keyI: 2.8, sky: '#b49cff', ground: '#6a4a40', hemi: 0.95, pts: 14, ptc: '#ffcf7a', fog: '#0a0716', crowd: 480, ball: '#4dfcff', trim: '#f0b429', strip: 1, beams: 1, music: 'throne' },
  void: { name: 'Behind You', wall: 'grid', a: '#070a14', b: '#0a1020', c: '#4be3ff', side: 'glass', wood: ['#0c1120', '#0a0f1c', '#0e1424'], zone: '#123a4a', line: '#4be3ff', ceil: '#05070e', key: '#bfefff', keyI: 1.9, sky: '#5fb8d8', ground: '#101a2a', hemi: 0.9, pts: 9, ptc: '#4be3ff', fog: '#03050a', crowd: 0, stars: 1, ball: '#ffffff', trim: '#4be3ff', strip: 1, music: 'throne' },
}

const TICKER = "WOBBLE BOARD CO.     DAD'S KNEE BRACES     BONK! ENERGY     SOCKS BY GARY"
const canvas = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t }
const speckle = (x, w, h, n, a) => { for (let i = 0; i < n; i++) { x.fillStyle = random() < 0.5 ? `rgba(0,0,0,${random() * a})` : `rgba(255,255,255,${random() * a})`; x.fillRect(random() * w, random() * h, 1 + random() * 3, 1 + random() * 2) } }
const scuffs = (x, w, h, n) => { for (let i = 0; i < n; i++) { x.strokeStyle = `rgba(20,20,40,${0.03 + random() * 0.07})`; x.lineWidth = 1 + random() * 3; x.beginPath(); const a = random() * w, b = h * (0.35 + random() * 0.65); x.moveTo(a, b); x.quadraticCurveTo(a + random() * 40 - 20, b + random() * 12, a + random() * 90 - 45, b + random() * 20 - 10); x.stroke() } }

/** Paints one wall. kind is 'front' or 'side'. */
function wallArt(c, kind) {
  const side = kind === 'side', w = side ? 1400 : 1024, h = side ? 640 : 936, m = side ? w / L : w / W
  return canvas(w, h, (x) => {
    const f = (y) => h - y * m
    x.fillStyle = c.a; x.fillRect(0, 0, w, h)
    const grad = x.createLinearGradient(0, 0, 0, h); grad.addColorStop(0, 'rgba(255,255,255,.10)'); grad.addColorStop(0.5, 'rgba(255,255,255,0)'); grad.addColorStop(1, 'rgba(0,0,0,.16)')
    x.textAlign = 'center'
    if (c.wall === 'plaster') {
      x.fillStyle = c.b; x.fillRect(0, f(1.0), w, h); x.fillStyle = c.c; x.fillRect(0, f(1.13), w, m * 0.1)
      if (!side) { x.save(); x.globalAlpha = 0.16; x.fillStyle = c.b; x.font = `${m * 1.5}px Anton`; x.fillText('EASTSIDE', w / 2, f(3.35)); x.font = `${m * 0.62}px Anton`; x.fillText('REC CENTER   EST. 1974', w / 2, f(2.5)); x.restore() }
      for (let i = 1; i < (side ? 6 : 3); i++) { x.fillStyle = 'rgba(0,0,0,.07)'; x.fillRect(i * w / (side ? 6 : 3), 0, 2, h) }
      if (side) {
        ;['CITY CHAMPS 1981', 'MIXED DOUBLES', 'MOST IMPROVED 1994', 'BEST SOCKS 2003'].forEach((t, i) => { const a = w * (0.16 + i * 0.19), b = f(5.7), q = m * 0.62; x.fillStyle = i % 2 ? c.b : c.c; x.beginPath(); x.moveTo(a - q, b); x.lineTo(a + q, b); x.lineTo(a, b + m * 2); x.fill(); x.fillStyle = 'rgba(255,255,255,.85)'; x.fillRect(a - q, b, q * 2, m * 0.07); x.font = `${m * 0.27}px Anton`; t.split(/ (?=\d|\w+$)/).forEach((l, k) => x.fillText(l, a, b + m * (0.42 + k * 0.3), q * (1.5 - k * 0.45))) })
        // late sun through the high windows
        x.save(); x.globalCompositeOperation = 'soft-light'; x.filter = 'blur(5px)'; for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { const a = w * (0.34 + i * 0.2) + j * m * 0.42, b = f(3.7 - j * 1.05); x.fillStyle = 'rgba(255,214,140,.95)'; x.beginPath(); x.moveTo(a, b); x.lineTo(a + m * 1.05, b); x.lineTo(a + m * 1.42, b + m * 0.95); x.lineTo(a + m * 0.37, b + m * 0.95); x.fill() } x.restore()
      }
      scuffs(x, w, h, side ? 60 : 130)
    } else if (c.wall === 'club') {
      for (let i = 0; i < (side ? 14 : 7); i++) for (let j = 0; j < 7; j++) { x.fillStyle = (i + j) % 2 ? 'rgba(255,255,255,.022)' : 'rgba(0,0,0,.05)'; x.fillRect(i * m, j * m, m - 2, m - 2) }
      if (!side) { x.save(); x.translate(w / 2, f(3.4)); x.globalAlpha = 0.3; x.strokeStyle = c.c; x.lineWidth = 9; for (const r of [1.5, 1.32]) { x.beginPath(); x.arc(0, 0, r * m, 0, 7); x.stroke() } x.fillStyle = c.c; x.font = `${m * 1.35}px Anton`; x.fillText('DAC', 0, m * 0.55); x.restore() } else { x.save(); x.globalAlpha = 0.24; x.fillStyle = c.c; x.beginPath(); x.moveTo(0, f(0.6)); x.lineTo(w, f(2.6)); x.lineTo(w, f(3.1)); x.lineTo(0, f(1.1)); x.fill(); x.restore() }
      scuffs(x, w, h, 40)
    } else if (c.wall === 'stone') {
      x.fillStyle = '#2a2838'; x.fillRect(0, 0, w, h)
      const bh = m * 0.52
      for (let j = 0; j * bh < h; j++) for (let a = -(j % 2) * m * 0.45, i = 0; a < w; i++) { const bw = m * (0.75 + ((i * 7 + j * 13) % 5) * 0.09), v = 72 + ((i * 31 + j * 17) % 7) * 6; x.fillStyle = `rgb(${v},${v - 3},${v + 20})`; x.beginPath(); x.roundRect(a + 2, j * bh + 2, bw - 4, bh - 4, 7); x.fill(); x.fillStyle = 'rgba(255,255,255,.07)'; x.fillRect(a + 6, j * bh + 4, bw - 12, 3); a += bw }
      if (!side) { x.save(); x.globalAlpha = 0.55; x.fillStyle = c.c; for (const s of [-1, 1]) { x.beginPath(); const a = w / 2 + s * m * 2.3; x.moveTo(a - m * 0.5, 0); x.lineTo(a + m * 0.5, 0); x.lineTo(a + m * 0.5, f(2.6)); x.lineTo(a, f(2.1)); x.lineTo(a - m * 0.5, f(2.6)); x.fill() } x.restore(); x.save(); x.translate(w / 2, f(4.1)); for (let i = 0; i < 12; i++) { x.fillStyle = ['#6a1a3a', '#8a3a1a', '#3a2a6a'][i % 3]; x.globalAlpha = 0.6; x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, m * 1.05, i * PI / 6 + 0.03, (i + 1) * PI / 6 - 0.03); x.fill() } x.globalAlpha = 0.9; x.fillStyle = '#201c2c'; x.beginPath(); x.arc(0, 0, m * 0.28, 0, 7); x.fill(); x.restore() }
      speckle(x, w, h, 5000, 0.12)
    } else if (c.wall === 'lab') {
      for (let i = 0; i < (side ? 10 : 5); i++) for (let j = 0; j < 5; j++) { const a = i * m * 1.4, b = j * m * 1.32; x.fillStyle = (i * 3 + j) % 4 ? c.a : '#d3dbe2'; x.fillRect(a, b, m * 1.4, m * 1.32); x.strokeStyle = 'rgba(40,60,80,.3)'; x.lineWidth = 3; x.strokeRect(a, b, m * 1.4, m * 1.32); x.fillStyle = 'rgba(40,60,80,.35)'; for (const [p, q] of [[0.1, 0.1], [1.3, 0.1], [0.1, 1.22], [1.3, 1.22]]) x.fillRect(a + p * m - 3, b + q * m - 3, 6, 6) }
      x.fillStyle = '#2b333c'; x.fillRect(0, f(0.5), w, h); for (let a = -40; a < w; a += 56) { x.fillStyle = '#ffb02e'; x.beginPath(); x.moveTo(a, h); x.lineTo(a + 28, h); x.lineTo(a + 28 + m * 0.3, f(0.42)); x.lineTo(a + m * 0.3, f(0.42)); x.fill() }
      if (!side) { x.save(); x.globalAlpha = 0.28; x.fillStyle = '#4b5a68'; x.font = `${m * 2.4}px Anton`; x.fillText('09', w / 2, f(2.5)); x.restore() }
    } else if (c.wall === 'glassy' || c.wall === 'marble') {
      if (c.wall === 'marble') for (let i = 0; i < 26; i++) { x.strokeStyle = `rgba(214,190,255,${0.04 + random() * 0.09})`; x.lineWidth = 1 + random() * 3; x.beginPath(); let a = random() * w, b = 0; x.moveTo(a, b); while (b < h) { a += random() * 90 - 45; b += random() * 60; x.lineTo(a, b) } x.stroke() }
      if (!side) {
        x.save(); x.translate(w / 2, f(3.5)); x.globalAlpha = 0.34; x.fillStyle = c.c; x.strokeStyle = c.c
        if (c.wall === 'marble') { x.lineWidth = 9; x.beginPath(); const p = [[-1.5, -0.9], [-1.75, 0.75], [-0.8, 0.02], [0, 1.15], [0.8, 0.02], [1.75, 0.75], [1.5, -0.9]]; p.forEach((q, i) => x[i ? 'lineTo' : 'moveTo'](q[0] * m, -q[1] * m)); x.closePath(); x.stroke(); x.globalAlpha = 0.14; x.fill() } else { x.font = `${m * 1.25}px Anton`; x.fillText('WORLD', 0, 0); x.fillText('CIRCUIT', 0, m * 1.35) }
        x.restore()
      }
      x.fillStyle = c.c; x.globalAlpha = 0.85; x.fillRect(0, f(0.48), w, m * 0.035); x.globalAlpha = 1
    } else if (c.wall === 'grid') {
      x.strokeStyle = 'rgba(75,227,255,.32)'; x.lineWidth = 2; for (let i = 0; i * m * 0.7 <= w; i++) { x.beginPath(); x.moveTo(i * m * 0.7, 0); x.lineTo(i * m * 0.7, h); x.stroke() } for (let j = 0; j * m * 0.7 <= h; j++) { x.beginPath(); x.moveTo(0, h - j * m * 0.7); x.lineTo(w, h - j * m * 0.7); x.stroke() }
    }
    x.fillStyle = grad; x.fillRect(0, 0, w, h)
  })
}

function floorArt(c) {
  const m = 128, w = W * m, h = L * m
  const color = canvas(w, h, (x) => {
    const n = 34, pw = w / n
    for (let i = 0; i < n; i++) for (let y = -((i * 137) % 260); y < h;) { const l = 170 + ((i * 53 + floor(y)) % 5) * 46; x.fillStyle = c.wood[(i * 3 + floor(y / 50)) % 3 < 0 ? 0 : ((i * 3 + floor(y / 50)) % 3 + 3) % 3]; x.fillRect(i * pw, y, pw, l); x.fillStyle = 'rgba(0,0,0,.16)'; x.fillRect(i * pw, y, pw, 1.5); for (let g = 0; g < 4; g++) { x.fillStyle = `rgba(${g % 2 ? '255,230,190' : '60,25,0'},${0.03 + random() * 0.05})`; x.fillRect(i * pw + random() * pw, y, 1 + random() * 1.5, l) } y += l }
    for (let i = 0; i <= n; i++) { x.fillStyle = 'rgba(0,0,0,.2)'; x.fillRect(i * pw - 0.7, 0, 1.4, h) }
    x.globalAlpha = 0.42; x.fillStyle = c.zone; x.fillRect(0, SERVICE * m, w, (SHORT - SERVICE) * m); x.globalAlpha = 1
    x.fillStyle = c.line; const l = 0.05 * m
    x.fillRect(0, SHORT * m - l / 2, w, l); x.fillRect(0, SERVICE * m - l / 2, w, l)
    for (const s of [0.55, W - 0.55]) x.fillRect(s * m - l / 2, SERVICE * m, l, (SHORT - SERVICE) * m)
    for (let i = 0; i < 24; i++) if (i % 2 === 0 && (i < 5 || i > 18)) x.fillRect(i * w / 24, (SHORT + 1.55) * m, w / 24, l)
    speckle(x, w, h, 1500, 0.05)
  })
  return color
}

/** Darkens the inside corners of the room, the way real light does. */
const corners = (m, extra) => {
  m.customProgramCacheKey = () => (extra ? 'corners-mirror' : 'corners')
  m.onBeforeCompile = (s) => {
    s.vertexShader = 'varying vec3 vWp;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvWp=(modelMatrix*vec4(position,1.)).xyz;')
    s.fragmentShader = 'varying vec3 vWp;\n' + (extra?.head || '') + s.fragmentShader.replace('#include <opaque_fragment>', `
      { vec4 e=vec4(${(W / 2).toFixed(2)}-abs(vWp.x),vWp.y,${H.toFixed(2)}-vWp.y,0.); vec2 q=vec2(vWp.z,${L.toFixed(2)}-vWp.z);
        float ao=1.; ao*=1.-.34*exp(-max(e.x,0.)*3.4)*step(.02,e.x); ao*=1.-.34*exp(-max(e.y,0.)*3.4)*step(.02,e.y); ao*=1.-.4*exp(-max(e.z,0.)*1.6)*step(.02,e.z); ao*=1.-.3*exp(-max(q.x,0.)*3.)*step(.02,q.x); ao*=1.-.2*exp(-max(q.y,0.)*3.)*step(.02,q.y);
        outgoingLight*=ao; ${extra?.body || ''} }
      #include <opaque_fragment>`)
    if (extra?.uniforms) Object.assign(s.uniforms, extra.uniforms)
  }
  return m
}

export class Arena {
  constructor(renderer, scene, id, quality) {
    const c = this.c = COURTS[id], g = this.g = new T.Group()
    this.id = id; this.scene = scene; this.renderer = renderer; this.q = quality; this.time = 0; this.hype = 0.15
    this.uTime = { value: 0 }; this.uHype = { value: 0.15 }; this.dark = 0
    scene.add(g)
    scene.background = new T.Color(c.fog); scene.fog = new T.Fog(c.fog, 26, 70)
    this.environment(); this.lights(); this.room(); this.outside(); this.toys()
  }

  environment() {
    const c = this.c, s = new T.Scene(), p = new T.PMREMGenerator(this.renderer), add = (w, h, d, x, y, z, col, k) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), new T.MeshBasicMaterial({ color: new T.Color(col).multiplyScalar(k), side: T.DoubleSide })); m.position.set(x, y, z); s.add(m) }
    add(20, 12, 30, 0, 3, 0, c.fog, 1.4); add(18, 0.2, 28, 0, -2.5, 0, c.wood[0], 0.35); add(17, 6, 0.2, 0, 1, -13, c.a, 0.45)
    for (const x of [-4, 4]) for (const z of [-7, 0, 7]) add(2.4, 0.2, 4.4, x, 8.4, z, c.key, 9)
    for (const x of [-9.5, 9.5]) add(0.1, 0.5, 26, x, 5, 0, c.stripC || c.trim, 3)
    this.scene.environment = p.fromScene(s, 0.02).texture; this.scene.environmentIntensity = 0.42; p.dispose()
  }

  lights() {
    const c = this.c, g = this.g
    this.hemi = new T.HemisphereLight(c.sky, c.ground, c.hemi); g.add(this.hemi)
    const k = this.key = new T.DirectionalLight(c.key, c.keyI); k.position.set(2.6, 13, L / 2 + 3.4); k.target.position.set(0, 0, L / 2 - 0.4); k.castShadow = true
    const s = k.shadow; s.mapSize.setScalar(this.q.shadow); s.camera.left = -8.5; s.camera.right = 8.5; s.camera.top = 9; s.camera.bottom = -9; s.camera.near = 2; s.camera.far = 22; s.bias = -0.0004; s.normalBias = 0.025; s.radius = 5
    g.add(k, k.target)
    this.pts = [3.2, 10.5].map((z) => { const p = new T.PointLight(c.ptc || c.key, c.pts, 15, 1.7); p.position.set(0, H - 0.7, z); p.userData.base = c.pts; g.add(p); return p })
  }

  room() {
    const c = this.c, g = this.g, plane = (w, h, m) => { const o = new T.Mesh(new T.PlaneGeometry(w, h), m); g.add(o); return o }
    const solid = (map, o = {}) => corners(new T.MeshStandardMaterial({ map, roughness: c.wall === 'stone' ? 0.92 : 0.42, metalness: 0, ...(c.wall === 'stone' ? { bumpMap: map, bumpScale: 3 } : {}), ...o }))
    const front = plane(W, H, solid(wallArt(c, 'front'), c.wall === 'grid' ? { emissive: '#4be3ff', emissiveIntensity: 0.22, emissiveMap: wallArt(c, 'front') } : {})); front.position.set(0, H / 2, 0); front.receiveShadow = true
    this.front = front
    const art = c.side === 'solid' ? wallArt(c, 'side') : null
    for (const s of [-1, 1]) {
      if (art) { const map = art.clone(); if (s > 0) { map.wrapS = T.RepeatWrapping; map.repeat.x = -1; map.offset.x = 1 } const o = plane(L, H, solid(map)); o.position.set(s * W / 2, H / 2, L / 2); o.rotation.y = -s * PI / 2; o.receiveShadow = true } else this.glass(g, L, H, [s * W / 2, H / 2, L / 2], -s * PI / 2, 5)
    }
    this.glass(g, W, H, [0, H / 2, L], PI, 3, true)
    if (c.strip) { this.ticker = new Ticker(W - 0.1, 0.34, c.stripC || c.trim, this.uTime); this.ticker.mesh.position.set(0, 0.25, 0.012); g.add(this.ticker.mesh); this.ticker.idle = TICKER; this.ticker.say(TICKER) }
    if (this.q.post && c.wall !== 'grid') { this.dust = dust(W, H, L, c.ptc || c.key, this.uTime); g.add(this.dust) }
    // ceiling and its light panels
    const ceil = plane(W, L, corners(new T.MeshStandardMaterial({ color: c.ceil, roughness: 0.9 }))); ceil.rotation.x = PI / 2; ceil.position.set(0, H, L / 2)
    this.panels = []
    if (c.wall !== 'stone') for (const x of [-1.9, 1.9]) for (const z of [2.6, 7, 11.4]) { const m = new T.MeshBasicMaterial({ color: new T.Color(c.key).multiplyScalar(1.7) }), o = plane(1.1, 2.9, m); o.rotation.x = PI / 2; o.position.set(x, H - 0.015, z); m.userData.base = m.color.clone(); this.panels.push(m) }
    if (c.strip) { const m = this.stripMat = new T.MeshBasicMaterial({ color: new T.Color(c.stripC || c.trim).multiplyScalar(1.6) }); this.stripBase = m.color.clone(); const bar = (w, h, d, x, y, z) => { const o = new T.Mesh(new T.BoxGeometry(w, h, d), m); o.position.set(x, y, z); g.add(o) }; bar(W, 0.045, 0.03, 0, H - 0.3, 0.02); for (const s of [-1, 1]) { bar(0.03, 0.045, L, s * (W / 2 - 0.015), H - 0.3, L / 2); bar(0.045, H, 0.03, s * (W / 2 - 0.03), H / 2, 0.02) } }
    // floor, with a blurred mirror of the room in its varnish
    this.mirror = this.q.mirror ? new T.WebGLRenderTarget(this.q.mirror, this.q.mirror, { type: T.HalfFloatType, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter }) : null
    this.mCam = new T.PerspectiveCamera(); this.mMat = { value: new T.Matrix4() }
    const fm = new T.MeshStandardMaterial({ map: floorArt(c), roughness: 0.36, metalness: 0, envMapIntensity: this.mirror ? 0.25 : 0.9 })
    corners(fm, this.mirror ? {
      uniforms: { tMir: { value: this.mirror.texture }, uMir: this.mMat, uMk: this.uMk = { value: c.wall === 'stone' ? 0.6 : 1 } },
      head: 'uniform sampler2D tMir;uniform mat4 uMir;uniform float uMk;\n',
      body: `vec4 mp=uMir*vec4(vWp,1.); vec2 mu=mp.xy/mp.w; vec3 vd=normalize(cameraPosition-vWp); float fr=.17+.83*pow(1.-saturate(vd.y),2.4);
        vec3 mr=textureLod(tMir,mu,1.6).rgb*.6+textureLod(tMir,mu,3.4).rgb*.4; outgoingLight+=mr*fr*uMk*(.65+.7*diffuseColor.g);`,
    } : null)
    const fl = this.floor = plane(W, L, fm); fl.rotation.x = -PI / 2; fl.position.set(0, 0, L / 2); fl.receiveShadow = true
  }

  glass(g, w, h, p, ry, n, back) {
    const m = new T.MeshPhysicalMaterial({ color: '#cfe6f2', transparent: true, opacity: back ? 0.045 : 0.1, roughness: 0.04, metalness: 0, envMapIntensity: 1.3, side: T.DoubleSide, depthWrite: false })
    const o = new T.Mesh(new T.PlaneGeometry(w, h), m); o.position.set(...p); o.rotation.y = ry; o.renderOrder = 3; g.add(o)
    const fr = new T.MeshStandardMaterial({ color: this.c.side === 'glass' ? '#2a3038' : '#5a5f68', roughness: 0.35, metalness: 0.7 }), grp = new T.Group(); grp.position.set(...p); grp.rotation.y = ry
    for (let i = 0; i <= n; i++) { const b = new T.Mesh(new T.BoxGeometry(0.035, h, 0.05), fr); b.position.set(-w / 2 + i * w / n, 0, -0.03); if (!back || i === 0 || i === n) grp.add(b) }
    if (!back) { const b = new T.Mesh(new T.BoxGeometry(w, 0.06, 0.06), fr); b.position.set(0, -h / 2 + 0.03, -0.03); grp.add(b) }
    g.add(grp)
  }

  outside() {
    const c = this.c, g = this.g
    const under = new T.Mesh(new T.PlaneGeometry(70, 70), new T.MeshStandardMaterial({ color: c.fog, roughness: 0.8 })); under.rotation.x = -PI / 2; under.position.set(0, -0.04, L / 2); g.add(under)
    if (c.crowd) this.crowd(c.crowd)
    if (c.racks) {
      const n = 60, box = new T.InstancedMesh(new T.BoxGeometry(1.1, 5, 1), new T.MeshStandardMaterial({ color: '#2a333d', roughness: 0.5, metalness: 0.5 }), n), led = new T.InstancedMesh(new T.BoxGeometry(0.03, 0.05, 0.1), new T.MeshBasicMaterial({ color: '#ffffff' }), n * 16), m = new T.Matrix4(), col = new T.Color()
      for (let i = 0; i < n; i++) { const s = i % 2 ? 1 : -1, r = floor(i / 20), z = (floor(i / 2) % 10) * 1.7 - 1, x = s * (W / 2 + 2.6 + r * 2.6); m.setPosition(x, 2.5, z); box.setMatrixAt(i, m); for (let k = 0; k < 16; k++) { m.setPosition(x - s * 0.57, 0.6 + floor(k / 2) * 0.55, z - 0.25 + (k % 2) * 0.4); led.setMatrixAt(i * 16 + k, m); led.setColorAt(i * 16 + k, col.set(['#59d8ff', '#8affc1', '#ff5a36', '#59d8ff'][(i * 5 + k * 3) % 4]).multiplyScalar(1.8)) } }
      this.blink(led.material); g.add(box, led)
    }
    if (c.stars) { const n = 900, p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const a = random() * 7, r = 14 + random() * 34, y = random() * 40 - 12; p.set([cos(a) * r, y, L / 2 + sin(a) * r], i * 3) } const b = new T.BufferGeometry(); b.setAttribute('position', new T.BufferAttribute(p, 3)); g.add(new T.Points(b, new T.PointsMaterial({ color: '#9fefff', size: 0.12, transparent: true, opacity: 0.9, fog: false }))) }
    if (c.torches) {
      this.flames = []
      const fm = new T.MeshBasicMaterial({ color: new T.Color('#ff9a3c').multiplyScalar(2.6) }), iron = new T.MeshStandardMaterial({ color: '#2a2630', roughness: 0.6, metalness: 0.6 })
      for (const [x, z] of [[-1, 2.4], [1, 2.4], [-1, 7.4], [1, 7.4], [-1, 12], [1, 12]]) { const f = new T.Mesh(new T.SphereGeometry(0.11, 10, 8), fm), b = new T.Mesh(new T.ConeGeometry(0.11, 0.42, 8), iron); b.rotation.x = PI; f.position.set(x * (W / 2 - 0.14), 4.35, z); b.position.set(x * (W / 2 - 0.12), 4.08, z); g.add(f, b); this.flames.push(f) }
    }
    if (c.beams) {
      this.beams = []
      const mat = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide, uniforms: { c: { value: new T.Color(c.trim) }, k: { value: 0.12 } }, vertexShader: 'varying float h;void main(){h=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform vec3 c;uniform float k;varying float h;void main(){gl_FragColor=vec4(c*k*h*h,1.);}' })
      for (let i = 0; i < 8; i++) { const cone = new T.Mesh(new T.CylinderGeometry(0.1, 1.5, 13, 18, 1, true).translate(0, -6.5, 0), mat); const s = i % 2 ? 1 : -1; cone.position.set(s * (W / 2 + 3 + (i % 3)), 11, 1 + floor(i / 2) * 4); cone.userData.o = i; g.add(cone); this.beams.push(cone) }
    }
  }

  blink(m) { m.onBeforeCompile = (s) => { s.uniforms.uTime = this.uTime; s.vertexShader = 'uniform float uTime;varying float vB;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvB=.25+.75*step(.35,fract(sin(float(gl_InstanceID)*12.9)*43.7+uTime*(.3+fract(float(gl_InstanceID)*.37))));'); s.fragmentShader = 'varying float vB;\n' + s.fragmentShader.replace('#include <opaque_fragment>', 'outgoingLight*=vB;\n#include <opaque_fragment>') } }

  crowd(n) {
    const c = this.c, g = this.g, seats = [], glass = c.side === 'glass'
    const step = new T.MeshStandardMaterial({ color: new T.Color(c.fog).lerp(new T.Color(c.a), 0.35), roughness: 0.9 })
    const tier = (x, y, z, w, d) => { const o = new T.Mesh(new T.BoxGeometry(w, 0.5, d), step); o.position.set(x, y - 0.25, z); g.add(o) }
    if (glass) for (const s of [-1, 1]) for (let r = 0; r < 7; r++) { const x = s * (W / 2 + 1.7 + r * 0.95), y = 0.25 + r * 0.5; tier(x, y, L / 2, 0.95, L + 5); for (let z = -1.6; z < L + 2; z += 0.68) seats.push([x + (random() - 0.5) * 0.2, y, z + (random() - 0.5) * 0.2, -s * PI / 2]) }
    for (let r = 0; r < 5; r++) { const z = L + 5.4 + r * 0.95, y = 0.25 + r * 0.5; tier(0, y, z, 13, 0.95); for (let x = -6; x < 6.2; x += 0.7) seats.push([x + (random() - 0.5) * 0.2, y, z, PI]) }
    seats.sort(() => random() - 0.5); n = min(n, seats.length)
    this.fans = makeCrowd(c, seats, Math.round(n * (this.q.fans || 1)), this.uTime, this.uHype); g.add(this.fans); if (!c.ghosts) { this.sparks = sparkles(seats, this.uTime, this.uHype); g.add(this.sparks) }
  }

  /** The pinball bumpers and the disco ball wait here until chaos calls for them. */
  toys() {
    this.bumpers = new T.Group(); this.bumpers.visible = false
    const cap = new T.MeshStandardMaterial({ color: '#ffffff', roughness: 0.3 }), red = new T.MeshStandardMaterial({ color: '#e8202c', roughness: 0.25, emissive: '#ff2030', emissiveIntensity: 0.35 })
    for (const b of BUMPERS) { const o = new T.Group(), s = new T.Mesh(new T.SphereGeometry(b.r, 24, 18), red.clone()), t = new T.Mesh(new T.TorusGeometry(b.r * 0.86, b.r * 0.2, 10, 30), cap); if (Math.abs(b.x) > 3) t.rotation.y = PI / 2; o.add(s, t); o.position.set(b.x, b.y, b.z); s.castShadow = true; this.bumpers.add(o) }
    const cv = document.createElement('canvas'); cv.width = 64; cv.height = 32; const x = cv.getContext('2d'); for (let i = 0; i < 64; i += 4) for (let j = 0; j < 32; j += 4) { const v = 120 + random() * 135; x.fillStyle = `rgb(${v},${v},${v})`; x.fillRect(i, j, 3.4, 3.4) }
    const t = new T.CanvasTexture(cv); t.magFilter = T.NearestFilter
    this.disco = new T.Group(); this.disco.visible = false
    const ball = new T.Mesh(new T.SphereGeometry(0.5, 32, 20), new T.MeshStandardMaterial({ map: t, metalness: 1, roughness: 0.12, envMapIntensity: 3 })); ball.position.set(0, H - 1, 5.5); this.disco.add(ball); this.discoBall = ball
    this.discoLights = ['#ff3d8f', '#3dd2ff', '#ffe14a'].map((c) => { const p = new T.PointLight(c, 0, 9, 1.4); this.disco.add(p); return p })
    this.g.add(this.bumpers, this.disco)
  }
  /** Puts a message on the LED board for a few seconds. */
  say(text, sec = 4) { if (!this.ticker) return; this.ticker.say(text.toUpperCase()); this.sayT = sec; this.ticker.u.hot.value = 1 }
  event(k) {
    this.bumpers.visible = k === 'bumpers'; this.disco.visible = k === 'disco'
    for (const p of this.discoLights) p.intensity = k === 'disco' ? 26 : 0
    if (this.floor) { this.floor.material.roughness = k === 'ice' ? 0.08 : 0.36; this.floor.material.color.set(k === 'ice' ? '#bfe9ff' : '#ffffff'); if (this.uMk) this.uMk.value = k === 'ice' ? 1.7 : this.c.wall === 'stone' ? 0.6 : 1 }
    this.disc = k === 'disco'
  }
  hitBumper(p) { let best, d = 9; for (const o of this.bumpers.children) { const q = o.position.distanceTo(p); if (q < d) { d = q; best = o } } if (best) best.userData.k = 1 }

  update(dt) {
    this.time += dt; this.uTime.value = this.time
    this.uHype.value += (this.hype - this.uHype.value) * (1 - Math.exp(-dt * 4)); this.hype += (0.12 - this.hype) * (1 - Math.exp(-dt * 0.5))
    const d = this.dark, k = 1 - d * 0.94, c = this.c, dm = this.disc ? 0.35 : 1
    this.hemi.intensity = c.hemi * k * dm; this.key.intensity = c.keyI * k * dm; this.scene.environmentIntensity = 0.42 * k * dm
    this.pts.forEach((p, i) => { p.intensity = p.userData.base * k * dm * (c.torches ? 0.85 + sin(this.time * 11 + i * 3) * 0.09 + sin(this.time * 23 + i) * 0.06 : 1) })
    for (const m of this.panels) m.color.copy(m.userData.base).multiplyScalar(k * dm)
    if (this.ticker) { const u = this.ticker.u; u.hot.value *= Math.exp(-dt * 0.9); u.k.value = 1 - d * 0.9; if (this.sayT > 0 && (this.sayT -= dt) <= 0) this.ticker.say(TICKER) }
    if (this.dust) this.dust.material.uniforms.uK.value = k * dm; if (this.sparks) this.sparks.visible = this.flashOn !== false
    if (this.stripMat) this.stripMat.color.copy(this.stripBase).multiplyScalar((0.75 + this.uHype.value * 0.9) * (1 - d * 0.8))
    this.flames?.forEach((f, i) => { const s = (1 + sin(this.time * 13 + i * 2) * 0.16) * (1 - d * 0.85); f.scale.set(s, s * 1.7 + sin(this.time * 19 + i) * 0.15, s) })
    this.beams?.forEach((b, i) => { b.rotation.set(sin(this.time * 0.5 + i) * 0.4, 0, cos(this.time * 0.37 + i * 2) * 0.45); b.visible = d < 0.5 })
    if (this.disc) { this.discoBall.rotation.y += dt * 1.3; this.discoLights.forEach((p, i) => { const a = this.time * 1.6 + i * 2.1; p.position.set(sin(a) * 3, 2 + sin(a * 1.7), 6 + cos(a) * 4) }) }
    for (const o of this.bumpers.children) if (o.userData.k > 0) { o.userData.k = max(0, o.userData.k - dt * 4); o.scale.setScalar(1 + sin(o.userData.k * PI) * 0.3); o.children[0].material.emissiveIntensity = 0.35 + o.userData.k * 3 }
  }

  /** Draws the room upside down for the shine on the floor. */
  reflect(camera, hide) {
    if (!this.mirror || camera.position.y < 0.05) return
    hide = [...hide, this.fans, this.sparks, this.dust].filter(Boolean)
    const m = this.mCam, r = this.renderer, e = camera.matrixWorld.elements
    m.projectionMatrix.copy(camera.projectionMatrix)
    const pos = _p.set(e[12], -e[13], e[14]), dir = _d.set(-e[8], e[9], -e[10]), up = _u.set(-e[4], e[5], -e[6]).multiplyScalar(-1)
    m.up.copy(up); m.position.copy(pos); m.lookAt(_t.copy(pos).add(dir)); m.updateMatrixWorld()
    this.mMat.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(m.projectionMatrix).multiply(m.matrixWorldInverse)
    const was = hide.map((o) => o.visible); hide.forEach((o) => { o.visible = false }); this.floor.visible = false
    const auto = r.shadowMap.autoUpdate; r.shadowMap.autoUpdate = false
    r.setRenderTarget(this.mirror); r.clear(); r.render(this.scene, m); r.setRenderTarget(null)
    r.shadowMap.autoUpdate = auto; this.floor.visible = true; hide.forEach((o, i) => { o.visible = was[i] })
  }

  dispose() {
    this.g.traverse((o) => { o.geometry?.dispose(); for (const m of [].concat(o.material || [])) { m.map?.dispose(); m.uniforms?.map?.value.dispose(); m.dispose() } o.dispose?.() })
    this.mirror?.dispose(); this.scene.environment?.dispose(); this.scene.environment = null; this.scene.remove(this.g)
  }
}
const _p = new T.Vector3(), _d = new T.Vector3(), _u = new T.Vector3(), _t = new T.Vector3()
