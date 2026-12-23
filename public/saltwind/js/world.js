// The whole place in one object: scenery, air, collisions and drawing.
import * as THREE from '../vendor/three.module.min.js';
import { U, Atmosphere, Clouds, Precipitation, WEATHER } from './atmos.js';
import { groundTextures, waterTexture, puffTexture, spriteTexture } from './textures.js';
import { bakeWorld, Terrain } from './terrain.js';
import { Ocean } from './ocean.js';
import { Isles } from './isles.js';
import { Flora } from './flora.js';
import { Life } from './life.js';
import { Particles } from './particles.js';
import { Gfx, QUALITY } from './gfx.js';
import { setCraftEnv } from './craft.js';
import { CRATER, HALF, ISLES } from './layout.js';
import { clamp, sat, smooth, noise, TAU, Rng } from './math.js';

const V3 = THREE.Vector3, pause = () => new Promise((r) => setTimeout(r, 16)), up = new V3(), nor = new V3(), wp = new V3();

/** Rising air you can count on: x, z, radius, strength in m/s, ceiling. */
export const THERMALS = [
  [CRATER.x, CRATER.z, 230, 9.5, 1350], [-420, 780, 95, 4.6, 780], [130, 430, 85, 4.2, 760], [430, 1440, 90, 3.6, 640], [-1090, 640, 95, 3.9, 700], [560, 740, 90, 4, 740],
  [-3820, -70, 130, 5.4, 980], [-3090, 640, 110, 5, 900], [-3650, 1190, 105, 4.8, 860], [-3990, 760, 100, 5, 880], [3190, 3120, 140, 4.4, 820], [2560, -1330, 105, 4.6, 780], [3560, -1050, 120, 4.6, 900], [2620, -390, 110, 4.6, 860],
  [-2430, 3060, 110, 4, 760], [-2330, 3560, 95, 3.6, 640], [-820, -2130, 90, 3, 720], [-1900, -2420, 95, 3, 720], [420, 3560, 80, 3, 520], [1650, 1880, 85, 3.4, 560],
];

export class World {
  constructor(canvas) { this.canvas = canvas; this.scene = new THREE.Scene(); this.gfx = new Gfx(canvas); this.time = 0; this.night = false; this.env = 0; this.bumps = 0; }

  async load(say, quality) {
    const t0 = performance.now(); say(0.02, 'Mixing the paint'); await pause();
    const g = groundTextures(); U.uDetail.value = g.detail; U.uDetailN.value = g.detailN; await pause(); U.uWater.value = waterTexture(); say(0.07, 'Teasing out the clouds'); await pause(); const puff = puffTexture(); say(0.11, 'Raising the islands'); await pause();
    const data = await bakeWorld((k) => say(0.11 + k * 0.57, k < 0.35 ? 'Raising the islands' : k < 0.7 ? 'Carving the canyon' : 'Snowing on Frostmantle'));
    const s = this.scene, q = QUALITY[quality] || QUALITY.high; this.atmos = new Atmosphere(s); this.terrain = new Terrain(s, data, this.gfx.r); this.ocean = new Ocean(s); say(0.7, 'Filling the sea'); await pause();
    this.clouds = new Clouds(s, puff); this.rain = new Precipitation(s); say(0.73, 'Building the villages'); await pause(); this.isles = new Isles(s, this.terrain); this.solids = this.isles.solids; say(0.84, 'Planting fifty-five thousand trees'); await pause();
    this.flora = new Flora(s, this.terrain, (x, z, r) => this.solids.blocked(x, z, r)); say(0.92, 'Waking the sheep'); await pause(); this.fx = new Particles(s, spriteTexture()); this.life = new Life(s, this.isles, this.terrain, this.fx); this.thermalDust(); this.quality(quality); say(0.96, 'Pumping up the floats'); await pause();
    this.pmrem = new THREE.PMREMGenerator(this.gfx.r); this.envScene = new THREE.Scene(); this.envDome = this.atmos.dome.clone(); this.envScene.add(this.envDome); this.atmos.update(0, new V3()); this.refreshEnv(); this.loadMs = performance.now() - t0;
  }
  quality(key) { const q = QUALITY[key] || QUALITY.high; this.qkey = key; this.gfx.setQuality(key); this.atmos.shadowSetup(q.shadow, q.extent); this.terrain.lodScale = q.lod; this.flora.setQuality(q); this.fx.limit = key === 'low' ? 900 : 2600; if (this.ocean.mat.uniforms.uRefl) this.ocean.mat.uniforms.uRefl.value = q.refl; this.cloudCut = q.clouds; }
  refreshEnv() { const t = this.pmrem.fromScene(this.envScene, 0, 0.1, 10); setCraftEnv(t.texture); this.envT?.dispose(); this.envT = t; this.envKey = this.atmos.hour + this.atmos.weather.grey * 9; }

  /** Faint motes spiralling up each thermal, so good pilots can see the air. */
  thermalDust() {
    const n = THERMALS.length * 46, p = new Float32Array(n * 3), a = new Float32Array(n * 4), r = Rng(77); let k = 0; for (const [x, z, R, s, top] of THERMALS) { const y = Math.max(0, this.terrain.at(x, z)); for (let i = 0; i < 46; i++, k++) { p.set([x, y, z], k * 3); a.set([R * (0.25 + 0.7 * Math.sqrt(r())), r() * TAU, r(), s * 0.1 + (top - y) * 10], k * 4); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('aT', new THREE.BufferAttribute(a, 4));
    this.dustMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uTime: U.uTime, uWind: U.uWind, uSunCol: U.uSunCol, uAmbSky: U.uAmbSky, uK: { value: 1 } }, vertexShader: 'attribute vec4 aT; uniform float uTime; uniform vec2 uWind; varying float vA; void main(){ float h = floor(aT.w / 10.0), s = mod(aT.w, 10.0) * 10.0, t = fract(aT.z + uTime * s / h * 0.55), a = aT.y + t * 9.0 + uTime * 0.22; vec3 w = position + vec3(cos(a) * aT.x * (0.6 + t * 0.6) + uWind.x * t * h / 9.0, t * h * 0.94, sin(a) * aT.x * (0.6 + t * 0.6) + uWind.y * t * h / 9.0); vec4 v = viewMatrix * vec4(w, 1.0); float d = -v.z; vA = smoothstep(0.0, 0.08, t) * smoothstep(1.0, 0.7, t) * smoothstep(1500.0, 300.0, d) * smoothstep(6.0, 40.0, d); gl_Position = projectionMatrix * v; gl_PointSize = clamp(900.0 / d, 1.5, 9.0); }', fragmentShader: 'uniform vec3 uSunCol, uAmbSky; uniform float uK; varying float vA; void main(){ vec2 q = gl_PointCoord - 0.5; q = mat2(0.8, -0.6, 0.6, 0.8) * q; float a = smoothstep(0.5, 0.2, length(q * vec2(1.0, 2.6))) * vA * uK; if (a < 0.01) discard; gl_FragColor = vec4(uSunCol * 0.36 + uAmbSky * 0.5, a * 0.6); }' });
    this.dust = new THREE.Points(g, this.dustMat); this.dust.frustumCulled = false; this.dust.renderOrder = 66; this.scene.add(this.dust);
  }
  /** How strong today's thermals are: the sun makes them, rain and night kill them. */
  get heat() { const w = this.atmos.weather; return clamp(0.25 + 1.05 * smooth(0.05, 0.6, U.uSunDir.value.y) - w.grey * 0.7, 0.12, 1.2); }

  // --- what the flight model asks of the world ---
  swell() { return 0.55 + this.atmos.weather.wind * 0.13; }
  surface(x, y, z, o) {
    const T = this.terrain, g = T.at(x, z); o.vx = o.vy = o.vz = 0; o.h = g; o.kind = 'ground'; o.nx = 0; o.ny = 1; o.nz = 0;
    if (g < 1.5) { const s = Ocean.level(x, z, this.life.time, this.swell() * 0.6 * smooth(1, -7, g)); if (s > g) { o.h = s; o.kind = 'water'; } }
    if (o.kind === 'ground') { T.normal(x, z, nor); o.nx = nor.x; o.ny = nor.y; o.nz = nor.z; }
    const f = this.solids.floor(x, z, y); if (f > o.h - 0.05) { o.h = f; o.kind = 'pad'; o.nx = o.nz = 0; o.ny = 1; }
    const c = Math.hypot(x - CRATER.x, z - CRATER.z); if (c < CRATER.lavaR + 25 && g < CRATER.lava && y < CRATER.rim) { o.h = Math.max(g, CRATER.lava); o.kind = 'lava'; o.nx = o.nz = 0; o.ny = 1; }
    const w = this.life.sky.position; if (Math.abs(x - w.x) < 90 && Math.abs(z - w.z) < 90 && y > w.y - 20) { const h = this.life.whaleFloor(wp.set(x, y, z)); if (h > o.h && y > h - 6) { const v = this.life.skyV; o.h = h; o.kind = 'whale'; o.vx = v.x; o.vy = v.y; o.vz = v.z; o.nx = o.nz = 0; o.ny = 1; } }
    return o;
  }
  /** Name the ground for the logbook and for footfalls of dust. */
  groundName(x, z) { const T = this.terrain, h = T.at(x, z); if (h < 2.6) return 'sand'; const id = ISLES[T.d.ids[T.cellIndex(x, z)]]?.id; return id === 'frost' ? 'snow' : id === 'rusk' ? 'dust' : id === 'ember' ? 'ash' : 'grass'; }
  hit(p, r) { const s = this.solids.hit(p, r); if (s) return s.tag; if (p.y < 760) return this.flora.hit(p, r); return null; }
  /** The air at a point: wind, thermals, ridge lift, cloud shove and a wall of wind at the edge of the map. */
  air(p, o) {
    const w = this.atmos.weather, g = Math.max(0, this.terrain.at(p.x, p.z)), agl = p.y - g; this.atmos.wind(p.y, o); o.multiplyScalar(0.45 + 0.55 * smooth(0, 60, agl));
    if (agl < 420) { const T = this.terrain, e = 45, gx = (Math.max(0, T.at(p.x + e, p.z)) - Math.max(0, T.at(p.x - e, p.z))) / (2 * e), gz = (Math.max(0, T.at(p.x, p.z + e)) - Math.max(0, T.at(p.x, p.z - e))) / (2 * e), l = o.x * gx + o.z * gz; o.y += clamp(Math.sign(l) * Math.max(0, Math.abs(l) - 0.5), -3.5, 9) * Math.exp(-Math.max(0, agl) / 150); }
    const heat = this.heat; for (const [x, z, R, s, top] of THERMALS) { if (Math.abs(p.x - x) > 520 || Math.abs(p.z - z) > 520) continue; const h = p.y - g, W = U.uWind.value, k = Math.min(Math.max(p.y - 20, 0), top) / 18, dx = p.x - x - W.x * k, dz = p.z - z - W.y * k, d = Math.hypot(dx, dz) / R; if (d < 1.6 && p.y < top * 1.1) o.y += s * heat * (Math.exp(-d * d * 1.7) - 0.16 * smooth(0.8, 1.2, d) * smooth(1.6, 1.3, d)) * smooth(2, 40, h) * smooth(top * 1.08, top * 0.85, p.y); }
    const gu = w.gust; if (gu > 0.02) { const t = this.time, a = noise(p.x / 90 + t * 0.35, p.z / 90) * gu, b = noise(p.z / 70 - t * 0.4, p.y / 60 + 9) * gu; o.x += a * 4.2; o.z += b * 4.2; o.y += noise(p.x / 60 + 31, p.z / 60 + t * 0.6) * gu * 2.4; }
    const E = 4820, ex = Math.abs(p.x) - E, ez = Math.abs(p.z) - E; if (ex > 0) o.x -= Math.sign(p.x) * Math.min(60, ex * 0.16); if (ez > 0) o.z -= Math.sign(p.z) * Math.min(60, ez * 0.16); if (p.y > 1700) o.y -= (p.y - 1700) * 0.03;
    return o;
  }
  /** Shake: 0 in calm air, towards 1 inside storm cloud. */
  rough(p, density) { return this.atmos.weather.gust * 0.55 + density * (0.4 + this.atmos.weather.grey) + (Math.abs(this.air(p, up).y) > 5 ? 0.25 : 0); }

  update(dt, cams, focus, vel) {
    this.time += dt; const a = this.atmos, main = cams[0].position; a.update(dt, focus); this.ocean.update(a.weather.wind); this.terrain.updateShade(); this.terrain.update(cams.map((c) => c.position), 2); this.flora.update(cams.map((c) => c.position)); this.isles.update(U.uTime.value, dt, a, main); this.life.update(dt, main, a); this.clouds.update(dt, a, main); this.rain.update(dt, a, vel || up.set(0, 0, 0)); const f = this.rain.mat.uniforms.uFall.value; f.set(f.x % 1496, f.y % 1496, f.z % 1496); this.fx.update(dt); this.dustMat.uniforms.uK.value = this.heat * (this.showAir ? 1.5 : 0.75);
    const n = Math.max(0, 1 - Math.hypot(main.x + 1350, main.z + 3080) / 4200); U.uAurora.value += (n * 1.3 - U.uAurora.value) * Math.min(1, dt * 0.6); if (dt === 0) U.uAurora.value = n * 1.3;
    if (Math.abs(a.hour + a.weather.grey * 9 - this.envKey) > 0.25) this.refreshEnv();
  }
  draw(cam, rect, fx) { this.ocean.centre(cam); this.gfx.render(this.scene, cam, rect, fx); }
  bounds(x, z) { return Math.max(Math.abs(x), Math.abs(z)) > HALF - 420; }
}
export { WEATHER, U };
