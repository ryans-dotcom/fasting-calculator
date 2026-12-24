// Renderer, HDR post chain and automatic resolution.
import * as THREE from 'three'
import { drawFull } from './bake.js'
import { TRI } from './glsl.js'

const mat = (fragmentShader, uniforms, extra) => new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: TRI, fragmentShader: 'precision highp float; in vec2 vUv; out vec4 o;\n' + fragmentShader, uniforms, depthTest: false, depthWrite: false, ...extra })
const u = v => ({ value: v })

export class Gfx {
  constructor(canvas, tier) {
    const r = this.r = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance' })
    r.autoClear = false; r.toneMapping = THREE.NoToneMapping; r.outputColorSpace = THREE.LinearSRGBColorSpace
    r.info.autoReset = false
    this.tier = tier; this.scale = 1; this.auto = true; this.ft = 16; this.hold = 0
    this.rt = null; this.mips = []
    this.down = mat(`uniform sampler2D t; uniform vec2 px; uniform float first;
      vec3 s(float x,float y){ return min(texture(t,vUv+vec2(x,y)*px).rgb, vec3(60.)); }
      vec3 k(vec3 c){ return first>.5 ? c/(1.+max(c.r,max(c.g,c.b))*.35) : c; }
      void main(){
        vec3 a=s(-2.,2.),b=s(0.,2.),c=s(2.,2.),d=s(-2.,0.),e=s(0.,0.),f=s(2.,0.),g=s(-2.,-2.),h=s(0.,-2.),i=s(2.,-2.),j=s(-1.,1.),l=s(1.,1.),m=s(-1.,-1.),n=s(1.,-1.);
        vec3 q=k((j+l+m+n)*.25)*.5+k((a+b+d+e)*.25)*.125+k((b+c+e+f)*.25)*.125+k((d+e+g+h)*.25)*.125+k((e+f+h+i)*.25)*.125;
        o=vec4(max(q,0.),1.); }`, { t: u(null), px: u(new THREE.Vector2()), first: u(0) })
    this.up = mat(`uniform sampler2D t; uniform vec2 px; uniform float w;
      void main(){ vec3 c=texture(t,vUv).rgb*4.; vec2 p=px;
        c+=(texture(t,vUv+vec2(p.x,0.)).rgb+texture(t,vUv-vec2(p.x,0.)).rgb+texture(t,vUv+vec2(0.,p.y)).rgb+texture(t,vUv-vec2(0.,p.y)).rgb)*2.;
        c+=texture(t,vUv+p).rgb+texture(t,vUv-p).rgb+texture(t,vUv+vec2(p.x,-p.y)).rgb+texture(t,vUv+vec2(-p.x,p.y)).rgb;
        o=vec4(c/16.*w,1.); }`, { t: u(null), px: u(new THREE.Vector2()), w: u(1) }, { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, transparent: true })
    this.post = mat(`
      uniform sampler2D t,bloom,small; uniform vec2 res,sun; uniform float time,exposure,rays,flare,blur,fade,vig,grain,ab,sat; uniform vec3 sunCol,fadeCol;
      float hash(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
      vec3 tone(vec3 x){ x=max(x,0.); return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
      vec3 scene(vec2 q){ vec2 d=q-.5; float a=ab*dot(d,d);
        return a>.0004 ? vec3(texture(t,q-d*a).r,texture(t,q).g,texture(t,q+d*a).b) : texture(t,q).rgb; }
      void main(){
        float asp=res.x/res.y; vec2 d=vUv-.5; float n=hash(gl_FragCoord.xy+fract(time)*71.);
        vec3 c;
        if(blur>.002){ c=vec3(0.); float w=0.; for(int i=0;i<10;i++){ float k=(float(i)+n)/10.; vec2 q=vUv-d*k*blur*(.25+1.6*dot(d,d)); c+=scene(q); w+=1.; } c/=w; }
        else c=scene(vUv);
        c+=texture(bloom,vUv).rgb;
        if(rays>.003){ vec3 r=vec3(0.); vec2 q=vUv, st=(sun-vUv)/22.; q+=st*n; float w=1.; for(int i=0;i<22;i++){ r+=max(texture(small,clamp(q,0.,1.)).rgb-.9,0.)*w; q+=st; w*=.94; } c+=min(r/22.,2.5)*rays*sunCol; }
        if(flare>.003){ vec2 s=sun-.5, p=(vUv-.5); vec2 z=(p-s)*vec2(asp,1.); float l=length(z);
          vec3 f=sunCol*(.05/(1.+90.*abs(z.y)*(1.+4.*abs(z.x)))*exp(-abs(z.x)*2.2))*.9;
          for(int i=0;i<5;i++){ float k=float(i); vec2 g=(p+s*(.35+.42*k-.0*k))*vec2(asp,1.); float R=.03+.028*mod(k*2.3,2.6), e=length(g); f+=mix(sunCol,vec3(.5+.5*sin(k*2.1),.5+.5*sin(k*2.1+2.),.5+.5*sin(k*2.1+4.)),.5)*smoothstep(R,R*.86,e)*(.35+.65*smoothstep(R*.4,R,e))*.016; }
          float hl=abs(l-.42); f+=(.5+.5*cos(vec3(0.,2.,4.)+hl*60.))*smoothstep(.03,0.,hl)*.012;
          c+=f*flare; }
        c*=exposure*(1.-vig*smoothstep(.25,1.05,length(d*vec2(mix(1.,asp,.5),1.))*1.25));
        float L=dot(c,vec3(.2126,.7152,.0722)); c=max(mix(vec3(L),c,sat),0.);
        vec3 a=tone(c); float tl=tone(vec3(L)).x; vec3 b=c*(tl/max(L,1e-4)); b=mix(b,vec3(1.),smoothstep(.8,3.5,max(b.r,max(b.g,b.b))-0.2)); c=mix(a,clamp(b,0.,1.),.35);
        c=mix(c,fadeCol,fade);
        c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));
        c+=(n-.5)*(grain+1./255.);
        o=vec4(c,1.); }`, { t: u(null), bloom: u(null), small: u(null), res: u(new THREE.Vector2()), sun: u(new THREE.Vector2(.5, .5)), sunCol: u(new THREE.Color(1, 1, 1)), fadeCol: u(new THREE.Color(1, 1, 1)), time: u(0), exposure: u(1), rays: u(0), flare: u(0), blur: u(0), fade: u(0), vig: u(.55), grain: u(.018), ab: u(.012), sat: u(1.06) })
    this.bloom = .055
    this.resize()
  }
  resize() {
    const c = this.r.domElement, w = c.clientWidth || innerWidth, h = c.clientHeight || innerHeight
    const dpr = Math.min(devicePixelRatio || 1, this.tier.dpr) * this.scale
    const W = Math.max(16, Math.round(w * dpr)), H = Math.max(16, Math.round(h * dpr))
    if (this.W === W && this.H === H) return
    this.W = W; this.H = H
    this.r.setPixelRatio(1); this.r.setSize(W, H, false)
    this.rt?.dispose(); this.mips.forEach(m => m.dispose())
    this.rt = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: this.tier.msaa, depthBuffer: true })
    this.mips = []
    let a = W, b = H
    for (let i = 0; i < 7; i++) {
      a = Math.max(2, a >> 1); b = Math.max(2, b >> 1)
      this.mips.push(new THREE.WebGLRenderTarget(a, b, { type: THREE.HalfFloatType, depthBuffer: false }))
      if (Math.min(a, b) < 8) break
    }
    this.post.uniforms.res.value.set(W, H)
  }
  // keep things smooth: drop the internal resolution when frames run long, and creep back up when there is room
  adapt(dt) {
    if (!this.auto || dt > .25) return
    this.ft += (dt * 1000 - this.ft) * .05; this.hold -= dt
    if (this.hold > 0) return
    if (this.ft > 21.5 && this.scale > this.tier.min) { this.scale = Math.max(this.tier.min, this.scale * (this.ft > 32 ? .8 : .9)); this.hold = 1.2; this.resize() }
    else if (this.ft < 14.5 && this.scale < 1) { this.scale = Math.min(1, this.scale * 1.08); this.hold = 4; this.resize() }
  }
  render(passes, camera, time) {
    const r = this.r, P = this.post.uniforms
    r.info.reset()
    r.setRenderTarget(this.rt); r.clear(true, true, false)
    for (const s of passes) r.render(s, camera)
    let src = this.rt.texture
    for (let i = 0; i < this.mips.length; i++) {
      this.down.uniforms.t.value = src; this.down.uniforms.first.value = i ? 0 : 1
      this.down.uniforms.px.value.set(1 / (i ? this.mips[i - 1].width : this.W), 1 / (i ? this.mips[i - 1].height : this.H))
      drawFull(r, this.down, this.mips[i]); src = this.mips[i].texture
    }
    P.small.value = this.mips[Math.min(3, this.mips.length - 1)].texture
    // widest first: each level adds the blurrier one below it
    for (let i = this.mips.length - 1; i > 0; i--) {
      this.up.uniforms.t.value = this.mips[i].texture; this.up.uniforms.px.value.set(1 / this.mips[i].width, 1 / this.mips[i].height)
      this.up.uniforms.w.value = i === 1 ? this.bloom : 1.0
      if (i > 1) { drawFull(r, this.up, this.mips[i - 1]) }
    }
    // final level replaces mip 0, so the composite reads pure bloom
    r.setRenderTarget(this.mips[0]); r.clear(true, false, false)
    this.up.uniforms.t.value = this.mips[1].texture; this.up.uniforms.w.value = this.bloom
    drawFull(r, this.up, this.mips[0])
    P.t.value = this.rt.texture; P.bloom.value = this.mips[0].texture; P.time.value = time % 100
    drawFull(r, this.post, null)
  }
}
