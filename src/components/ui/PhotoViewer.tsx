import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { useRef, type KeyboardEvent, type TouchEvent } from 'react'
import { useModal } from '@/hooks/useModal'
import type { Photo } from '@/types'
import { IconButton } from './IconButton'
import { MediaSlot } from './MediaSlot'

const SWIPE_DISTANCE = 45

interface PhotoViewerProps {
  photos: Photo[]
  /** Foto abierta, o `null` si el visor está cerrado. */
  index: number | null
  onChange: (index: number) => void
  onClose: () => void
}

/** Visor a pantalla completa: muestra la foto sin recortes. */
export function PhotoViewer({ photos, index, onChange, onClose }: PhotoViewerProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const touchStart = useRef(0)
  useModal(ref, index !== null)

  const position = index ?? 0
  const photo = photos[position]

  const move = (step: number) => onChange((position + step + photos.length) % photos.length)

  function handleKeyDown(event: KeyboardEvent) {
    if (event.key === 'ArrowLeft') move(-1)
    if (event.key === 'ArrowRight') move(1)
  }

  function handleTouchEnd(event: TouchEvent) {
    const distance = (event.changedTouches[0]?.clientX ?? 0) - touchStart.current
    if (Math.abs(distance) > SWIPE_DISTANCE) move(distance < 0 ? 1 : -1)
  }

  return (
    <dialog
      ref={ref}
      aria-label="Fotos en pantalla completa"
      onCancel={onClose}
      onKeyDown={handleKeyDown}
      className="h-dvh max-h-none w-full max-w-none bg-espresso text-cream"
    >
      {photo && index !== null && (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between px-4 py-3 sm:px-6">
            <p aria-live="polite">
              {photo.label}
              <span className="ml-4 text-sm text-cream/70 tabular-nums">
                {position + 1} / {photos.length}
              </span>
            </p>
            <IconButton icon={X} label="Cerrar" onClick={onClose} />
          </div>

          <div
            className="flex min-h-0 flex-1 items-center justify-center sm:px-6"
            onTouchStart={(event) => (touchStart.current = event.touches[0]?.clientX ?? 0)}
            onTouchEnd={handleTouchEnd}
          >
            <MediaSlot
              src={photo.src}
              alt={photo.label}
              fit="contain"
              tone="brown"
              className={photo.src ? 'h-full' : 'aspect-[3/2] max-h-full sm:w-auto sm:h-full'}
            />
          </div>

          <div className="flex justify-center gap-3 py-4">
            <IconButton icon={ArrowLeft} label="Foto anterior" onClick={() => move(-1)} />
            <IconButton icon={ArrowRight} label="Foto siguiente" onClick={() => move(1)} />
          </div>
        </div>
      )}
    </dialog>
  )
}
