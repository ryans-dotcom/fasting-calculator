// Every menu, card and gauge. Reads game state, never changes it: clicks go back through `act`.
import { LEVELS } from './levels.js';
import { asset } from './util.js';
import { RIDERS } from './surfer.js';
import { PAINT } from './board.js';
import { BOARDS } from './physics.js';
import { CAMERA_NAMES } from './cameras.js';
import { verdict } from './rules.js';

const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
const star = (on) => `<svg viewBox="0 0 24 24" class="${on ? 'on' : ''}" aria-hidden="true"><path d="M12 2.6l2.9 6.1 6.6.8-4.9 4.6 1.3 6.7L12 17.5l-5.9 3.3 1.3-6.7L2.500 9.500l6.600-.8z"/></svg>`;
const stars = (n) => `<span class="stars" role="img" aria-label="${n} of 3 stars">${[0, 1, 2].map((i) => star(i < n)).join('')}</span>`;
const f2 = (v) => v.toFixed(2);
const TIPS = ['The tube pays best where it is deepest, but the longer you stay the harder it is to hold.', 'Judges want variety. The fifth snap in a row is worth far less than the first.', 'Drop low before a big turn. Speed from the bottom is what makes the top turn count.', 'The best two waves of your heat count. The last wave of the set is the biggest.', 'Stall in front of a hollow section and let the lip fall past you.', 'Fill the flow bar with good surfing, then slow time down for the hard part.', 'Kick out over the back before the wave closes and you keep the whole score.'];

export class UI {
  constructor(act, save) {
    this.act = act; this.save = save; this.root = $('#ui'); this.shade = $('#shade'); this.name = null; this.dev = 'keys'; this.cache = {};
    this.root.addEventListener('click', (e) => { const b = e.target.closest('[data-act]'); if (!b || b.disabled) return; act(b.dataset.act, b.dataset.arg); });
    this.root.addEventListener('input', (e) => { const i = e.target.closest('[data-set]'); if (i) act('set', { key: i.dataset.set, value: i.type === 'checkbox' ? i.checked : i.type === 'range' ? +i.value : i.value }); });
    this.root.addEventListener('pointerover', (e) => { if (e.pointerType === 'mouse' && e.target.closest('button') && !e.relatedTarget?.closest?.('button')) act('hover'); });
    this.root.addEventListener('keydown', (e) => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d && !/SELECT|INPUT/.test(e.target.tagName)) { e.preventDefault(); this.move(d); } });
    // Nothing focused, as after a click on the sea or when a host page still has the focus: the menu keys start from the main button.
    addEventListener('keydown', (e) => { if (document.activeElement !== document.body || e.repeat || !/^(Enter|Arrow)/.test(e.key)) return; const f = $('[data-first]', this.root); if (!f) return; e.preventDefault(); if (e.key === 'Enter') f.click(); else f.focus({ preventScroll: true }); });
  }
  key(k, flip) { const D = this.dev; return ({ up: D === 'touch' ? `<b>slide ${flip ? 'right' : 'left'}</b>` : D === 'pad' ? `<b>left stick ${flip ? 'right' : 'left'}</b>` : `<kbd>${flip ? 'D' : 'A'}</kbd>`, down: D === 'touch' ? `<b>slide ${flip ? 'left' : 'right'}</b>` : D === 'pad' ? `<b>left stick ${flip ? 'left' : 'right'}</b>` : `<kbd>${flip ? 'A' : 'D'}</kbd>`, pump: D === 'touch' ? '<b>slide up</b>' : D === 'pad' ? '<kbd>RT</kbd>' : '<kbd>W</kbd>', stall: D === 'touch' ? '<b>slide down</b>' : D === 'pad' ? '<kbd>LT</kbd>' : '<kbd>S</kbd>', trick: D === 'touch' ? '<b>Trick</b>' : D === 'pad' ? '<kbd>A</kbd>' : '<kbd>Space</kbd>', flow: D === 'touch' ? '<b>Flow</b>' : D === 'pad' ? '<kbd>X</kbd>' : '<kbd>Shift</kbd>' })[k]; }

  /** keyboard and gamepad focus */
  move(d) { const b = $$('button:not([disabled]),select,input', this.root).filter((x) => x.offsetParent); if (!b.length) return; const i = b.indexOf(document.activeElement); b[(i < 0 ? 0 : i + d + b.length) % b.length].focus(); this.act('hover'); }
  press() { const a = document.activeElement, b = a && this.root.contains(a) ? a : $('[data-first]', this.root); if (b) b.click(); else this.move(0); }

  show(name, d) {
    this.name = name; this.data = d; const h = name && this[`s_${name}`] ? this[`s_${name}`](d || {}) : ''; const y = $('.card,.panel', this.root)?.scrollTop, same = this.last === name; this.root.innerHTML = h; this.last = name;
    if (same) { const s = $('.scr', this.root); if (s) s.style.animation = 'none'; const c = $('.card,.panel', this.root); if (c && y) c.scrollTop = y; }
    this.shade.className = { title: 'title', gear: 'side', wave: 'side', heat: 'side', pause: 'dim', settings: 'dim', credits: 'dim', how: 'dim' }[name] || '';
    const f = $('[data-first]', this.root); if (f && this.dev !== 'touch' && document.hasFocus()) f.focus({ preventScroll: true });
  }
  refocus(sel) { $(sel, this.root)?.focus({ preventScroll: true }); }

  s_title({ def }) { return `<section class="scr title"><p class="now"><b>${def.name}</b>${def.region}<br>${def.size}, ${def.mood.toLowerCase()}</p><h1>Swell</h1><nav><button class="btn" data-act="breaks" data-first type="button">Go surfing</button><button class="link" data-act="gear" type="button">Surfer and board</button><button class="link" data-act="how" type="button">How to surf</button><button class="link" data-act="settings" type="button">Settings</button><button class="link" data-act="credits" type="button">Credits</button></nav></section>`; }

  s_breaks({ sel }) {
    const S = this.save, L = LEVELS[sel], open = S.unlocked(L), done = S.d.stars[L.id] || [], T = S.total;
    return `<section class="scr breaks"><div class="still" style="background-image:url(${asset(`assets/stills/${L.id}.webp`)})"></div><header><button class="link" data-act="title" type="button">Back</button><b>${T} of ${LEVELS.length * 3} stars</b></header><div class="body">
      <ul>${LEVELS.map((l, i) => `<li><button type="button" data-act="pick" data-arg="${i}" aria-pressed="${i === sel}"><b>${l.name}</b><span>${S.unlocked(l) ? stars(S.stars(l.id)) : `Opens at ${l.unlock} stars`}</span></button></li>`).join('')}</ul>
      <article class="card paper"><h2>${L.region}</h2><p class="soft">${L.mood}</p><div class="facts"><div><b>${L.size}</b><span>wave height</span></div><div><b>${L.flip ? 'Right' : 'Left'}</b><span>breaks to the</span></div><div><b>${S.d.best[L.id] ? f2(S.d.best[L.id]) : 'None'}</b><span>best heat</span></div></div><p>${L.blurb}</p>
      <ul class="goals">${L.goals.map((g, i) => `<li class="${done[i] ? 'on' : ''}">${star(done[i])}<span>${g.label}</span></li>`).join('')}</ul>
      <div class="row"><button class="btn" data-act="surf" data-first type="button" ${open ? '' : 'disabled'}>${open ? 'Paddle out' : `Needs ${L.unlock - T} more star${L.unlock - T > 1 ? 's' : ''}`}</button>${open ? '<button class="btn alt" data-act="gear" data-arg="breaks" type="button">Change gear</button>' : '<button class="btn alt" data-act="openall" type="button">Open every break</button>'}</div></article></div></section>`;
  }

  s_gear({ back }) {
    const d = this.save.d, p = (on) => `aria-pressed="${on}"`;
    return `<section class="scr gear"><div class="panel paper"><h2>Surfer and board</h2>
      <div><h3>Surfer</h3><div class="opts">${Object.entries(RIDERS).map(([k, r]) => `<button type="button" data-act="rider" data-arg="${k}" ${p(d.rider === k)}><b>${r.name}</b><span>${r.goofy ? 'Goofy, right foot forward' : 'Regular, left foot forward'}</span></button>`).join('')}</div></div>
      <div><h3>Board</h3><div class="opts">${Object.values(BOARDS).map((b) => `<button type="button" data-act="board" data-arg="${b.id}" ${p(d.board === b.id)}><b>${b.name}</b><span>${b.blurb}</span></button>`).join('')}</div></div>
      <div><h3>Paint</h3><div class="opts paints">${PAINT.map((q, i) => `<button type="button" data-act="paint" data-arg="${i}" ${p(d.paint === i)}><i style="background:linear-gradient(100deg,${q.a} 0 40%,${q.b} 40% 75%,${q.c} 75%)"></i><span>${q.name}</span></button>`).join('')}</div></div>
      <button class="btn" data-act="${back || 'title'}" data-first type="button">Done</button></div></section>`;
  }

  s_load({ def, p = 0, text = '' }) { return `<section class="scr load" style="background-image:url(${asset(`assets/stills/${def.id}.webp`)})"><div><h2>${def.name}</h2><p id="load-text">${text}</p><div class="bar"><u id="load-bar" style="width:${p * 100}%"></u></div><p class="tip">${TIPS[Math.random() * TIPS.length | 0]}</p></div></section>`; }
  progress(p, t) { const b = $('#load-bar') || $('#boot-bar'), x = $('#load-text') || $('#boot-text'); if (b) b.style.width = `${p * 100}%`; if (x) x.textContent = t; }

  s_name({ def }) { return `<section class="scr name"><div><h2>${def.name}</h2><p>${def.region}, ${def.size}. ${def.mood}.</p></div><button class="btn alt skip" data-act="skip" type="button">Skip</button></section>`; }

  boxes(heat) { const c = heat.counting; return `<div class="boxes">${Array.from({ length: heat.n }, (_, i) => `<div class="${c.includes(i) ? 'top' : ''}"><span>Wave ${i + 1}</span><b>${heat.waves[i] ? f2(heat.waves[i].score) : 'Next'}</b></div>`).join('')}<div class="sum"><span>Heat</span><b>${f2(heat.total)}</b></div></div>`; }
  goalList(heat, had) { return `<ul class="goals">${heat.goals().map((g, i) => { const on = g.done || had?.[i], v = { heat: f2(g.value), barrel: `${g.value.toFixed(1)} s`, barrelTotal: `${g.value.toFixed(1)} s`, ride: `${Math.floor(g.value)} s`, speed: `${Math.round(g.value)} km/h`, rot: `${g.value}°` }[g.t] ?? (g.t === 'finish' ? '' : g.value); return `<li class="${on ? 'on' : ''}">${star(on)}<span>${g.label}</span><i>${v}</i></li>`; }).join('')}</ul>`; }

  s_wave({ heat, w, had }) {
    const m = [...w.tricks].sort((a, b) => b.points - a.points).slice(0, 4);
    return `<section class="scr res"><article class="card paper"><div class="score"><b>${f2(w.score)}</b><span>${verdict(w.score)}<br><span class="soft">Wave ${heat.waves.length} of ${heat.n}</span></span></div><p class="why">${w.wiped ? `${w.wiped}. A wipeout costs part of the score.` : w.finished ? 'Ridden all the way to the end of the bank.' : 'Clean kick out. Full score kept.'}</p>
      <ul class="moves">${m.length ? m.map((t) => `<li><span>${t.name}${t.barrel ? `, ${t.barrel.toFixed(1)} s` : ''}</span><i>${t.points}</i></li>`).join('') : '<li><span>No tricks this time. Turn hard at the top of the wave to score.</span></li>'}</ul>${this.boxes(heat)}${this.goalList(heat, had)}
      <div class="row"><button class="btn" data-act="next" data-first type="button">${heat.over ? 'See the result' : `Wave ${heat.waves.length + 1}`}</button><button class="btn alt" data-act="replay" type="button">Watch replay</button></div></article></section>`;
  }

  s_heat({ heat, out, had }) {
    const i = LEVELS.indexOf(heat.def), nx = LEVELS[i + 1], can = nx && this.save.unlocked(nx);
    return `<section class="scr res"><article class="card paper"><div class="score"><b>${f2(heat.total)}</b><span>${out.best ? 'Your best heat here' : 'Heat total'}<br><span class="soft">${heat.def.name}</span></span></div>${this.boxes(heat)}${this.goalList(heat, had)}
      ${out.fresh.length ? `<p class="new">${out.fresh.length} new star${out.fresh.length > 1 ? 's' : ''}.${out.unlocked.map((l) => ` ${l.name} is now open.`).join('')}</p>` : ''}
      ${window.postHighScore ? `<p class="soft">Leaderboard score: ${heat.points}</p>` : ''}
      <div class="row">${can ? `<button class="btn" data-act="go" data-arg="${i + 1}" data-first type="button">${nx.name}</button><button class="btn alt" data-act="again" type="button">Surf again</button>` : '<button class="btn" data-act="again" data-first type="button">Surf again</button>'}<button class="btn alt" data-act="breaks" type="button">All breaks</button></div></article></section>`;
  }

  s_pause() { return `<section class="scr mid"><article class="card paper"><h2>Paused</h2><div class="menu"><button class="link" data-act="resume" data-first type="button">Keep surfing</button><button class="link" data-act="photo" type="button">Photo mode</button><button class="link" data-act="settings" type="button">Settings</button><button class="link" data-act="how" type="button">How to surf</button><button class="link" data-act="restart" type="button">Restart the heat</button><button class="link" data-act="leave" type="button">Leave the water</button></div></article></section>`; }

  s_settings({ s, tier, fs }) {
    const sel = (k, o, v) => `<select id="set-${k}" data-set="${k}">${o.map(([a, b]) => `<option value="${a}" ${a === v ? 'selected' : ''}>${b}</option>`).join('')}</select>`, rg = (k) => `<input id="set-${k}" type="range" min="0" max="1" step=".05" value="${s[k]}" data-set="${k}">`, cb = (k) => `<input id="set-${k}" type="checkbox" data-set="${k}" ${s[k] ? 'checked' : ''}>`, row = (k, t, i, n = '') => `<div class="field"><label for="set-${k}">${t}${n ? `<small>${n}</small>` : ''}</label>${i}</div>`;
    return `<section class="scr mid"><article class="card paper"><h2>Settings</h2>${row('quality', 'Graphics', sel('quality', [['auto', `Auto (${tier})`], ['low', 'Low'], ['medium', 'Medium'], ['high', 'High'], ['ultra', 'Ultra']], s.quality), 'Changes apply the next time a break loads.')}${row('camera', 'Camera', sel('camera', Object.entries(CAMERA_NAMES), s.camera))}${row('master', 'Volume', rg('master'))}${row('sfx', 'Ocean and effects', rg('sfx'))}${row('music', 'Music', rg('music'))}${row('auto', 'Automatic take-off', cb('auto'), 'Pops up for you if you miss the moment.')}${row('shake', 'Camera shake', cb('shake'))}${row('all', 'Every break open', cb('all'), 'Skip the stars and surf anywhere.')}
      <div class="row"><button class="btn" data-act="back" data-first type="button">Done</button>${fs ? '<button class="btn alt" data-act="full" type="button">Full screen</button>' : ''}</div></article></section>`;
  }

  s_how({ flip }) {
    const D = this.dev, k = (a) => `<span>${D === 'keys' && (a === 'up' || a === 'down') ? '<kbd>A</kbd> <kbd>D</kbd>' : this.key(a, flip)}</span>`;
    return `<section class="scr mid"><article class="card paper"><h2>How to surf</h2><div class="keys">${D === 'keys' ? `${k('up')}<span>Carve. Steer towards the wave to climb, away from it to drop. The arrow keys work too.</span>` : `<span><b>${D === 'pad' ? 'Left stick' : 'Left thumb'}</b></span><span>Carve. Steer towards the wave to climb, away from it to drop.</span>`}${k('pump')}<span>Pump for speed, best on the way down</span>${k('stall')}<span>Stall, so the tube can catch up with you</span>${k('trick')}<span>Pop up. Hold through a turn to slide the fins, or hold as you hit the lip to launch</span>${k('flow')}<span>Slow time while the flow bar lasts</span>${D === 'keys' ? '<span><kbd>C</kbd> <kbd>P</kbd></span><span>Change camera, photo mode</span>' : ''}</div>
      <p>Drop to the bottom, turn hard, climb, and turn back down at the lip. In the air, steer to spin and let go to land straight. In the tube, steer gently to hold your height.</p><div class="row"><button class="btn" data-act="back" data-first type="button">Got it</button></div></article></section>`;
  }

  s_credits() { return `<section class="scr mid"><article class="card paper"><h2>Credits</h2><p>Swell was designed and programmed by Claude. The waves, water, boards, wildlife, coastlines, sound and music are generated by code in your browser.</p><p>Built with three.js (MIT). Skies and rock, sand, snow and coral textures from Poly Haven (CC0). Surfer bodies, skin and hair from MakeHuman and its community (CC0). Lettering is Archivo by Omnibus-Type (SIL Open Font License).</p><p class="soft">The breaks and surfers are fictional.</p><div class="row"><button class="btn" data-act="back" data-first type="button">Done</button></div></article></section>`; }

  s_photo() { return `<section class="scr res" style="justify-content:space-between;align-items:flex-end;pointer-events:none"><p style="text-shadow:0 1px 12px rgba(4,24,28,.7);font-weight:600">${this.dev === 'touch' ? 'Drag to look around. Pinch to zoom.' : 'Drag to look around. Scroll to zoom. H hides this bar.'}</p><button class="btn" style="pointer-events:auto" data-act="photoend" data-first type="button">Back</button></section>`; }
  s_replay() { return `<section class="scr res" style="justify-content:flex-end;align-items:flex-end;pointer-events:none"><button class="btn" style="pointer-events:auto" data-act="replayend" data-first type="button">Close replay</button></section>`; }

  // ---------------------------------------------------------------- hud
  set(k, v, f) { if (this.cache[k] !== v) { this.cache[k] = v; f(v); } }
  hud(on) { $('#hud').hidden = !on; if (on) { this.cache = {}; $('#feed').innerHTML = ''; this.ring(null); this.tube(0); this.hint(null); } }
  touch(on) { $('#touch').hidden = !on; document.body.classList.toggle('touching', on); }
  sheet(heat, i) { $('#sheet').innerHTML = Array.from({ length: heat.n }, (_, k) => `<li class="${k === i ? 'now' : ''}"><span>Wave ${k + 1}</span>${heat.waves[k] ? f2(heat.waves[k].score) : k === i ? '<b id="sheet-now">0.00</b>' : '&nbsp;'}</li>`).join('') + (heat.waves.length ? `<li class="sum"><span>Heat</span>${f2(heat.total)}</li>` : ''); }
  goals(list) { this.set('goals', list.map((g) => +g.done).join(), () => { $('#goals').innerHTML = list.map((g) => `<li class="${g.done ? 'on' : ''}">${g.label}</li>`).join(''); }); }
  goalsQuiet(q) { this.set('gq', q, (v) => $('#goals').classList.toggle('quiet', v)); }
  live(score, combo, left) { this.set('score', f2(score), (v) => { $('#live-score').textContent = v; const n = $('#sheet-now'); if (n) n.textContent = v; }); this.set('note', score > 1.5 ? verdict(score) : '', (v) => { $('#live-note').textContent = v; }); this.set('combo', combo > 1 ? combo : 0, (v) => { $('#combo').classList.toggle('on', v > 0); if (v) $('#combo em').textContent = `${v} linked`; }); if (combo > 1) $('#combo u').style.transform = `scaleX(${left.toFixed(3)})`; }
  speed(v) { this.set('kmh', v, () => { $('#speed b').textContent = v; }); }
  flow(v, on) { this.set('flow', Math.round(v * 100), (q) => { $('#flow u').style.transform = `scaleX(${q / 100})`; }); this.set('flowon', on || v > .98, (q) => $('#flow').classList.toggle('full', q)); }
  tube(t) { this.set('tubeon', t > .15, (v) => { $('#tube').hidden = !v; }); if (t > .15) this.set('tube', t.toFixed(1), (v) => { $('#tube b').textContent = v; }); }
  ring(q) { this.set('ringon', !!q, (v) => { $('#ring').hidden = !v; if (v) $('#ring-key').innerHTML = this.key('trick'); }); if (q) { $('#ring .m').setAttribute('r', (34 + 24 * Math.max(-.55, Math.min(1.05, q.r))).toFixed(1)); this.set('ringgo', q.go, (v) => $('#ring').classList.toggle('go', v)); } }
  trick(t) { const F = $('#feed'), d = document.createElement('div'); d.className = t.small ? 'small' : t.repeat ? 'rep' : ''; const b = document.createElement('b'), s = document.createElement('span'); b.textContent = t.name; s.textContent = `${t.points}${t.barrel ? `, ${t.barrel.toFixed(1)} s` : ''}${t.repeat ? ', repeated' : ''}`; d.append(b, s); while (F.children.length > 1) F.firstChild.remove(); F.append(d); setTimeout(() => d.remove(), 1900); }
  hint(h) { this.set('hint', h || '', (v) => { const e = $('#hint'); e.hidden = !v; e.innerHTML = v; }); }
  toast(t) { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(this.tt); this.tt = setTimeout(() => e.classList.remove('on'), 3200); }
  blink(ms = 260) { const b = $('#blink'); b.getAnimations?.().forEach((a) => a.cancel()); b.animate([{ opacity: .9 }, { opacity: 0 }], { duration: ms, easing: 'ease-out' }); }
  bootDone() { const b = $('#boot'); b.classList.add('gone'); setTimeout(() => b.remove(), 800); }
  bootFail(html) { $('#boot .bar').hidden = true; const p = $('#boot-text'); p.className = 'stop'; p.textContent = html; }
}
