// The race itself: track shape, driving, rivals, traffic. No graphics in here, so it can be tested on its own.
export const STEP = 4 // metres between track samples
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t
export const seeded = (s) => () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }

export function makeTrack(race, theme) {
  const rnd = seeded(race.seed), len = race.km * 1000, run = 1300, n = Math.ceil((len + run) / STEP) + 2
  const t = { len, n, half: theme.street ? 8.4 : 8.8, px: new Float32Array(n), py: new Float32Array(n), pz: new Float32Array(n), h: new Float32Array(n), k: new Float32Array(n), g: new Float32Array(n), pads: [], zones: [] }
  // Curves: a list of bends with straights between them, kept from ever turning back on itself.
  const kt = new Float32Array(n), gt = new Float32Array(n)
  let i = Math.round(170 / STEP), head = 0
  while (i < n) {
    const straight = Math.round((60 + rnd() * 190 * (1.5 - race.curve * 0.7)) / STEP), long = Math.round((70 + rnd() * 170) / STEP)
    let k = (0.0016 + rnd() ** 1.25 * 0.0042 * race.curve) * (rnd() < 0.5 ? -1 : 1)
    if (Math.abs(head + k * long * STEP) > 0.95) k = -Math.sign(head) * Math.abs(k)
    i += straight
    for (let j = 0; j < long && i < n; j++, i++) { kt[i] = k; head += k * STEP }
    if (rnd() < 0.35 * race.curve) { const back = Math.round(long * 0.8); for (let j = 0; j < back && i < n; j++, i++) { kt[i] = -k; head -= k * STEP } }
  }
  for (let j = 45; j < n;) { const l = Math.round((90 + rnd() * 160) / STEP), s = (rnd() - 0.5) * (theme.street ? 0.05 : 0.075); for (let q = 0; q < l && j < n; q++, j++) gt[j] = s }
  // Special stretches.
  const zone = (type, a, b) => t.zones.push({ type, a: Math.round(a / STEP) * STEP, b: Math.round(b / STEP) * STEP })
  if (race.tunnel) { zone('tunnel', len * 0.24, len * 0.24 + 420); if (race.km > 5.5) zone('tunnel', len * 0.68, len * 0.68 + 520) }
  if (theme.water) zone('bridge', len * 0.3, len * 0.3 + 1500)
  if (theme.torii) { zone('torii', len * 0.2, len * 0.2 + 260); zone('torii', len * 0.74, len * 0.74 + 340) }
  let k = 0, g = 0, h = 0, x = 0, y = 0, z = 0
  for (let j = 0; j < n; j++) {
    const s = j * STEP, br = t.zones.find((q) => q.type === 'bridge' && s > q.a - 260 && s < q.b + 260)
    k += (kt[j] * (br ? 0.35 : 1) - k) * 0.1
    let gg = gt[j] - y * 0.0009
    if (br) gg = s < br.a ? 0.05 : s > br.b ? -0.05 : 0.02 * Math.cos(((s - br.a) / (br.b - br.a)) * Math.PI)
    g += (gg - g) * 0.06
    t.px[j] = x; t.py[j] = y; t.pz[j] = z; t.h[j] = h; t.k[j] = k; t.g[j] = g
    h += k * STEP; x += Math.sin(h) * STEP; z -= Math.cos(h) * STEP; y += g * STEP
  }
  for (let s = 420; s < len - 250; s += 330 + rnd() * 420) t.pads.push({ s, x: (Math.floor(rnd() * 4) - 1.5) * 3.9 })
  return t
}
const pick = (a, s) => { const f = clamp(s / STEP, 0, a.length - 1.001), i = f | 0; return a[i] + (a[i + 1] - a[i]) * (f - i) }
export const curveAt = (t, s) => pick(t.k, s)
/** World position and heading of a point on the road: s metres along, x metres right of the middle. */
export function place(t, s, x, out = {}) {
  const h = pick(t.h, s)
  out.h = h; out.g = pick(t.g, s); out.k = pick(t.k, s)
  out.x = pick(t.px, s) + Math.cos(h) * x; out.y = pick(t.py, s); out.z = pick(t.pz, s) + Math.sin(h) * x
  if (s < 0) { out.z -= s } // the grid and the camera can sit just behind the first sample
  return out
}

const LANES = [-5.85, -1.95, 1.95, 5.85]
const KIND = [{ id: 'taxi', len: 4.6, w: 1.8 }, { id: 'kei', len: 3.4, w: 1.55 }, { id: 'van', len: 4.8, w: 1.9 }, { id: 'truck', len: 8.4, w: 2.5 }, { id: 'bus', len: 11, w: 2.55 }]

export function makeRace(race, theme, me, rivals) {
  const track = makeTrack(race, theme), rnd = seeded(race.seed * 7 + 3), half = track.half
  const count = rivals.length + 1
  const cars = [...rivals.map((r, i) => ({ ...r, ai: true, slot: i })), { ...me, ai: false, slot: count - 1 }].map((c, i) => ({
    ...c, i, s: 14 + (count - 1 - c.slot) * 8.5, x: c.slot % 2 ? 3.2 : -3.2, v: 0, vx: 0, st: 0, yaw: 0, nitro: 0.4, boost: 0, drift: 0, side: 0, draft: 0, brake: 0, lane: c.slot % 2 ? 2 : 1, think: rnd(), phase: rnd() * 9, burst: 4 + rnd() * 8, out: 0, time: 0, hurt: 0, spin: 0, lift: 0,
  }))
  const r = { race, track, cars, me: cars.at(-1), traffic: [], events: [], t: 0, on: false, over: false, place: count, style: 0, drifted: 0, misses: 0, hits: 0, knock: race.type === 'knockout' ? 26 : 0 }
  if (race.type === 'knockout') r.gap = (race.km * 1000) / race.pace / (rivals.length + 0.35), r.knock = r.gap + 10
  const slots = Math.round(8 + race.traffic * 26)
  const put = (o, s) => {
    const kinds = theme.street ? [0, 0, 1, 2, 2, 3, 4] : [0, 1, 2, 2, 3, 3, 3, 4]
    const k = KIND[kinds[Math.floor(rnd() * kinds.length)]]
    let lane = Math.floor(rnd() * 4)
    // Never build a wall across the road.
    for (let q = 0; q < 4; q++) { if (r.traffic.some((b) => b !== o && Math.abs(b.s - s) < 26 && Math.abs(b.lane - lane) < (Math.abs(b.s - s) < 13 ? 4 : 1))) lane = (lane + 1) % 4; else break }
    return Object.assign(o, { kind: k.id, len: k.len, w: k.w, s, lane, x: LANES[lane], v: 15 + rnd() * 7 + lane * 1.6, near: 9, seen: false, tint: rnd(), kick: 0 })
  }
  for (let i = 0; i < slots; i++) r.traffic.push(put({}, 190 + (i + rnd() * 0.7) * (900 / slots)))

  const say = (type, data) => r.events.push({ type, ...data })
  const scrape = (c, dt) => {
    const lim = half - 1.05
    if (Math.abs(c.x) <= lim) { c.touch = 0; return }
    const s = Math.sign(c.x), hit = Math.abs(c.vx)
    c.x = s * lim
    if (!c.touch && hit > 3) { c.v *= 1 - Math.min(0.2, hit * 0.012); if (!c.ai) { r.hits++; say('wall', { power: hit, side: s }) } }
    if (c.v > 22) c.v -= 13 * dt
    c.vx *= -0.25; c.touch = 1
    if (!c.ai) say('scrape', { side: s })
  }

  function player(c, inp, dt) {
    const k = curveAt(track, c.s), push = clamp(k * c.v * c.v, -58, 58)
    c.st += (clamp(inp.steer, -1, 1) - c.st) * (1 - Math.exp(-dt * 10))
    if (c.spin > 0) { c.spin -= dt; c.st *= 0.4 }
    const want = inp.slide && Math.abs(c.st) > 0.25 && c.v > 24
    if (want && !c.side) c.side = Math.sign(c.st)
    if (c.side && (!inp.slide || c.st * c.side < -0.2 || c.v < 20)) { if (c.drift > 0.5 && c.held > 0.9) { c.nitro = Math.min(1, c.nitro + 0.08); c.v = Math.min(c.v + 5, c.top * 1.08); say('snap') } c.side = 0; c.held = 0 }
    c.drift += ((c.side ? 1 : 0) - c.drift) * (1 - Math.exp(-dt * 7))
    if (c.side) { c.held = (c.held ?? 0) + dt; c.nitro = Math.min(1, c.nitro + dt * (0.1 + Math.abs(push) * 0.0035) * c.nit); r.drifted += c.v * dt; r.style += c.v * dt * 0.25 }
    // Slipstream.
    const lead = cars.find((o) => o !== c && !o.out && o.s - c.s > 4 && o.s - c.s < 34 && Math.abs(o.x - c.x) < 1.9)
    c.draft += ((lead ? 1 : 0) - c.draft) * dt * 2.2
    if (lead) c.nitro = Math.min(1, c.nitro + dt * 0.05)
    const fire = inp.nitro && c.nitro > (c.boost > 0.2 ? 0 : 0.06) && c.spin <= 0
    if (fire) { if (c.boost < 0.1) say('nitro'); c.nitro = Math.max(0, c.nitro - dt * 0.3 / (0.7 + c.nit * 0.3)) }
    c.boost += ((fire ? 1 : 0) - c.boost) * (1 - Math.exp(-dt * (fire ? 7 : 2.6)))
    const top = c.top * (1 + c.boost * (0.13 + 0.05 * c.nit) + c.draft * 0.035), brake = inp.slide && !c.side && Math.abs(c.st) < 0.2
    c.brake = brake || c.side ? 1 : 0
    let a = c.v < top ? c.acc * (1 + c.boost * 1.1) * (1 - (c.v / top) ** 2.4) : (top - c.v) * 0.9
    if (brake) a = -34
    if (c.side) a -= 2.6 + c.v * 0.012
    if (c.spin > 0) a = Math.min(a, 4)
    c.v = Math.max(0, c.v + a * dt)
    const grip = c.grip * (1 - (race.rain || 0) * 0.07), auth = (9 + c.v * 0.1) * grip * (1 + c.drift * 0.42)
    const aim = c.st * auth * Math.min(1, c.v / 12) - (push * 0.36 / grip) * (1 - c.drift * 0.28)
    c.vx += (aim - c.vx) * (1 - Math.exp(-dt * (6.2 + grip * 1.4)))
    const yaw = clamp(c.vx / Math.max(18, c.v), -0.22, 0.22) + c.st * 0.05 + c.drift * c.side * (0.36 + Math.abs(c.st) * 0.14)
    c.yaw += (yaw - c.yaw) * (1 - Math.exp(-dt * 9))
  }

  function rival(c, dt) {
    const me = r.me, gap = me.s - c.s
    // Rivals lift a little when far ahead and push when far behind, but never teleport.
    const band = clamp(gap / 520, -0.075, 0.07)
    c.burst -= dt
    if (c.burst < -1.7) c.burst = 6 + rnd() * 9
    const fire = c.burst < 0 && r.t > 6
    c.boost += ((fire ? 1 : 0) - c.boost) * dt * 5
    let want = c.top * (1 + band + Math.sin(r.t * 0.31 + c.phase) * 0.018 + c.boost * 0.05)
    const k = curveAt(track, c.s + c.v * 0.5)
    want = Math.min(want, Math.sqrt((46 + c.top * 0.35) / Math.max(1e-4, Math.abs(k)) / 0.9))
    c.think -= dt
    const block = (lane, far) => { // how much room there is in a lane
      let room = far
      for (const o of r.traffic) if (Math.abs(o.x - LANES[lane]) < 2.6) { const d = o.s - o.len / 2 - c.s; if (d > -7 && d < room) room = d }
      for (const o of cars) if (o !== c && !o.out && Math.abs(o.x - LANES[lane]) < 2.3) { const d = o.s - c.s; if (d > -4 && d < room && o.v < c.v + 3) room = Math.max(0, d) + 14 }
      return room
    }
    if (c.think <= 0) {
      c.think = 0.18 + rnd() * 0.2
      const far = 40 + c.v * 1.4, here = block(c.lane, far)
      let best = c.lane, score = here + 14
      for (let l = 0; l < 4; l++) { const reach = Math.abs(l - c.lane); if (!reach) continue; const v = block(l, far) - reach * 13 - (Math.sign(k) * LANES[l] < 0 ? 3 : 0); if (v > score) { score = v; best = l } }
      c.lane = best; c.room = block(best, far)
    }
    if (c.done) want = Math.max(0, Math.min(want, (track.len + 620 - c.s) * 0.22)) // roll to a stop after the line
    if (c.room < 24) want = Math.min(want, 24 + Math.max(0, c.room) * 1.4)
    c.brake = want < c.v - 6 ? 1 : 0
    c.v += clamp((want - c.v) * 1.6, -30, c.acc * (1.05 - 0.75 * (c.v / c.top)) * (1 + c.boost * 0.5)) * dt
    const dx = LANES[c.lane] + Math.sin(r.t * 0.7 + c.phase) * 0.35 - c.x, vx = clamp(dx * 2.2, -11, 11)
    c.vx += (vx - c.vx) * dt * 6
    const slip = Math.abs(k) * c.v * c.v > 17 ? Math.sign(k) : 0
    c.drift += ((slip ? 0.75 : 0) - c.drift) * dt * 3
    c.yaw += (clamp(c.vx / Math.max(20, c.v), -0.2, 0.2) + slip * c.drift * 0.34 - c.yaw) * dt * 6
  }

  r.step = (dt, inp) => {
    r.events.length = 0
    if (!r.on) return
    r.t += dt
    for (const c of cars) {
      if (c.out) { c.v = Math.max(0, c.v - 22 * dt); c.boost = 0; c.s += c.v * dt; continue }
      if (c.done && !c.ai) { c.lane = Math.abs(c.x) < 4 ? (c.x < 0 ? 1 : 2) : c.x < 0 ? 0 : 3; rival(c, dt) } else if (c.ai) rival(c, dt)
      else player(c, inp, dt)
      c.x += c.vx * dt
      c.s += (c.v * dt) / Math.max(0.6, 1 - curveAt(track, c.s) * c.x)
      c.hurt = Math.max(0, c.hurt - dt)
      scrape(c, dt)
      if (!c.done && c.s >= track.len) { c.done = true; c.time = r.t - (c.s - track.len) / Math.max(1, c.v) }
    }
    // Cars nudge each other apart.
    for (let i = 0; i < cars.length; i++) for (let j = i + 1; j < cars.length; j++) {
      const a = cars[i], b = cars[j]
      if (a.out || b.out) continue
      const ds = b.s - a.s, dx = b.x - a.x
      if (Math.abs(ds) > 4.4 || Math.abs(dx) > 1.9) continue
      const me = a === r.me || b === r.me
      if (Math.abs(ds) > 3.4 && Math.abs(dx) < 1.5) { const [front, back] = ds > 0 ? [b, a] : [a, b]; if (back.v > front.v) { const v = back.v; back.v = Math.max(front.v * 0.96, v - 9); front.v += Math.min(4, (v - front.v) * 0.4); if (me && v - front.v > 3) say('bump', { power: v - front.v }) } } else {
        const s = Math.sign(dx) || 1, over = (1.9 - Math.abs(dx)) / 2
        a.x -= s * over; b.x += s * over
        const rel = a.vx - b.vx; if (rel * s > 0) { a.vx -= rel * 0.8; b.vx += rel * 0.8; if (me && Math.abs(rel) > 3) say('bump', { power: Math.abs(rel) }) }
      }
    }
    for (const o of r.traffic) {
      o.s += o.v * dt
      o.kick *= 1 - dt * 3
      o.x = LANES[o.lane] + o.kick
      for (const c of cars) {
        if (c.out) continue
        const ds = o.s - c.s, dx = Math.abs(o.x - c.x), rs = (o.len + 4.2) / 2, rx = (o.w + 1.75) / 2
        if (Math.abs(ds) < rs && dx < rx && c.v > o.v) {
          if (c.ai) { c.v = Math.max(o.v, c.v - 60 * dt); c.x += Math.sign(c.x - o.x || 1) * 5 * dt; continue }
          if (dx > rx - 0.42) { c.x += Math.sign(c.x - o.x) * (rx - dx); c.vx = Math.sign(c.x - o.x) * 2; if (!c.hurt) { c.v *= 0.93; c.hurt = 0.4; say('bump', { power: 6 }) } } // a side swipe
          else if (!c.hurt) {
            const rel = c.v - o.v
            c.v = Math.max(o.v * 0.9, c.v * 0.5); c.hurt = 1; c.spin = 0.35; c.nitro *= 0.7; c.x += Math.sign(c.x - o.x || rnd() - 0.5) * 0.7; o.s += 3; o.v += 5; o.kick = Math.sign(o.x - c.x || 1) * 1.2; r.hits++
            say('crash', { power: rel })
          } else c.x += Math.sign(c.x - o.x || 1) * 9 * dt
        }
        if (c === r.me && !c.done) {
          if (Math.abs(ds) < rs) { if (dx < o.near) o.near = dx }
          else if (ds < -rs && !o.seen) { o.seen = true; if (o.near < rx + 0.95 && c.hurt <= 0 && c.v > o.v + 12) { r.misses++; c.nitro = Math.min(1, c.nitro + 0.11 * c.nit); r.style += 60; say('miss', { side: Math.sign(o.x - c.x) }) } }
        }
      }
      const rear = Math.min(r.me.s - 70, Infinity)
      if (o.s < rear) { const s = r.me.s + 620 + rnd() * 330; if (s < track.len + 600) put(o, s); else o.s = rear - 50 }
    }
    if (!r.me.done) for (const p of track.pads) if (!p.used && Math.abs(r.me.s - p.s) < 3 && Math.abs(r.me.x - p.x) < 2.2) { p.used = true; r.me.v = Math.min(r.me.v + 13, r.me.top * 1.25); r.me.nitro = Math.min(1, r.me.nitro + 0.12); say('pad') }

    const order = cars.filter((c) => !c.out).sort((a, b) => (a.done && b.done ? a.time - b.time : b.s - a.s))
    const was = r.place
    r.place = order.indexOf(r.me) + 1
    r.order = order; r.left = order.length
    if (r.place && r.place < was && r.t > 4) say('pass')
    if (race.type === 'knockout' && !r.over && !r.me.done) {
      r.knock -= dt
      if (r.knock <= 0) {
        const last = order.at(-1)
        last.out = 1; r.knock = r.gap
        say('out', { name: last.name, me: last === r.me })
        if (last === r.me) { r.over = true; r.place = order.length }
        else if (order.length === 2) { r.over = true; r.place = 1; r.me.done = true; r.me.time = r.t }
      }
    }
    if (r.me.done && !r.over) r.over = true
    if (r.over && !r.said) { r.said = true; say('finish') }
  }
  /** Did the player do enough to move on? */
  r.cleared = () => (race.type === 'sprint' ? r.place <= 3 : r.place === 1)
  return r
}

/** Rivals for a race: one near the pace, the rest strung out behind. */
export function rivalsFor(race, names, ids, ease = 0) {
  const rnd = seeded(race.seed * 3 + 11)
  const pool = [...names].sort(() => rnd() - 0.5)
  return Array.from({ length: race.rivals }, (_, i) => ({ name: race.type === 'duel' ? race.boss.split(',')[0] : pool[i % pool.length], top: race.pace * (1 - ease) * (1 - (race.rivals > 1 ? (i / (race.rivals - 1)) * 0.1 : 0)), acc: 15 + race.pace * 0.12 + rnd() * 2, grip: 1, nit: 1, model: race.prize && race.type === 'duel' ? race.prize : ids[Math.min(ids.length - 1, Math.floor(rnd() * 3 + (race.n ?? 0) / 4))], paint: Math.floor(rnd() * 12), glow: Math.floor(rnd() * 7) }))
}
/** A fairly ordinary driver, used to check that each race can be won. */
export function robot(r, skill = 1) {
  const c = r.me, k = curveAt(r.track, c.s + c.v * 0.35), far = 26 + c.v * 1.1 * skill
  let best = 0, score = -1e9
  for (let x = -6.8; x <= 6.8; x += 0.85) {
    let v = -Math.abs(x - c.x) * 2.4 + Math.sign(k) * x * 0.7
    for (const o of [...r.traffic, ...r.cars]) { if (o === c || o.out) continue; const d = o.s - c.s; if (d > -6 && d < far && o.v < c.v + 2 && Math.abs(o.x - x) < ((o.w ?? 1.8) + 1.9) / 2 + 0.35) v -= (far - d) * 1.5 + 20 }
    for (const p of r.track.pads) if (!p.used && p.s - c.s > 0 && p.s - c.s < 90 && Math.abs(p.x - x) < 1.6) v += 12
    if (v > score) { score = v; best = x }
  }
  const push = (curveAt(r.track, c.s) * c.v * c.v * 0.36) / c.grip, need = ((best - c.x) * 3 + push) / ((9 + c.v * 0.1) * c.grip)
  return { steer: clamp(need, -1, 1), slide: Math.abs(push) > 7.5 && need * push > 0 && Math.abs(need) > 0.45, nitro: c.nitro > (c.boost > 0.3 ? 0.03 : 0.6) && Math.abs(best - c.x) < 3 }
}
