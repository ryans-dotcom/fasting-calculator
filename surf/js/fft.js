// Wind-sea spectrum evolved on the GPU: three cascades of an FFT ocean, packed in one atlas.
import { Gfx, rt, THREE } from './gfx.js';
import { rng, G } from './util.js';

export class OceanFFT {
  constructor(gfx, N, o) {
    this.gfx = gfx; this.N = N; this.sizes = o.sizes ?? [173, 41, 9.3]; this.lambda = o.chop ?? 1.1;
    const C = this.sizes.length; this.C = C;
    this.h0 = new THREE.DataTexture(this.spectrum(o), N * C, N, THREE.RGBAFormat, THREE.FloatType);
    this.h0.minFilter = this.h0.magFilter = THREE.NearestFilter; this.h0.needsUpdate = true;
    const type = gfx.floatOK ? THREE.FloatType : THREE.HalfFloatType;
    const mk = () => rt(N * C, N, { count: 2, type, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
    this.a = mk(); this.b = mk();
    this.out = this.sizes.map(() => rt(N, N, { count: 2, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping }));
    for (const t of this.out) for (const x of t.textures) { x.generateMipmaps = true; x.minFilter = THREE.LinearMipmapLinearFilter; x.wrapS = x.wrapT = THREE.RepeatWrapping; x.anisotropy = 8; }
    const outs = 'layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;', L = `float[${C}](${this.sizes.map((s) => s.toFixed(3)).join(',')})`;
    this.mSpec = gfx.pass(`uniform sampler2D uH0;uniform float uT;
      vec2 mul(vec2 a,vec2 b){return vec2(a.x*b.x-a.y*b.y,a.x*b.y+a.y*b.x);} vec2 mi(vec2 a){return vec2(-a.y,a.x);}
      void main(){ivec2 p=ivec2(gl_FragCoord.xy);int N=${N};int c=p.x/N;ivec2 q=ivec2(p.x-c*N,p.y);float Lx=${L}[c];
        vec2 n=vec2(q.x<N/2?q.x:q.x-N,q.y<N/2?q.y:q.y-N);vec2 k=n*6.2831853/Lx;float kl=max(length(k),1e-5);
        vec4 h=texelFetch(uH0,p,0);float w=sqrt(9.81*kl)*uT;vec2 e=vec2(cos(w),sin(w));
        vec2 H=mul(h.xy,e)+mul(h.zw,vec2(e.x,-e.y));vec2 d=k/kl;
        vec2 iH=mi(H);
        // displacement (dx,dz), height, slopes, packed as pairs of real fields
        vec2 Dx=iH*d.x,Dz=iH*d.y,Sx=iH*k.x,Sz=iH*k.y,Jx=-H*d.x*k.x,Jz=-H*d.y*k.y;
        o0=vec4(Dx+mi(Dz),H+mi(Jx));o1=vec4(Sx+mi(Sz),Jz);}`, { uH0: { value: this.h0 }, uT: { value: 0 } }, { outs });
    this.mFFT = gfx.pass(`uniform sampler2D uA,uB;uniform float uS;uniform int uHor;
      vec2 mul(vec2 a,vec2 b){return vec2(a.x*b.x-a.y*b.y,a.x*b.y+a.y*b.x);}
      void main(){ivec2 p=ivec2(gl_FragCoord.xy);int N=${N};int c=p.x/N;float x=uHor==1?float(p.x-c*N):float(p.y);
        float ev=floor(x/uS)*(uS*.5)+mod(x,uS*.5);int e=int(ev),od=e+N/2;
        ivec2 pe=uHor==1?ivec2(c*N+e,p.y):ivec2(p.x,e),po=uHor==1?ivec2(c*N+od,p.y):ivec2(p.x,od);
        float a=6.2831853*x/uS;vec2 t=vec2(cos(a),sin(a));
        vec4 a0=texelFetch(uA,pe,0),b0=texelFetch(uA,po,0),a1=texelFetch(uB,pe,0),b1=texelFetch(uB,po,0);
        o0=a0+vec4(mul(t,b0.xy),mul(t,b0.zw));o1=a1+vec4(mul(t,b1.xy),mul(t,b1.zw));}`,
      { uA: { value: null }, uB: { value: null }, uS: { value: 2 }, uHor: { value: 1 } }, { outs });
    this.mOut = gfx.pass(`uniform sampler2D uA,uB;uniform int uC;uniform float uL;
      void main(){ivec2 p=ivec2(gl_FragCoord.xy)+ivec2(uC*${N},0);vec4 a=texelFetch(uA,p,0),b=texelFetch(uB,p,0);
        float J=1.+uL*(a.w+b.z);
        o0=vec4(a.x*uL,a.z,a.y*uL,J);o1=vec4(b.x,b.y,dot(b.xy,b.xy),J);}`, { uA: { value: null }, uB: { value: null }, uC: { value: 0 }, uL: { value: this.lambda } }, { outs });
  }

  spectrum(o) {
    const { N } = this, C = this.sizes.length, d = new Float32Array(N * C * N * 4), r = rng(77);
    const U = o.wind, F = (o.fetch ?? 90) * 1000, wd = o.dir ?? 2.2;
    const wp = 22 * Math.pow(G * G / (U * F), 1 / 3), alpha = .076 * Math.pow(U * U / (F * G), .22);
    const gauss = () => { const a = Math.sqrt(-2 * Math.log(1 - r() * .999999)), b = 6.2831853 * r(); return [a * Math.cos(b), a * Math.sin(b)]; };
    const S = (kx, kz) => {
      const k = Math.hypot(kx, kz); if (k < 1e-4) return 0;
      const w = Math.sqrt(G * k), s = w <= wp ? .07 : .09, rr = Math.exp(-((w - wp) ** 2) / (2 * s * s * wp * wp));
      const E = alpha * G * G / w ** 5 * Math.exp(-1.25 * (wp / w) ** 4) * 3.3 ** rr;
      const dw = .5 * Math.sqrt(G / k), th = Math.atan2(kz, kx) - wd, c = Math.cos(th);
      const D = c > 0 ? (2 / Math.PI) * c * c * .92 + .013 : .013;
      return E * D * dw / k * Math.exp(-((k * .012) ** 2));
    };
    for (let c = 0; c < C; c++) {
      const L = this.sizes[c], dk = 2 * Math.PI / L, cut = (i) => 2 * Math.PI * 6 / this.sizes[i];
      const kLo = c ? cut(c) : 0, kHi = c < C - 1 ? cut(c + 1) : 1e9;
      const h = new Float32Array(N * N * 2);
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        const n = x < N / 2 ? x : x - N, m = y < N / 2 ? y : y - N, kx = n * dk, kz = m * dk, k = Math.hypot(kx, kz), g = gauss();
        const a = k >= kLo && k < kHi ? Math.sqrt(S(kx, kz) * dk * dk) * .5 * (o.amp ?? 1) : 0;
        h[(y * N + x) * 2] = g[0] * a; h[(y * N + x) * 2 + 1] = g[1] * a;
      }
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        const i = (y * N + x) * 2, j = (((N - y) % N) * N + ((N - x) % N)) * 2, p = (y * N * C + c * N + x) * 4;
        d[p] = h[i]; d[p + 1] = h[i + 1]; d[p + 2] = h[j]; d[p + 3] = -h[j + 1];
      }
    }
    return d;
  }

  update(t) {
    const { gfx, N } = this;
    this.mSpec.uniforms.uT.value = t; gfx.draw(this.mSpec, this.a);
    let s = this.a, d = this.b; const u = this.mFFT.uniforms;
    for (let hor = 1; hor >= 0; hor--) for (let n = 2; n <= N; n *= 2) {
      u.uHor.value = hor; u.uS.value = n; u.uA.value = s.textures[0]; u.uB.value = s.textures[1];
      gfx.draw(this.mFFT, d); [s, d] = [d, s];
    }
    const v = this.mOut.uniforms; v.uA.value = s.textures[0]; v.uB.value = s.textures[1];
    this.out.forEach((t, i) => { v.uC.value = i; gfx.draw(this.mOut, t); });
  }

  dispose() { this.a.dispose(); this.b.dispose(); this.out.forEach((t) => t.dispose()); this.h0.dispose(); }
}
