import { X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { NavLink } from 'react-router'
import { ButtonLink } from '@/components/ui/Button'
import { navItems, site, whatsappUrl } from '@/data/site'
import { lockScroll, unlockScroll } from '@/lib/smoothScroll'
import { Logo } from './Logo'

interface MobileMenuProps {
  open: boolean
  onClose: () => void
}

/** <dialog> nativo: atrapa el foco y cierra con Escape sin código extra. */
export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!open || !dialog) return

    dialog.showModal()
    lockScroll()

    // Si se agranda la ventana, el menú de escritorio toma su lugar.
    const desktop = window.matchMedia('(min-width: 64rem)')
    desktop.addEventListener('change', onClose)

    return () => {
      desktop.removeEventListener('change', onClose)
      dialog.close()
      unlockScroll()
    }
  }, [open, onClose])

  return (
    <dialog
      ref={ref}
      aria-label="Menú"
      onCancel={onClose}
      className="h-dvh max-h-none w-full max-w-none bg-espresso text-cream opacity-0 transition-opacity duration-300 open:opacity-100 starting:open:opacity-0"
    >
      <div className="flex min-h-full flex-col px-gutter pb-8">
        <div className="grid h-header shrink-0 grid-cols-[1fr_auto_1fr] items-center">
          <button
            type="button"
            aria-label="Cerrar menú"
            onClick={onClose}
            className="-ml-3 flex size-11 items-center justify-center"
          >
            <X aria-hidden strokeWidth={1.25} />
          </button>
          <Logo tone="cream" className="h-14" />
        </div>

        <nav aria-label="Menú" className="my-auto flex flex-col items-start gap-5 py-10">
          {navItems.map(({ label, to }) => (
            <NavLink
              key={to}
              to={to}
              end
              onClick={onClose}
              className="font-serif text-title font-light tracking-[-0.025em] aria-[current=page]:italic"
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="flex flex-col gap-5" onClick={onClose}>
          <ButtonLink to="/reserva" variant="light" arrow>
            Reservar
          </ButtonLink>
          <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="py-2 text-center">
            WhatsApp {site.phoneLabel}
          </a>
        </div>
      </div>
    </dialog>
  )
}
