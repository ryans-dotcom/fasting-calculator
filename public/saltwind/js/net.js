// Flying with friends. Everyone publishes one small description of themselves; everything else is worked out from those.
// Three carriers share one interface: Claude's rooms (when hosted as an artifact), direct browser links (PeerJS), and tabs of one browser.
const now = () => performance.now() / 1000;
const LET = 'abcdefghjkmnpqrstuvwxyz';
export const newCode = () => Array.from(crypto.getRandomValues(new Uint8Array(4)), (n) => LET[n % LET.length]).join('');
export const cleanCode = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 12);
const str = (s, n) => (typeof s === 'string' ? s.replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e]/g, '').slice(0, n) : '');
const num = (v, d = 0) => (Number.isFinite(v) ? v : d);

/** Nothing from another machine is trusted: check it, trim it, or drop it. */
function tidy(p) {
  if (!p || typeof p !== 'object') return null; const o = { n: str(p.n, 18) || 'Someone', u: str(p.u, 12), l: {}, t: num(p.t), m: null, e: [], g: null, s: null }; const l = p.l || {}; for (const k of ['craft', 'pilot', 'paint', 'smoke']) o.l[k] = str(l[k], 12); if (p.m && Array.isArray(p.m.s) && p.m.s.length === 10 && p.m.s.every((v) => Number.isFinite(v) && Math.abs(v) < 20000)) o.m = { s: p.m.s.slice(), c: Array.isArray(p.m.c) ? p.m.c.slice(0, 5).map((v) => num(v)) : [], g: num(p.m.g) | 0 }; if (Array.isArray(p.e)) o.e = p.e.slice(-8).filter((e) => Array.isArray(e) && Number.isFinite(e[0])).map((e) => [e[0], str(e[1], 10), e[2] ?? null]); if (p.g && typeof p.g === 'object') o.g = { id: num(p.g.id), k: str(p.g.k, 10), v: num(p.g.v) | 0, c: str(p.g.c, 12), at: num(p.g.at), by: str(p.g.by, 60) }; if (p.s && typeof p.s === 'object') o.s = { id: num(p.s.id), n: num(p.s.n), t: num(p.s.t), c: Array.isArray(p.s.c) ? p.s.c.slice(0, 60).filter((q) => Array.isArray(q) && Number.isFinite(q[0]) && Number.isFinite(q[1])) : [], h: num(p.s.h, -1), x: p.s.x && typeof p.s.x === 'object' ? Object.fromEntries(Object.entries(p.s.x).slice(0, 12).map(([k, v]) => [str(k, 60), num(v)])) : {}, d: !!p.s.d }; return o;
}

class RoomCarrier {
  constructor(room) { this.room = room; this.label = 'claude'; this.had = new Map(); }
  static why(e) { return new Error({ not_permitted: 'Rooms are not open to you on this page.', not_granted: 'Rooms are not open to you on this page. Sign in with an account it has been shared with.', revoked: 'You no longer have access to this room.', limit_reached: 'Too many rooms are open. Leave one and try again.' }[e?.code] || 'The room did not answer. Try again in a moment.'); }
  async open(code, on) {
    const enter = () => this.room.join(`saltwind-${code}`);
    try { this.r = await enter().catch((e) => { if (e?.code !== 'upstream_error') throw e; return new Promise((r) => setTimeout(r, 900)).then(enter); }); } catch (e) {
      // Where separate rooms are not on offer, share the page's one room and keep to the pilots showing the same code.
      if (!['not_permitted', 'limit_reached', 'upstream_error'].includes(e?.code)) throw RoomCarrier.why(e); this.r = this.room; this.tag = code;
      const t = Date.now(); while (!this.r.connected() && Date.now() - t < 6000) await new Promise((r) => setTimeout(r, 200)); if (!this.r.connected()) throw RoomCarrier.why(e);
    }
    // A pilot who has not changed arrives again as the very same object: old news, so not told twice.
    const mine = (p) => !p.sameTab && p.kind !== 'agent' && (!this.tag || p.presence.r === this.tag);
    const put = (list) => { for (const p of list || []) { if (!mine(p) || this.had.get(p.peer) === p.presence) continue; this.had.set(p.peer, p.presence); on.state(p.peer, p.presence); } };
    const lost = (e) => { if (!this.shut) on.link(false, RoomCarrier.why(e).message); };
    this.off = this.r.onPeers((c) => { const live = new Set(c.peers.filter(mine).map((p) => p.peer)); for (const k of [...this.had.keys()]) if (!live.has(k)) this.had.delete(k); on.only(live); put(c.peers); }, lost); this.conn = this.r.onConnection((ok) => on.link(ok)); put(this.r.peers());
  }
  send(p) { this.sent = p; this.r?.presence(this.tag ? { ...p, r: this.tag } : p).catch(() => { /* sent again shortly */ }); }
  close() {
    this.shut = true; this.off?.(); this.conn?.(); const r = this.r; this.r = null; if (!r) return;
    if (this.tag) r.presence(Object.fromEntries([...Object.keys(this.sent || {}), 'r'].map((k) => [k, null]))).catch(() => {}); else r.leave().catch(() => {});
  }
}

/** One player hosts; the others connect to them; the host passes everything round. */
class PeerCarrier {
  constructor() { this.label = 'direct'; this.conns = new Map(); this.all = new Map(); }
  static async lib() { if (window.Peer) return window.Peer; await new Promise((ok, no) => { const s = document.createElement('script'); s.src = new URL('../vendor/peerjs.min.js', import.meta.url).href; s.onload = ok; s.onerror = () => no(new Error('Could not load the connection library.')); document.head.append(s); }); return window.Peer; }
  async open(code, on, hosting) {
    const Peer = await PeerCarrier.lib(), id = `saltwind-isles-${code}`; this.on = on; this.host = hosting; await new Promise((ok, no) => {
      const p = (this.p = hosting ? new Peer(id) : new Peer()); const late = setTimeout(() => no(new Error('No answer. Check the code and your connection.')), 14000); const good = () => { clearTimeout(late); ok(); }; p.on('error', (e) => { clearTimeout(late); if (e.type === 'peer-unavailable') no(new Error('Nobody is hosting that code right now.')); else if (e.type === 'unavailable-id') no(new Error('That code is taken. Try another.')); else no(new Error('The connection service did not answer.')); });
      p.on('open', () => { if (hosting) { good(); p.on('connection', (c) => this.greet(c)); } else { const c = (this.up = p.connect(id, { reliable: false, serialization: 'json' })); c.on('open', good); c.on('data', (d) => { if (!d || typeof d !== 'object') return; if (d.gone) return on.gone(str(d.gone, 60)); if (d.id && d.id !== p.id) on.state(str(d.id, 60), d.p); }); c.on('close', () => on.link?.(false, 'The host has gone home.')); } }); p.on('disconnected', () => { if (!p.destroyed) try { p.reconnect(); } catch { /* links already made keep working */ } });
    });
  }
  greet(c) { if (this.conns.size >= 11) { c.on('open', () => c.close()); return; } c.on('open', () => { this.conns.set(c.peer, c); for (const [id, p] of this.all) c.send({ id, p }); }); c.on('data', (d) => { if (!d || !d.p) return; this.all.set(c.peer, d.p); this.on.state(c.peer, d.p); for (const [k, q] of this.conns) if (k !== c.peer && q.open) q.send({ id: c.peer, p: d.p }); }); const bye = () => { if (!this.conns.delete(c.peer)) return; this.all.delete(c.peer); this.on.gone(c.peer); for (const q of this.conns.values()) if (q.open) q.send({ gone: c.peer }); }; c.on('close', bye); c.on('error', bye); }
  send(p) { if (this.host) { this.all.set('host', p); for (const c of this.conns.values()) if (c.open && !(c.dataChannel?.bufferedAmount > 60000)) c.send({ id: 'host', p }); } else if (this.up?.open && !(this.up.dataChannel?.bufferedAmount > 60000)) this.up.send({ p }); }
  close() { this.p?.destroy(); this.conns.clear(); this.all.clear(); }
}

class TabCarrier {
  constructor() { this.label = 'tabs'; this.id = Math.random().toString(36).slice(2); }
  async open(code, on) { this.b = new BroadcastChannel('saltwind-' + code); this.b.onmessage = ({ data: d }) => { if (d.bye) on.gone(d.id); else on.state(d.id, d.p); }; }
  send(p) { this.b?.postMessage({ id: this.id, p }); } close() { this.b?.postMessage({ id: this.id, bye: 1 }); this.b?.close(); }
}

export class Net {
  constructor() { this.peers = new Map(); this.me = { n: '', u: Math.random().toString(36).slice(2, 10), l: {}, t: 0, m: null, e: [], g: null, s: null }; this.code = null; this.acc = 0; this.n = 0; this.onChange = null; this.onEvent = null; this.state = 'off'; this.how = null; }
  /** Which way can this page reach other people? */
  async carrier() { if (new URLSearchParams(location.search).has('tabs')) return new TabCarrier(); if (window.claude?.use) { const room = await Promise.race([window.claude.use('room').catch(() => null), new Promise((r) => setTimeout(r, 20000))]); if (room) return new RoomCarrier(room); throw new Error('Live rooms are not available here. Sign in to Claude with an account this page has been shared with, then try again.'); } return new PeerCarrier(); }
  async join(code, hosting) {
    await this.leave(); this.state = 'joining'; const c = await this.carrier().catch((e) => { this.state = 'off'; throw e; }); this.peers.clear(); const on = { state: (id, p) => this.take(id, p), gone: (id) => this.drop(id), only: (live) => { for (const id of [...this.peers.keys()]) if (!live.has(id)) this.drop(id); }, link: (ok, why) => { this.linked = ok; if (!ok && why) { this.leave(); this.onLost?.(why); } } }; try { await c.open(code, on, hosting); } catch (e) { c.close(); this.state = 'off'; throw e instanceof Error ? e : new Error('Could not join.'); } this.c = c; this.code = code; this.state = 'on'; this.how = c.label; this.hosting = hosting; this.flush(); this.onChange?.(); return this;
  }
  async leave() { if (!this.c) return; this.c.close(); this.c = null; this.code = null; this.state = 'off'; this.me.g = this.me.s = null; for (const id of [...this.peers.keys()]) this.drop(id, true); this.onChange?.(); }
  get on() { return this.state === 'on'; }
  take(id, raw) {
    const p = tidy(raw); if (!p) return; let q = this.peers.get(id); const fresh = !q; if (!q) { q = { id, off: Infinity, seq: null, seen: 0 }; this.peers.set(id, q); } const t = now(), d = t - p.t; if (d < q.off || Math.abs(d - q.off) > 5) q.off = d; else q.off += (d - q.off) * 0.002; q.was = q.data; q.data = p; q.seen = t; q.name = p.n; if (p.m) q.onMotion?.(p.t, p.m); if (q.seq === null) q.seq = p.e.length ? p.e[p.e.length - 1][0] : 0; else for (const e of p.e) if (e[0] > q.seq) { q.seq = e[0]; this.onEvent?.(q, e[1], e[2]); } if (fresh) { this.onJoin?.(q); this.onChange?.(); }
  }
  drop(id, quiet) { const q = this.peers.get(id); if (!q) return; this.peers.delete(id); this.onLeave?.(q, quiet); if (!quiet) this.onChange?.(); }
  event(k, d = null) { this.me.e.push([++this.n + (this.base ||= Math.floor(Date.now() / 1000) % 1e6 * 100), k, d]); if (this.me.e.length > 8) this.me.e.shift(); this.flush(); }
  flush() { if (!this.c) return; this.me.t = Math.round(now() * 1000) / 1000; this.c.send(this.me); this.acc = 0; }
  update(dt, motion) { if (!this.c) return; this.acc += dt; if (this.acc < 0.075) return; this.me.m = motion || null; this.flush(); const t = now(); for (const [id, q] of this.peers) if (t - q.seen > 12) this.drop(id); }
  /** A peer's clock, seen from here, with a little delay so there is always a next state to glide towards. */
  time(q) { return now() - q.off - 0.17; }
}
/** net-solo.js, which takes this file's place on sealed-in sites, says true. */
export const SOLO = false;
export { now };
