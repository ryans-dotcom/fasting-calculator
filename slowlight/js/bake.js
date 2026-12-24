// Paints cube maps a tile at a time, so a whole new star system can be built while the player is in hyperspace.
import * as THREE from 'three'

const geo = new THREE.BufferGeometry()
geo.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3))
geo.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2))
const mesh = new THREE.Mesh(geo); mesh.frustumCulled = false
const scene = new THREE.Scene(); scene.add(mesh)
const cam = new THREE.Camera()

export function drawFull(renderer, material, target, face = 0) {
  mesh.material = material
  renderer.setRenderTarget(target, face)
  renderer.render(scene, cam)
}
export const fullscreen = { mesh, scene, cam }

export function cubeTarget(size, { type = THREE.UnsignedByteType, format = THREE.RGBAFormat, mips = true } = {}) {
  const t = new THREE.WebGLCubeRenderTarget(size, { type, format, depthBuffer: false, generateMipmaps: false, magFilter: THREE.LinearFilter, minFilter: mips ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter, colorSpace: THREE.NoColorSpace })
  t.scissorTest = true; t.userData = { mips }
  t.texture.anisotropy = mips ? 4 : 1
  return t
}

export class Baker {
  constructor(renderer) { this.r = renderer; this.jobs = []; this.done = 0; this.total = 0 }
  // tiles: how many slices each face is cut into (more = gentler on the frame rate)
  cube(target, material, tiles = 4, before) {
    const n = target.width
    for (let f = 0; f < 6; f++) for (let i = 0; i < tiles; i++) this.push(() => {
      if (f === 0 && i === 0 && before) before()
      material.uniforms.uFace.value = f; material.uniforms.uRes.value = n
      const y0 = Math.round(n * i / tiles), y1 = Math.round(n * (i + 1) / tiles)
      target.viewport.set(0, 0, n, n); target.scissor.set(0, y0, n, y1 - y0)
      const last = target.userData.mips && f === 5 && i === tiles - 1
      target.texture.generateMipmaps = last
      drawFull(this.r, material, target, f)
      target.texture.generateMipmaps = false
    })
  }
  push(fn) { this.jobs.push(fn); this.total++ }
  get busy() { return this.jobs.length > 0 }
  get progress() { return this.total ? this.done / this.total : 1 }
  step(n) {
    const ac = this.r.autoClear; this.r.autoClear = false
    while (n-- > 0 && this.jobs.length) { this.jobs.shift()(); this.done++ }
    if (!this.jobs.length) this.done = this.total = 0
    this.r.autoClear = ac; this.r.setRenderTarget(null)
  }
}
