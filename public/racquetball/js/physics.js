// The ball. Every hit is simulated once, up front, into a path. Players, computer opponents,
// timing rings and the other player's computer all read the same path, so they always agree.
export const W = 7, L = 14, H = 6.4        // court width, length, height in metres (front wall is z = 0)
export const SHORT = 7, SERVICE = 5.5      // the two service lines, measured from the front wall
export const BALL_R = 0.085
export const STEP = 1 / 120

export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v)
export const lerp = (a, b, t) => a + (b - a) * t
export const hyp = Math.hypot

export const baseEnv = () => ({ g: 9.8, r: BALL_R, floor: 0.79, wall: 0.83, bumpers: null, curve: 0, freeze: null, zig: 0 })

/**
 * Flies a ball from p with velocity v.
 * Ends at the second floor bounce after the front wall ("double"), or at the floor if it never
 * got to the front wall ("skip"). Keeps rolling for a moment after that so it looks natural.
 */
export function simulate(p, v, env = baseEnv(), max = 7) {
  let { x, y, z } = p, vx = v.x, vy = v.y, vz = v.z
  const { r, g } = env, X = W / 2 - r, Y = H - r, Z = L - r
  const xs = [x], ys = [y], zs = [z], events = []
  let front = -1, bounces = 0, end = null, frozen = false, t = 0, first = null
  const mark = (type, speed) => events.push({ t, type, x, y, z, speed: Math.abs(speed) })
  for (let i = 1; i < max / STEP; i++) {
    t = i * STEP
    if (env.freeze && !frozen && front >= 0 && t - front > env.freeze.after) {
      frozen = true
      mark('freeze', 0)
      for (let n = Math.round(env.freeze.dur / STEP); n > 0; n--) { xs.push(x); ys.push(y); zs.push(z); i++ }
      t = i * STEP
      mark('thaw', 0)
      vy = -Math.abs(vy) * 0.4
    }
    if (env.curve && front >= 0 && bounces === 0) vx += env.curve * STEP
    vy -= g * STEP
    x += vx * STEP; y += vy * STEP; z += vz * STEP
    if (x > X) { x = 2 * X - x; mark('side', vx); vx = -vx * env.wall } else if (x < -X) { x = -2 * X - x; mark('side', vx); vx = -vx * env.wall }
    if (y > Y) { y = 2 * Y - y; mark('ceiling', vy); vy = -vy * env.wall }
    if (z > Z) { z = 2 * Z - z; mark('back', vz); vz = -vz * env.wall }
    if (z < r) {
      z = 2 * r - z; mark('front', vz); vz = -vz * env.wall
      if (front < 0) { front = t; if (env.zig) vx = env.zig }
    }
    if (y < r) {
      y = 2 * r - y; mark('floor', vy)
      vy = -vy * env.floor; vx *= 0.985; vz *= 0.985
      if (Math.abs(vy) < 0.5) vy = 0
      if (!end) {
        if (front < 0) end = { t, type: 'skip', x, z }
        else if (++bounces === 1) first = { t, x, z }
        else end = { t, type: 'double', x, z }
      }
    }
    if (env.bumpers) for (const b of env.bumpers) {
      const dx = x - b.x, dy = y - b.y, dz = z - b.z, d = hyp(dx, dy, dz)
      if (d < b.r + r) {
        const nx = dx / d, ny = dy / d, nz = dz / d, dot = vx * nx + vy * ny + vz * nz
        if (dot < 0) {
          mark('bumper', dot)
          vx -= 2.1 * dot * nx; vy -= 2.1 * dot * ny; vz -= 2.1 * dot * nz
          x = b.x + nx * (b.r + r); y = b.y + ny * (b.r + r); z = b.z + nz * (b.r + r)
        }
      }
    }
    xs.push(x); ys.push(y); zs.push(z)
    if (end && t > end.t + 1.6) break
  }
  if (!end) end = { t, type: front < 0 ? 'skip' : 'double', x, z }
  return { xs, ys, zs, events, front, first, end, r }
}

/** Where the ball is, s seconds into its path. */
export function at(path, s, out = {}) {
  const n = path.xs.length - 1, f = clamp(s / STEP, 0, n), i = Math.min(Math.floor(f), n - 1), k = f - i
  out.x = lerp(path.xs[i], path.xs[i + 1], k)
  out.y = lerp(path.ys[i], path.ys[i + 1], k)
  out.z = lerp(path.zs[i], path.zs[i + 1], k)
  return out
}

/** The velocity that takes a ball from c to the point (tx, ty) on the front wall at a given ground speed. */
export function aimAt(c, tx, ty, speed, env) {
  const d = Math.max(0.3, hyp(tx - c.x, c.z - env.r)), t = d / speed
  return { x: (tx - c.x) / t, y: (ty - c.y + 0.5 * env.g * t * t) / t, z: -(c.z - env.r) / t }
}

export const SHOTS = {
  drive: { y: 1.15, speed: 17 },
  kill: { y: 0.22, speed: 17.5 },
  lob: { y: 4.5, speed: 10.8 },
}

/** A legal serve is easy to get wrong by a hair, so this nudges the height until the bounce is good. */
export function solveServe(c, type, aimX, power, env) {
  const S = type === 'lob' ? 10 + power * 1.2 : type === 'kill' ? 17 + power * 4 : 16 + power * 4
  const start = type === 'lob' ? 3.4 : type === 'kill' ? 0.5 : 1
  let best = null
  for (let y = start; y < 5.4; y += 0.08) {
    const v = aimAt(c, aimX, y, S, env), path = simulate(c, v, env, 4)
    if (path.end.type === 'skip' || !path.first) continue
    const back = path.events.find((e) => e.type === 'back')
    if (path.first.z > SHORT + 0.5 && (!back || back.t > path.first.t)) return v
    best = best || v
  }
  return best || aimAt(c, aimX, 2, 15, env)
}
