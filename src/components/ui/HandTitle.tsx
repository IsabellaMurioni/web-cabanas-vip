import { useAnimation } from '@/hooks/useAnimation'
import { cn } from '@/lib/cn'
import { gsap } from '@/lib/gsap'
import { handwrite } from '@/lib/handwrite'

interface HandTitleProps {
  as?: 'h2' | 'h3'
  /** `inherit` toma el color del texto: para fondos oscuros o que cambian. */
  tone?: 'terracotta' | 'inherit'
  children: string
}

/** Título manuscrito: aparece de izquierda a derecha, como si se estuviera escribiendo. */
export function HandTitle({ as: Tag = 'h3', tone = 'terracotta', children }: HandTitleProps) {
  const ref = useAnimation<HTMLHeadingElement>((title) => {
    gsap
      .timeline({ scrollTrigger: { trigger: title, start: 'clamp(top 85%)', once: true } })
      .add(handwrite(title))
  })

  return (
    <Tag
      ref={ref}
      className={cn(
        'w-fit font-hand text-hand tracking-normal transition-colors duration-1000',
        tone === 'terracotta' && 'text-terracotta',
      )}
    >
      {children}
    </Tag>
  )
}
