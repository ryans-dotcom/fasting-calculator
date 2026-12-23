// Foldfall: level and physics. No drawing in here, so tools/check.js can run it in Node.
(function (root) {
  const VERSION = '4106e625'; // tools/check.js keeps this honest: replays only match the same rules
  // Browsers disagree in the last digit of Math.sin, cos and hypot. The server replays every
  // run, so these use only + - * / and sqrt, which are identical everywhere.
  const PI2 = Math.PI / 2;
  function sin(x) {
    const k = Math.floor(x / PI2 + 0.5), r = x - k * PI2, q = r * r, m = ((k % 4) + 4) % 4;
    const v = m % 2 ? 1 - q / 2 * (1 - q / 12 * (1 - q / 30 * (1 - q / 56 * (1 - q / 90 * (1 - q / 132)))))
      : r * (1 - q / 6 * (1 - q / 20 * (1 - q / 42 * (1 - q / 72 * (1 - q / 110)))));
    return m > 1 ? -v : v;
  }
  const cos = x => sin(x + PI2), hypot = (a, b) => Math.sqrt(a * a + b * b);
  const C = {
    dt: 1 / 120, g: 26, jump: 9.4, walk: 4.2, run: 7, groundAcc: 42, airAcc: 12,
    half: 0.3, foot: 0.2, tall: 1.2, coyote: 0.09, buffer: 0.12,
    crumble: 0.75, regrow: 3.5, splat: 5.5, windFrom: 10.5, birdsFrom: 25,
    rope: 4.6, yeet: 13.6, side: 4.2, pull: 0.32,
  };

  /* ---------- Level ----------
     Each step goes about 1.3 m up and a jump clears 1.7 m, so no step can be skipped.
     How a step must be crossed:
       '3'  jump in 3D
       'F'  flatten facing north: depth on z vanishes, so a 9 m hole in z is nothing
       'S'  flatten facing east: depth on x vanishes
       '3F','F3','3S','S3'  start in one dimension, flip in mid-air, land in the other
     Slab types: slab, crumble, mover, paper (solid in 2D only), glass (solid in 3D only). */
  function buildLevel(duo) {
    const P = [], walls = [], path = [], zones = [];
    let cur, zone = -1;
    const put = (type, x, y, z, w, d, o) => {
      const p = Object.assign({ id: P.length, type, x, y, z, w, d, zone: Math.max(0, zone) }, o);
      P.push(p); return p;
    };
    const zoneAt = (name, note) => { zone++; zones.push({ name, note, y: cur.y, id: cur.id });
      // two players: a ledge no jump can reach. One has to throw the other.
      if (duo && zone > 0) go('Y', put('slab', cur.x - (Math.sign(cur.x) || 1) * (1 + (4.4 + cur.w) / 2), cur.y + 2.8, cur.z, 4.4, 4.4, { gate: true }));
    };
    const go = (kind, p) => { path.push({ from: cur.id, to: p.id, kind }); p.main = true; cur = p; return p; };
    // gap = signed empty space between edges, shift = change along the other axis
    const alongX = (kind, gap, dy, w, d, shift, type, o) => go(kind, put(type || 'slab',
      cur.x + Math.sign(gap) * (Math.abs(gap) + (w + cur.w) / 2), cur.y + dy, cur.z + (shift || 0), w, d, o));
    const alongZ = (kind, gap, dy, w, d, shift, type, o) => go(kind, put(type || 'slab',
      cur.x + (shift || 0), cur.y + dy, cur.z + Math.sign(gap) * (Math.abs(gap) + (d + cur.d) / 2), w, d, o));
    // a dead end, placed from the current slab
    const lie = (dx, dy, dz, w, d, type, o) => put(type || 'slab', cur.x + dx, cur.y + dy, cur.z + dz, w, d, Object.assign({ lie: true }, o));
    // a wall that is far away in 3D but stands in your way once the world is flat
    const wall = (dx, dz, w, d, up) => walls.push({ x: cur.x + dx, z: cur.z + dz, w, d, y0: cur.y - 1, y1: cur.y + (up || 3.4) });

    cur = put('slab', 0, 0, 0, 60, 60, { base: true });
    zoneAt('The doorstep', 'Some gaps are too deep to jump. Flatten the world and depth stops existing.');
    go('3', put('slab', 0, 1.2, 0, 3.4, 3.4));
    alongX('3', 1.4, 1.2, 2.8, 2.8);
    alongZ('3', -1.6, 1.2, 2.8, 2.6);
    alongX('F', 1.3, 1.2, 2.8, 2.6, 10);
    alongX('3', -2, 1.3, 2.4, 2.4);
    alongZ('S', -1.5, 1.3, 2.4, 2.6, -10);
    lie(-4, 1.2, 0, 1.8, 1.8); lie(-7.5, 2.4, 0.4, 1.6, 1.6);
    alongZ('3', -2.2, 1.3, 2.2, 2.2);
    alongX('F', 1.8, 1.3, 2.4, 2.2, 9);
    alongX('3', 1.8, 1.0, 4.4, 4.4);

    zoneAt('Gust gallery', 'Wind shoves you when you jump or sprint. Watch the arrow and wait for a lull.');
    alongZ('3', -2.4, 1.3, 2.2, 2.2);
    alongX('F', -2, 1.3, 2.2, 2.2, 9.5);
    alongX('3', -1.8, 1.2, 8, 1.9); wall(0, -7, 1.3, 2);
    lie(-2.8, 1.3, 3.6, 1.8, 1.8); lie(-2.8, 2.6, 7, 1.6, 1.6);
    alongZ('S', -2.2, 1.3, 2, 2.2, 10);
    alongZ('3', -2.4, 1.3, 1.9, 1.9);
    alongX('F', -2.4, 1.3, 2, 2, 9);
    lie(0, 1.3, 4, 1.8, 1.8); lie(3.6, 2.5, 4, 1.6, 1.6);
    alongZ('S', -1.9, 1.3, 2, 2, -9);
    alongX('3', 2.4, 1.3, 1.8, 1.8);
    alongX('F', 2.2, 1.3, 2, 2, 9);
    alongZ('3', -2, 1.1, 4, 4);

    zoneAt('The rookery', 'Birds hunt flat things. They only see you in 2D.');
    alongX('F', -2.6, 1.3, 2, 2, -9);
    alongX('3', -2, 1.2, 1.9, 1.9, 0, 'crumble');
    alongX('3', -2, 1.2, 2, 2);
    alongZ('S', 2.6, 1.3, 1.8, 2, 10);
    lie(-3.8, 1.3, 0, 1.7, 1.7, 'crumble'); lie(-7.2, 2.6, 0, 1.6, 1.6);
    alongZ('3', 3.4, 1.0, 1.9, 1.9, 0, 'mover', { axis: 'z', amp: 1.3, period: 5 });
    alongZ('3', 3.2, 1.2, 2, 2);
    alongX('F', -2.4, 1.3, 1.8, 1.8, -10);
    alongZ('S', -2.4, 1.3, 7.6, 1.7, 9); wall(8, 0, 2, 1.2);
    alongX('3', -2.4, 1.3, 1.7, 1.7, 0, 'crumble');
    alongX('F', -2.2, 1.3, 1.9, 1.9, 9);
    alongX('3', -1.8, 1.1, 3.6, 3.6);

    zoneAt('Paper and glass', 'White paper only holds you in 2D. Blue glass only holds you in 3D.');
    alongX('F', 2.4, 1.3, 2, 2, -9, 'paper');
    alongX('F', 2.4, 1.3, 1.9, 2, 8, 'paper');
    alongX('F', 2.3, 1.3, 2, 2, -9);
    alongZ('3', 2.4, 1.3, 1.9, 1.9, 0, 'glass');
    alongX('3', -2.4, 1.3, 1.9, 1.9, 0, 'glass');
    lie(0, 1.3, 3.9, 1.7, 1.7, 'glass'); lie(-3.6, 1.3, 3.9, 1.6, 1.6, 'paper');
    alongX('3', -2.4, 1.3, 2, 2);
    alongZ('S', 2.6, 1.3, 1.9, 1.9, -9, 'paper');
    alongZ('S', 2.4, 1.3, 1.9, 1.9, 9);
    // first flip in mid-air: glass into paper
    alongX('3', 2.4, 1.2, 2.2, 2.2, 0, 'glass');
    alongX('3F', 2, 1.1, 2.4, 2.2, -9, 'paper');
    alongX('F3', -2, 1.1, 2.4, 2.4, 0, 'glass');
    alongX('3', -1.8, 1.1, 3.4, 3.4);

    zoneAt('Both at once', 'Leave the ground in one dimension and land in the other.');
    alongZ('3', -2.6, 1.3, 1.8, 1.8, 0, 'glass');
    alongZ('3S', -2.2, 1.2, 2, 2, 9, 'paper');
    alongZ('S3', -2.2, 1.2, 2, 2, 0, 'glass');
    alongX('3F', -2.2, 1.2, 2, 2, 9, 'paper');
    alongX('F', -2.6, 1.3, 1.7, 1.7, 9);
    alongZ('3', -3.4, 1.0, 1.8, 1.8, 0, 'mover', { axis: 'x', amp: 1.2, period: 5.5 });
    alongZ('S', -2.4, 1.2, 1.8, 1.8, 9.5);
    lie(3.7, 1.3, 0, 1.6, 1.6); lie(7.2, 2.6, 0, 1.6, 1.6, 'crumble');
    alongX('3', -2.6, 1.3, 1.6, 1.6, 0, 'crumble');
    alongX('3', -2.4, 1.3, 1.7, 1.7);
    alongX('F', -2.8, 1.3, 1.7, 1.7, 9);
    alongZ('S', -2.4, 1.1, 3, 3, 9);

    zoneAt('The last page', 'Everything, on ledges the size of a doormat.');
    alongX('F', 2.9, 1.3, 1.5, 1.5, -9);
    alongZ('S', 2.8, 1.3, 1.5, 1.5, -10);
    alongZ('3', 2.9, 1.3, 1.5, 1.5, 0, 'glass');
    alongX('3F', 2.5, 1.2, 1.7, 1.7, -9, 'paper');
    alongX('F3', 2.5, 1.2, 1.7, 1.7, 0, 'glass');
    alongZ('3S', 2.5, 1.2, 1.7, 1.7, -9, 'paper');
    alongZ('S', 2.6, 1.3, 1.5, 1.5, -9);
    lie(-3.8, 1.3, 0, 1.5, 1.5); lie(0, 1.3, 3.8, 1.5, 1.5, 'glass');
    alongX('3', 2.8, 1.3, 1.5, 1.5, 0, 'crumble');
    alongX('3', 2.8, 1.3, 1.5, 1.5);
    alongX('F', -2.9, 1.3, 1.4, 1.4, -9);
    alongZ('S', -2.8, 1.3, 1.4, 1.4, 9);
    alongX('F', -2.9, 1.3, 4, 4, 9, 'slab', { summit: true });
    return { P, walls, path, zones, top: cur.y };
  }
  const solo = buildLevel(false), pair = buildLevel(true);
  let L = solo;
  const use = w => (api.L = L = w && typeof w === 'object' ? w : w ? pair : solo);

  /* ---------- Player maps ----------
     A map is { wind, birds, e: [{ k, x, y, z, w, d }] }, on a grid of half metres (quarters for
     height), stored as two bytes plus six per piece. Reordering KINDS would break posted maps. */
  const KINDS = ['slab', 'crumble', 'moverx', 'moverz', 'paper', 'glass', 'wall', 'flag'], MAP = { pieces: 80, xz: 20, up: 60, size: 8, low: 4, least: 4 };
  function packMap(m) {
    const b = [1, (m.wind ? 1 : 0) | (m.birds ? 2 : 0)];
    for (const p of m.e) b.push(KINDS.indexOf(p.k), Math.round(p.x * 2) + 40, Math.round(p.y * 4), Math.round(p.z * 2) + 40, Math.round(p.w * 2), Math.round(p.d * 2));
    return b;
  }
  function readMap(b) { // null for anything the builder could not have made
    if (!b || b[0] !== 1 || !(b[1] <= 3) || (b.length - 2) % 6 || b.length > 2 + 6 * MAP.pieces) return null;
    const m = { wind: !!(b[1] & 1), birds: !!(b[1] & 2), e: [] };
    for (let i = 2; i < b.length; i += 6) {
      const [k, x, y, z, w, d] = [b[i], b[i + 1], b[i + 2], b[i + 3], b[i + 4], b[i + 5]];
      if (!(k < KINDS.length && x <= 80 && z <= 80 && y >= 1 && y <= 240 && w >= 2 && w <= 16 && d >= 2 && d <= 16)) return null;
      m.e.push({ k: KINDS[k], x: x / 2 - 20, y: y / 4, z: z / 2 - 20, w: w / 2, d: d / 2 });
    }
    return m;
  }
  function mapProblem(m) { // what still stops this map from being posted, or ''
    const flags = m.e.filter(p => p.k === 'flag');
    if (flags.length !== 1) return flags.length ? 'Only one flag, please.' : 'Add a flag. That is where the climb ends.';
    if (m.e.filter(p => p.k !== 'wall').length < MAP.least) return `Add more ledges. A map needs at least ${MAP.least}, counting the flag.`;
    if (flags[0].y < MAP.low) return `Put the flag at least ${MAP.low} m up.`;
    return '';
  }
  function mapLevel(m) {
    const P = [{ id: 0, type: 'slab', x: 0, y: 0, z: 0, w: 60, d: 60, zone: 0, base: true }], walls = [];
    m.e.forEach((p, src) => {
      if (p.k === 'wall') { walls.push({ x: p.x, z: p.z, w: p.w, d: p.d, y0: p.y, y1: p.y + 3.5, src }); return; }
      const o = { id: P.length, type: p.k, x: p.x, y: p.y, z: p.z, w: p.w, d: p.d, zone: Math.min(5, Math.floor(p.y / 8)), src };
      if (p.k === 'moverx' || p.k === 'moverz') Object.assign(o, { type: 'mover', axis: p.k[5], amp: 1.5, period: 5 });
      if (p.k === 'flag') Object.assign(o, { type: 'slab', summit: true });
      P.push(o);
    });
    const flag = P.find(p => p.summit);
    return { P, walls, path: [], zones: [{ name: '', note: '', y: 0, id: 0 }], top: flag ? flag.y : 8, custom: true, wind: m.wind, birds: m.birds };
  }

  /* ---------- State ---------- */
  function create(o) {
    return Object.assign({
      x: 0, y: 0, z: 4.6, vx: 0, vy: 0, vz: 0, flat: false, yaw: 0, ground: 0,
      coyote: 0, buffer: 0, held: false, rising: false, hp: 3, heal: 0, down: 0, ko: 0, peak: 0,
      t: 0, crumbled: {}, wind: { x: 0, z: 0, ang: 0, s: 0, phase: 'calm', left: 3 },
      birds: [], poops: [], birdIn: 3, flatFor: 0, seed: 7, wseed: 7, coop: false, rope: false, side: 1, pull: null, birdRate: 1, birdsFrom: C.birdsFrom, won: false, ev: [],
    }, o);
  }
  function rnd(S, k = 'seed') {
    let a = (S[k] = (S[k] + 0x6D2B79F5) | 0);
    a = Math.imul(a ^ (a >>> 15), a | 1); a ^= a + Math.imul(a ^ (a >>> 7), a | 61);
    return ((a ^ (a >>> 14)) >>> 0) / 4294967296;
  }
  const RIGHT = [[1, 0], [0, -1], [-1, 0], [0, 1]], FWD = [[0, -1], [-1, 0], [0, 1], [1, 0]];
  const axis = S => (S.yaw % 2 ? 'z' : 'x');
  const at = (p, ax, t) => p[ax] + (p.axis === ax ? p.amp * sin(t * 2 * Math.PI / p.period) : 0);
  const size = (p, ax) => (ax === 'x' ? p.w : p.d);
  function crumbleAge(S, p) { const c = S.crumbled[p.id]; return c === undefined ? -1 : S.t - c; }
  function solid(S, p) {
    if (p.type === 'paper') return S.flat;
    if (p.type === 'glass') return !S.flat;
    if (p.type === 'crumble') { const a = crumbleAge(S, p); return a < C.crumble || a > C.crumble + C.regrow; }
    return true;
  }
  function over(S, p, r) {
    const f = ax => Math.abs(S[ax] - at(p, ax, S.t)) < size(p, ax) / 2 + r;
    return S.flat ? f(axis(S)) : f('x') && f('z');
  }
  // Two slabs can line up once flat. The one nearest your own depth catches you.
  const far = (S, p) => { const b = axis(S) === 'x' ? 'z' : 'x'; return Math.max(0, Math.abs(S[b] - at(p, b, S.t)) - size(p, b) / 2); };
  const inWall = (S, w) => S.y < w.y1 - 1e-6 && S.y + C.tall > w.y0 && over(S, w, C.half);
  const hitWall = S => L.walls.find(w => inWall(S, w));
  const windPower = y => (L.custom ? (L.wind && y > 1.5 ? 4.5 : 0) : y < C.windFrom ? 0 : Math.min(8, 3.2 + (y - C.windFrom) * 0.075));

  function flip(S) {
    S.flat = !S.flat;
    if (hitWall(S)) { S.flat = !S.flat; S.ev.push({ k: 'blocked' }); return false; }
    if (S.birds.length || S.poops.length) S.ev.push({ k: 'scatter' });
    S.birds = []; S.poops = []; S.flatFor = 0; S.birdIn = Math.max(S.birdIn, 1.3);
    // speed into the page is lost when the page has no depth
    if (S.flat) S[axis(S) === 'x' ? 'vz' : 'vx'] = 0;
    S.ev.push({ k: 'flip', flat: S.flat });
    return true;
  }
  function turn(S, dir) {
    if (S.flat) { S.ev.push({ k: 'noturn' }); return false; }
    S.yaw = (S.yaw + dir + 4) % 4; S.ev.push({ k: 'turn' }); return true;
  }
  function land(S, p) {
    const fall = S.peak - p.y;
    S.y = p.y; S.vy = 0; S.ground = p.id; S.rising = false; S.peak = p.y;
    if (S.flat) { // you come back to 3D at the depth of whatever you stand on
      const b = axis(S) === 'x' ? 'z' : 'x', c = at(p, b, S.t), h = Math.max(0, size(p, b) / 2 - 0.35);
      S[b] = Math.max(c - h, Math.min(c + h, S[b]));
    }
    if (p.type === 'crumble' && !(crumbleAge(S, p) >= 0 && crumbleAge(S, p) < C.crumble)) S.crumbled[p.id] = S.t;
    if (fall > C.splat && S.down <= 0) S.down = 0.9;
    S.ev.push({ k: 'land', fall, id: p.id });
    if (p.summit && !S.coop && !S.won) { S.won = true; S.ev.push({ k: 'win' }); }
  }
  function hurt(S, dir) {
    S.hp--; S.heal = 0; S.down = 1.15; S.ground = null; S.vy = 4.2; S.y += 0.01; S.coyote = 0;
    S[axis(S) === 'x' ? 'vx' : 'vz'] = dir * 3.6;
    if (S.hp <= 0) { S.ko = 1.1; S.down = 2.4; S.hp = 1; S.ev.push({ k: 'ko' }); }
    S.ev.push({ k: 'hit' });
  }

  function weather(S) {
    const w = S.wind, max = windPower(S.y);
    w.left -= C.dt;
    if (w.left <= 0) {
      if (w.phase === 'calm') { w.phase = 'warn'; w.left = 0.9; w.ang = Math.floor(rnd(S, 'wseed') * 4) * Math.PI / 2 + (rnd(S, 'wseed') - 0.5) * 0.7; if (max) S.ev.push({ k: 'warn' }); }
      else if (w.phase === 'warn') { w.phase = 'gust'; w.left = 1.6 + rnd(S, 'wseed') * 1.8; if (max) S.ev.push({ k: 'gust' }); }
      else { w.phase = 'calm'; w.left = 2 + rnd(S, 'wseed') * 2.2; }
    }
    w.s += ((w.phase === 'gust' ? 1 : 0) - w.s) * C.dt * 5;
    w.x = cos(w.ang) * w.s * max; w.z = sin(w.ang) * w.s * max;
  }
  function birds(S) {
    if (!S.flat || S.y < S.birdsFrom || S.won) { S.birds = []; S.poops = []; return; }
    const a = axis(S), v = a === 'x' ? 'vx' : 'vz';
    S.flatFor += C.dt; S.birdIn -= C.dt;
    if (S.birdIn <= 0) {
      const d = rnd(S) < 0.5 ? -1 : 1;
      S.birds.push({ a: S[a] - d * 9, y: S.y + 5.2 + rnd(S), d, v: 5.5 + rnd(S) * 2, aim: (rnd(S) - 0.5) * 0.9, load: S.birdRate > 1 ? 3 : 1, wait: 0 });
      // the longer you stay flat, the more of them come
      S.birdIn = Math.max(1.1, (4.6 - S.y * 0.022 - S.flatFor * 0.12) / S.birdRate);
      S.ev.push({ k: 'bird' });
    }
    for (const b of S.birds) {
      b.a += b.d * b.v * C.dt; b.wait -= C.dt;
      const T = Math.sqrt(2 * Math.max(0.5, b.y - S.y - 1) / 13);
      const goal = S[a] + S[v] * T * 0.6 + b.aim;
      if (b.load && b.wait <= 0 && (b.a + b.d * b.v * 0.3 * T - goal) * b.d > 0) {
        b.load--; b.wait = 0.28; S.poops.push({ a: b.a, y: b.y - 0.2, va: b.d * b.v * 0.3, vy: 0 }); S.ev.push({ k: 'drop' });
      }
    }
    S.birds = S.birds.filter(b => Math.abs(b.a - S[a]) < 14 || (S[a] - b.a) * b.d > 0);
    S.poops = S.poops.filter(p => {
      const y0 = p.y; p.vy -= 13 * C.dt; p.y += p.vy * C.dt; p.a += p.va * C.dt;
      if (S.down <= 0 && Math.abs(p.a - S[a]) < 0.42 && p.y < S.y + C.tall && p.y > S.y - 0.1) { hurt(S, Math.sign(p.va) || 1); return false; }
      const q = L.P.find(q => q.y <= y0 && q.y > p.y && solid(S, q) && Math.abs(p.a - at(q, a, S.t)) < size(q, a) / 2);
      if (q) { S.ev.push({ k: 'splat', id: q.id, a: p.a, y: q.y, ax: a }); return false; }
      return p.y > S.y - 12;
    });
  }

  // One 1/120 s tick. inp: {r, f: right and forward -1..1, run, jump}
  function step(S, inp) {
    const g0 = S.ground === null ? null : L.P[S.ground], t0 = S.t;
    S.t += C.dt;
    weather(S);
    if (g0 && g0.axis) S[g0.axis] += at(g0, g0.axis, S.t) - at(g0, g0.axis, t0);

    if (S.down > 0) S.down -= C.dt;
    if (S.ko > 0) S.ko -= C.dt;
    const can = S.down <= 0 && !S.won, pressed = inp.jump && !S.held;
    S.held = inp.jump;
    if (S.flat || S.hp >= 3 || S.ground === null) S.heal = 0; // bones only knit in 3D
    else if ((S.heal += C.dt) > 7) { S.hp++; S.heal = 0; S.ev.push({ k: 'heal' }); }

    const R = RIGHT[S.yaw], F = FWD[S.yaw];
    let r = can ? inp.r : 0, f = can && !S.flat ? inp.f : 0;
    const len = hypot(r, f); if (len > 1) { r /= len; f /= len; }
    const run = inp.run && S.hp === 3, sp = run ? C.run : S.hp === 1 ? C.walk * 0.8 : C.walk;
    let tx = (R[0] * r + F[0] * f) * sp, tz = (R[1] * r + F[1] * f) * sp;
    const air = S.ground === null, moving = len > 0.05;
    if (!air && run && moving) { tx += S.wind.x * 0.3; tz += S.wind.z * 0.3; }
    const acc = (air ? (moving ? C.airAcc : 2.5) : S.down > 0 ? 9 : C.groundAcc) * C.dt;
    const dx = tx - S.vx, dz = tz - S.vz, m = hypot(dx, dz);
    if (m > acc) { S.vx += dx / m * acc; S.vz += dz / m * acc; } else { S.vx = tx; S.vz = tz; }
    if (air) { S.vx += S.wind.x * C.dt; S.vz += S.wind.z * C.dt; }
    if (S.flat) S[axis(S) === 'x' ? 'vz' : 'vx'] = 0;

    S.buffer = pressed ? C.buffer : S.buffer - C.dt;
    S.coyote = air ? S.coyote - C.dt : C.coyote;
    if (can && S.buffer > 0 && S.coyote > 0) {
      S.vy = C.jump; S.ground = null; S.buffer = 0; S.coyote = 0; S.rising = true; S.ev.push({ k: 'jump' });
    }
    if (S.rising && !inp.jump && S.vy > 3.2) { S.vy = 3.2; S.rising = false; }

    for (const ax of ['x', 'z']) {
      const v = ax === 'x' ? 'vx' : 'vz', old = S[ax];
      S[ax] = Math.max(-28, Math.min(28, S[ax] + S[v] * C.dt));
      if (S[v] && hitWall(S)) { S[ax] = old; S[v] = 0; }
    }
    if (S.ground !== null) {
      const g = L.P[S.ground];
      if (!solid(S, g) || !over(S, g, C.foot)) {
        const n = L.P.find(p => p !== g && Math.abs(p.y - S.y) < 0.03 && solid(S, p) && over(S, p, C.foot));
        S.ground = null;
        if (n) land(S, n); else { S.peak = S.y; S.vy = 0; }
      }
    } else {
      S.vy = Math.max(-24, S.vy - C.g * C.dt);
      const y0 = S.y; S.y += S.vy * C.dt; S.peak = Math.max(S.peak, S.y);
      const w = hitWall(S);
      if (w) {
        if (S.vy <= 0 && y0 >= w.y1 - 0.01) { S.y = w.y1; S.peak = S.y; S.vy = 0; S.coyote = C.coyote; }
        else { S.y = y0; S.vy = Math.min(0, S.vy); }
      } else if (S.vy <= 0) {
        let best = null;
        for (const p of L.P) if (p.y <= y0 + 1e-6 && p.y >= S.y && (p.base || S.ko <= 0) && solid(S, p) && over(S, p, C.foot) && (!best || p.y > best.y || (p.y > best.y - 0.01 && far(S, p) < far(S, best)))) best = p;
        if (best) land(S, best);
      }
    }
    birds(S);
    return S;
  }
  /* ---------- Two players ----------
     Same clock, same wind, same crumbling slabs, separate dimensions. A rope only
     runs between dimensions: one of you flat, the other not. Reach is measured on
     the flat player's page, so the rope ignores depth. */
  function ropeGap(A, B) {
    const F = A.flat ? A : B, a = axis(F);
    return A.flat === B.flat ? Infinity : hypot(A[a] - B[a], A.y - B.y);
  }
  function stepPair(A, B, ia, ib) {
    const both = [[A, ia, B], [B, ib, A]];
    for (const [S, inp, O] of both) {
      const press = inp.rope && !S.ropeHeld; S.ropeHeld = inp.rope;
      if (!inp.rope) S.rooted = false;
      if (press && O.rope && !S.pull) { // the partner's portal is open: grab
        const same = S.flat === O.flat, d = ropeGap(S, O);
        if (same) S.ev.push({ k: 'norope', why: 'same' });
        else if (d > C.rope) S.ev.push({ k: 'norope', why: 'far', d });
        else { S.pull = { t: 0, x: S.x, y: S.y, z: S.z }; S.rope = false; S.ground = null; S.ev.push({ k: 'grab' }); }
      } else if (press && S.ground !== null && S.down <= 0) { S.rope = true; S.ev.push({ k: 'portal' }); }
      if (S.rope && !O.pull && (!inp.rope || S.ground === null || S.down > 0)) S.rope = false;
      if (S.rope && Math.abs(inp.r) > 0.3) S.side = Math.sign(inp.r); // while holding, left and right aim the throw
    }
    for (const [S, inp, O] of both) {
      if (!S.pull) { step(S, S.rope || S.rooted ? { r: 0, f: 0, run: false, jump: false } : inp); continue; }
      S.t += C.dt; weather(S); S.held = inp.jump;
      const u = Math.min(1, (S.pull.t += C.dt) / C.pull);
      for (const k of ['x', 'y', 'z']) S[k] = S.pull[k] + (O[k] + (k === 'y' ? 0.3 : 0) - S.pull[k]) * u * u;
      if (u < 1) continue;
      // out of the portal, in the thrower's dimension, and up
      S.pull = null; S.flat = O.flat; S.yaw = O.yaw; S.birds = []; S.poops = []; S.birdIn = Math.max(S.birdIn, 1.5); S.flatFor = 0;
      const R = RIGHT[O.yaw];
      S.vx = R[0] * O.side * C.side; S.vz = R[1] * O.side * C.side; S.vy = C.yeet;
      S.ground = null; S.coyote = 0; S.buffer = 0; S.rising = false; S.peak = S.y; S.down = 0; S.ko = 0; O.rope = false; O.rooted = true; // or the hand still aiming the throw walks them off the ledge
      S.ev.push({ k: 'yeet', side: O.side }); O.ev.push({ k: 'threw' });
    }
    const top = S => S.ground !== null && L.P[S.ground].summit;
    if (!A.won && top(A) && top(B)) { A.won = B.won = true; A.ev.push({ k: 'win' }); }
  }
  /* ---------- Runs, tapes and replays ----------
     A run is a seed plus a tape: how many ticks passed, then what changed. replay() gives
     the same climb on any machine, so a score is worked out from the tape, never claimed. */
  const MODES = ['climb', 'birds', 'practice', 'duo', 'duop'], isDuo = m => m === 'duo' || m === 'duop';
  function begin(mode, seed, level) { // level: a player map's, for mode 'map'
    const n = isDuo(mode) ? 2 : 1; use(level || n > 1);
    return prepare(mode, Array.from({ length: n }, (_, i) => create({ seed: seed + i | 0, wseed: seed | 0, coop: n > 1, x: n > 1 ? i * 2 - 1 : 0 })));
  }
  function prepare(mode, all) { // also used when a saved run is picked up again
    for (const S of all) Object.assign(S, { ev: [], birds: [], poops: [], pull: null, rope: false, held: false, ropeHeld: false, crumbled: all[0].crumbled, t: all[0].t, birdRate: mode === 'birds' ? 1.8 : 1, birdsFrom: L.custom ? (L.birds ? 3 : 1e9) : mode === 'birds' ? 4 : C.birdsFrom });
    return all;
  }
  const act = (S, op) => S.down <= 0 && !S.pull && !S.rope && (op === 'flip' ? flip(S) : turn(S, op === 'left' ? -1 : 1));
  const tick = (all, inp) => { if (all.length > 1) stepPair(all[0], all[1], inp[0], inp[1]); else step(all[0], inp[0]); };
  // Sticks are rounded to eighths: small tapes, and the tape is exactly what was played
  const eighth = v => Math.round(Math.max(-1, Math.min(1, v)) * 8) / 8 + 0;
  const inputCode = i => (eighth(i.r) * 8 + 8) | (eighth(i.f) * 8 + 8) << 5 | (i.run ? 1 : 0) << 10 | (i.jump ? 1 : 0) << 11 | (i.rope ? 1 : 0) << 12;
  const inputFrom = c => ({ r: ((c & 31) - 8) / 8, f: ((c >> 5 & 31) - 8) / 8, run: !!(c >> 10 & 1), jump: !!(c >> 11 & 1), rope: !!(c >> 12 & 1) });
  const IDLE = 264, END = 8, RESUME = 9, OPS = ['flip', 'left', 'right'];
  function Tape(bytes) { this.b = bytes || []; this.n = 0; this.last = [IDLE, IDLE]; if (bytes) this.put(RESUME); }
  Tape.prototype = {
    put(code, extra) { let n = this.n; while (n > 127) { this.b.push(n & 127 | 128); n = Math.floor(n / 128); } this.b.push(n, code); if (extra !== undefined) this.b.push(extra & 255, extra >> 8); this.n = 0; },
    inputs(all) { all.forEach((i, k) => { const c = inputCode(i); if (c !== this.last[k]) { this.last[k] = c; this.put(k, c); } }); },
    act(k, op) { this.put(2 + k * 3 + OPS.indexOf(op)); },
    bytes() { const t = Object.create(Tape.prototype); t.b = this.b.slice(); t.n = this.n; t.put(END); return t.b; },
  };
  // Returns { ticks, top (cm), time (ms, 0 if the summit was not reached) }, or null for a broken tape
  function replay(...a) { const was = L; try { return rerun(...a); } finally { use(was); } }
  function rerun(mode, seed, b, maxTicks, level) {
    const n = isDuo(mode) ? 2 : 1, ev = []; let total = 0;
    for (let i = 0; i < b.length;) {
      let t = 0, m = 1, c; do { c = b[i++]; if (c === undefined || m > 2097152) return null; t += (c & 127) * m; m *= 128; } while (c & 128);
      const code = b[i++]; let x = 0; if (code === undefined || code > 9 || (code === 1 && n < 2) || (code > 4 && code < 8 && n < 2)) return null;
      if (code < 2) { if (i + 1 >= b.length) return null; x = b[i] | b[i + 1] << 8; i += 2; if ((x & 31) > 16 || (x >> 5 & 31) > 16 || x > 8191) return null; }
      if ((total += t) > maxTicks) return null; ev.push(t, code, x);
    }
    let all = begin(mode, seed, level), inp = [inputFrom(IDLE), inputFrom(IDLE)], ticks = 0, time = 0; const top = [0, 0];
    for (let e = 0; e < ev.length; e += 3) {
      for (let k = ev[e]; k > 0 && !time; k--) {
        tick(all, inp); ticks++;
        for (let j = 0; j < n; j++) { const S = all[j]; S.ev.length = 0; if (S.ground !== null && S.y > top[j]) top[j] = S.y; }
        if (all[0].won) time = Math.max(1, Math.round(ticks * 1000 / 120));
      }
      if (time) break;
      const code = ev[e + 1];
      if (code < 2) inp[code] = inputFrom(ev[e + 2]); else if (code < 8) act(all[code < 5 ? 0 : 1], OPS[(code - 2) % 3]);
      else if (code === RESUME) { all = prepare(mode, all); inp = [inputFrom(IDLE), inputFrom(IDLE)]; }
    }
    return { ticks, top: Math.floor(Math.min(top[0], n > 1 ? top[1] : top[0]) * 100 + 1e-6), time, end: all.map(S => [S.x, S.y, S.z]) };
  }
  const api = { KINDS, MAP, packMap, readMap, mapProblem, mapLevel, VERSION, MODES, isDuo, begin, prepare, act, tick, inputCode, inputFrom, Tape, replay, sin, cos, use, solo, pair, stepPair, ropeGap, C, L, create, step, flip, turn, at, size, solid, over, axis, crumbleAge, windPower, RIGHT, FWD };
  if (typeof module !== 'undefined') module.exports = api; else root.Sim = api;
})(this);
