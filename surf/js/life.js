// Everything alive: reef fish, turtles, rays, sharks, dolphins, orcas, whales, birds, jellyfish, coral and kelp.
// Bodies are lofted from a few cross-sections and swim in the vertex shader.
import { THREE, SH } from './gfx.js';
import { COMMON, ENV, FOG } from './glsl.js';
import { clamp, lerp, smooth, rng, TAU } from './util.js';
import { U } from './waveprofile.js';

// ---- lofted bodies. rings: [t 0 nose..1 tail, half height, half width, y offset]; nose at +x, length 1
function loft(o) {
  const P = [], A = [], I = [], S = o.seg || 20, R = o.sides || 12, rg = o.rings;
  const at = (t) => { let i = 0; while (i < rg.length - 2 && rg[i + 1][0] < t) i++; const a = rg[Math.max(0, i - 1)], b = rg[i], c = rg[i + 1], d = rg[Math.min(rg.length - 1, i + 2)], w = (t - b[0]) / (c[0] - b[0]); return [1, 2, 3].map((k) => { const p0 = a[k] || 0, p1 = b[k] || 0, p2 = c[k] || 0, p3 = d[k] || 0; return p1 + .5 * w * (p2 - p0 + w * (2 * p0 - 5 * p1 + 4 * p2 - p3 + w * (3 * (p1 - p2) + p3 - p0))); }); };
  for (let i = 0; i <= S; i++) { const t = i / S, [h, w, y] = at(t); for (let j = 0; j <= R; j++) { const a = j / R * TAU, ca = Math.cos(a), sa = Math.sin(a); P.push(.5 - t, y + Math.max(h, .001) * sa * (o.flat && sa < 0 ? o.flat : 1), Math.max(w, .001) * ca); A.push(t, sa, 0, 0); } }
  for (let i = 0; i < S; i++) for (let j = 0; j < R; j++) { const a = i * (R + 1) + j, b = a + R + 1; I.push(a, a + 1, b, a + 1, b + 1, b); }
  // fins: closed outline in 3D, fanned. flap: 0 rigid, else wing weight per point (signed by side)
  for (const f of o.fins || []) for (const s of f.pair ? [1, -1] : [1]) {
    const n = f.pts.length, base = P.length / 3, th = f.th ?? .006;
    let cx = 0, cy = 0, cz = 0, cw = 0; const Q = f.pts.map((p) => [p[0], p[1], p[2] * s, (p[3] || 0) * s]); for (const q of Q) { cx += q[0] / n; cy += q[1] / n; cz += q[2] / n; cw += q[3] / n; }
    for (const q of [[cx, cy, cz, cw], ...Q]) { P.push(q[0], q[1], q[2]); A.push(.5 - q[0], q[1] > cy ? .8 : -.8, q[3], f.id ?? 1); }
    for (let i = 0; i < n; i++) { const a = base + 1 + i, b = base + 1 + (i + 1) % n; I.push(base, a, b); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('aA', new THREE.Float32BufferAttribute(A, 4)); g.setIndex(I); g.computeVertexNormals(); return g;
}
const tailF = (x, h, l, fork = .5, y = 0) => ({ id: 1, pts: [[x + .03, y + .02, 0], [x - l, y + h, 0], [x - l * (1 - fork), y, 0], [x - l, y - h, 0], [x + .03, y - .02, 0]] });
const fluke = (x, w, l, y = 0) => ({ id: 1, pair: 1, pts: [[x + .05, y, 0], [x - l * .5, y, w * .8], [x - l, y, w], [x - l * .72, y, w * .35], [x - l * .62, y, 0]] });

// kind: 0 fish (sideways swim), 1 mammal (up and down), 2 wings, 3 jelly
export const SPECIES = {
  tang: { len: .26, anim: 0, amp: .05, pat: 'c=vec3(1.,.72,.03)*(.8+.3*A.y);c=mix(c,vec3(1.,.95,.7),smoothstep(.02,.0,abs(A.x-.9)-.012)*step(A.w,.5));', geo: { rings: [[0, .015, .01], [.1, .12, .045], [.35, .27, .075], [.62, .24, .06], [.88, .06, .02], [1, .045, .008]], fins: [{ pts: [[.18, .22, 0], [.05, .36, 0], [-.22, .36, 0], [-.36, .10, 0], [-.05, .22, 0]] }, { pts: [[.05, -.22, 0], [-.08, -.34, 0], [-.26, -.32, 0], [-.36, -.10, 0], [-.05, -.2, 0]] }, tailF(-.47, .17, .16, .35)] } },
  fusilier: { len: .30, anim: 0, amp: .07, pat: 'c=mix(vec3(.05,.35,.85),vec3(.72,.86,.95),smoothstep(.15,-.6,A.y));c=mix(c,vec3(1.,.8,.1),smoothstep(.25,.6,A.y)*smoothstep(.15,.45,A.x));c=mix(c,vec3(1.,.78,.1),step(.5,A.w)*step(.9,A.x));', geo: { rings: [[0, .012, .01], [.12, .07, .04], [.35, .115, .06], [.65, .09, .045], [.9, .03, .015], [1, .025, .006]], fins: [{ pts: [[.15, .10, 0], [.08, .17, 0], [-.28, .10, 0], [-.25, .06, 0]] }, { pts: [[-.08, -.08, 0], [-.14, -.13, 0], [-.30, -.05, 0]] }, tailF(-.47, .13, .17, .6)] } },
  parrot: { len: .5, anim: 0, amp: .06, pat: 'float sc=.5+.5*sin(A.x*70.)*sin(A.y*14.+floor(A.x*22.)*3.14);c=mix(vec3(.05,.62,.58),vec3(.95,.32,.45),smoothstep(-.2,-.8,A.y)*.8+.35*sc*step(.2,A.x));c=mix(c,vec3(.95,.75,.2),smoothstep(.12,.0,A.x));c=mix(c,vec3(.10,.45,.95),step(.5,A.w));', geo: { rings: [[0, .05, .035], [.1, .12, .06], [.35, .18, .08], [.65, .15, .06], [.88, .065, .025], [1, .06, .01]], fins: [{ pts: [[.2, .15, 0], [.12, .23, 0], [-.30, .18, 0], [-.35, .08, 0]] }, { pts: [[-.02, -.15, 0], [-.10, -.22, 0], [-.32, -.15, 0], [-.34, -.07, 0]] }, tailF(-.47, .13, .14, .15)] } },
  idol: { len: .22, anim: 0, amp: .04, pat: 'float b=smoothstep(.02,-.02,abs(A.x-.17)-.07)+smoothstep(.02,-.02,abs(A.x-.70)-.09);c=mix(vec3(1.,.86,.34),vec3(.16,.13,.10),clamp(b,0.,1.));c=mix(c,vec3(1.,.75,.05),smoothstep(.02,-.02,abs(A.x-.58)-.03));', geo: { rings: [[0, .015, .01], [.09, .06, .03], [.25, .28, .06], [.55, .36, .06], [.85, .09, .02], [1, .05, .006]], fins: [{ pts: [[.05, .30, 0], [-.18, .72, 0], [-.62, .98, 0], [-.30, .5, 0], [-.33, .15, 0]] }, { pts: [[.02, -.32, 0], [-.2, -.55, 0], [-.36, -.16, 0]] }, tailF(-.47, .13, .11, .1)] } },
  jack: { len: .62, anim: 0, amp: .07, pat: 'c=mix(vec3(.18,.28,.34),vec3(.86,.9,.92),smoothstep(.55,-.1,A.y));c=mix(c,vec3(.95,.85,.3),step(.5,A.w)*.6);', spec: 1, geo: { rings: [[0, .02, .015], [.1, .10, .045], [.32, .17, .07], [.65, .12, .05], [.9, .025, .015], [1, .02, .008]], fins: [{ pts: [[.05, .16, 0], [-.05, .25, 0], [-.16, .14, 0], [-.40, .04, 0]] }, { pts: [[-.02, -.15, 0], [-.10, -.22, 0], [-.2, -.12, 0], [-.4, -.04, 0]] }, tailF(-.47, .19, .2, .7)] } },
  herring: { len: .24, anim: 0, amp: .08, spec: 1, pat: 'c=mix(vec3(.10,.22,.32),vec3(.85,.92,.96),smoothstep(.5,-.05,A.y));', geo: { rings: [[0, .012, .01], [.12, .06, .03], [.35, .10, .045], [.65, .08, .035], [.9, .022, .012], [1, .02, .006]], fins: [{ pts: [[0, .09, 0], [-.05, .15, 0], [-.14, .08, 0]] }, tailF(-.47, .11, .15, .6)] } },
  cod: { len: .75, anim: 0, amp: .07, pat: 'float s=hash12(floor(vec2(A.x*40.,A.y*9.)));c=mix(vec3(.30,.27,.17),vec3(.75,.74,.62),smoothstep(.2,-.6,A.y))*(.7+.5*s);c=mix(c,vec3(.85),smoothstep(.03,.0,abs(A.y-.15))*.5);', geo: { rings: [[0, .035, .03], [.1, .09, .06], [.32, .13, .085], [.65, .08, .045], [.9, .03, .015], [1, .03, .008]], fins: [{ pts: [[.18, .12, 0], [.1, .2, 0], [-.05, .10, 0]] }, { pts: [[-.08, .10, 0], [-.14, .16, 0], [-.28, .06, 0]] }, tailF(-.47, .10, .11, .1)] } },
  lantern: { len: .2, anim: 0, amp: .08, glow: 'g=vec3(.12,.8,1.)*(smoothstep(.35,.0,abs(fract(A.x*9.)-.5))*smoothstep(.0,.5,-A.y)*3.+.12);', pat: 'c=vec3(.06,.12,.18);', geo: { rings: [[0, .03, .02], [.12, .09, .045], [.35, .13, .06], [.65, .08, .04], [.9, .02, .012], [1, .02, .006]], fins: [{ pts: [[0, .11, 0], [-.06, .2, 0], [-.2, .06, 0]] }, tailF(-.47, .12, .15, .5)] } },
  shark: { len: 2.6, anim: 0, amp: .055, pat: 'c=mix(vec3(.34,.38,.40),vec3(.9,.92,.92),smoothstep(-.12,-.34,A.y+.05*sin(A.x*9.)));if(A.w>.5)c=mix(vec3(.34,.38,.40),vec3(.03),smoothstep(.115,.165,abs(P0.y)+abs(P0.z)*.72));c*=1.-.6*smoothstep(.006,.0,abs(A.x-.215)-.001)*step(abs(A.y),.4);', geo: { seg: 30, sides: 14, flat: .85, rings: [[0, .008, .012], [.05, .028, .04], [.18, .068, .07], [.36, .095, .085], [.6, .062, .052], [.85, .020, .018], [1, .012, .008]], fins: [{ pts: [[.10, .085, 0], [-.005, .235, 0], [-.045, .225, 0], [-.04, .08, 0]] }, { pair: 1, pts: [[.20, -.03, .06], [.06, -.075, .27], [.015, -.08, .28], [.05, -.035, .065]] }, { pts: [[-.22, .035, 0], [-.27, .075, 0], [-.28, .03, 0]] }, { pair: 1, pts: [[-.12, -.04, .03], [-.18, -.07, .09], [-.2, -.05, .03]] }, { pts: [[-.44, .015, 0], [-.60, .20, 0], [-.63, .195, 0], [-.52, .02, 0], [-.555, -.085, 0], [-.47, -.012, 0]] }] } },
  dolphin: { len: 2.3, anim: 1, amp: .05, spec: .7, pat: 'c=mix(vec3(.20,.24,.29),vec3(.78,.80,.81),smoothstep(.05,-.55,A.y+.35*sin(A.x*5.-.6)*step(A.w,.5)));', geo: { seg: 34, sides: 14, rings: [[0, .008, .010, -.012], [.055, .018, .018, -.010], [.075, .038, .034, .002], [.16, .070, .066, .006], [.36, .096, .088, .008], [.6, .066, .056, .008], [.86, .022, .014, .006], [1, .010, .006, .004]], fins: [{ pts: [[.05, .095, 0], [-.05, .20, 0], [-.095, .205, 0], [-.075, .145, 0], [-.10, .085, 0]] }, { pair: 1, pts: [[.24, -.045, .06], [.12, -.10, .19], [.08, -.11, .20], [.13, -.055, .07]] }, fluke(-.46, .15, .10, .005)] } },
  orca: { len: 6.2, anim: 1, amp: .045, spec: .7, pat: 'float w=smoothstep(-.42,-.52,A.y+.10*sin(A.x*13.));w=max(w,smoothstep(.02,.0,length((vec2(A.x,A.y)-vec2(.115,.30))*vec2(1.,.16))-.032));w=max(w,smoothstep(.02,.0,length((vec2(A.x,A.y)-vec2(.66,-.25))*mat2(.9,.3,-.2,.25))-.075));c=mix(vec3(.012,.014,.018),vec3(.92,.93,.92),w*step(A.w,.5));c=mix(c,vec3(.22,.24,.26),smoothstep(.03,.0,abs(A.x-.52)-.02)*smoothstep(.75,.9,A.y)*step(A.w,.5));', geo: { seg: 34, sides: 14, rings: [[0, .020, .022, -.01], [.05, .062, .060, -.004], [.18, .105, .100, 0], [.38, .128, .118, 0], [.62, .085, .072, 0], [.87, .025, .018, 0], [1, .012, .008, 0]], fins: [{ pts: [[.10, .12, 0], [-.01, .33, 0], [-.045, .33, 0], [-.05, .11, 0]] }, { pair: 1, pts: [[.27, -.06, .08], [.15, -.12, .24], [.08, -.13, .25], [.12, -.07, .09]] }, fluke(-.46, .17, .12)] } },
  whale: { len: 13.5, anim: 1, amp: .03, pat: 'float gr=.7+.3*sin(atan(P0.z,-P0.y)*46.);float b=smoothstep(-.05,-.35,A.y)*smoothstep(.62,.45,A.x);c=mix(vec3(.05,.06,.075),vec3(.72,.74,.74)*gr,b*step(A.w,.5));if(A.w>.5)c=mix(c,vec3(.75),step(P0.y,0.)*.7);', geo: { seg: 34, sides: 16, rings: [[0, .012, .02, 0], [.05, .045, .055, -.004], [.2, .095, .10, -.012], [.4, .118, .118, -.012], [.62, .078, .07, 0], [.87, .026, .02, 0], [1, .012, .01, 0]], fins: [{ pts: [[-.12, .085, 0], [-.18, .125, 0], [-.21, .07, 0]] }, { pair: 1, pts: [[.22, -.04, .09], [.14, -.10, .27], [.02, -.17, .42], [-.02, -.17, .42], [.06, -.10, .26], [.12, -.05, .10]] }, fluke(-.45, .19, .13)] } },
  seal: { len: 1.5, anim: 1, amp: .06, spec: .5, pat: 'float s=hash12(floor(vec2(A.x*44.,A.y*12.)));c=mix(vec3(.16,.16,.15),vec3(.45,.43,.38),smoothstep(.3,-.6,A.y))*(.75+.45*s);', geo: { rings: [[0, .035, .035, .02], [.1, .075, .07, .01], [.3, .13, .13, 0], [.6, .11, .11, -.01], [.9, .035, .045, -.02], [1, .02, .05, -.02]], fins: [{ pair: 1, pts: [[.16, -.06, .10], [.05, -.10, .22], [.02, -.09, .12]] }, { pair: 1, pts: [[-.45, -.02, .02], [-.62, -.02, .12], [-.58, -.02, .02]] }] } },
  turtle: { len: 1.05, anim: 2, flap: .75, pat: 'vec2 q=P0.xz*vec2(5.2,6.4);vec2 id=floor(q+vec2(0.,.5));q.x+=mod(id.y,2.)*.5;vec2 f=abs(fract(q+vec2(0.,.5))-.5);float e=smoothstep(.40,.48,max(f.x,f.y));c=mix(vec3(.34,.25,.11),vec3(.62,.55,.28),e);c*=.75+.5*vnoise(P0.xz*30.);if(A.w>.5)c=mix(vec3(.26,.24,.13),vec3(.75,.70,.45),smoothstep(.42,.5,fract(vnoise(P0.xz*34.)*2.)));if(A.y<-.2&&A.w<.5)c=vec3(.80,.74,.5);', geo: { seg: 18, sides: 16, flat: .45, rings: [[0, .03, .03, .0], [.06, .05, .055, .0], [.12, .045, .05, 0], [.15, .05, .06, 0], [.22, .12, .24, 0], [.45, .18, .34, 0], [.75, .12, .26, 0], [.96, .02, .05, 0], [1, .008, .01, 0]], fins: [{ id: 2, pair: 1, pts: [[.30, -.01, .18, .0], [.27, -.01, .42, .5], [.05, -.02, .74, 1], [-.02, -.02, .73, 1], [.08, -.01, .42, .5], [.14, -.01, .2, 0]] }, { id: 1, pair: 1, pts: [[-.28, -.01, .16, 0], [-.40, -.01, .32, .3], [-.50, -.01, .30, .3], [-.40, -.01, .12, 0]] }] } },
  ray: { len: 1.9, anim: 2, flap: .5, wing: 1, pat: 'float sp=smoothstep(.55,.62,vnoise(P0.xz*vec2(16.)));c=mix(vec3(.06,.08,.10),vec3(.86,.88,.88),smoothstep(.0,-.3,A.y));c=mix(c,vec3(.8,.84,.85),smoothstep(.03,.0,abs(P0.x-.22)-.03)*step(0.,A.y)*smoothstep(.45,.2,abs(P0.z))*.5);', glow: 'g=vec3(.05,.55,.95)*uGlow*smoothstep(.06,.0,abs(abs(P0.z)-.36+.3*(P0.x))-.012)*1.6;', geo: { seg: 16, sides: 12, rings: [[0, .015, .10], [.12, .05, .14], [.35, .085, .16], [.6, .05, .10], [.8, .015, .02], [1, .008, .008]], fins: [{ id: 2, pair: 1, pts: [[.40, .0, .12, .1], [.26, .0, .50, .55], [.04, 0, 1.02, 1], [.0, 0, .98, 1], [.02, 0, .55, .55], [-.18, 0, .10, .1]] }, { pair: 1, pts: [[.46, 0, .09, 0], [.62, -.02, .11, 0], [.60, -.02, .06, 0], [.46, 0, .05, 0]] }, { pts: [[-.48, .008, 0], [-1.1, .0, 0], [-.48, -.008, 0]] }] } },
  jelly: { len: .55, anim: 3, glow: 'float r=smoothstep(.0,.5,.5-A.x);g=mix(vec3(.10,.45,1.),vec3(.75,.25,1.),fract(ph*3.7))*(.28+.9*pow(1.-abs(dot(N,V)),2.)+.5*step(.5,A.w));', pat: 'c=vec3(.10,.14,.2);', geo: null },
  gull: { len: .55, anim: 2, flap: .9, wing: 1, air: 1, pat: 'c=vec3(.93);if(A.w>1.5)c=mix(mix(vec3(.62,.66,.70),vec3(.95),step(A.y,0.)),vec3(.05),smoothstep(.80,.86,abs(A.z)));c=mix(c,vec3(.95,.62,.10),smoothstep(.06,.03,A.x)*step(A.w,.5));', geo: { seg: 12, sides: 8, rings: [[0, .008, .008, .02], [.08, .02, .02, .02], [.14, .05, .05, .025], [.4, .085, .08, 0], [.75, .04, .05, 0], [1, .012, .06, 0]], fins: [{ id: 2, pair: 1, pts: [[.16, .03, .05, .0], [.20, .05, .55, .45], [.02, .03, 1.18, 1], [-.02, .03, 1.16, 1], [.0, .03, .55, .45], [-.12, .03, .06, .0]] }] } },
  pelican: { len: 1.25, anim: 2, flap: .32, wing: 1, air: 1, pat: 'c=mix(vec3(.30,.25,.21),vec3(.46,.42,.37),vnoise(P0.xz*18.));c=mix(c,vec3(.93,.90,.82),smoothstep(.30,.24,A.x)*step(A.w,.5));c=mix(c,vec3(.75,.55,.30),smoothstep(.17,.15,A.x)*step(A.w,.5));if(A.w>1.5)c=mix(c,vec3(.08),smoothstep(.55,.75,abs(A.z)));', geo: { seg: 18, sides: 8, rings: [[0, .005, .006, .0], [.14, .022, .014, .0], [.17, .042, .035, .025], [.24, .042, .035, .02], [.32, .075, .07, -.01], [.55, .10, .09, -.01], [.85, .035, .05, 0], [1, .01, .05, 0]], fins: [{ id: 2, pair: 1, pts: [[.14, .04, .05, 0], [.15, .06, .5, .45], [.0, .05, 1.0, 1], [-.06, .05, .98, 1], [-.09, .05, .5, .45], [-.16, .04, .05, 0]] }] } },
  bat: { len: .30, anim: 2, flap: 1.1, wing: 1, air: 1, pat: 'c=vec3(.03,.025,.03);', geo: { seg: 8, sides: 6, rings: [[0, .03, .03], [.2, .08, .07], [.6, .07, .07], [1, .01, .02]], fins: [{ id: 2, pair: 1, pts: [[.3, .02, .05, 0], [.38, .03, .7, .55], [.1, .02, 1.55, 1], [-.12, .02, 1.05, .8], [-.02, .02, .7, .55], [-.25, .02, .35, .25], [-.2, .02, .05, 0]] }] } },
};
function jellyGeo() {
  const P = [], A = [], I = [], S = 9, R = 16; for (let i = 0; i <= S; i++) { const a = i / S * 1.75, r = Math.sin(a) * .42, y = Math.cos(a) * .34; for (let j = 0; j <= R; j++) { const b = j / R * TAU, k = 1 + (i === S ? .05 * Math.cos(b * 8) : 0); P.push(Math.cos(b) * r * k, y, Math.sin(b) * r * k); A.push(i / S, 0, 0, 0); } } for (let i = 0; i < S; i++) for (let j = 0; j < R; j++) { const a = i * (R + 1) + j, b = a + R + 1; I.push(a, b, a + 1, a + 1, b, b + 1); }
  for (let k = 0; k < 11; k++) { const inner = k < 4, b = k * 2.4, r = inner ? .08 : .34, L = inner ? 1.1 : 1.7, w = inner ? .05 : .011, n = 12, base = P.length / 3; for (let i = 0; i <= n; i++) { const t = i / n; for (const s of [-1, 1]) { P.push(Math.cos(b) * r + s * w * (1 - t * .8) * -Math.sin(b), -t * L, Math.sin(b) * r + s * w * (1 - t * .8) * Math.cos(b)); A.push(t, 0, t, 1); } } for (let i = 0; i < n; i++) { const a = base + i * 2; I.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('aA', new THREE.Float32BufferAttribute(A, 4)); g.setIndex(I); g.computeVertexNormals(); return g;
}

export class Swarm {
  constructor(kind, count) {
    const s = this.spec = SPECIES[kind]; this.kind = kind; this.n = count;
    const src = s.geo ? loft(s.geo) : jellyGeo(), g = this.geo = new THREE.InstancedBufferGeometry(); g.index = src.index; for (const k in src.attributes) g.setAttribute(k, src.attributes[k]);
    this.P = new THREE.InstancedBufferAttribute(new Float32Array(count * 4), 4).setUsage(THREE.DynamicDrawUsage); this.F = new THREE.InstancedBufferAttribute(new Float32Array(count * 4), 4).setUsage(THREE.DynamicDrawUsage); this.X = new THREE.InstancedBufferAttribute(new Float32Array(count * 4), 4).setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('iP', this.P); g.setAttribute('iF', this.F); g.setAttribute('iX', this.X); g.instanceCount = 0;
    this.u = { ...SH, uGlow: { value: 0 }, uLit: { value: 1 } };
    const anim = [
      `float w=smoothstep(.12,1.,A.x);p.z+=sin(A.x*5.2-iX.x)*w*w*${(s.amp || .05).toFixed(3)}*1.6*iX.y+sin(iX.x)*.012;`,
      `float w=smoothstep(.15,1.05,A.x);p.y+=sin(A.x*3.6-iX.x)*w*w*${(s.amp || .05).toFixed(3)}*2.2*iX.y;if(A.x>.9)p.x+=0.;`,
      `if(aA.w>1.5){float s=sign(aA.z),q=abs(aA.z);float a=${(s.flap || .6).toFixed(2)}*sin(iX.x-q*${s.wing ? '1.1' : '.5'})*iX.y*${s.wing ? 'q' : '1.'}+iX.w*q;float r=abs(p.z);p.y+=sin(a)*r;p.z=s*cos(a)*r;${s.wing ? '' : 'p.x-=.25*q*cos(iX.x)*iX.y;'}}`,
      `float pu=sin(iX.x);if(aA.w<.5){float k=1.+.20*pu*A.x*A.x;p.xz*=k;p.y*=1.-.10*pu;}else{p.x+=sin(iX.x*.6-A.x*5.+p.z*3.)*.13*A.x;p.z+=cos(iX.x*.5-A.x*4.4)*.13*A.x;p.y*=1.-.05*pu;}`,
    ][s.anim];
    this.mat = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: this.u, side: THREE.DoubleSide, transparent: kind === 'jelly', depthWrite: kind !== 'jelly', ...(kind === 'jelly' ? { blending: THREE.AdditiveBlending } : {}),
      vertexShader: `precision highp float;in vec4 aA,iP,iF,iX;out vec3 vP,vN,vR;out vec4 vA;out float vPh;
        vec3 wig(vec3 p){vec4 A=aA;${anim}return p;}
        void main(){vec3 p=wig(position),q=wig(position+normal*.002);vec3 f=normalize(iF.xyz);vec3 up=vec3(0.,1.,0.);${s.anim === 3 ? 'vec3 r=vec3(0.,0.,1.);f=vec3(1.,0.,0.);vec3 u=normalize(iF.xyz);r=normalize(cross(f,u));f=cross(u,r);' : 'vec3 r=normalize(cross(f,up)+vec3(1e-4,0.,0.)),u=cross(r,f);float c=cos(iX.z),s=sin(iX.z);vec3 u2=u*c+r*s;r=cross(f,u2);u=u2;'}
          mat3 M=mat3(f,u,r);vR=position;vA=aA;vPh=iF.w;vP=iP.xyz+M*(p*iP.w);vN=M*(q-p);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,
      fragmentShader: `precision highp float;precision highp sampler2D;in vec3 vP,vN,vR;in vec4 vA;in float vPh;layout(location=0) out vec4 o;${COMMON}${ENV}${FOG}uniform sampler2D uCaustic;uniform vec3 uAbsorb;uniform float uTime,uGlow,uLit;
        void main(){vec4 A=vA;vec3 P0=vR,V=normalize(cameraPosition-vP),N=normalize(vN);if(dot(N,V)<0.)N=-N;float ph=vPh;vec3 c=vec3(.5),g=vec3(0.);${s.pat}
          ${kind === 'jelly' || s.air ? '' : 'if(A.w<.5){vec2 e=vec2(A.x-' + (s.eye || .085).toFixed(3) + ',(A.y-.28)*.055);float d=length(e);c=mix(c,vec3(.02),smoothstep(.014,.009,d));}'}${s.glow || ''}
          c=c*c*(.55+.45*c);float dep=max(-vP.y,0.);float under=smoothstep(.15,-.15,vP.y);vec3 tr=mix(vec3(1.),exp(-uAbsorb*dep*1.1),under);
          vec2 cq=vP.xz-uSunDir.xz/max(uSunDir.y,.25)*vP.y;float t=uTime*.055;float ca=min(texture(uCaustic,cq/7.+vec2(t,t*.6)).r,texture(uCaustic,cq/8.3+vec2(-t*.8,t*.7)+.4).g)*3.;
          float nl=saturate(dot(N,uSunDir)*.8+.2);vec3 L=uSunCol*nl*mix(.32,.13+.32*ca,under)+irradiance(N)*mix(.45,.55,under);
          vec3 col=c*L*tr*uLit;${s.spec ? `vec3 h=normalize(V+uSunDir);col+=uSunCol*pow(saturate(dot(N,h)),40.)*${(s.spec * .35).toFixed(2)}*tr+envLod(reflect(-V,N),4.)*${(s.spec * .10).toFixed(3)}*tr;` : ''}
          col+=g*2.2+uFlash*c*.3;${kind === 'jelly' ? 'o=vec4(col*.55,1.);' : 'o=vec4(vP.y>.1?applyFog(col,cameraPosition,vP):col,1.);'}}` });
    this.mesh = new THREE.Mesh(g, this.mat); this.mesh.frustumCulled = false; if (kind === 'jelly') this.mesh.renderOrder = 900; this.k = 0;
  }
  begin() { this.k = 0; }
  put(x, y, z, scale, fx, fy, fz, seed, phase, amp = 1, roll = 0, lift = 0) { const i = this.k++; if (i >= this.n) return; this.P.setXYZW(i, x, y, z, scale * this.spec.len); this.F.setXYZW(i, fx, fy, fz, seed); this.X.setXYZW(i, phase, amp, roll, lift); }
  end() { this.geo.instanceCount = Math.min(this.k, this.n); this.P.needsUpdate = this.F.needsUpdate = this.X.needsUpdate = true; }
  dispose() { this.geo.dispose(); this.mat.dispose(); }
}

// ------------------------------------------------------------------ the whole ecosystem of a level
export class Life {
  constructor(gfx, def, floorDepth, waveH) {
    this.def = def; this.group = new THREE.Group(); this.sw = {}; this.depth = floorDepth; const r = this.r = rng(77), q = clamp(gfx.tier.particles / 6500, .4, 1.3); this.t = 0;
    const mk = (k, n) => { const s = this.sw[k] = new Swarm(k, n); this.group.add(s.mesh); return s; };
    this.schools = [];
    if (def.fish) { const per = Math.round((22 + 16 * q)); const cnt = {}; for (let i = 0; i < (def.schools || 5); i++) { const kind = def.fish[i % def.fish.length], small = SPECIES[kind].len < .35, n = Math.round(per * (small ? 1.1 : .32)); cnt[kind] = (cnt[kind] || 0) + n; this.schools.push({ kind, n, x: (r() - .3) * 80, z: (r() - .5) * 60, y: 0, a: r() * TAU, va: 0, mode: 0, f: Array.from({ length: n }, () => ({ o: [(r() - .5), (r() - .5), (r() - .5)], p: r() * TAU, s: lerp(.75, 1.25, r()), v: [0, 0, 0] })) }); }
      // one school rides inside the wave itself
      const kind = def.fish[0], n = Math.round(per * .9); cnt[kind] += n; this.schools.push({ kind, n, mode: 1, x: 0, z: 0, y: 0, a: 0, f: Array.from({ length: n }, () => ({ o: [r() - .5, r() - .5, r() - .5], p: r() * TAU, s: lerp(.8, 1.3, r()), v: [0, 0, 0] })) });
      for (const k in cnt) mk(k, cnt[k]); }
    this.solo = []; const add = (kind, n, o) => { if (!n) return; if (!this.sw[kind]) mk(kind, n); for (let i = 0; i < n; i++) this.solo.push({ kind, i, ph: r() * TAU, r: r(), r2: r(), ...o(i) }); };
    add('turtle', def.turtle, (i) => ({ beh: 'cruise', x: (r() - .5) * 50, z: (r() - .5) * 34, a: r() * TAU, sp: .6, d: .55, box: [34, 26], rate: 2.0 }));
    add('ray', def.ray, () => ({ beh: 'cruise', x: (r() - .5) * 60, z: (r() - .5) * 40, a: r() * TAU, sp: 1.1, d: .72, box: [44, 32], rate: 1.7 }));
    add('shark', def.shark, () => ({ beh: 'cruise', x: 12 + r() * 40, z: (r() - .5) * 40, a: r() * TAU, sp: 1.5, d: .66, box: [46, 34], rate: 3.2 }));
    add('seal', def.seal, () => ({ beh: 'cruise', x: r() * 40, z: r() * 26, a: r() * TAU, sp: 1.9, d: .3, box: [36, 26], rate: 5 }));
    add('jelly', def.jelly, () => ({ beh: 'drift', x: (r() - .5) * 70, z: (r() - .5) * 60, d: .2 + .55 * r(), sc: lerp(.5, 1.5, r()) }));
    add('dolphin', def.dolphin, (i) => ({ beh: 'leap', dx: 34 + i * 3.2 + r() * 2, dz: 13 + i * 2.6, per: 9.5, off: i * .28, h: 1.7, len: 1.35 }));
    add('orca', def.orca, (i) => ({ beh: i < 3 ? 'porpoise' : 'leap', dx: 46 + i * 8, dz: 26 + i * 7, per: i < 3 ? 7 : 16, off: i * 1.4, h: 3.0, len: 1.9 }));
    add('whale', def.whale, () => ({ beh: 'breach', dx: 250, dz: -90 + r() * 40, per: 26, off: 9 }));
    add('gull', def.gull, (i) => ({ beh: 'circle', dx: 30 + r() * 70, dz: 6 + r() * 50, y: 7 + r() * 22, rad: 8 + r() * 22, w: .25 + .2 * r() }));
    add('pelican', def.pelican, (i) => ({ beh: 'skim', dx: 27 + i * 2.6, i }));
    add('bat', def.bat, (i) => ({ beh: 'stream', dx: 60 + r() * 90, dz: 30 + r() * 80, y: 26 + r() * 26, off: r() * 300 }));
  }

  /** ctx: { field, focus:{x,z}, ground offset z, cam, spray, under } */
  update(dt, c) {
    const t = (this.t += dt), F = c.field, fx = c.focus.x, gz = F.z, D = this.depth; for (const k in this.sw) this.sw[k].begin();
    // all swimmers live in ground space: z_wave = z_ground - field.z, wrapped around the focus
    const wrapTo = (o, bx, bz) => { const cx = fx + bx * .25, cz = gz + c.focus.z; while (o.x < cx - bx) o.x += bx * 2; while (o.x > cx + bx) o.x -= bx * 2; while (o.z < cz - bz) o.z += bz * 2; while (o.z > cz + bz) o.z -= bz * 2; };
    for (const s of this.schools) {
      const sw = this.sw[s.kind], L = sw.spec.len;
      if (s.mode) { // inside the wave
        const x0 = F.xOfStage(-3.4 + .5 * Math.sin(t * .21)), P = F.at(x0, .27, this._p ||= {}), H = P.H;
        for (const f of s.f) { const x = x0 + f.o[0] * 11 + .5 * Math.sin(t * .7 + f.p), q = F.at(x, .315, this._q ||= {}), y = q.y - q.H * (.17 + .26 * (f.o[1] + .5)) + .05 * Math.sin(t * 1.9 + f.p), z = q.z + q.H * (-.10 + .16 * f.o[2]) ; sw.put(x, Math.min(y, q.y - .3), z, f.s, 1, .04 * Math.sin(t + f.p), -.18 + .12 * Math.sin(t * .8 + f.p), f.p, t * 11 + f.p * 3, 1); }
        continue;
      }
      s.va += ((this.r() - .5) * 2.2 - s.va * .6) * dt; s.a += s.va * dt; const sp = 1.2 + 2 * L; s.x += Math.cos(s.a) * sp * dt; s.z += Math.sin(s.a) * sp * dt; wrapTo(s, 46, 30);
      const cy = -D * lerp(.35, .72, .5 + .5 * Math.sin(t * .1 + s.n)), R = (L < .35 ? 1.6 : 2.6) * (1 + .25 * Math.sin(t * .3 + s.n)), ca = Math.cos(s.a), sa = Math.sin(s.a);
      const top = Math.min(0, F.at(s.x, .86, this._t ||= {}).y + smooth(3, 9, Math.abs(s.z - gz - this._t.z)) * 9);
      const near = c.scare ? smooth(9, 2, Math.hypot(s.x - c.scare.x, s.z - gz - c.scare.z)) : 0;
      for (const f of s.f) { const wob = .5 * Math.sin(t * .5 + f.p), k = 1 + near * 1.6, ox = f.o[0] * R * 2.6 * k + .35 * wob, oz = f.o[2] * R * 1.5 * k + .3 * Math.cos(t * .43 + f.p * 2), oy = f.o[1] * R * .75; const y = clamp(cy + oy + .12 * wob, -D + .35, top - .3 - L * .4); sw.put(s.x + ca * ox - sa * oz, y, s.z - gz + sa * ox + ca * oz, f.s, ca - sa * wob * .3, .10 * Math.cos(t * .5 + f.p), sa + ca * wob * .3, f.p, t * lerp(16, 6, clamp(L)) + f.p * 3, 1 + near, .1 * wob); }
    }
    for (const s of this.solo) {
      const sw = this.sw[s.kind], T = t + s.ph;
      if (s.beh === 'cruise') {
        s.a += (.22 * Math.sin(T * .31) + .16 * Math.sin(T * .73)) * dt; s.x += Math.cos(s.a) * s.sp * dt; s.z += Math.sin(s.a) * s.sp * dt; wrapTo(s, ...s.box);
        let x = s.x, z = s.z - gz, y = -D * s.d + .3 * Math.sin(T * .4), a = s.a; const glide = .5 + .5 * smooth(-.3, .5, Math.sin(T * .37));
        if (c.under && s.kind === 'shark' && s.i === 0) { const w = T * .28; x = c.under.x + Math.cos(w) * 8.5; z = c.under.z + Math.sin(w) * 8.5; y = c.under.y - .5; a = w + Math.PI / 2; }
        if (c.under && (s.kind === 'turtle' || s.kind === 'ray') && s.i === 0) { const w = -T * .16 + 1; x = c.under.x + Math.cos(w) * 5.5; z = c.under.z + Math.sin(w) * 5.5; y = c.under.y + .35 * Math.sin(T * .5); a = w - Math.PI / 2; }
        const top = F.heightAt(x, z).y; sw.put(x, Math.min(y, Math.min(top, .2) - .45 - .12 * SPECIES[s.kind].len), z, 1, Math.cos(a), .10 * Math.cos(T * .4), Math.sin(a), s.ph, T * s.rate, glide, .25 * Math.sin(T * .31), 0);
      } else if (s.beh === 'drift') { wrapTo(s, 44, 34); s.y ??= 0; sw.put(s.x + .4 * Math.sin(T * .2), -D * s.d + .25 * Math.sin(T * .6) - .4, s.z - gz, s.sc, .12 * Math.sin(T * .3), 1, .12 * Math.cos(T * .25), s.r, T * 2.1); }
      else if (s.beh === 'leap' || s.beh === 'porpoise' || s.beh === 'breach') {
        const q = ((t + s.off) % s.per), sp = SPECIES[s.kind].len; let x, y, z, fx2 = 1, fy = 0, fz = 0, roll = 0, amp = 1;
        if (s.beh === 'breach') { x = fx + s.dx; z = s.dz; const k = q / 4.6; if (k > 1) { sw.put(x, -60, z, 1, 1, 0, 0, 0, 0); s.up = 0; continue; } y = -sp * .8 + Math.sin(k * Math.PI) * sp * 1.12; const pit = lerp(1.35, .1, smooth(.35, 1, k)); fx2 = Math.cos(pit); fy = Math.sin(pit); fz = -.25; roll = k * 1.6; amp = .4; if (k > .06 && !s.up && c.spray) { s.up = 1; c.spray.burst([x, .3, z], 160, 6, 3.4, 1.1); } if (k > .80 && s.up === 1 && c.spray) { s.up = 2; c.spray.burst([x + 4, .5, z], 520, 13, 6, 1.1); c.event?.('breach', 1); } }
        else { const drift = 2.5 * Math.sin(t * .11 + s.i); x = fx + s.dx + drift * 2; z = s.dz + drift; const k = q / s.len; if (s.beh === 'porpoise') { const w = Math.sin(t * .9 + s.i * .9); y = -.55 * sp * .17 + w * .10 * sp - .05 * sp; fy = .16 * Math.cos(t * .9 + s.i * .9); }
          else if (k < 1) { y = -sp * .22 + Math.sin(k * Math.PI) * (s.h + sp * .2); const v = Math.cos(k * Math.PI); fy = v * .95; amp = .5; roll = (s.i % 2 ? 1 : -1) * k * .5; if (c.spray) { if (k > .12 && !s.up) { s.up = 1; c.spray.burst([x, .1, z], 26 * sp, 2.4 + sp * .4, .5 * sp, 1, [6, 0, 0]); } if (k > .86 && s.up === 1) { s.up = 2; c.spray.burst([x + 1, .1, z], 46 * sp, 3 + sp * .5, .55 * sp, 1, [6, 0, 0]); c.event?.('splash', .4); } } }
          else { s.up = 0; y = -.9 - sp * .12 + .3 * Math.sin(T); fy = .1 * Math.cos(T); } }
        sw.put(x, y, z, 1, fx2, fy, fz, s.ph, T * 6, amp, roll);
      } else if (s.beh === 'circle') { const a = t * s.w * (s.r > .5 ? 1 : -1) + s.ph, x = fx * 1 + s.dx + Math.cos(a) * s.rad * 1.4, z = s.dz + Math.sin(a) * s.rad, dir = s.r > .5 ? 1 : -1, fl = smooth(.1, .7, Math.sin(T * .6)); sw.put(x, s.y + 1.5 * Math.sin(T * .3), z, 1.25, -Math.sin(a) * dir + .4, .05 * Math.cos(T * .3), Math.cos(a) * dir, s.ph, T * 9, .10 + .55 * fl, -.35 * dir, .16); }
      else if (s.beh === 'skim') { const X = fx + s.dx + 5 * Math.sin(t * .17), P = F.at(X, .74, this._p2 ||= {}), fl = smooth(.55, .95, Math.sin(t * .5 - s.i * .5)); s.yy = lerp(s.yy ?? P.y, P.y, 1 - Math.exp(-dt * 3)); sw.put(X, s.yy + .75 + .2 * Math.sin(T * .7), P.z + .2, 1.05, 1, .04 * Math.cos(T * .7), .1 * Math.sin(t * .3), s.ph, t * 7 - s.i * .5, .08 + .9 * fl, .10 * Math.sin(t * .4), .10); }
      else if (s.beh === 'stream') { const w = ((t * 7 + s.off) % 300) - 150; sw.put(fx + s.dx + w * .35, s.y + 3 * Math.sin(T * .9), s.dz - w, 1.6, .33, .1 * Math.cos(T * .9), -1, s.ph, T * 13, .8, 0); }
    }
    for (const k in this.sw) this.sw[k].end();
  }
  dispose() { for (const k in this.sw) this.sw[k].dispose(); }
}

// ------------------------------------------------------------------ coral gardens and kelp, tiled endlessly
export class Garden {
  constructor(gfx, reef, o) { // o: { coral, kelp, glow }
    this.group = new THREE.Group(); const r = rng(41), q = clamp(gfx.tier.particles / 6500, .35, 1.2), TILE = 72; this.mats = [];
    const tube = (P, pts, r0, r1, sides = 5) => { for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1], ra = lerp(r0, r1, i / (pts.length - 1)), rb = lerp(r0, r1, (i + 1) / (pts.length - 1)); for (let j = 0; j < sides; j++) { const u = j / sides * TAU, v = (j + 1) / sides * TAU, f = (p, R, w) => [p[0] + Math.cos(w) * R, p[1], p[2] + Math.sin(w) * R]; P.push(...f(a, ra, u), ...f(b, rb, u), ...f(b, rb, v), ...f(a, ra, u), ...f(b, rb, v), ...f(a, ra, v)); } } };
    const kinds = {
      stag: () => { const P = []; const grow = (p, d, l, R, n) => { const e = [p[0] + d[0] * l, p[1] + d[1] * l, p[2] + d[2] * l]; tube(P, [p, e], R, R * .7); if (n > 0) for (let i = 0; i < 3; i++) { const a = r() * TAU, s = .55; const q2 = [d[0] + Math.cos(a) * s, d[1] * .9 + .15, d[2] + Math.sin(a) * s], m = Math.hypot(...q2); grow(e, q2.map((v) => v / m), l * .72, R * .7, n - 1); } }; for (let i = 0; i < 5; i++) { const a = i * 1.257; grow([0, -.1, 0], [Math.cos(a) * .5, .85, Math.sin(a) * .5], .34, .055, 2); } return P; },
      table: () => { const P = [], n = 18; tube(P, [[0, -.2, 0], [0, .42, 0]], .12, .2, 7); for (let i = 0; i < n; i++) { const a = i / n * TAU, b = (i + 1) / n * TAU, ra = .85 + .13 * Math.sin(i * 2.7), rb = .85 + .13 * Math.sin((i + 1) * 2.7), y = .5; for (const [y0, s] of [[y, 1], [y - .07, .97]]) P.push(0, y0 - .06, 0, Math.cos(b) * rb * s, y0, Math.sin(b) * rb * s, Math.cos(a) * ra * s, y0, Math.sin(a) * ra * s); P.push(Math.cos(a) * ra, y, Math.sin(a) * ra, Math.cos(b) * rb, y, Math.sin(b) * rb, Math.cos(b) * rb * .97, y - .07, Math.sin(b) * rb * .97); } return P; },
      brain: () => { const g = new THREE.IcosahedronGeometry(.6, 3), p = g.attributes.position.array; for (let i = 0; i < p.length; i += 3) { p[i + 1] = p[i + 1] * .8 + .12; } return Array.from(p); },
      fan: () => { const P = []; for (let k = 0; k < 9; k++) { const a = -1.1 + k * .275; let p = [0, 0, 0]; const pts = [p]; for (let i = 1; i <= 5; i++) pts.push([Math.sin(a * i / 5 * 1.1) * .9 * i / 5, .95 * i / 5 * Math.cos(a * .5), .03 * Math.sin(k + i)]); tube(P, pts, .022, .008, 4); } for (let k = 0; k < 26; k++) { const a = -1 + r() * 2, y = .25 + r() * .6; tube(P, [[a * y * .8, y, 0], [a * y * .8 + .16 * (r() - .5), y + .16, .01]], .010, .007, 3); } return P; },
      kelp: () => { const P = []; for (let s = 0; s < 3; s++) { const ox = (s - 1) * .25, oz = (s % 2) * .22; for (let i = 0; i < 13; i++) { const y = i * .27, y1 = y + .28; P.push(ox - .012, y, oz, ox + .012, y, oz, ox, y1, oz); const a = i * 2.4 + s, c = Math.cos(a), d = Math.sin(a), l = .62 - i * .018; P.push(ox, y, oz, ox + c * l * .5 - d * .06, y + .16, oz + d * l * .5 + c * .06, ox + c * l, y + .22, oz + d * l, ox, y, oz, ox + c * l, y + .22, oz + d * l, ox + c * l * .5 + d * .06, y + .12, oz + d * l * .5 - c * .06); } } return P; },
    };
    const plan = []; if (o.coral) plan.push(['stag', 190, [[.95, .62, .30], [.45, .55, .95], [.85, .80, .45]], .55, 1.15], ['table', 110, [[.62, .55, .36], [.55, .62, .50], [.72, .45, .5]], .6, 1.5], ['brain', 150, [[.55, .60, .28], [.80, .52, .32], [.52, .42, .60]], .4, 1.7], ['fan', 90, [[.85, .22, .42], [.95, .55, .15], [.60, .25, .75]], .6, 1.2]); if (o.kelp) plan.push(['kelp', 420 * o.kelp, [[.38, .34, .10], [.28, .33, .12], [.45, .36, .12]], .7, 1.25]);
    for (const [kind, n0, cols, s0, s1] of plan) {
      const n = Math.round(n0 * q * (kind === 'kelp' ? 1 : o.coral)), g = new THREE.InstancedBufferGeometry(), P = kinds[kind](), b = new THREE.BufferGeometry(); b.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); b.computeVertexNormals(); g.setAttribute('position', b.attributes.position); g.setAttribute('normal', b.attributes.normal);
      const a = new Float32Array(n * 4), c = new Float32Array(n * 4); for (let i = 0; i < n; i++) { a.set([r() * TILE, r() * TILE, r() * TAU, lerp(s0, s1, r() * r())], i * 4); const C = cols[(r() * cols.length) | 0], k = lerp(.7, 1.2, r()); c.set([C[0] * k, C[1] * k, C[2] * k, r()], i * 4); } g.setAttribute('iA', new THREE.InstancedBufferAttribute(a, 4)); g.setAttribute('iC', new THREE.InstancedBufferAttribute(c, 4)); g.instanceCount = n;
      const m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.DoubleSide, uniforms: { ...reef.u, uGl: { value: o.glow || 0 } },
        vertexShader: `precision highp float;precision highp sampler2D;in vec4 iA,iC;uniform sampler2D uFoamTex;uniform vec2 uOff;uniform vec3 uCam;uniform float uDepth,uRel,uCover,uTime;out vec3 vP,vN;out vec4 vC;out float vY;${reef.floorGLSL}
          void main(){vec2 c=uCam.xz+uOff;vec2 w=mod(iA.xy-c+${(TILE / 2).toFixed(1)},${TILE.toFixed(1)})-${(TILE / 2).toFixed(1)}+c;float d=length(w-c);float a=textureLod(uFoamTex,w/88.,2.).a;float k=${kind === 'kelp' ? '1.' : 'smoothstep(.36,.52,a+uCover*.22-.12)'};float s=iA.w*k*smoothstep(${(TILE / 2).toFixed(1)},${(TILE * .36).toFixed(1)},d);
            float ca=cos(iA.z),sa=sin(iA.z);mat3 R=mat3(ca,0.,sa,0.,1.,0.,-sa,0.,ca);vec3 p=position*s;${kind === 'kelp' ? 'float b=pow(position.y*.32,1.5);p.x+=b*(.55*sin(uTime*.7+iA.x)+.25)*s;p.z+=b*.45*cos(uTime*.55+iA.y)*s;' : kind === 'fan' ? 'p.z+=position.y*position.y*.10*sin(uTime*.9+iA.x)*s;' : ''}
            vec3 q=R*p;float y=reefH(w)-.05;q.y=min(q.y,-y-.25);vP=vec3(w.x-uOff.x,y,w.y-uOff.y)+q;vN=R*normal;vC=iC;vY=position.y;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,
        fragmentShader: `precision highp float;precision highp sampler2D;in vec3 vP,vN;in vec4 vC;in float vY;layout(location=0) out vec4 o;${COMMON}${ENV}uniform sampler2D uCaustic,uFoamTex;uniform vec3 uAbsorb;uniform float uTime,uGl;
          void main(){vec3 n=normalize(vN);if(dot(n,cameraPosition-vP)<0.)n=-n;vec3 c=vC.rgb*vC.rgb;${kind === 'brain' ? 'float m=texture(uFoamTex,vP.xz*0.+vN.xz*.35+vN.y*.2+vC.w).r;c*=.45+1.1*m;' : kind === 'stag' ? 'c=mix(c,vec3(.95,.95,1.)*.8,smoothstep(.55,.95,vY)*.7);' : kind === 'table' ? 'c*=.6+.8*texture(uFoamTex,vP.xz*0.+vN.xy+vY*2.+vC.w).g;' : ''}
            float d=max(-vP.y,0.);vec2 cq=vP.xz-uSunDir.xz/max(uSunDir.y,.25)*vP.y;float t=uTime*.055;float ca=min(texture(uCaustic,cq/7.+vec2(t,t*.6)).r,texture(uCaustic,cq/8.3+vec2(-t*.8,t*.7)+.4).g)*3.4;vec3 tr=exp(-uAbsorb*d*1.1);
            vec3 col=c*(uSunCol*saturate(dot(n,uSunDir)*.7+.3)*(.12+.34*ca)+irradiance(n)*.5)*tr*(.45+.75*smoothstep(-.1,.6,vY));if(uGl>0.)col+=mix(vec3(.1,.9,.75),vec3(.6,.3,1.),vC.w)*uGl*smoothstep(.35,.9,vY)*.35;o=vec4(col,1.);}` });
      const me = new THREE.Mesh(g, m); me.frustumCulled = false; this.group.add(me); this.mats.push(m);
    }
  }
  dispose() { this.group.children.forEach((m) => { m.geometry.dispose(); m.material.dispose(); }); }
}
export { U };
