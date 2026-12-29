import { useAnimation } from '@/hooks/useAnimation'
import { gsap } from '@/lib/gsap'
import { handwrite } from '@/lib/handwrite'

/** Título manuscrito: aparece de izquierda a derecha, como si se estuviera escribiendo. */
export function HandTitle({ children }: { children: string }) {
  const ref = useAnimation<HTMLHeadingElement>((title) => {
    gsap
      .timeline({ scrollTrigger: { trigger: title, start: 'clamp(top 85%)', once: true } })
      .add(handwrite(title))
  })

  return (
    <h3 ref={ref} className="w-fit font-hand text-hand tracking-normal text-terracotta">
      {children}
    </h3>
  )
}
