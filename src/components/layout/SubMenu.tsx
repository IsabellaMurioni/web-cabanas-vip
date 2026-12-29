import { NavLink } from 'react-router'
import { cn } from '@/lib/cn'
import type { NavItem } from '@/types'

interface SubMenuProps {
  id: string
  items: NavItem[]
  open: boolean
  linkClass: string
  onNavigate: () => void
}

/** Segunda línea de la barra: se abre hacia abajo y sus ítems aparecen uno por uno. */
export function SubMenu({ id, items, open, linkClass, onNavigate }: SubMenuProps) {
  return (
    <div
      id={id}
      className={cn(
        'hidden transition-[grid-template-rows,visibility] duration-700 ease-soft lg:grid',
        open ? 'visible grid-rows-[1fr]' : 'invisible grid-rows-[0fr]',
      )}
    >
      <div className="overflow-hidden">
        <ul className="group/list flex gap-9 pt-1 pb-6">
          {items.map(({ label, to }, index) => (
            <li
              key={to}
              style={{ transitionDelay: open ? `${120 + index * 60}ms` : '0ms' }}
              className={cn(
                'transition-[opacity,translate,filter] ease-soft',
                open
                  ? 'translate-y-0 opacity-100 blur-none duration-700'
                  : '-translate-y-3 opacity-0 blur-[4px] duration-200',
              )}
            >
              <NavLink
                to={to}
                onClick={onNavigate}
                className={cn(
                  linkClass,
                  'block whitespace-nowrap transition-opacity duration-300 group-hover/list:opacity-50 hover:opacity-100!',
                )}
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
