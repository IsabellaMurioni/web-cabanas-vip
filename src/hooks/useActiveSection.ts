import { useEffect, useRef, useState } from 'react'

/** Indica cuál de los hijos con `data-section` está pasando por el medio de la pantalla. */
export function useActiveSection<T extends HTMLElement>(initial: string) {
  const ref = useRef<T>(null)
  const [active, setActive] = useState(initial)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.find((entry) => entry.isIntersecting)?.target
        if (current instanceof HTMLElement && current.dataset.section) setActive(current.dataset.section)
      },
      { rootMargin: '-55% 0px -45% 0px' },
    )
    ref.current?.querySelectorAll('[data-section]').forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return [ref, active] as const
}
