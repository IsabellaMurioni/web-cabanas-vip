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
              <circle cx="3" cy="4" r="1.1" className="fill-caramel" />
              <circle cx="10" cy="10" r="0.9" className="fill-caramel/70" />
            </pattern>
            {/* El logo es blanco: como máscara, toma el color de la marca. */}
            <mask id="home">
              <image href={logoUrl} x={12} y={-66} width={80} height={58.5} />
            </mask>
          </defs>

          <path d={blocks} fillRule="evenodd" className="fill-sand/60" />
          <path d={parks} fillRule="evenodd" className="fill-leaf" />
          <path d={streams} fill="none" strokeWidth={6} strokeLinecap="round" className="stroke-aqua" />
          <path d={sea} className="fill-aqua" />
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
          <path d={beach} className="fill-sun" />
          <path d={beach} fill="url(#sand)" />

          <g aria-hidden className="font-sans">
            {streetLabels.map(({ name, x, y, angle }) => (
              <g
                key={name}
                transform={`translate(${x} ${y}) rotate(${angle})`}
                className={cn(name === 'Ruta 11' && 'hidden lg:block')}
              >
                <text textAnchor="middle" fontSize={15} className={cn('fill-bark', readable)}>
                  {name}
                </text>
              </g>
            ))}
            <g transform="translate(655 240)" className="hidden lg:block">
              <text textAnchor="middle" className="fill-bark font-hand text-[32px]">
                Mar Argentino
              </text>
            </g>
          </g>

          {/* Recorrido: borde blanco y trazo turquesa. */}
          <path {...routeLine} data-draw className="stroke-white [stroke-width:26] lg:[stroke-width:15]" />
          <path
            {...routeLine}
            data-draw
            data-route
            className="stroke-route [stroke-width:16] lg:[stroke-width:9]"
          />
          <BlockStops />

          <g data-walker opacity={0} className="motion-safe:opacity-100">
            <circle r={11} strokeWidth={4} className={cn('fill-white stroke-route', readable)} />
          </g>

          <Place point={start} name="Cabañas Vip" labelX={100} labelY={-24} labelAnchor="start">
            <g data-home>
              <rect x={12} y={-66} width={80} height={58.5} mask="url(#home)" className="fill-bark" />
            </g>
          </Place>
          <Place point={end} name="La playa" labelX={0} labelY={42} labelAnchor="middle">
            <g data-beach>
              <Parasol />
            </g>
          </Place>
        </svg>

        {/* El mapa se funde con el fondo blanco de la sección. */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-10 lg:h-20 bg-linear-to-b from-white to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-48 bg-linear-to-r from-white to-transparent lg:block" />
        <a
          href="https://www.openstreetmap.org/copyright"
          target="_blank"
          rel="noreferrer"
          className="absolute bottom-3 left-3 text-xs text-bark underline-offset-2 hover:underline lg:right-3 lg:left-auto"
        >
          © OpenStreetMap
        </a>
      </div>
      {children}
    </div>
  )
}

interface PlaceProps {
  point: { x: number; y: number }
  name: string
  labelX: number
  labelY: number
  labelAnchor: 'start' | 'middle'
  children: ReactNode
}

/** Punta del recorrido: un punto, su dibujo apoyado encima y el nombre. */
function Place({ point, name, labelX, labelY, labelAnchor, children }: PlaceProps) {
  return (
    <g transform={`translate(${point.x} ${point.y})`}>
      <g className={readable}>
        <circle r={8} strokeWidth={4} className="fill-white stroke-route" />
        {children}
        <text x={labelX} y={labelY} textAnchor={labelAnchor} className="fill-bark font-hand text-[25px]">
          {name}
        </text>
      </g>
    </g>
  )
}

/** Sombrilla de playa, con el pie en el origen. */
function Parasol() {
  return (
    <g transform="translate(2 -9) rotate(10)" strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round">
      <path d="M0-38V0" className="stroke-bark" />
      <path d="M-38-36a38 34 0 0 1 76 0z" className="fill-white" />
      <path d="M-38-36Q-34-64 0-70Q-19-58-19-36zM0-70Q19-58 19-36H0z" className="fill-route" />
      <path
        d="M-38-36a38 34 0 0 1 76 0zM0-70Q-19-58-19-36M0-70V-36M0-70Q19-58 19-36M0-70v-5"
        fill="none"
        className="stroke-bark"
      />
    </g>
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
