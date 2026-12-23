// "Test play" in the review queue: same sealed frame the public gets.
for (const box of document.querySelectorAll('[data-review]')) {
  box.querySelector('button').addEventListener('click', () => {
    const frame = document.createElement('iframe')
    frame.setAttribute('sandbox', box.dataset.sandbox)
    frame.allow = box.dataset.allow
    frame.name = JSON.stringify({ ip: 1, save: {} })
    frame.src = box.dataset.review
    box.replaceChildren(frame)
    frame.focus()
  })
}
