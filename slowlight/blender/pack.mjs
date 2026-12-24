// Merge the shards and store numbers compactly (KHR_mesh_quantization, which three.js reads without a decoder).
// npm i --no-save @gltf-transform/core @gltf-transform/functions @gltf-transform/extensions
import { NodeIO, Logger } from '@gltf-transform/core'
import { KHRMeshQuantization } from '@gltf-transform/extensions'
import { mergeDocuments, unpartition, prune, dedup, weld, quantize, convertPrimitiveToTriangles } from '@gltf-transform/functions'
import { statSync } from 'node:fs'
const [out, ...ins] = process.argv.slice(2)
const io = new NodeIO().registerExtensions([KHRMeshQuantization])
const doc = await io.read(ins[0])
doc.setLogger(new Logger(Logger.Verbosity.ERROR))
for (const f of ins.slice(1)) mergeDocuments(doc, await io.read(f))
const [scene, ...rest] = doc.getRoot().listScenes()
for (const s of rest) { s.listChildren().forEach(c => scene.addChild(c)); s.dispose() }
await doc.transform(dedup({ propertyTypes: ['Accessor', 'Mesh'] }), weld(), quantize({ quantizePosition: 14, quantizeNormal: 8, quantizeTexcoord: 14, quantizeColor: 8, quantizationVolume: 'mesh' }), prune({ keepAttributes: true }), unpartition())
await io.write(out, doc)
let tris = 0; for (const m of doc.getRoot().listMeshes()) for (const p of m.listPrimitives()) tris += p.getIndices().getCount() / 3
console.log(out.split('/').pop(), doc.getRoot().listMeshes().length, 'meshes', Math.round(tris / 1000) + 'k tris', Math.round(statSync(out).size / 1024) + ' KB')
