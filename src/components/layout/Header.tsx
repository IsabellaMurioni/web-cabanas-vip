import { ChevronDown } from 'lucide-react'
import { useCallback, useState } from 'react'
import { Link, NavLink } from 'react-router'
import { ButtonLink } from '@/components/ui/Button'
import { navItems } from '@/data/site'
import { useDarkBackground } from '@/hooks/useDarkBackground'
import { useScrolled } from '@/hooks/useScrolled'
import { cn } from '@/lib/cn'
import { Logo } from './Logo'
import { MobileMenu } from './MobileMenu'
import { SubMenu } from './SubMenu'

const SUBMENU_ID = 'submenu-cabanas'
const subItems = navItems.find((item) => item.children)?.children ?? []

const linkClass =
  'relative py-2 text-lg font-medium after:absolute after:inset-x-0 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:bg-(--underline) after:transition-transform after:duration-500 after:ease-soft hover:after:scale-x-100 aria-[current=page]:after:scale-x-100'

/** Transparente al inicio de la página; después, clara u oscura según el fondo que tenga detrás. */
export function Header() {
  const scrolled = useScrolled()
  const dark = useDarkBackground()
  const [menuOpen, setMenuOpen] = useState(false)
  const [subOpen, setSubOpen] = useState(false)
  const closeMenu = useCallback(() => setMenuOpen(false), [])
  const closeSub = () => setSubOpen(false)
  const solid = scrolled || subOpen

  return (
    <header
      onPointerLeave={closeSub}
      onKeyDown={(event) => event.key === 'Escape' && closeSub()}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && closeSub()}
      className={cn(
        'fixed inset-x-0 top-0 z-40 border-b transition-colors duration-500',
        dark
          ? 'border-white/20 text-white [--underline:var(--color-aqua)]'
          : 'border-caramel/40 text-brown [--underline:var(--color-caramel)]',
      )}
    >
      {/* El fondo baja como una cortina y crece junto con la barra. */}
      <div
        aria-hidden
        className={cn(
          'absolute inset-0 -z-10 origin-top transition-[scale,background-color] duration-500 ease-soft',
          dark ? 'bg-espresso' : 'bg-white',
          solid ? 'scale-y-100' : 'scale-y-0',
        )}
      />

      <div className="px-gutter lg:px-[clamp(3rem,5.5vw,7rem)]">
        <div className="grid h-header grid-cols-[1fr_auto_1fr] items-center">
          <nav aria-label="Principal" className="hidden items-center gap-9 lg:flex">
            {navItems.map(({ label, to, children }) =>
              children ? (
                <div
                  key={to}
                  className="-mr-3 flex items-center gap-1"
                  onPointerEnter={(event) => event.pointerType === 'mouse' && setSubOpen(true)}
                >
                  <NavLink to={to} onClick={closeSub} className={linkClass}>
                    {label}
                  </NavLink>
                  <button
                    type="button"
                    aria-label="Ver todas las cabañas"
                    aria-expanded={subOpen}
                    aria-controls={SUBMENU_ID}
                    onClick={() => setSubOpen((value) => !value)}
                    className="flex h-11 w-6 items-center justify-center"
                  >
                    <ChevronDown
                      aria-hidden
                      strokeWidth={2}
                      className={cn(
                        'size-4 transition-transform duration-500 ease-soft',
                        subOpen && 'rotate-180',
                      )}
                    />
                  </button>
                </div>
              ) : (
                <NavLink key={to} to={to} end className={linkClass}>
                  {label}
                </NavLink>
              ),
            )}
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
            <Logo className="h-14 lg:h-16" />
          </Link>

          <div className="hidden justify-self-end lg:block">
            <ButtonLink to="/reserva" variant={dark ? 'light' : 'solid'} className="px-7 text-lg!">
              Reservar
            </ButtonLink>
          </div>
        </div>

        <SubMenu
          id={SUBMENU_ID}
          items={subItems}
          open={subOpen}
          linkClass={linkClass}
          onNavigate={closeSub}
        />
      </div>

      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </header>
  )
}
