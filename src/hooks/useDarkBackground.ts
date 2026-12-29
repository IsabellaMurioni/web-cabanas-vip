import { useSyncExternalStore } from 'react'

/** Altura, en píxeles, donde se mira el fondo: el centro de la barra de navegación. */
const PROBE_Y = 42

function subscribe(onChange: () => void) {
  // Los fondos también cambian sin scroll: al navegar o cuando una sección cambia de color.
  const observer = new MutationObserver(onChange)
  observer.observe(document.body, { subtree: true, childList: true, attributeFilter: ['data-dark'] })
  window.addEventListener('scroll', onChange, { passive: true })
  window.addEventListener('resize', onChange)
  return () => {
    observer.disconnect()
    window.removeEventListener('scroll', onChange)
    window.removeEventListener('resize', onChange)
  }
}

function isDark() {
  return Array.from(document.querySelectorAll('[data-dark]')).some((element) => {
    const { top, bottom } = element.getBoundingClientRect()
    return top <= PROBE_Y && bottom > PROBE_Y
  })
}

/** Indica si detrás de la barra hay un fondo oscuro, marcado con `data-dark`. */
export function useDarkBackground() {
  return useSyncExternalStore(subscribe, isDark)
}
