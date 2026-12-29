import { ArrowRight } from 'lucide-react'
import { Link, useLocation } from 'react-router'

/** Acceso fijo a la reserva en celular y tablet. */
export function BookingBar() {
  const { pathname } = useLocation()
  if (pathname.startsWith('/reserva')) return null

  return (
    <Link
      to="/reserva"
      className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-center gap-3 bg-caramel pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] font-medium text-espresso lg:hidden"
    >
      Reservar
      <ArrowRight aria-hidden className="size-4" strokeWidth={1.5} />
    </Link>
  )
}
