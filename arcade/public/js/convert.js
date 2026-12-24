// Turns what people paste into something a browser can open. AI tools hand out whole chat
// replies, React components, p5.js sketches and Phaser scripts; each becomes a normal web page
// here, in the creator's own browser. What cannot be converted gets a plain explanation, plus
// the words to give the AI (see `ask`).

const file = (text, type) => new Blob([text], { type })
const html = (text) => file(text, 'text/html')

/** An error that also carries a message the creator can paste to their AI. */
export const refuse = (message, ask) => Object.assign(new Error(message), { ask })

const isPage = (code) => /<(!doctype|html|head|body|script|canvas|svg|div)\b/i.test(code)
const isReact = (code) => /\bfrom\s*['"]react['"]|\buse(State|Effect|Ref|Reducer|Callback)\s*[(<]|\bclassName=|export\s+default\s+function\s+[A-Z]/.test(code)

/** What is this? Used by the uploader and by the tests. */
export function recognise(code) {
  const start = code.trimStart()
  if (/^<(!doctype|html|head|body)\b/i.test(start)) return 'page'
  if (/^\s*(import pygame|from pygame|import (turtle|tkinter|arcade|random|curses)\b|def \w+\(.*\):\s*$)/m.test(code) && !/<script/i.test(code)) return 'python'
  if (/\busing UnityEngine\b|^\s*extends (Node|Control|CharacterBody|Area)\w*/m.test(code)) return 'engine'
  if (isReact(code) && !/<script/i.test(code)) return 'react'
  if (isPage(code) && !/^(import|const|let|var|function|class|\/\/|\/\*|['"]use)/.test(start)) return 'page'
  if (/\bfunction\s+(setup|draw)\s*\(/.test(code) && /\bcreateCanvas\s*\(/.test(code)) return 'p5'
  if (/\bnew\s+Phaser\.Game\s*\(/.test(code)) return 'phaser'
  if (/\b(document|window|canvas|requestAnimationFrame)\b/.test(code) && /[;{}]/.test(code)) return 'script'
  return 'unknown'
}

/** Takes the code out of a whole chat reply: "Here is your game: ```html … ``` Enjoy!" */
export function unwrap(text) {
  const blocks = [...text.matchAll(/^[ \t]*```([\w+-]*)[^\n]*\n([\s\S]*?)^[ \t]*```/gm)].map(([, lang, code]) => ({ lang: lang.toLowerCase(), code: code.trim() })).filter((b) => b.code)
  // Only an opening fence was copied, or only a closing one.
  if (!blocks.length) return { code: text.replace(/^\s*```[\w+-]*[^\n]*\n/, '').replace(/\n\s*```\s*$/, '').trim(), extra: [] }
  const page = blocks.filter((b) => isPage(b.code) && !isReact(b.code)).sort((a, b) => b.code.length - a.code.length)[0]
  const main = page ?? blocks.sort((a, b) => b.code.length - a.code.length)[0]
  return { code: main.code, extra: page ? blocks.filter((b) => b !== main) : [] }
}

const shell = (title, head, body) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title.replace(/[<&]/g, '')}</title>
${head}
</head>
<body>
${body}
</body>
</html>
`
const FULL = '<style>html, body { margin: 0; height: 100%; overflow: hidden; background: #000 } canvas { display: block }</style>'
// "</script>" inside the code would end the page's own script early.
const inline = (code) => code.replace(/<\/(script)/gi, '<\\/$1')

/** Libraries React games like to use, in versions that are known to work together. */
const VERSIONS = { 'lucide-react': '0.460.0', recharts: '2.15.4', 'framer-motion': '11.18.2', three: '0.169.0', tone: '15.0.4', howler: '2.2.4' }
const ONE_FILE = 'Put the whole game in one file. Do not import components, pictures or styles from other files in my project.'

function importMap(code) {
  const names = [...code.matchAll(/(?:\bfrom|\bimport)\s*\(?\s*['"]([^'"]+)['"]/g)].map((m) => m[1])
  const local = names.find((n) => /^(\.|\/|@\/|~)/.test(n))
  if (local) throw refuse(`This code needs another file from your project (“${local}”), so it cannot run by itself.`, ONE_FILE)
  const map = { react: './react.js', 'react-dom': './react.js', 'react-dom/client': './react.js', 'react/jsx-runtime': './react.js' }
  for (const name of new Set(names)) {
    if (map[name] || /^https?:/.test(name)) continue
    const base = name.match(/^(@[^/]+\/)?[^/]+/)[0]
    const version = VERSIONS[base] ? `@${VERSIONS[base]}` : ''
    if (base === 'three') {
      const root = `https://cdn.jsdelivr.net/npm/three${version}`
      Object.assign(map, { three: `${root}/build/three.module.js`, 'three/addons/': `${root}/examples/jsm/`, 'three/examples/jsm/': `${root}/examples/jsm/` })
    } else map[name] = `https://esm.sh/${base}${version}${name.slice(base.length)}?external=react,react-dom`
  }
  return map
}

const words = (name) => name.replace(/([a-z\d])([A-Z])/g, '$1 $2')

/** A React component becomes a page, a script and a copy of React. */
async function fromReact(source) {
  // Some chats leave the import line out, because their own preview adds it.
  const lacks = (name, re) => re.test(source) && !new RegExp(`import\\s[^;]*\\b${name}\\b[^;]*\\sfrom`).test(source)
  const hooks = ['useState', 'useEffect', 'useRef', 'useCallback', 'useMemo', 'useReducer', 'useContext', 'useLayoutEffect'].filter((h) => lacks(h, new RegExp(`(?<![.\\w])${h}\\s*[(<]`)) && !new RegExp(`\\b(const|let|var)\\s*\\{[^}]*\\b${h}\\b[^}]*\\}\\s*=\\s*React`).test(source))
  if (hooks.length) source = `import { ${hooks.join(', ')} } from 'react'\n${source}`
  if (lacks('React', /\bReact\b(?!DOM)/)) source = `import React from 'react'\n${source}`
  if (lacks('ReactDOM', /\bReactDOM\b/)) source = `import ReactDOM from 'react-dom/client'\n${source}`
  const { transform } = await import('../vendor/sucrase.js')
  const map = importMap(source)
  let code
  try {
    code = transform(source, { transforms: ['typescript', 'jsx'], jsxRuntime: 'automatic', production: true }).code
  } catch (e) {
    throw refuse(`This React code has a mistake in it: ${String(e.message).replace(/^Error transforming\s*/, '').slice(0, 140)}. Was the end of it cut off?`, 'The code you gave me does not run. Please check it for mistakes and give me the complete file again.')
  }
  const starts = /\bcreateRoot\s*\(|\.render\s*\(\s*_?jsx/.test(code)
  let name = code.match(/export\s+default\s+(?:async\s+)?(?:function|class)\s+([A-Z]\w*)/)?.[1] ?? code.match(/export\s+default\s+([A-Z]\w*)/)?.[1]
  if (!starts && !/export\s+default\b/.test(code)) {
    const found = [...code.matchAll(/^(?:export\s+)?(?:function|const|class)\s+([A-Z]\w*)/gm)].map((m) => m[1]).filter((n) => !/^[A-Z\d_]+$/.test(n))
    name = found.find((n) => /^(App|Game|Main)$/.test(n)) ?? found.at(-1)
    if (!name) throw refuse('This looks like part of a React project, but there is no component to show.', 'Give me one React component with “export default” that shows the whole game.')
    code += `\nexport default ${name}\n`
  }
  const tailwind = /className=/.test(source) && /\b(flex|grid|absolute|relative|(min-)?h-(screen|full)|w-full|p[xy]?-\d|m[xybt]?-\d|bg-\w+-\d{2,3}|text-(\w+-\d{3}|sm|lg|xl|\dxl|center))\b/.test(source)
  const title = name && !/^(App|Game|Main|Index|Page|Home|Component)$/.test(name) ? words(name) : ''
  const page = shell(title || 'My game', `${tailwind ? '<script src="https://cdn.tailwindcss.com/3.4.16"></script>\n' : ''}<style>html, body, #root { margin: 0; min-height: 100% }</style>
<script type="importmap">${JSON.stringify({ imports: map })}</script>`,
  `<div id="root"></div>\n${starts ? '<script type="module" src="./game.js"></script>' : `<script type="module">
import React, { createRoot } from 'react'
import Game from './game.js'
createRoot(document.getElementById('root')).render(React.createElement(Game))
</script>`}`)
  const react = await fetch('/vendor/react.js')
  if (!react.ok) throw new Error('The converter could not be loaded. Please try again.')
  return { files: new Map([['index.html', html(page)], ['game.js', file(code, 'text/javascript')], ['react.js', new Blob([await react.arrayBuffer()], { type: 'text/javascript' })]]), title, note: 'Turned your React code into a web page.' }
}

const JUST_HTML = 'Rewrite this game as ONE complete HTML file, with all CSS and JavaScript inside it, that runs in any web browser.'

/**
 * Pasted text in, a set of files out: { files: Map, title, note }.
 * Throws `refuse(...)` with advice when the code can never run in a browser.
 */
export async function fromText(text) {
  const { code, extra } = unwrap(text)
  if (code.length < 40) throw new Error('Paste the whole game first.')
  const kind = recognise(code)
  if (kind === 'page') {
    const files = new Map()
    let page = code
    // A reply in three parts: the page, its styles and its script. Give the parts the names the page asks for.
    const wanted = (re) => page.match(re)?.[1]
    for (const part of extra) {
      const css = part.lang === 'css' || (!part.lang && /^[.#:*@\w][^;{}]*\{/.test(part.code) && !/[=(]>|function|const /.test(part.code))
      const name = css ? wanted(/<link[^>]+href=["'](?!https?:|\/\/)([^"']+\.css)/i) : wanted(/<script[^>]+src=["'](?!https?:|\/\/)([^"']+\.m?js)/i)
      const path = name?.replace(/^\.?\//, '')
      if (path && !files.has(path)) files.set(path, file(part.code, css ? 'text/css' : 'text/javascript'))
    }
    // Only the middle of a page was copied.
    if (!/<(html|body|!doctype)\b/i.test(page)) page = shell('', '', page).replace('<title></title>\n', '')
    files.set('index.html', html(page))
    return { files, title: page.match(/<title>([^<]{2,60})/i)?.[1].trim() ?? '', note: files.size > 1 ? `Found ${files.size} files in what you pasted and put them together.` : '' }
  }
  if (kind === 'react') return fromReact(code)
  if (kind === 'p5') return { files: new Map([['index.html', html(shell('My game', `${FULL}\n<script src="https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.11.1/p5.min.js"></script>`, `<script>\n${inline(code)}\n</script>`))]]), title: '', note: 'Turned your p5.js sketch into a web page.' }
  if (kind === 'phaser') return { files: new Map([['index.html', html(shell('My game', `${FULL}\n<script src="https://cdn.jsdelivr.net/npm/phaser@3.87.0/dist/phaser.min.js"></script>`, `<script>\n${inline(code)}\n</script>`))]]), title: '', note: 'Turned your Phaser script into a web page.' }
  if (kind === 'python') throw refuse('This is a Python game. Web browsers cannot run Python, so it needs rewriting first. Your AI can do that in one go.', JUST_HTML)
  if (kind === 'engine') throw refuse('This is one script from a Unity or Godot project. Export the whole game for Web from the engine, then upload the ZIP.', 'Tell me step by step how to export this project for Web and ZIP it, with index.html at the top level.')
  if (kind === 'script') throw refuse('This is only the script part of a game. A web page needs the HTML around it too.', JUST_HTML)
  throw refuse('This does not look like a web game. It should start with <!DOCTYPE html>.', JUST_HTML)
}

/** A single .jsx, .tsx or .js file dropped on the page goes the same way as pasted code. */
export const isSource = (name) => /\.(jsx|tsx|js|ts|py|txt|md)$/i.test(name)
