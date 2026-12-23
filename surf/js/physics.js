// Surfer dynamics on the wave surface.
//
// Solved in the frame that travels with the curl, where the wave is (almost) steady: water rushes
// at the board, up the face and over. Gravity, planing drag and rail side-force act on the board
// relative to that moving water, so trimming, pumping, stalling for the tube and outrunning a
// section all come out of the same few forces instead of being scripted.
import { G, clamp, lerp, smooth, damp, wrap, v3 } from './util.js';
import { U } from './waveprofile.js';

const { dot, cross, norm, len, add } = v3;

export const BOARDS = {
  short: { id: 'short', name: 'Shortboard', blurb: 'Quick rail to rail. Best for airs.', speed: 1.0, turn: 1.0, air: 1.0, stable: 1.0 },
  fish: { id: 'fish', name: 'Twin fish', blurb: 'Fast and loose in small surf.', speed: 1.09, turn: 1.08, air: .95, stable: .95 },
  long: { id: 'long', name: 'Longboard', blurb: 'Steady glide, wide turns.', speed: .96, turn: .74, air: .6, stable: 1.5 },
  gun: { id: 'gun', name: 'Big-wave gun', blurb: 'Holds a line at high speed.', speed: 1.18, turn: .84, air: .8, stable: 1.3 },
};

export class Surfer {
  constructor(field, opts = {}) {
    this.field = field;
    this.board = opts.board || BOARDS.short;
    this.assist = opts.assist ?? 1;
    this.stamina = 1;
    this.reset();
  }

  reset() {
    this.mode = 'paddle';
    this.x = 0; this.u = .60;
    this.vw = [0, 0, 0];         // x in world, y and z in the wave frame
    this.th = -1.2; this.om = 0; // heading in the tangent plane: 0 down the line, +90 deg straight up
    this.balance = 1; this.stoke = 0;
    this.time = 0; this.modeT = 0;
    this.lean = 0; this.crouch = .4; this.slide = 0; this.gload = 1; this.speed = 0; this.rel = [0, 0, 0];
    this.steer = 0; this.pumpPhase = 0; this.pumping = 0; this.stalling = 0;
    this.events = [];
    this.trimY = .5;
    this.dropped = true; this.turn = null; this.lastUp = 0; this.loaded = 0;
    this.barrelT = 0; this.outT = 0; this.barrelDepth = 0; this.inBarrel = 0; this.barrelBest = 0; this.spitT = 0;
    this.foamT = 0; this.caughtT = 0; this.airT = 0; this.maxSpeed = 0; this.dist = 0;
    this.fr = this.field.frame(this.x, this.u);
    this.pos = [this.x, this.fr.p.y, this.fr.p.z];
    this.normal = this.fr.n; this.fwd = [1, 0, 0]; this.contact = true;
  }

  emit(type, data = {}) { this.events.push({ type, t: this.time, ...data }); }

  setMode(m) { this.mode = m; this.modeT = 0; }

  /** input: steer -1..1 (+1 = up the face), pump, stall, trick (held), trickPress (edge) */
  step(dt, input) {
    this.time += dt; this.modeT += dt;
    const W = this.field;
    if (this.mode === 'paddle') return this.stepPaddle(dt, input);
    if (this.mode === 'air') return this.stepAir(dt, input);
    if (this.mode === 'wipe' || this.mode === 'kickout') return this.stepOut(dt);
    this.stepRide(dt, input);
  }

  basis() {
    const fr = this.fr, b = norm(v3.mul(fr.du, -1)), n = fr.n, a = norm(cross(b, n));
    // cross(b, n) points along +x for a wave whose face looks at +z
    if (a[0] < 0) { a[0] *= -1; a[1] *= -1; a[2] *= -1; }
    return { a, b, n };
  }

  stepPaddle(dt, input) {
    const W = this.field, s = W.section(this.x), T = W.stage(this.x, s.H);
    // Paddling to match the wave, lifted by the face as it stands up.
    const uT = lerp(.70, .56, smooth(-7, -1.2, T));
    this.u = damp(this.u, uT, 2.5, dt);
    this.vw[0] = damp(this.vw[0], 1.2, 1, dt);
    this.x += this.vw[0] * dt;
    this.fr = W.frame(this.x, this.u, this.fr);
    this.th = damp(this.th, -1.25, 3, dt);
    this.T = T;
    this.place();
    this.takeoff = T;
    if (input.trickPress && T > -4.2) {
      const q = 1 - Math.min(1, Math.abs(T + 1.45) / 1.6);
      this.popQuality = q;
      this.emit('takeoff', { quality: q, name: T > -.45 ? 'Late drop' : q > .62 ? 'Perfect takeoff' : q > .3 ? 'Clean takeoff' : 'Early takeoff', points: Math.round(40 + 160 * q + (T > -.45 ? 80 : 0)) });
      const k = Math.sqrt(G * s.H);
      this.vw = [W.V * (.72 + .30 * q), -k * .25, k * .3];
      this.balance = T > -.45 ? .55 : .8 + .2 * q;
      this.setMode('ride'); this.popT = 0; this.boost = 1.2 + q;
      this.turn = null;
    } else if (T > .15) this.wipe('Pitched with the lip', 'lip');
  }

  stepRide(dt, input) {
    const W = this.field, bd = this.board;
    this.popT = (this.popT ?? 9) + dt;
    this.fr = W.frame(this.x, this.u, this.fr);
    const { a, b, n } = this.basis(), P = this.fr.p, H = P.H, T = P.T;
    const scale = Math.sqrt(H / 2.5), k = Math.sqrt(G * H);
    this.T = T; this.H = H; this.scale = scale;

    // --- state relative to the curl and to the water
    let vc = [this.vw[0] - W.V, this.vw[1], this.vw[2]];
    vc = add(vc, n, -dot(vc, n));
    const flat = smooth(1.0, 2.2, P.f);
    const q = Math.sqrt(Math.max(W.c * W.c - 2 * G * Math.max(0, P.y), W.c * W.c * .07)) * (1 - .25 * flat);
    const uw = add(v3.mul(b, q), [1, 0, 0], -W.V);
    const rel = v3.sub(vc, uw), rs = len(rel);
    const va = dot(vc, a), vb = dot(vc, b);
    this.va = va; this.vb = vb;

    // --- steering
    const steerIn = clamp(input.steer || 0, -1, 1) * smooth(.15, .6, this.popT); this.inputSteer = steerIn;
    this.steer = damp(this.steer, steerIn, Math.abs(steerIn) > Math.abs(this.steer) ? 9 : 13, dt);
    const slide = input.trick ? 1 : 0;
    const wMax = 3.15 * bd.turn * Math.pow(1 / scale, .55) * lerp(.55, 1, smooth(2, 8 * scale, rs)) * (1 + .38 * slide);
    let om;
    const tubed = (this.inBarrel > .35 || T > .62) && P.h > .3 && T < 6 && Math.abs(this.th) < 1.9, active = Math.abs(this.steer) > .06 && !tubed;
    this.lipLock = Math.max(0, (this.lipLock || 0) - dt);
    if (this.lipLock > 0 && this.th > -.75) {
      // The lip is throwing the board back down: that turn belongs to the wave.
      om = -wMax * 1.5;
      if (this.time - (this.lipT ?? -9) < .4 && this.turn) this.turn.lip = this.turn.dir < 0;
    } else if (active) {
      om = this.steer * wMax;
      this.trimY = clamp(P.fy, .22, .72);
      // Past vertical near the lip the board wants to come back down with the water.
      // The curl also decides how much room there is: cutbacks need open shoulder behind you.
      if (this.steer > 0 && this.th > 0) om *= lerp(1, .06, smooth(.95, 1.35, this.th));
      // near the curl, holding "up" means a high, fast line rather than a dead stop facing the lip
      const top = input.trick ? 1.5 : lerp(1.42, lerp(1.2, .42, clamp(this.assist)), smooth(-1.7, .3, T));
      if (this.steer > 0 && this.th > 0) { om *= lerp(1, .05, smooth(top - .35, top, this.th)); if (this.th > top) om -= (this.th - top) * 5 * clamp(this.assist); }
      if (this.steer < 0 && this.th < 0) om *= lerp(1, .04, smooth(1.15, 1.6, -this.th) * smooth(-2.1, -1.1, T) * (Math.abs(this.th) < 2 ? 1 : 0));
    } else {
      // Hands off: settle into trim at the height where you let go, easing towards the pocket.
      const target = T > .4 ? .40 : lerp(this.trimY, .48, .35);
      if (tubed) { if (Math.abs(this.steer) > .06) this.trimY = clamp(this.trimY + this.steer * dt * 1.15, .02, .93); else this.trimY = damp(this.trimY, target, .35 * this.assist, dt); } else this.trimY = damp(this.trimY, target, .5, dt);
      // Inside the tube the line has to be held: the longer you stay, the more the water moves you.
      if (this.barrelT > .8) {
        const amp = smooth(.8, 6, this.barrelT) * (1.15 - .45 * this.assist) / this.board.stable;
        this.trimY = clamp(this.trimY + dt * amp * 1.5 * (Math.sin(this.time * 1.9) + .8 * Math.sin(this.time * 3.1 + 2)), .04, .9);
      }
      const vbT = clamp((this.trimY - P.fy) * 3.2, -1, 1) * k * .55;
      const relA = Math.max(rel[0] * a[0] + rel[1] * a[1] + rel[2] * a[2], 2.5);
      const want = Math.atan2(vbT - q + (vbT - vb) * .7, relA);
      om = clamp(wrap(want - this.th) * 5.2, -wMax * .95, wMax * .95);
    }
    this.om = damp(this.om, om, 11 / Math.sqrt(scale), dt);
    this.th = wrap(this.th + this.om * dt);

    const e = add(v3.mul(a, Math.cos(this.th)), b, Math.sin(this.th)), l = cross(n, e);
    // --- forces (per unit mass)
    const fl = dot(rel, e), lat = dot(rel, l);
    const g = [0, -G, 0], gt = add(g, n, -dot(g, n));
    let acc = gt.slice();
    const k1 = .030 * (2.5 / H) / (bd.speed * bd.speed), foam = P.foam;
    const stall = (this.stalling = damp(this.stalling, input.stall ? 1 : 0, 8, dt));
    const drag = (.05 + k1 * Math.abs(fl) * (1 + 3.4 * stall + 1.6 * foam)) * fl;
    acc = add(acc, e, -drag);
    // Rails: side-force proportional to slip, up to what the rail can hold.
    const hold = G * lerp(4.4, 1.6, slide) * (1 + .25 * (this.gload - 1)) * lerp(1, .45, foam);
    const sf = clamp(-lat * lerp(5.6, 2.4, slide) * (rs / (7 * scale)), -hold, hold);
    acc = add(acc, l, sf);
    // A good rail turn gives most of that energy back as drive.
    acc = add(acc, e, .72 * Math.abs(sf * lat) / Math.max(rs, 3) * (1 - .5 * slide));
    this.slide = damp(this.slide, clamp(Math.abs(lat) / (3.4 * scale) - .12, 0, 1), 9, dt);
    // Pumping: extension timed with the face. Costs stamina, pays best on the way down.
    this.pumping = damp(this.pumping, input.pump && this.stamina > .02 ? 1 : 0, 10, dt);
    this.stamina = clamp(this.stamina + dt * (input.pump ? -.16 : .11), 0, 1);
    this.pumpPhase += dt * lerp(0, 9.5 / Math.sqrt(scale), this.pumping);
    if (this.pumping > .01) acc = add(acc, e, this.pumping * (2.1 + 1.5 * Math.max(0, Math.sin(this.pumpPhase))) * scale * (fl < 17 * scale ? 1 : 0));
    // Early drive after the pop-up, and the push of trapped air blowing out of the tube.
    this.boost = Math.max(0, (this.boost || 0) - dt);
    if (this.boost > 0) acc = add(acc, a, 3.4 * scale * Math.min(1, this.boost));
    if (this.spitT > 0) { this.spitT -= dt; acc = add(acc, a, 6.5 * scale); }
    // Rubber band: gentle help keeping pace when you are pointing the right way.
    if (this.assist > 0 && !stall) {
      const behind = smooth(.3, 2.4, T) * Math.max(0, Math.cos(this.th)), ahead = smooth(-3.6, -9, T);
      acc = add(acc, a, this.assist * (5.2 * behind - 1.8 * ahead * Math.max(0, va / k)) * scale);
    }

    vc = add(vc, acc, dt);
    // --- move along the surface
    const fr = this.fr, E = dot(fr.dx, fr.dx), F = dot(fr.dx, fr.du), GG = dot(fr.du, fr.du), D = Math.max(1e-6, E * GG - F * F);
    const px = dot(vc, fr.dx), pu = dot(vc, fr.du);
    let dX = (px * GG - pu * F) / D, dU = (pu * E - px * F) / D;
    const sp = len(vc);
    // x in the world also advances with the curl frame
    this.x += (dX + W.V) * dt;
    this.dist += Math.max(0, (dX + W.V) * dt);
    this.u = clamp(this.u + dU * dt, .3, .985);

    const nf = W.frame(this.x, this.u, this._nf ||= {});
    let nv = add(vc, nf.n, -dot(vc, nf.n)); const nl = len(nv) || 1;
    // keep speed through the curve; the lost part is what presses the board into the face
    const press = (dot(vc, nf.n)) / dt;
    nv = v3.mul(nv, lerp(1, sp / nl, .92));
    this.gload = damp(this.gload, clamp((dot([0, G, 0], nf.n) - press) / G, -.5, 4.5), 10, dt);
    this.vw = [nv[0] + W.V, nv[1], nv[2]];
    this.fr = nf; this._nf = fr;
    this.speed = Math.hypot(this.vw[0], this.vw[1], this.vw[2] + W.c);
    this.maxSpeed = Math.max(this.maxSpeed, this.speed);
    this.rel = rel; this.fwd = e;
    this.place();

    // --- posture
    const wantLean = clamp(this.om * rs / G * .30, -1, 1);
    this.lean = damp(this.lean, wantLean, 9, dt);
    const cr = .38 + .30 * Math.abs(this.lean) + .45 * this.inBarrel + .35 * stall + .3 * this.pumping * (0.5 + .5 * Math.sin(this.pumpPhase)) + .12 * clamp(this.gload - 1.3, 0, 1) + .5 * (1 - smooth(.25, .7, this.popT));
    this.crouch = damp(this.crouch, clamp(cr, .08, 1), 9, dt);

    if (P.fy < .46) this.dropped = true;
    this.trackTurn(dt, e, rs, H);
    this.trackBarrel(dt);
    this.checkLimits(dt, input, vb, k);
    this.balance = clamp(this.balance + dt * .22 * bd.stable, 0, 1);
    this.stoke = clamp(this.stoke - dt * .012, 0, 1);
  }

  place() {
    const p = this.fr.p; this.pos = [this.x, p.y, p.z]; this.normal = this.fr.n;
    if (this.mode === 'paddle') { const { a, b } = this.basis(); this.fwd = add(v3.mul(a, Math.cos(this.th)), b, Math.sin(this.th)); }
  }

  checkLimits(dt, input, vb, k) {
    const W = this.field, P = this.fr.p, T = P.T, u = this.u, H = P.H, h = P.h;
    // The top of the wave
    const edge = T < -1.2 ? lerp(U.TIP, .40, smooth(-1.2, -4, T)) : T < .55 ? U.TIP + .015 : lerp(U.TIP + .015, U.CEIL + .015, smooth(.45, .9, T) * smooth(.2, .5, h));
    if (u < edge) {
      const covered = T > .55 && h > .3;
      if (!covered && T > -5 && vb > .15 * k && input.trick) return this.launch(vb, k);
      this.edgeT = (input.steer > .3 && T < -4.2) ? (this.edgeT || 0) + dt : 0;
      if (this.edgeT > .45) { this.emit('kickout', {}); return this.setMode('kickout'); }
      // Lip hit: the board is thrown back down with the water.
      this.u = edge + .002;
      this.fr = W.frame(this.x, this.u, this.fr); this.place();
      const { b } = this.basis(), up = this.vw[0] * b[0] + this.vw[1] * b[1] + this.vw[2] * b[2];
      if (up > 0) {
        this.vw = add(this.vw, b, -up * (covered ? 1.3 : 1.55));
        this.lipLock = Math.max(this.lipLock || 0, .36 * Math.sqrt(this.scale));
        if (up > .16 * k && !covered && this.time - (this.lipT ?? -9) > .5) { this.emit('lip', { power: up / k }); this.lipT = this.time; }
        if (!covered && this.turn && this.turn.dir < 0) this.turn.lip = true;
        if (covered) this.balance -= (.10 + .22 * up / k) * lerp(1.25, .38, clamp(this.assist));
      }
      if (covered && this.balance <= .02) return this.wipe('Sucked up the ceiling', 'lip');
    }
    // The lip landing on you
    if (T > .8 && T < 2.6 && !this.inBarrel) {
      const tip = W.at(this.x, U.TIP, this._tip ||= {});
      const df = this.pos[2] - tip.z, dy = tip.y - this.pos[1];
      if (Math.abs(df) < .16 * H && dy < 1.1 && h > .35) return this.wipe('Axed by the lip', 'lip');
    }
    // Whitewater
    const wet = P.foam * smooth(.8, 2.4, T);
    if (wet > .42) { this.foamT += dt * wet; this.balance -= dt * .62 * wet / this.board.stable; } else this.foamT = Math.max(0, this.foamT - dt * 1.5);
    if (this.balance <= 0) return this.wipe(this.inBarrel ? 'Swallowed by the foam ball' : 'Lost it in the whitewater', 'foam');
    if (T > (h > .45 ? 4.9 : 6.2)) return this.wipe(this.inBarrel ? 'The tube shut down' : 'Caught behind the section', 'foam');
    // Bogged on the flats
    if (this.speed < 2.2 && this.popT > 2) { this.caughtT += dt; if (this.caughtT > 1.6) return this.wipe('Lost all your speed', 'bog'); } else this.caughtT = 0;
    // End of the bank
    if (this.x > W.length + 25) { this.emit('finish', {}); this.setMode('kickout'); }
  }

  // ------------------------------------------------------------------ turns
  trackTurn(dt, e, rs, H) {
    const P = this.fr.p, thr = .85 / Math.sqrt(this.scale), dir = this.om > thr ? 1 : this.om < -thr ? -1 : 0;
    let t = this.turn;
    if (t && dir !== t.dir) {
      t.gap += dt;
      if (t.gap > .13 || dir === -t.dir) { this.scoreTurn(t); t = this.turn = null; }
    }
    if (dir && !t && this.popT > .6) t = this.turn = { dir, ang: 0, t: 0, v: 0, top: 0, low: 1, slide: 0, gap: 0, minT: P.T, th0: this.th, peak: 0, trick: 0, lip: dir < 0 && this.time - (this.lipT ?? -9) < .5 };
    if (t && dir === t.dir) {
      t.gap = 0; t.ang += Math.abs(this.om) * dt; t.t += dt; t.v += rs * dt; t.slide += this.slide * dt; t.peak = Math.max(t.peak, Math.abs(this.om));
      t.top = Math.max(t.top, P.fy); t.low = Math.min(t.low, P.fy); t.T = P.T; t.act = Math.max(t.act || 0, this.inputTrick ? 1 : clamp((this.inputSteer || 0) * t.dir * 1.6)); t.trick = Math.max(t.trick, this.slide > .3 && this.inputTrick ? 1 : 0);
      t.back = Math.max(t.back || 0, Math.abs(wrap(this.th)) > 2 ? 1 : 0);
    }
  }

  scoreTurn(t) {
    const deg = t.ang * 57.3, v = t.v / Math.max(t.t, .01) / (10 * this.scale);
    if (deg < 48 || t.t < .16 || this.inBarrel > .4) return;
    const crit = lerp(1.35, .6, smooth(.6, 6, Math.abs(t.T)));     // closer to the curl is worth more
    let name, base; const free = t.slide / t.t > .42 && t.trick;
    // a top turn only counts after coming down for speed first
    if (t.dir < 0 && t.top > .52) { if (!this.dropped) return; }
    if (t.dir > 0 && t.low < .34) { if (deg < 60) return; this.loaded = clamp(v * deg / 90, 0, 1.4); this.emit('bottomturn', { name: 'Bottom turn', points: Math.round(28 * v * Math.min(1.6, deg / 80)), power: v }); return; }
    // thrown down by the lip without steering: the wave did that, not you
    if (t.dir < 0 && (t.act || 0) < .3) { this.dropped = false; return; }
    if (t.dir < 0) {
      if (deg > 165) { name = t.top > .62 ? 'Roundhouse cutback' : 'Cutback'; base = 170; }
      else if (t.lip || t.top > .83) { name = free ? 'Fins-free snap' : deg > 105 ? 'Vertical snap' : 'Off the lip'; base = free ? 215 : deg > 105 ? 185 : 140; }
      else if (t.top > .52) { name = deg > 100 ? 'Power carve' : 'Top turn'; base = deg > 100 ? 120 : 75; }
      else return;
    } else {
      if (t.back) { name = 'Foam rebound'; base = 130; }
      else return;
    }
    const pts = base * clamp(v, .5, 1.6) * crit * lerp(.8, 1.25, clamp(this.loaded)) * lerp(.85, 1.3, smooth(70, 190, deg));
    this.loaded = 0; this.dropped = t.low < .3;
    this.emit('trick', { name, points: Math.round(pts), power: clamp(v * deg / 130, .3, 1.6) });
  }

  // ------------------------------------------------------------------ barrels
  trackBarrel(dt) {
    const W = this.field, P = this.fr.p, T = P.T;
    let depth = 0;
    if (T > .35 && P.h > .28) {
      const tip = W.at(this.x, U.TIP, this._tip ||= {});
      // Covered when the lip has thrown past the surfer.
      depth = smooth(0, .30, (tip.z - this.pos[2]) / P.H + .02) * smooth(.45, 1.0, T);
    }
    this.inBarrel = damp(this.inBarrel, depth > .5 ? 1 : 0, 8, dt);
    if (depth > .5) {
      if (!this.barrelT) this.emit('barrelStart', {});
      this.barrelT += dt; this.outT = 0; this.barrelDepth = Math.max(this.barrelDepth, T);
      this.stoke = clamp(this.stoke + dt * .16, 0, 1);
    } else if (this.barrelT) {
      this.outT += dt;
      if (this.outT > .28) {
        const t = this.barrelT, d = this.barrelDepth;
        this.barrelT = 0; this.barrelDepth = 0; this.outT = 0; this.barrelBest = Math.max(this.barrelBest, t);
        if (t > .35) {
          const name = t > 5 ? 'Tube of a lifetime' : t > 3 ? 'Deep barrel' : t > 1.5 ? 'Barrel' : 'Cover-up';
          this.emit('trick', { name, points: Math.round(135 * Math.min(t, 8) + 13 * Math.min(t, 8) ** 2 + 90 * Math.max(0, d - 1) * Math.min(1, t)), power: Math.min(1.6, .5 + t * .3), barrel: t, depth: d });
          if (d > 1.6 && t > 1) { this.spitT = .55; this.emit('spit', { power: clamp(d / 3) }); }
        }
      }
    }
  }

  // ------------------------------------------------------------------ airs
  launch(vb, k) {
    const W = this.field, p = this.fr.p;
    this.setMode('air'); this.contact = false; this.airT = 0; this.spin = 0; this.spinV = 0; this.grab = 0; this.apex = p.y;
    const vy = clamp(vb * .74, .42 * k, 1.12 * k) * Math.sqrt(this.board.air);
    const air = 2 * vy / G + .25;
    // Drift forward just enough to come down on the face or the flats in front of it.
    this.vw = [Math.max(this.vw[0], W.V * .92), vy, clamp((.42 * p.H) / air, 1.0, 5)];
    this.pos[1] += .05;
    this.airYaw = Math.atan2(this.fwd[2], this.fwd[0]); // heading seen from above
    this.airUp = this.normal.slice(); this.launchY = p.y; this.turn = null;
    this.emit('launch', { power: vy / k });
  }

  stepAir(dt, input) {
    const W = this.field; this.airT += dt;
    // Hold to tuck: slightly floaty near the top, which is where it feels good.
    const hang = Math.abs(this.vw[1]) < 1.6 ? .74 : 1;
    this.vw[1] -= G * hang * dt;
    this.x += this.vw[0] * dt; this.pos[0] = this.x; this.pos[1] += this.vw[1] * dt; this.pos[2] += this.vw[2] * dt;
    this.apex = Math.max(this.apex, this.pos[1]);
    this.dist += this.vw[0] * dt;
    const st = clamp(input.steer || 0, -1, 1);
    this.spinV = damp(this.spinV, st * 8.4 * this.board.air, Math.abs(st) > .1 ? 7 : 5, dt);
    this.grab = damp(this.grab, input.trick ? 1 : 0, 8, dt); if (input.trick) this.grabT = (this.grabT || 0) + dt;
    this.spin += this.spinV * dt;
    // With no spin input the board eases towards the nearest landing angle.
    const land = Math.atan2(.55, 1);
    let yaw = this.airYaw - this.spin;
    if (Math.abs(st) < .1 && this.assist > 0) { const d = wrap(land - yaw); if (Math.abs(d) < 1.3) this.spin -= d * Math.min(1, dt * 5); yaw = this.airYaw - this.spin; }
    const tilt = this.grab * .35;
    const up = norm(v3.lerp(this.airUp, [0, 1, .25], smooth(0, .4, this.airT)));
    this.airUp = norm(v3.lerp(this.airUp, [-.15 * tilt, 1, .2 + tilt], Math.min(1, dt * 5)));
    let f = [Math.cos(yaw), -.12 * clamp(this.vw[1] * .2, -1, 1) * -1, Math.sin(yaw)];
    f = norm(add(f, up, -dot(f, up)));
    this.fwd = f; this.normal = up;
    this.lean = damp(this.lean, clamp(this.spinV / 8, -1, 1) * .6, 6, dt);
    this.crouch = damp(this.crouch, .55 + .4 * this.grab, 7, dt);
    this.speed = Math.hypot(this.vw[0], this.vw[1], this.vw[2] + W.c);
    // Touch down?
    if (this.vw[1] < 0 && this.airT > .12) {
      const s = W.section(this.x), T = W.stage(this.x, s.H);
      const lo = T > .55 ? U.CEIL : U.CREST - .04;
      const nr = W.nearest(this.x, this.pos[1], this.pos[2], lo, .985), hp = W.at(this.x, nr.u, this._la ||= {});
      const surf = W.heightAt(this.x, this.pos[2], this.pos[1] + .6);
      if (this.pos[1] <= surf.y + .06 || (nr.d < .14 && this.pos[1] < hp.y + .1)) this.land(nr.u, T);
    }
  }

  land(u, T) {
    const W = this.field;
    this.u = clamp(u, U.TIP + .02, .97); this.fr = W.frame(this.x, this.u, this.fr);
    const { a, b, n } = this.basis();
    let vc = [this.vw[0] - W.V, this.vw[1], this.vw[2]];
    const impact = -dot(vc, n); vc = add(vc, n, impact);
    this.th = Math.atan2(dot(this.fwd, b), dot(this.fwd, a));
    const uwq = W.c * .8, rel = [dot(vc, a) + W.V, dot(vc, b) - uwq], flow = Math.atan2(rel[1], rel[0]);
    let off = Math.abs(wrap(this.th - flow));
    const fakie = off > 2.35; if (fakie) off = Math.PI - off;
    const rot = Math.round(Math.abs(this.spin) * 57.3 / 180) * 180, h = this.apex - this.launchY;
    const foam = this.fr.p.foam, tol = lerp(1.0, .72, clamp(impact / 12)) * lerp(.9, 1.15, clamp(this.board.stable - .5)) * (1 + .22 * clamp(this.assist));
    this.contact = true; this.airYaw = 0;
    this.vw = [vc[0] + W.V, vc[1], vc[2]];
    if (off > tol + .25) { this.contact = true; this.emit('badlanding', {}); return this.wipe(rot >= 180 ? 'Under-rotated the landing' : 'Dug a rail on the landing', 'air'); }
    if (T > 1.0 && this.fr.p.h > .4 && T < 3 && this.pos[2] > W.at(this.x, U.TIP, this._tip ||= {}).z - .2 * this.fr.p.H) return this.wipe('Landed under the lip', 'lip');
    this.setMode('ride'); this.popT = 2; this.trimY = clamp(this.fr.p.fy, .3, .6); this.om = 0;
    if (fakie) this.th = wrap(this.th + Math.PI);
    this.balance -= .30 * smooth(.35, 1, off / tol) + .02 * impact * (1 / this.board.stable) + foam * .1;
    const clean = 1 - off / (tol + .25), grabbed = (this.grabT || 0) > .28; this.grabT = 0;
    let name = rot >= 720 ? '720 air' : rot >= 540 ? '540 air' : rot >= 360 ? 'Full-rotation air' : rot >= 180 ? 'Air reverse' : h > .5 * this.H ? 'Huge straight air' : 'Straight air';
    if (this.airT < .42 && rot < 180) { this.emit('trick', { name: 'Lip pop', points: 45, power: .4 }); this.place(); return; }
    if (grabbed) name += ' with a grab';
    const pts = (110 + 150 * h / this.scale + rot * .95 + (grabbed ? 70 : 0)) * lerp(.8, 1.25, clean) * lerp(.9, 1.2, clamp(this.loaded));
    this.emit('trick', { name, points: Math.round(pts), power: clamp(.6 + this.airT * .5, 0, 1.6), air: this.airT, rot });
    this.emit('land', { power: clamp(impact / 8) });
    this.place();
  }

  wipe(reason, kind) {
    if (this.mode === 'wipe') return;
    this.setMode('wipe'); this.wipeReason = reason; this.wipeKind = kind; this.contact = false; this.barrelT = 0; this.inBarrel = 0;
    this.emit('wipeout', { reason, kind });
  }

  stepOut(dt) {
    const W = this.field;
    if (this.mode === 'kickout') {
      // Glide off the back of the wave and settle.
      const s = W.section(this.x);
      this.vw[0] = damp(this.vw[0], 2.5, 1.0, dt); this.x += this.vw[0] * dt;
      this.u = damp(this.u, .20, 1.7, dt);
      this.fr = W.frame(this.x, this.u, this.fr); this.place(); this.om *= .95; this.lean = damp(this.lean, 0, 3, dt); this.crouch = damp(this.crouch, .1, 2, dt);
      this.th = damp(this.th, .5, 2, dt);
      const { a, b } = this.basis(); this.fwd = add(v3.mul(a, Math.cos(this.th)), b, Math.sin(this.th));
      return;
    }
    // Tumbling underwater, dragged shoreward by the whitewater then left behind.
    const drag = Math.exp(-dt * .9), z = this.modeT;
    this.vw[0] = damp(this.vw[0], 0, 1.2, dt);
    this.vw[2] = damp(this.vw[2], -W.c * smooth(.5, 2.2, z), 2.2, dt);
    const depth = -1.0 - 1.1 * Math.min(1, W.H0 / 4);
    this.vw[1] = damp(this.vw[1], (depth * smooth(.05, .9, z) * (1 - smooth(2.6, 4.6, z)) - this.pos[1]) * 2.4, 5, dt);
    this.x += this.vw[0] * dt; this.pos = [this.x, this.pos[1] + this.vw[1] * dt, this.pos[2] + this.vw[2] * dt];
  }
}

/** How the wave should pace itself around this surfer (see WaveField.step). */
export function pace(s, difficulty = .5) {
  if (s.mode !== 'ride' && s.mode !== 'air') return 0;
  const T = s.T ?? -2, wait = smooth(-.2, 2.2, T) * (1 - .75 * smooth(1.2, 5, s.barrelT));
  return smooth(-2.8, -6, T) - wait * lerp(1.15, .55, difficulty);
}
