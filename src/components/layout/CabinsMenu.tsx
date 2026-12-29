import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import { cn } from '@/lib/cn'
import type { NavItem } from '@/types'

/** Ítem del menú de escritorio que despliega sus páginas al pasar el mouse o con el teclado. */
export function CabinsMenu({ item, linkClass }: { item: NavItem; linkClass: string }) {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <div
      className="relative -mr-3"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={close}
      onKeyDown={(event) => event.key === 'Escape' && close()}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && close()}
    >
      <div className="flex items-center gap-1">
        <NavLink to={item.to} onClick={close} className={linkClass}>
          {item.label}
        </NavLink>
        <button
          type="button"
          aria-label={`Ver ${item.label.toLowerCase()}`}
          aria-expanded={open}
          onClick={() => setOpen(true)}
          className="flex h-11 w-6 items-center justify-center"
        >
          <ChevronDown
            aria-hidden
            strokeWidth={1.5}
            className={cn('size-4 transition-transform duration-300', open && 'rotate-180')}
          />
        </button>
      </div>

      {/* El relleno superior une el ítem con el panel para no perder el hover. */}
      <div
        className={cn(
          'absolute top-full -left-6 pt-5 transition duration-300 ease-soft',
          open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0',
        )}
      >
        <ul className="min-w-64 bg-cream py-3 text-brown shadow-[0_18px_50px_-20px_rgb(43_35_32/0.45)]">
          {item.children?.map(({ label, to }) => (
            <li key={to}>
              <Link
                to={to}
                onClick={close}
                className="block px-6 py-2.5 font-serif text-[1.3125rem] leading-snug font-light transition-colors hover:bg-sand hover:text-espresso"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
