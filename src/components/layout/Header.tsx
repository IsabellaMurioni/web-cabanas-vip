import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import { ButtonLink } from '@/components/ui/Button'
import { navItems } from '@/data/site'
import { useScrolled } from '@/hooks/useScrolled'
import { cn } from '@/lib/cn'
import { Logo } from './Logo'
import { MobileMenu } from './MobileMenu'

/** Transparente sobre la portada; crema apenas se baja. */
export function Header() {
  const scrolled = useScrolled()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 border-b transition-colors duration-500',
        scrolled ? 'border-brown/15 bg-cream text-brown' : 'border-cream/20 text-cream',
      )}
    >
      <div className="grid h-header grid-cols-[1fr_auto_1fr] items-center px-gutter">
        <nav aria-label="Principal" className="hidden gap-7 lg:flex">
          {navItems.map(({ label, to }) => (
            <NavLink
              key={to}
              to={to}
              end
              className="relative py-2 text-[0.9375rem] after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-500 after:ease-soft hover:after:scale-x-100 aria-[current=page]:after:scale-x-100"
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          aria-label="Abrir menú"
          aria-haspopup="dialog"
          onClick={() => setMenuOpen(true)}
          className="-ml-3 flex size-11 flex-col items-center justify-center gap-2 lg:hidden"
        >
          <span className="h-px w-6 bg-current" />
          <span className="h-px w-6 bg-current" />
        </button>

        <Link to="/" aria-label="Ir al inicio">
          <Logo tone={scrolled ? 'brown' : 'cream'} className="h-14" />
        </Link>

        <div className="hidden justify-self-end lg:block">
          <ButtonLink to="/reserva" variant={scrolled ? 'solid' : 'light'}>
            Reservar
          </ButtonLink>
        </div>
      </div>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  )
}
