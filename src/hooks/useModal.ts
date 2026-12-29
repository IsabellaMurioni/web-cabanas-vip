import { useEffect, type RefObject } from 'react'
import { lockScroll, unlockScroll } from '@/lib/smoothScroll'

/** Abre un <dialog> nativo (atrapa el foco y cierra con Escape) y frena el scroll de la página. */
export function useModal(ref: RefObject<HTMLDialogElement | null>, open: boolean) {
  useEffect(() => {
    const dialog = ref.current
    if (!open || !dialog) return

    dialog.showModal()
    lockScroll()

    return () => {
      dialog.close()
      unlockScroll()
    }
  }, [ref, open])
}
