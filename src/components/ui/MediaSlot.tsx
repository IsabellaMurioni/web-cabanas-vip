import { useAmbientVideo } from '@/hooks/useAmbientVideo'
import { cn } from '@/lib/cn'
import type { Media } from '@/types'

const tones = {
  stone: 'bg-stone',
  rose: 'bg-rose',
  terracotta: 'bg-terracotta',
  brown: 'bg-brown',
}

export type MediaTone = keyof typeof tones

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
  className?: string
}

function AmbientVideo({ media, className }: { media: Media; className: string }) {
  const ref = useAmbientVideo()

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
      {media.video?.large && <source src={media.video.large} type="video/mp4" media="(min-width: 1024px)" />}
      <source src={media.video?.small} type="video/mp4" />
    </video>
  )
}

/** Foto o video del sitio. Mientras no tenga contenido, ocupa su lugar con un color liso. */
export function MediaSlot({
  tone = 'stone',
  media,
  fit = 'cover',
  sizes = '100vw',
  priority = false,
  className,
}: MediaSlotProps) {
  if (!media) return <div aria-hidden className={cn('w-full', tones[tone], className)} />

  const classes = cn('w-full', tones[tone], fit === 'cover' ? 'object-cover' : 'object-contain', className)
  if (media.video) return <AmbientVideo media={media} className={classes} />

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
