import { useLocation } from 'react-router'
import { ButtonLink } from '@/components/ui/Button'

/** Acceso fijo a la reserva en celular y tablet. */
export function BookingBar() {
  const { pathname } = useLocation()
  if (pathname.startsWith('/reserva')) return null

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-sand bg-white px-gutter pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] lg:hidden">
      <ButtonLink to="/reserva" arrow className="w-full">
        Reservar
      </ButtonLink>
    </div>
  )
}
