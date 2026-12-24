// node pack-text.mjs <out folder>: writes the models as text, for hosts that refuse to serve .glb files.
import { readFileSync, writeFileSync } from 'node:fs'
const out = process.argv[2] || new URL('../assets', import.meta.url).pathname
for (const f of ['ship.glb', 'props.glb']) writeFileSync(`${out}/${f}.json`, JSON.stringify({ glb: readFileSync(new URL('../assets/' + f, import.meta.url)).toString('base64') }))
