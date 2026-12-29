import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

let lenis: Lenis | null = null

/** Activa el scroll suave y lo sincroniza con las animaciones de GSAP. */
export function startSmoothScroll() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}

  const instance = new Lenis({ anchors: true })
  const update = (time: number) => instance.raf(time * 1000)

  lenis = instance
  instance.on('scroll', ScrollTrigger.update)
  gsap.ticker.add(update)
  gsap.ticker.lagSmoothing(0)

  return () => {
    gsap.ticker.remove(update)
    instance.destroy()
    lenis = null
  }
}

export function lockScroll() {
  lenis?.stop()
  document.documentElement.style.overflow = 'hidden'
}

export function unlockScroll() {
  document.documentElement.style.overflow = ''
  lenis?.start()
}

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true })
  else window.scrollTo(0, 0)
}
