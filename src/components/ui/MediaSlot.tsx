import { useAmbientVideo } from '@/hooks/useAmbientVideo'
import { cn } from '@/lib/cn'
import type { Media } from '@/types'

const tones = {
  sand: 'bg-sand',
  cream: 'bg-cream',
  mist: 'bg-mist',
}

export type MediaTone = keyof typeof tones

const PHONE = '(max-width: 47.99rem) and (orientation: portrait)'

interface MediaSlotProps {
  /** Color que se ve mientras carga, o en lugar de la foto si todavía no hay. */
  tone?: MediaTone
  media?: Media
  /** `contain` muestra la foto entera, sin recortes. */
  fit?: 'cover' | 'contain'
  /** Ancho que ocupa en pantalla, para elegir el tamaño de archivo. */
  sizes?: string
  /** Para la foto de portada: se carga antes que el resto. */
  priority?: boolean
  /** En falso, el video queda en pausa. */
  active?: boolean
  className?: string
}

function AmbientVideo({ media, active, className }: { media: Media; active: boolean; className: string }) {
  const ref = useAmbientVideo(active)

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      poster={media.src}
      role="img"
      aria-label={media.alt}
      style={{ objectPosition: media.position }}
      className={className}
    >
      <source src={media.video?.phone} type="video/mp4" media={PHONE} />
      <source src={media.video?.desktop} type="video/mp4" />
    </video>
  )
}

/** Foto o video del sitio. Mientras no tenga contenido, ocupa su lugar con un color liso. */
export function MediaSlot({
  tone = 'sand',
  media,
  fit = 'cover',
  sizes = '100vw',
  priority = false,
  active = true,
  className,
}: MediaSlotProps) {
  if (!media) return <div aria-hidden className={cn('w-full', tones[tone], className)} />

  const classes = cn('w-full', tones[tone], fit === 'cover' ? 'object-cover' : 'object-contain', className)
  if (media.video) return <AmbientVideo media={media} active={active} className={classes} />

  return (
    <img
      src={media.src}
      srcSet={media.srcSet}
      sizes={media.srcSet && sizes}
      alt={media.alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      style={{ objectPosition: media.position }}
      className={classes}
    />
  )
}
