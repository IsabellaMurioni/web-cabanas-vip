import { ComplexSpaces } from '@/components/home/ComplexSpaces'
import { PageHero } from '@/components/layout/PageHero'
import { ButtonLink } from '@/components/ui/Button'
import { Heading } from '@/components/ui/Heading'
import { Section } from '@/components/ui/Section'
import { TOTAL_UNITS } from '@/data/cabins'
import { usePageMeta } from '@/hooks/usePageMeta'

export default function HomePage() {
  usePageMeta('Santa Clara del Mar')

  return (
    <>
      <PageHero
        size="full"
        title={
          <>
            Santa Clara,
            <br />
            <em>a pasos</em> del mar
          </>
        }
      >
        <p>Cabañas para 2 a 7 personas, con pileta, quincho y parrillas.</p>
      </PageHero>
      <Section>
        <Heading eyebrow="El complejo" size="lead" className="max-w-3xl">
          Somos {TOTAL_UNITS} alojamientos independientes en Santa Clara del Mar, pensados para
          descansar en pareja, en familia o con amigos.
        </Heading>
        <ButtonLink to="/cabanas" variant="outline" arrow className="mt-10">
          Ver las cabañas
        </ButtonLink>
      </Section>
      <ComplexSpaces />
    </>
  )
}
