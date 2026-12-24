// Browsers hide "Set-Cookie" from their own Response class. The site's code runs with this one instead,
// so logging in works the same way as on a real server. The build swaps it in.
const Native = globalThis.Response
export class Response extends Native {
  constructor(body, init) {
    super(body, init)
    const own = new Headers()
    const given = init?.headers
    if (given) for (const [k, v] of given instanceof Headers || Array.isArray(given) ? given : Object.entries(given)) own.append(k, v)
    const type = super.headers.get('content-type')
    if (type && !own.has('content-type')) own.set('content-type', type)
    Object.defineProperty(this, 'headers', { value: own })
  }
}
