// One pooled billboard system for spray, smoke, sparks, confetti and embers, plus smoke-trail ribbons.
import * as THREE from '../vendor/three.module.min.js';
import { U, pickU, SKY_GLSL, SKY_UNIFORMS } from './atmos.js';

const MAX = 2600;
export class Particles {
  constructor(scene, tex) {
    this.n = 0; this.p = Array.from({ length: MAX }, () => ({ life: 0 })); this.head = 0; this.limit = MAX;
    const g = new THREE.InstancedBufferGeometry(); g.index = new THREE.BufferAttribute(new Uint16Array([0, 1, 2, 2, 1, 3]), 1); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, -1, 1, 0, 1, 1, 0]), 3));
    const mk = (k, s) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(MAX * s), s).setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, a); return a; };
    this.A = mk('iA', 4); this.B = mk('iB', 4); this.C = mk('iC', 4); g.instanceCount = 0; this.g = g;
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { ...pickU(SKY_UNIFORMS), t: { value: tex } },
      vertexShader: `attribute vec4 iA, iB, iC; varying vec4 vC; varying vec2 vU, vK; varying vec3 vW;
void main(){ vec3 R = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), P = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]); float c = cos(iC.x), s = sin(iC.x); vec2 q = mat2(c, s, -s, c) * position.xy; vec3 w = iA.xyz + (R * q.x + P * q.y) * iA.w; vW = w; vC = iB; vK = iC.zw; vU = (position.xy * 0.5 + 0.5 + vec2(mod(iC.y, 2.0), floor(iC.y / 2.0))) * 0.5; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,
      fragmentShader: `varying vec4 vC; varying vec2 vU, vK; varying vec3 vW; uniform sampler2D t; ${SKY_GLSL}
void main(){ float a = texture2D(t, vU).a * vC.a; if (a < 0.004) discard; vec3 c = vC.rgb * mix(uSunCol * 0.24 + uAmbSky * 0.62, vec3(1.0), vK.x); if (vK.x < 0.5) c = haze(c, vW, cameraPosition); gl_FragColor = vec4(c * a, a * (1.0 - vK.y)); }` });
    this.mesh = new THREE.Mesh(g, m); this.mesh.frustumCulled = false; this.mesh.renderOrder = 70; scene.add(this.mesh); this.c = new THREE.Color();
  }
  /** Options: x,y,z, vx,vy,vz, size, grow, life, color, alpha, sprite 0-3, glow 0/1, add 0..1, g (gravity), drag, spin */
  emit(o) {
    const p = this.p[this.head]; this.head = (this.head + 1) % this.limit; this.c.set(o.color ?? 0xffffff);
    Object.assign(p, { x: o.x, y: o.y, z: o.z, vx: o.vx || 0, vy: o.vy || 0, vz: o.vz || 0, s: o.size ?? 0.5, gr: o.grow || 0, life: o.life ?? 1, max: o.life ?? 1, r: this.c.r * (o.boost || 1), gC: this.c.g * (o.boost || 1), b: this.c.b * (o.boost || 1), a: o.alpha ?? 1, k: o.sprite ?? 1, glow: o.glow || 0, add: o.add || 0, g: o.g || 0, d: o.drag || 0, sp: o.spin || 0, rot: Math.random() * 6.28, floor: o.floor });
  }
  burst(n, f) { for (let i = 0; i < n; i++) this.emit(f(i)); }
  splash(x, z, k = 1) {
    this.burst(Math.round(26 * k), () => { const a = Math.random() * 6.28, v = 2 + Math.random() * 5 * k; return { x, y: 0.2, z, vx: Math.cos(a) * v, vz: Math.sin(a) * v, vy: 3 + Math.random() * 8 * k, size: 0.25 + Math.random() * 0.5 * k, grow: 0.8, life: 0.7 + Math.random() * 0.7, alpha: 0.85, g: 11, sprite: 1 }; });
    this.burst(3, () => ({ x, y: 0.25, z, size: 1.4 * k, grow: 5, life: 1.3, alpha: 0.35, sprite: 2 }));
  }
  confetti(x, y, z) { const C = [0xff5a3c, 0xffc93c, 0x1fb5a8, 0xf07ba8, 0xffffff, 0x5a8fe0]; this.burst(90, (i) => { const a = Math.random() * 6.28, v = 4 + Math.random() * 13; return { x, y, z, vx: Math.cos(a) * v, vz: Math.sin(a) * v, vy: 4 + Math.random() * 14, size: 0.16 + Math.random() * 0.14, life: 2.4 + Math.random() * 1.6, color: C[i % 6], sprite: 3, g: 6, drag: 1.4, spin: 6, glow: 0.4, alpha: 1 }; }); }
  spark(x, y, z, color = 0xffd070, n = 24, v = 9) { this.burst(n, () => { const u = Math.random() * 2 - 1, a = Math.random() * 6.28, r = Math.sqrt(1 - u * u), q = v * (0.4 + Math.random() * 0.8); return { x, y, z, vx: Math.cos(a) * r * q, vy: u * q, vz: Math.sin(a) * r * q, size: 0.35, life: 0.5 + Math.random() * 0.5, color, boost: 2.2, sprite: 0, glow: 1, add: 1, drag: 2 }; }); }
  update(dt) {
    const A = this.A.array, B = this.B.array, C = this.C.array, w = U.uWind.value; let n = 0;
    for (const p of this.p) {
      if (p.life <= 0) continue; p.life -= dt; if (p.life <= 0) continue;
      const dr = Math.exp(-p.d * dt); p.vx *= dr; p.vz *= dr; p.vy = p.vy * dr - p.g * dt; p.x += (p.vx + (p.g ? 0 : w.x * 0.5)) * dt; p.y += p.vy * dt; p.z += (p.vz + (p.g ? 0 : w.y * 0.5)) * dt; p.s += p.gr * dt; p.rot += p.sp * dt;
      const t = p.life / p.max, j = n * 4; A[j] = p.x; A[j + 1] = p.y; A[j + 2] = p.z; A[j + 3] = p.s; B[j] = p.r; B[j + 1] = p.gC; B[j + 2] = p.b; B[j + 3] = p.a * Math.min(1, t * 2.2) * Math.min(1, (1 - t) * 9 + 0.15); C[j] = p.rot; C[j + 1] = p.k; C[j + 2] = p.glow; C[j + 3] = p.add; n++;
    }
    this.g.instanceCount = n; this.mesh.visible = n > 0; if (n) for (const a of [this.A, this.B, this.C]) { a.clearUpdateRanges(); a.addUpdateRange(0, n * 4); a.needsUpdate = true; }
  }
}

/** A camera-facing ribbon that remembers where it has been: smoke trails and wingtip vapour. */
export class Trail {
  constructor(scene, { max = 180, width = 0.5, grow = 1.6, life = 7, color = 0xffffff, alpha = 0.8 } = {}) {
    Object.assign(this, { max, width, grow, life, alpha }); this.pts = []; const g = this.g = new THREE.BufferGeometry(), idx = []; for (let i = 0; i < max - 1; i++) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 2, i * 2 + 1, i * 2 + 3); g.setIndex(idx);
    this.P = new THREE.BufferAttribute(new Float32Array(max * 6), 3).setUsage(THREE.DynamicDrawUsage); this.D = new THREE.BufferAttribute(new Float32Array(max * 6), 3).setUsage(THREE.DynamicDrawUsage); this.S = new THREE.BufferAttribute(new Float32Array(max * 6), 3).setUsage(THREE.DynamicDrawUsage); g.setAttribute('position', this.P); g.setAttribute('aD', this.D); g.setAttribute('aS', this.S);
    this.col = { value: new THREE.Color(color) };
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { ...pickU(SKY_UNIFORMS, 'uDetail'), uCol: this.col }, vertexShader: 'attribute vec3 aD, aS; varying vec3 vW; varying vec2 vK; varying float vL; void main(){ vec3 v = normalize(cameraPosition - position), s = normalize(cross(aD, v) + 1e-5); vW = position + s * aS.x; vK = vec2(sign(aS.x), aS.y); vL = aS.z; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }',
      fragmentShader: `varying vec3 vW; varying vec2 vK; varying float vL; uniform vec3 uCol; uniform sampler2D uDetail; ${SKY_GLSL} void main(){ float n = texture2D(uDetail, vec2(vL * 0.045, vK.x * 0.12 + uTime * 0.01)).r; float e = 1.0 - vK.x * vK.x, a = e * vK.y * (0.55 + n * 0.8); a *= smoothstep(1.5, 9.0, distance(vW, cameraPosition)); if (a < 0.004) discard; gl_FragColor = vec4(haze(uCol * (uSunCol * 0.24 + uAmbSky * 0.62), vW, cameraPosition), min(a, 1.0)); }` })); this.mesh.frustumCulled = false; this.mesh.renderOrder = 65; scene.add(this.mesh); this.scene = scene; this.len = 0;
  }
  clear() { this.pts.length = 0; }
  push(p, on, t) { const l = this.pts[this.pts.length - 1]; if (l) { const d = Math.hypot(p.x - l.x, p.y - l.y, p.z - l.z); if (d < 1.1) return; if (d > 60) this.clear(); this.len += d; } this.pts.push({ x: p.x, y: p.y, z: p.z, t, on: on ? 1 : 0, l: this.len }); if (this.pts.length > this.max) this.pts.shift(); }
  update(t) {
    while (this.pts.length && t - this.pts[0].t > this.life) this.pts.shift(); const n = this.pts.length, P = this.P.array, D = this.D.array, S = this.S.array, w = U.uWind.value; this.mesh.visible = n > 2; if (n < 3) { this.g.setDrawRange(0, 0); return; }
    for (let i = 0; i < n; i++) { const p = this.pts[i], a = this.pts[Math.max(0, i - 1)], b = this.pts[Math.min(n - 1, i + 1)], age = t - p.t, k = age / this.life, W = this.width + this.grow * Math.sqrt(age), al = this.alpha * p.on * (1 - k) * (1 - k) * Math.min(1, i / 4) * (1 / (1 + age * 0.35)); for (let s = 0; s < 2; s++) { const j = (i * 2 + s) * 3; P[j] = p.x + w.x * age * 0.4; P[j + 1] = p.y; P[j + 2] = p.z + w.y * age * 0.4; D[j] = b.x - a.x; D[j + 1] = b.y - a.y; D[j + 2] = b.z - a.z; S[j] = (s ? 1 : -1) * W; S[j + 1] = al; S[j + 2] = p.l; } }
    this.g.setDrawRange(0, (n - 1) * 6); this.P.needsUpdate = this.D.needsUpdate = this.S.needsUpdate = true;
  }
  dispose() { this.scene.remove(this.mesh); this.g.dispose(); this.mesh.material.dispose(); }
}
