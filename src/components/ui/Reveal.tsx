import type { ReactNode, Ref } from 'react'
import { useAnimation } from '@/hooks/useAnimation'
import { gsap, ScrollTrigger } from '@/lib/gsap'

interface RevealProps {
  as?: 'div' | 'ul' | 'dl'
  className?: string
  children: ReactNode
}

/** Sus hijos aparecen de abajo hacia arriba, uno tras otro, al entrar en pantalla. */
export function Reveal({ as = 'div', className, children }: RevealProps) {
  const ref = useAnimation<HTMLElement>((element) => {
    const items = Array.from(element.children)
    gsap.set(items, { opacity: 0, y: 48 })
    ScrollTrigger.batch(items, {
      // Apenas asoma: hay textos fijos muy cerca del borde inferior.
      start: 'clamp(top bottom)',
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          duration: 1.5,
          ease: 'expo.out',
          stagger: 0.12,
          clearProps: 'opacity,transform',
        }),
    })
  })

  const Tag = as as 'div'
  return (
    <Tag ref={ref as Ref<HTMLDivElement>} className={className}>
      {children}
    </Tag>
  )
}
