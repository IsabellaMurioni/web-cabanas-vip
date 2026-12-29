import { gsap } from './gsap'

/** Descubre un texto manuscrito siguiendo el sentido de la escritura. */
export function handwrite(target: Element) {
  // Los márgenes negativos evitan cortar los trazos que sobresalen de la línea.
  return gsap.fromTo(
    target,
    { clipPath: 'inset(-40% 105% -40% -5%)' },
    { clipPath: 'inset(-40% -5% -40% -5%)', duration: 1.6, ease: 'power1.inOut', clearProps: 'clipPath' },
  )
}
