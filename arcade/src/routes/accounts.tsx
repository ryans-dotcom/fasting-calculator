import { Hono } from 'hono'
import { deleteCookie, getCookie, setCookie } from 'hono/cookie'
import type { Child } from 'hono/jsx'
import { type AppEnv, type Ctx, Problem } from '../context.ts'
import { allow, checkPassword, createReset, createSession, endSession, hashPassword, passwordProblem, SESSION_DAYS, type User, usernameProblem } from '../lib/auth.ts'
import { gameById } from '../lib/games.ts'
import { sendMail } from '../lib/mail.ts'
import { cleanText, now, randomId, sha256 } from '../lib/util.ts'
import { Page } from '../views/layout.tsx'
import { deleteGame } from './api-creator.ts'
import { cleanSource, countSource } from './api-player.ts'

export const accounts = new Hono<AppEnv>()

/** The __Host- prefix means no other site or subdomain, including the games, can ever set this cookie. */
export const sessionCookie = (origin: string) => (origin.startsWith('https') ? '__Host-session' : 'session')

async function logIn(c: Ctx, userId: string) {
  const secure = c.var.origin.startsWith('https')
  setCookie(c, sessionCookie(c.var.origin), await createSession(c.var.p.db, userId), { path: '/', httpOnly: true, sameSite: 'Lax', secure, maxAge: SESSION_DAYS * 86400 })
}

/** Only ever sends people back to a page on this site. */
const safeNext = (v: unknown) => (typeof v === 'string' && /^\/[A-Za-z0-9_\-/?=&.]*$/.test(v) && !v.startsWith('//') ? v : '')

const Form = ({ c, title, lead, action, error, button, children, after }: { c: Ctx; title: string; lead?: Child; action: string; error?: string; button: string; children: Child; after?: Child }) => (
  <Page c={c} title={title} hidden>
    <div class="slip">
      <h1>{title}</h1>
      {lead && <p>{lead}</p>}
      {error && <p class="notice notice--bad" role="alert">{error}</p>}
      <form method="post" action={action}>
        {children}
        <button class="btn btn--ticket btn--lg">{button}</button>
      </form>
      {after}
    </div>
  </Page>
)

const Field = ({ label, hint, ...input }: { label: string; hint?: string; name: string; [k: string]: unknown }) => (
  <label class="field"><span>{label}</span><input {...input} />{hint && <small>{hint}</small>}</label>
)

const LoginPage = ({ c, error, email = '', next = '' }: { c: Ctx; error?: string; email?: string; next?: string }) => (
  <Form c={c} title="Log in" action="/login" error={error} button="Log in" after={<p><a href="/forgot">Forgot your password?</a> New here? <a href={`/signup${next ? `?next=${encodeURIComponent(next)}` : ''}`}>Create an account</a></p>}>
    <input type="hidden" name="next" value={next} />
    <Field label="Email" name="email" type="email" autocomplete="email" required value={email} />
    <Field label="Password" name="password" type="password" autocomplete="current-password" required />
  </Form>
)

accounts.get('/login', (c) => (c.var.user ? c.redirect('/dashboard') : c.html(<LoginPage c={c} next={safeNext(c.req.query('next'))} />)))

accounts.post('/login', async (c) => {
  const f = await c.req.parseBody()
  const email = cleanText(f.email, 200).toLowerCase()
  const next = safeNext(f.next)
  const { db, hashRounds } = c.var.p
  // A whole classroom can share one address, so the address limit is roomy. The limit per email is what stops guessing.
  if (!(await allow(db, `login:${c.var.visitor}`, 60, 900)) || !(await allow(db, `login:${await sha256(email)}`, 10, 900)))
    return c.html(<LoginPage c={c} email={email} next={next} error="Too many tries. Wait 15 minutes and try again." />, 429)
  const row = await db.prepare('SELECT id, pass, banned FROM users WHERE email = ?').bind(email).first<{ id: string; pass: string | null; banned: number }>()
  const ok = await checkPassword(String(f.password ?? ''), row?.pass ?? null, hashRounds)
  if (!row || !ok) return c.html(<LoginPage c={c} email={email} next={next} error="That email and password do not match." />, 401)
  if (row.banned) return c.html(<LoginPage c={c} email={email} next={next} error="This account has been closed for breaking the content rules." />, 403)
  await logIn(c, row.id)
  return c.redirect(next || '/dashboard')
})

const SignupPage = ({ c, error, email = '', username = '', next = '' }: { c: Ctx; error?: string; email?: string; username?: string; next?: string }) => (
  <Form
    c={c}
    title="Create an account"
    lead="Free. Save your high scores, climb the leaderboards, keep favorites, and publish games of your own."
    action="/signup"
    error={error}
    button="Create account"
    after={<p>Already have one? <a href={`/login${next ? `?next=${encodeURIComponent(next)}` : ''}`}>Log in</a></p>}
  >
    <input type="hidden" name="next" value={next} />
    <Field label="Player name" name="username" autocomplete="username" required minlength={3} maxlength={24} pattern="[A-Za-z0-9][A-Za-z0-9_\-]+" value={username} hint="Shown on leaderboards and on games you publish. Do not use your real name. Letters, numbers, dashes and underscores." />
    <Field label="Email" name="email" type="email" autocomplete="email" required value={email} hint="Never shown to anyone." />
    <Field label="Password" name="password" type="password" autocomplete="new-password" required minlength={10} hint="At least 10 characters. A short sentence works well." />
    <label class="choice"><input type="checkbox" name="age" value="yes" required />I am 13 or older and I agree to the <a href="/terms">terms</a>, the <a href="/play-safe">player rules</a> and the <a href="/privacy">privacy policy</a>.</label>
  </Form>
)

accounts.get('/signup', (c) => (c.var.user ? c.redirect('/dashboard') : c.html(<SignupPage c={c} next={safeNext(c.req.query('next'))} />)))

accounts.post('/signup', async (c) => {
  const f = await c.req.parseBody()
  const email = cleanText(f.email, 200).toLowerCase()
  const username = cleanText(f.username, 30)
  const password = String(f.password ?? '')
  const next = safeNext(f.next)
  const { db, hashRounds } = c.var.p
  const fail = (error: string, status: 400 | 403 | 409 | 429 = 400) => c.html(<SignupPage c={c} email={email} username={username} next={next} error={error} />, status)
  if (!c.var.s.signups_open) return fail('New accounts are paused right now. Please check back soon.', 403)
  if (f.age !== 'yes') return fail('You need to be 13 or older to have an account.')
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return fail('Check the email address. It does not look complete.')
  const problem = usernameProblem(username) ?? passwordProblem(password, email)
  if (problem) return fail(problem)
  // Generous on purpose: a whole school or phone network can share one address.
  if (!(await allow(db, `signup:${c.var.visitor}`, 60, 3600))) return fail('Too many new accounts from here. Try again in an hour.', 429)
  const taken = async () => {
    const same = await db.prepare('SELECT id, pass, banned FROM users WHERE email = ?').bind(email).first<{ id: string; pass: string | null; banned: number }>()
    if (!same) return (await db.prepare('SELECT 1 AS x FROM users WHERE username = ?').bind(username).first()) ? fail('That player name is taken. Try another.', 409) : null
    // Pressing the button twice, or signing up again with the right password, simply logs you in.
    if (!same.banned && (await allow(db, `login:${await sha256(email)}`, 10, 900)) && (await checkPassword(password, same.pass, hashRounds))) {
      await logIn(c, same.id)
      return c.redirect(next || '/leaderboards')
    }
    return fail('There is already an account with that email. Try logging in.', 409)
  }
  const early = await taken()
  if (early) return early
  const id = randomId()
  try {
    await db
      .prepare('INSERT INTO users (id, email, username, pass, src, created_at) VALUES (?, ?, ?, ?, ?, ?)')
      .bind(id, email, username, await hashPassword(password, hashRounds), cleanSource(getCookie(c, 'src')), now())
      .run()
  } catch (e) {
    // Two sign-ups for the same name or email in the same instant: the first one won.
    const late = await taken()
    if (late) return late
    throw e
  }
  await logIn(c, id)
  await countSource(c, 'signups')
  // site.js reads this once to report the sign-up to an ad pixel, if one is configured.
  setCookie(c, 'fresh', '1', { path: '/', maxAge: 120, sameSite: 'Lax', secure: c.var.origin.startsWith('https') })
  return c.redirect(next || '/leaderboards')
})

accounts.post('/logout', async (c) => {
  const name = sessionCookie(c.var.origin)
  const token = getCookie(c, name)
  if (token) await endSession(c.var.p.db, token)
  deleteCookie(c, name, { path: '/', secure: c.var.origin.startsWith('https') })
  return c.redirect('/')
})

accounts.get('/forgot', (c) =>
  c.html(
    <Form c={c} title="Reset your password" lead="Enter your email and we will send you a link that works for one hour." action="/forgot" button="Send the link">
      <Field label="Email" name="email" type="email" autocomplete="email" required />
    </Form>,
  ),
)

accounts.post('/forgot', async (c) => {
  const email = cleanText((await c.req.parseBody()).email, 200).toLowerCase()
  const { db } = c.var.p
  const mailReady = !!(c.var.p.config.resendKey && c.var.p.config.mailFrom)
  if (mailReady && (await allow(db, `forgot:${c.var.visitor}`, 5, 3600)) && (await allow(db, `forgot:${await sha256(email)}`, 3, 3600))) {
    const user = await db.prepare('SELECT id FROM users WHERE email = ? AND banned = 0').bind(email).first<{ id: string }>()
    if (user) {
      const link = `${c.var.origin}/reset?token=${await createReset(db, user.id)}`
      c.var.p.waitUntil(sendMail(c.var.p, email, `Reset your ${c.var.s.site_name} password`, `Use this link within the next hour to choose a new password:\n\n${link}\n\nIf you did not ask for this, you can ignore this email.`))
    }
  }
  const contact = c.var.s.contact_email
  return c.html(
    <Page c={c} title="Check your email" hidden>
      <div class="slip">
        <h1>{mailReady ? 'Check your email' : 'Ask us for a link'}</h1>
        <p>
          {mailReady
            ? 'If there is an account with that address, a link is on its way. It works for one hour.'
            : <>Automatic reset emails are not switched on yet. {contact ? <>Write to <a href={`mailto:${contact}`}>{contact}</a> from your account’s email address and we will send you a link.</> : <>Please use the <a href="/contact">contact page</a>.</>}</>}
        </p>
      </div>
    </Page>,
  )
})

const ResetPage = ({ c, token, error }: { c: Ctx; token: string; error?: string }) => (
  <Form c={c} title="Choose a new password" action="/reset" error={error} button="Save password">
    <input type="hidden" name="token" value={token} />
    <Field label="New password" name="password" type="password" autocomplete="new-password" required minlength={10} hint="At least 10 characters. A short sentence works well." />
  </Form>
)

accounts.get('/reset', (c) => c.html(<ResetPage c={c} token={cleanText(c.req.query('token'), 60)} />))

accounts.post('/reset', async (c) => {
  const f = await c.req.parseBody()
  const token = cleanText(f.token, 60)
  const password = String(f.password ?? '')
  const { db, hashRounds } = c.var.p
  const problem = passwordProblem(password)
  if (problem) return c.html(<ResetPage c={c} token={token} error={problem} />, 400)
  const row = await db.prepare('DELETE FROM resets WHERE token_hash = ? AND expires_at > ? RETURNING user_id').bind(await sha256(token), now()).first<{ user_id: string }>()
  if (!row) return c.html(<ResetPage c={c} token="" error="That link has expired or was already used. Ask for a new one." />, 400)
  await db.batch([
    db.prepare('UPDATE users SET pass = ? WHERE id = ?').bind(await hashPassword(password, hashRounds), row.user_id),
    db.prepare('DELETE FROM sessions WHERE user_id = ?').bind(row.user_id),
  ])
  await logIn(c, row.user_id)
  return c.redirect('/dashboard')
})

accounts.post('/account', async (c) => {
  const user = c.var.user
  if (!user) return c.redirect('/login')
  const f = await c.req.parseBody()
  const link = cleanText(f.link, 200)
  await c.var.p.db
    .prepare('UPDATE users SET bio = ?, link = ? WHERE id = ?')
    .bind(cleanText(f.bio, 300), /^https?:\/\/[^\s"'<>]+$/.test(link) ? link : '', user.id)
    .run()
  return c.redirect('/dashboard?saved=1#profile')
})

accounts.post('/account/password', async (c) => {
  const user = c.var.user
  if (!user) return c.redirect('/login')
  const f = await c.req.parseBody()
  const { db, hashRounds } = c.var.p
  if (!(await allow(db, `pw:${user.id}`, 10, 3600))) return c.redirect('/dashboard?problem=slow#profile')
  const row = await db.prepare('SELECT pass FROM users WHERE id = ?').bind(user.id).first<{ pass: string }>()
  if (!(await checkPassword(String(f.current ?? ''), row?.pass ?? null, hashRounds))) return c.redirect('/dashboard?problem=current#profile')
  if (passwordProblem(String(f.password ?? ''), user.email ?? '')) return c.redirect('/dashboard?problem=weak#profile')
  await db.batch([
    db.prepare('UPDATE users SET pass = ? WHERE id = ?').bind(await hashPassword(String(f.password), hashRounds), user.id),
    db.prepare('DELETE FROM sessions WHERE user_id = ?').bind(user.id),
  ])
  await logIn(c, user.id)
  return c.redirect('/dashboard?saved=1#profile')
})

accounts.post('/account/delete', async (c) => {
  const user = c.var.user
  if (!user) return c.redirect('/login')
  const f = await c.req.parseBody()
  const { db, hashRounds } = c.var.p
  const row = await db.prepare('SELECT pass FROM users WHERE id = ?').bind(user.id).first<{ pass: string }>()
  if (user.role === 'admin' || !(await checkPassword(String(f.current ?? ''), row?.pass ?? null, hashRounds))) return c.redirect('/dashboard?problem=current#profile')
  await deleteUser(c, user.id)
  deleteCookie(c, sessionCookie(c.var.origin), { path: '/', secure: c.var.origin.startsWith('https') })
  return c.redirect('/')
})

export async function deleteUser(c: Ctx, userId: string) {
  const { db } = c.var.p
  const held = await db.prepare('SELECT 1 AS x FROM games WHERE owner_id = ? AND hold_until > ?').bind(userId, now()).first()
  if (held) throw new Problem(403, 'This account is part of a safety report. Please write to us and we will finish deleting it.')
  const games = (await db.prepare('SELECT id FROM games WHERE owner_id = ?').bind(userId).all<{ id: string }>()).results
  for (const g of games) {
    const game = await gameById(db, g.id)
    if (game) await deleteGame(c, game)
  }
  await db.batch([
    db.prepare('DELETE FROM sessions WHERE user_id = ?').bind(userId),
    db.prepare('DELETE FROM resets WHERE user_id = ?').bind(userId),
    db.prepare('DELETE FROM favorites WHERE user_id = ?').bind(userId),
    db.prepare('DELETE FROM scores WHERE user_id = ?').bind(userId),
    db.prepare('DELETE FROM votes WHERE voter = ?').bind(`u:${userId}`),
    db.prepare('DELETE FROM users WHERE id = ?').bind(userId),
  ])
}

/** One-time page where the owner claims the site. Locked by SETUP_KEY and gone once an admin exists. */
const hasAdmin = async (c: Ctx) => !!(await c.var.p.db.prepare(`SELECT 1 AS x FROM users WHERE role = 'admin' LIMIT 1`).first())

const SetupPage = ({ c, error, key = '', email = '', username = '' }: { c: Ctx; error?: string; key?: string; email?: string; username?: string }) => (
  <Form c={c} title="Set up your site" lead="This creates the owner account. The page switches itself off once you finish." action="/setup" error={error} button="Create owner account">
    <Field label="Setup key" name="key" type="password" required value={key} autocomplete="off" hint="The SETUP_KEY you chose when you put the site online." />
    <Field label="Your creator name" name="username" required minlength={3} maxlength={24} value={username} autocomplete="username" />
    <Field label="Your email" name="email" type="email" required value={email} autocomplete="email" />
    <Field label="Password" name="password" type="password" required minlength={10} autocomplete="new-password" hint="At least 10 characters. A short sentence works well." />
  </Form>
)

accounts.get('/setup', async (c) => {
  if (await hasAdmin(c)) return c.redirect(c.var.user?.role === 'admin' ? '/admin' : '/login?next=/admin')
  if (!c.var.p.config.setupKey)
    return c.html(
      <Page c={c} title="Set up your site" hidden>
        <div class="slip"><h1>One setting is missing</h1><p>Add a setting named <code>SETUP_KEY</code> with a long password of your choice where the site is hosted, then restart or redeploy and reload this page. The hosting guide shows where.</p></div>
      </Page>,
    )
  return c.html(<SetupPage c={c} />)
})

accounts.post('/setup', async (c) => {
  if (await hasAdmin(c)) return c.redirect('/login?next=/admin')
  const f = await c.req.parseBody()
  const { db, config, hashRounds } = c.var.p
  const email = cleanText(f.email, 200).toLowerCase()
  const username = cleanText(f.username, 30)
  const password = String(f.password ?? '')
  const fail = (error: string, status: 400 | 403 | 429 = 400) => c.html(<SetupPage c={c} email={email} username={username} error={error} />, status)
  if (!(await allow(db, `setup:${c.var.visitor}`, 10, 900))) return fail('Too many tries. Wait 15 minutes.', 429)
  if (!config.setupKey || (await sha256(String(f.key ?? '').trim())) !== (await sha256(config.setupKey.trim()))) return fail('That setup key is not right.', 403)
  const problem = usernameProblem(username) ?? passwordProblem(password, email) ?? (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? null : 'Check the email address.')
  if (problem) return fail(problem)
  const pass = await hashPassword(password, hashRounds)
  const existing = await db.prepare('SELECT id FROM users WHERE email = ?').bind(email).first<User>()
  const id = existing?.id ?? randomId()
  try {
    await (existing
      ? db.prepare(`UPDATE users SET role = 'admin', trusted = 1, pass = ? WHERE id = ?`).bind(pass, id)
      : db.prepare(`INSERT INTO users (id, email, username, pass, role, trusted, created_at) VALUES (?, ?, ?, ?, 'admin', 1, ?)`).bind(id, email, username, pass, now())
    ).run()
  } catch {
    return fail('That creator name is taken. Try another.')
  }
  await logIn(c, id)
  return c.redirect('/admin')
})
