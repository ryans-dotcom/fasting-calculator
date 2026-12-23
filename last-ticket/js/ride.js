// Base ride: load -> run -> unload cycle, seats, and instanced sub-assemblies.
import { THREE, V } from './util.js';
export class Inst {
  constructor(builder, M, n, parent) { this.g = builder.instance(M, Array.from({ length: n }, () => new THREE.Matrix4())); this.g.children.forEach(c => { c.frustumCulled = false; c.instanceMatrix.setUsage(THREE.DynamicDrawUsage); }); parent.add(this.g); }
  set(i, m) { for (const c of this.g.children) { c.setMatrixAt(i, m); c.instanceMatrix.needsUpdate = true; } }
  tint(i, col) { for (const c of this.g.children) c.setColorAt(i, new THREE.Color(col)); }
}
export class Ride {
  constructor(kind, plot, w, M, r) { this.kind = kind; this.plot = plot; this.w = w; this.M = M; this.r = r; this.pal = w.pal; this.g = new THREE.Group(); this.g.position.set(plot.x, 0, plot.z); this.g.rotation.y = plot.rot; this.seats = []; this.state = 'load'; this.t = -r.r(0, 12); this.dur = 40; this.wait = 9; this.hijack = false; this.arms = 0; this.speed = 0; }
  seat(parent, x, y, z, yaw = 0) { const o = new THREE.Object3D(); o.position.set(x, y, z); o.rotation.y = yaw; parent.add(o); this.seats.push(o); return o; }
  board() { this.state = 'load'; this.t = 0; this.reset?.(); }
  update(dt, aboard) {
    if (this.hijack) return; this.t += dt;
    if (this.state === 'load') { this.motion(0, dt); if (this.t > (aboard ? 3.2 : this.wait)) { this.state = 'run'; this.t = 0; this.begin?.(); } }
    else { const end = this.motion(this.t, dt) || this.t > this.dur; if (end) { this.state = 'load'; this.t = 0; this.finished = true; this.motion(0, 0); } }
  }
}
// envelope that eases in and out over a run
export const env = (t, d, a = 8, b = 8) => { const s = x => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); }; return s(t / a) * s((d - t) / b); };
// skin a list of rings (arrays of Vector3) into a smooth surface
export function loft(rings, cap = true) {
  const p = [], ix = [], n = rings[0].length; rings.forEach(r => r.forEach(v => p.push(v.x, v.y, v.z)));
  for (let i = 0; i < rings.length - 1; i++) for (let j = 0; j < n; j++) { const a = i * n + j, b = i * n + (j + 1) % n; ix.push(a, a + n, b, b, a + n, b + n); }
  if (cap) for (const e of [0, rings.length - 1]) { const c = p.length / 3, m = rings[e].reduce((s, v) => s.add(v), V()).divideScalar(n); p.push(m.x, m.y, m.z); for (let j = 0; j < n; j++) e ? ix.push(c, e * n + (j + 1) % n, e * n + j) : ix.push(c, j, (j + 1) % n); }
  let vol = 0; const at = k => V(p[k * 3], p[k * 3 + 1], p[k * 3 + 2]); // signed volume tells us which way the skin faces
  for (let i = 0; i < ix.length; i += 3) vol += at(ix[i]).dot(at(ix[i + 1]).cross(at(ix[i + 2])));
  if (vol < 0) for (let i = 0; i < ix.length; i += 3) [ix[i + 1], ix[i + 2]] = [ix[i + 2], ix[i + 1]];
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); return g;
}
