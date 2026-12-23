// Maps, gauges and the station-sign interface.
import { LINES, WEST, EAST, ODAIBA } from './network.js';
import { clamp, lerp } from './util.js';
export const $ = id => document.getElementById(id);
const JPF = '"Zen Kaku Gothic New","Hiragino Kaku Gothic ProN","Noto Sans JP",sans-serif';

export function fit(cv) { const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2), w = Math.round(r.width * d), h = Math.round(r.height * d); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } const c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); return [c, r.width, r.height]; }

export class MapView {
  constructor(net) { this.net = net; this.paths = net.links.map(l => { const p = new Path2D(); const J = net.junctions; p.moveTo(J[l.a].x, J[l.a].z); for (let i = 0; i < l.centre.length; i += 4) p.lineTo(...l.centre[i]); p.lineTo(J[l.b].x, J[l.b].z); return p; }); this.land = [WEST, EAST, ODAIBA].map(P => { const p = new Path2D(); P.forEach((q, i) => i ? p.lineTo(...q) : p.moveTo(...q)); p.closePath(); return p; }); }
  draw(c, w, h, g, o) { // o: {x,z,k,labels,rot}
    c.fillStyle = '#23407c'; c.fillRect(0, 0, w, h); c.save(); c.translate(w / 2, h / 2); c.scale(o.k, o.k); if (o.rot) c.rotate(o.rot); c.translate(-o.x, -o.z); c.fillStyle = '#121a3c'; this.land.forEach(p => c.fill(p)); c.lineJoin = c.lineCap = 'round'; const px = 1 / o.k;
    c.fillStyle = '#1c3a37'; for (const p of [[-1815, 470, 165, 190], [-70, -30, 280, 240], [455, -1150, 88, 190], [-75, 1130, 130, 135], [-1215, 375, 215, 120]]) { c.beginPath(); c.ellipse(p[0], p[1], p[2], p[3], 0, 0, 7); c.fill(); }
    this.net.links.forEach((l, i) => { c.strokeStyle = LINES[l.line][2]; c.lineWidth = (o.labels ? 6 : 5) * px; c.setLineDash(l.opt.depth !== undefined ? [9 * px, 9 * px] : []); c.stroke(this.paths[i]); }); c.setLineDash([]);
    if (g.path) { c.strokeStyle = '#fff'; c.lineWidth = 2.6 * px; c.beginPath(); g.path.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke(); }
    const lab = []; for (const S of this.net.stations) { const n = g.riders.get(S.id)?.n || 0, r = (o.labels ? 5 + clamp(S.waiting / 110) * 8 : 4.5) * px; c.beginPath(); c.arc(S.x, S.z, r, 0, 7); c.fillStyle = n ? '#ffd86b' : '#fff'; c.fill(); c.lineWidth = 2 * px; c.strokeStyle = '#121a3c'; c.stroke(); if (S === g.target) { c.strokeStyle = '#ff5a3c'; c.lineWidth = 3.5 * px; c.beginPath(); c.arc(S.x, S.z, r + 6 * px, 0, 7); c.stroke(); } lab.push([S, n, r]); }
    for (const t of g.trains) { c.fillStyle = '#ff8a72'; c.beginPath(); c.arc(t.x, t.z, 3.2 * px, 0, 7); c.fill(); }
    const m = c.getTransform(); c.restore(); const dpr = c.getTransform().a, P = (x, z) => [(m.a * x + m.c * z + m.e) / dpr, (m.b * x + m.d * z + m.f) / dpr]; this.hit = [];
    c.textBaseline = 'middle'; c.textAlign = 'left'; for (const [S, n, r] of lab) { const [x, y] = P(S.x, S.z); this.hit.push([S, x, y]); if (!o.labels && !n && S !== g.target) continue; if (x < -40 || x > w + 40 || y < 0 || y > h) continue; const s = o.labels ? (w < 700 ? 11 : 14) : 13; c.font = `900 ${s}px ${JPF}`; c.lineWidth = 4; c.strokeStyle = 'rgba(12,17,38,.85)'; c.fillStyle = '#fff'; const t = o.labels ? S.jp : (n ? String(n) : ''); const X = x + r * o.k + 5; c.strokeText(t, X, y - (o.labels ? 7 : 0)); c.fillText(t, X, y - (o.labels ? 7 : 0)); if (o.labels) { c.font = `700 ${s - 2 < 11 ? 10 : 12}px ${JPF}`; const q = S.name + (n ? `  ${n}` : ''); c.strokeText(q, X, y + 8); c.fillStyle = n ? '#ffd86b' : '#c9d2f2'; c.fillText(q, X, y + 8); } }
    const [x, y] = P(g.head.x, g.head.z); c.save(); c.translate(x, y); c.rotate(Math.atan2(g.head.tx, -g.head.tz) + (o.rot || 0)); c.fillStyle = '#fff'; c.strokeStyle = '#ff5a3c'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, -13); c.lineTo(9, 9); c.lineTo(0, 4); c.lineTo(-9, 9); c.closePath(); c.stroke(); c.fill(); c.restore();
  }
}
export const ARROW = t => { const a = clamp(-t * 57.3, -75, 75); return `<svg viewBox="0 0 26 26" aria-hidden="true"><g transform="rotate(${a} 13 13)"><path d="M13 2l8 10h-5v12h-6V12H5z" fill="currentColor"/></g></svg>`; };
