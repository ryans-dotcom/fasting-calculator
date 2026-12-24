// A score made before signing up is waiting in this browser. Point the way back to it.
const box = document.querySelector('[data-kept]')
let kept = {}
try { kept = JSON.parse(localStorage.getItem('scores')) ?? {} } catch { /* nothing kept */ }
const [first] = Object.values(kept).filter((s) => s?.slug && s?.title)
if (box && first) {
  const link = Object.assign(document.createElement('a'), { href: `/game/${encodeURIComponent(first.slug)}`, textContent: first.title })
  box.append('Your score in ', link, ' is still waiting. Open the game to save it.')
  box.hidden = false
}
