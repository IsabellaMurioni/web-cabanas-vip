import { ButtonLink } from '@/components/ui/Button'
import { Heading } from '@/components/ui/Heading'
import { MediaSlot } from '@/components/ui/MediaSlot'
import { spaces } from '@/data/spaces'

/** Vista general del complejo y, debajo, cada espacio a pantalla completa. */
export function ComplexSpaces() {
  return (
    <>
      <section className="px-gutter pb-section">
        <div className="mx-auto max-w-[100rem]">
          <MediaSlot tone="stone" className="aspect-[4/5] sm:aspect-[16/9] lg:aspect-[2/1]" />
          <div className="mt-10 flex flex-col gap-8 lg:mt-14 lg:flex-row lg:items-end lg:justify-between">
            <Heading>
              Un lugar para <em>quedarse</em>
            </Heading>
            <ButtonLink to="/servicios" variant="outline" arrow className="self-start lg:self-auto">
              Ver los servicios
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* Cada espacio queda fijo y el siguiente lo cubre al bajar. */}
      <div>
        {spaces.map(({ id, title, text, tone, src }) => (
          <section
            key={id}
            className="sticky top-0 flex h-svh items-end overflow-hidden px-gutter pb-24 text-cream lg:pb-14"
          >
            <MediaSlot tone={tone} src={src} alt="" className="absolute inset-0 h-full" />
            <div className="absolute inset-0 bg-linear-to-t from-espresso/80 via-espresso/25 to-transparent" />
            <div className="relative flex w-full flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
              <Heading size="display">{title}</Heading>
              <p className="max-w-sm lg:pb-3">{text}</p>
            </div>
          </section>
        ))}
      </div>
    </>
  )
}
