// Foldfall player maps: the list, one map's page, and the builder. game.js owns the scene and
// the runs; this asks it to show a level or start one. The map format lives in sim.js.
window.FoldMaps = g => {
const { $, T, cam, cv, store, fill, clamp } = g, { C, MAP } = Sim;
const b64 = b => btoa(String.fromCharCode.apply(null, b)), bytes = s => { try { return Array.from(atob(s), c => c.charCodeAt(0)); } catch { return null; } };
const read = s => Sim.readMap(bytes(s)), mk = (tag, text, cls) => { const e = document.createElement(tag); if (text !== undefined) e.textContent = text; if (cls) e.className = cls; return e; };
const time = v => Board.show('climb_time', v), home = () => Board.home.maps;

/* ---------- The list ---------- */
let tab = 'new', asked = 0;
const EMPTY = { new: 'No maps yet. Build the first one.', hot: 'Nobody has climbed a player map yet.', hard: 'A map shows up here once five people have tried it.', mine: 'Nothing here yet. Maps you are building are kept on this device.' };
function open(t) {
  hideAll(); $('maps').hidden = false; tab = t || tab; const n = ++asked, msg = s => { $('mmsg').textContent = s; $('mmsg').hidden = !s; };
  document.querySelectorAll('[data-sort]').forEach(b => b.setAttribute('aria-pressed', b.dataset.sort === tab)); fill($('mlist')); $('mbuild').focus();
  if (tab === 'mine') { const d = drafts(); msg(d.length ? '' : EMPTY.mine); fill($('mlist'), ...d.map(x => row(x.t || 'Untitled map', x.id ? 'Posted' : 'Not posted yet', () => (x.id && home() ? openMap(x.id) : edit(x))))); return; }
  if (!home()) { msg(window.foldfallSteam ? 'Shared maps are not in the desktop game yet. You can still build and climb your own.' : 'Shared maps are not available here. You can still build and climb your own.'); return; }
  msg('Loading maps');
  home().list(tab).then(l => { if (n !== asked) return; msg(l.length ? '' : EMPTY[tab]); fill($('mlist'), ...l.map(m => row(m.t, about(m), () => openMap(m.id)))); }, () => n === asked && msg('The map list did not answer. Try again in a moment.'));
}
const about = m => `By ${m.by}. ${m.n} tried, ${m.k} made it.${m.b ? ` Record ${time(m.b)} by ${m.bb}.` : ''}`;
function row(title, sub, go) { const li = mk('li'), b = mk('button', title); b.append(mk('small', sub)); b.onclick = go; li.append(b); return li; }
const hideAll = () => { for (const k of ['menu', 'card', 'maps', 'mappage', 'editor']) $(k).hidden = true; unwatch(); unwatch = () => {}; };

/* ---------- One map ---------- */
let cur = null, unwatch = () => {};
function openMap(id) {
  hideAll(); $('mappage').hidden = false; cur = null; $('mtname').textContent = 'Loading map'; $('mby').textContent = ''; $('mgo').disabled = $('mrace').disabled = true; $('mrace').hidden = !g.racing().can(); $('mrace').textContent = g.racing().open() ? 'Race on this map' : 'Race a friend here'; $('mreport').disabled = false; $('mreport').textContent = 'Report'; fill($('mrows')); $('mrmsg').hidden = true;
  $('mtweet').hidden = true; $('mreport').hidden = !home() || !home().report;
  if (!home()) { $('mtname').textContent = 'Player maps are not available here'; return; }
  home().get(id).then(r => {
    const m = r && read(r.d); if ($('mappage').hidden) return; if (!m || Sim.mapProblem(m)) throw 0;
    cur = { id, title: r.card.t, by: r.card.by, d: r.d, level: Sim.mapLevel(m) }; $('mtname').textContent = cur.title;
    $('mby').textContent = `${about(r.card)} The flag is ${cur.level.top} m up.${m.wind ? ' Windy.' : ''}${m.birds ? ' Birds.' : ''}`; $('mgo').disabled = $('mrace').disabled = false; $('mgo').focus();
    $('mtweet').hidden = !g.link(id); $('mtweet').href = g.tweet(`Try "${cur.title}", a map in Foldfall.${r.card.b ? ` The record is ${time(r.card.b)}.` : ''}`, g.link(id));
    unwatch = Board.watch(id + '_time', d => { const s = d.error || (d.loading ? 'Loading records' : d.rows.length ? '' : 'No records yet.'); $('mrmsg').textContent = s; $('mrmsg').hidden = !s; g.rows($('mrows'), id + '_time', d.rows); });
  }).catch(() => { $('mtname').textContent = 'This map is not here'; $('mby').textContent = 'It may have been taken down, or the connection dropped.'; });
}
$('mgo').onclick = () => { const m = cur; if (g.racing().open()) g.racing().R.quit(); hideAll(); g.play(m); };
$('mreport').onclick = () => { if (!cur) return; $('mreport').disabled = true; home().report(cur.id).then(() => { $('mreport').textContent = 'Reported, thank you'; }, () => { $('mreport').disabled = false; $('mreport').textContent = 'Did not send. Try again'; }); };
$('mrace').onclick = () => { if (cur) g.race(cur); };
$('mback').onclick = () => open(); $('mclose').onclick = () => { hideAll(); if (g.racing().open()) g.racing().show(); else $('menu').hidden = false; };
$('mtabs').onclick = e => { const b = e.target.closest('[data-sort]'); if (b) open(b.dataset.sort); };

/* ---------- Drafts, kept on this device ---------- */
const drafts = () => (store.get('drafts') || []).filter(x => x && read(x.d));
function saveDraft() {
  draft.d = b64(Sim.packMap(E)); draft.at = Date.now();
  if (draft.d === STARTER) return;
  store.set('drafts', [draft, ...drafts().filter(x => x.n !== draft.n)].slice(0, 40));
}

/* ---------- The builder ----------
   Front and side views are the game's own flat views, so what lines up here lines up in play. */
const NAMES = { slab: 'Ledge', crumble: 'Crumbling', moverx: 'Moving, sideways', moverz: 'Moving, in and out', paper: 'Paper, 2D only', glass: 'Glass, 3D only', wall: 'Wall', flag: 'Flag, the finish' };
const STARTER = b64(Sim.packMap({ e: [{ k: 'slab', x: 0, y: 1.25, z: 0, w: 3, d: 3 }, { k: 'slab', x: 4, y: 2.5, z: 0, w: 2.5, d: 2.5 }, { k: 'slab', x: 8, y: 3.75, z: -9, w: 2.5, d: 2.5 }, { k: 'flag', x: 4, y: 5, z: -9, w: 3, d: 3 }] }));
let E = null, draft = null, sel = -1, view = 'front', undo = [], level = null, marks = [], drag = null, lost = new Set();
const ed = { on: false, look: new T.Vector3(), flat: true, yaw: 0, tall: 14, spin: 0.6, tilt: 0 }; // read by the camera in game.js
const markMat = new T.LineBasicMaterial({ color: '#ffe14d', depthTest: false }), lostMat = new T.LineBasicMaterial({ color: '#d93a2b', depthTest: false });
fill($('ekind'), ...Object.keys(NAMES).map(k => { const o = mk('option', NAMES[k]); o.value = k; return o; }));

function edit(d) {
  if (g.racing().open()) g.racing().R.quit();
  hideAll(); draft = d || { n: Date.now(), t: '', d: STARTER }; E = read(draft.d); undo = []; sel = E.e.length - 1; view = 'front'; ed.on = true; ed.tall = innerWidth < innerHeight ? 18 : 14; ed.spin = 0.6; ed.tilt = 0;
  $('editor').hidden = false; aim(); refresh(); cv.focus();
}
const pick = () => E.e[sel];
function aim() { const p = pick() || { x: 0, y: 2, z: 0 }; ed.look.set(p.x, p.y, p.z); }
// An optimistic flood: anything it can't reach is certainly out of reach, whatever you flip
function reach() {
  const P = level.P.concat(level.walls.map((w, i) => ({ id: 'w' + i, wall: true, x: w.x, y: w.y1, z: w.z, w: w.w, d: w.d }))), by = {}, seen = new Set([0]), todo = [0]; P.forEach(p => { by[p.id] = p; }); // walls can be stood on
  while (todo.length) {
    const p = by[todo.pop()];
    for (const q of P) {
      if (seen.has(q.id)) continue; const disc = C.jump ** 2 - 2 * C.g * (q.y - p.y); if (disc < 0) continue;
      const t = (C.jump + Math.sqrt(disc)) / C.g + C.coyote, W = E.wind ? 4.5 : 0, far = (C.run + 0.3 * W) * t + W * t * t / 2 + 2 * C.foot;
      const gap = a => Math.max(0, Math.abs(p[a] - q[a]) - (Sim.size(p, a) + Sim.size(q, a)) / 2 - (p.axis === a ? p.amp : 0) - (q.axis === a ? q.amp : 0));
      if (Math.min(gap('x'), gap('z')) <= far) { seen.add(q.id); todo.push(q.id); }
    }
  }
  return new Set(P.filter(p => !p.wall && !seen.has(p.id)).map(p => p.src));
}
function refresh() {
  level = Sim.mapLevel(E); g.show(level); lost = reach(); outline(); panel();
}
function outline() {
  for (const m of marks) { m.parent && m.parent.remove(m); m.geometry.dispose(); } marks = [];
  const frame = (p, i, m, grow) => { const h = p.k === 'wall' ? 3.5 : 0.9, o = g.object(i); if (!o) return; const l = new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(p.w + grow, h + grow, p.d + grow)), m); l.position.y = p.k === 'wall' ? h / 2 : -0.4; l.renderOrder = 9; o.add(l); marks.push(l); };
  E.e.forEach((p, i) => { if (lost.has(i)) for (const k of [0.1, 0.18]) frame(p, i, lostMat, k); if (i === sel) for (const k of [0.3, 0.38]) frame(p, i, markMat, k); });
}
const across = () => (view === 'side' ? 'z' : 'x'), into = () => (view === 'side' ? 'x' : 'z'), dim = a => (a === 'x' ? 'w' : 'd');
function panel() {
  const p = pick(), bad = Sim.mapProblem(E); ed.flat = view !== '3d'; ed.yaw = view === 'side' ? 1 : 0;
  document.querySelectorAll('[data-view]').forEach(b => b.setAttribute('aria-pressed', b.dataset.view === view));
  $('ewind').checked = E.wind; $('ebirds').checked = E.birds; $('eundo').disabled = !undo.length; $('eprops').hidden = !p; $('efrom').disabled = !p || p.k === 'wall'; $('edel').disabled = !p; $('eadd').disabled = E.e.length >= MAP.pieces;
  $('ekind').disabled = !p; if (p) { $('ekind').value = p.k; $('vy').textContent = p.y + ' m'; $('va').textContent = -p[into()] + 0 + ' m'; $('vw').textContent = p[dim(across())] + ' m'; $('vd').textContent = p[dim(into())] + ' m'; }
  $('etry').disabled = !!bad;
  $('emsg').textContent = bad || (lost.size ? 'Pieces outlined in red are out of reach. A jump clears about 1.7 m.' : p ? 'Drag a piece to move it. Drag the sky to look around, pinch or scroll to zoom.' : 'Tap a piece to change it.');
}
function change(f) { undo.push(b64(Sim.packMap(E))); if (undo.length > 100) undo.shift(); f(); tidy(); refresh(); saveDraft(); }
const snap = (v, s, a, b) => clamp(Math.round(v / s) * s, a, b);
function tidy() { for (const p of E.e) { p.x = snap(p.x, 0.5, -MAP.xz, MAP.xz); p.z = snap(p.z, 0.5, -MAP.xz, MAP.xz); p.y = snap(p.y, 0.25, 0.25, MAP.up); p.w = snap(p.w, 0.5, 1, MAP.size); p.d = snap(p.d, 0.5, 1, MAP.size); } }
function setView(v) { view = v; ed.spin = 0.6; ed.tilt = 0; aim(); panel(); }
function add() { change(() => { // the next step of a staircase from the picked piece, turning back at the edge
  const p = pick() || { x: 0, y: 0, z: 0, w: 3, d: 3, k: 'slab' }, a = across(), d = view === 'side' ? -1 : 1, q = { k: p.k === 'flag' || p.k === 'wall' ? 'slab' : p.k, x: p.x, y: p.y + 1.25, z: p.z, w: 2.5, d: 2.5 };
  let s = d * (p[dim(a)] / 2 + 2.75); if (Math.abs(p[a] + s) > 14) s = -s; q[a] = p[a] + s; if (q.y > MAP.up) q.y = MAP.up; E.e.push(q); sel = E.e.length - 1; }); aim(); }
const remove = () => { if (pick()) change(() => { E.e.splice(sel, 1); sel = Math.min(sel, E.e.length - 1); }); };
const back = () => { if (!undo.length) return; E = read(undo.pop()); sel = Math.min(sel, E.e.length - 1); refresh(); saveDraft(); };
function nudge(k, n) { if (!pick()) return; change(() => { const p = pick(); if (k === 'y') p.y += n * 0.25; if (k === 'a') p[into()] -= n * 0.5; if (k === 'w') p[dim(across())] += n * 0.5; if (k === 'd') p[dim(into())] += n * 0.5; if (k === 'x') p[across()] += n * 0.5 * (view === 'side' ? -1 : 1); }); }
$('ekind').onchange = () => change(() => { const k = $('ekind').value; if (k === 'flag') E.e.forEach(p => { if (p.k === 'flag') p.k = 'slab'; }); pick().k = k; });
$('editor').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.view) setView(b.dataset.view); if (b.dataset.nudge) nudge(b.dataset.nudge[0], b.dataset.nudge[1] === '+' ? 1 : -1);
});
$('ewind').onchange = () => change(() => { E.wind = $('ewind').checked; }); $('ebirds').onchange = () => change(() => { E.birds = $('ebirds').checked; });
$('eadd').onclick = add; $('edel').onclick = remove; $('eundo').onclick = back;
const leave = () => { ed.on = false; drag = null; hideAll(); };
$('eback').onclick = () => { saveDraft(); leave(); g.menu(); open('mine'); }; $('mbuild').onclick = () => edit();
const test = from => { saveDraft(); leave(); g.play({ id: null, title: draft.t || 'Your map', by: '', d: b64(Sim.packMap(E)), level: Sim.mapLevel(E), test: true, from }); };
$('etry').onclick = () => test(); $('efrom').onclick = () => { const p = pick(); test(level.P.find(q => q.src === E.e.indexOf(p)).id); };

/* ---------- Dragging pieces and the view ---------- */
const ray = new T.Raycaster(), at = new T.Vector2(), v3 = new T.Vector3(), plane = new T.Plane(), fingers = {};
const cast = e => { at.set(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2); ray.setFromCamera(at, cam); };
function under(e) { // pieces under the pointer, nearest first; a near miss counts, for fingertips
  cast(e); const objs = E.e.map((_, i) => g.object(i)), out = [];
  for (const h of ray.intersectObjects(objs.filter(o => o && o.visible), true)) { let o = h.object; while (o && !objs.includes(o)) o = o.parent; const i = objs.indexOf(o); if (i >= 0 && !out.includes(i)) out.push(i); }
  if (out.length) return out;
  let best = 28; E.e.forEach((p, i) => { v3.set(p.x, p.y - 0.3, p.z).project(cam); const d = Math.hypot((v3.x + 1) / 2 * innerWidth - e.clientX, (1 - v3.y) / 2 * innerHeight - e.clientY); if (d < best) { best = d; out[0] = i; } }); return out;
}
const spread = () => { const f = Object.values(fingers); return f.length > 1 ? Math.hypot(f[0].x - f[1].x, f[0].y - f[1].y) : 0; };
cv.addEventListener('pointerdown', e => {
  if (!ed.on) return; fingers[e.pointerId] = { x: e.clientX, y: e.clientY }; try { cv.setPointerCapture(e.pointerId); } catch {}
  if (spread()) { if (drag && drag.moved && drag.i >= 0) refresh(); drag = { pinch: spread(), tall: ed.tall }; return; }
  const hits = under(e), was = sel, i = hits.includes(sel) ? sel : hits.length ? hits[0] : -1;
  drag = { x: e.clientX, y: e.clientY, i, hits, same: i === was, moved: false, look: ed.look.clone(), spin: ed.spin, tilt: ed.tilt };
  if (i >= 0) { const p = E.e[i]; drag.p = Object.assign({}, p); sel = i; plane.setFromNormalAndCoplanarPoint(new T.Vector3(0, 1, 0), v3.set(p.x, p.y, p.z)); cast(e); const q = ray.ray.intersectPlane(plane, new T.Vector3()); drag.off = q ? [p.x - q.x, p.z - q.z] : null; if (i !== was) { outline(); panel(); } }
});
cv.addEventListener('pointermove', e => {
  if (!ed.on || !drag || !fingers[e.pointerId]) return; fingers[e.pointerId] = { x: e.clientX, y: e.clientY };
  if (drag.pinch) { if (spread()) ed.tall = clamp(drag.tall * drag.pinch / spread(), 6, 70); return; }
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y, k = ed.tall / innerHeight, R = Sim.RIGHT[ed.yaw]; if (!drag.moved && Math.hypot(dx, dy) < 6) return; drag.moved = true;
  if (drag.i < 0) { if (ed.flat) ed.look.set(drag.look.x - dx * k * R[0], clamp(drag.look.y + dy * k, 0, MAP.up), drag.look.z - dx * k * R[1]); else { ed.spin = drag.spin - dx / 150; ed.tilt = clamp(drag.tilt + dy / 250, -0.6, 1.2); } return; }
  const p = E.e[drag.i], o = drag.p;
  if (ed.flat) { p.x = o.x + dx * k * R[0]; p.z = o.z + dx * k * R[1]; p.y = o.y - dy * k; } else { cast(e); const q = ray.ray.intersectPlane(plane, v3); if (q && drag.off) { p.x = q.x + drag.off[0]; p.z = q.z + drag.off[1]; } }
  tidy(); const n = g.object(drag.i); if (n) n.position.set(p.x, p.y, p.z); panel();
});
for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, e => {
  delete fingers[e.pointerId]; if (!ed.on || !drag) return; const d = drag; drag = null; if (d.pinch) return;
  if (d.i >= 0 && d.moved) { const p = Object.assign({}, E.e[d.i]); E.e[d.i] = d.p; change(() => { E.e[d.i] = p; }); }
  else if (!d.moved) { if (d.i < 0) sel = -1; else if (d.same && d.hits.length > 1) sel = d.hits[(d.hits.indexOf(d.i) + 1) % d.hits.length]; outline(); panel(); } // tap again to reach the one behind
});
cv.addEventListener('wheel', e => { if (ed.on) ed.tall = clamp(ed.tall * Math.exp(clamp(e.deltaY, -100, 100) * 0.0015), 6, 70); }, { passive: true });
function key(e) { // true when the builder used it
  if (!ed.on || /^(SELECT|INPUT)$/.test(e.target.tagName)) return ed.on; const c = e.code;
  if ((e.ctrlKey || e.metaKey) && c === 'KeyZ') { e.preventDefault(); back(); return true; } if (e.ctrlKey || e.metaKey || e.altKey) return true;
  const on = { ArrowLeft: ['x', -1], ArrowRight: ['x', 1], ArrowUp: ['y', 1], ArrowDown: ['y', -1] }[c]; if (on) { e.preventDefault(); nudge(...on); }
  if (c === 'Delete' || c === 'Backspace') remove(); if (c === 'KeyN') add(); if (c === 'Digit1') setView('front'); if (c === 'Digit2') setView('side'); if (c === 'Digit3') setView('3d');
  return true;
}

/* ---------- Posting: only right after beating it yourself ---------- */
const WHY = { copy: 'Someone already posted this exact map. Change something first.', 'enough maps': 'That is enough maps for today. Try again tomorrow.', 'the game was updated': 'The game was updated since you started. Reload, then beat it once more.', 'too long': 'That run was too long to send. Beat it again a little quicker.' };
function publish(title, proof, m) {
  if (m.d === STARTER) return Promise.reject(new Error('This is the example map. Change it into something of your own first.'));
  if (!home()) return Promise.reject(new Error('Posting works on the Foldfall website. This map is saved on this device.'));
  draft.t = title; saveDraft();
  return home().publish(Object.assign({ title, map: m.d }, proof)).then(r => { draft.id = r.id; draft.t = r.title; saveDraft(); return r; }, e => { throw new Error(e.friendly || WHY[e.why] || 'It did not post. Check your connection and try again.'); });
}
return { open, openMap, ed, key, publish, back: m => (m.test && !m.id ? edit(draft) : openMap(m.id)), draftTitle: () => draft.t };
};
