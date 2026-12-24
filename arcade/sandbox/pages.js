// Turns what the site answers into pages that can be shown inside a sealed frame: styles, scripts,
// pictures and whole games are written into the page itself, because the frame cannot load anything.
import { asset } from './platform.js'

const INSIDE = asset('inside.js')
const text = (data) => new TextDecoder().decode(data)
const script = (code) => code.replace(/<\/(script)/gi, '<\\/$1').replace(/<!--/g, '<\\!--')
const json = (v) => JSON.stringify(v).replace(/</g, '\\u003c')

export function dataUrl({ data, type }) {
  let s = ''
  for (let i = 0; i < data.length; i += 0x8000) s += String.fromCharCode(...data.subarray(i, i + 0x8000))
  return `data:${type.split(';')[0]};base64,${btoa(s)}`
}
const from = (res) => (res.status === 200 ? { data: res.body, type: res.headers['content-type'] ?? 'application/octet-stream' } : null)

async function replaceAll(source, pattern, make) {
  const found = [...source.matchAll(pattern)]
  const made = await Promise.all(found.map((m) => make(...m)))
  let out = ''
  let at = 0
  found.forEach((m, i) => { out += source.slice(at, m.index) + made[i]; at = m.index + m[0].length })
  return out + source.slice(at)
}

const styles = {}
function siteCss(touch) {
  return (styles[touch] ??= text(asset('/css/site.css').data)
    .replace(/url\(['"]?(\/[^'")]+)['"]?\)/g, (all, path) => { const a = asset(path); return a ? `url(${dataUrl(a)})` : all })
    // A mouse cannot pretend to be a finger, so the phone and tablet views switch the touch layout on directly.
    .replaceAll('(pointer: coarse)', touch ? '(min-width: 0px)' : '(pointer: coarse)'))
}

const pictures = new Map()
export async function picture(site, who, url) {
  if (!pictures.has(url)) {
    const p = from(await site.visit(who, url))
    if (!p) return 'data:,'
    pictures.set(url, dataUrl(p))
  }
  return pictures.get(url)
}
export const forgetPictures = () => pictures.clear()

/** A page of the site, ready to show. */
export async function sitePage(site, who, html, boot) {
  const doc = new DOMParser().parseFromString(html, 'text/html')
  for (const el of doc.querySelectorAll('link:not([rel=stylesheet]), script[src^="http"], meta[http-equiv]')) el.remove()
  for (const el of doc.querySelectorAll('link[rel=stylesheet]')) el.replaceWith(Object.assign(doc.createElement('style'), { textContent: siteCss(boot.touch) }))
  for (const el of doc.querySelectorAll('script[src]')) {
    const code = asset(new URL(el.getAttribute('src'), boot.url).pathname)
    el.replaceWith(Object.assign(doc.createElement('script'), { textContent: code ? script(text(code.data)) : '' }))
  }
  await Promise.all([
    ...[...doc.querySelectorAll('img[src^="/"]')].map(async (el) => el.setAttribute('src', await picture(site, who, el.getAttribute('src')))),
    ...[...doc.querySelectorAll('[style*="url("]')].map(async (el) => el.setAttribute('style', await replaceAll(el.getAttribute('style'), /url\(["']?(\/[^"')]+)["']?\)/g, async (_, u) => `url(${await picture(site, who, u)})`))),
  ])
  const first = `<script>window.__boot=${json(boot)}</script><script>${script(text(INSIDE.data))}</script>`
  return `<!DOCTYPE html>${doc.documentElement.outerHTML.replace(/<head>/, () => `<head>${first}`)}`
}

/** What a multi-file game sees when its own code asks for one of its files. */
const LOADER = `(function(){var F=window.__files;delete window.__files;var find=function(u){u=String(u&&u.url||u);if(/^(data|blob|https?):/.test(u)&&u.indexOf(F.base)!==0)return;var p=[];u.replace(F.base,"").split(/[?#]/)[0].split("/").forEach(function(x){if(x==="..")p.pop();else if(x&&x!==".")p.push(x)});p=p.join("/");try{p=decodeURIComponent(p)}catch(e){}return F.files[p]};
var bin=function(d){var c=d.indexOf(","),s=atob(d.slice(c+1)),b=new Uint8Array(s.length);for(var i=0;i<s.length;i++)b[i]=s.charCodeAt(i);return new Blob([b],{type:d.slice(5,c).split(";")[0]})};
var urls={},url=function(d){return urls[d.length+d.slice(-60)]||(urls[d.length+d.slice(-60)]=URL.createObjectURL(bin(d)))};
var f0=window.fetch;window.fetch=function(u,o){var d=find(u);return d?Promise.resolve(new Response(bin(d))):f0.call(this,u,o)};
[[HTMLImageElement,"src"],[HTMLMediaElement,"src"],[HTMLScriptElement,"src"],[HTMLSourceElement,"src"]].forEach(function(x){var p=Object.getOwnPropertyDescriptor(x[0].prototype,x[1]);Object.defineProperty(x[0].prototype,x[1],{configurable:true,get:p.get,set:function(v){var d=find(v);p.set.call(this,d||v)}})});
var X=XMLHttpRequest.prototype,open=X.open;X.open=function(m,u){var d=find(u),a=[].slice.call(arguments);if(d)a[1]=url(d);return open.apply(this,a)};
var W0=window.Worker;if(W0)window.Worker=function(u,o){var d=find(u);return new W0(d?url(d):u,o)};
})()`

/**
 * Module scripts find each other by address, and nothing here has one. So every local file gets a
 * made-up name, and an import map, written before the first module runs, says where its code is.
 */
const MODULES = `(function(){var M=window.__modules;delete window.__modules;var at={},map={},k;
for(k in M.code)at[k]=map["ip:/"+k]=URL.createObjectURL(new Blob([M.code[k]],{type:"text/javascript"}));
for(k in M.map)map[k]=at[M.map[k]]||M.map[k];
var s=document.createElement("script");s.type="importmap";s.textContent=JSON.stringify({imports:map});document.currentScript.after(s)})()`

/** A whole game in one page. */
export async function gamePage(site, who, address) {
  const [, , version, ...rest] = new URL(address, 'https://x.test').pathname.split('/')
  const page = await site.visit(who, address)
  if (page.status !== 200) return '<p style="font:16px sans-serif;color:#fff">This game file does not exist.</p>'
  const entry = decodeURIComponent(rest.join('/')) || 'index.html'
  const load = async (path) => from(await site.visit(who, `/g/${version}/${path.split('/').map(encodeURIComponent).join('/')}`))
  const resolve = (base, rel) => {
    if (/^([a-z]+:|\/\/|#)/i.test(rel)) return null
    const path = decodeURIComponent(new URL(rel, `https://x.test/${base}`).pathname.slice(1))
    return all.has(path) ? path : null
  }
  const all = new Set(await site.gameFiles(version))
  const css = (source, base) => replaceAll(source, /url\(\s*["']?([^"')]+)["']?\s*\)/g, async (whole, rel) => {
    const path = resolve(base, rel)
    return path ? `url(${dataUrl(await load(path))})` : whole
  })
  // "./game.js" inside a module becomes the made-up name of that file.
  const named = (source, base) => source.replace(/(\bfrom\s*|\bimport\s*\(?\s*)(["'])(\.{0,2}\/[^"'\n]+)\2/g, (whole, start, q, rel) => {
    const path = resolve(base, rel)
    return path ? `${start}${q}ip:/${path}${q}` : whole
  })
  const isModule = (attributes) => /\btype=["']?module\b/i.test(attributes)
  const used = new Set([entry])
  let html = text(page.body)
  let modules = null
  if (/<script\b[^>]*\btype=["']?module\b/i.test(html)) {
    modules = { code: {}, map: {} }
    html = html.replace(/<script\b[^>]*\btype=["']?importmap\b[^>]*>([\s\S]*?)<\/script>/gi, (whole, source) => {
      try { for (const [name, url] of Object.entries(JSON.parse(source).imports ?? {})) modules.map[name] = resolve(entry, url) ?? url } catch { /* a broken map maps nothing */ }
      return ''
    })
    html = html.replace(/(<script\b(?![^>]*\ssrc=)([^>]*)>)([\s\S]*?)<\/script>/gi, (whole, open, attributes, source) => (isModule(attributes) ? `${open}${named(source, entry)}</script>` : whole))
    for (const path of all) if (/\.m?js$/i.test(path)) { modules.code[path] = named(text((await load(path)).data), path); used.add(path) }
  }
  html = await replaceAll(html, /<script\b([^>]*?)\ssrc=["']?([^"'\s>]+)["']?([^>]*)>\s*<\/script>/gi, async (whole, a, rel, b) => {
    const path = resolve(entry, rel)
    if (path) used.add(path)
    return path ? `<script${(a + b).replace(/\s(crossorigin|integrity)(=["'][^"']*["'])?/gi, '')}>${script(modules && isModule(a + b) ? modules.code[path] : text((await load(path)).data))}</script>` : whole
  })
  if (modules) html = html.replace(/<meta charset="utf-8">/, (m) => `${m}<script>window.__modules=${json(modules)};${MODULES}</script>`)
  html = await replaceAll(html, /<link\b[^>]*rel=["']?stylesheet["']?[^>]*>/gi, async (whole) => {
    const path = resolve(entry, whole.match(/href=["']?([^"'\s>]+)/i)?.[1] ?? '#')
    return path ? `<style>${await css(text((await load(path)).data), path)}</style>` : whole
  })
  html = await replaceAll(html, /(<(?:img|audio|video|source|image)\b[^>]*?\s(?:src|poster|href)=)["']?([^"'\s>]+)["']?/gi, async (whole, start, rel) => {
    const path = resolve(entry, rel)
    return path ? `${start}"${dataUrl(await load(path))}"` : whole
  })
  html = await css(html, entry)
  const others = [...all].filter((p) => !used.has(p) && !/\.(css|woff2?|html?)$/i.test(p) && !/cover\.webp$/.test(p))
  if (!others.length) return html
  const table = Object.fromEntries(await Promise.all(others.map(async (p) => [p, dataUrl(await load(p))])))
  const folder = entry.slice(0, entry.lastIndexOf('/') + 1)
  const relative = Object.fromEntries(Object.entries(table).map(([p, d]) => [p.startsWith(folder) ? p.slice(folder.length) : p, d]))
  return html.replace(/<meta charset="utf-8">/, (m) => `${m}<script>window.__files=${json({ base: document.baseURI.replace(/[^/]*$/, ''), files: relative })};${LOADER}</script>`)
}
