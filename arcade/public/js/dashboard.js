import { sendCover } from './images.js'

const $ = (sel) => document.querySelector(sel)

for (const button of document.querySelectorAll('[data-delete]')) {
  button.addEventListener('click', async () => {
    if (!confirm(`Delete “${button.dataset.title}”? Its page, files and play count will be gone for good.`)) return
    button.disabled = true
    const res = await fetch(`/api/games/${button.dataset.delete}`, { method: 'DELETE' })
    if (res.ok) button.closest('li').remove()
    else {
      button.disabled = false
      alert((await res.json()).error)
    }
  })
}

$('[data-score-mode]')?.addEventListener('change', (e) => { for (const f of document.querySelectorAll('[data-score-fields]')) f.hidden = !e.target.value })

$('[data-edit]')?.addEventListener('submit', async (e) => {
  e.preventDefault()
  const msg = $('[data-edit-msg]')
  const res = await fetch(`/api/games/${e.target.dataset.edit}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(Object.fromEntries(new FormData(e.target))),
  })
  msg.textContent = res.ok ? 'Saved. The page updates within a minute.' : (await res.json()).error
})

$('[data-edit-cover]')?.addEventListener('change', async (e) => {
  const msg = $('[data-cover-msg]')
  try {
    msg.textContent = 'Saving…'
    const { thumb, waits } = await sendCover(e.target.dataset.editCover, e.target.files[0])
    $('[data-cover-img]').src = thumb
    msg.textContent = waits ? 'Saved. We look at new covers first, so the old one shows until then.' : 'Saved.'
  } catch (err) {
    msg.textContent = err.message || 'That picture could not be read. Try a PNG or JPG.'
  }
})
