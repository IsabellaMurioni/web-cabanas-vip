import { useAnimation } from '@/hooks/useAnimation'
import { gsap } from '@/lib/gsap'
import { handwrite } from '@/lib/handwrite'

interface HandTitleProps {
  as?: 'h2' | 'h3'
  children: string
}

/** Título manuscrito: aparece de izquierda a derecha, como si se estuviera escribiendo. */
export function HandTitle({ as: Tag = 'h3', children }: HandTitleProps) {
  const ref = useAnimation<HTMLHeadingElement>((title) => {
    gsap
      .timeline({ scrollTrigger: { trigger: title, start: 'clamp(top 85%)', once: true } })
      .add(handwrite(title))
  })

  return (
    <Tag ref={ref} className="w-fit font-hand text-hand tracking-normal text-toffee">
      {children}
    </Tag>
  )
}
