import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useCallback, useRef, useState } from 'react'
import type { Photo } from '@/types'
import { IconButton } from './IconButton'
import { MediaSlot, type MediaTone } from './MediaSlot'
import { PhotoViewer } from './PhotoViewer'

const tones: MediaTone[] = ['sand', 'mist', 'cream']
const toneFor = (index: number) => tones[index % tones.length]

/** Fotos grandes que se deslizan de costado. Si son de varias cabañas, los nombres llevan a cada una. Al tocar una, se ve entera en pantalla completa. */
export function Gallery({ photos }: { photos: Photo[] }) {
  const track = useRef<HTMLUListElement>(null)
  const [current, setCurrent] = useState(0)
  const [viewing, setViewing] = useState<number | null>(null)

  const units = [...new Set(photos.flatMap(({ unit }) => unit ?? []))]

  const goTo = useCallback((index: number, behavior: ScrollBehavior = 'smooth') => {
    const list = track.current
    const slide = list?.children[index] as HTMLElement | undefined
    if (!list || !slide) return
    list.scrollTo({ left: slide.offsetLeft - (list.clientWidth - slide.offsetWidth) / 2, behavior })
  }, [])

  function updateCurrent() {
    const list = track.current
    if (!list) return
    const center = list.scrollLeft + list.clientWidth / 2
    const distances = Array.from(list.children, (child) => {
      const slide = child as HTMLElement
      return Math.abs(slide.offsetLeft + slide.offsetWidth / 2 - center)
    })
    setCurrent(distances.indexOf(Math.min(...distances)))
  }

  const closeViewer = () => {
    if (viewing !== null) goTo(viewing, 'instant')
    setViewing(null)
  }

  return (
    <section aria-label="Fotos" className="overflow-hidden pb-section [--slide:min(86vw,117svh)]">
      {units.length > 1 && (
        <div
          role="group"
          aria-label="Ir a las fotos de"
          className="mx-auto mb-6 flex w-(--slide) flex-wrap gap-x-7 gap-y-1"
        >
          {units.map((unit) => (
            <button
              key={unit}
              type="button"
              aria-pressed={photos[current]?.unit === unit}
              onClick={() => goTo(photos.findIndex((photo) => photo.unit === unit))}
              className="min-h-11 border-b-2 border-transparent text-lg transition-colors duration-300 hover:border-caramel aria-pressed:border-bark aria-pressed:font-medium"
            >
              {unit}
            </button>
          ))}
        </div>
      )}

      <ul
        ref={track}
        onScroll={updateCurrent}
        className="relative flex snap-x snap-mandatory gap-3 overflow-x-auto px-[calc((100%-var(--slide))/2)] [scrollbar-width:none] sm:gap-5"
      >
        {photos.map((photo, index) => (
          <li key={photo.label} className="w-(--slide) shrink-0 snap-center">
            <button
              type="button"
              aria-label={`Ampliar foto: ${photo.label}`}
              onClick={() => setViewing(index)}
              className="block w-full cursor-zoom-in focus-visible:-outline-offset-8"
            >
              <MediaSlot media={photo.media} tone={toneFor(index)} className="aspect-[4/5] sm:aspect-[3/2]" />
            </button>
          </li>
        ))}
      </ul>

      <div className="mx-auto mt-6 flex w-(--slide) items-center justify-between gap-6">
        <p className="flex items-baseline gap-4" aria-live="polite">
          <span className="font-serif text-lead font-light">{photos[current]?.label}</span>
          <span className="text-sm whitespace-nowrap tabular-nums">
            {current + 1} / {photos.length}
          </span>
        </p>
        <div className="flex gap-3">
          <IconButton
            icon={ArrowLeft}
            label="Foto anterior"
            disabled={current === 0}
            onClick={() => goTo(current - 1)}
          />
          <IconButton
            icon={ArrowRight}
            label="Foto siguiente"
            disabled={current === photos.length - 1}
            onClick={() => goTo(current + 1)}
          />
        </div>
      </div>

      <PhotoViewer photos={photos} index={viewing} onChange={setViewing} onClose={closeViewer} />
    </section>
  )
}
