// Renderer and post-processing: HDR target, bloom, light shafts, grading, vignette and speed blur.
import * as THREE from '../vendor/three.module.min.js';
import { U } from './atmos.js';
import { clamp } from './math.js';

const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
const pass = (fragmentShader, uniforms) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader, uniforms, depthTest: false, depthWrite: false });

export const QUALITY = {
  low:    { name: 'Low',    scale: 0.7,  msaa: 0, shadow: 1024, extent: 110, lod: 0.55, trees: 0.45, near: 110, grass: 0,    bloom: 1, rays: 0, refl: 0, clouds: 0.55 },
  medium: { name: 'Medium', scale: 0.85, msaa: 2, shadow: 2048, extent: 150, lod: 0.8,  trees: 0.75, near: 170, grass: 0.5,  bloom: 1, rays: 1, refl: 1, clouds: 0.8 },
  high:   { name: 'High',   scale: 1,    msaa: 4, shadow: 2048, extent: 170, lod: 1,    trees: 1,    near: 260, grass: 1,    bloom: 1, rays: 1, refl: 1, clouds: 1 },
  ultra:  { name: 'Ultra',  scale: 1.25, msaa: 4, shadow: 4096, extent: 240, lod: 1.6,  trees: 1,    near: 420, grass: 1.4,  bloom: 1, rays: 1, refl: 1, clouds: 1 },
};

export class Gfx {
  constructor(canvas) {
    const r = this.r = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false });
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.toneMapping = THREE.NoToneMapping; r.autoClear = false; r.info.autoReset = false;
    r.outputColorSpace = THREE.SRGBColorSpace;
    this.q = QUALITY.high; this.dyn = 1; this.targets = null; this.slow = 0; this.views = 1;
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.scene = new THREE.Scene(); this.scene.add(this.quad); this.cam = new THREE.Camera(); this.quad.frustumCulled = false;
    this.mats();
  }

  mats() {
    const v2 = () => ({ value: new THREE.Vector2() }), T = () => ({ value: null });
    this.mBright = pass(`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; void main(){ vec3 c = vec3(0.0); 
      for (int i = 0; i < 4; i++) { vec2 o = vec2(float(i % 2) - 0.5, float(i / 2) - 0.5) * 2.0; vec3 s = min(texture2D(t, vUv + o * px).rgb, vec3(24.0)); c += s / (1.0 + dot(s, vec3(0.2))); }
      c *= 0.25; float l = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c * smoothstep(0.95, 2.2, l), 1.0); }`, { t: T(), px: v2() });
    this.mDown = pass(`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; void main(){ vec3 c = texture2D(t, vUv).rgb * 4.0;
      c += texture2D(t, vUv + px).rgb + texture2D(t, vUv - px).rgb + texture2D(t, vUv + vec2(px.x, -px.y)).rgb + texture2D(t, vUv + vec2(-px.x, px.y)).rgb; gl_FragColor = vec4(c / 8.0, 1.0); }`, { t: T(), px: v2() });
    this.mUp = pass(`varying vec2 vUv; uniform sampler2D t, base; uniform vec2 px; uniform float k; void main(){ vec3 c = vec3(0.0);
      c += texture2D(t, vUv + vec2(-px.x * 2.0, 0.0)).rgb + texture2D(t, vUv + vec2(px.x * 2.0, 0.0)).rgb + texture2D(t, vUv + vec2(0.0, px.y * 2.0)).rgb + texture2D(t, vUv + vec2(0.0, -px.y * 2.0)).rgb;
      c += (texture2D(t, vUv + px).rgb + texture2D(t, vUv - px).rgb + texture2D(t, vUv + vec2(px.x, -px.y)).rgb + texture2D(t, vUv + vec2(-px.x, px.y)).rgb) * 2.0;
      gl_FragColor = vec4(texture2D(base, vUv).rgb + c / 12.0 * k, 1.0); }`, { t: T(), base: T(), px: v2(), k: { value: 1 } });
    this.mRays = pass(`varying vec2 vUv; uniform sampler2D t, d; uniform vec2 sun; uniform float amt; uniform vec3 tint; void main(){
      vec2 dl = (sun - vUv) / 40.0; vec2 p = vUv + dl * fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453); float a = 0.0, w = 1.0;
      for (int i = 0; i < 40; i++) { float sky = step(0.99999, texture2D(d, p).r); vec3 c = texture2D(t, p).rgb; a += sky * w * clamp(dot(c, vec3(0.33)) - 0.35, 0.0, 3.0); w *= 0.965; p += dl; }
      float r = length((vUv - sun) * vec2(1.5, 1.0)); gl_FragColor = vec4(tint * a / 40.0 * amt * smoothstep(1.3, 0.0, r), 1.0); }`, { t: T(), d: T(), sun: v2(), amt: { value: 0 }, tint: { value: new THREE.Color() } });
    this.mFinal = pass(`varying vec2 vUv; uniform sampler2D t, b, ra; uniform float expo, vig, speed, white, sat, time, warm, lens, fade; uniform vec3 whiteC; uniform vec2 res;
      vec3 aces(vec3 x) { x *= 0.62; return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
      float h(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      void main(){
        vec2 uv = vUv, q = uv - 0.5;
        if (lens > 0.01) { // raindrops on the glass
          vec2 g = uv * vec2(res.x / res.y, 1.0) * 9.0; vec2 id = floor(g), f = fract(g) - 0.5; float r = h(id), life = fract(time * 0.25 + r);
          vec2 o = f - (vec2(h(id + 3.0), h(id + 7.0)) - 0.5) * 0.6; o.y += life * life * 0.25; float m = smoothstep(0.13 * r, 0.0, length(o)) * step(1.0 - lens * 0.55, r) * (1.0 - life);
          uv += o * m * 0.55; }
        vec3 c;
        if (speed > 0.01) { c = vec3(0.0); float r2 = dot(q, q); for (int i = 0; i < 6; i++) { float k = (float(i) + h(gl_FragCoord.xy + time)) / 6.0 * speed * r2 * 0.22; c += texture2D(t, uv - q * k).rgb; } c /= 6.0; }
        else c = texture2D(t, uv).rgb;
        c += texture2D(b, uv).rgb * 0.16 + texture2D(ra, uv).rgb;
        c = mix(c, whiteC, white);
        c *= expo; c = aces(c);
        float l = dot(c, vec3(0.2126, 0.7152, 0.0722)); c = mix(vec3(l), c, sat);
        c = mix(c, c * c * (3.0 - 2.0 * c), 0.22);
        c *= mix(vec3(1.0), vec3(1.035, 1.0, 0.955), warm); c += vec3(0.0, 0.006, 0.014) * (1.0 - l);
        c *= 1.0 - vig * smoothstep(0.18, 0.72, dot(q, q) * 1.55);
        c = pow(c, vec3(1.0 / 2.2)) + (h(gl_FragCoord.xy + fract(time)) - 0.5) / 255.0;
        gl_FragColor = vec4(c * fade, 1.0); }`,
      { t: T(), b: T(), ra: T(), expo: { value: 1 }, vig: { value: 0.5 }, speed: { value: 0 }, white: { value: 0 }, whiteC: { value: new THREE.Color() }, sat: { value: 1.08 }, time: { value: 0 }, warm: { value: 0.6 }, lens: { value: 0 }, fade: { value: 1 }, res: v2() });
    for (const m of [this.mBright, this.mDown, this.mUp, this.mRays, this.mFinal]) m.toneMapped = false;
  }

  setQuality(key) { this.key = key; this.q = QUALITY[key] || QUALITY.high; this.dyn = 1; this.free(); }
  free() { if (this.targets) { this.targets.main.depthTexture?.dispose(); for (const t of [this.targets.main, this.targets.rays, ...this.targets.mips, ...this.targets.ups]) t.dispose(); } this.targets = null; }

  resize(w, h, dpr, views = 1) {
    this.w = w; this.h = h; this.views = views; this.dpr = Math.min(dpr, 2);
    this.r.setPixelRatio(1); this.r.setSize(Math.round(w * this.dpr), Math.round(h * this.dpr), false); this.free();
  }

  ensure() {
    const vw = this.views === 2 && this.w >= this.h ? this.w / 2 : this.w, vh = this.views === 2 && this.w < this.h ? this.h / 2 : this.h;
    const k = this.dpr * this.q.scale * this.dyn, cap = Math.min(1, Math.sqrt(4.2e6 / (vw * vh * k * k)));
    const W = Math.max(64, Math.round(vw * k * cap)), H = Math.max(64, Math.round(vh * k * cap));
    if (this.targets && this.targets.W === W && this.targets.H === H) return this.targets;
    this.free();
    const opt = { type: THREE.HalfFloatType, magFilter: THREE.LinearFilter, minFilter: THREE.LinearFilter, depthBuffer: false };
    const main = new THREE.WebGLRenderTarget(W, H, { ...opt, depthBuffer: true, samples: this.q.msaa });
    main.depthTexture = new THREE.DepthTexture(W, H, THREE.UnsignedIntType);
    const mips = [], ups = []; let a = W >> 1, b = H >> 1;
    for (let i = 0; i < 6 && a > 6 && b > 6; i++) { mips.push(new THREE.WebGLRenderTarget(a, b, opt)); ups.push(new THREE.WebGLRenderTarget(a, b, opt)); a >>= 1; b >>= 1; }
    const rays = new THREE.WebGLRenderTarget(Math.max(8, W >> 2), Math.max(8, H >> 2), opt);
    return (this.targets = { W, H, main, mips, ups, rays });
  }

  blit(mat, target) { this.quad.material = mat; this.r.setRenderTarget(target); this.r.render(this.scene, this.cam); }

  /** Draw one view into a rectangle (fractions of the canvas, origin at the bottom left). */
  render(scene, camera, rect, fx) {
    const r = this.r, T = this.ensure();
    r.setRenderTarget(T.main); r.clear(true, true, false); r.render(scene, camera);
    // bloom
    this.mBright.uniforms.t.value = T.main.texture; this.mBright.uniforms.px.value.set(1 / T.W, 1 / T.H); this.blit(this.mBright, T.mips[0]);
    for (let i = 1; i < T.mips.length; i++) { const s = T.mips[i - 1]; this.mDown.uniforms.t.value = s.texture; this.mDown.uniforms.px.value.set(1 / s.width, 1 / s.height); this.blit(this.mDown, T.mips[i]); }
    let last = T.mips[T.mips.length - 1];
    for (let i = T.mips.length - 2; i >= 0; i--) { const u = this.mUp.uniforms; u.t.value = last.texture; u.base.value = T.mips[i].texture; u.px.value.set(0.5 / last.width, 0.5 / last.height); u.k.value = 0.95; this.blit(this.mUp, T.ups[i]); last = T.ups[i]; }
    // light shafts from a visible sun
    let rays = 0; const sp = new THREE.Vector3().copy(U.uSunDir.value).multiplyScalar(5000).add(camera.position).project(camera);
    if (this.q.rays && sp.z < 1 && Math.abs(sp.x) < 1.5 && Math.abs(sp.y) < 1.5 && U.uSunDir.value.y > -0.02) {
      rays = (1 - U.uOvercast.value) * clamp(1.5 - Math.max(Math.abs(sp.x), Math.abs(sp.y)), 0, 1) * (0.35 + 0.9 * Math.exp(-U.uSunDir.value.y * 4));
      const u = this.mRays.uniforms; u.t.value = T.main.texture; u.d.value = T.main.depthTexture; u.sun.value.set(sp.x * 0.5 + 0.5, sp.y * 0.5 + 0.5); u.amt.value = rays * 0.55; u.tint.value.copy(U.uGlow.value); this.blit(this.mRays, T.rays);
    }
    if (!rays) { r.setRenderTarget(T.rays); r.clear(true, false, false); }
    const f = this.mFinal.uniforms, W = r.domElement.width, H = r.domElement.height;
    f.t.value = T.main.texture; f.b.value = last.texture; f.ra.value = T.rays.texture; f.res.value.set(T.W, T.H); f.time.value = U.uTime.value % 61;
    f.expo.value = 1.02 + U.uNight.value * 0.75 + U.uOvercast.value * 0.16; f.warm.value = 1 - U.uNight.value;
    f.speed.value = fx.speed || 0; f.white.value = fx.white || 0; f.whiteC.value.copy(U.uAmbSky.value).multiplyScalar(0.9).lerp(U.uHoriz.value, 0.5); f.lens.value = fx.lens || 0; f.sat.value = fx.sat ?? 1.1; f.vig.value = fx.vig ?? 0.42; f.fade.value = fx.fade ?? 1;
    r.setRenderTarget(null); this.quad.material = this.mFinal;
    r.setViewport(rect[0] * W, rect[1] * H, rect[2] * W, rect[3] * H); r.setScissor(rect[0] * W, rect[1] * H, rect[2] * W, rect[3] * H); r.setScissorTest(true);
    r.render(this.scene, this.cam); r.setScissorTest(false); r.setViewport(0, 0, W, H);
  }

  /** Trim resolution when frames run long, and win it back when there is headroom. */
  adapt(ms) {
    if (this.fixed) return; this.avg = this.avg ? this.avg * 0.95 + ms * 0.05 : ms;
    if ((this.slow += 1) < 90) return; this.slow = 0;
    if (this.avg > 21 && this.dyn > 0.5) this.dyn = Math.max(0.5, this.dyn - 0.12);
    else if (this.avg < 13.5 && this.dyn < 1) this.dyn = Math.min(1, this.dyn + 0.06);
  }
}
