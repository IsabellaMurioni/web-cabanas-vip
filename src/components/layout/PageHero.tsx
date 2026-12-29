import type { ReactNode } from 'react'
import { Heading } from '@/components/ui/Heading'
import { MediaSlot } from '@/components/ui/MediaSlot'
import { useAnimation } from '@/hooks/useAnimation'
import { cn } from '@/lib/cn'
import { gsap } from '@/lib/gsap'
import type { Media } from '@/types'

interface PageHeroProps {
  eyebrow?: string
  title: ReactNode
  /** `full` ocupa toda la pantalla (inicio y cada cabaña); `short`, el resto. */
  size?: 'full' | 'short'
  media?: Media
  children?: ReactNode
}

/** Al bajar, la foto y el texto se mueven a distinta velocidad. */
function animateHero(section: HTMLElement) {
  const find = gsap.utils.selector(section)
  const extra = find('[data-hero-extra]')
  if (extra.length) gsap.from(extra, { opacity: 0, y: 24, duration: 1.6, delay: 0.7, ease: 'expo.out' })

  gsap
    .timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: true },
    })
    .to(find('[data-hero-media]'), { yPercent: 18 }, 0)
    .to(find('[data-hero-content]'), { y: 160, opacity: 0 }, 0)
}

export function PageHero({ eyebrow, title, size = 'short', media, children }: PageHeroProps) {
  const ref = useAnimation<HTMLElement>(animateHero)

  return (
    <section
      ref={ref}
      data-dark
      className={cn(
        'relative flex items-end overflow-hidden px-gutter pt-32 pb-24 text-white lg:pb-14',
        size === 'full' ? 'min-h-svh' : 'min-h-[65svh]',
      )}
    >
      <div data-hero-media className="absolute inset-0">
        <MediaSlot tone="brown" media={media} priority className="h-full" />
      </div>
      <div
        className={cn(
          'absolute inset-0 bg-linear-to-t',
          media?.video
            ? 'from-espresso/85 via-espresso/40 to-espresso/55'
            : 'from-espresso/75 via-espresso/20 to-espresso/50',
        )}
      />
      <div data-hero-content className="relative [text-shadow:0_2px_18px_rgb(47_30_17/0.55)]">
        <Heading as="h1" size="display" eyebrow={eyebrow}>
          {title}
        </Heading>
        {children && (
          <div data-hero-extra className="mt-6 max-w-xl">
            {children}
          </div>
        )}
      </div>
    </section>
  )
}
