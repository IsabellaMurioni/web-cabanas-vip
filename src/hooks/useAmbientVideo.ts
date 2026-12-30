import { useEffect, useRef } from 'react'

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'

/** Conexión con ahorro de datos activado. No todos los navegadores lo informan. */
function savesData() {
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } }
  return connection?.saveData === true
}

/**
 * Reproduce un video solo mientras está en pantalla: así no se descarga antes de tiempo.
 * Queda la foto fija si la persona pidió menos movimiento o ahorra datos.
 * Con `active` en falso (un video tapado dentro de un carrusel) queda en pausa, y al volver empieza de nuevo.
 */
export function useAmbientVideo(active = true) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element || !active || savesData()) return

    if (element.currentTime > 0) element.currentTime = 0

    const reducedMotion = window.matchMedia(REDUCED_MOTION)
    let visible = false

    const update = () => {
      // El navegador puede negarse a reproducir (ahorro de batería): queda la foto.
      if (visible && !reducedMotion.matches) element.play().catch(() => {})
      else element.pause()
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry?.isIntersecting ?? false
        update()
      },
      { rootMargin: '15% 0px' },
    )
    observer.observe(element)
    reducedMotion.addEventListener('change', update)

    return () => {
      observer.disconnect()
      reducedMotion.removeEventListener('change', update)
      element.pause()
    }
  }, [active])

  return ref
}
