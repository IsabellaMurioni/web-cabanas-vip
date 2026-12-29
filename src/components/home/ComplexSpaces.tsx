import { ButtonLink } from '@/components/ui/Button'
import { Heading } from '@/components/ui/Heading'
import { MediaSlot } from '@/components/ui/MediaSlot'
import { Reveal } from '@/components/ui/Reveal'
import { spaces } from '@/data/spaces'
import { useAnimation } from '@/hooks/useAnimation'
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

/** Mientras un espacio tapa al anterior, el de atrás se achica y se oscurece. */
function stackPanels(container: HTMLElement) {
  const panels = gsap.utils.toArray<HTMLElement>('[data-panel]', container)
  panels.slice(0, -1).forEach((panel) => {
    gsap.to(panel.firstElementChild, {
      scale: 0.92,
      opacity: 0.35,
      ease: 'none',
      scrollTrigger: { trigger: panel, start: 'top top', end: '+=100%', scrub: true },
    })
  })
}

/** Vista general del complejo y, debajo, cada espacio a pantalla completa. */
export function ComplexSpaces() {
  const mediaRef = useAnimation<HTMLDivElement>(growMedia)
  const panelsRef = useAnimation<HTMLDivElement>(stackPanels)

  return (
    <>
      <section className="pb-section">
        <div ref={mediaRef} className="h-svh">
          <MediaSlot tone="stone" className="h-full" />
        </div>
        <div className="mx-auto mt-12 flex max-w-[106rem] flex-col gap-8 px-gutter lg:mt-20 lg:flex-row lg:items-end lg:justify-between">
          <Heading>
            Un lugar para <em>quedarse</em>
          </Heading>
          <Reveal className="self-start lg:self-auto">
            <ButtonLink to="/servicios" variant="outline" arrow>
              Ver los servicios
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      {/* Cada espacio queda fijo y el siguiente lo cubre al bajar. */}
      <div ref={panelsRef}>
        {spaces.map(({ id, title, text, tone, src }) => (
          <section key={id} data-panel className="sticky top-0 h-svh overflow-hidden bg-espresso text-cream">
            <div className="relative flex h-full items-end px-gutter pb-24 lg:pb-14">
              <MediaSlot tone={tone} src={src} alt="" className="absolute inset-0 h-full" />
              <div className="absolute inset-0 bg-linear-to-t from-espresso/80 via-espresso/25 to-transparent" />
              <div className="relative flex w-full flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
                <Heading size="display">{title}</Heading>
                <Reveal className="max-w-sm lg:pb-3">
                  <p>{text}</p>
                </Reveal>
              </div>
            </div>
          </section>
        ))}
      </div>
    </>
  )
}
