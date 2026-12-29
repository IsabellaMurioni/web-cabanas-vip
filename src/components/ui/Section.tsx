import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

const tones = {
  white: 'bg-white text-brown',
  peach: 'bg-peach-light text-brown',
  dark: 'bg-espresso text-white',
}

interface SectionProps {
  tone?: keyof typeof tones
  id?: string
  className?: string
  children: ReactNode
}

export function Section({ tone = 'white', id, className, children }: SectionProps) {
  return (
    <section
      id={id}
      data-dark={tone === 'dark' || undefined}
      className={cn('px-gutter py-section', tones[tone], className)}
    >
      <div className="mx-auto max-w-[100rem]">{children}</div>
    </section>
  )
}
