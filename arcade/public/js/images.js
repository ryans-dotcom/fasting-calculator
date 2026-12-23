/** Crops any picture to a 1280 × 800 cover and returns it as a small WebP (or JPEG) file. */
export async function toCover(source) {
  const bitmap = await createImageBitmap(source)
  const W = 1280, H = 800
  const canvas = Object.assign(document.createElement('canvas'), { width: W, height: H })
  const ctx = canvas.getContext('2d')
  ctx.imageSmoothingQuality = 'high'
  const scale = Math.max(W / bitmap.width, H / bitmap.height)
  if (bitmap.height > bitmap.width * 1.1) {
    // Tall games: show the whole screen in the middle over a blurred copy, instead of a thin slice.
    ctx.filter = 'blur(40px) brightness(.6)'
    ctx.drawImage(bitmap, (W - bitmap.width * scale) / 2, (H - bitmap.height * scale) / 2, bitmap.width * scale, bitmap.height * scale)
    ctx.filter = 'none'
    const fit = H / bitmap.height
    ctx.drawImage(bitmap, (W - bitmap.width * fit) / 2, 0, bitmap.width * fit, H)
  } else {
    ctx.drawImage(bitmap, (W - bitmap.width * scale) / 2, (H - bitmap.height * scale) / 2, bitmap.width * scale, bitmap.height * scale)
  }
  const blob = (type, q) => new Promise((ok) => canvas.toBlob(ok, type, q))
  const webp = await blob('image/webp', 0.85)
  return webp?.type === 'image/webp' ? webp : blob('image/jpeg', 0.88)
}

export async function sendCover(gameId, source) {
  const res = await fetch(`/api/games/${gameId}/cover`, { method: 'PUT', body: await toCover(source) })
  const out = await res.json()
  if (!res.ok) throw new Error(out.error)
  return out.thumb
}
