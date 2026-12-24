// Renderer core: quality tiers, HDR targets, fullscreen passes, shared uniforms.
import * as THREE from '../vendor/three.module.min.js';
import { FULLSCREEN_VS } from './glsl.js';
import { asset } from './util.js';

export const TIERS = {
  low: { name: 'Low', dpr: 1, scale: .75, msaa: 0, fft: 128, cols: 340, rows: 190, env: 1024, shadow: 1024, particles: 2600, terrain: 180, godrays: false, bloom: 4 },
  medium: { name: 'Medium', dpr: 1.25, scale: 1, msaa: 0, fft: 128, cols: 480, rows: 240, env: 1024, shadow: 1024, particles: 5200, terrain: 260, godrays: true, bloom: 5 },
  high: { name: 'High', dpr: 1.5, scale: 1, msaa: 4, fft: 256, cols: 640, rows: 300, env: 2048, shadow: 2048, particles: 8000, terrain: 384, godrays: true, bloom: 6 },
  ultra: { name: 'Ultra', dpr: 2, scale: 1, msaa: 4, fft: 256, cols: 860, rows: 380, env: 2048, shadow: 2048, particles: 12000, terrain: 512, godrays: true, bloom: 6 },
};

export const SH = {
  uTime: { value: 0 }, uSunDir: { value: new THREE.Vector3(0, 1, 0) }, uSunCol: { value: new THREE.Vector3(5, 5, 5) },
  uEnv: { value: null }, uEnvMax: { value: 10 }, uAmb: { value: 1 },
  uFogD: { value: .00012 }, uFogTint: { value: new THREE.Vector3(1, 1, 1) }, uFlash: { value: 0 },
  uXc: { value: 0 }, uV: { value: 7 }, uWz: { value: 0 }, uH0: { value: 2 }, uRag: { value: 1 },
  uProf: { value: null }, uSect: { value: null },
  uRes: { value: new THREE.Vector2(1, 1) }, uNear: { value: .1 }, uFar: { value: 9000 },
  uUnder: { value: 0 }, uAbsorb: { value: new THREE.Vector3(.3, .06, .04) }, uScatter: { value: new THREE.Vector3(.02, .12, .14) },
  uFoamTex: { value: null }, uCaustic: { value: null },
};

export function rt(w, h, o = {}) {
  const t = new THREE.WebGLRenderTarget(w, h, {
    type: THREE.HalfFloatType, format: THREE.RGBAFormat, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter,
    depthBuffer: false, generateMipmaps: false, ...o,
  });
  return t;
}

export class Gfx {
  constructor(canvas, tier = 'high') {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false, depth: false, alpha: false });
    const gl = this.gl = this.renderer.getContext();
    this.floatOK = !!gl.getExtension('EXT_color_buffer_float');
    if (!this.floatOK) gl.getExtension('EXT_color_buffer_half_float');
    gl.getExtension('OES_texture_float_linear');
    this.renderer.autoClear = false;
    this.renderer.toneMapping = THREE.NoToneMapping;
    this.renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.info.autoReset = false;
    this.fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.fsMesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.fsMesh.frustumCulled = false;
    this.fsScene = new THREE.Scene(); this.fsScene.add(this.fsMesh);
    this.scale = 1;
    this.setTier(tier);
  }

  setTier(t) { this.tierId = t; this.tier = TIERS[t]; }

  pass(fs, uniforms = {}, o = {}) {
    return new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3, vertexShader: FULLSCREEN_VS,
      fragmentShader: `precision highp float;precision highp sampler2D;in vec2 vUv;${o.outs ?? 'layout(location=0) out vec4 o;'}\n${fs}`,
      uniforms, depthTest: false, depthWrite: false, ...o.mat,
    });
  }

  draw(mat, target = null) {
    this.fsMesh.material = mat;
    this.renderer.setRenderTarget(target);
    this.renderer.render(this.fsScene, this.fsCam);
  }

  resize(cssW, cssH, dyn = 1) {
    const d = Math.min(window.devicePixelRatio || 1, this.tier.dpr);
    const W = Math.max(2, Math.round(cssW * d)), H = Math.max(2, Math.round(cssH * d));
    this.renderer.setPixelRatio(1); this.renderer.setSize(W, H, false);
    const w = Math.max(2, Math.round(W * this.tier.scale * dyn)), h = Math.max(2, Math.round(H * this.tier.scale * dyn));
    if (this.w === w && this.h === h && this.W === W && this.H === H) return;
    this.w = w; this.h = h; this.W = W; this.H = H;
    for (const k of ['opaque', 'main', 'ldr']) { this[k]?.depthTexture?.dispose(); this[k]?.dispose(); }
    const depth = () => { const t = new THREE.DepthTexture(w, h, THREE.UnsignedIntType); t.minFilter = t.magFilter = THREE.NearestFilter; return t; };
    this.opaque = rt(w, h, { depthBuffer: true, samples: this.tier.msaa, depthTexture: depth() });
    this.main = rt(w, h, { depthBuffer: true, depthTexture: depth() });
    this.ldr = rt(W, H, { type: THREE.UnsignedByteType });
    SH.uRes.value.set(w, h);
    this.onresize?.();
  }

  loadTexture(url, o = {}) {
    return new Promise((ok, no) => new THREE.TextureLoader().load(asset(url), (t) => {
      t.wrapS = t.wrapT = o.clamp ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
      t.colorSpace = o.srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
      t.anisotropy = o.aniso ?? 4; if (o.nomips) { t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; }
      if (o.flipY === false) t.flipY = false;
      ok(t);
    }, undefined, () => no(new Error('Could not load ' + url))));
  }
}
export { THREE };
