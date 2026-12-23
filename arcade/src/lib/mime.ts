const TYPES: Record<string, string> = {
  html: 'text/html; charset=utf-8', htm: 'text/html; charset=utf-8',
  js: 'text/javascript; charset=utf-8', mjs: 'text/javascript; charset=utf-8',
  css: 'text/css; charset=utf-8', json: 'application/json; charset=utf-8', map: 'application/json; charset=utf-8',
  webmanifest: 'application/manifest+json', wasm: 'application/wasm',
  txt: 'text/plain; charset=utf-8', md: 'text/plain; charset=utf-8', csv: 'text/csv; charset=utf-8', xml: 'text/xml; charset=utf-8',
  png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp', avif: 'image/avif',
  svg: 'image/svg+xml', ico: 'image/x-icon', bmp: 'image/bmp',
  mp3: 'audio/mpeg', ogg: 'audio/ogg', oga: 'audio/ogg', opus: 'audio/ogg', wav: 'audio/wav', m4a: 'audio/mp4', aac: 'audio/aac', flac: 'audio/flac',
  mp4: 'video/mp4', webm: 'video/webm', ogv: 'video/ogg',
  woff: 'font/woff', woff2: 'font/woff2', ttf: 'font/ttf', otf: 'font/otf',
}

/** Plain data files used by Unity, Godot, Phaser, Three.js, Construct and friends. */
const BINARY = [
  'bin', 'data', 'dat', 'pck', 'unityweb', 'bundle', 'assetbundle', 'mem', 'symbols', 'glb', 'gltf', 'obj', 'mtl', 'fbx', 'stl', 'ply',
  'hdr', 'exr', 'ktx', 'ktx2', 'basis', 'dds', 'pvr', 'atlas', 'fnt', 'tmx', 'tsx', 'tmj', 'tsj', 'ldtk', 'glsl', 'vert', 'frag', 'wgsl',
  'mid', 'midi', 'sf2', 'mod', 'xm', 'it', 'yaml', 'yml', 'toml', 'ini', 'cfg', 'lua', 'py', 'pyc', 'love', 'rpgmvp', 'rpgmvo', 'skel', 'riv', 'lottie',
]

const extension = (path: string) => path.slice(path.lastIndexOf('/') + 1).toLowerCase().split('.').slice(1).pop() ?? ''

export interface ContentType {
  type: string
  /** Set for files a game engine shipped pre-compressed, such as Unity's build.wasm.br. */
  encoding?: 'br' | 'gzip'
}

export function contentTypeFor(path: string): ContentType {
  const ext = extension(path)
  if (ext === 'br' || ext === 'gz') {
    const inner = contentTypeFor(path.slice(0, -(ext.length + 1)))
    return { type: inner.type, encoding: ext === 'br' ? 'br' : 'gzip' }
  }
  return { type: TYPES[ext] ?? 'application/octet-stream' }
}

export function isAllowedGameFile(path: string): boolean {
  const ext = extension(path)
  if (ext === 'br' || ext === 'gz') return isAllowedGameFile(path.slice(0, -(ext.length + 1)))
  return ext in TYPES || BINARY.includes(ext)
}

export const isHtml = (path: string) => /\.html?$/i.test(path)
