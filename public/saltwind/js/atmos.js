// Sky, sun, haze, cloud shadows and weather, plus the shader patch that makes
// every material in the game share them.
import * as THREE from '../vendor/three.module.min.js';
import { WORLD } from './layout.js';
import { clamp, lerp, sat, smooth, TAU, Rng } from './math.js';

const V3 = THREE.Vector3, Col = THREE.Color;
export const U = {
  uTime: { value: 0 }, uSunDir: { value: new V3(0.4, 0.7, 0.3) }, uLightDir: { value: new V3(0.4, 0.7, 0.3) },
  uZenith: { value: new Col() }, uHoriz: { value: new Col() }, uGlow: { value: new Col() }, uSunCol: { value: new Col() },
  uAmbSky: { value: new Col() }, uAmbGnd: { value: new Col() },
  uFogDen: { value: 0.00008 }, uNight: { value: 0 }, uOvercast: { value: 0 }, uFlash: { value: 0 }, uAurora: { value: 0 },
  uMown: { value: Array.from({ length: 6 }, () => new THREE.Vector3(0, 0, -1)) }, // circles kept clear of grass: x, z, radius
  uHeight: { value: null }, uGround: { value: null }, uNormalMap: { value: null }, uShadeTex: { value: null },
  uDetail: { value: null }, uDetailN: { value: null }, uWater: { value: null },
  uCloudOff: { value: new THREE.Vector2() }, uCloudShade: { value: 0.5 }, uCloudCover: { value: 0.5 },
  uWind: { value: new THREE.Vector2(1, 0) }, uWet: { value: 0 }, uGrow: { value: 1 },
};

/** Sky colour and haze, shared by the dome, the sea, the clouds and every surface. */
export const SKY_GLSL = /* glsl */`
uniform vec3 uSunDir, uLightDir, uZenith, uHoriz, uGlow, uSunCol, uAmbSky, uAmbGnd;
uniform float uFogDen, uNight, uOvercast, uFlash, uTime;
vec3 skyBase(vec3 d) {
  float y = max(d.y, 0.0), s = max(dot(d, uSunDir), 0.0);
  vec3 c = mix(uHoriz, uZenith, 1.0 - exp(-y * 3.4));
  float band = exp(-y * 5.5);
  float open = 1.0 - uOvercast * 0.85;
  c += uGlow * (pow(s, 5.0) * 0.34 * mix(0.25, 1.0, band) + pow(s, 48.0) * 0.55) * open;
  // The belt of Venus: a rosy band opposite a low sun.
  float anti = max(dot(normalize(vec3(d.x, 0.0, d.z) + 1e-4), -normalize(vec3(uSunDir.x, 0.0, uSunDir.z) + 1e-4)), 0.0);
  c += uGlow * vec3(0.55, 0.32, 0.5) * anti * smoothstep(0.0, 0.1, y) * smoothstep(0.42, 0.12, y) * 0.16 * open;
  return c + uFlash * vec3(0.5, 0.55, 0.7);
}
vec3 haze(vec3 col, vec3 wp, vec3 cam) {
  vec3 v = wp - cam; float d = length(v); vec3 dir = v / max(d, 0.001);
  const float b = 0.0016;
  float k = dir.y * b * d;
  float f = uFogDen * d * exp(-max(cam.y, 0.0) * b) * (abs(k) < 0.001 ? 1.0 : (1.0 - exp(-k)) / k);
  vec3 ext = exp(-f * vec3(0.72, 0.92, 1.22));
  return col * ext + skyBase(normalize(vec3(dir.x, max(dir.y, 0.015), dir.z))) * (1.0 - ext);
}`;

/** How much direct sun reaches a point: mountain shadows and drifting cloud shadows. */
export const SHADE_GLSL = /* glsl */`
uniform sampler2D uShadeTex, uDetail; uniform vec2 uCloudOff; uniform float uCloudShade, uCloudCover;
float sunReach(vec3 p) {
  vec2 uv = p.xz / ${WORLD.toFixed(1)} + 0.5;
  float H = texture2D(uShadeTex, uv).r;
  float lit = smoothstep(-5.0, 7.0, p.y - H);
  vec2 q = p.xz + uLightDir.xz / max(uLightDir.y, 0.2) * max(900.0 - p.y, 0.0);
  float n = texture2D(uDetail, (q - uCloudOff) / 7400.0).a * 0.62 + texture2D(uDetail, (q - uCloudOff) / 2300.0 + 0.37).r * 0.38;
  float e = mix(0.74, 0.36, uCloudCover);
  return lit * (1.0 - uCloudShade * smoothstep(e, e + 0.13, n) * step(p.y, 1400.0));
}`;

const LIGHTS = THREE.ShaderChunk.lights_fragment_begin.replace(
  'getDirectionalLightInfo( directionalLight, directLight );',
  'getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= swSun;');

const skyU = ['uSunDir', 'uLightDir', 'uZenith', 'uHoriz', 'uGlow', 'uSunCol', 'uAmbSky', 'uAmbGnd', 'uFogDen', 'uNight', 'uOvercast', 'uFlash', 'uTime'];
const shadeU = ['uShadeTex', 'uDetail', 'uCloudOff', 'uCloudShade', 'uCloudCover'];
export const pickU = (...names) => Object.fromEntries(names.flat().map((n) => [n, U[n]]));
export const SKY_UNIFORMS = skyU, SHADE_UNIFORMS = shadeU;

/**
 * Teach a built-in material about the shared atmosphere. Hooks are GLSL snippets:
 * vPars/vBegin/vWorld in the vertex stage, fPars/fColor/fNormal/fEmissive/fOut in the fragment stage.
 */
export function patch(mat, o = {}) {
  mat.fog = false;
  const uniforms = { ...pickU(skyU, shadeU, 'uWind', 'uWet'), ...(o.uniforms || {}) };
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uniforms);
    s.vertexShader = s.vertexShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vWP; uniform float uTime; uniform vec2 uWind;\n${o.vPars || ''}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n${o.vBegin || ''}`)
      .replace('#include <project_vertex>', `${o.vPre || ''}\n#include <project_vertex>\n{ vec4 w = vec4(transformed, 1.0);\n#ifdef USE_INSTANCING\n w = instanceMatrix * w;\n#endif\n vWP = (modelMatrix * w).xyz; }\n${o.vWorld || ''}`);
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vWP; uniform float uWet;\n${SKY_GLSL}\n${SHADE_GLSL}\n${o.fPars || ''}`)
      .replace('#include <color_fragment>', `#include <color_fragment>\n${o.fColor || ''}`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n${o.fNormal || ''}`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n${o.fEmissive || ''}`)
      .replace('#include <lights_fragment_begin>', `float swSun = sunReach(vWP);\n${o.fLight || ''}\n${LIGHTS}`)
      .replace('#include <opaque_fragment>', `${o.fOut || ''}\n#include <opaque_fragment>`)
      .replace('#include <fog_fragment>', o.noHaze ? '' : 'gl_FragColor.rgb = haze(gl_FragColor.rgb, vWP, cameraPosition);');
    if (o.after) o.after(s);
  };
  mat.customProgramCacheKey = () => o.key || 'sw';
  return mat;
}

// --- time of day --------------------------------------------------------------
const L = (hex, m = 1) => { const c = new Col(hex); return [c.r * m, c.g * m, c.b * m]; };
// Each row: sun height (sine), zenith, horizon, sun glow, direct light, ambient above, ambient below.
const DAY = [
  [-0.40, L(0x070d22, 0.8), L(0x14234a, 0.62), L(0x000000), L(0x8fb0ff, 0.95), L(0x3a559c, 0.95), L(0x1e2640, 0.7)],
  [-0.16, L(0x14245a, 0.7), L(0x4a3a6c, 0.7), L(0xff5a3a, 0.35), L(0x8fb0ff, 0.4), L(0x46589c, 0.95), L(0x262238, 0.7)],
  [-0.03, L(0x2c4a8e, 0.85), L(0xe07a62, 0.85), L(0xff6a2c, 1.25), L(0xff7440, 0.3), L(0x7a78b4, 0.85), L(0x3c2c34, 0.7)],
  [0.07, L(0x3a69b0, 0.95), L(0xffb37a, 1.0), L(0xff8a3a, 1.5), L(0xff9a56, 2.3), L(0x8f9ccc, 0.95), L(0x5c4638, 0.8)],
  [0.22, L(0x3576c6, 0.95), L(0xf3d6ae, 1.0), L(0xffc27a, 1.0), L(0xffcf96, 3.3), L(0x92b4e0, 1.0), L(0x6a5a42, 0.85)],
  [0.50, L(0x2469c4, 0.95), L(0xb4d8f0, 1.0), L(0xffe6b8, 0.65), L(0xfff0d8, 3.9), L(0x96c0ee, 1.05), L(0x6e6a4e, 0.9)],
  [1.00, L(0x1a5cbe, 0.95), L(0xa4d2f0, 1.0), L(0xfff2d8, 0.55), L(0xfff7ea, 4.2), L(0x9cc6f2, 1.1), L(0x74745a, 0.9)],
];

export const WEATHER = {
  clear:    { name: 'Clear', cover: 0.28, haze: 1, sun: 1, grey: 0, wind: 2.5, gust: 0.15, rain: 0, snow: 0, shade: 0.45 },
  fair:     { name: 'Fair cumulus', cover: 0.55, haze: 1.1, sun: 1, grey: 0.05, wind: 4, gust: 0.25, rain: 0, snow: 0, shade: 0.6 },
  breezy:   { name: 'Breezy', cover: 0.6, haze: 0.9, sun: 1, grey: 0.05, wind: 9, gust: 0.6, rain: 0, snow: 0, shade: 0.6 },
  haze:     { name: 'Golden haze', cover: 0.3, haze: 2.6, sun: 0.92, grey: 0, wind: 2, gust: 0.1, rain: 0, snow: 0, shade: 0.35 },
  mist:     { name: 'Sea mist', cover: 0.5, haze: 7.5, sun: 0.55, grey: 0.4, wind: 1.5, gust: 0.05, rain: 0, snow: 0, shade: 0.3 },
  rain:     { name: 'Rain', cover: 0.95, haze: 3, sun: 0.26, grey: 0.72, wind: 6.5, gust: 0.4, rain: 0.8, snow: 0, shade: 0.2 },
  storm:    { name: 'Thunderstorm', cover: 1, haze: 3.4, sun: 0.13, grey: 0.92, wind: 12, gust: 0.9, rain: 1, snow: 0, shade: 0.1, bolt: 1 },
  snow:     { name: 'Snowfall', cover: 0.85, haze: 3.2, sun: 0.42, grey: 0.6, wind: 3.5, gust: 0.25, rain: 0, snow: 1, shade: 0.2 },
};

export class Atmosphere {
  constructor(scene) {
    this.hour = 10; this.weather = { ...WEATHER.fair }; this.target = WEATHER.fair; this.key = 'fair';
    this.windDir = 2.2; this.flash = 0; this.nextBolt = 6; this.onBolt = null;
    this.sun = new THREE.DirectionalLight(0xffffff, 1);
    this.sun.castShadow = true;
    this.hemi = new THREE.HemisphereLight(0xffffff, 0x888888, 1);
    this.focus = new V3();
    scene.add(this.sun, this.sun.target, this.hemi);
    this.dome = makeDome(); scene.add(this.dome);
    this.setHour(10);
  }

  shadowSetup(size, extent) {
    const s = this.sun.shadow;
    s.mapSize.set(size, size); this.extent = extent;
    Object.assign(s.camera, { left: -extent, right: extent, top: extent, bottom: -extent, near: 10, far: 1800 });
    s.camera.updateProjectionMatrix(); s.bias = -0.0004; s.normalBias = 0.35 * extent / 150;
    if (s.map) { s.map.dispose(); s.map = null; }
  }

  setWeather(key, instant) { this.key = key; this.target = WEATHER[key] || WEATHER.fair; if (instant) Object.assign(this.weather, this.target, { bolt: this.target.bolt || 0 }); }

  setHour(h) {
    this.hour = ((h % 24) + 24) % 24;
    const a = ((this.hour - 6) / 12) * Math.PI;                       // 6:00 rises in the east, 18:00 sets in the west
    const e = Math.sin(a), tilt = 0.42;
    const d = U.uSunDir.value.set(Math.cos(a), e * Math.cos(tilt), e * Math.sin(tilt) + 0.12).normalize();
    const sy = d.y; let i = 0; while (i < DAY.length - 2 && sy > DAY[i + 1][0]) i++;
    const A = DAY[i], B = DAY[i + 1], t = sat((sy - A[0]) / (B[0] - A[0]));
    const w = this.weather, g = w.grey;
    const set = (u, k, m = 1, greyTo = 1) => {
      const r = [0, 1, 2].map((j) => lerp(A[k][j], B[k][j], t) * m);
      const l = (r[0] * 0.3 + r[1] * 0.59 + r[2] * 0.11) * greyTo;
      u.value.setRGB(lerp(r[0], l * 0.97, g), lerp(r[1], l, g), lerp(r[2], l * 1.06, g));
    };
    set(U.uZenith, 1, 1, lerp(1, 1.5, g)); set(U.uHoriz, 2, 1, lerp(1, 0.62, g)); set(U.uGlow, 3, 1 - g * 0.8);
    set(U.uAmbSky, 5, 1, lerp(1, 0.75, g)); set(U.uAmbGnd, 6, 1, 0.8);
    const moon = sy < -0.05;
    const L2 = U.uLightDir.value.copy(d); if (moon) L2.set(-d.x, Math.max(-d.y, 0.3), -d.z + 0.2).normalize();
    if (L2.y < 0.045) { L2.y = 0.045; L2.normalize(); }
    const cross = moon ? smooth(-0.05, -0.16, sy) : smooth(-0.045, 0.02, sy);
    set(U.uSunCol, 4, w.sun * cross);
    U.uNight.value = smooth(0.06, -0.12, sy);
    this.sun.color.copy(U.uSunCol.value); this.sun.intensity = 1;
    this.hemi.color.copy(U.uAmbSky.value); this.hemi.groundColor.copy(U.uAmbGnd.value); this.hemi.intensity = 1.25;
    this.isNight = U.uNight.value > 0.5;
  }

  /** Wind at a height, in m/s. The breeze veers and strengthens as you climb. */
  wind(y, out) {
    const w = this.weather, a = this.windDir + y * (this.veer ?? 0.0011), s = w.wind * (0.6 + 0.5 * sat(y / 600));
    return out.set(Math.cos(a) * s, 0, Math.sin(a) * s);
  }

  update(dt, focus) {
    const w = this.weather, T = this.target, k = 1 - Math.exp(-dt * 0.5);
    for (const n of ['cover', 'haze', 'sun', 'grey', 'wind', 'gust', 'rain', 'snow', 'shade']) w[n] += (T[n] - w[n]) * k;
    w.bolt = T.bolt || 0;
    this.setHour(this.hour);
    U.uTime.value += dt;
    U.uFogDen.value = 0.000062 * w.haze;
    U.uOvercast.value = w.grey; U.uCloudCover.value = w.cover; U.uCloudShade.value = w.shade * (1 - U.uNight.value * 0.6);
    U.uWet.value += ((w.rain > 0.3 ? 1 : 0) - U.uWet.value) * (1 - Math.exp(-dt * 0.12));
    U.uWind.value.set(Math.cos(this.windDir), Math.sin(this.windDir)).multiplyScalar(w.wind);
    U.uCloudOff.value.x += Math.cos(this.windDir) * w.wind * 1.6 * dt; U.uCloudOff.value.y += Math.sin(this.windDir) * w.wind * 1.6 * dt;
    if (w.bolt && (this.nextBolt -= dt) < 0) { this.flash = 1; this.nextBolt = 4 + Math.random() * 9; this.onBolt?.(); }
    this.flash = Math.max(0, this.flash - dt * 2.4);
    U.uFlash.value = this.flash * this.flash * (0.6 + 0.4 * Math.sin(U.uTime.value * 70));
    if (focus) this.focus.copy(focus);
    // Snap the shadow box to whole texels so edges never crawl.
    const Ld = U.uLightDir.value, s = this.sun, tex = (this.extent * 2) / s.shadow.mapSize.x;
    const right = new V3(0, 1, 0).cross(Ld).normalize(), up = new V3().crossVectors(Ld, right);
    const a = Math.round(this.focus.dot(right) / tex) * tex, b = Math.round(this.focus.dot(up) / tex) * tex, c = this.focus.dot(Ld);
    s.target.position.set(0, 0, 0).addScaledVector(right, a).addScaledVector(up, b).addScaledVector(Ld, c);
    s.position.copy(s.target.position).addScaledVector(Ld, 900);
    s.target.updateMatrixWorld();
  }
}

function makeDome() {
  const m = new THREE.ShaderMaterial({
    uniforms: pickU(skyU, 'uDetail', 'uAurora', 'uCloudOff', 'uCloudCover'), side: THREE.BackSide, depthWrite: false,
    vertexShader: `varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0); gl_Position = p.xyww; }`,
    fragmentShader: `varying vec3 vD; uniform sampler2D uDetail; uniform float uAurora, uCloudCover; uniform vec2 uCloudOff;
${SKY_GLSL}
float h31(vec3 p){ p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
vec3 stars(vec3 d) {
  vec3 col = vec3(0.0);
  for (int L = 0; L < 2; L++) {
    float s = L == 0 ? 120.0 : 260.0; vec3 q = d * s, id = floor(q), f = fract(q) - 0.5;
    float r = h31(id + float(L) * 17.0);
    if (r > 0.985) { float tw = 0.7 + 0.3 * sin(uTime * (2.0 + r * 50.0) + r * 900.0); col += smoothstep(0.36, 0.0, length(f)) * tw * (L == 0 ? 1.7 : 0.7) * mix(vec3(1.0, 0.82, 0.65), vec3(0.7, 0.85, 1.0), fract(r * 731.0)); }
  }
  // The milky way: a noisy band across the sky.
  float b = dot(d, normalize(vec3(0.55, 0.45, -0.7))), n = texture2D(uDetail, d.xz * 0.9 + d.y * 0.4).r;
  return col + vec3(0.34, 0.38, 0.6) * exp(-b * b * 22.0) * (0.1 + n * n * 0.5) * 0.5;
}
vec3 aurora(vec3 d) {
  if (d.y < 0.03) return vec3(0.0);
  vec3 c = vec3(0.0);
  for (int i = 0; i < 14; i++) {
    float t = (0.55 + float(i) * 0.045) / (d.y + 0.12); vec2 p = d.xz * t;
    float n = texture2D(uDetail, p * 0.05 + vec2(uTime * 0.0012, 0.0)).a, k = texture2D(uDetail, vec2(p.x * 0.09 + n * 0.35, p.y * 0.02 + uTime * 0.002)).g;
    float v = smoothstep(0.045, 0.0, abs(n - 0.5)) * (0.35 + k);
    c += v * mix(vec3(0.15, 1.0, 0.55), vec3(0.65, 0.25, 1.0), float(i) / 13.0) * exp(-float(i) * 0.12);
  }
  return c * 0.28 * smoothstep(0.03, 0.2, d.y);
}
void main(){
  vec3 d = normalize(vD), c = skyBase(d);
  float s = dot(d, uSunDir), open = 1.0 - uOvercast;
  float above = smoothstep(-0.02, 0.01, d.y);
  c += uGlow * smoothstep(0.99962, 0.99978, s) * 26.0 * open * above + uGlow * pow(max(s, 0.0), 900.0) * 3.0 * open;
  if (uNight > 0.01) {
    c += stars(d) * uNight * open * smoothstep(0.0, 0.25, d.y);
    vec3 md = normalize(vec3(-uSunDir.x, max(-uSunDir.y, 0.3), -uSunDir.z + 0.2)); float m = dot(d, md);
    float disc = smoothstep(0.99925, 0.9994, m);
    vec3 mr = normalize(cross(md, vec3(0.0, 1.0, 0.0))), mu = cross(mr, md); vec2 q = vec2(dot(d, mr), dot(d, mu)) * 24.0;
    float sea = texture2D(uDetail, q * 0.16 + 0.3).a;
    c = mix(c, vec3(1.9, 1.85, 1.65) * (0.62 + 0.5 * smoothstep(0.35, 0.6, sea)), disc * uNight * open);
    c += vec3(0.4, 0.5, 0.8) * pow(max(m, 0.0), 260.0) * 0.5 * uNight * open;
    if (uAurora > 0.01) c += aurora(d) * uAurora * uNight * open;
  }
  // High cirrus, combed out by the wind.
  if (d.y > 0.02) {
    vec2 p = d.xz / (d.y + 0.09);
    float n = texture2D(uDetail, p * vec2(0.05, 0.16) + uCloudOff * 0.00002).r * 0.6 + texture2D(uDetail, p * vec2(0.13, 0.4) + 0.3).r * 0.4;
    float w = smoothstep(0.52, 0.85, n + uCloudCover * 0.1) * smoothstep(0.02, 0.22, d.y) * 0.5;
    c = mix(c, uHoriz * 0.75 + uSunCol * 0.13 + uGlow * pow(max(s, 0.0), 6.0) * 0.5, w * open);
    // A solid deck when the weather closes in.
    float deck = texture2D(uDetail, p * 0.1 + uCloudOff * 0.00006).a * 0.6 + texture2D(uDetail, p * 0.31 + uCloudOff * 0.0001).r * 0.4;
    c = mix(c, c * mix(0.5, 1.25, deck), uOvercast * smoothstep(0.0, 0.2, d.y));
  }
  gl_FragColor = vec4(c, 1.0);
}`,
  });
  const g = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), m);
  g.frustumCulled = false; g.renderOrder = 50; g.name = 'dome';
  return g;
}

// --- cumulus --------------------------------------------------------------------
export class Clouds {
  constructor(scene, puffTex, count = 78) {
    const rng = Rng(909), R = 7600; this.R = R;
    this.clouds = []; const puffs = [];
    for (let i = 0; i < count; i++) {
      const size = rng.range(190, 470) * (rng() < 0.16 ? 1.5 : 1);
      const c = { x: rng.range(-R, R), z: rng.range(-R, R), y: rng.range(760, 1130), show: i / count, size };
      const n = Math.round(14 + size / 15), lobes = Array.from({ length: rng.int(2, 4) }, () => [rng.range(-0.8, 0.8), rng.range(-0.5, 0.5), rng.range(0.5, 1)]);
      for (let k = 0; k < n; k++) {
        const L = rng.pick(lobes), a = rng() * TAU, r = Math.sqrt(rng()) * 0.62, h = Math.pow(rng(), 1.5) * L[2] * (1 - r * 0.8);
        puffs.push({ c, dx: (L[0] + Math.cos(a) * r) * size, dz: (L[1] + Math.sin(a) * r) * size * 0.8, dy: h * size * 0.72, s: size * rng.range(0.34, 0.62) * (1 - h * 0.35), h, t: rng.int(0, 3), a: rng() * TAU, o: rng.range(0.7, 1) });
      }
      this.clouds.push(c);
    }
    for (const p of puffs) { const x = p.dx / p.c.size, y = p.dy / p.c.size * 1.6 - 0.1, z = p.dz / p.c.size, l = Math.hypot(x, y, z) || 1; p.nx = x / l; p.ny = y / l; p.nz = z / l; }
    this.puffs = puffs; const n = puffs.length; this.n = n;
    const g = new THREE.InstancedBufferGeometry(); g.index = new THREE.BufferAttribute(new Uint16Array([0, 1, 2, 2, 1, 3]), 1);
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, -1, 1, 0, 1, 1, 0]), 3));
    this.A = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4).setUsage(THREE.DynamicDrawUsage);
    this.B = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4).setUsage(THREE.DynamicDrawUsage);
    this.C = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage); g.setAttribute('iC', this.C); g.setAttribute('iA', this.A); g.setAttribute('iB', this.B); g.instanceCount = n; this.geo = g;
    this.mat = new THREE.ShaderMaterial({
      uniforms: { ...pickU(skyU, 'uHeight'), uPuff: { value: puffTex }, uAlpha: { value: 1 } }, transparent: true, depthWrite: false,
      vertexShader: `attribute vec4 iA, iB; attribute vec3 iC; varying vec3 vC; varying vec2 vUv; varying vec4 vB; varying vec3 vWP, vR, vU2; varying float vFade;
void main(){
  vec3 R = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), Up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  float c = cos(iB.y), s = sin(iB.y); vec2 q = mat2(c, s, -s, c) * position.xy;
  vR = R * c + Up * s; vU2 = -R * s + Up * c;
  vec3 w = iA.xyz + (R * q.x + Up * q.y) * iA.w;
  float d = distance(iA.xyz, cameraPosition); vFade = smoothstep(iA.w * 0.25, iA.w * 1.3 + 30.0, d) * iB.w;
  vWP = w; vB = iB; vC = iC; vUv = (position.xy * 0.5 + 0.5 + vec2(mod(iB.x, 2.0), floor(iB.x / 2.0))) * 0.5;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
  if (vFade < 0.004) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}`,
      fragmentShader: `varying vec2 vUv; varying vec4 vB; varying vec3 vC; varying vec3 vWP, vR, vU2; varying float vFade; uniform sampler2D uPuff, uHeight; uniform float uAlpha;
${SKY_GLSL}
void main(){
  vec4 t = texture2D(uPuff, vUv); float a = t.a * vFade * uAlpha; if (a < 0.006) discard;
  vec3 V = normalize(cameraPosition - vWP), n = t.xyz * 2.0 - 1.0;
  vec3 N = normalize((vR * n.x + vU2 * n.y + V * n.z) * 0.75 + vC * 0.85);
  float ground = texture2D(uHeight, vWP.xz / ${WORLD.toFixed(1)} + 0.5).r; a *= smoothstep(0.0, 70.0, vWP.y - ground);
  float df = dot(N, uLightDir) * 0.5 + 0.5, h = vB.z;
  float lit = df * df * mix(0.45, 1.0, smoothstep(0.0, 0.5, h + N.y * 0.3));
  vec3 amb = mix(uAmbGnd * 0.4 + uAmbSky * 0.42, uAmbSky * 0.86 + uHoriz * 0.18, clamp(N.y * 0.4 + 0.45 + h * 0.4, 0.0, 1.0));
  vec3 col = amb * mix(0.95, 0.62, uOvercast) + uSunCol * lit * 0.3 * mix(1.0, 0.5, uOvercast);
  float back = pow(max(dot(-V, uSunDir), 0.0), 7.0);
  col += uGlow * back * (1.0 - t.a * 0.75) * 1.5 * (1.0 - uOvercast);
  float moon = dot(col, vec3(0.3, 0.5, 0.2)); col = mix(col, moon * vec3(0.8, 0.92, 1.12) * 0.8, uNight * 0.72);
  col = haze(col + uFlash * 0.35, vWP, cameraPosition);
  gl_FragColor = vec4(col, a);
}`,
    });
    this.mesh = new THREE.Mesh(g, this.mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = 60; scene.add(this.mesh);
    this.order = Uint16Array.from({ length: n }, (_, i) => i); this.dist = new Float32Array(n); this.tick = 0;
  }

  update(dt, atmos, cam, all = true) {
    const w = U.uWind.value, R = this.R, cover = atmos.weather.cover;
    for (const c of this.clouds) {
      c.x += w.x * 1.6 * dt; c.z += w.y * 1.6 * dt;
      if (c.x > R) c.x -= 2 * R; else if (c.x < -R) c.x += 2 * R;
      if (c.z > R) c.z -= 2 * R; else if (c.z < -R) c.z += 2 * R;
      // Clouds swell and thin with the weather, and melt before they wrap around.
      c.o = smooth(c.show - 0.04, c.show + 0.05, cover) * smooth(R, R * 0.9, Math.max(Math.abs(c.x), Math.abs(c.z)));
    }
    const P = this.puffs, D = this.dist, A = this.A.array, B = this.B.array, N = this.C.array;
    if (this.tick++ % 5 === 0) {
      for (let i = 0; i < this.n; i++) { const p = P[i]; D[i] = (p.c.x + p.dx - cam.x) ** 2 + (p.c.y + p.dy - cam.y) ** 2 + (p.c.z + p.dz - cam.z) ** 2; }
      this.order.sort((a, b) => D[b] - D[a]);
    }
    for (let k = 0; k < this.n; k++) {
      const p = P[this.order[k]], c = p.c, j = k * 4;
      A[j] = c.x + p.dx; A[j + 1] = c.y + p.dy; A[j + 2] = c.z + p.dz; A[j + 3] = p.s;
      N[k * 3] = p.nx; N[k * 3 + 1] = p.ny; N[k * 3 + 2] = p.nz; B[j] = p.t; B[j + 1] = p.a; B[j + 2] = p.h; B[j + 3] = p.o * c.o;
    }
    this.A.needsUpdate = this.B.needsUpdate = this.C.needsUpdate = true;
  }

  /** How thick the cloud is at a point (0..1), for whiteouts and turbulence. */
  density(p) {
    let d = 0;
    for (const q of this.puffs) {
      if (q.c.o < 0.1) continue;
      const x = q.c.x + q.dx - p.x, y = q.c.y + q.dy - p.y, z = q.c.z + q.dz - p.z, r = q.s * 0.72, e = x * x + y * y + z * z;
      if (e < r * r) d += (1 - Math.sqrt(e) / r) * q.c.o;
    }
    return clamp(d * 0.9, 0, 1);
  }
}

// --- rain and snow ----------------------------------------------------------------
export class Precipitation {
  constructor(scene, n = 5200) {
    const rng = Rng(3), g = new THREE.InstancedBufferGeometry(), s = new Float32Array(n * 4);
    for (let i = 0; i < n * 4; i++) s[i] = rng();
    g.index = new THREE.BufferAttribute(new Uint16Array([0, 1, 2, 2, 1, 3]), 1);
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, 0, 0, 1, 0, 0, -1, 1, 0, 1, 1, 0]), 3));
    g.setAttribute('iS', new THREE.InstancedBufferAttribute(s, 4)); g.instanceCount = n; this.n = n;
    this.mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide,
      uniforms: { ...pickU('uTime', 'uWind', 'uAmbSky', 'uSunCol'), uSnow: { value: 0 }, uAmt: { value: 0 }, uVel: { value: new V3() }, uFall: { value: new V3() } },
      vertexShader: `attribute vec4 iS; uniform float uTime, uSnow, uAmt; uniform vec3 uVel, uFall; varying float vA; varying vec2 vQ;
void main(){
  float B = uSnow > 0.5 ? 34.0 : 44.0;
  vec3 p = iS.xyz * B + uFall; 
  if (uSnow > 0.5) p += vec3(sin(uTime * 0.9 + iS.w * 40.0), 0.0, cos(uTime * 0.7 + iS.x * 40.0)) * 0.7;
  p = mod(p - cameraPosition, B) - B * 0.5;
  vec3 v = uVel; float sp = max(length(v), 0.01);
  vec3 dir = v / sp, side = normalize(cross(dir, normalize(p) + 1e-4));
  float len = uSnow > 0.5 ? clamp(sp * 0.006, 0.035, 0.5) : clamp(sp * 0.03, 0.25, 1.7), wd = uSnow > 0.5 ? max(0.045, length(p) * 0.0026) : max(0.012, length(p) * 0.0011);
  vec3 w = cameraPosition + p + side * position.x * wd + dir * (position.y - 0.5) * len;
  vQ = position.xy; vA = step(iS.w, uAmt) * smoothstep(B * 0.5, B * 0.3, length(p)) * smoothstep(0.6, 2.5, length(p));
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
}`,
      fragmentShader: `uniform vec3 uAmbSky, uSunCol; uniform float uSnow; varying float vA; varying vec2 vQ;
void main(){ float e = (1.0 - vQ.x * vQ.x) * smoothstep(0.0, 0.2, vQ.y) * smoothstep(1.0, 0.7, vQ.y); if (uSnow > 0.5) e = smoothstep(1.0, 0.35, length(vec2(vQ.x, vQ.y * 2.0 - 1.0)));
  gl_FragColor = vec4((uAmbSky * 1.5 + uSunCol * 0.25 + 0.05) * (uSnow > 0.5 ? 1.9 : 1.5), vA * e * (uSnow > 0.5 ? 0.95 : 0.55)); }`,
    });
    this.mesh = new THREE.Mesh(g, this.mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = 80; this.mesh.visible = false; scene.add(this.mesh);
  }

  update(dt, atmos, camVel) {
    const w = atmos.weather, amt = Math.max(w.rain, w.snow), u = this.mat.uniforms; this.mesh.visible = amt > 0.02; if (!this.mesh.visible) return;
    const snow = w.snow > w.rain; u.uSnow.value = snow ? 1 : 0; u.uAmt.value = amt;
    const fall = new V3(U.uWind.value.x, snow ? -2.4 : -21, U.uWind.value.y);
    u.uFall.value.addScaledVector(fall, dt); u.uVel.value.copy(fall).sub(camVel);
  }
}
