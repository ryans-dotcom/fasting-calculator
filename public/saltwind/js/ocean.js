// The sea: a camera-centred disc with rolling swell, clear shallows, foam and island reflections.
import * as THREE from '../vendor/three.module.min.js';
import { WORLD } from './layout.js';
import { U, SKY_GLSL, SHADE_GLSL, SKY_UNIFORMS, SHADE_UNIFORMS, pickU } from './atmos.js';
import { TAU } from './math.js';

const WAVES = [[0.9, 0.44, 92, 0.42], [-0.35, 0.94, 57, 0.26], [0.99, -0.12, 34, 0.15], [0.3, -0.95, 21, 0.08]];

export class Ocean {
  constructor(scene) {
    const rings = 150, seg = 160, P = new Float32Array((rings * seg + 1) * 3), idx = [];
    for (let i = 0; i < rings; i++) { const r = 1.6 * Math.pow(1.0645, i) + i * 0.7 - 0.8; for (let j = 0; j < seg; j++) { const a = ((j + (i & 1) * 0.5) / seg) * TAU, k = (i * seg + j + 1) * 3; P[k] = Math.cos(a) * r; P[k + 2] = Math.sin(a) * r; } }
    for (let j = 0; j < seg; j++) idx.push(0, 1 + ((j + 1) % seg), 1 + j);
    for (let i = 0; i < rings - 1; i++) for (let j = 0; j < seg; j++) { const a = 1 + i * seg + j, b = 1 + i * seg + ((j + 1) % seg), c = a + seg, d = b + seg; idx.push(a, b, c, b, d, c); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setIndex(idx);
    this.mat = new THREE.ShaderMaterial({
      uniforms: { ...pickU(SKY_UNIFORMS, SHADE_UNIFORMS, 'uHeight', 'uGround', 'uWater', 'uWind', 'uWet'), uC: { value: new THREE.Vector2() }, uSwell: { value: 1 }, uRefl: { value: 1 } },
      vertexShader: `uniform vec2 uC; uniform float uTime, uSwell; uniform sampler2D uHeight; varying vec3 vWP; varying vec2 vG; varying float vCrest;
void main(){
  vec2 q = position.xz + uC; float d = length(position.xz), depth = -texture2D(uHeight, q / ${WORLD.toFixed(1)} + 0.5).r;
  float calm = smoothstep(0.3, 14.0, depth) * smoothstep(2600.0, 300.0, d) * uSwell; vec3 p = vec3(q.x, 0.0, q.y); vec2 gr = vec2(0.0); float cr = 0.0;
  ${WAVES.map(([x, z, l, a]) => `{ vec2 k = vec2(${x.toFixed(3)}, ${z.toFixed(3)}) * ${(TAU / l).toFixed(5)}; float ph = dot(k, q) - uTime * ${Math.sqrt(9.8 * TAU / l).toFixed(4)}, A = ${a.toFixed(3)} * calm; p.y += A * sin(ph); p.xz -= normalize(k) * A * 0.8 * cos(ph); gr += k * A * cos(ph); cr += sin(ph) * ${(a / 0.91).toFixed(3)}; }`).join('\n  ')}
  vWP = p; vG = gr; vCrest = cr * calm; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,
      fragmentShader: `uniform sampler2D uHeight, uGround, uWater; uniform vec2 uWind; uniform float uSwell, uRefl, uWet; varying vec3 vWP; varying vec2 vG; varying float vCrest;
${SKY_GLSL}
${SHADE_GLSL}
void main(){
  vec3 V = cameraPosition - vWP; float dist = length(V); V /= dist; vec2 q = vWP.xz, uv = q / ${WORLD.toFixed(1)} + 0.5;
  float inside = step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0);
  float depth = max(mix(60.0, vWP.y - texture2D(uHeight, uv).r, inside), 0.0);
  float t = uTime, fade = smoothstep(4500.0, 200.0, dist);
  vec2 a = texture2D(uWater, q / 37.0 + vec2(t * 0.021, t * 0.013)).rg + texture2D(uWater, q.yx / 23.0 - vec2(t * 0.017, -t * 0.024)).rg - 1.0;
  vec2 b = texture2D(uWater, q / 7.3 + vec2(-t * 0.055, t * 0.041)).rg * 2.0 - 1.0, c = texture2D(uWater, q / 310.0 + t * 0.003).rg * 2.0 - 1.0;
  float wind = clamp(length(uWind) * 0.11, 0.25, 1.4), cat = 0.55 + 0.75 * smoothstep(0.35, 0.65, texture2D(uDetail, q / 900.0 - t * 0.002).a);
  vec2 sl = (a * 0.24 + b * 0.2 * smoothstep(420.0, 30.0, dist) + c * 0.2) * wind * cat * mix(0.35, 1.0, fade);
  vec3 N = normalize(vec3(-vG.x - sl.x, 1.0, -vG.y - sl.y));
  float ndv = max(dot(N, V), 0.02), F = 0.02 + 0.98 * pow(1.0 - ndv, 5.0) * mix(0.72, 1.0, fade);
  float sun = sunReach(vWP);
  // Look down through the water at the sea bed.
  float path = depth / max(V.y, 0.28);
  vec3 bed = texture2D(uGround, uv + N.xz * 0.0006 * clamp(depth, 0.0, 3.0)).rgb;
  float ca = texture2D(uWater, q / 11.0 + N.xz * 0.4 + t * 0.012).b * texture2D(uWater, q / 8.3 - t * 0.016).b;
  vec3 light = uSunCol * sun * max(uLightDir.y, 0.0) * 0.33 + uAmbSky * 0.5;
  bed *= light * (1.0 + ca * 2.4 * smoothstep(6.0, 1.0, depth) * smoothstep(320.0, 40.0, dist) * sun);
  vec3 absorb = exp(-path * vec3(0.30, 0.055, 0.042));
  vec3 deep = vec3(0.004, 0.055, 0.105) + vec3(0.0, 0.05, 0.045) * smoothstep(26.0, 6.0, depth);
  float sss = pow(max(dot(V, -uLightDir), 0.0), 3.0) * max(vCrest, 0.0) * 0.5;
  vec3 body = bed * absorb + (deep + vec3(0.02, 0.16, 0.13) * sss) * light * 1.55 * (1.0 - absorb);
  // Reflections: the sky, plus a short march against the height map for coastlines and peaks.
  vec3 R = reflect(-V, N); R.y = abs(R.y) + 0.01; vec3 sky = skyBase(normalize(R));
  if (uRefl > 0.5) {
    vec3 RR = normalize(reflect(-V, normalize(mix(vec3(0.0, 1.0, 0.0), N, 0.35)))); RR.y = max(RR.y, 0.004); float s = 12.0;
    for (int i = 0; i < 14; i++) { vec3 p = vWP + RR * s; vec2 pu = p.xz / ${WORLD.toFixed(1)} + 0.5; float H = texture2D(uHeight, pu).r;
      if (H > p.y && H > 0.5) { vec3 g = texture2D(uGround, pu).rgb * (uSunCol * sunReach(vec3(p.x, H + 2.0, p.z)) * 0.24 + uAmbSky * 0.4); sky = mix(sky, haze(g, p, vWP), smoothstep(0.0, 14.0, H - p.y) * 0.85); break; } s *= 1.42; }
  }
  vec3 col = mix(body, sky, F);
  vec3 H2 = normalize(uLightDir + V); float rough = mix(900.0, 90.0, smoothstep(100.0, 3500.0, dist));
  float nh = max(dot(normalize(vec3(N.x * 1.4, N.y, N.z * 1.4)), H2), 0.0);
  col += uSunCol * pow(nh, rough) * mix(5.0, 1.3, smoothstep(100.0, 3500.0, dist)) * sun * (1.0 - uOvercast * 0.8);
  // Foam: lace on breaking crests, and sets of waves sliding up the beach.
  float lace = texture2D(uWater, q / 9.0 + N.xz * 0.2).b * 0.6 + texture2D(uWater, q / 3.7 - t * 0.01).b * 0.55;
  float nn = texture2D(uDetail, q / 120.0).r;
  float setw = sin(depth * 2.1 + t * 0.85 + nn * 7.0), surf = smoothstep(3.4, 0.4, depth) * smoothstep(0.35, 1.0, setw) + smoothstep(0.55, 0.05, depth);
  float cap = smoothstep(0.62, 0.95, vCrest * 0.5 + texture2D(uDetail, q / 73.0 + t * 0.008).r * 0.9 + wind * 0.22 - 0.28) * smoothstep(0.55, 1.15, wind) * fade;
  float foam = clamp(surf * smoothstep(0.25, 0.75, lace + surf * 0.35) + cap * smoothstep(0.35, 0.8, lace), 0.0, 1.0) * smoothstep(3500.0, 900.0, dist);
  col = mix(col, (uSunCol * sun * 0.27 + uAmbSky * 0.75), foam * 0.88);
  if (uWet > 0.05) { float rp = texture2D(uDetail, q * 0.7 + floor(t * 9.0) * 0.37).b; col += uAmbSky * smoothstep(0.86, 0.95, rp) * uWet * smoothstep(90.0, 10.0, dist) * 0.5; }
  gl_FragColor = vec4(haze(col, vWP, cameraPosition), 1.0);
}`,
    });
    this.mesh = new THREE.Mesh(g, this.mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = 40; this.mesh.name = 'sea'; scene.add(this.mesh);
  }
  /** Call before drawing each view, since the disc is centred on that view's camera. */
  centre(cam) { this.mat.uniforms.uC.value.set(Math.round(cam.position.x / 4) * 4, Math.round(cam.position.z / 4) * 4); }
  update(wind) { this.mat.uniforms.uSwell.value = 0.55 + wind * 0.13; }
  /** Height of the moving surface, for floats, hulls and splashes. */
  static level(x, z, t = U.uTime.value, swell = 1) {
    let y = 0; for (const [a, b, l, A] of WAVES) { const k = TAU / l; y += A * Math.sin((a * x + b * z) * k - t * Math.sqrt(9.8 * k)); } return y * swell;
  }
}
