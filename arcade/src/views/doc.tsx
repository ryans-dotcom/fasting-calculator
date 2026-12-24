import type { Child } from 'hono/jsx'
import type { Ctx } from '../context.ts'
import { Page } from './layout.tsx'

/** Change this whenever the terms, privacy policy or content rules change. */
export const UPDATED = 'December 24, 2026'

export const Doc = ({ c, title, description, updated, children }: { c: Ctx; title: string; description?: string; updated?: boolean; children: Child }) => (
  <Page c={c} title={title} description={description}>
    <article class="doc">
      <h1>{title}</h1>
      {updated && <p class="note">Last updated {UPDATED}. {c.var.s.site_name} is run by {who(c)}.</p>}
      {children}
    </article>
  </Page>
)

export const Email = ({ c }: { c: Ctx }) =>
  c.var.s.contact_email ? <a href={`mailto:${c.var.s.contact_email}`}>{c.var.s.contact_email}</a> : <a href="/contact">the contact page</a>

export const who = (c: Ctx) => c.var.s.operator_name || c.var.s.site_name
