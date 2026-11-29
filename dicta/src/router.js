import { useEffect, useState } from 'react'

function current() {
  const h = (typeof location !== 'undefined' ? location.hash : '').replace(/^#\/?/, '')
  return h.split('?')[0]
}
export function navigate(path) {
  const target = '#/' + path.replace(/^\//, '')
  if (location.hash === target) window.dispatchEvent(new HashChangeEvent('hashchange'))
  else location.hash = target
  window.scrollTo(0, 0)
}
export function useRoute() {
  const [route, setRoute] = useState(current())
  useEffect(() => {
    const on = () => setRoute(current())
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return route
}
