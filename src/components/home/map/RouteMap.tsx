import { Waves } from 'lucide-react'
import type { ReactNode } from 'react'
import logoUrl from '@/assets/logo/logo.svg'
import { useAnimation } from '@/hooks/useAnimation'
import { cn } from '@/lib/cn'
import { gsap } from '@/lib/gsap'
import {
  beach,
  blocks,
  blockStops,
  end,
  parks,
  route,
  sea,
  start,
  streams,
  streetLabels,
  waves,
} from './geometry'

const DRAW_SECONDS = 5

/** Textos y marcas se agrandan en pantallas chicas, donde el mapa se ve más lejos. */
const readable = 'scale-[2.1] sm:scale-[1.5] lg:scale-100'

/** Traza el camino, enciende cada esquina y cuenta las cuadras al mismo tiempo. */
function drawRoute(map: HTMLElement) {
  const find = gsap.utils.selector(map)
  const path = map.querySelector<SVGPathElement>('[data-route]')
  const counter = map.querySelector<HTMLElement>('[data-counter]')
  if (!path || !counter) return

  const total = path.getTotalLength()
  const stops = find('[data-stop]')
  const walker = find('[data-walker]')
  const progress = { value: 0 }

  function update() {
    const point = path!.getPointAtLength(progress.value * total)
    gsap.set(walker, { attr: { transform: `translate(${point.x} ${point.y})` } })
    const walked = blockStops.filter((stop) => stop <= progress.value + 0.001).length
    counter!.textContent = String(walked)
    stops.forEach((stop, index) => stop.classList.toggle('opacity-0', index >= walked))
  }
  update()

  gsap
    .timeline({ scrollTrigger: { trigger: map, start: 'top 55%', once: true } })
    .from(find('[data-home]'), { scale: 0, duration: 0.9, ease: 'back.out(1.6)' })
    .fromTo(
      find('[data-draw]'),
      { strokeDashoffset: 1 },
      { strokeDashoffset: 0, duration: DRAW_SECONDS, ease: 'sine.inOut' },
      0.6,
    )
    .to(progress, { value: 1, duration: DRAW_SECONDS, ease: 'sine.inOut', onUpdate: update }, 0.6)
    .to(walker, { opacity: 0, duration: 0.3 })
    .from(find('[data-beach]'), { scale: 0, duration: 0.9, ease: 'back.out(1.6)' }, '<')

  gsap.to(find('[data-wave]'), {
    x: -10,
    y: 7,
    duration: 3.5,
    ease: 'sine.inOut',
    repeat: -1,
    yoyo: true,
    stagger: 0.45,
  })
}

const routeLine = {
  d: route,
  pathLength: 1,
  fill: 'none',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  strokeDasharray: 1,
} as const

/**
 * Mapa propio con las calles y la costa reales, y el camino a pie hasta la playa.
 * Dentro de `children`, el elemento con `data-counter` acompaña la cuenta de cuadras.
 */
export function RouteMap({ className, children }: { className?: string; children?: ReactNode }) {
  const ref = useAnimation<HTMLDivElement>(drawRoute)

  return (
    <div ref={ref} className="relative">
      <div className={cn('relative overflow-hidden', className)}>
        <svg
          role="img"
          aria-label="Mapa del camino a pie desde Cabañas Vip hasta la playa: 12 cuadras por Av. Cartagena y Av. del Arroyo."
          viewBox="-520 -430 1080 940"
          className="size-full overflow-visible"
        >
          <defs>
            {/* Arena: puntitos sobre el color base. */}
            <pattern id="sand" width="14" height="14" patternUnits="userSpaceOnUse">
              <circle cx="3" cy="4" r="1.1" className="fill-terracotta/45" />
              <circle cx="10" cy="10" r="0.9" className="fill-terracotta/30" />
            </pattern>
          </defs>

          <path d={blocks} fillRule="evenodd" className="fill-cream" />
          <path d={parks} fillRule="evenodd" className="fill-leaf" />
          <path d={streams} fill="none" strokeWidth={6} strokeLinecap="round" className="stroke-sea" />
          <path d={sea} className="fill-sea" />
          {waves.map((wave, index) => (
            <path
              key={wave.length}
              data-wave
              d={wave}
              fill="none"
              strokeWidth={2}
              className="stroke-white"
              opacity={0.75 - index * 0.13}
            />
          ))}
          <path d={beach} className="fill-shore" />
          <path d={beach} fill="url(#sand)" />

          <g aria-hidden className="font-sans">
            {streetLabels.map(({ name, x, y, angle }) => (
              <g
                key={name}
                transform={`translate(${x} ${y}) rotate(${angle})`}
                className={cn(name === 'Ruta 11' && 'hidden lg:block')}
              >
                <text textAnchor="middle" fontSize={15} className={cn('fill-brown', readable)}>
                  {name}
                </text>
              </g>
            ))}
            <g transform="translate(655 240)" className="hidden lg:block">
              <text textAnchor="middle" className="fill-brown font-serif text-[38px] italic">
                Mar Argentino
              </text>
            </g>
          </g>

          {/* Recorrido: borde blanco, sombra suave y trazo. */}
          <path
            {...routeLine}
            data-draw
            className="stroke-terracotta/15 [stroke-width:56] lg:[stroke-width:32]"
          />
          <path {...routeLine} data-draw className="stroke-white [stroke-width:26] lg:[stroke-width:15]" />
          <path
            {...routeLine}
            data-draw
            data-route
            className="stroke-terracotta [stroke-width:15] lg:[stroke-width:8.5]"
          />
          <BlockStops />

          <g data-walker opacity={0} className="motion-safe:opacity-100">
            <circle r={11} strokeWidth={4} className={cn('fill-white stroke-terracotta', readable)} />
          </g>

          <g transform={`translate(${start.x} ${start.y})`}>
            <g className={readable}>
              <g data-home>
                <circle r={38} className="fill-brown stroke-white" strokeWidth={4} />
                <image href={logoUrl} x={-25} y={-20} width={50} height={37} />
              </g>
            </g>
          </g>
          <g transform={`translate(${end.x} ${end.y})`}>
            <g className={readable}>
              <g data-beach>
                <circle r={30} className="fill-terracotta stroke-white" strokeWidth={4} />
                <Waves x={-15} y={-15} width={30} height={30} strokeWidth={1.5} className="text-white" />
                <text y={64} textAnchor="middle" className="fill-espresso font-serif text-[30px] italic">
                  La playa
                </text>
              </g>
            </g>
          </g>
        </svg>

        {/* El mapa se funde con el fondo blanco de la sección. */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-linear-to-b from-white to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-48 bg-linear-to-r from-white to-transparent lg:block" />
        <a
          href="https://www.openstreetmap.org/copyright"
          target="_blank"
          rel="noreferrer"
          className="absolute bottom-3 left-3 text-xs text-brown underline-offset-2 hover:underline lg:right-3 lg:left-auto"
        >
          © OpenStreetMap
        </a>
      </div>
      {children}
    </div>
  )
}

/** Una marca en cada esquina, ubicada midiendo el propio recorrido. */
function BlockStops() {
  return blockStops
    .slice(0, -1)
    .map((stop) => (
      <path
        key={stop}
        data-stop
        d={route}
        pathLength={1}
        fill="none"
        strokeLinecap="round"
        strokeDasharray="0.0001 2"
        strokeDashoffset={-stop}
        className="stroke-white transition-opacity duration-300 [stroke-width:9] lg:[stroke-width:5]"
      />
    ))
}
