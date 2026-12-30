import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/cn'
import type { Media } from '@/types'
import { IconButton } from './IconButton'
import { MediaSlot } from './MediaSlot'

const SECONDS = 6
const SWIPE = 40

interface CarouselProps {
  items: Media[]
  /** Nombre del grupo de fotos, para lectores de pantalla. */
  label: string
  sizes?: string
  /** Proporción o alto de la foto. */
  className?: string
}

/** Fotos y videos que cambian solos cada seis segundos, con flechas y pausa. En el celular también se deslizan. */
export function Carousel({ items, label, sizes, className }: CarouselProps) {
  const root = useRef<HTMLDivElement>(null)
  const touchStart = useRef<number | null>(null)
  const [current, setCurrent] = useState(0)
  const [visible, setVisible] = useState(false)
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const count = items.length
  const move = (step: number) => setCurrent((index) => (index + step + count) % count)

  // El tiempo corre cuando la foto ya entró en la parte alta de la pantalla: así siempre se empieza por la primera.
  useEffect(() => {
    if (!root.current) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry?.isIntersecting ?? false), {
      rootMargin: '-10% 0px -45%',
    })
    observer.observe(root.current)
    return () => observer.disconnect()
  }, [])

  // Al depender de `current`, tocar una flecha vuelve a contar desde cero.
  useEffect(() => {
    if (!playing || !visible || count < 2) return
    const timer = window.setTimeout(() => setCurrent((current + 1) % count), SECONDS * 1000)
    return () => window.clearTimeout(timer)
  }, [current, playing, visible, count])

  return (
    <div ref={root} role="group" aria-roledescription="carrusel" aria-label={label}>
      <div
        className={cn('relative overflow-hidden', className)}
        onTouchStart={(event) => (touchStart.current = event.touches[0]?.clientX ?? null)}
        onTouchEnd={(event) => {
          const distance = (event.changedTouches[0]?.clientX ?? 0) - (touchStart.current ?? 0)
          if (touchStart.current !== null && Math.abs(distance) > SWIPE) move(distance < 0 ? 1 : -1)
          touchStart.current = null
        }}
      >
        {items.map((media, index) => (
          <div
            key={media.src}
            aria-hidden={index !== current}
            // La nueva aparece encima; la anterior se va recién cuando quedó tapada.
            className={cn(
              'absolute inset-0 transition-opacity ease-out',
              index === current ? 'z-10 opacity-100 duration-1000' : 'opacity-0 delay-1000 duration-0',
            )}
          >
            <MediaSlot media={media} sizes={sizes} active={index === current} className="h-full" />
          </div>
        ))}
      </div>

      {count > 1 && (
        <div className="mt-4 flex items-center justify-between gap-4">
          <p className="text-sm tabular-nums" aria-live={playing ? 'off' : 'polite'}>
            {current + 1} / {count}
          </p>
          <div className="flex gap-3">
            <IconButton
              icon={playing ? Pause : Play}
              label={playing ? 'Pausar' : 'Reproducir'}
              onClick={() => setPlaying((value) => !value)}
              className="border-transparent"
            />
            <IconButton icon={ArrowLeft} label="Foto anterior" onClick={() => move(-1)} />
            <IconButton icon={ArrowRight} label="Foto siguiente" onClick={() => move(1)} />
          </div>
        </div>
      )}
    </div>
  )
}
