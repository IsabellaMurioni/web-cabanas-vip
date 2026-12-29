import type { ReactNode } from 'react'
import { useAnimation } from '@/hooks/useAnimation'
import { cn } from '@/lib/cn'
import { gsap, SplitText } from '@/lib/gsap'
import { handwrite } from '@/lib/handwrite'

interface HeadingProps {
  /** Texto manuscrito que va arriba del título. */
  eyebrow?: string
  /** `p` para frases destacadas que no son un título. */
  as?: 'h1' | 'h2' | 'h3' | 'p'
  size?: 'lead' | 'title' | 'display'
  align?: 'left' | 'center'
  className?: string
  /** Usar <em> para la palabra destacada en cursiva. */
  children: ReactNode
}

const sizes = { lead: 'text-lead', title: 'text-title', display: 'text-display' }

/** El título aparece letra por letra, de desenfocado a nítido; los textos largos, por renglón. */
function animateHeading(root: HTMLElement) {
  const title = root.querySelector<HTMLElement>('[data-size]')
  if (!title) return

  const byLine = title.dataset.size === 'lead'
  // El título principal ya está a la vista: no espera al scroll.
  const scrollTrigger =
    title.tagName === 'H1' ? undefined : { trigger: root, start: 'clamp(top 88%)', once: true }

  gsap.set(root, { autoAlpha: 0 })

  SplitText.create(title, {
    type: byLine ? 'lines' : 'words,chars',
    autoSplit: true,
    onSplit: (split) => {
      gsap.set(root, { autoAlpha: 1 })
      const timeline = gsap.timeline({ scrollTrigger, onComplete: () => split.revert() })
      const eyebrow = root.querySelector('[data-eyebrow]')
      if (eyebrow) timeline.add(handwrite(eyebrow), 0)

      return timeline.from(
        byLine ? split.lines : split.chars,
        byLine
          ? { opacity: 0, y: 32, filter: 'blur(12px)', duration: 1.6, ease: 'expo.out', stagger: 0.13 }
          : { opacity: 0, filter: 'blur(8px)', duration: 1.4, ease: 'expo.out', stagger: 0.025 },
        0.1,
      )
    },
  })
}

export function Heading({
  eyebrow,
  as: Tag = 'h2',
  size = 'title',
  align = 'left',
  className,
  children,
}: HeadingProps) {
  const ref = useAnimation<HTMLDivElement>(animateHeading)

  return (
    <div ref={ref} className={cn(align === 'center' && 'text-center [&>[data-eyebrow]]:mx-auto', className)}>
      {eyebrow && (
        <p data-eyebrow className="mb-6 w-fit font-hand text-xl leading-none sm:text-2xl">
          {eyebrow}
        </p>
      )}
      <Tag
        data-size={size}
        className={cn(sizes[size], Tag === 'p' && 'font-serif font-light tracking-[-0.025em] text-balance')}
      >
        {children}
      </Tag>
    </div>
  )
}
