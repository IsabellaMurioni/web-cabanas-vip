import { ButtonLink } from '@/components/ui/Button'
import { Heading } from '@/components/ui/Heading'
import { Reveal } from '@/components/ui/Reveal'
import { includedServices } from '@/data/services'

/** Lo práctico, en una franja corta, y el cierre de la página. */
export function AlwaysIncluded() {
  return (
    <section data-section="incluido" className="px-gutter py-section">
      <Heading align="center">
        Siempre <em>incluido</em>
      </Heading>
      <Reveal
        as="ul"
        className="mx-auto mt-14 grid max-w-6xl grid-cols-2 gap-x-4 gap-y-12 text-center lg:mt-20 lg:grid-cols-4"
      >
        {includedServices.map(({ icon: Icon, title, description }) => (
          <li key={title}>
            <span className="mx-auto flex size-20 items-center justify-center rounded-full bg-aqua text-espresso">
              <Icon aria-hidden strokeWidth={1.25} className="size-9" />
            </span>
            <h3 className="mt-5 text-xl sm:text-2xl">{title}</h3>
            <p className="mx-auto mt-2 max-w-52 text-balance">{description}</p>
          </li>
        ))}
      </Reveal>

      <div className="mt-section text-center">
        <Heading eyebrow="Tu día en Cabañas Vip" align="center">
          ¿Cuándo <em>empieza</em>?
        </Heading>
        <Reveal className="mt-10 flex justify-center">
          <ButtonLink to="/reserva" arrow>
            Reservar
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  )
}
