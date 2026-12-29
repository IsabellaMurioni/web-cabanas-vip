import { ButtonLink } from '@/components/ui/Button'
import { HandTitle } from '@/components/ui/HandTitle'
import { Heading } from '@/components/ui/Heading'
import { MediaSlot } from '@/components/ui/MediaSlot'
import { Reveal } from '@/components/ui/Reveal'
import { media } from '@/data/media'
import { spaces } from '@/data/spaces'
import { useAnimation } from '@/hooks/useAnimation'
import { cn } from '@/lib/cn'
import { gsap } from '@/lib/gsap'

/** La imagen empieza chica y crece con el scroll hasta ocupar toda la pantalla. */
function growMedia(element: HTMLElement) {
  gsap.fromTo(
    element,
    { clipPath: 'inset(16% 20%)' },
    {
      clipPath: 'inset(0% 0%)',
      ease: 'none',
      scrollTrigger: { trigger: element, start: 'top 85%', end: 'top top', scrub: true },
    },
  )
}

/** Vista general del complejo y, debajo, cada espacio con su foto y su texto al lado. */
export function ComplexSpaces() {
  const mediaRef = useAnimation<HTMLDivElement>(growMedia)

  return (
    // El blanco pasa a durazno y vuelve a blanco antes del mapa.
    <section className="bg-[linear-gradient(white,var(--color-peach)_45%,white_calc(100%-6rem))] pb-section">
      <div ref={mediaRef} className="h-svh">
        <MediaSlot media={media.complejo} className="h-full" />
      </div>

      <div className="mx-auto max-w-[106rem] px-gutter">
        <div className="mt-12 flex flex-col gap-8 lg:mt-20 lg:flex-row lg:items-end lg:justify-between">
          <Heading eyebrow="Para compartir">
            Un lugar para <em>quedarse</em>
          </Heading>
          <Reveal className="self-start lg:self-auto">
            <ButtonLink to="/servicios" variant="outline" arrow>
              Ver los servicios
            </ButtonLink>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-20 lg:mt-28 lg:gap-32">
          {spaces.map(({ id, title, text, tone, media }, index) => {
            const mirrored = index % 2 === 1
            return (
              <article key={id} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-x-10">
                <Reveal className={cn('lg:col-span-7', mirrored && 'lg:order-2 lg:col-start-6')}>
                  <MediaSlot tone={tone} media={media} className="aspect-[4/3]" />
                </Reveal>
                <div className={cn('lg:col-span-4', mirrored ? 'lg:col-start-1' : 'lg:col-start-9')}>
                  <HandTitle>{title}</HandTitle>
                  <Reveal className="mt-5 max-w-sm lg:mt-7">
                    <p className="text-lg lg:text-xl">{text}</p>
                  </Reveal>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
