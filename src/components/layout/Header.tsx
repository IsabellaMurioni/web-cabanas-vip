import { ChevronDown } from 'lucide-react'
import { useCallback, useState } from 'react'
import { Link, NavLink } from 'react-router'
import { ButtonLink } from '@/components/ui/Button'
import { navItems } from '@/data/site'
import { useScrolled } from '@/hooks/useScrolled'
import { cn } from '@/lib/cn'
import { Logo } from './Logo'
import { MobileMenu } from './MobileMenu'
import { SubMenu } from './SubMenu'

const SUBMENU_ID = 'submenu-cabanas'
const subItems = navItems.find((item) => item.children)?.children ?? []

const linkClass =
  'relative py-2 text-lg after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-500 after:ease-soft hover:after:scale-x-100 aria-[current=page]:after:scale-x-100'

/** Transparente sobre la portada; crema al bajar o al desplegar las cabañas. */
export function Header() {
  const scrolled = useScrolled()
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
        'fixed inset-x-0 top-0 z-40 border-b transition-colors duration-150',
        solid ? 'border-brown/15 text-brown' : 'border-cream/20 text-cream',
      )}
    >
      {/* El fondo baja como una cortina y crece junto con la barra. */}
      <div
        aria-hidden
        className={cn(
          'absolute inset-0 -z-10 origin-top bg-cream transition-transform duration-500 ease-soft',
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
                      strokeWidth={1.5}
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

          <Link to="/" aria-label="Ir al inicio" className="grid *:col-start-1 *:row-start-1">
            {(['cream', 'brown'] as const).map((tone) => (
              <Logo
                key={tone}
                tone={tone}
                className={cn(
                  'h-14 transition-opacity duration-200 lg:h-16',
                  (tone === 'brown') === solid ? 'opacity-100' : 'opacity-0',
                )}
              />
            ))}
          </Link>

          <div className="hidden justify-self-end lg:block">
            <ButtonLink to="/reserva" variant={solid ? 'solid' : 'light'} className="px-7 text-lg!">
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
