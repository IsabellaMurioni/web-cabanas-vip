import { useSyncExternalStore } from 'react'

function subscribe(onChange: () => void) {
  window.addEventListener('scroll', onChange, { passive: true })
  return () => window.removeEventListener('scroll', onChange)
}

/** Indica si la página bajó más de `offset` píxeles. */
export function useScrolled(offset = 40) {
  return useSyncExternalStore(subscribe, () => window.scrollY > offset)
}
