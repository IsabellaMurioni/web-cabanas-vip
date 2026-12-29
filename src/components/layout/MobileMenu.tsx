import { X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Link, NavLink } from 'react-router'
import { ButtonLink } from '@/components/ui/Button'
import { navItems, site, whatsappUrl } from '@/data/site'
import { useModal } from '@/hooks/useModal'
import { Logo } from './Logo'

interface MobileMenuProps {
  open: boolean
  onClose: () => void
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const ref = useRef<HTMLDialogElement>(null)
  useModal(ref, open)

  // Si se agranda la ventana, el menú de escritorio toma su lugar.
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 64rem)')
    desktop.addEventListener('change', onClose)
    return () => desktop.removeEventListener('change', onClose)
  }, [onClose])

  return (
    <dialog
      ref={ref}
      aria-label="Menú"
      onCancel={onClose}
      className="h-dvh max-h-none w-full max-w-none bg-espresso text-white opacity-0 transition-opacity duration-300 open:opacity-100 starting:open:opacity-0"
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
          <Logo className="h-14" />
        </div>

        <nav aria-label="Menú" className="my-auto flex flex-col items-start gap-5 py-8">
          {navItems.map(({ label, to, children }) => (
            <div key={to}>
              <NavLink
                to={to}
                end
                onClick={onClose}
                className="font-serif text-title font-light tracking-[-0.025em] aria-[current=page]:text-peach aria-[current=page]:italic"
              >
                {label}
              </NavLink>
              {children && (
                <ul className="mt-3 border-l border-caramel pl-5">
                  {children.map((child) => (
                    <li key={child.to}>
                      <Link to={child.to} onClick={onClose} className="block py-2 text-white/85">
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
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
