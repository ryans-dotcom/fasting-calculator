// Works out whether an uploaded game will run well here, and puts any problem into words a
// creator can hand straight to their AI. Reading code only gives hints; the test run in
// upload.js has the last word.

const TEXT = /\.(html?|m?js|css)$/i

/** All the game's readable code in one string. Big engine files are skipped. */
export async function readCode(files) {
  let code = ''
  for (const [path, blob] of files) if (TEXT.test(path) && path !== 'react.js' && blob.size < 400_000 && code.length < 2e6) code += `${await blob.text()}\n`
  return code
}

const PRIVATE_KEYS = [/\bsk-[A-Za-z0-9_-]{24,}/g, /\bgh[pousr]_[A-Za-z0-9]{30,}/g, /\bAKIA[A-Z0-9]{16}\b/g, /\bxox[abpr]-[A-Za-z0-9-]{20,}/g, /\bAIza[A-Za-z0-9_-]{35}\b/g, /-----BEGIN [A-Z ]*PRIVATE KEY-----/g]

/** Files a page asks for that were not uploaded. */
async function missingFiles(files) {
  const missing = new Set()
  for (const [path, blob] of files) {
    if (!/\.html?$/i.test(path) || blob.size > 2e6) continue
    const page = (await blob.text()).replace(/<!--[\s\S]*?-->/g, '').replace(/(<script\b[^>]*>)[\s\S]*?<\/script>/gi, '$1')
    for (const [, , src] of page.matchAll(/<(?:script|img|audio|video|source|link)\b[^>]*?\s(src|href)=["']([^"'#?{}$]+)/gi)) {
      if (/^([a-z]+:|\/\/|#)/i.test(src)) continue
      const from = src.startsWith('/') ? [] : path.split('/').slice(0, -1)
      for (const part of src.replace(/^\//, '').split('/')) part === '..' ? from.pop() : part !== '.' && part && from.push(part)
      let name = from.join('/')
      try { name = decodeURIComponent(name) } catch { /* keep as written */ }
      if (name && !files.has(name) && !/(favicon|icon|manifest)[\w-]*\.\w+$/i.test(name)) missing.add(name)
    }
  }
  return [...missing]
}

/** Hints from the code alone. */
export async function inspect(files, libraries) {
  const code = await readCode(files)
  const hosts = new Set()
  const reaches = /(?:\bfetch\s*\(|\bnew\s+(?:WebSocket|EventSource|Audio|Worker)\s*\(|\bimport\s*\(?|\bfrom|\bsrc\s*=|\bopen\s*\(\s*["'][A-Z]+["']\s*,|\burl\s*\(|<link[^>]+href=|axios\.\w+\s*\()\s*["'`]?\s*(?:https?|wss?):\/\/([\w.-]+)/gi
  for (const [, host] of code.matchAll(reaches)) if (!libraries.includes(host.toLowerCase()) && !/^(localhost|127\.)|example\.(com|org)$/.test(host)) hosts.add(host.toLowerCase())
  return {
    code,
    missing: await missingFiles(files),
    hosts: [...hosts],
    key: PRIVATE_KEYS.some((re) => (code.match(re) ?? []).some((k) => /\d/.test(k) || k.startsWith('-'))),
    links: /<a\b[^>]+href=["']https?:|\bwindow\.open\s*\(|\blocation(\.href)?\s*=\s*["'`]https?:/i.test(code),
    asksAi: /\bwindow\.claude\b|\bclaude\.complete\s*\(/.test(code),
    database: /\bindexedDB\s*\.\s*open/.test(code),
    touch: /touchstart|touchend|ontouch|pointerdown|pointerup|onPointer|input\.on\(\s*["']pointer|touchStarted/.test(code),
    mouse: /mousedown|mouseup|onmouse|mousePressed|addEventListener\(\s*["']click|onclick|onClick/.test(code),
  }
}

export const list = (names, most = 3) => names.slice(0, most).join(', ') + (names.length > most ? ` and ${names.length - most} more` : '')

/** The message a creator pastes to their AI. */
export const fixMessage = (asks) =>
  `Please change these things in the game you made for me, then give me the complete file again:\n\n${asks.map((a, i) => `${i + 1}. ${a}`).join('\n')}\n\nDo not change how the game looks or plays.`
