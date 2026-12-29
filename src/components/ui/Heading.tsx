import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface HeadingProps {
  /** Texto manuscrito que va arriba del título. */
  eyebrow?: string
  as?: 'h1' | 'h2' | 'h3'
  size?: 'lead' | 'title' | 'display'
  align?: 'left' | 'center'
  className?: string
  /** Usar <em> para la palabra destacada en cursiva. */
  children: ReactNode
}

const sizes = { lead: 'text-lead', title: 'text-title', display: 'text-display' }

export function Heading({
  eyebrow,
  as: Tag = 'h2',
  size = 'title',
  align = 'left',
  className,
  children,
}: HeadingProps) {
  return (
    <div className={cn(align === 'center' && 'text-center', className)}>
      {eyebrow && <p className="mb-5 font-hand text-lg leading-none sm:text-xl">{eyebrow}</p>}
      <Tag className={sizes[size]}>{children}</Tag>
    </div>
  )
}
