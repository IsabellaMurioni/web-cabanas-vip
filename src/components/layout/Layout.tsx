import { Fragment, Suspense, useEffect, useLayoutEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { scrollToTop, startSmoothScroll } from '@/lib/smoothScroll'
import { BookingBar } from './BookingBar'
import { Footer } from './Footer'
import { Header } from './Header'

/**
 * Vuelve arriba al cambiar de página. Va antes del contenido para que las animaciones
 * de la página nueva midan sus posiciones con el scroll ya en cero.
 */
function ScrollReset() {
  useLayoutEffect(() => scrollToTop(), [])
  return null
}

export function Layout() {
  const { pathname } = useLocation()

  useEffect(() => startSmoothScroll(), [])

  return (
    <>
      <a
        href="#contenido"
        className="fixed top-3 left-3 z-50 -translate-y-20 rounded-full bg-white px-5 py-3 text-espresso focus:translate-y-0"
      >
        Saltar al contenido
      </a>
      <Header />
      <main id="contenido">
        <Fragment key={pathname}>
          <ScrollReset />
          <Suspense fallback={<div data-dark className="min-h-svh bg-brown" />}>
            <Outlet />
          </Suspense>
        </Fragment>
      </main>
      <Footer />
      <BookingBar />
    </>
  )
}
