import type { ReactNode } from 'react'
import { Heading } from '@/components/ui/Heading'
import { MediaSlot } from '@/components/ui/MediaSlot'
import { cn } from '@/lib/cn'

interface PageHeroProps {
  eyebrow?: string
  title: ReactNode
  /** `full` ocupa toda la pantalla (inicio); `short` es para páginas internas. */
  size?: 'full' | 'short'
  children?: ReactNode
}

export function PageHero({ eyebrow, title, size = 'short', children }: PageHeroProps) {
  return (
    <section
      className={cn(
        'relative flex items-end overflow-hidden px-gutter pt-32 pb-24 text-cream lg:pb-14',
        size === 'full' ? 'min-h-svh' : 'min-h-[65svh]',
      )}
    >
      <MediaSlot tone="brown" className="absolute inset-0 h-full" />
      <div className="absolute inset-0 bg-linear-to-t from-espresso/75 to-espresso/15" />
      <div className="relative">
        <Heading as="h1" size="display" eyebrow={eyebrow}>
          {title}
        </Heading>
        {children && <div className="mt-6 max-w-xl">{children}</div>}
      </div>
    </section>
  )
}
