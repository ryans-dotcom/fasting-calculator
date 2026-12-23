/* Grand Slam Justice: surfaces, shapes and models. Everything here is original and generated in code. */
window.makeModels = function (T, R) {
  const PI = Math.PI, TAU = PI * 2, V3 = T.Vector3, M4 = T.Matrix4, S = 1;
  const hash = n => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t;
  const smooth = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
  const SMOOTH = 0, ASPHALT = 1, BRICK = 2, CONCRETE = 3, LEATHER = 4, CLOTH = 5, METAL = 6, SKIN = 7, WOOD = 8, PLASTER = 9, RUBBER = 10, NL = 11, TS = 128;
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
    const t = new T.DataArrayTexture(data, TS, TS, NL); t.wrapS = t.wrapT = T.RepeatWrapping; t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.generateMipmaps = true; t.anisotropy = Math.min(4, R.capabilities.getMaxAnisotropy()); t.needsUpdate = true; return t; })();

  const SIGNS = ['Diner', 'Pawn', 'Records', 'Laundry', 'Tacos', 'Barber', 'Hardware', 'Bowling', 'Jewels', 'ATM', 'Dingers', 'Ice cream'];
  const signC = document.createElement('canvas'); signC.width = signC.height = 1024;
  const signT = new T.CanvasTexture(signC); signT.anisotropy = 4;
  const paintSigns = () => { const x = signC.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, 1024, 1024); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle';
    SIGNS.forEach((s, i) => { x.font = '84px Bungee,Impact,sans-serif'; const w = x.measureText(s).width; x.save(); x.translate(i % 3 * 341 + 170, (i / 3 | 0) * 256 + 128); x.scale(Math.min(1, 300 / w), 1.15); x.fillText(s, 0, 4); x.restore(); }); signT.needsUpdate = true; };
  paintSigns(); document.fonts?.load?.('84px Bungee').then(paintSigns, () => {});

  const lathe = (p, n = 14) => new T.LatheGeometry(p.map(a => new T.Vector2(a[0], a[1])), n);
  const rbox = (r = .16, n = 3) => { const g = new T.BoxGeometry(1, 1, 1, n, n, n), p = g.attributes.position, q = g.attributes.normal, v = new V3(), c = new V3();
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const f = a => { const t = a * 2; return Math.sign(t) * Math.min(1, Math.abs(t) > .2 ? 1 - (1 - Math.abs(t)) * .3 : Math.abs(t)); }; v.set(f(v.x) * .5, f(v.y) * .5, f(v.z) * .5);
      c.copy(v).clamp(new V3(-.5 + r, -.5 + r, -.5 + r), new V3(.5 - r, .5 - r, .5 - r)); v.sub(c); if (v.lengthSq() < 1e-9) v.fromBufferAttribute(q, i); v.normalize(); q.setXYZ(i, v.x, v.y, v.z); c.addScaledVector(v, r); p.setXYZ(i, c.x, c.y, c.z); } return g; };
  const ext = (pts, bev, curve) => { const s = new T.Shape(); if (curve) curve(s); else { pts.forEach((p, i) => i ? s.lineTo(p[0], p[1]) : s.moveTo(p[0], p[1])); s.closePath(); } const g = new T.ExtrudeGeometry(s, { depth: 1 - bev * 2, bevelEnabled: true, bevelSize: bev, bevelThickness: bev, bevelSegments: 2, curveSegments: 8 }); g.translate(0, 0, -.5 + bev); return g; };
  const smoothN = (g, lim = .55) => { const p = g.attributes.position, n = g.attributes.normal, m = new Map(), src = n.array.slice(); for (let i = 0; i < p.count; i++) { const k = [p.getX(i), p.getY(i), p.getZ(i)].map(v => Math.round(v * 500)).join(); m.has(k) ? m.get(k).push(i) : m.set(k, [i]); }
    for (const a of m.values()) for (const i of a) { let x = 0, y = 0, z = 0; for (const j of a) { const q = src[i * 3] * src[j * 3] + src[i * 3 + 1] * src[j * 3 + 1] + src[i * 3 + 2] * src[j * 3 + 2]; if (q > lim) { x += src[j * 3]; y += src[j * 3 + 1]; z += src[j * 3 + 2]; } } const l = Math.hypot(x, y, z) || 1; n.setXYZ(i, x / l, y / l, z / l); } return g; };
  const taper = g => { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i), x = p.getX(i); p.setZ(i, p.getZ(i) * (1 - .24 * clamp((y - .55) / .45, 0, 1)) * (1 - .1 * Math.pow(Math.abs(x) / 1.5, 4)) * (1 - .06 * clamp((.25 - y) / .25, 0, 1))); } g.computeVertexNormals(); return smoothN(g); };
  const starP = Array.from({ length: 10 }, (_, i) => { const a = PI / 2 + i * PI / 5, r = i % 2 ? .22 : .46; return [Math.cos(a) * r, Math.sin(a) * r]; });
  const GEO = {
    box: new T.BoxGeometry(1, 1, 1), rbox: rbox(), ball: new T.SphereGeometry(1, 14, 10), cyl: new T.CylinderGeometry(1, 1, 1, 16), tap: new T.CylinderGeometry(.78, 1, 1, 9, 1), blob: new T.IcosahedronGeometry(1, 1), cone: new T.CylinderGeometry(.22, 1, 1, 24),
    tyre: new T.TorusGeometry(1, .27, 8, 22), ring: new T.TorusGeometry(1, .07, 5, 18),
    torso: lathe([[0, 0], [.17, 0], [.185, .05], [.165, .16], [.19, .32], [.215, .43], [.2, .5], [.13, .555], [.07, .58], [0, .585]]),
    dome: new T.SphereGeometry(1, 16, 9, 0, TAU, 0, PI * .56),
    bat: lathe([[0, -.03], [.03, -.025], [.031, -.005], [.017, .02], [.0165, .28], [.024, .48], [.038, .68], [.043, .86], [.04, .95], [.022, .985], [0, .99]], 12),
    bottle: lathe([[0, 0], [.04, 0], [.043, .015], [.043, .14], [.034, .175], [.015, .2], [.0145, .27], [.018, .275], [.018, .29], [0, .29]], 10),
    hat: lathe([[0, .13], [.09, .15], [.125, .12], [.14, .01], [.235, -.005], [.245, .008], [.235, .0], [.14, -.012], [0, -.01]], 18),
    lid: lathe([[0, .07], [.05, .068], [.09, .05], [.12, .058], [.2, .045], [.24, .05], [.3, .012], [.325, .0], [.325, -.02], [.3, -.01], [0, .03]], 18),
    tank: new T.SphereGeometry(1, 18, 12), star: ext(starP, .04),
    fender: smoothN(ext(0, .06, s => { s.absarc(0, 0, .5, .35, PI * .98, false); s.absarc(0, 0, .44, PI * .98, .35, true); })),
    car: taper(ext(0, .11, s => { s.moveTo(-1.5, .0); s.lineTo(-1.5, .34); s.quadraticCurveTo(-1.48, .5, -1.15, .53); s.lineTo(-.72, .57); s.quadraticCurveTo(-.4, .98, -.08, 1); s.lineTo(.4, 1); s.quadraticCurveTo(.78, .97, 1.02, .6); s.quadraticCurveTo(1.45, .58, 1.5, .42); s.lineTo(1.5, 0); s.lineTo(1.28, 0); s.absarc(.94, 0, .33, 0, PI, false); s.lineTo(-.6, 0); s.absarc(-.94, 0, .33, 0, PI, false); s.closePath(); })),
    glassS: taper(ext([[-.58, .6], [-.3, .9], [.02, .92], [.02, .6]], .015)), glassR: taper(ext([[.09, .6], [.09, .92], [.4, .91], [.8, .62]], .015)),
    slab: ext([[-.5, 0], [.5, 0], [0, 1]], .03)
  };

  const M = (hex, layer = 0, rough = .5, metal = 0, emis = 0, ts = 1, cell = -1, z = 0, w = 0) => ({ c: new T.Color(hex), a: [layer, rough, metal, emis], b: [ts, cell, z, w] });
  /* parts go to the current sink: instanced batches for moving things, merged geometry for the city */
  let sink = null; const base = new M4(), stack = [], _m = new M4(), _q = new T.Quaternion(), _e = new T.Euler(), _p = new V3(), _s = new V3(), _a = new V3(), _b = new V3(), _y = new V3(0, 1, 0);
  const emit = (g, mat) => sink(g, _m, mat);
  const push = (x, y, z, rx = 0, ry = 0, rz = 0, s = 1) => { stack.push(base.clone()); _m.compose(_p.set(x, y, z), _q.setFromEuler(_e.set(rx, ry, rz, 'YXZ')), _s.set(s, s, s)); base.multiply(_m); };
  const pop = () => base.copy(stack.pop());
  const P = (g, x, y, z, sx, sy, sz, mat, rx = 0, ry = 0, rz = 0) => { _m.compose(_p.set(x, y, z), _q.setFromEuler(_e.set(rx, ry, rz, 'YXZ')), _s.set(sx, sy, sz)).premultiply(base); emit(g, mat); };
  const seg = (a, b, r, mat, g = 'tap', r2 = r) => { _a.set(...a); _b.set(...b).sub(_a); const l = _b.length() || 1e-4; _q.setFromUnitVectors(_y, _b.divideScalar(l)); _m.compose(_p.set(...a).addScaledVector(_b, l / 2), _q, _s.set(r, l, r2)).premultiply(base); emit(g, mat); };
  const J = (p, r, mat) => P('ball', p[0], p[1], p[2], r, r, r, mat);
  const aim = (g, p, d, s, mat) => { _q.setFromUnitVectors(_y, _b.set(...d).normalize()); _m.compose(_p.set(...p), _q, _s.set(1, s, 1)).premultiply(base); emit(g, mat); };
  const ik = (a, b, l1, l2, h) => { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.min(Math.hypot(...d), l1 + l2 - .001), n = Math.hypot(...d) || 1, k = (l1 * l1 - l2 * l2 + L * L) / (2 * L), u = d.map(v => v / n), dt = h[0] * u[0] + h[1] * u[1] + h[2] * u[2], w = h.map((v, i) => v - u[i] * dt), wl = Math.hypot(...w) || 1, q = Math.sqrt(Math.max(0, l1 * l1 - k * k)); return a.map((v, i) => v + u[i] * k + w[i] / wl * q); };

  const BLACK = M('#15181a', LEATHER, .5, 0, 0, 3), CHROME = M('#e8e6e2', METAL, .16, 1, 0, 1), STEEL = M('#8b9296', METAL, .4, 1, 0, 2), WHITE = M('#f3f0ea', SMOOTH, .25), IRIS = M('#1b120d', SMOOTH, .08), GOLD = M('#ffc04d', METAL, .25, 1, 0, 2), HAIR = M('#1d120c', CLOTH, .55, 0, 0, 2), RUB = M('#15161a', RUBBER, .75, 0, 0, 2);
  const rexS = { skin: M('#b9774c', SKIN, .5, 0, 0, 3), top: M('#e9dfca', LEATHER, .42, 0, 0, 3), dark: M('#b32f1f', LEATHER, .4, 0, 0, 3), pants: M('#22384a', CLOTH, .85, 0, 0, 3), b: 1 };
  const turn = (p, d, s = 1) => { stack.push(base.clone()); _q.setFromUnitVectors(_y, _b.set(...d).normalize()); _m.compose(_p.set(...p), _q, _s.set(s, s, s)); base.multiply(_m); };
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
    push(.03, .77 + ((o.hs || 1) - 1) * .1, 0, 0, (o.look || 0) - (o.twist || 0) * .8, (o.lean || 0) * .7 + (o.nod || 0), o.hs || 1); const s = st.skin;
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

  function rexPose(s) { const p = s.P, mv = !s.riding && p.mv > .3 && p.roll <= 0, w = p.walk, si = Math.sin(w), co = Math.cos(w); const o = { lean: .07, twist: 0 };
    o.feet = mv ? [[si * (.2 + p.mv * .04), .06 + Math.max(0, co) * .16, .13], [-si * (.2 + p.mv * .04), .06 + Math.max(0, -co) * .16, -.13]] : [[-.13, .06, .2], [.16, .06, -.16]]; o.hip = mv ? .84 + Math.abs(co) * .035 : .85 + (s.still ? 0 : Math.sin(s.time * 2.4) * .008); if (mv) o.lean = .1 + p.mv * .035;
    let g = [.2, .3, .17], d = [-.42, .9, .28];
    if (p.ch >= 0) { const c = smooth(p.ch / .3); g = [mix(.2, -.06, c), mix(.3, .4, c), mix(.17, .3, c)]; d = [mix(-.42, -.5, c), .85, mix(.28, -.35, c)]; o.twist = -.75 * c; o.hip -= .05 * c; if (p.ch > .6 && !s.calm) g[1] += Math.sin(s.time * 60) * .006; }
    if (p.sw >= 0) { const t = 1 - Math.pow(1 - clamp(p.sw / .19, 0, 1), 2), th = mix(2.5, -1.8, t); g = [Math.cos(th) * .3 + .1, .24 + t * .12, Math.sin(th) * .26]; d = [Math.cos(th), mix(-.1, .45, t), Math.sin(th)]; o.twist = mix(-.8, .95, t); o.hip = .8; o.lean = .16; o.feet = [[-.24, .06 + t * .03, .18], [.27, .06, -.16]]; o.th = th; }
    return Object.assign(o, { g, d }); }
  function rex(s, riding) { const p = s.P, o = rexPose(s), L = Math.hypot(...o.d), d = o.d.map(v => v / L), bats = !riding || p.ch >= 0 || p.sw >= 0; if (riding) { o.hip = .8; o.lean = .2; o.feet = [[.42, .24, .2], [.42, .24, -.2]]; o.twist *= .7; o.knee = [1, .5, 0]; }
    const near = o.g, far = o.g.map((v, i) => v + d[i] * .09); o.hands = bats ? [near, far] : [[.56, .2, .27], [.56, .2, -.27]]; o.nod = riding ? .08 : 0; o.hs = s.hs;
    o.extra = () => { for (const z of [1, -1]) { P('ball', -.0, .475, z * .2, .1, .055, .085, rexS.dark); } P('ring', 0, .56, 0, .095, .1, .5, rexS.top, PI / 2); P('cyl', 0, .24, 0, .193, .05, .225, rexS.dark); P('rbox', .185, .3, 0, .012, .4, .018, STEEL, 0, 0, -.06); P('star', .19, .4, .085, .1, .1, .03, GOLD, 0, PI / 2 - .35);
      if (s.weapon) s.weapon(bats ? o.g : [-.2, 0, .16], bats ? d : [-.35, .9, .1], p.reach); else if (bats) aim('bat', o.g, d, p.reach, p.ch >= .6 ? BATHOT : BATM); else { aim('bat', [-.2, .0, .16], [-.35, .9, .1], p.reach, BATM); } };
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

  const PAINT = M('#a5160c', SMOOTH, .09, .25), SEAT = M('#191513', LEATHER, .4, 0, 0, 3), LAMP = M('#fff0c4', SMOOTH, .1, 0, 9), TAIL = M('#ff2413', SMOOTH, .15, 0, 2.2), BLU = M('#2b7dff', SMOOTH, .15, 0, 9), REDL = M('#ff2a1a', SMOOTH, .15, 0, 9), BLU0 = M('#12315e', SMOOTH, .15), RED0 = M('#4c0f0a', SMOOTH, .15), ENG = M('#5d6469', METAL, .4, 1, 0, 3);
  function wheel(x, y, r, a, z = 0, spokes = 6, fat = 1) { P('tyre', x, y, z, r * .8, r * .8, r * .5 * fat, RUB); P('ring', x, y, z, r * .66, r * .66, r * .8 * fat, CHROME); P('cyl', x, y, z, r * .15, r * .7 * fat, r * .15, CHROME, PI / 2); P('cyl', x, y, z - .012, r * .4, .02, r * .4, STEEL, PI / 2); for (let i = 0; i < spokes; i++) { const t = a + i * TAU / spokes; seg([x, y, z + .03], [x + Math.cos(t) * r * .66, y + Math.sin(t) * r * .66, z], .008, CHROME, 'cyl'); } }
  function bike(s) { const mov = s.riding && s.mode !== 'spot', a = -s.dist / .42, on = Math.floor(s.time * 6) % 2, b = s.bob; wheel(-.84, .42, .42, a); wheel(1.12, .42, .42, a); push(0, b, 0);
    for (const z of [.11, -.11]) { seg([1.12, .42, z], [.72, 1.12, z * .9], .032, CHROME, 'cyl'); seg([1.02, .6, z], [.8, .98, z * .95], .043, STEEL, 'cyl'); seg([-.84, .42, z], [-.1, .4, z], .032, CHROME, 'cyl'); seg([-.8, .5, z * 1.3], [-.45, .92, z * 1.2], .026, CHROME, 'cyl'); }
    seg([.74, 1.05, 0], [.2, .46, 0], .038, BLACK, 'cyl'); seg([.2, .46, 0], [-.42, .38, 0], .036, BLACK, 'cyl'); seg([.66, .98, 0], [-.4, .82, 0], .04, BLACK, 'cyl');
    P('rbox', .02, .42, 0, .56, .28, .3, ENG); P('cyl', .08, .42, .17, .13, .05, .13, CHROME, PI / 2); for (const q of [-.42, .42]) { push(.03, .52, 0, 0, 0, q); for (let i = 0; i < 4; i++) P('cyl', 0, .05 + i * .065, 0, .125, .02, .13, ENG); P('ball', 0, .34, 0, .12, .07, .125, CHROME); pop(); }
    for (const [y, x] of [[.3, -1.35], [.2, -1.25]]) { seg([.18, .56, .2], [.22, y, .24], .035, CHROME, 'cyl'); J([.22, y, .24], .037, CHROME); seg([.22, y, .24], [x, y + .03, .25], .043, CHROME, 'cyl'); P('ring', x, y + .03, .25, .04, .04, .06, BLACK, 0, PI / 2); }
    P('tank', .32, .98, 0, .37, .17, .19, PAINT, 0, 0, .1); P('rbox', .32, 1.0, .185, .32, .035, .02, CREAM, 0, -.02, .1); P('cyl', .3, 1.15, 0, .04, .03, .04, CHROME); P('ball', -.24, .93, 0, .34, .09, .19, SEAT); P('ball', -.62, 1.0, 0, .16, .13, .15, SEAT);
    P('fender', -.84, .42, 0, 1.02, 1.02, .24, PAINT, 0, 0, .25); P('fender', 1.12, .42, 0, .98, .98, .2, PAINT, 0, 0, -.5); for (const z of [1, -1]) P('rbox', -.86, .72, z * .22, .5, .3, .15, SEAT);
    seg([.7, 1.14, 0], [.58, 1.38, 0], .03, CHROME, 'cyl'); for (const z of [1, -1]) { seg([.58, 1.38, 0], [.55, 1.42, z * .22], .017, CHROME, 'cyl'); seg([.55, 1.42, z * .22], [.36, 1.34, z * .36], .02, BLACK, 'cyl'); seg([.55, 1.42, z * .2], [.62, 1.6, z * .3], .008, CHROME, 'cyl'); P('ball', .62, 1.62, z * .32, .02, .045, .065, CHROME); }
    P('ball', .9, 1.12, 0, .13, .125, .125, CHROME); P('ball', .96, 1.12, 0, .085, .105, .105, LAMP); P('rbox', -1.36, .68, 0, .05, .07, .13, TAIL); seg([-1.12, .85, 0], [-1.12, 1.3, 0], .014, CHROME, 'cyl'); P('ball', -1.12, 1.3, .06, .05, .06, .05, on ? REDL : RED0); P('ball', -1.12, 1.3, -.06, .05, .06, .05, on ? BLU0 : BLU); P('ball', -1.12, 1.2, 0, .04, .02, .1, BLACK);
    pop(); }
  const CGLASS = M('#0c1416', SMOOTH, .05);
  function car(o, s) { const a = o.dist / .33, paint = o.paint; P('car', 0, .3, 0, 1.06, 1.12, 1.62, paint); P('glassS', 0, .3, 0, 1.06, 1.12, 1.66, CGLASS); P('glassR', 0, .3, 0, 1.06, 1.12, 1.66, CGLASS); P('box', 0, .66, 0, 3.1, .022, 1.655, CHROME); for (const z of [1, -1]) { P('rbox', .06, .8, z * .83, .13, .025, .03, CHROME); P('rbox', -.62, 1.0, z * .92, .08, .11, .18, paint); P('ball', -1.6, .63, z * .55, .05, .1, .15, LAMP); P('rbox', 1.6, .62, z * .57, .06, .11, .26, TAIL); wheel(-1, .33, .33, a, z * .72, 5, 1.3); wheel(1, .33, .33, a, z * .72, 5, 1.3); }
    P('rbox', -.68, 1.17, 0, .5, .03, 1.12, CGLASS, 0, 0, .86); P('rbox', .92, 1.17, 0, .5, .03, 1.12, CGLASS, 0, 0, -.84); P('rbox', -1.6, .42, 0, .12, .15, 1.6, CHROME); P('rbox', 1.6, .42, 0, .12, .15, 1.6, CHROME); P('rbox', 0, .32, 0, 1.2, .1, 1.55, BLACK); }

  const MINT = M('#9fcf9a', CLOTH, .8, 0, 0, 3), WOODC = M('#a06a34', WOOD, .75, 0, 0, 1), WOODD = M('#71451f', WOOD, .8, 0, 0, 1), TEAL = M('#17646b', SMOOTH, .3, .3), STONE = M('#cfc3ab', CONCRETE, .75, 0, 0, .7), STONEL = M('#e9dfc9', CONCRETE, .65, 0, 0, .7), PINK = M('#ff8aa4', SMOOTH, .22), VAN = M('#f2ead8', SMOOTH, .18), VOID = M('#050607', SMOOTH, .6), GEM = M('#9fe9ff', SMOOTH, .03, 0, .8), SCREEN = M('#7ff0c4', SMOOTH, .1, 0, 2), PURSE = M('#a3221d', LEATHER, .35, 0, 0, 3), WAFF = M('#c98436', BRICK, .7, 0, 0, 4);
  const cash = (n, r) => { for (let i = 0; i < n; i++) P('box', (i - n / 2) * r + hash(i) * .2, .175 + (i % 2) * .025, 1.1 + hash(i * 3) * .5, .34, .05, .16, MINT, 0, hash(i * 5) * 2); };
  function prop(k) {
    if (k === 'bench') { push(0, .14, .9); for (const x of [-.75, .75]) { P('rbox', x, .22, 0, .07, .44, .5, DARK); P('rbox', x, .68, -.24, .06, .6, .06, DARK, -.15); } for (let i = 0; i < 4; i++) P('rbox', 0, .46, -.18 + i * .13, 1.9, .045, .11, WOODC); for (let i = 0; i < 3; i++) P('rbox', 0, .64 + i * .14, -.26 - i * .02, 1.9, .11, .04, WOODC, -.15); P('rbox', 1.5, .16, .35, .42, .3, .2, PURSE, 0, .4); P('ring', 1.5, .36, .35, .12, .13, .2, PURSE, 0, .4); pop(); }
    if (k === 'atm') { P('rbox', 0, 1.2, .1, 1.15, 2.1, .85, TEAL); P('box', 0, 1.62, .54, .8, .5, .03, SCREEN); P('box', 0, 1.2, .56, .8, .22, .1, STEEL, .5); for (let i = 0; i < 12; i++) P('rbox', -.2 + i % 4 * .12, 1.16 + (i / 4 | 0) * .05, .64, .08, .03, .03, BLACK, .5); P('rbox', 0, 2.42, .16, 1.2, .42, .5, sign('#a3221d', 9, 6)); P('rbox', -.05, .72, .53, .7, .4, .06, VOID, 0, 0, .12); P('rbox', .55, .42, .95, .6, .5, .04, TEAL, -1.2, .5); cash(11, .34); }
    if (k === 'shop') { P('box', 0, 1.55, -.3, 4.4, 2.8, 1.2, STONEL); P('box', 0, 1.32, .31, 3.7, 1.5, .05, pane(3.4, .1)); for (const x of [-1.86, 1.86]) P('box', x, 1.32, .36, .09, 1.6, .12, GOLD); P('box', 0, .54, .4, 3.9, .1, .3, GOLD); P('box', 0, 2.1, .36, 3.8, .08, .12, GOLD); P('rbox', 0, 2.62, .36, 3.3, .6, .16, sign('#4a1015', 8, 5)); P('box', 0, 3.02, .1, 4.6, .16, .7, STONE); for (let i = 0; i < 9; i++) P('slab', -.7 + i * .18, .62 + (i % 2) * .1, .4, .18, .3 + hash(i) * .35, .02, GEM, 0, 0, hash(i) - .5); for (let i = 0; i < 14; i++) P('ball', -1.6 + i * .25, .2, .9 + hash(i) * .7, .05, .05, .05, i % 2 ? GEM : GOLD); }
    if (k === 'truck') { push(0, .0, .9); P('rbox', -.55, 1.5, 0, 3.3, 2.1, 1.7, VAN); P('rbox', 1.55, 1.1, 0, 1.25, 1.35, 1.6, PINK); P('rbox', 1.72, 1.45, 0, .85, .55, 1.63, CGLASS); P('box', -.65, 1.72, .86, 1.6, .8, .03, pane(3.2, .7)); P('box', -.65, 1.28, 1.0, 1.75, .06, .32, STEEL); for (let j = 0; j < 7; j++) P('box', -1.4 + j * .25, 2.24, 1.06, .25, .03, .5, j % 2 ? PINK : VAN, .35); P('rbox', -.55, .82, .0, 3.32, .16, 1.73, PINK); P('rbox', -.55, 2.72, .1, 2.2, .36, .2, sign('#8a2340', 11, 4)); P('cone', -.1, 2.95, -.4, .3, .9, .3, WAFF, PI); J([-.1, 3.5, -.4], .36, PINK); J([-.1, 3.86, -.4], .25, VAN); J([-.1, 4.1, -.4], .08, REDL); for (const x of [-1.4, 1.45]) wheel(x, .38, .38, .3, .75, 5, 1.4); P('rbox', 2.2, .75, 0, .12, .16, 1.6, CHROME); P('ball', 2.18, 1.0, .55, .06, .13, .13, LAMP); pop(); }
    if (k === 'crates') { for (const [a, b, z] of [[-1.3, 0, .1], [-.1, 0, 0], [1.1, 0, .15], [-.7, 1, 0], [.5, 1, .1]]) { push(a, .67 + b * 1.08, z, 0, hash(a + 3) * .16 - .08); P('box', 0, 0, 0, 1, 1, 1, WOODC); for (const q of [-.48, .48]) { P('box', q, 0, .51, .13, 1.06, .06, WOODD); P('box', 0, q, .515, 1.06, .13, .06, WOODD); P('box', .51, q, 0, .06, .13, 1.06, WOODD); } P('box', 0, 0, .51, .11, 1.22, .05, WOODD, 0, 0, .78); pop(); } }
    if (k === 'bank') { P('box', 0, 1.9, -.5, 5.4, 3.5, 1.4, STONE); P('box', 0, .24, .5, 5.7, .22, 1.3, STONEL); P('box', 0, .4, .35, 5.5, .16, 1, STONEL); for (const x of [-2.3, -1.35, 1.35, 2.3]) { P('cyl', x, 1.8, .55, .22, 2.6, .22, STONEL); P('box', x, .55, .55, .56, .14, .56, STONEL); P('box', x, 3.12, .55, .58, .16, .56, STONEL); } P('box', 0, 3.45, .3, 5.6, .52, 1.2, STONEL); P('box', 0, 3.45, .92, 3, .44, .04, sign('#5a1c14', 10, 3.5)); P('slab', 0, 3.72, .3, 5.9, 1.05, 1.2, STONEL); P('star', 0, 4.12, .94, .55, .55, .1, GOLD); P('cyl', 0, 1.55, .2, .95, .1, .95, VOID, PI / 2); P('ring', 0, 1.55, .26, .98, .98, 1.4, STEEL); push(1.02, 1.55, .3, 0, -1.1); P('cyl', .85, 0, 0, .86, .24, .86, STEEL, PI / 2); P('ring', .85, 0, .15, .3, .3, .5, GOLD); for (let i = 0; i < 6; i++) P('cyl', .85 + Math.cos(i) * .7, Math.sin(i * 1.047) * .7, .14, .05, .08, .05, CHROME, PI / 2); pop(); cash(16, .3); } }
  const WALLS = [['#2f6a70', PLASTER], ['#93402f', BRICK], ['#5c6c74', CONCRETE], ['#a8683a', BRICK], ['#5b7750', PLASTER]], AWN = ['#b32f1f', '#d39118', '#1b6d75', '#e8dcc0'], wallM = WALLS.map(([c, l]) => M(c, l, .92, 0, 0, l === BRICK ? .8 : .5)), awnM = AWN.map(c => M(c, CLOTH, .85, 0, 0, 2)), awnW = M('#efe4cd', CLOTH, .85, 0, 0, 2), TRIM = M('#d8cbb2', CONCRETE, .8, 0, 0, 1), DARK = M('#1c2426', METAL, .55, .6, 0, 1), FRAME = M('#efe6d2', WOOD, .55, 0, 0, 1), DOOR = M('#16363c', WOOD, .4, 0, 0, 1), WALK = M('#9b9087', CONCRETE, .85, 0, 0, .45), CURB = M('#a9a196', CONCRETE, .75, 0, 0, .8), POSTM = M('#1b2a2c', METAL, .45, .7, 0, 1), BULB = M('#ffe2a4', SMOOTH, .3, 0, 14), HYD = M('#c23a12', SMOOTH, .35), LEAF = ['#4b5a21', '#5e6424', '#3a4c1f'].map(c => M(c, CLOTH, .8, 0, 0, 2)), BARK = M('#4a3425', WOOD, .9, 0, 0, 2);
  const litM = {}, sigM = {};
  const pane = (lit, v) => litM[lit + ',' + v] || (litM[lit + ',' + v] = M('#0d1417', SMOOTH, .05, 0, 0, 1, -3, lit, v)), sign = (hex, i, e) => sigM[hex + i] || (sigM[hex + i] = M(hex, METAL, .5, .1, 0, 1, i, e));

  /* background people use a dozen parts, not sixty */
  function simple(st, w, mv, up) { const si = mv ? Math.sin(w) * .3 : .06, b = st.b;
    for (const z of [1, -1]) { const f = [si * z, .06 + (mv ? Math.max(0, Math.cos(w) * z) * .12 : 0), z * .11]; seg([0, .86, z * .09], [f[0] * .5 + .04, .46, z * .1], .095 * b, st.pants); seg([f[0] * .5 + .04, .46, z * .1], f, .075 * b, st.pants); P('box', f[0] + .05, .05, f[2], .26, .09, .11, M_SHOE);
      const h = up ? [.1, 1.8, z * .3] : [-si * z * .8 + .05, .92, z * .29]; seg([0, 1.36, z * .2 * b], h, .066 * b, st.top); P('ball', h[0], h[1], h[2], .05, .055, .05, st.skin); }
    P('torso', 0, .84, 0, b * .9, 1.02, b * 1.05, st.top); P('ball', .03, 1.62, 0, .13, .16, .122, st.skin); P('dome', .005, 1.65, 0, .143, .15, .135, st.dark); }
  const face = st => eyes => { eyes(false); P('dome', -.02, .035, 0, .15, .158, .14, st.dark); P('ball', .12, -.085, 0, .012, .01, .04, MOUTH); };
  const oldBystander = up => human(oldS, { lean: .1, hands: up ? [[.05, .98, .26], [.05, .98, -.26]] : [[.12, .76, .15], [.12, .76, -.15]], elbow: [[0, -.2, 1], [0, -.2, -1]] }, face(oldS));
  return { turn, T, GEO, M, P, seg, J, push, pop, base, stack, surf, signT, SIGNS, sign, pane, wallM, awnM, awnW, hash, clamp, mix, smooth, human, rex, rexPose, crook, simple, face, bike, car, wheel, prop, safeAt, oldBystander, styleOf,
    setSink: f => { sink = f; }, begin: () => { base.identity(); stack.length = 0; },
    L: { SMOOTH, ASPHALT, BRICK, CONCRETE, LEATHER, CLOTH, METAL, SKIN, WOOD, PLASTER, RUBBER }, mats: { BLACK, CHROME, STEEL, WHITE, GOLD, GLASS, TRIM, DARK, DOOR, WALK, CURB, POSTM, HYD, LEAF, BARK, LIDM, WOODC, STONEL, CREAM, HELM } };
};
