import { ComplexSpaces } from '@/components/home/ComplexSpaces'
import { WayToTheSea } from '@/components/home/WayToTheSea'
import { PageHero } from '@/components/layout/PageHero'
import { ButtonLink } from '@/components/ui/Button'
import { Heading } from '@/components/ui/Heading'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { TOTAL_UNITS } from '@/data/cabins'
import { media } from '@/data/media'
import { usePageMeta } from '@/hooks/usePageMeta'

export default function HomePage() {
  usePageMeta('Santa Clara del Mar')

  return (
    <>
      <PageHero
        size="full"
        media={media.llegada}
        eyebrow="Santa Clara del Mar"
        title={
          <>
            Cabañas Vip,
            <br />
            <em>a pasos</em> del mar
          </>
        }
      >
        <p>Cabañas para 2 a 7 personas, con pileta, quincho y parrillas.</p>
      </PageHero>
      <Section>
        <Heading eyebrow="El complejo" size="lead" className="max-w-3xl">
          Somos {TOTAL_UNITS} alojamientos independientes en Santa Clara del Mar, pensados para descansar en
          pareja, en familia o con amigos.
        </Heading>
        <Reveal className="mt-10">
          <ButtonLink to="/cabanas" variant="outline" arrow>
            Ver las cabañas
          </ButtonLink>
        </Reveal>
      </Section>
      <ComplexSpaces />
      <WayToTheSea />
    </>
  )
}
