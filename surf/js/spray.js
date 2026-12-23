// Airborne water: spindrift off the lip, the explosion where it lands, boiling whitewater, tube spit
// and the fans thrown by the board. Simulated on the CPU, drawn as lit, velocity-stretched sprites.
import { THREE, SH } from './gfx.js';
import { COMMON, ENV, FOG } from './glsl.js';
import { G, clamp, lerp, smooth } from './util.js';
import { U } from './waveprofile.js';

export class Spray {
  constructor(gfx, atlas) {
    const N = this.N = gfx.tier.particles;
    this.p = new Float32Array(N * 3); this.v = new Float32Array(N * 3); this.life = new Float32Array(N); this.max = new Float32Array(N).fill(1);
    this.size = new Float32Array(N); this.grow = new Float32Array(N); this.alpha = new Float32Array(N); this.kind = new Uint8Array(N); this.drag = new Float32Array(N); this.grav = new Float32Array(N); this.shade = new Float32Array(N);
    this.head = 0; this.acc = {};
    const g = this.geo = new THREE.InstancedBufferGeometry(), q = new THREE.PlaneGeometry(2, 2); g.index = q.index; g.setAttribute('position', q.attributes.position);
    this.a = new THREE.InstancedBufferAttribute(new Float32Array(N * 4), 4).setUsage(THREE.DynamicDrawUsage);
    this.b = new THREE.InstancedBufferAttribute(new Float32Array(N * 4), 4).setUsage(THREE.DynamicDrawUsage);
    this.c = new THREE.InstancedBufferAttribute(new Float32Array(N * 4), 4).setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('iA', this.a); g.setAttribute('iB', this.b); g.setAttribute('iC', this.c); g.instanceCount = 0;
    this.u = { ...SH, uTex: { value: atlas }, uOpaqueZ: { value: null }, uCam: { value: new THREE.Vector3() }, uTintP: { value: new THREE.Vector3(1, 1, 1) }, uGlow: { value: 0 } };
    this.mat = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3, uniforms: this.u, transparent: true, depthWrite: false, depthTest: true, blending: THREE.CustomBlending,
      blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendEquation: THREE.AddEquation, side: THREE.DoubleSide,
      vertexShader: `precision highp float;in vec4 iA,iB,iC;out vec2 vUv,vL;out vec4 vI;out vec3 vP;out float vZ;out mat2 vR;
        void main(){vec3 vc=(viewMatrix*vec4(iA.xyz,1.)).xyz,vv=(viewMatrix*vec4(iB.xyz,0.)).xyz;
          float sp=length(vv.xy);float ph=iC.z;vec2 ax=sp>.4?vv.xy/sp:vec2(cos(ph),sin(ph));
          float st=1.+iC.w*min(sp*.10,2.6);float s=iA.w;vec2 q=position.xy;
          float ca=cos(ph),sa=sin(ph);vec2 qr=iC.w>.01?q:mat2(ca,sa,-sa,ca)*q;
          vec2 off=iC.w>.01?ax*qr.x*s*st+vec2(-ax.y,ax.x)*qr.y*s:qr*s;
          vR=iC.w>.01?mat2(ax,vec2(-ax.y,ax.x)):mat2(ca,sa,-sa,ca);
          vc.xy+=off;vP=(inverse(viewMatrix)*vec4(vc,1.)).xyz;vZ=-vc.z;
          float f=floor(iC.x);vUv=(position.xy*.5+.5+vec2(mod(f,4.),floor(f/4.)))/vec2(4.,2.);vL=position.xy;vI=vec4(iB.w,iC.y,iC.w,s);gl_Position=projectionMatrix*vec4(vc,1.);}`,
      fragmentShader: `precision highp float;precision highp sampler2D;in vec2 vUv,vL;in vec4 vI;in vec3 vP;in float vZ;in mat2 vR;layout(location=0) out vec4 o;
        ${COMMON}${ENV}${FOG}uniform sampler2D uTex,uOpaqueZ;uniform vec3 uCam,uTintP;uniform vec2 uRes;uniform float uNear,uFar,uGlow;
        void main(){vec4 t=texture(uTex,vUv);float a=t.a*vI.x;if(a<.004)discard;
          float z=texture(uOpaqueZ,gl_FragCoord.xy/uRes).r;z=uNear*uFar/(uFar-z*(uFar-uNear));a*=saturate((z-vZ)/(vI.w*.8+.02))*smoothstep(.4,2.2+vI.w*3.,vZ);
          vec2 nn=vR*(t.xy*2.-1.);vec3 n=normalize(vec3(nn,.75));vec3 wn=normalize((vec4(n,0.)*viewMatrix).xyz);
          vec3 V=normalize(uCam-vP);float b=saturate(dot(-V,uSunDir));float ph=.16+.30*pow(b,3.)+.9*pow(b,24.);
          float nl=saturate(dot(wn,uSunDir)*.5+.5);vec3 c=uSunCol*vI.y*(nl*.17+ph*.42*(1.-a*.35))+irradiance(wn)*.33*mix(.7,1.,vI.y);
          c*=uTintP*(.92+.16*t.z);if(uGlow>0.)c+=vec3(.05,.5,1.)*uGlow*.5*vI.x;
          c=applyFog(c,uCam,vP);o=vec4(c*a,a);}`,
    });
    this.mesh = new THREE.Mesh(g, this.mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = 10;
    this.density = 1; this.wind = -2.2;
  }

  clear() { this.life.fill(0); }

  /** kind 0 droplets (stretched), 1 mist */
  add(x, y, z, vx, vy, vz, o) {
    const i = this.head; this.head = (this.head + 1) % this.N;
    this.p[i * 3] = x; this.p[i * 3 + 1] = y; this.p[i * 3 + 2] = z; this.v[i * 3] = vx; this.v[i * 3 + 1] = vy; this.v[i * 3 + 2] = vz;
    this.life[i] = this.max[i] = o.life; this.size[i] = o.size; this.grow[i] = o.grow ?? .5; this.alpha[i] = o.alpha ?? .6; this.kind[i] = o.kind ? (Math.random() * 4 | 0) : 4 + (Math.random() * 4 | 0);
    this.drag[i] = o.drag ?? .5; this.grav[i] = o.grav ?? 1; this.shade[i] = o.shade ?? 1;
  }

  /** Emit at `rate` per second regardless of frame rate. */
  n(key, rate, dt) { const a = (this.acc[key] || 0) + rate * dt * this.density; const k = Math.floor(a); this.acc[key] = a - k; return Math.min(k, 160); }

  wave(field, dt, focusX, opts) {
    const W = field, sH = Math.sqrt(W.H0 / 2.5), R = Math.random, w = (a, b) => a + (b - a) * R(), tier = this.N / 6500, q = {};
    const wind = this.wind * (opts.wind ?? 1), show = opts.spray ?? 1;
    const near = (x) => Math.abs(x - focusX) < 70 * sH;
    // lip edge
    let n = this.n('lip', 520 * tier * show, dt);
    while (n--) {
      const T = w(-.5, 1.5), x = W.xOfStage(T); if (!near(x)) continue;
      const p = W.at(x, U.TIP + w(-.03, .02), q); if (p.h < .1) continue;
      const k = Math.sqrt(G * p.H), a = clamp(p.T, 0, 1.4);
      this.add(p.x, p.y, p.z, w(-.6, .6), -a * k * .9 + w(-.3, 1.3) * sH, .9 * k * clamp(p.h, .2, 1) * smooth(-.2, .5, p.T) + wind * w(.1, .5) + w(-.5, .5), { life: w(.35, .9) * sH, size: w(.10, .30) * sH, grow: .7, alpha: w(.35, .85), drag: .5, shade: .9 });
    }
    // spindrift torn off the crest by the offshore wind
    n = this.n('drift', 240 * tier * show * Math.abs(wind) / 2, dt);
    while (n--) {
      const T = w(-2.2, 2.4), x = W.xOfStage(T); if (!near(x)) continue; const p = W.at(x, U.CREST + w(-.01, .06), q);
      this.add(p.x, p.y + .05, p.z, w(-.7, .7), w(.8, 3.0) * sH, wind * w(1.2, 3.1), { life: w(.8, 2.0) * sH, size: w(.16, .55) * sH, grow: 1.5, alpha: w(.08, .26) * smooth(-2.4, -.4, p.T), drag: .5, grav: .35, kind: 1 });
    }
    // where the lip lands
    n = this.n('hit', 560 * tier * show, dt);
    while (n--) {
      const T = w(1.25, 3.4), x = W.xOfStage(T); if (!near(x)) continue; const p = W.at(x, U.TIP, q); if (p.h < .12) continue;
      const k = Math.sqrt(G * p.H), e = Math.exp(-(p.T - 1.3) * .5) * clamp(p.h * 1.2), mist = R() < .42;
      this.add(p.x + w(-.3, .3), Math.max(p.y, 0) + w(0, .3) * sH, p.z + w(-.2, .5) * sH, w(-1, 1.2) * sH, w(.15, 1.15) * k * e, w(-.25, .95) * k * e, mist ? { life: w(.7, 1.5) * sH, size: w(.35, .95) * sH, grow: 1.0, alpha: w(.16, .42), drag: 1.3, grav: .5, kind: 1 } : { life: w(.5, 1.1) * sH, size: w(.16, .5) * sH, grow: .5, alpha: w(.5, .95), drag: .45 });
    }
    // boiling front of the whitewater
    n = this.n('bore', 640 * tier * show, dt);
    while (n--) {
      const T = 2.2 + 12 * R() * R(), x = W.xOfStage(T); if (!near(x)) continue; const p = W.at(x, w(.31, .455), q);
      const e = Math.exp(-(p.T - 2) * .09), mist = R() < .35;
      this.add(p.x, p.y + w(-.05, .2) * sH, p.z + w(-.1, .2) * sH, w(-1, 1) * sH, w(.4, 3.4) * sH * e, w(-1.2, 2.0) * sH * e, mist ? { life: w(.6, 1.3) * sH, size: w(.4, .9) * sH, grow: .8, alpha: w(.10, .28) * e, drag: 1.2, grav: .5, kind: 1 } : { life: w(.35, .8) * sH, size: w(.18, .55) * sH, grow: .35, alpha: w(.45, .9) * e, drag: .5 });
    }
  }

  spit(field, x, power) {
    const q = {}, R = Math.random, w = (a, b) => a + (b - a) * R(), sH = Math.sqrt(field.H0 / 2.5);
    for (let i = 0; i < 150 * power * this.N / 6500; i++) {
      const p = field.at(field.xOfStage(w(.9, 3)), w(.6, .85), q), c = field.at(p.x, U.TROUGH, {});
      this.add(p.x, lerp(p.y, c.y + p.H * .4, .5), lerp(p.z, c.z, .35), field.V + w(5, 13) * sH, w(-.5, 1.6), w(-.3, 1.6), { life: w(.5, 1.2) * sH, size: w(.35, 1.0) * sH, grow: 1.6, alpha: w(.10, .34), drag: 1.5, grav: .15, kind: 1 });
    }
  }

  /** rail / fin spray. pos, dir: direction the water is thrown, nor: surface normal */
  rail(pos, dir, nor, base, power, dt, sH = 1) {
    const R = Math.random, w = (a, b) => a + (b - a) * R();
    let n = this.n('rail', 620 * power * this.N / 6500, dt);
    while (n--) {
      const s = w(.25, 1) * (3.2 + 5.2 * power), u = w(.25, .95), j = .9, k = w(-.10, .16);
      this.add(pos[0] - base[0] * .4 * R() + w(-.08, .08), pos[1] + .03, pos[2] + w(-.08, .08),
        dir[0] * s + nor[0] * s * u + base[0] * k * s * .35 + w(-j, j), dir[1] * s + nor[1] * s * u + w(-j, j) * .7 + .6, dir[2] * s + nor[2] * s * u + w(-j, j),
        R() < .28 ? { life: w(.45, 1.0), size: w(.18, .5), grow: 1.5, alpha: w(.10, .28) * Math.min(1, power + .2), drag: 1.5, grav: .55, kind: 1 } : { life: w(.35, .95), size: w(.05, .20) * (1 + power * .5), grow: .8, alpha: w(.4, .95), drag: .55 });
    }
  }

  burst(pos, count, speed, size, up = 1, base = [0, 0, 0]) {
    const R = Math.random, w = (a, b) => a + (b - a) * R(); count *= this.N / 6500;
    for (let i = 0; i < count; i++) { const a = R() * 6.283, r = Math.sqrt(R()), s = speed * w(.3, 1);
      this.add(pos[0] + Math.cos(a) * r * size, pos[1], pos[2] + Math.sin(a) * r * size, base[0] + Math.cos(a) * r * s, w(.3, 1.2) * s * up, base[2] + Math.sin(a) * r * s, R() < .35 ? { life: w(.6, 1.4), size: w(.3, .9) * size, grow: 1, alpha: w(.12, .36), drag: 1.4, grav: .55, kind: 1 } : { life: w(.4, 1.1), size: w(.07, .30) * size, grow: .6, alpha: w(.5, .95), drag: .5 }); }
  }

  update(dt, cam, sunVisAt) {
    const { N, p, v, life } = this, A = this.a.array, B = this.b.array, C = this.c.array, wind = this.wind; let k = 0;
    for (let i = 0; i < N; i++) {
      if (life[i] <= 0) continue;
      life[i] -= dt; if (life[i] <= 0) continue;
      const o = i * 3, d = Math.exp(-this.drag[i] * dt);
      v[o] *= d; v[o + 1] = v[o + 1] * d - G * this.grav[i] * dt; v[o + 2] = (v[o + 2] - wind * .6) * d + wind * .6;
      p[o] += v[o] * dt; p[o + 1] += v[o + 1] * dt; p[o + 2] += v[o + 2] * dt;
      if (p[o + 1] < -.5) { life[i] = 0; continue; }
      const t = 1 - life[i] / this.max[i], s = this.size[i] * (1 + this.grow[i] * t), q = k * 4;
      A[q] = p[o]; A[q + 1] = p[o + 1]; A[q + 2] = p[o + 2]; A[q + 3] = s;
      B[q] = v[o]; B[q + 1] = v[o + 1]; B[q + 2] = v[o + 2]; B[q + 3] = this.alpha[i] * smooth(0, .08, t) * (1 - t) * (1.6 - .6 * t);
      C[q] = this.kind[i]; C[q + 1] = this.shade[i]; C[q + 2] = i * 2.399; C[q + 3] = this.kind[i] > 3 ? 1 : 0; k++;
    }
    this.geo.instanceCount = k;
    for (const a of [this.a, this.b, this.c]) { a.clearUpdateRanges(); a.addUpdateRange(0, k * 4); a.needsUpdate = true; }
    this.u.uCam.value.copy(cam.position);
  }
}

/** Foam track left by the board. Each point is carried up the face by the water, like the real thing. */
export class Wake {
  constructor(n = 96) {
    this.n = n; this.pts = [];
    const g = this.geo = new THREE.BufferGeometry();
    this.pos = new THREE.BufferAttribute(new Float32Array(n * 3 * 3), 3).setUsage(THREE.DynamicDrawUsage); this.att = new THREE.BufferAttribute(new Float32Array(n * 3 * 4), 4).setUsage(THREE.DynamicDrawUsage); this.nor = new THREE.BufferAttribute(new Float32Array(n * 3 * 3), 3).setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('position', this.pos); g.setAttribute('aA', this.att); g.setAttribute('normal', this.nor);
    const idx = []; for (let i = 0; i < n - 1; i++) for (let k = 0; k < 2; k++) { const a = i * 3 + k, b = a + 3; idx.push(a, b, a + 1, a + 1, b, b + 1); } g.setIndex(idx);
    this.u = { ...SH, uCam: { value: new THREE.Vector3() }, uGlow: { value: 0 } };
    this.mat = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: this.u, transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -6,
      vertexShader: 'in vec4 aA;out vec4 vA;out vec3 vP,vN;void main(){vA=aA;vP=position;vN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);gl_Position.z-=.0006*gl_Position.w;}',
      fragmentShader: `precision highp float;precision highp sampler2D;in vec4 vA;in vec3 vP,vN;layout(location=0) out vec4 o;${COMMON}${ENV}uniform sampler2D uFoamTex;uniform vec3 uCam;uniform float uGlow;
        void main(){float e=abs(vA.x);float l=texture(uFoamTex,vec2(vA.z*.55,vA.w*1.5)).r*.60+texture(uFoamTex,vec2(vA.z*1.3,vA.w*3.1)+.3).r*.42;float edge=.50+.5*smoothstep(.15,.7,e);
          float c=vA.y*edge*smoothstep(1.,.45,e);float a=smoothstep(1.02-c,1.02-c+.55,l+c*.18)*smoothstep(0.,.10,c);
          vec3 n=normalize(vN);vec3 col=(uSunCol*saturate(dot(n,uSunDir)*.6+.4)*.20+irradiance(vec3(0,1,0))*.36+uSunCol*.035);if(uGlow>0.)col=col*.4+vec3(.06,.6,1.)*uGlow*(.5+l);
          o=vec4(col,a*.92);}` });
    this.mesh = new THREE.Mesh(g, this.mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = 5;
  }

  clear() { this.pts.length = 0; }

  update(field, dt, s) {
    const P = this.pts, W = field;
    this.tick = (this.tick || 0) + dt;
    for (const q of P) {
      q.age += dt; if (q.dead) continue;
      const f = W.at(q.x, q.u, this._q ||= {}), g = W.at(q.x, Math.min(1, q.u + .004), this._r ||= {}), len = Math.hypot(g.y - f.y, g.z - f.z) / .004;
      q.u -= Math.sqrt(Math.max(W.c * W.c - 2 * G * Math.max(0, f.y), 2)) / Math.max(len, .3) * dt; if (q.u < .34) q.dead = 1;
      q.y = f.y; q.z = f.z;
    }
    if (s && s.contact && s.mode === 'ride') {
      const last = P[0], d = last ? Math.hypot(s.pos[0] - last.x, s.pos[1] - (last.y ?? 0), s.pos[2] - (last.z ?? 0)) : 9;
      if (d > .16 || this.tick > .06) { this.tick = 0; const back = .55; this.dist = (this.dist || 0) + Math.min(d, 1.5); P.unshift({ d: this.dist, x: s.x - s.fwd[0] * back, u: clamp(s.u + s.fwd[1] * .012, .3, .99), age: 0, w: .20 + .34 * s.slide, k: .50 + .5 * s.slide, dx: s.fwd[0], ds: s.fwd[1], y: s.pos[1], z: s.pos[2] }); }
    }
    while (P.length > this.n || (P.length && P[P.length - 1].age > 6)) P.pop();
    const fr = this._f ||= {}, pa = this.pos.array, aa = this.att.array, na = this.nor.array; let m = 0;
    for (let i = 0; i < P.length; i++) {
      const q = P[i]; if (q.dead || q.jump) { }
      W.frame(q.x, clamp(q.u, .34, .99), fr); const p = fr.p, n = fr.n, a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)];
      let tx = a.x - b.x, ty = (a.y - b.y), tz = (a.z - b.z); const tl = Math.hypot(tx, ty, tz) || 1; tx /= tl; ty /= tl; tz /= tl;
      const sx = n[1] * tz - n[2] * ty, sy = n[2] * tx - n[0] * tz, sz = n[0] * ty - n[1] * tx, wd = q.w * (1 + q.age * 1.3), al = q.dead ? 0 : q.k * smooth(0, .10, q.age + .05) * Math.exp(-q.age * .55) * (1 - smooth(4, 6, q.age));
      for (let k = -1; k <= 1; k++) { const o = m * 3, v = m * 4; pa[o] = p.x + sx * wd * k + n[0] * .025; pa[o + 1] = p.y + sy * wd * k + n[1] * .025; pa[o + 2] = p.z + sz * wd * k + n[2] * .025; na[o] = n[0]; na[o + 1] = n[1]; na[o + 2] = n[2]; aa[v] = k; aa[v + 1] = al; aa[v + 2] = q.d; aa[v + 3] = wd * k; m++; }
    }
    this.geo.setDrawRange(0, Math.max(0, (P.length - 1)) * 12);
    this.pos.needsUpdate = this.att.needsUpdate = this.nor.needsUpdate = true;
  }
}
