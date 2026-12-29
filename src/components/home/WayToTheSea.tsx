import { ButtonLink } from '@/components/ui/Button'
import { Heading } from '@/components/ui/Heading'
import { site } from '@/data/site'
import { blockStops } from './map/geometry'
import { RouteMap } from './map/RouteMap'

export function WayToTheSea() {
  return (
    <section className="bg-white pt-section">
      <Heading eyebrow="Cómo llegar a la playa" align="center" className="px-gutter">
        Del complejo <em>al mar</em>
      </Heading>

      <RouteMap className="mt-4 h-[27rem] sm:h-[45rem] lg:h-[min(60rem,90svh,62vw)]">
        <div className="px-gutter pt-10 pb-section text-center lg:absolute lg:bottom-14 lg:left-[clamp(3rem,5.5vw,7rem)] lg:p-0 lg:text-left">
          <p className="flex items-baseline justify-center gap-3 font-serif font-light text-terracotta lg:justify-start">
            <span
              data-counter
              className="min-w-[1.05em] text-right text-[6rem] leading-[0.8] tracking-[-0.04em] tabular-nums lg:text-left lg:text-[8rem]"
            >
              {blockStops.length}
            </span>
            <span className="font-hand text-3xl lg:text-4xl">cuadras</span>
          </p>
          <p className="mt-6">1,2 km, unos 15 minutos a pie</p>
          <ButtonLink to={site.mapsUrl} variant="outline" arrow className="mt-6 bg-white">
            Abrir en Google Maps
          </ButtonLink>
        </div>
      </RouteMap>
    </section>
  )
}
