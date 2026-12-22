/* Grand Slam Justice: WebGL2 renderer.
   It only reads game state. Everything is drawn as instances of a few shapes with one physically based
   material, so normal maps, roughness, image lighting, velocity and post processing reach every object.
   Frame: shadow map > planar mirror > colour + velocity + normal > AO + contact shadows > fog
          > temporal AA > motion blur > bloom > tone mapping. */
window.makeRenderer3D = function (canvas, opts) {
  const T = THREE, S = 1 / 52, PI = Math.PI, TAU = PI * 2, V3 = T.Vector3, M4 = T.Matrix4;
  const wx = x => x * S, wz = y => (y - 440) * 2.2 * S, wy = z => z * S;
  const hash = n => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t;
  const smooth = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };

  const R = new T.WebGLRenderer({ canvas, antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance' });
  if (!R.capabilities.isWebGL2 || !R.extensions.get('EXT_color_buffer_float')) { R.dispose(); throw new Error('Float render targets are not available'); }
  R.extensions.get('OES_texture_float_linear');
  R.toneMapping = T.NoToneMapping; R.outputColorSpace = T.LinearSRGBColorSpace; R.info.autoReset = false;
  R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.shadowMap.autoUpdate = false;
  const HF = T.HalfFloatType, scene = new T.Scene();
  const SUN = new V3(.86, .44, .3).normalize();

  /* ---------- sky: one HDR function lights the scene and fills the background ---------- */
  const SKY = `
  float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+1.),f.x),f.y);}
  float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+17.;a*=.5;}return s;}
  vec3 sky(vec3 d,vec3 sun,float disc){
    float h=max(d.y,0.),mu=dot(d,sun),az=dot(normalize(d.xz+1e-5),normalize(sun.xz))*.5+.5;
    vec3 hor=mix(vec3(.95,.34,.2),vec3(2.1,.95,.36),az*az),mid=vec3(.42,.36,.46),zen=vec3(.055,.19,.3);
    vec3 c=mix(hor,mid,smoothstep(0.,.2,h));c=mix(c,zen,smoothstep(.1,.62,h));
    c+=vec3(1.,.5,.2)*(pow(max(mu,0.),6.)*.55+pow(max(mu,0.),60.)*1.4);
    if(d.y>.005){vec2 p=d.xz/(d.y+.12);float n=fbm(p*vec2(.8,1.7)+3.),m=smoothstep(.5,.78,n)*smoothstep(.01,.12,d.y);
      vec3 lit=mix(vec3(.5,.27,.3),vec3(2.2,1.05,.55),smoothstep(.85,.5,n)*(.45+.55*az));c=mix(c,lit,m*.8);}
    c+=vec3(1.,.62,.3)*disc*smoothstep(.9988,.9996,mu)*160.;
    vec3 g=vec3(.075,.062,.058)+hor*.05;
    return mix(c,g,smoothstep(.0,-.06,d.y));}`;
  const quadCam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), quadGeo = new T.BufferGeometry();
  quadGeo.setAttribute('position', new T.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
  const quad = new T.Mesh(quadGeo), quadScene = new T.Scene(); quad.frustumCulled = false; quadScene.add(quad);
  const pass = (frag, uniforms = {}, extra = {}) => new T.ShaderMaterial({
    glslVersion: T.GLSL3, depthTest: false, depthWrite: false, toneMapped: false,
    uniforms: Object.fromEntries(Object.entries(uniforms).map(([k, v]) => [k, v && typeof v === 'object' && 'value' in v ? v : { value: v }])),
    vertexShader: 'out vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: 'precision highp float;in vec2 u;layout(location=0) out vec4 o;\n' + frag, ...extra });
  const blit = (mat, target) => { quad.material = mat; R.setRenderTarget(target); R.render(quadScene, quadCam); };
  const rt = (w, h, o = {}) => new T.WebGLRenderTarget(Math.max(1, w | 0), Math.max(1, h | 0), { type: HF, depthBuffer: false, minFilter: T.LinearFilter, magFilter: T.LinearFilter, ...o });

  const hdri = rt(1024, 512, { wrapS: T.RepeatWrapping });
  blit(pass(SKY + `uniform vec3 sun;void main(){float a=(u.x-.5)*6.2831853,b=(u.y-.5)*3.14159265;o=vec4(min(sky(vec3(cos(b)*cos(a),sin(b),cos(b)*sin(a)),sun,.12),vec3(30.)),1.);}`, { sun: SUN }), hdri);
  hdri.texture.mapping = T.EquirectangularReflectionMapping;
  const pm = new T.PMREMGenerator(R); scene.environment = pm.fromEquirectangular(hdri.texture).texture; pm.dispose(); hdri.dispose();

  /* ---------- surface library: normal.xy, roughness, albedo variation, one array layer per material ---------- */
  const SMOOTH = 0, ASPHALT = 1, BRICK = 2, CONCRETE = 3, LEATHER = 4, CLOTH = 5, METAL = 6, SKIN = 7, WOOD = 8, PLASTER = 9, RUBBER = 10, NL = 11, TS = 256;
  const surf = (() => {
    const data = new Uint8Array(TS * TS * 4 * NL), H = new Float32Array(TS * TS);
    const lat = (x, y, p, s) => { const n = Math.sin(((x % p + p) % p) * 127.1 + ((y % p + p) % p) * 311.7 + s * 74.7) * 43758.5453; return n - Math.floor(n); };
    const noise = (u, v, p, s = 0, q = p) => { const x = u * p, y = v * q, i = Math.floor(x), j = Math.floor(y); let f = x - i, g = y - j; f *= f * (3 - 2 * f); g *= g * (3 - 2 * g);
      const L = (a, b) => { const n = Math.sin(((a % p + p) % p) * 127.1 + ((b % q + q) % q) * 311.7 + s * 74.7) * 43758.5453; return n - Math.floor(n); };
      return mix(mix(L(i, j), L(i + 1, j), f), mix(L(i, j + 1), L(i + 1, j + 1), f), g); };
    const fbm = (u, v, p, s, n = 4) => { let a = .5, r = 0; for (let i = 0; i < n; i++) { r += a * noise(u, v, p, s + i); p *= 2; a *= .5; } return r; };
    const cell = (u, v, p, s) => { const x = u * p, y = v * p, i = Math.floor(x), j = Math.floor(y); let a = 9, b = 9; for (let m = -1; m < 2; m++) for (let n = -1; n < 2; n++) { const d = Math.hypot(i + m + lat(i + m, j + n, p, s) - x, j + n + lat(i + m, j + n, p, s + 5) - y); if (d < a) { b = a; a = d; } else if (d < b) b = d; } return b - a; };
    const F = [ // [height, roughness multiplier, albedo multiplier] at u,v, then bump strength
      [(u, v) => { const n = fbm(u, v, 24, 1, 2); return [n, .95 + n * .13, 1]; }, .25],
      [(u, v) => { const g = noise(u, v, 90, 2), n = fbm(u, v, 6, 3); return [g * .7 + n * .4, .85 + g * .25, .72 + g * .4 + n * .2]; }, 2.6],
      [(u, v) => { const r = Math.floor(v * 12), x = (u * 4 + (r % 2) * .5), y = v * 12, fx = x % 1, fy = y % 1, e = Math.min(fx * 3, (1 - fx) * 3, fy, 1 - fy), m = smooth((e - .05) / .1), n = fbm(u, v, 16, 4), k = lat(Math.floor(x) % 4, r, 64, 8); return [m * .9 + n * .35, 1.05 - m * .12 + n * .1, mix(1.25, .7 + k * .45, m) * (.8 + n * .4)]; }, 3.4],
      [(u, v) => { const n = fbm(u, v, 5, 5, 5), g = noise(u, v, 110, 6), c = 1 - smooth(cell(u, v, 3, 9) / .03); return [n * .6 + g * .16 - c * .3, .9 + n * .2, .78 + n * .42 - c * .22]; }, 1.7],
      [(u, v) => { const k = smooth(cell(u, v, 26, 11) / .35), n = fbm(u, v, 6, 12); return [k * .8 + n * .3, 1.2 - k * .3 + n * .1, .82 + k * .16 + n * .1]; }, 1.5],
      [(u, v) => { const a = Math.sin(u * TAU * 40), b = Math.sin(v * TAU * 40), w = (Math.floor(u * 40) + Math.floor(v * 40)) % 2 ? a * a : b * b, n = fbm(u, v, 5, 13); return [w * .6 + n * .6, 1, .82 + w * .14 + n * .16]; }, 1.5],
      [(u, v) => { const n = noise(u, v, 3, 14, 128), s = noise(u, v, 9, 15); return [n * .4 + s * .1, .8 + n * .3 + s * .15, .95 + n * .08]; }, .7],
      [(u, v) => { const g = noise(u, v, 100, 16), n = fbm(u, v, 6, 17); return [g * .5 + n * .3, .9 + n * .25, .93 + n * .15]; }, .55],
      [(u, v) => { const n = fbm(u, v, 4, 18), g = Math.sin((u * 7 + n * 1.3) * TAU) * .5 + .5, f = noise(u, v, 100, 19, 5); return [g * .3 + f * .4, .9 + g * .2, .74 + g * .25 + f * .16]; }, 1.2],
      [(u, v) => { const n = fbm(u, v, 8, 20, 5), g = noise(u, v, 70, 21); return [n + g * .3, .95 + n * .12, .84 + n * .32]; }, 1.5],
      [(u, v) => { const t = Math.abs((v * 12 + Math.abs(u * 8 % 1 - .5)) % 1 - .5) * 2, m = smooth((t - .2) / .15); return [m, 1, .8 + m * .25]; }, 1.8]];
    F.forEach(([f, k], l) => { const o0 = l * TS * TS * 4;
      for (let y = 0, i = 0; y < TS; y++) for (let x = 0; x < TS; x++, i++) { const r = f(x / TS, y / TS); H[i] = r[0]; data[o0 + i * 4 + 2] = clamp(r[1] * 127.5, 0, 255); data[o0 + i * 4 + 3] = clamp(r[2] * 127.5, 0, 255); }
      for (let y = 0, i = 0; y < TS; y++) for (let x = 0; x < TS; x++, i++) { const a = (H[y * TS + (x + 1) % TS] - H[y * TS + (x + TS - 1) % TS]) * k, b = (H[((y + 1) % TS) * TS + x] - H[((y + TS - 1) % TS) * TS + x]) * k, n = 1 / Math.sqrt(1 + a * a + b * b); data[o0 + i * 4] = 127.5 - a * n * 127; data[o0 + i * 4 + 1] = 127.5 - b * n * 127; } });
    const t = new T.DataArrayTexture(data, TS, TS, NL); t.wrapS = t.wrapT = T.RepeatWrapping; t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.generateMipmaps = true; t.anisotropy = Math.min(8, R.capabilities.getMaxAnisotropy()); t.needsUpdate = true; return t; })();

  const SIGNS = ['Diner', 'Pawn', 'Records', 'Laundry', 'Tacos', 'Barber', 'Hardware', 'Bowling', 'Jewels', 'ATM', 'Bank', 'Ice cream'];
  const signC = document.createElement('canvas'); signC.width = signC.height = 1024;
  const signT = new T.CanvasTexture(signC); signT.anisotropy = 4;
  const paintSigns = () => { const x = signC.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, 1024, 1024); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle';
    SIGNS.forEach((s, i) => { x.font = '84px Bungee,Impact,sans-serif'; const w = x.measureText(s).width; x.save(); x.translate(i % 3 * 341 + 170, (i / 3 | 0) * 256 + 128); x.scale(Math.min(1, 300 / w), 1.15); x.fillText(s, 0, 4); x.restore(); }); signT.needsUpdate = true; };
  paintSigns(); document.fonts?.load?.('84px Bungee').then(paintSigns, () => {});

  /* ---------- the one material ---------- */
  const U = { uVP: { value: new M4() }, uPVP: { value: new M4() }, uSurf: { value: surf }, uSign: { value: signT }, uMir: { value: null }, uMirM: { value: new M4() }, uMirOn: { value: 1 } };
  const makeMat = ground => { const m = new T.MeshStandardMaterial({ color: 0xffffff });
    m.customProgramCacheKey = () => 'gsj' + ground;
    m.onBeforeCompile = s => { Object.assign(s.uniforms, U);
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
        attribute vec4 iA,iB,p0,p1,p2;uniform mat4 uVP,uPVP;
        varying vec3 vLP,vLN,vW;varying vec2 vU;varying vec4 vCur,vPrv;flat varying vec4 vA,vB;flat varying vec3 vS;flat varying mat3 vR;`)
      .replace('#include <project_vertex>', `#include <project_vertex>
        {vec3 sc=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz))+1e-6;
        vS=sc;vLP=position*sc;vLN=normal/sc;vR=mat3(viewMatrix)*mat3(instanceMatrix[0].xyz/sc.x,instanceMatrix[1].xyz/sc.y,instanceMatrix[2].xyz/sc.z);
        vec4 q=vec4(position,1.),w=instanceMatrix*q;vW=w.xyz;vCur=uVP*w;vPrv=uPVP*vec4(dot(p0,q),dot(p1,q),dot(p2,q),1.);vA=iA;vB=iB;vU=uv;}`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        layout(location=1) out highp vec4 gV;
        uniform highp sampler2DArray uSurf;uniform sampler2D uSign,uMir;uniform mat4 uMirM;uniform float uMirOn;
        varying vec3 vLP,vLN,vW;varying vec2 vU;varying vec4 vCur,vPrv;flat varying vec4 vA,vB;flat varying vec3 vS;flat varying mat3 vR;
        float hh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
        // a lit room behind each pane, found by intersecting the view ray with a box
        vec3 room(vec2 p,vec3 rd,vec2 hf,float s){rd.z=min(rd.z,-.05);vec3 t=vec3((sign(rd.x)*hf.x-p.x)/(abs(rd.x)<1e-4?1e-4:rd.x),(sign(rd.y)*hf.y-p.y)/(abs(rd.y)<1e-4?1e-4:rd.y),-1.7/rd.z);
          float k=min(t.x,min(t.y,t.z));vec3 h=vec3(p,0.)+rd*k;vec3 wall=mix(vec3(.75,.42,.2),vec3(.5,.5,.36),s);vec3 c=wall;
          if(k==t.y)c=rd.y>0.?vec3(1.3,1.1,.8):vec3(.3,.17,.09);else if(k==t.z){float sh=step(.72,fract(h.y*2.3+.2));vec2 g=floor(vec2(h.x*6.,h.y*2.3+.2));c=mix(c*(.45+.7*hh(g+s*9.)),vec3(.2,.1,.05),sh);}
          return c*(.35+.65*exp(h.z*.55))*(1.1-.35*length(p/hf)*.7);}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec3 N0=normalize(vLN),bw=pow(abs(N0),vec3(6.));bw/=dot(bw,vec3(1.));float ly=vA.x;
        ${ground ? 'vec3 bq=vW*vB.x;' : 'vec3 bq=vLP*vB.x;'}
        vec4 tx=texture(uSurf,vec3(bq.zy,ly)),ty=texture(uSurf,vec3(bq.xz,ly)),tz=texture(uSurf,vec3(bq.xy,ly)),tm=tx*bw.x+ty*bw.y+tz*bw.z;
        float rgh=vA.y*tm.z*2.;diffuseColor.rgb*=tm.w*2.;vec3 emi=vec3(0.);float flatN=1.,pud=0.;
        if(vB.y>-.5){if(N0.z>.5){vec2 c=vec2(mod(vB.y,3.),floor(vB.y/3.));float g=texture(uSign,vec2((c.x+vLP.x/vS.x+.5)*341./1024.,1.-(c.y+.5-vLP.y/vS.y)*.25)).r;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.86,.62),g);emi=vec3(1.,.72,.36)*g*vB.z;}}
        else if(vB.y<-2.5){vec3 rd=normalize(transpose(vR)*-vViewPosition);if(N0.z>.5){emi=room(vLP.xy,rd,vS.xy*.5,vB.w)*vec3(1.,.7,.4)*vB.z*.66;}}
        else if(vB.y<-1.5&&N0.y<.5){vec2 w=vec2(abs(N0.x)>.5?vLP.z:vLP.x,vLP.y)/vec2(1.05,1.5),f=fract(w);float on=step(.2,f.x)*step(f.x,.8)*step(.25,f.y)*step(f.y,.8),l=step(.66,hh(floor(w)+vB.w*37.));emi=vec3(1.,.5,.18)*on*l*vB.z*.36*(.4+hh(floor(w)+4.));rgh=mix(rgh,.15,on);}
        ${ground ? `if(vB.w>.5&&N0.y>.5){
          float n=texture(uSurf,vec3(vW.xz*.045,3.)).w,n2=texture(uSurf,vec3(vW.xz*.17+.3,9.)).w;pud=smoothstep(.475,.515,n*.68+n2*.32);
          float wear=smoothstep(.3,.62,texture(uSurf,vec3(vW.xz*.8,3.)).w+.08),d=abs(vW.z-.05);
          float dash=step(fract(vW.x/2.885),.5)*smoothstep(.085,.07,d),edge=smoothstep(.06,.045,abs(vW.z+2.98))+smoothstep(.06,.045,abs(vW.z-3.4));
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.72,.43,.09),dash*wear);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.6),clamp(edge,0.,1.)*wear*.8);
          float wet=mix(.42,.9,smoothstep(.36,.5,n));rgh=mix(mix(.88,.4,wet)*tm.z*2.,.045,pud);diffuseColor.rgb*=mix(1.,.42,pud)*mix(1.,.72,wet);flatN=mix(.8,.035,pud);}` : ''}`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=clamp(rgh,.04,1.);')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vA.z;')
      .replace('#include <normal_fragment_maps>', `vec2 ax=tx.xy*2.-1.,ay=ty.xy*2.-1.,az=tz.xy*2.-1.;
        vec3 nl=N0+flatN*(bw.x*vec3(0.,ax.y,ax.x)+bw.y*vec3(ay.x,0.,ay.y)+bw.z*vec3(az.x,az.y,0.));normal=normalize(vR*nl);
        {vec3 dx=dFdx(normal),dy=dFdy(normal);float v=min(.18,.25*(dot(dx,dx)+dot(dy,dy)));roughnessFactor=sqrt(clamp(roughnessFactor*roughnessFactor+v,0.,1.));}`)
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=emi+diffuseColor.rgb*vA.w;')
      .replace('#include <lights_fragment_maps>', `#include <lights_fragment_maps>
        ${ground ? `if(uMirOn>.5&&vB.w>.5){vec4 mp=uMirM*vec4(vW,1.);vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz);vec2 mu=mp.xy/mp.w+wn.xz*vec2(.1,.16);
          float lod=clamp(sqrt(material.roughness)*7.-1.3,0.,6.);radiance=textureLod(uMir,clamp(mu,.002,.998),lod).rgb*mix(1.3,2.4,pud);}` : ''}`)
      .replace('#include <dithering_fragment>', 'gV=vec4((vCur.xy/vCur.w-vPrv.xy/vPrv.w)*.5,normal.xy);'); };
    return m; };
  const uber = makeMat(0), uberG = makeMat(1);

  /* ---------- shapes ---------- */
  const lathe = (p, n = 28) => new T.LatheGeometry(p.map(a => new T.Vector2(a[0], a[1])), n);
  const rbox = (r = .16, n = 5) => { const g = new T.BoxGeometry(1, 1, 1, n, n, n), p = g.attributes.position, q = g.attributes.normal, v = new V3(), c = new V3();
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const f = a => { const t = a * 2; return Math.sign(t) * Math.min(1, Math.abs(t) < .5 ? Math.abs(t) * 1.6 : 1); }; v.set(f(v.x) * .5, f(v.y) * .5, f(v.z) * .5);
      c.copy(v).clamp(new V3(-.5 + r, -.5 + r, -.5 + r), new V3(.5 - r, .5 - r, .5 - r)); v.sub(c); if (v.lengthSq() < 1e-9) v.fromBufferAttribute(q, i); v.normalize(); q.setXYZ(i, v.x, v.y, v.z); c.addScaledVector(v, r); p.setXYZ(i, c.x, c.y, c.z); } return g; };
  const ext = (pts, bev, curve) => { const s = new T.Shape(); if (curve) curve(s); else { pts.forEach((p, i) => i ? s.lineTo(p[0], p[1]) : s.moveTo(p[0], p[1])); s.closePath(); } const g = new T.ExtrudeGeometry(s, { depth: 1 - bev * 2, bevelEnabled: true, bevelSize: bev, bevelThickness: bev, bevelSegments: 3, curveSegments: 14 }); g.translate(0, 0, -.5 + bev); return g; };
  const smoothN = (g, lim = .55) => { const p = g.attributes.position, n = g.attributes.normal, m = new Map(), src = n.array.slice(); for (let i = 0; i < p.count; i++) { const k = [p.getX(i), p.getY(i), p.getZ(i)].map(v => Math.round(v * 500)).join(); m.has(k) ? m.get(k).push(i) : m.set(k, [i]); }
    for (const a of m.values()) for (const i of a) { let x = 0, y = 0, z = 0; for (const j of a) { const q = src[i * 3] * src[j * 3] + src[i * 3 + 1] * src[j * 3 + 1] + src[i * 3 + 2] * src[j * 3 + 2]; if (q > lim) { x += src[j * 3]; y += src[j * 3 + 1]; z += src[j * 3 + 2]; } } const l = Math.hypot(x, y, z) || 1; n.setXYZ(i, x / l, y / l, z / l); } return g; };
  const taper = g => { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i), x = p.getX(i); p.setZ(i, p.getZ(i) * (1 - .24 * clamp((y - .55) / .45, 0, 1)) * (1 - .1 * Math.pow(Math.abs(x) / 1.5, 4)) * (1 - .06 * clamp((.25 - y) / .25, 0, 1))); } g.computeVertexNormals(); return smoothN(g); };
  const starP = Array.from({ length: 10 }, (_, i) => { const a = PI / 2 + i * PI / 5, r = i % 2 ? .22 : .46; return [Math.cos(a) * r, Math.sin(a) * r]; });
  const GEO = {
    box: new T.BoxGeometry(1, 1, 1), rbox: rbox(), ball: new T.SphereGeometry(1, 26, 18), cyl: new T.CylinderGeometry(1, 1, 1, 28), tap: new T.CylinderGeometry(.78, 1, 1, 18, 1), cone: new T.CylinderGeometry(.22, 1, 1, 24),
    tyre: new T.TorusGeometry(1, .27, 14, 40), ring: new T.TorusGeometry(1, .07, 10, 36),
    torso: lathe([[0, 0], [.17, 0], [.185, .05], [.165, .16], [.19, .32], [.215, .43], [.2, .5], [.13, .555], [.07, .58], [0, .585]]),
    dome: new T.SphereGeometry(1, 30, 14, 0, TAU, 0, PI * .56),
    bat: lathe([[0, -.03], [.03, -.025], [.031, -.005], [.017, .02], [.0165, .28], [.024, .48], [.038, .68], [.043, .86], [.04, .95], [.022, .985], [0, .99]], 22),
    bottle: lathe([[0, 0], [.04, 0], [.043, .015], [.043, .14], [.034, .175], [.015, .2], [.0145, .27], [.018, .275], [.018, .29], [0, .29]], 18),
    hat: lathe([[0, .13], [.09, .15], [.125, .12], [.14, .01], [.235, -.005], [.245, .008], [.235, .0], [.14, -.012], [0, -.01]], 30),
    lid: lathe([[0, .07], [.05, .068], [.09, .05], [.12, .058], [.2, .045], [.24, .05], [.3, .012], [.325, .0], [.325, -.02], [.3, -.01], [0, .03]], 34),
    tank: new T.SphereGeometry(1, 28, 18), star: ext(starP, .04),
    fender: smoothN(ext(0, .06, s => { s.absarc(0, 0, .5, .35, PI * .98, false); s.absarc(0, 0, .44, PI * .98, .35, true); })),
    car: taper(ext(0, .11, s => { s.moveTo(-1.5, .0); s.lineTo(-1.5, .34); s.quadraticCurveTo(-1.48, .5, -1.15, .53); s.lineTo(-.72, .57); s.quadraticCurveTo(-.4, .98, -.08, 1); s.lineTo(.4, 1); s.quadraticCurveTo(.78, .97, 1.02, .6); s.quadraticCurveTo(1.45, .58, 1.5, .42); s.lineTo(1.5, 0); s.lineTo(1.28, 0); s.absarc(.94, 0, .33, 0, PI, false); s.lineTo(-.6, 0); s.absarc(-.94, 0, .33, 0, PI, false); s.closePath(); })),
    glassS: taper(ext([[-.58, .6], [-.3, .9], [.02, .92], [.02, .6]], .015)), glassR: taper(ext([[.09, .6], [.09, .92], [.4, .91], [.8, .62]], .015)),
    slab: ext([[-.5, 0], [.5, 0], [0, 1]], .03)
  };

  /* ---------- instance batches ---------- */
  function Batch(name, geo, mat, cap, layer) {
    const g = geo.clone(); this.cap = cap; this.n = 0;
    this.iA = new T.InstancedBufferAttribute(new Float32Array(cap * 4), 4); this.iB = new T.InstancedBufferAttribute(new Float32Array(cap * 4), 4);
    this.p = [0, 1, 2].map(() => new T.InstancedBufferAttribute(new Float32Array(cap * 4), 4));
    g.setAttribute('iA', this.iA); g.setAttribute('iB', this.iB); this.p.forEach((a, i) => g.setAttribute('p' + i, a));
    const m = this.mesh = new T.InstancedMesh(g, mat, cap); m.instanceColor = new T.InstancedBufferAttribute(new Float32Array(cap * 3), 3);
    m.frustumCulled = false; m.matrixAutoUpdate = false; m.castShadow = m.receiveShadow = true; m.layers.set(layer); m.count = 0; scene.add(m);
    this.all = [m.instanceMatrix, m.instanceColor, this.iA, this.iB, ...this.p]; for (const a of this.all) a.setUsage(T.DynamicDrawUsage); }
  Batch.prototype.add = function (m, prev, mat) { const i = this.n; if (i >= this.cap) return; this.n++; const e = this.mesh.instanceMatrix.array; e.set(m, i * 16);
    for (let r = 0; r < 3; r++) { const a = this.p[r].array, k = i * 4; a[k] = prev[r]; a[k + 1] = prev[r + 4]; a[k + 2] = prev[r + 8]; a[k + 3] = prev[r + 12]; }
    const c = this.mesh.instanceColor.array; c[i * 3] = mat.c.r; c[i * 3 + 1] = mat.c.g; c[i * 3 + 2] = mat.c.b; this.iA.array.set(mat.a, i * 4); this.iB.array.set(mat.b, i * 4); };
  Batch.prototype.flush = function () { this.mesh.count = this.n; this.mesh.visible = this.n > 0; if (this.n) for (const a of this.all) { a.clearUpdateRanges(); a.addUpdateRange(0, this.n * a.itemSize); a.needsUpdate = true; } };
  const DYN = {}, STA = {}, GRD = {};
  for (const k in GEO) { DYN[k] = new Batch(k, GEO[k], uber, 420, 0); STA[k] = new Batch(k, GEO[k], uber, k === 'box' ? 5200 : k === 'rbox' ? 900 : 300, 0); }
  GRD.box = new Batch('box', GEO.box, uberG, 40, 1);

  const M = (hex, layer = 0, rough = .5, metal = 0, emis = 0, ts = 1, cell = -1, z = 0, w = 0) => ({ c: new T.Color(hex), a: [layer, rough, metal, emis], b: [ts, cell, z, w] });
  let set = DYN, hist = null, slot = 0, tick = 0; const hists = new Map(), base = new M4(), stack = [], _m = new M4(), _q = new T.Quaternion(), _e = new T.Euler(), _p = new V3(), _s = new V3(), _a = new V3(), _b = new V3(), _y = new V3(0, 1, 0);
  // parts of one thing keep their slot between frames, which gives each its own previous matrix for velocity
  const thing = id => { base.identity(); stack.length = 0; hist = hists.get(id); if (!hist) hists.set(id, hist = { a: [], t: tick }); hist.fresh = tick - hist.t > 1; hist.t = tick; slot = 0; set = DYN; };
  const emit = (g, mat) => { const e = _m.elements; if (set !== DYN) { set[g].add(e, e, mat); return; }
    let h = hist.a[slot]; if (!h || h.g !== g || hist.fresh) { h = hist.a[slot] = { g, m: Float32Array.from(e) }; } slot++; DYN[g].add(e, h.m, mat); h.m.set(e); };
  const push = (x, y, z, rx = 0, ry = 0, rz = 0, s = 1) => { stack.push(base.clone()); _m.compose(_p.set(x, y, z), _q.setFromEuler(_e.set(rx, ry, rz, 'YXZ')), _s.set(s, s, s)); base.multiply(_m); };
  const pop = () => base.copy(stack.pop());
  const P = (g, x, y, z, sx, sy, sz, mat, rx = 0, ry = 0, rz = 0) => { _m.compose(_p.set(x, y, z), _q.setFromEuler(_e.set(rx, ry, rz, 'YXZ')), _s.set(sx, sy, sz)).premultiply(base); emit(g, mat); };
  const seg = (a, b, r, mat, g = 'tap', r2 = r) => { _a.set(...a); _b.set(...b).sub(_a); const l = _b.length() || 1e-4; _q.setFromUnitVectors(_y, _b.divideScalar(l)); _m.compose(_p.set(...a).addScaledVector(_b, l / 2), _q, _s.set(r, l, r2)).premultiply(base); emit(g, mat); };
  const J = (p, r, mat) => P('ball', p[0], p[1], p[2], r, r, r, mat);
  const aim = (g, p, d, s, mat) => { _q.setFromUnitVectors(_y, _b.set(...d).normalize()); _m.compose(_p.set(...p), _q, _s.set(1, s, 1)).premultiply(base); emit(g, mat); };
  const ik = (a, b, l1, l2, h) => { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.min(Math.hypot(...d), l1 + l2 - .001), n = Math.hypot(...d) || 1, k = (l1 * l1 - l2 * l2 + L * L) / (2 * L), u = d.map(v => v / n), dt = h[0] * u[0] + h[1] * u[1] + h[2] * u[2], w = h.map((v, i) => v - u[i] * dt), wl = Math.hypot(...w) || 1, q = Math.sqrt(Math.max(0, l1 * l1 - k * k)); return a.map((v, i) => v + u[i] * k + w[i] / wl * q); };

  /* ---------- people ---------- */
  const BLACK = M('#15181a', LEATHER, .5, 0, 0, 3), CHROME = M('#e8e6e2', METAL, .16, 1, 0, 1), STEEL = M('#8b9296', METAL, .4, 1, 0, 2), WHITE = M('#f3f0ea', SMOOTH, .25), IRIS = M('#1b120d', SMOOTH, .08), GOLD = M('#ffc04d', METAL, .25, 1, 0, 2), HAIR = M('#1d120c', CLOTH, .55, 0, 0, 2), RUB = M('#15161a', RUBBER, .75, 0, 0, 2);
  const rexS = { skin: M('#b9774c', SKIN, .5, 0, 0, 3), top: M('#e9dfca', LEATHER, .42, 0, 0, 3), dark: M('#b32f1f', LEATHER, .4, 0, 0, 3), pants: M('#22384a', CLOTH, .85, 0, 0, 3), b: 1 };
  const styles = {}; const styleOf = k => styles[k.top + k.hat] || (styles[k.top + k.hat] = { skin: M(k.skin, SKIN, .5, 0, 0, 3), top: M(k.top, k.hat === 'fedora' ? CLOTH : k.heavy ? CLOTH : k.shield ? LEATHER : CLOTH, .8, 0, 0, 3), dark: M(k.hatC, CLOTH, .8, 0, 0, 3), pants: M(k.pants, CLOTH, .88, 0, 0, 3), b: k.heavy ? 1.3 : 1, k });
  const oldS = { skin: M('#83502f', SKIN, .5, 0, 0, 3), top: M('#d8674c', CLOTH, .85, 0, 0, 2.5), dark: M('#d9d7d0', CLOTH, .7, 0, 0, 4), pants: M('#48607c', CLOTH, .9, 0, 0, 3), b: .95 };
  // pose: hip height, lean (forward), twist, feet [near z+, far z-], hands in chest space, elbow and knee hints
  function human(st, o, head) { const b = st.b, hip = o.hip ?? .88, F = o.feet || [[.05, .06, .15], [-.05, .06, -.15]];
    F.forEach((f, i) => { const z = i ? -.1 : .1, a = [0, hip, z * b], k = ik(a, [f[0], f[1] + .06, f[2]], .43, .43, o.knee || [1, .1, i ? -.15 : .15]); seg(a, k, .098 * b, st.pants); J(k, .078 * b, st.pants); seg(k, [f[0], f[1] + .05, f[2]], .078 * b, st.pants);
      P('rbox', f[0] + .055, f[1] + .005, f[2], .29, .12, .125, st === rexS ? BLACK : M_SHOE); P('rbox', f[0] + .055, f[1] - .045, f[2], .31, .035, .135, RUB); });
    P('ball', 0, hip + .02, 0, .165 * b, .13, .19 * b, st.pants);
    push(0, hip, 0, 0, o.twist || 0, -(o.lean || 0));
    P('torso', 0, 0, 0, b * .92, 1.02, b * 1.12, st.top); P('cyl', 0, .035, 0, .168 * b, .05, .205 * b, BLACK); P('rbox', .17 * b, .035, 0, .03, .055, .08, GOLD);
    const H = o.hands || [[.12, .06, .3], [.05, .04, -.3]];
    H.forEach((h, i) => { const s = i ? -1 : 1, a = [0, .46, .215 * b * s], e = ik(a, h, .28, .27, o.elbow?.[i] || [-.6, -1, s * .5]); J(a, .088 * b, st.top); seg(a, e, .075 * b, st.bare ? st.skin : st.top); J(e, .06 * b, st.bare ? st.skin : st.top); seg(e, h, .06 * b, st.bare ? st.skin : st.top); P('ball', h[0], h[1], h[2], .055 * b, .06 * b, .05 * b, st === rexS ? BLACK : st.skin); });
    P('cyl', .01, .61, 0, .062 * b, .12, .062 * b, st.skin);
    push(.03, .77, 0, 0, (o.look || 0) - (o.twist || 0) * .8, (o.lean || 0) * .7 + (o.nod || 0)); const s = st.skin;
    P('ball', 0, .01, 0, .138, .165, .125, s); P('ball', .035, -.075, 0, .105, .085, .098, s); P('ball', .145, -.015, 0, .032, .034, .026, s); P('ball', .13, .015, 0, .018, .04, .017, s); for (const z of [1, -1]) P('ball', -.01, -.005, z * .125, .028, .042, .016, s);
    const eyes = big => { for (const z of [1, -1]) { P('ball', .108, .028, z * .05, .026, big ? .034 : .021, .028, WHITE); P('ball', .128, .026, z * .05, .009, .013, .013, IRIS); } };
    head(eyes); pop(); if (o.extra) o.extra(H); pop(); }
  const M_SHOE = M('#2a2523', LEATHER, .55, 0, 0, 3), HELM = M('#f0560f', SMOOTH, .12), CREAM = M('#f7ecd4', SMOOTH, .3), SHADE = M('#0b0d10', SMOOTH, .05, .2), BATM = M('#b8743a', WOOD, .32, 0, 0, 1.6), BATHOT = M('#ffb454', WOOD, .3, 0, 1.4, 1.6), MOUTH = M('#4a1512', SMOOTH, .4);
  const rexHead = () => { P('dome', -.012, .035, 0, .172, .178, .16, HELM); P('ring', -.012, .012, 0, .17, .158, .16, BLACK, PI / 2); P('rbox', .15, .055, 0, .11, .016, .2, BLACK, 0, 0, -.25); P('rbox', -.012, .15, 0, .28, .1, .05, CREAM, 0, 0, 0); P('star', .135, .115, 0, .09, .09, .05, GOLD, 0, PI / 2 , 0);
    for (const z of [1, -1]) { P('ball', .118, .022, z * .052, .018, .036, .043, SHADE, 0, z * -.25); P('ring', .12, .022, z * .052, .042, .036, .06, GOLD, 0, PI / 2 - z * .25); seg([.13, -.052, z * .008], [.118, -.066, z * .075], .023, HAIR); seg([.118, -.066, z * .075], [.1, -.036, z * .115], .013, HAIR); J([.118, -.066, z * .075], .017, HAIR); } P('rbox', .135, .03, 0, .012, .01, .03, GOLD); };
  const crookHead = (k, st, fright) => eyes => { eyes(fright);
    for (const z of [1, -1]) seg([.128, .055, z * .02], [.115, fright ? .09 : .075, z * .085], .011, HAIR);
    P('ball', .118, -.09, 0, .02, fright ? .035 : .009, fright ? .03 : .042, MOUTH);
    if (k.hat === 'beanie') { P('dome', -.01, .045, 0, .152, .165, .14, st.dark); P('cyl', -.01, .055, 0, .156, .05, .143, st.dark); J([-.01, .215, 0], .035, st.dark); }
    if (k.hat === 'hood') { P('ball', -.055, .02, 0, .165, .2, .165, st.dark); P('ring', .035, .0, 0, .17, .175, .3, st.dark, 0, PI / 2); P('ball', -.08, -.17, 0, .15, .08, .17, st.dark); }
    if (k.hat === 'bandana') { P('dome', -.008, .05, 0, .146, .14, .134, st.dark); P('ring', -.008, .05, 0, .142, .132, .3, st.dark, PI / 2); seg([-.14, .05, 0], [-.25, .0, .03], .025, st.dark); seg([-.14, .05, 0], [-.23, -.06, -.02], .022, st.dark); P('ball', .06, -.085, 0, .098, .068, .105, st.dark); }
    if (k.hat === 'mohawk') { for (let i = 0; i < 7; i++) { const a = .9 + i * .33; P('cone', Math.cos(a) * .15, .02 + Math.sin(a) * .17, 0, .03, .11, .018, st.dark, 0, 0, a - PI / 2); } P('ring', .15, -.045, 0, .016, .016, .02, GOLD, 0, PI / 2); }
    if (k.hat === 'fedora') { P('hat', 0, .09, 0, 1.12, 1.15, 1.05, st.dark); P('cyl', 0, .125, 0, .152, .035, .143, M_BAND); seg([.128, -.05, .06], [.128, -.05, -.06], .014, HAIR); } };
  const M_BAND = M('#a3281a', CLOTH, .6), LIDM = M('#8f989b', METAL, .42, 1, 0, 1.5), GLASS = M('#2f8a55', SMOOTH, .06, 0, .05), RED = M('#b0261a', METAL, .35, .6), PIPE = M('#9aa2a6', METAL, .35, 1);
  const LETTER = M('#f7f3e6', CLOTH, .8, 0, 0, 3);

  function rexPose(s) { const p = s.P, m = s.move, mv = s.mode === 'brawl' && Math.hypot(m.x, m.y) > .15 && p.roll <= 0, w = p.walk, si = Math.sin(w), co = Math.cos(w); const o = { lean: .07, twist: 0 };
    o.feet = mv ? [[si * .3, .06 + Math.max(0, co) * .16, .13], [-si * .3, .06 + Math.max(0, -co) * .16, -.13]] : [[-.13, .06, .2], [.16, .06, -.16]]; o.hip = mv ? .84 + Math.abs(co) * .035 : .85 + (s.still ? 0 : Math.sin(s.time * 2.4) * .008); if (mv) o.lean = .2;
    let g = [.2, .3, .17], d = [-.42, .9, .28];
    if (p.ch >= 0) { const c = smooth(p.ch / .3); g = [mix(.2, -.06, c), mix(.3, .4, c), mix(.17, .3, c)]; d = [mix(-.42, -.5, c), .85, mix(.28, -.35, c)]; o.twist = -.75 * c; o.hip -= .05 * c; if (p.ch > .6 && !s.calm) g[1] += Math.sin(s.time * 60) * .006; }
    if (p.sw >= 0) { const t = 1 - Math.pow(1 - clamp(p.sw / .19, 0, 1), 2), th = mix(2.5, -1.8, t); g = [Math.cos(th) * .3 + .1, .24 + t * .12, Math.sin(th) * .26]; d = [Math.cos(th), mix(-.1, .45, t), Math.sin(th)]; o.twist = mix(-.8, .95, t); o.hip = .8; o.lean = .16; o.feet = [[-.24, .06 + t * .03, .18], [.27, .06, -.16]]; o.th = th; }
    return Object.assign(o, { g, d }); }
  function rex(s, riding) { const p = s.P, o = rexPose(s), L = Math.hypot(...o.d), d = o.d.map(v => v / L), bats = !riding || p.ch >= 0 || p.sw >= 0; if (riding) { o.hip = .8; o.lean = .2; o.feet = [[.42, .24, .2], [.42, .24, -.2]]; o.twist *= .7; o.knee = [1, .5, 0]; }
    const near = o.g, far = o.g.map((v, i) => v + d[i] * .09); o.hands = bats ? [near, far] : [[.56, .2, .27], [.56, .2, -.27]]; o.nod = riding ? .08 : 0;
    o.extra = () => { for (const z of [1, -1]) { P('ball', -.0, .475, z * .2, .1, .055, .085, rexS.dark); } P('ring', 0, .56, 0, .095, .1, .5, rexS.top, PI / 2); P('cyl', 0, .24, 0, .193, .05, .225, rexS.dark); P('rbox', .185, .3, 0, .012, .4, .018, STEEL, 0, 0, -.06); P('star', .19, .4, .085, .1, .1, .03, GOLD, 0, PI / 2 - .35);
      if (bats) aim('bat', o.g, d, p.reach, p.ch >= .6 ? BATHOT : BATM); else { aim('bat', [-.2, .0, .16], [-.35, .9, .1], p.reach, BATM); } };
    human(rexS, o, rexHead); return o; }
  function crook(e, s, fly) { const k = e.k, st = styleOf(k); st.bare = k.hat === 'mohawk'; const wind = e.st === 'wind', hit = e.st === 'hit', stun = e.st === 'stun', walk = !fly && e.st === 'walk' && s.mode !== 'spot', w = e.walk || 0, si = Math.sin(w), co = Math.cos(w), o = { lean: .13, hip: .85 }; let h = [.32, .18, .22], f = [.26, .2, -.2], td = [.45, .9, .05];
    if (walk) { o.feet = [[si * .28, .06 + Math.max(0, co) * .13, .14], [-si * .28, .06 + Math.max(0, -co) * .13, -.14]]; h[0] += si * .06; f[0] -= si * .08; } else o.feet = [[-.14, .06, .19], [.17, .06, -.18]];
    if (s.mode === 'spot') { h = [.22, .55 + Math.sin(w) * .13, .24]; td = [.2, 1, .1]; }
    if (wind) { const sh = s.calm ? 0 : Math.sin(s.time * 50) * .012; o.lean = -.14; o.twist = -.6; h = e.act === 'throw' ? [-.2 + sh, .74, .24] : [-.12 + sh, .7, .26]; td = [-.7, .7, 0]; if (k.weapon === 'fist' && e.act !== 'throw') h = [-.25 + sh, .34, .34]; }
    if (hit) { o.lean = .38; o.twist = .6; h = [.52, .3, .06]; td = [.9, .12, .1]; o.feet = [[-.3, .06, .16], [.32, .06, -.14]]; o.hip = .78; }
    if (stun) { o.lean = -.38; h = [.25, .62, .32]; f = [.2, .62, -.34]; } if (fly) { o.lean = -.25; h = [.2, .8, .3]; f = [.1, .82, -.3]; o.feet = [[.35, .3, .28], [-.25, .22, -.25]]; } if (k.shield && !fly) f = [.38, .28, -.02];
    o.hands = [h, f]; const L = Math.hypot(...td); td = td.map(v => v / L);
    o.extra = () => { if (e.kind === 'boss') { P('rbox', .185, .36, 0, .06, .3, .16, LETTER); P('rbox', .222, .34, 0, .02, .28, .05, M_BAND); for (const z of [1, -1]) P('ball', 0, .48, z * .28, .12, .07, .1, st.top); P('ring', .24, .2, 0, .1, .03, .2, GOLD, 0, PI / 2); } else if (!k.heavy) { P('ring', 0, .55, 0, .09, .1, .5, st.top, PI / 2); P('cyl', 0, .3, 0, .19, .035, .222, LETTER); }
      const at = q => [h[0] + td[0] * q, h[1] + td[1] * q, h[2] + td[2] * q];
      if (k.weapon === 'crowbar') { seg(at(-.1), at(.55), .018, RED, 'cyl'); const q = at(.55); seg(q, [q[0] + td[1] * .1, q[1] - td[0] * .1, q[2]], .018, RED); J(q, .02, RED); } if (k.weapon === 'pipe') { seg(at(-.1), at(.6), .024, PIPE, 'cyl'); P('ball', ...at(.6), .034, .034, .034, PIPE); } if (k.weapon === 'bottle' && !hit) aim('bottle', at(-.04), td, 1, GLASS); if (e.kind === 'boss' && wind && e.act === 'throw') { P('rbox', h[0], h[1] + .28, 0, .42, .42, .42, SAFE); }
      if (k.shield && !fly) { P('lid', .48, .27, 0, 1, 1, 1, LIDM, 0, 0, -PI / 2); P('ring', .56, .27, 0, .05, .06, .1, STEEL, PI / 2, 0, 0); } };
    human(st, o, crookHead(k, st, fly || stun)); }
  const SAFE = M('#4d5a5e', METAL, .5, .8, 0, 2), SAFED = M('#77868a', METAL, .35, .9, 0, 2);
  const safeAt = () => { P('rbox', 0, 0, 0, .8, .8, .8, SAFE); P('rbox', 0, 0, .39, .6, .6, .06, SAFED); P('cyl', 0, 0, .44, .1, .06, .1, GOLD, PI / 2); for (let i = 0; i < 3; i++) P('cyl', .17 * Math.cos(i * TAU / 3), .17 * Math.sin(i * TAU / 3), .45, .022, .04, .022, CHROME, PI / 2); };

  /* ---------- vehicles ---------- */
  const PAINT = M('#a5160c', SMOOTH, .09, .25), SEAT = M('#191513', LEATHER, .4, 0, 0, 3), LAMP = M('#fff0c4', SMOOTH, .1, 0, 9), TAIL = M('#ff2413', SMOOTH, .15, 0, 2.2), BLU = M('#2b7dff', SMOOTH, .15, 0, 9), REDL = M('#ff2a1a', SMOOTH, .15, 0, 9), BLU0 = M('#12315e', SMOOTH, .15), RED0 = M('#4c0f0a', SMOOTH, .15), ENG = M('#5d6469', METAL, .4, 1, 0, 3);
  function wheel(x, y, r, a, z = 0, spokes = 9, fat = 1) { P('tyre', x, y, z, r * .8, r * .8, r * .5 * fat, RUB); P('ring', x, y, z, r * .66, r * .66, r * .8 * fat, CHROME); P('cyl', x, y, z, r * .15, r * .7 * fat, r * .15, CHROME, PI / 2); P('cyl', x, y, z - .012, r * .4, .02, r * .4, STEEL, PI / 2); for (let i = 0; i < spokes; i++) { const t = a + i * TAU / spokes; seg([x, y, z + .03], [x + Math.cos(t) * r * .66, y + Math.sin(t) * r * .66, z], .008, CHROME, 'cyl'); } }
  function bike(s) { const mov = s.riding && s.mode !== 'spot', a = -s.dist / .42, on = Math.floor(s.time * 6) % 2, b = s.bob; wheel(-.84, .42, .42, a); wheel(1.12, .42, .42, a); push(0, b, 0);
    for (const z of [.11, -.11]) { seg([1.12, .42, z], [.72, 1.12, z * .9], .032, CHROME, 'cyl'); seg([1.02, .6, z], [.8, .98, z * .95], .043, STEEL, 'cyl'); seg([-.84, .42, z], [-.1, .4, z], .032, CHROME, 'cyl'); seg([-.8, .5, z * 1.3], [-.45, .92, z * 1.2], .026, CHROME, 'cyl'); }
    seg([.74, 1.05, 0], [.2, .46, 0], .038, BLACK, 'cyl'); seg([.2, .46, 0], [-.42, .38, 0], .036, BLACK, 'cyl'); seg([.66, .98, 0], [-.4, .82, 0], .04, BLACK, 'cyl');
    P('rbox', .02, .42, 0, .56, .28, .3, ENG); P('cyl', .08, .42, .17, .13, .05, .13, CHROME, PI / 2); for (const q of [-.42, .42]) { push(.03, .52, 0, 0, 0, q); for (let i = 0; i < 6; i++) P('cyl', 0, .05 + i * .045, 0, .125, .02, .13, ENG); P('ball', 0, .34, 0, .12, .07, .125, CHROME); pop(); }
    for (const [y, x] of [[.3, -1.35], [.2, -1.25]]) { seg([.18, .56, .2], [.22, y, .24], .035, CHROME, 'cyl'); J([.22, y, .24], .037, CHROME); seg([.22, y, .24], [x, y + .03, .25], .043, CHROME, 'cyl'); P('ring', x, y + .03, .25, .04, .04, .06, BLACK, 0, PI / 2); }
    P('tank', .32, .98, 0, .37, .17, .19, PAINT, 0, 0, .1); P('rbox', .32, 1.0, .185, .32, .035, .02, CREAM, 0, -.02, .1); P('cyl', .3, 1.15, 0, .04, .03, .04, CHROME); P('ball', -.24, .93, 0, .34, .09, .19, SEAT); P('ball', -.62, 1.0, 0, .16, .13, .15, SEAT);
    P('fender', -.84, .42, 0, 1.02, 1.02, .24, PAINT, 0, 0, .25); P('fender', 1.12, .42, 0, .98, .98, .2, PAINT, 0, 0, -.5); for (const z of [1, -1]) P('rbox', -.86, .72, z * .22, .5, .3, .15, SEAT);
    seg([.7, 1.14, 0], [.58, 1.38, 0], .03, CHROME, 'cyl'); for (const z of [1, -1]) { seg([.58, 1.38, 0], [.55, 1.42, z * .22], .017, CHROME, 'cyl'); seg([.55, 1.42, z * .22], [.36, 1.34, z * .36], .02, BLACK, 'cyl'); seg([.55, 1.42, z * .2], [.62, 1.6, z * .3], .008, CHROME, 'cyl'); P('ball', .62, 1.62, z * .32, .02, .045, .065, CHROME); }
    P('ball', .9, 1.12, 0, .13, .125, .125, CHROME); P('ball', .96, 1.12, 0, .085, .105, .105, LAMP); P('rbox', -1.36, .68, 0, .05, .07, .13, TAIL); seg([-1.12, .85, 0], [-1.12, 1.3, 0], .014, CHROME, 'cyl'); P('ball', -1.12, 1.3, .06, .05, .06, .05, on ? REDL : RED0); P('ball', -1.12, 1.3, -.06, .05, .06, .05, on ? BLU0 : BLU); P('ball', -1.12, 1.2, 0, .04, .02, .1, BLACK);
    pop(); }
  const CARP = [M('#d08a10', SMOOTH, .08, .3), M('#0f5c63', SMOOTH, .08, .3)], CGLASS = M('#0c1416', SMOOTH, .04);
  function car(o, s) { const h = hash(Math.round(o.y)) > .5 ? 0 : 1, a = o.x * S / .33; P('car', 0, .3, 0, 1.06, 1.12, 1.62, CARP[h]); P('glassS', 0, .3, 0, 1.06, 1.12, 1.66, CGLASS); P('glassR', 0, .3, 0, 1.06, 1.12, 1.66, CGLASS); P('box', 0, .66, 0, 3.1, .022, 1.655, CHROME); for (const z of [1, -1]) { P('rbox', .06, .8, z * .83, .13, .025, .03, CHROME); P('rbox', -.62, 1.0, z * .92, .08, .11, .18, CARP[h]); P('ball', -1.6, .63, z * .55, .05, .1, .15, LAMP); P('rbox', 1.6, .62, z * .57, .06, .11, .26, TAIL); wheel(-1, .33, .33, a, z * .72, 5, 1.3); wheel(1, .33, .33, a, z * .72, 5, 1.3); }
    P('rbox', -.68, 1.17, 0, .5, .03, 1.12, CGLASS, 0, 0, .86); P('rbox', .92, 1.17, 0, .5, .03, 1.12, CGLASS, 0, 0, -.84); P('rbox', -1.6, .42, 0, .12, .15, 1.6, CHROME); P('rbox', 1.6, .42, 0, .12, .15, 1.6, CHROME); P('rbox', 0, .32, 0, 1.2, .1, 1.55, BLACK); }

  /* ---------- pickups and hazards ---------- */
  const HOLE = M('#0b0a0a', ASPHALT, .5, 0, 0, 1.5), RIM = M('#5b5552', ASPHALT, .95, 0, 0, 2), CONE = M('#ff4c08', SMOOTH, .45, 0, .08), BALLM = M('#f6f1e4', LEATHER, .5, 0, .12, 4), STITCH = M('#c02a1c', CLOTH, .7), DOUGH = M('#c07a35', PLASTER, .6, 0, .05, 4), ICING = M('#ff6f98', SMOOTH, .16, 0, .15), SPR = ['#ffffff', '#ffd23c', '#48c6ff', '#7be04a'].map(c => M(c, SMOOTH, .3, 0, .2));
  function obstacle(o, s) { base.makeTranslation(wx(o.x), 0, wz(o.y));
    if (o.k === 'hole') { P('cyl', 0, .012, 0, .72, .012, .46, HOLE); for (let i = 0; i < 15; i++) { const a = i * TAU / 15, r = .9 + hash(i + (o.x | 0)) * .25; P('rbox', Math.cos(a) * .72 * r, .02, Math.sin(a) * .47 * r, .2 + hash(i) * .14, .07, .15, RIM, 0, -a + hash(i * 3), hash(i * 7) * .3); } }
    if (o.k === 'cone') { if (o.hit) push(0, .18, 0, 0, s.time * 6, -1.4); P('rbox', 0, .03, 0, .62, .05, .62, CONE); P('cone', 0, .44, 0, .25, .8, .25, CONE); P('cyl', 0, .47, 0, .175, .13, .175, CREAM); if (o.hit) pop(); }
    if (o.k === 'ball') { push(0, .62 + Math.sin(s.time * 5 + o.x) * .07, 0, s.time * 2, s.time * 1.4); J([0, 0, 0], .21, BALLM); for (const z of [1, -1]) P('ring', 0, 0, z * .11, .183, .183, .15, STITCH); pop(); }
    if (o.k === 'donut') { push(0, .75, 0, .5, s.time * 1.6, 0); P('tyre', 0, 0, 0, .22, .22, .3, DOUGH); P('tyre', 0, 0, .025, .22, .22, .275, ICING); for (let i = 0; i < 16; i++) { const a = i * TAU / 16, r = .19 + hash(i) * .06; P('rbox', Math.cos(a) * r, Math.sin(a) * r, .095, .05, .015, .015, SPR[i % 4], 0, 0, i * 2.3); } pop(); }
    if (o.k === 'car') car(o, s); }

  /* ---------- city ---------- */
  const WALLS = [['#2f6a70', PLASTER], ['#93402f', BRICK], ['#5c6c74', CONCRETE], ['#a8683a', BRICK], ['#5b7750', PLASTER]], AWN = ['#b32f1f', '#d39118', '#1b6d75', '#e8dcc0'], wallM = WALLS.map(([c, l]) => M(c, l, .92, 0, 0, l === BRICK ? .8 : .5)), awnM = AWN.map(c => M(c, CLOTH, .85, 0, 0, 2)), awnW = M('#efe4cd', CLOTH, .85, 0, 0, 2), TRIM = M('#d8cbb2', CONCRETE, .8, 0, 0, 1), DARK = M('#1c2426', METAL, .55, .6, 0, 1), FRAME = M('#efe6d2', WOOD, .55, 0, 0, 1), DOOR = M('#16363c', WOOD, .4, 0, 0, 1), WALK = M('#9b9087', CONCRETE, .85, 0, 0, .45), CURB = M('#a9a196', CONCRETE, .75, 0, 0, .8), POSTM = M('#1b2a2c', METAL, .45, .7, 0, 1), BULB = M('#ffe2a4', SMOOTH, .3, 0, 14), HYD = M('#c23a12', SMOOTH, .35), LEAF = ['#4b5a21', '#5e6424', '#3a4c1f'].map(c => M(c, CLOTH, .8, 0, 0, 2)), BARK = M('#4a3425', WOOD, .9, 0, 0, 2);
  const HW = 230 * S, ZF = -6.15; const litM = {}, sigM = {};
  const pane = (lit, v) => litM[lit + ',' + v] || (litM[lit + ',' + v] = M('#0d1417', SMOOTH, .05, 0, 0, 1, -3, lit, v)), sign = (hex, i, e) => sigM[hex + i] || (sigM[hex + i] = M(hex, METAL, .5, .1, 0, 1, i, e));
  function house(i) { base.makeTranslation((i + .5) * HW, 0, ZF); const h = 4.5 + hash(i) * 2.5, wm = wallM[hash(i + 9) * 5 | 0], w = HW - .06, D = 5;
    P('box', 0, h / 2 + 1.5, -D / 2, w, h - 3, D, wm); P('box', -w / 2 + .14, 1.55, -D / 2, .28, 3.1, D, wm); P('box', w / 2 - .1, 1.55, -D / 2, .2, 3.1, D, wm); P('box', .78, 1.55, -D / 2, .3, 3.1, D, wm); P('box', -.66, .32, -D / 2, 2.8, .64, D, wm); P('box', 0, 1.5, -3, w, 3, 3.6, DARK);
    P('box', 0, h + .02, .06, w + .12, .16, .32, TRIM); P('box', 0, h - .16, .03, w + .04, .1, .2, TRIM); P('box', 0, h + .22, -.05, w, .3, .22, wm); P('box', 0, 3.16, .05, w, .12, .2, TRIM); for (let k = 0; k < 12; k++) P('box', -w / 2 + .2 + k * (w - .4) / 11, h - .06, .1, .12, .13, .2, TRIM);
    const rows = Math.max(1, Math.floor((h - 3.35) / 1.25)), gap = (h - 3.3) / rows; for (let r = 0; r < rows; r++) for (let a = 0; a < 4; a++) { const x = -w / 2 + .66 + a * (w - 1.32) / 3, y = 3.35 + gap * (r + .5) - .05, wh = Math.min(.95, gap * .72), lit = hash(i * 17 + a * 5 + r * 3) > .5;
      P('box', x, y, .012, .6, wh, .03, pane(lit ? 1.5 + hash(a + i) : 0, hash(a * 3 + i))); P('box', x, y - wh / 2 - .04, .08, .76, .07, .2, TRIM); P('box', x, y + wh / 2 + .05, .05, .74, .1, .12, TRIM); for (const q of [-.31, 0, .31]) P('box', x + q, y, .035, q ? .05 : .03, wh, .05, FRAME); P('box', x, y, .035, .6, .03, .05, FRAME); if (hash(i * 7 + a + r * 11) > .86) { P('rbox', x, y - wh * .22, .22, .52, .36, .4, STEEL); P('box', x, y - wh * .22, .43, .4, .22, .01, DARK); } }
    P('box', -.66, 1.5, -.12, 2.62, 1.8, .03, pane(2.6, hash(i + 3))); for (const x of [-1.96, -.66, .64]) P('box', x, 1.5, -.08, .06, 1.8, .1, DARK); P('box', -.66, .66, -.02, 2.72, .08, .26, TRIM); P('box', -.66, 2.42, -.08, 2.7, .08, .12, DARK);
    P('box', 1.4, 1.17, -.16, .96, 2.06, .06, DOOR); P('box', 1.4, 1.5, -.12, .62, 1.05, .02, pane(1.4, hash(i + 5))); P('box', 1.4, 2.35, -.12, .96, .34, .04, pane(2, .4)); P('ball', 1.76, 1.1, -.08, .04, .04, .04, GOLD); P('box', 1.4, .09, .1, 1.1, .16, .5, CURB);
    const aw = awnM[hash(i + 4) * 4 | 0]; for (let j = 0; j < 9; j++) { P('box', -1.94 + j * .32, 2.36, .47, .32, .035, 1.02, j % 2 ? aw : awnW, .5); P('box', -1.94 + j * .32, 2.03, .92, .32, .17, .025, j % 2 ? aw : awnW); }
    P('rbox', -.66, 2.86, .13, 2.5, .5, .16, sign('#12282c', hash(i + 2) * 8 | 0, 4.5)); for (const x of [-1.5, .2]) { seg([x, 3.05, .2], [x, 3.12, .5], .012, DARK, 'cyl'); P('cone', x, 3.1, .5, .07, .08, .07, DARK); }
    if (hash(i + 21) > .5) { P('box', w / 2 - .22, h / 2 + .3, .07, .08, h - .6, .08, DARK); } if (hash(i + 31) > .62) { P('cyl', -.8, h + .85, -2.4, .6, 1, .6, BARK); P('cone', -.8, h + 1.5, -2.4, .7, .35, .7, DARK); for (const q of [-.4, .4]) P('box', -.8 + q, h + .2, -2.4 + q, .06, .6, .06, DARK); } else if (hash(i + 41) > .4) { P('rbox', .9, h + .5, -1.5, .9, .6, .8, STEEL); seg([.2, h, -1.2], [.2, h + 1.5, -1.2], .015, DARK, 'cyl'); seg([-.1, h + 1.3, -1.2], [.5, h + 1.3, -1.2], .01, DARK, 'cyl'); }
    const q = hash(i + 51); if (q > .72) { P('cyl', 1.95, .42, 2.35, .12, .52, .12, HYD); P('ball', 1.95, .7, 2.35, .13, .12, .13, HYD); P('cyl', 1.95, .5, 2.35, .055, .38, .055, HYD, PI / 2); P('cyl', 1.95, .18, 2.35, .17, .06, .17, HYD); } else if (q > .46) { P('cyl', -2, .52, .75, .26, .76, .26, STEEL); P('lid', -2, .92, .75, .85, 1, .85, LIDM); P('rbox', -1.45, .36, .75, .44, .46, .42, BLACK, 0, .4); } else if (q > .22) { P('rbox', 2.05, .32, 2.1, .7, .4, .7, CURB); seg([2.05, .4, 2.1], [2.1, 2.1, 2.1], .06, BARK); for (let k = 0; k < 9; k++) P('ball', 2.1 + (hash(i + k) - .5) * 1, 2.35 + hash(i * 3 + k) * .85, 2.1 + (hash(i * 5 + k) - .5) * .9, .4, .32, .4, LEAF[k % 3], k, k * 2); } }
  function lamp(i) { base.makeTranslation(wx(i * 460 + 30), .14, -3.75); P('cyl', 0, .18, 0, .13, .36, .13, POSTM); seg([0, .2, 0], [0, 4.5, 0], .06, POSTM); seg([0, 4.45, 0], [.12, 4.75, .5], .035, POSTM, 'cyl'); seg([.12, 4.75, .5], [.2, 4.72, 1.1], .032, POSTM, 'cyl'); P('ring', 0, 1.3, 0, .06, .06, .3, POSTM, PI / 2); P('rbox', .2, 4.7, 1.2, .24, .1, .56, POSTM); P('rbox', .2, 4.64, 1.2, .16, .035, .42, BULB); }
  const FAR = ['#5a4d50', '#4c4a55', '#6b4c44'].map(c => [0, 1, 2, 3].map(k => M(c, PLASTER, .85, 0, 0, .3, -2, 2.4, k + .3)));
  function skyline(row, i, w, z, lo, hi) { const h = lo + hash(i + row * 31) * hi, k = hash(i * 3 + row); base.makeTranslation((i + .5) * w, 0, z - hash(i * 7) * 10); const m = FAR[row][hash(i * 5) * 4 | 0]; P('box', 0, h / 2, 0, w * (.6 + k * .32), h, w * .8, m); if (k > .5) P('box', w * .06, h + h * .07, 0, w * .4, h * .16, w * .45, m); if (k > .72) seg([0, h, 0], [0, h * 1.35, 0], w * .012, DARK, 'cyl'); if (k < .22) { P('dome', 0, h, 0, w * .26, w * .24, w * .26, m); } }

  const MINT = M('#9fcf9a', CLOTH, .8, 0, 0, 3), WOODC = M('#a06a34', WOOD, .75, 0, 0, 1), WOODD = M('#71451f', WOOD, .8, 0, 0, 1), TEAL = M('#17646b', SMOOTH, .3, .3), STONE = M('#cfc3ab', CONCRETE, .75, 0, 0, .7), STONEL = M('#e9dfc9', CONCRETE, .65, 0, 0, .7), PINK = M('#ff8aa4', SMOOTH, .22), VAN = M('#f2ead8', SMOOTH, .18), VOID = M('#050607', SMOOTH, .6), GEM = M('#9fe9ff', SMOOTH, .03, 0, .8), SCREEN = M('#7ff0c4', SMOOTH, .1, 0, 2), PURSE = M('#a3221d', LEATHER, .35, 0, 0, 3), WAFF = M('#c98436', BRICK, .7, 0, 0, 4);
  const cash = (n, r) => { for (let i = 0; i < n; i++) P('box', (i - n / 2) * r + hash(i) * .2, .175 + (i % 2) * .025, 1.1 + hash(i * 3) * .5, .34, .05, .16, MINT, 0, hash(i * 5) * 2); };
  function prop(k, sx) { base.makeTranslation(wx(sx + 230), 0, -5.1);
    if (k === 'bench') { push(0, .14, .9); for (const x of [-.75, .75]) { P('rbox', x, .22, 0, .07, .44, .5, DARK); P('rbox', x, .68, -.24, .06, .6, .06, DARK, -.15); } for (let i = 0; i < 4; i++) P('rbox', 0, .46, -.18 + i * .13, 1.9, .045, .11, WOODC); for (let i = 0; i < 3; i++) P('rbox', 0, .64 + i * .14, -.26 - i * .02, 1.9, .11, .04, WOODC, -.15); P('rbox', 1.5, .16, .35, .42, .3, .2, PURSE, 0, .4); P('ring', 1.5, .36, .35, .12, .13, .2, PURSE, 0, .4); pop(); }
    if (k === 'atm') { P('rbox', 0, 1.2, .1, 1.15, 2.1, .85, TEAL); P('box', 0, 1.62, .54, .8, .5, .03, SCREEN); P('box', 0, 1.2, .56, .8, .22, .1, STEEL, .5); for (let i = 0; i < 12; i++) P('rbox', -.2 + i % 4 * .12, 1.16 + (i / 4 | 0) * .05, .64, .08, .03, .03, BLACK, .5); P('rbox', 0, 2.42, .16, 1.2, .42, .5, sign('#a3221d', 9, 6)); P('rbox', -.05, .72, .53, .7, .4, .06, VOID, 0, 0, .12); P('rbox', .55, .42, .95, .6, .5, .04, TEAL, -1.2, .5); cash(11, .34); }
    if (k === 'shop') { P('box', 0, 1.55, -.3, 4.4, 2.8, 1.2, STONEL); P('box', 0, 1.32, .31, 3.7, 1.5, .05, pane(3.4, .1)); for (const x of [-1.86, 1.86]) P('box', x, 1.32, .36, .09, 1.6, .12, GOLD); P('box', 0, .54, .4, 3.9, .1, .3, GOLD); P('box', 0, 2.1, .36, 3.8, .08, .12, GOLD); P('rbox', 0, 2.62, .36, 3.3, .6, .16, sign('#4a1015', 8, 5)); P('box', 0, 3.02, .1, 4.6, .16, .7, STONE); for (let i = 0; i < 9; i++) P('slab', -.7 + i * .18, .62 + (i % 2) * .1, .4, .18, .3 + hash(i) * .35, .02, GEM, 0, 0, hash(i) - .5); for (let i = 0; i < 14; i++) P('ball', -1.6 + i * .25, .2, .9 + hash(i) * .7, .05, .05, .05, i % 2 ? GEM : GOLD); }
    if (k === 'truck') { push(0, .0, .9); P('rbox', -.55, 1.5, 0, 3.3, 2.1, 1.7, VAN); P('rbox', 1.55, 1.1, 0, 1.25, 1.35, 1.6, PINK); P('rbox', 1.72, 1.45, 0, .85, .55, 1.63, CGLASS); P('box', -.65, 1.72, .86, 1.6, .8, .03, pane(3.2, .7)); P('box', -.65, 1.28, 1.0, 1.75, .06, .32, STEEL); for (let j = 0; j < 7; j++) P('box', -1.4 + j * .25, 2.24, 1.06, .25, .03, .5, j % 2 ? PINK : VAN, .35); P('rbox', -.55, .82, .0, 3.32, .16, 1.73, PINK); P('rbox', -.55, 2.72, .1, 2.2, .36, .2, sign('#8a2340', 11, 4)); P('cone', -.1, 2.95, -.4, .3, .9, .3, WAFF, PI); J([-.1, 3.5, -.4], .36, PINK); J([-.1, 3.86, -.4], .25, VAN); J([-.1, 4.1, -.4], .08, REDL); for (const x of [-1.4, 1.45]) wheel(x, .38, .38, .3, .75, 5, 1.4); P('rbox', 2.2, .75, 0, .12, .16, 1.6, CHROME); P('ball', 2.18, 1.0, .55, .06, .13, .13, LAMP); pop(); }
    if (k === 'crates') { for (const [a, b, z] of [[-1.3, 0, .1], [-.1, 0, 0], [1.1, 0, .15], [-.7, 1, 0], [.5, 1, .1]]) { push(a, .67 + b * 1.08, z, 0, hash(a + 3) * .16 - .08); P('box', 0, 0, 0, 1, 1, 1, WOODC); for (const q of [-.48, .48]) { P('box', q, 0, .51, .13, 1.06, .06, WOODD); P('box', 0, q, .515, 1.06, .13, .06, WOODD); P('box', .51, q, 0, .06, .13, 1.06, WOODD); } P('box', 0, 0, .51, .11, 1.22, .05, WOODD, 0, 0, .78); pop(); } }
    if (k === 'bank') { P('box', 0, 1.9, -.5, 5.4, 3.5, 1.4, STONE); P('box', 0, .24, .5, 5.7, .22, 1.3, STONEL); P('box', 0, .4, .35, 5.5, .16, 1, STONEL); for (const x of [-2.3, -1.35, 1.35, 2.3]) { P('cyl', x, 1.8, .55, .22, 2.6, .22, STONEL); P('box', x, .55, .55, .56, .14, .56, STONEL); P('box', x, 3.12, .55, .58, .16, .56, STONEL); } P('box', 0, 3.45, .3, 5.6, .52, 1.2, STONEL); P('box', 0, 3.45, .92, 3, .44, .04, sign('#5a1c14', 10, 3.5)); P('slab', 0, 3.72, .3, 5.9, 1.05, 1.2, STONEL); P('star', 0, 4.12, .94, .55, .55, .1, GOLD); P('cyl', 0, 1.55, .2, .95, .1, .95, VOID, PI / 2); P('ring', 0, 1.55, .26, .98, .98, 1.4, STEEL); push(1.02, 1.55, .3, 0, -1.1); P('cyl', .85, 0, 0, .86, .24, .86, STEEL, PI / 2); P('ring', .85, 0, .15, .3, .3, .5, GOLD); for (let i = 0; i < 6; i++) P('cyl', .85 + Math.cos(i) * .7, Math.sin(i * 1.047) * .7, .14, .05, .08, .05, CHROME, PI / 2); pop(); cash(16, .3); } }
  function bystander(s) { thing('by'); const ch = s.mode === 'clear', j = ch && !s.calm ? Math.abs(Math.sin(s.time * 9)) * .26 : 0; base.makeRotationY(-1.1).setPosition(wx(s.sceneX + 110), .14 + j, -3.95); base.scale(_s.set(.93, .93, .93));
    human(oldS, { lean: .1, hands: ch ? [[.05, .98, .26], [.05, .98, -.26]] : [[.12, .76, .15], [.12, .76, -.15]], elbow: [[0, -.2, 1], [0, -.2, -1]] }, eyes => { eyes(true); P('dome', -.025, .02, 0, .15, .17, .138, oldS.dark); J([-.15, .1, 0], .065, oldS.dark); P('ball', .12, -.085, 0, .015, ch ? .014 : .032, .035, MOUTH); for (const z of [1, -1]) P('ring', .128, .026, z * .05, .038, .036, .06, GOLD, 0, PI / 2); }); }

  let cityKey = ''; const statics = s => { const x0 = s.camX * S, W = s.W * S, key = Math.floor(x0 / 4) + '|' + s.W + '|' + (s.prop || '') + (s.prop ? s.sceneX : ''); if (key === cityKey) return; cityKey = key; set = STA; for (const k in STA) STA[k].n = 0; set = STA;
    const mid = x0 + W / 2, hw = W / 2; for (let i = Math.floor((mid - hw * 1.75 - 6) / HW); i <= (mid + hw * 1.75 + 6) / HW; i++) house(i); for (let i = Math.floor((mid - hw - 14) / (460 * S)); i <= (mid + hw + 14) / (460 * S); i++) lamp(i);
    for (const [r, w, z, lo, hi] of [[0, 6.5, -30, 5, 9], [1, 11, -68, 11, 19], [2, 20, -140, 18, 44]]) { const span = hw * (1 - z / 13) + 24; for (let i = Math.floor((mid - span) / w); i <= (mid + span) / w; i++) skyline(r, i, w, z, lo, hi); }
    if (s.prop) prop(s.prop, s.sceneX); set = GRD; GRD.box.n = 0; base.makeTranslation(Math.round(mid), 0, 0); P('box', 0, -.05, 4.4, 160, .1, 15.6, ROAD); P('box', 0, .07, -3.42, 160, .14, .24, CURB); P('box', 0, .06, -5.1, 160, .13, 3.2, WALK); P('box', 0, -.1, -90, 700, .1, 167, FARG); for (let i = -30; i <= 30; i++) P('box', Math.round(i * 1.54 + (Math.round(mid) % 1.54)) , .128, -4.85, .025, .006, 2.7, JOINT); set = DYN; for (const k in STA) STA[k].flush(); GRD.box.flush(); };
  const ROAD = M('#3a3d40', ASPHALT, .8, 0, 0, .9, -1, 0, 1), FARG = M('#3b3633', CONCRETE, .95, 0, 0, .1), JOINT = M('#4d4740', CONCRETE, .95);

  /* ---------- lights ---------- */
  const sun = new T.DirectionalLight('#ffb877', 5.2); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0004; sun.shadow.normalBias = .025; sun.shadow.radius = 2.2; scene.add(sun, sun.target);
  const lampsL = [0, 1, 2, 3].map(() => { const l = new T.PointLight('#ffc27a', 26, 11, 2); scene.add(l); return l; }), cop = new T.PointLight('#ff2a1a', 0, 7, 2), head = new T.SpotLight('#ffe3ac', 0, 18, .34, .7, 1.6); scene.add(cop, head, head.target); scene.environmentIntensity = 1; uber.envMapIntensity = uberG.envMapIntensity = .85;

  /* ---------- additive glow: light cones, the swing arc ---------- */
  const glowMat = (vs, fs, u) => new T.ShaderMaterial({ glslVersion: T.GLSL3, transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneFactor, blendEquation: T.AddEquation, side: T.DoubleSide, uniforms: u, vertexShader: vs, fragmentShader: 'precision highp float;layout(location=0) out vec4 o;layout(location=1) out vec4 v;\n' + fs });
  const cones = new T.InstancedMesh(new T.CylinderGeometry(.12, 1, 1, 28, 12, true), glowMat('out vec3 n,p;out float h;out vec3 k;void main(){h=uv.y;k=instanceColor;vec4 w=modelViewMatrix*instanceMatrix*vec4(position,1.);p=w.xyz;mat3 m=mat3(modelViewMatrix*instanceMatrix);m[0]/=dot(m[0],m[0]);m[1]/=dot(m[1],m[1]);m[2]/=dot(m[2],m[2]);n=m*normal;gl_Position=projectionMatrix*w;}', 'in vec3 n,p,k;in float h;void main(){float f=pow(abs(dot(normalize(n),normalize(-p))),2.6);o=vec4(k*f*pow(h,2.2),0.);v=vec4(0.);}', {}), 8);
  cones.instanceColor = new T.InstancedBufferAttribute(new Float32Array(24), 3); cones.frustumCulled = false; cones.renderOrder = 5; scene.add(cones);
  const arcU = { a: { value: new T.Vector2() }, r: { value: new T.Vector2() }, c: { value: new T.Color() }, f: { value: 0 } }, arc = new T.Mesh(new T.PlaneGeometry(1, 1, 40, 4), glowMat('uniform vec2 a,r;out vec2 q;void main(){q=uv;float t=mix(a.x,a.y,uv.x),d=mix(r.x,r.y,uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(cos(t)*d+.1,(1.-uv.x)*.16,sin(t)*d,1.);}', 'in vec2 q;uniform vec3 c;uniform float f;void main(){float e=smoothstep(0.,.7,q.y)*smoothstep(1.,.92,q.y);o=vec4(c*e*pow(1.-q.x,1.6)*f,0.);v=vec4(0.);}', arcU)); arc.frustumCulled = false; arc.renderOrder = 6; scene.add(arc);

  const skyU = { sun: { value: SUN }, iv: { value: new M4() }, eye: { value: new V3() }, uVP: U.uVP, uPVP: U.uPVP };
  const skyMesh = new T.Mesh(quadGeo, new T.ShaderMaterial({ glslVersion: T.GLSL3, depthWrite: false, depthFunc: T.LessEqualDepth, uniforms: skyU, vertexShader: 'uniform mat4 iv;out vec4 f;void main(){f=iv*vec4(position.xy,1.,1.);gl_Position=vec4(position.xy,1.,1.);}', fragmentShader: 'precision highp float;layout(location=0) out vec4 o;layout(location=1) out vec4 v;in vec4 f;uniform vec3 sun,eye;uniform mat4 uVP,uPVP;' + SKY + 'void main(){vec3 d=normalize(f.xyz/f.w-eye);o=vec4(sky(d,sun,1.),1.);vec4 a=uVP*vec4(eye+d*4000.,1.),b=uPVP*vec4(eye+d*4000.,1.);v=vec4((a.xy/a.w-b.xy/b.w)*.5,0.,0.);}' }));
  skyMesh.frustumCulled = false; skyMesh.renderOrder = 4; scene.add(skyMesh);

  /* ---------- cameras and targets ---------- */
  const FOV = 40, PITCH = 8 * PI / 180, HC = 3.3, DIST = 540 * S / 2 / Math.tan(FOV * PI / 360);
  const cam = new T.PerspectiveCamera(FOV, 1, .5, 420), mcam = new T.PerspectiveCamera(FOV, 1, .5, 420); cam.layers.enable(1); mcam.layers.set(0);
  let B = null, vw = 0, vh = 0, hw = 0, hh = 0, flip = 0, frameN = 0, reset = true, W = 960; const vpNow = new M4();
  const Q = { scale: 1, ao: true, mirror: true, blur: true };
  function targets(w, h) { if (B) for (const t of B.all) { t.depthTexture?.dispose(); t.dispose(); }
    const g = new T.WebGLMultipleRenderTargets(w, h, 2, { type: HF, minFilter: T.LinearFilter, magFilter: T.LinearFilter, depthBuffer: true }); g.depthTexture = new T.DepthTexture(w, h, T.UnsignedIntType); g.texture[1].minFilter = g.texture[1].magFilter = T.NearestFilter;
    const mir = rt(w / 2, h / 2, { depthBuffer: true, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter }); B = { g, mir, ao: rt(w / 2, h / 2), lit: rt(w, h), h: [rt(w, h), rt(w, h)], tile: rt(w / 20, h / 20, { minFilter: T.NearestFilter, magFilter: T.NearestFilter }), mb: rt(w, h), bloom: [1, 2, 3, 4, 5, 6].map(i => rt(w >> i, h >> i)) }; B.all = [g, mir, B.ao, B.lit, ...B.h, B.tile, B.mb, ...B.bloom]; U.uMir.value = mir.texture; vw = w; vh = h; reset = true; }

  const C = { t0: { value: null }, t1: { value: null }, d: { value: null }, v: { value: null }, px: { value: new T.Vector2() }, ip: { value: new M4() }, pr: { value: new M4() }, vi: { value: new M4() }, fr: { value: 0 }, sun: { value: SUN }, sv: { value: new V3() }, aspect: { value: 1 } };
  const VP = 'uniform highp sampler2D d;uniform mat4 ip,pr;vec3 vp(vec2 q){float z=texture(d,q).r;vec4 p=ip*vec4(vec3(q,z)*2.-1.,1.);return p.xyz/p.w;}float ign(vec2 p,float f){p+=5.588238*mod(f,64.);return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}';
  const aoM = pass(VP + `uniform sampler2D v;uniform vec2 px;uniform float fr;uniform vec3 sv;
    void main(){float z=texture(d,u).r;if(z>=1.){o=vec4(1.);return;}vec3 p=vp(u);vec2 e=texture(v,u).zw;vec3 n=vec3(e,sqrt(max(0.,1.-dot(e,e))));p+=n*.012;
      float j=ign(gl_FragCoord.xy,fr),k=ign(gl_FragCoord.yx+31.,fr),a=0.;float rs=.62*pr[1][1]*.5/-p.z;
      for(int i=0;i<10;i++){float r=(float(i)+j)/10.,t=(float(i)*2.399963+k*6.2831853);vec2 q=u+vec2(cos(t),sin(t))*r*rs*vec2(px.x/px.y,1.);vec3 s=vp(q)-p;float l=dot(s,s);a+=max(0.,dot(n,s)/sqrt(l+1e-5)-.12)*smoothstep(.55,.0,l);}
      float ao=clamp(1.-a/10.*2.6,0.,1.),c=1.;
      if(dot(n,sv)>.02){float len=min(.42,.03*-p.z);for(int i=0;i<10;i++){vec3 s=p+sv*len*(float(i)+j+.1)/10.;vec4 q=pr*vec4(s,1.);vec3 h=vp(q.xy/q.w*.5+.5);float g=h.z-s.z;if(g>.012&&g<.22){c=float(i)/10.*.5;break;}}}
      o=vec4(ao,c,-p.z,1.);}`, C);
  const litM2 = pass(VP + `uniform sampler2D t0,t1;uniform mat4 vi;uniform vec3 sun;uniform vec2 px;uniform float useAO;
    void main(){vec3 c=texture(t0,u).rgb;float z=texture(d,u).r;vec3 p=vp(u);if(z<1.){
      if(useAO>.5){float s=0.,w=0.;vec2 r=vec2(0.);vec2 b=u/(2.*px)-.5,f=floor(b);for(int i=0;i<4;i++){vec2 q=(f+vec2(i&1,i>>1)+.5)*2.*px;vec4 a=texture(t1,q);float k=1e-4+max(0.,1.-abs(a.z+p.z)*4.);vec2 g=1.-abs(b-f-vec2(i&1,i>>1));k*=g.x*g.y+.02;r+=a.xy*k;w+=k;}r/=w;
        float lum=dot(c,vec3(.3,.6,.1)),em=smoothstep(2.5,6.,lum);vec3 ab=clamp(c*.6,0.,.6);vec3 mb=max(vec3(r.x),((r.x*(2.0404*ab-.3324)-(4.7951*ab-.6417))*r.x+(2.7552*ab+.6903))*r.x);c*=mix(mb*mix(.58,1.,r.y),vec3(1.),em);}
      vec3 w=(vi*vec4(p,1.)).xyz,e=vi[3].xyz,dv=w-e;float l=length(dv);dv/=l;
      float k=.11,den=.017*exp(-e.y*k),od=den*(abs(dv.y)>1e-3?(1.-exp(-l*dv.y*k))/(dv.y*k):l);float f=1.-exp(-max(0.,od)*smoothstep(15.,40.,l));float mu=max(dot(dv,sun),0.);
      vec3 ins=mix(vec3(.66,.36,.32),vec3(1.9,.9,.38),pow(mu,3.));c=mix(c,ins,f);}
      o=vec4(min(c,vec3(60.)),1.);}`, { ...C, useAO: 1 });
  const taaM = pass(VP + `uniform sampler2D t0,t1,v;uniform vec2 px;uniform float rs;
    vec3 Y(vec3 c){c/=1.+max(c.r,max(c.g,c.b));return vec3(dot(c,vec3(.25,.5,.25)),dot(c,vec3(.5,0.,-.5)),dot(c,vec3(-.25,.5,-.25)));}
    vec3 iY(vec3 c){vec3 r=max(vec3(c.x+c.y-c.z,c.x+c.z,c.x-c.y-c.z),0.);return r/max(1e-3,1.-max(r.r,max(r.g,r.b)));}
    vec3 hist(vec2 q){vec2 s=1./px,p=q*s,c=floor(p-.5)+.5,f=p-c,w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w=w1+w2;vec2 a=(c-1.)*px,b=(c+2.)*px,m=(c+w2/w)*px;
      vec4 r=vec4(texture(t1,vec2(m.x,a.y)).rgb,1.)*w.x*w0.y+vec4(texture(t1,vec2(a.x,m.y)).rgb,1.)*w0.x*w.y+vec4(texture(t1,m).rgb,1.)*w.x*w.y+vec4(texture(t1,vec2(b.x,m.y)).rgb,1.)*w3.x*w.y+vec4(texture(t1,vec2(m.x,b.y)).rgb,1.)*w.x*w3.y;return max(r.rgb/r.a,0.);}
    void main(){vec3 m1=vec3(0.),m2=m1,c=m1;float bz=2.;vec2 bq=u;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 q=u+vec2(x,y)*px;vec3 s=Y(texture(t0,q).rgb);m1+=s;m2+=s*s;if(x==0&&y==0)c=s;float z=texture(d,q).r;if(z<bz){bz=z;bq=q;}}
      vec2 ve=texture(v,bq).xy,q=u-ve;if(rs>.5||any(lessThan(q,vec2(0.)))||any(greaterThan(q,vec2(1.)))){o=vec4(iY(c),1.);return;}
      m1/=9.;vec3 sg=sqrt(max(m2/9.-m1*m1,0.))*1.2;vec3 h=Y(hist(q)),dl=h-m1,un=abs(dl)/max(sg,1e-4);float k=max(un.x,max(un.y,un.z));if(k>1.)h=m1+dl/k;
      float a=mix(.075,.2,clamp(length(ve/px)*.04,0.,1.));o=vec4(iY(mix(h,c,a)),1.);}`, { ...C, rs: 1 });
  const tileM = pass(`uniform sampler2D v;uniform vec2 px;void main(){vec2 b=vec2(0.);float m=0.;for(int y=-3;y<=3;y++)for(int x=-3;x<=3;x++){vec2 s=texture(v,u+vec2(x,y)*9.*px).xy;float l=dot(s/px,s/px);if(l>m){m=l;b=s;}}o=vec4(b,0.,1.);}`, C);
  const mbM = pass(VP + `uniform sampler2D t0,t1,v;uniform vec2 px;uniform float fr,sh;void main(){vec2 m=texture(t1,u).xy*sh;float l=length(m/px);vec3 c=texture(t0,u).rgb;if(l<.6){o=vec4(c,1.);return;}m*=min(1.,28./l);l=min(l,28.);
      float z0=vp(u).z,v0=length(texture(v,u).xy*sh/px),j=ign(gl_FragCoord.xy,fr)-.5,w=1.;vec3 s=c;for(int i=0;i<9;i++){float t=(float(i)+.5+j)/9.-.5;if(abs(t)<.03)continue;vec2 q=u+m*t;float z=vp(q).z,vs=length(texture(v,q).xy*sh/px),r=abs(t)*l;
      float fg=clamp((z-z0)*3.+.5,0.,1.),k=fg*clamp(vs-r+1.,0.,1.)+(1.-fg)*clamp(v0-r+1.,0.,1.);s+=texture(t0,q).rgb*k;w+=k;}o=vec4(s/w,1.);}`, { ...C, sh: .5 });
  const dnM = pass(`uniform sampler2D t0;uniform vec2 sp;uniform float first;vec3 g(float x,float y){vec3 c=texture(t0,u+vec2(x,y)*sp).rgb;return first>.5?c/(1.+max(c.r,max(c.g,c.b))*.25):c;}void main(){vec3 c=g(0.,0.)*.125+(g(-1.,-1.)+g(1.,-1.)+g(-1.,1.)+g(1.,1.))*.125+(g(-2.,0.)+g(2.,0.)+g(0.,-2.)+g(0.,2.))*.0625+(g(-2.,-2.)+g(2.,-2.)+g(-2.,2.)+g(2.,2.))*.03125;o=vec4(c,1.);}`, { t0: null, sp: new T.Vector2(), first: 0 });
  const upM = pass(`uniform sampler2D t0;uniform vec2 sp;void main(){vec3 c=texture(t0,u).rgb*4.;for(int i=0;i<4;i++){vec2 a=vec2((i&1)*2-1,(i>>1)*2-1);c+=texture(t0,u+a*sp).rgb+texture(t0,u+(i<2?vec2(a.x,0.):vec2(0.,a.x))*sp).rgb*2.;}o=vec4(c/16.*.85,1.);}`, { t0: null, sp: new T.Vector2() }, { transparent: true, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneFactor });
  const outM = pass(`uniform sampler2D t0,t1;uniform vec2 px;uniform float fr,flash;vec3 F(vec3 c){return c/(1.+c);}
    vec3 aces(vec3 c){c=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*c;c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.432951)+.238081);return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.);}
    float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
    void main(){vec2 r=u-.5,ca=r*dot(r,r)*.0032;vec3 c=vec3(texture(t0,u-ca).r,texture(t0,u).g,texture(t0,u+ca).b);
      vec3 n=F(texture(t0,u+vec2(0.,px.y)).rgb),s=F(texture(t0,u-vec2(0.,px.y)).rgb),e=F(texture(t0,u+vec2(px.x,0.)).rgb),w=F(texture(t0,u-vec2(px.x,0.)).rgb),m=F(c),lo=min(m,min(min(n,s),min(e,w))),hi=max(m,max(max(n,s),max(e,w)));m=clamp(m+(m*4.-n-s-e-w)*.16,lo,hi);c=m/max(1.-m,1e-3);
      c=mix(c,texture(t1,u).rgb/3.6,.085);c*=1.*(1.-dot(r,r)*.55);c+=vec3(1.,.9,.7)*flash;
      c=aces(c*1.25);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.1);c=mix(c,c*vec3(.93,1.,1.07),(1.-smoothstep(0.,.4,l))*.6);
      c=mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));c+=(h(gl_FragCoord.xy+fr*7.13)-.5)*(.022*(1.-l)+.004);o=vec4(c,1.);}`, { t0: null, t1: null, px: new T.Vector2(), fr: 0, flash: 0 });

  /* ---------- frame ---------- */
  const place = (x, y, z, yaw, sc) => { base.compose(_p.set(wx(x), wy(z), wz(y)), _q.setFromEuler(_e.set(0, yaw, 0)), _s.set(sc, sc, sc)); };
  const ids = new WeakMap(); let idn = 0; const id = o => { let i = ids.get(o); if (!i) ids.set(o, i = 'o' + (++idn)); return i; };
  const pcol = {}, turn = f => f > 0 ? -.42 : PI + .42;
  function build(s) { tick++; for (const k in DYN) DYN[k].n = 0; const p = s.P;
    thing('bike'); const bx = s.riding ? p.x : s.bikeX, by = s.riding ? p.y : s.bikeY; s.dist = bx * S; s.bob = s.riding && s.mode !== 'spot' && !s.calm ? Math.sin(s.time * 30) * .012 : 0; const tilt = s.riding ? clamp((p.vy || 0) / 300, -1, 1) : 0;
    base.compose(_p.set(wx(bx), 0, wz(by)), _q.setFromEuler(_e.set(tilt * .22 + (s.riding ? 0 : -.12), -tilt * .22, 0, 'YXZ')), _s.set(1, 1, 1)); if (s.riding && p.inv > 0 && Math.floor(p.inv * 14) % 2) { } else { bike(s); if (s.riding) { thing('rex'); base.compose(_p.set(wx(bx), s.bob, wz(by)), _q.setFromEuler(_e.set(tilt * .22, -tilt * .22, 0, 'YXZ')), _s.set(1, 1, 1)); push(-.24, .14, 0); rex(s, true); pop(); } }
    arc.visible = false;
    if (!s.riding && !(p.inv > 0 && p.roll <= 0 && p.hp > 0 && Math.floor(p.inv * 14) % 2)) { thing('rex'); place(p.x, p.y, p.z, turn(p.f), 1.04); if (s.mode === 'down') { push(0, .12 * Math.min(1, s.t * 3), 0, 0, 0, Math.min(1, s.t * 3) * PI / 2); } if (p.roll > 0) { push(0, .5, 0, 0, 0, (1 - p.roll / .34) * -TAU * (p.rx * p.f < 0 ? -1 : 1), .86); push(0, -.72, 0); } const o = rex(s, false); if (o.th !== undefined) arcOn(p, o); }
    else if (s.riding && p.sw >= 0) { place(p.x, p.y, 18, 0, 1); arcOn(p, rexPose(s)); }
    for (const e of s.E) { thing(id(e)); place(e.x, e.y, 0, turn(e.f), e.k.s * 1.02); crook(e, s, false); }
    for (const o of s.O) if (o.x > s.camX - 150 && o.x < s.camX + s.W + 150) { thing(id(o)); obstacle(o, s); }
    for (const b of s.S) { thing(id(b)); base.compose(_p.set(wx(b.x), wy(b.z) + (b.big ? .1 : 0), wz(b.y)), _q.setFromEuler(_e.set(b.big ? .4 : 0, .3, -b.a)), _s.set(1, 1, 1)); if (b.big) safeAt(); else P('bottle', 0, -.14, 0, 1.25, 1.25, 1.25, GLASS); }
    for (const f of s.F) if (f.t < 1) { thing(id(f)); // in front of the shops until it clears the roofs, then short of the skyline, always at the intended size
      const d = Math.min(DIST / f.s, mix(16.5, 36, smooth((98 - f.y) / 40))), fs = d * f.s / DIST, q = ray(f.x, f.y, d); base.compose(q, _q.setFromEuler(_e.set(0, turn(f.dir), 0)), _s.set(f.k.s, f.k.s, f.k.s).multiplyScalar(1.05 * fs)); push(0, 0, 0, f.t * 3, 0, f.t * 15); push(0, -.95, 0); crook({ k: f.k, kind: f.kind }, s, true); }
    thing('dust'); hist.fresh = true; for (const d of s.D) { if (d.t >= d.l) continue; const m = pcol[d.c] || (pcol[d.c] = M(d.c, SMOOTH, .7, 0, d.c === '#c8b79a' ? .1 : 2.2)), r = d.r * S * (1 - d.t / d.l) * .75; const q = ray(d.x - s.camX, d.y, DIST * .985); base.identity(); P('ball', q.x, Math.max(q.y, r), q.z, r, r, r, m); }
    if (s.prop) bystander(s);
    for (const k in DYN) DYN[k].flush(); if (tick % 240 === 0) for (const [k, h] of hists) if (tick - h.t > 200) hists.delete(k); }
  function arcOn(p, o) { const a = 1 - p.sw / .24; if (a <= 0) return; arc.visible = true; arc.matrixAutoUpdate = false; arc.matrix.copy(stack[0] || base); arc.matrix.multiply(_m.makeTranslation(0, 1.12, 0)); arcU.a.value.set(o.th, Math.min(2.5, o.th + 1.9)); arcU.r.value.set(.55, .35 + 1.0 * p.reach); arcU.c.value.set(p.perfect ? '#ffb02e' : '#fff0d0'); arcU.f.value = a * (p.perfect ? 4.5 : 1.6); }
  const _r = new V3(), ray = (x, y, d) => { const t = Math.tan(FOV * PI / 360), nx = (x / W * 2 - 1) * t * cam.aspect, ny = (1 - y / 540 * 2) * t; _r.set(nx, ny, -1).applyQuaternion(cam.quaternion).multiplyScalar(d).add(cam.position); return _r; };
  const aimCam = s => { W = s.W; const x = (s.camX + W / 2) * S + (s.shx || 0) * S; cam.aspect = W / 540; cam.position.set(x, HC + DIST * Math.sin(PITCH) + (s.shy || 0) * S, DIST * Math.cos(PITCH)); cam.rotation.set(-PITCH, 0, 0); cam.updateProjectionMatrix(); cam.updateMatrixWorld(true); };
  const halton = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = i / b | 0; } return r; };
  const post = (m, target) => { blit(m, target); };

  function frame(s) { R.info.reset(); aimCam(s); const mid = cam.position.x;
    vpNow.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); U.uPVP.value.copy(reset ? vpNow : U.uVP.value); U.uVP.value.copy(vpNow);
    statics(s); build(s);
    const tx = 2 * (W * S / 2 + 5) / sun.shadow.mapSize.x, ext2 = W * S / 2 + 5, sc = sun.shadow.camera; if (sc.right !== ext2) { sc.left = -ext2; sc.right = ext2; sc.top = 9; sc.bottom = -9; sc.near = 1; sc.far = 80; sc.updateProjectionMatrix(); }
    const c = Math.round(mid / (tx * 8)) * tx * 8; sun.target.position.set(c, 1, -1.5); sun.position.copy(sun.target.position).addScaledVector(SUN, 40);
    const li = Math.round((mid / S - 30) / 460); for (let k = -1; k <= 2; k++) { const i = li + k, l = lampsL[((i % 4) + 4) % 4], x = wx(i * 460 + 30) + .2; l.position.set(x, 4.5, -2.5); _m.compose(_p.set(x, 2.45, -2.5), _q.identity(), _s.set(1.7, 4.6, 1.7)); cones.setMatrixAt(k + 1, _m); cones.instanceColor.setXYZ(k + 1, .16, .1, .045); }
    const bx = wx(s.riding ? s.P.x : s.bikeX), bz = wz(s.riding ? s.P.y : s.bikeY), on = Math.floor(s.time * 6) % 2; cop.position.set(bx - 1.12, 1.55, bz); cop.color.set(on ? '#ff2a1a' : '#2b7dff'); cop.intensity = 9; head.intensity = s.riding ? 60 : 0; head.position.set(bx + 1.05, 1.12, bz); head.target.position.set(bx + 9, .1, bz);
    _m.compose(_p.set(bx + 3, .9, bz), _q.setFromEuler(_e.set(0, 0, PI / 2 + .06)), _s.set(.9, 4, .9)); cones.setMatrixAt(4, _m); cones.instanceColor.setXYZ(4, s.riding ? .4 : 0, s.riding ? .3 : 0, s.riding ? .15 : 0); cones.count = 5; cones.instanceMatrix.needsUpdate = cones.instanceColor.needsUpdate = true;
    R.shadowMap.needsUpdate = true;
    if (Q.mirror) { mcam.aspect = cam.aspect; mcam.position.copy(cam.position); mcam.position.y *= -1; mcam.rotation.set(PITCH, 0, 0); mcam.updateProjectionMatrix(); mcam.updateMatrixWorld(true);
      U.uMirM.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(mcam.projectionMatrix).multiply(mcam.matrixWorldInverse); skyU.eye.value.copy(mcam.position); skyU.iv.value.copy(mcam.matrixWorld).multiply(mcam.projectionMatrixInverse); cones.visible = false; const av = arc.visible; arc.visible = false; R.setRenderTarget(B.mir); R.render(scene, mcam); cones.visible = true; arc.visible = av; }
    U.uMirOn.value = Q.mirror ? 1 : 0;
    frameN++; const jn = frameN % 16 + 1, jx = (halton(jn, 2) - .5) * 2 / vw, jy = (halton(jn, 3) - .5) * 2 / vh; cam.projectionMatrix.elements[8] += jx; cam.projectionMatrix.elements[9] += jy; cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
    skyU.eye.value.copy(cam.position); skyU.iv.value.copy(cam.matrixWorld).multiply(cam.projectionMatrixInverse); R.setRenderTarget(B.g); R.render(scene, cam);
    C.d.value = B.g.depthTexture; C.v.value = B.g.texture[1]; C.px.value.set(1 / vw, 1 / vh); C.ip.value.copy(cam.projectionMatrixInverse); C.pr.value.copy(cam.projectionMatrix); C.vi.value.copy(cam.matrixWorld); C.fr.value = frameN; C.sv.value.copy(SUN).transformDirection(cam.matrixWorldInverse);
    const run = (m, a, b, t) => { C.t0.value = a; C.t1.value = b; post(m, t); };
    if (Q.ao) run(aoM, null, null, B.ao); litM2.uniforms.useAO.value = Q.ao ? 1 : 0; run(litM2, B.g.texture[0], B.ao.texture, B.lit);
    const now = B.h[flip], old = B.h[1 - flip]; taaM.uniforms.rs.value = reset ? 1 : 0; run(taaM, B.lit.texture, old.texture, now); flip = 1 - flip; reset = false; let img = now;
    if (Q.blur && !s.calm) { run(tileM, null, null, B.tile); mbM.uniforms.sh.value = .5 * clamp((1 / 60) / Math.max(s.dt, 1 / 240), .3, 1.6); run(mbM, now.texture, B.tile.texture, B.mb); img = B.mb; }
    let src = img; for (const [i, b] of B.bloom.entries()) { dnM.uniforms.t0.value = src.texture; dnM.uniforms.sp.value.set(1 / src.width, 1 / src.height); dnM.uniforms.first.value = i ? 0 : 1; post(dnM, b); src = b; }
    R.autoClear = false; for (let i = 5; i > 0; i--) { upM.uniforms.t0.value = B.bloom[i].texture; upM.uniforms.sp.value.set(1 / B.bloom[i].width, 1 / B.bloom[i].height); post(upM, B.bloom[i - 1]); } R.autoClear = true;
    outM.uniforms.t0.value = img.texture; outM.uniforms.t1.value = B.bloom[0].texture; outM.uniforms.px.value.set(1 / vw, 1 / vh); outM.uniforms.fr.value = frameN % 97; outM.uniforms.flash.value = s.flash || 0; post(outM, null); }

  /* ---------- quality follows measured frame time ---------- */
  const STEPS = [{ scale: 1.25, ao: 1, mirror: 1, blur: 1 }, { scale: 1, ao: 1, mirror: 1, blur: 1 }, { scale: .8, ao: 1, mirror: 1, blur: 1 }, { scale: .66, ao: 1, mirror: 1, blur: 0 }, { scale: .55, ao: 0, mirror: 1, blur: 0 }, { scale: .45, ao: 0, mirror: 0, blur: 0 }];
  let step = 1, auto = true, ema = 16, wait = 1200, slowT = 0, lastMs = 16;
  const apply = i => { step = clamp(i, 0, STEPS.length - 1); const q = STEPS[step]; Q.ao = !!q.ao; Q.mirror = !!q.mirror; Q.blur = !!q.blur; Q.scale = q.scale; if (hw) { const w = Math.max(320, Math.round(hw * q.scale)), h = Math.round(w * hh / hw); if (w !== vw || h !== vh) targets(w, h); reset = true; } };
  return { frame, aim: aimCam, info: () => ({ calls: R.info.render.calls, tris: R.info.render.triangles, step, ema, res: [vw, vh], programs: R.info.programs.map(p => p.diagnostics).filter(Boolean) }),
    reset: () => { reset = true; },
    quality(q) { auto = q === 'auto'; slowT = 0; wait = 1200; apply(q === 'high' ? 0 : q === 'low' ? 4 : opts.mobile ? 2 : 1); },
    // returns true when even the lowest step is too slow, so the page can switch to classic graphics
    timing(ms) { if (!auto || ms > 3000) return false; const hitch = ms > 100 && lastMs <= 100; lastMs = ms; wait -= ms; if (hitch) return false;
      ema = mix(ema, ms, clamp(ms / 300, .04, .5)); if (wait > 0 || ema < 21) { slowT = 0; return false; }
      if (step < STEPS.length - 1) { apply(step + (ema > 60 ? 2 : 1)); wait = 900; return false; }
      slowT += ms; return ema > 45 && slowT > 1500; },
    size(cw, ch, dpr) { const d = Math.min(dpr, opts.mobile ? 1.25 : 1.5); hw = Math.round(cw * d); hh = Math.round(ch * d); R.setPixelRatio(1); R.setSize(hw, hh, false); apply(step); },
    // game position to the 540 unit tall overlay
    scr(x, y, z) { _r.set(wx(x), wy(z), wz(y)).applyMatrix4(cam.matrixWorldInverse); const t = Math.tan(FOV * PI / 360); return { x: (_r.x / -_r.z / t / cam.aspect * .5 + .5) * W, y: (.5 - _r.y / -_r.z / t * .5) * 540, s: DIST / -_r.z }; } };
};
