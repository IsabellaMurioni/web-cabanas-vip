import { Suspense, useEffect, useLayoutEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { scrollToTop, startSmoothScroll } from '@/lib/smoothScroll'
import { BookingBar } from './BookingBar'
import { Footer } from './Footer'
import { Header } from './Header'

export function Layout() {
  const { pathname } = useLocation()

  useEffect(() => startSmoothScroll(), [])
  useLayoutEffect(() => scrollToTop(), [pathname])

  return (
    <>
      <a
        href="#contenido"
        className="fixed top-3 left-3 z-50 -translate-y-20 rounded-full bg-cream px-5 py-3 text-espresso focus:translate-y-0"
      >
        Saltar al contenido
      </a>
      <Header />
      <main id="contenido">
        <Suspense fallback={<div className="min-h-svh bg-brown" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <BookingBar />
    </>
  )
}
