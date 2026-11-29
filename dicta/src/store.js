import { useSyncExternalStore } from 'react'
import { load, save, reload, STORAGE_KEY } from './lib/storage.js'

let state = load()
save(state) // persist the generated profile id on first visit
const listeners = new Set()
const notify = () => listeners.forEach((l) => l())

export function getState() { return state }
export function setState(fn) {
  state = typeof fn === 'function' ? fn(state) : fn
  save(state)
  notify()
}
export function replaceState(next) { setState(next) }

if (typeof window !== 'undefined') {
  // Keep multiple tabs in sync.
  window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_KEY) { state = reload(); notify() }
  })
}

export function useStore() {
  return useSyncExternalStore(
    (cb) => { listeners.add(cb); return () => listeners.delete(cb) },
    () => state,
  )
}
