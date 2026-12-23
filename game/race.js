// Foldfall races: two devices, one tower, split screen, first to the flag.
// Each device runs its own climb and sends the button presses; the other replays them, so what
// you see of your rival is their real climb. Every message repeats whatever has not been
// confirmed yet, so losing one, or changing how they travel, does no harm.
(function (root) {
const S_ = typeof module !== 'undefined' ? require('./sim.js') : root.Sim;

/* ---------- The rival's climb, replayed as it arrives ---------- */
function Runner(mode, seed, level) { this.all = S_.begin(mode, seed, level); this.b = []; this.i = 0; this.ticks = 0; this.at = 0; this.limit = 0; this.next = null; this.inp = [S_.inputFrom(264)]; this.bad = false; }
Runner.prototype = {
  parse() { // the next whole event, or null if it has not all arrived
    if (this.next || this.i >= this.b.length) return this.next;
    let i = this.i, t = 0, m = 1, c; const b = this.b; do { c = b[i++]; if (c === undefined) return null; if (m > 2097152) { this.bad = true; return null; } t += (c & 127) * m; m *= 128; } while (c & 128);
    const code = b[i++]; if (code === undefined) return null; if (code > 4) { this.bad = true; return null; }
    let x = 0; if (code < 2) { if (i + 1 >= b.length) return null; x = b[i] | b[i + 1] << 8; i += 2; if (code || (x & 31) > 16 || (x >> 5 & 31) > 16 || x > 8191) { this.bad = true; return null; } }
    this.i = i; return (this.next = { at: this.at + t, code, x });
  },
  feed(offset, bytes, sent, ticks) { // bytes from an offset; the sender had `sent` bytes and `ticks` ticks in all
    if (offset <= this.b.length) for (let k = this.b.length - offset; k < bytes.length; k++) this.b.push(bytes[k]);
    if (this.b.length >= sent) this.limit = Math.max(this.limit, ticks);
  },
  get ready() { return Math.max(0, this.limit - this.ticks); },
  run(n) {
    const S = this.all[0];
    while (n > 0 && !S.won && !this.bad) {
      const e = this.parse();
      if (e && e.at <= this.ticks) { this.at = e.at; this.next = null; if (e.code < 2) this.inp[0] = S_.inputFrom(e.x); else S_.act(S, ['flip', 'left', 'right'][e.code - 2]); continue; }
      if (this.ticks >= this.limit) break;
      S_.tick(this.all, this.inp); S.ev.length = 0; this.ticks++; n--;
    }
  },
};
if (typeof module !== 'undefined') { module.exports = { Runner }; return; }

/* ---------- Ways to reach the other device ----------
   Both offer the same thing: send(text) replaces the last message, hear(text) delivers theirs. */
const nap = ms => new Promise(r => setTimeout(r, ms)), oops = t => Object.assign(new Error(t), { friendly: t });
function siteLine(role, code, key, hear) { // the score server as a mailbox, until the two devices talk directly
  const me = Math.random().toString(36).slice(2, 10), L = { send(t) { out = t; if (direct()) { try { dc.send(t); } catch {} } }, close() { off = true; try { pc && pc.close(); } catch {} }, fast: () => direct(), dead: '' };
  let out = '', off = false, pc = null, dc = null, sd = null, theirs = '', heard = 0, last = '', fails = 0, quiet = Date.now();
  const direct = () => !!dc && dc.readyState === 'open', well = () => direct() && Date.now() - heard < 4000;
  function peer() {
    try { if (pc) pc.close(); } catch {} dc = sd = pc = null; if (!root.RTCPeerConnection || /relay/.test(location.hash)) return false;
    try { pc = new RTCPeerConnection({ iceServers: [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }] }); return true; } catch { return false; }
  }
  const wire = c => { c.onopen = () => { dc = c; heard = Date.now(); if (out) c.send(out); }; c.onmessage = e => { heard = Date.now(); if (typeof e.data === 'string') hear(e.data); }; };
  const settled = p => Promise.race([new Promise(r => { if (p.iceGatheringState === 'complete') r(); p.addEventListener('icegatheringstatechange', () => p.iceGatheringState === 'complete' && r()); }), nap(1500)]);
  async function offer(to) { if (!peer()) return; const p = pc; try { wire(p.createDataChannel('foldfall')); await p.setLocalDescription(await p.createOffer()); await settled(p); if (p === pc) sd = { k: Math.random().toString(36).slice(2, 10), to, t: 'offer', s: p.localDescription.sdp }; } catch {} }
  async function answer(o) { if (!peer()) return; const p = pc; try { p.ondatachannel = e => wire(e.channel); await p.setRemoteDescription({ type: 'offer', sdp: o.s }); await p.setLocalDescription(await p.createAnswer()); await settled(p); if (p === pc) sd = { k: o.k, t: 'answer', s: p.localDescription.sdp }; } catch {} }
  function letter(raw) {
    let m; try { m = JSON.parse(raw); } catch { return; } if (!m || typeof m.n !== 'string') return;
    if (role === 'h') { if (m.n !== theirs) { theirs = m.n; offer(m.n); } if (m.sd && m.sd.t === 'answer' && sd && m.sd.k === sd.k && pc && pc.signalingState === 'have-local-offer') pc.setRemoteDescription({ type: 'answer', sdp: m.sd.s }).catch(() => {}); }
    else if (m.sd && m.sd.t === 'offer' && m.sd.to === me && m.sd.k !== last) { last = m.sd.k; answer(m.sd); }
    if (typeof m.p === 'string' && m.p) hear(m.p);
  }
  (async () => {
    let was = '';
    while (!off) {
      if (!well()) {
        try { const r = await Board.home.call({ a: 'race', op: 'poll', code, role, key, m: JSON.stringify({ n: me, sd, p: out }) }); fails = 0; if (off) return; if (r.m && r.m !== was) { was = r.m; quiet = Date.now(); letter(r.m); } }
        catch (e) { if (e.code === 403 || ++fails > 20) { L.dead = 'The race server dropped this room. Start a new one.'; return; } }
        if (Date.now() - quiet > 900000) { L.dead = 'Nobody came. Start a new room when your friend is ready.'; return; }
      }
      await nap(document.hidden ? 1500 : Date.now() - quiet < 20000 ? 650 : 2000);
    }
  })();
  return L;
}
async function openSite(code) {
  try { const r = await Board.home.call({ a: 'race', op: code ? 'join' : 'open', code }); return { role: code ? 'g' : 'h', code: r.code, line: hear => siteLine(code ? 'g' : 'h', r.code, r.key, hear) }; }
  catch (e) { throw oops({ 404: 'There is no race with that code. It may have ended.', 409: 'That race already has two climbers.', 429: 'Too many tries. Wait a minute.' }[e.code] || 'The race server did not answer. Check your connection.'); }
}
async function openPage(code) { // Claude's own live rooms, for the version of this page that lives there
  const room = await Promise.race([root.claude.use('room'), nap(15000)]); if (!room) throw oops('Live races are not open to you on this page. They work for everyone on the Foldfall website.');
  const role = code ? 'g' : 'h'; if (!code) code = Array.from({ length: 5 }, () => 'bcdfghjkmnpqrstvwxyz23456789'[Math.floor(Math.random() * 28)]).join('');
  let r; try { r = await room.join('race-' + code); } catch { throw oops('Live races are not open to you on this page. They work for everyone on the Foldfall website.'); }
  return { role, code, line(hear) {
    let mate = null, was = ''; const L = { send(t) { r.presence({ k: role, m: t, to: mate }).catch(() => {}); }, close() { stop(); r.leave().catch(() => {}); }, fast: () => true, dead: '' };
    const stop = r.onPeers(c => {
      const mine = c.peers.find(p => p.sameTab), other = c.peers.filter(p => !p.sameTab && p.presence.k === (role === 'h' ? 'g' : 'h')); let p = other.find(p => p.peer === mate);
      if (!p) { p = other[0]; if (!p) return; mate = p.peer; }
      if (role === 'g' && p.presence.to && mine && p.presence.to !== mine.peer) { L.dead = 'That race already has two climbers.'; return; }
      if (typeof p.presence.m === 'string' && p.presence.m !== was) { was = p.presence.m; hear(was); }
    }, () => { L.dead = 'The connection closed.'; });
    return L;
  } };
}

/* ---------- The race itself ---------- */
root.FoldRace = g => {
const { $, store } = g, now = () => performance.now(), online = () => !!document.querySelector('meta[name=foldfall-api]'), can = () => !root.foldfallSteam && (online() || !!(root.claude && root.claude.use));
const bin = s => Array.from(atob(s), c => c.charCodeAt(0)), num = v => (Number.isFinite(v) ? v : 0);
let X = null, beat = 0, track = { m: 'climb' }, opening = false; // X: the room we are in
const nameOf = () => (store.get('racename') || (Board.home.name && Board.home.name()) || 'A climber').slice(0, 16), title = t => (t.m === 'map' ? t.t : t.m === 'birds' ? 'Bird season' : 'The climb');
const tell = s => { $('rmsg').textContent = s || ''; $('rmsg').hidden = !s; };

function show() {
  g.hide(); $('race').hidden = false; const host = X && X.role === 'h'; $('rname').value = nameOf() === 'A climber' ? '' : nameOf();
  $('rnew').hidden = !!X || !can(); $('rroom').hidden = !X; if (!can()) tell('Racing works on the Foldfall website.');
  if (X) { $('rcode').textContent = X.code.toUpperCase(); $('rtabs').hidden = $('rgo').hidden = !host; $('rsend').hidden = !host || !online(); $('rhow').hidden = online() || !host; status(); } else { $('ropenroom').focus(); }
}
function status() {
  if (!X || $('race').hidden) return; const host = X.role === 'h', p = X.peer, here = p && !gone();
  document.querySelectorAll('[data-track]').forEach(b => b.setAttribute('aria-pressed', b.dataset.track === track.m));
  $('rtrack').textContent = host || X.got ? `You are racing up: ${title(track)}` : '';
  $('rgo').disabled = !here || p.old || X.want > X.round; $('rgo').textContent = X.want > X.round ? 'Starting' : 'Start the race';
  tell(X.line.dead || (!p ? (host ? 'Waiting for your friend to join.' : 'Looking for your friend.') : p.quit ? `${p.nm} left.` : !here ? `${p.nm} has gone quiet. Waiting.` : p.old ? 'One of you has an older version. Both of you, reload the page.' : host ? `${p.nm} is here.` : `${p.nm} is here and will start the race.`));
}
const gone = () => !X || !X.peer || X.peer.quit || now() - X.peer.at > 12000;
async function enter(code) {
  if (opening) return; opening = true; tell('Connecting'); saveName();
  try { const r = await (online() ? openSite(code) : openPage(code)); if (!$('race').hidden) join(r); else r.line(() => {}).close(); } catch (e) { tell(e.friendly || 'Could not connect. Try again.'); } opening = false;
}
function join(r) {
  X = { role: r.role, code: r.code, round: 0, want: r.role === 'g' ? 1 : 0, peer: null, trackNo: 1, got: 0, best: Infinity, off: 0, run: null }; if (r.role === 'g') track = { m: 'climb' };
  X.line = r.line(hear); beat = setInterval(pulse, 125); show();
}
function quit() { if (!X) return; X.quit = true; const l = X.line; l.send(message()); clearInterval(beat); X = null; setTimeout(() => l.close(), 1500); }

function message() {
  const p = X.peer, host = X.role === 'h', t = now(), r = X.run, o = { v: Sim.VERSION, nm: nameOf(), c: Math.round(t), r: X.round, w: X.want };
  if (p) { o.ec = p.c; o.ed = Math.round(t - p.at); } if (X.quit) o.q = 1;
  if (host) { if (!p || p.got !== X.trackNo) o.tr = Object.assign({ n: X.trackNo }, track); if (r) { o.s = r.seed; o.g = Math.round(r.go); } } else o.got = X.got;
  if (r) {
    const tp = g.tape(), n = tp ? tp.b.length : 0, from = Math.min(r.ack, n); o.o = from; o.b = tp ? btoa(String.fromCharCode.apply(null, tp.b.slice(from, from + 1500))) : ''; o.B = n; o.T = r.ticks(); o.h = r.rival.b.length; o.e = Math.round(t - r.go); if (r.f) o.f = r.f;
  }
  return JSON.stringify(o);
}
let slow = 0;
function pulse() {
  if (!X) return; const r = X.run; if (r || ++slow % 6 === 0) X.line.send(message()); if (slow % 6 === 0 || r) { status(); if (r) judge(); }
  if (X.role === 'h' && X.peer && !gone() && !X.peer.old && X.want > X.round && X.peer.w > X.round && X.peer.got === X.trackNo) {
    X.round++; start(Math.floor(Math.random() * 1e9), now() + Math.min(8000, Math.max(4000, (X.best < 1e5 ? X.best : 1000) * 2 + 3200)));
  }
}
function hear(text) {
  let m; try { m = JSON.parse(text); } catch { return; } if (!X || !m || typeof m !== 'object') return; const t = now(), host = X.role === 'h';
  const p = X.peer = X.peer || { nm: '', c: -1 }; if (num(m.c) < p.c && p.c - num(m.c) < 5000) return; // an older copy, by the slower road
  Object.assign(p, { c: num(m.c), at: t, nm: String(m.nm || '').slice(0, 16) || 'A climber', w: num(m.w), got: num(m.got), old: m.v !== Sim.VERSION, quit: !!m.q });
  if (m.ec) { const trip = t - num(m.ec) - num(m.ed); if (trip >= 0 && trip <= X.best) { X.best = trip; X.off = p.c + trip / 2 - t; } } // the quickest exchange gives the truest clock
  if (p.old) return;
  if (!host && m.tr && m.tr.n !== X.got) { const q = readTrack(m.tr); if (q) { track = q; X.got = m.tr.n; if (X.want <= X.round && !$('race').hidden) X.want = X.round + 1; } }
  if (!host && num(m.r) > X.round && Number.isInteger(m.s) && X.got) { X.round = m.r; start(m.s, Math.max(t, Math.min(t + 9000, num(m.g) - X.off))); }
  const r = X.run;
  if (r && m.r === X.round && typeof m.b === 'string') {
    try { r.rival.feed(num(m.o), bin(m.b), num(m.B), num(m.T)); } catch {} r.ack = Math.max(r.ack, num(m.h)); r.their = Math.max(r.their, num(m.e)); if (m.f > 0) r.theirF = num(m.f);
  }
  status();
}
function readTrack(q) {
  if (q.m === 'climb' || q.m === 'birds') return { m: q.m }; if (q.m !== 'map' || typeof q.d !== 'string' || q.d.length > 700) return null;
  try { const l = Sim.readMap(bin(q.d)); return l && !Sim.mapProblem(l) ? { m: 'map', t: String(q.t || 'Player map').slice(0, 24), d: q.d } : null; } catch { return null; }
}
function start(seed, go) {
  const level = track.m === 'map' ? Sim.mapLevel(Sim.readMap(bin(track.d))) : undefined, rival = new Runner(track.m, seed, level);
  X.run = { seed, go, rival, ack: 0, their: 0, theirF: 0, f: 0, told: false, out: '', lag: 12, ticks: () => g.ticks() };
  $('race').hidden = true; g.start({ mode: track.m, seed, title: title(track), level, d: track.d, rival: rival.all[0], name: X.peer.nm, R });
}
function judge() { // who won, told once each way
  const r = X.run, there = r.theirF && r.rival.all[0].won, out = r.f ? (there ? (r.f <= r.theirF ? 'won' : 'lost') : r.their > r.f || gone() ? 'won' : 'wait') : there ? 'behind' : gone() ? 'alone' : '';
  if (out !== r.out) { r.out = out; g.result(out, X.peer.nm, r.f, there ? r.theirF : 0); }
}
// What game.js needs while a race is on
const R = {
  left: () => (X && X.run ? X.run.go - now() : 0), clock: () => (X && X.run ? Math.max(0, now() - X.run.go) : 0),
  finish() { X.run.f = Math.max(1, Math.round(now() - X.run.go)); X.line.send(message()); judge(); },
  step(dt) { // stay a moment behind what has arrived, so the rival moves smoothly between messages
    const r = X && X.run; if (!r) return; const want = X.line.fast() ? 30 : 130, over = r.rival.ready - want; r.debt = Math.min(900, (r.debt || 0) + dt * 120 * (over > 600 ? 30 : over > 0 ? 1 + over / 120 : r.rival.ready > want / 2 || r.their > 0 && gone() || r.theirF ? 1 : 0.85)); const n = Math.floor(r.debt); r.debt -= n; r.rival.run(n);
  },
  again() { if (!X) return false; X.want = X.round + 1; X.line.send(message()); return !gone(); }, waiting: () => X && X.want > X.round, host: () => X && X.role === 'h', open: () => !!X, gone,
  lobby() { X.run = null; X.want = X.role === 'g' ? X.round + 1 : X.round; show(); }, quit,
};

/* ---------- The lobby ---------- */
function saveName() { const n = $('rname').value.trim().slice(0, 16); store.set('racename', n); }
$('rname').onchange = saveName; $('ropenroom').onclick = () => enter();
$('rjoin').onsubmit = e => { e.preventDefault(); const c = $('rcodein').value.toLowerCase().replace(/[^a-z0-9]/g, ''); if (c.length !== 5) { tell('A race code has five letters and numbers.'); return; } $('rcodein').blur(); enter(c); };
$('rsend').onclick = () => {
  const url = g.site + '?race=' + X.code, text = 'Race me up Foldfall. First to the top wins.', done = () => { $('rsend').textContent = 'Link copied'; setTimeout(() => { $('rsend').textContent = 'Send the link'; }, 2500); }, byHand = () => tell('Send your friend this link: ' + url);
  if (navigator.share && matchMedia('(pointer: coarse)').matches) navigator.share({ text, url }).catch(e => { if (e.name !== 'AbortError') byHand(); });
  else if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, byHand); else byHand();
};
$('rtabs').onclick = e => { const b = e.target.closest('[data-track]'); if (!b) return; if (b.dataset.track === 'map') { g.maps(); return; } pick({ m: b.dataset.track }); };
function pick(t) { track = t; if (X) { X.trackNo++; X.want = X.round; X.run = null; } show(); if (!X && can()) enter(); }
$('rgo').onclick = () => { X.want = X.round + 1; status(); };
$('rback').onclick = () => { quit(); g.menu(); };
addEventListener('pagehide', () => { if (X) { X.quit = true; X.line.send(message()); X.quit = false; } });
return { show, pick: m => pick({ m: 'map', t: m.title, d: m.d }), open: () => !!X, can, R, invite(code) { show(); $('rcodein').value = code.toUpperCase(); if (can()) tell('Your friend is waiting. Press Join.'); } };
};
})(typeof window !== 'undefined' ? window : globalThis);
