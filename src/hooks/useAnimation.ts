import { useLayoutEffect, useRef } from 'react'
import { gsap } from '@/lib/gsap'

/**
 * Anima un elemento con GSAP y deshace todo al salir de la página.
 * No corre si la persona pidió menos movimiento: el contenido se ve igual, quieto.
 */
export function useAnimation<T extends HTMLElement>(animate: (element: T) => void) {
  const ref = useRef<T>(null)
  const initial = useRef(animate)

  useLayoutEffect(() => {
    const element = ref.current
    if (!element) return

    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => initial.current(element))
    return () => media.revert()
  }, [])

  return ref
}
