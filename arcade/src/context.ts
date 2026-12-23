import type { Context } from 'hono'
import type { Platform } from './platform/types.ts'
import type { Settings } from './lib/settings.ts'
import type { User } from './lib/auth.ts'

export type AppEnv = {
  Bindings: { platform: Platform }
  Variables: {
    p: Platform
    s: Settings
    user: User | null
    /** Public origin of this site, e.g. https://insertprompt.games */
    origin: string
    /** Short salted hash of the visitor's address. The address itself is never stored. */
    visitor: string
  }
}

export type Ctx = Context<AppEnv>

/** Error that is safe to show to the person using the site. */
export class Problem extends Error {
  constructor(
    public status: 400 | 401 | 403 | 404 | 409 | 413 | 429 | 503,
    message: string,
  ) {
    super(message)
  }
}
