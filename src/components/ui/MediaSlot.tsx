import { cn } from '@/lib/cn'

const tones = {
  stone: 'bg-stone',
  rose: 'bg-rose',
  terracotta: 'bg-terracotta',
  brown: 'bg-brown',
}

export type MediaTone = keyof typeof tones

interface MediaSlotProps {
  tone?: MediaTone
  src?: string
  alt?: string
  /** `contain` muestra la foto entera, sin recortes. */
  fit?: 'cover' | 'contain'
  className?: string
}

/** Foto del sitio. Mientras no tenga `src`, ocupa su lugar con un color liso. */
export function MediaSlot({ tone = 'stone', src, alt = '', fit = 'cover', className }: MediaSlotProps) {
  if (!src) return <div aria-hidden className={cn('w-full', tones[tone], className)} />

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={cn('w-full', fit === 'cover' ? 'object-cover' : 'object-contain', className)}
    />
  )
}
