// Runs first inside every page of the site while it is shown in the sandbox. The page lives in a sealed
// frame with no address, cookies or network of its own, so this lends it all of them: each request goes
// to the site's own code, which runs in the page around the frame.
;(() => {
  const boot = window.__boot
  const W = window
  const waiting = new Map()
  let n = 0
  const ask = (message, move) => new Promise((ok, no) => {
    waiting.set(++n, [ok, no])
    parent.postMessage({ ip: 1, id: n, ...message }, '*', move ?? [])
  })
  const tell = (message) => parent.postMessage({ ip: 1, ...message }, '*')
  addEventListener('message', (e) => {
    if (e.source !== parent || !e.data?.ipBack) return
    const [ok, no] = waiting.get(e.data.ipBack) ?? []
    waiting.delete(e.data.ipBack)
    e.data.error ? no?.(new TypeError(e.data.error)) : ok?.(e.data.value)
  })

  /* ---------- address ---------- */
  const here = new URL(boot.url)
  const go = (to, extra) => tell({ do: 'go', url: new URL(to, here).href, y: scrollY, ...extra })
  const loc = {
    get href() { return here.href }, set href(v) { go(v) },
    assign: (v) => go(v), replace: (v) => go(v, { replace: true }), reload: () => go(here.href, { replace: true }), toString: () => here.href,
  }
  for (const k of ['origin', 'protocol', 'host', 'hostname', 'port', 'pathname', 'search', 'hash']) Object.defineProperty(loc, k, { get: () => here[k] })
  W.__ip = { location: loc }

  addEventListener('click', (e) => {
    const a = e.target.closest?.('a[href]')
    if (!a || e.defaultPrevented) return
    e.preventDefault()
    const to = a.getAttribute('href')
    if (to.startsWith('#')) return void document.getElementById(to.slice(1))?.scrollIntoView()
    const url = new URL(to, here)
    if (url.host !== here.host) return tell({ do: 'leave', url: url.href })
    go(url.href)
  })
  addEventListener('submit', (e) => {
    const f = e.target
    const by = e.submitter
    if (e.defaultPrevented || (by?.getAttribute('formmethod') ?? f.getAttribute('method')) === 'dialog') return
    e.preventDefault()
    const url = new URL(by?.getAttribute('formaction') ?? f.getAttribute('action') ?? here.href, here)
    const fields = new URLSearchParams([...new FormData(f, by)].filter(([, v]) => typeof v === 'string'))
    if ((f.getAttribute('method') ?? 'get').toLowerCase() === 'post') return go(url.href, { body: fields.toString() })
    url.search = fields
    go(url.href)
  })
  W.open = (to) => { go(to); return null }

  /* ---------- storage and cookies ---------- */
  const store = (start, changed) => {
    const m = new Map(Object.entries(start))
    const api = {
      getItem: (k) => m.get(String(k)) ?? null,
      setItem: (k, v) => { m.set(String(k), String(v)); changed?.(String(k), String(v)) },
      removeItem: (k) => { m.delete(String(k)); changed?.(String(k), null) },
      clear: () => { for (const k of [...m.keys()]) api.removeItem(k) },
      key: (i) => [...m.keys()][i] ?? null,
    }
    return new Proxy(api, { get: (t, k) => (k === 'length' ? m.size : k in t ? t[k] : m.get(k)), set: (t, k, v) => (t.setItem(k, v), true) })
  }
  const set = (o, k, value) => Object.defineProperty(o, k, { value, configurable: true, writable: true })
  set(W, 'localStorage', store(boot.storage, (key, value) => tell({ do: 'store', key, value })))
  set(W, 'sessionStorage', store({}))
  let jar = boot.cookie
  Object.defineProperty(document, 'cookie', { configurable: true, get: () => jar, set: (v) => { const k = v.split('=')[0]; jar = jar.split('; ').filter((x) => x.split('=')[0] !== k).join('; '); tell({ do: 'cookie', value: v }) } })

  /* ---------- requests ---------- */
  const bytesOf = async (body) => (body == null ? null : body instanceof ArrayBuffer ? body : await new Response(body).arrayBuffer())
  const send = async (url, { method = 'GET', headers = {}, body } = {}) => {
    const data = await bytesOf(body)
    const type = body instanceof Blob ? body.type : undefined
    return ask({ do: 'fetch', url: new URL(url, here).href, method, headers: { ...(type && { 'content-type': type }), ...Object.fromEntries(new Headers(headers)) }, body: data }, data ? [data] : [])
  }
  const answer = ({ status, headers, body }) => new Response([204, 304].includes(status) ? null : body, { status, headers })
  const fromData = (url) => {
    const [head, data] = [url.slice(5, url.indexOf(',')), url.slice(url.indexOf(',') + 1)]
    const text = head.endsWith(';base64') ? atob(data) : decodeURIComponent(data)
    return new Response(Uint8Array.from(text, (c) => c.charCodeAt(0)), { headers: { 'content-type': head.split(';')[0] } })
  }
  W.fetch = async (input, init) => {
    const url = String(input?.url ?? input)
    if (url.startsWith('data:')) return fromData(url)
    if (new URL(url, here).host !== here.host) throw new TypeError('The sandbox has no connection to other sites.')
    return answer(await send(url, init))
  }
  W.XMLHttpRequest = class {
    upload = {}
    status = 0
    responseText = ''
    open(method, url) { Object.assign(this, { method, url }) }
    setRequestHeader() {}
    send(body) {
      send(this.url, { method: this.method, body }).then((r) => {
        this.status = r.status
        this.responseText = new TextDecoder().decode(r.body)
        this.upload.onprogress?.({ loaded: body?.size ?? 0 })
        this.onload?.()
      }, () => this.onerror?.())
    }
  }

  /* ---------- pictures and games added by scripts ---------- */
  const lend = (proto, get) => {
    const own = Object.getOwnPropertyDescriptor(proto, 'src')
    Object.defineProperty(proto, 'src', { ...own, set(v) { String(v).startsWith('/') ? get(this, String(v), (x) => own.set.call(this, x)) : own.set.call(this, v) } })
  }
  lend(HTMLImageElement.prototype, (img, url, use) => ask({ do: 'picture', url }).then(use))
  lend(HTMLIFrameElement.prototype, (frame, url) => { if (!url.endsWith('~warm')) ask({ do: 'game', url }).then((html) => (frame.srcdoc = html)) })

  /* ---------- small differences from a normal window ---------- */
  const match = W.matchMedia.bind(W)
  if (boot.touch) W.matchMedia = (q) => match(q.replaceAll('(pointer: coarse)', '(min-width: 0px)'))
  const clip = { writeText: async (text) => {
    const t = Object.assign(document.createElement('textarea'), { value: text })
    ;(document.querySelector('dialog[open]') ?? document.body).append(t)
    t.select()
    document.execCommand('copy')
    t.remove()
  } }
  // In the phone and tablet views, full screen should fill the pictured phone and not your whole monitor.
  if (boot.pictured) document.documentElement.requestFullscreen = () => Promise.reject(new Error('off'))
  try { set(navigator, 'clipboard', clip); set(navigator, 'share', undefined) } catch { /* the page copes without */ }
  addEventListener('error', (e) => tell({ do: 'error', text: `${e.message} (${(e.filename || 'page').split('/').pop()}:${e.lineno})` }))
  addEventListener('unhandledrejection', (e) => tell({ do: 'error', text: String(e.reason?.message ?? e.reason) }))
  addEventListener('DOMContentLoaded', () => {
    if (here.hash) document.getElementById(here.hash.slice(1))?.scrollIntoView()
    else if (boot.y) scrollTo(0, boot.y)
    tell({ do: 'shown' })
  })
})()
