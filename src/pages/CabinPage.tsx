import { useParams } from 'react-router'
import { PageHero } from '@/components/layout/PageHero'
import { ButtonLink } from '@/components/ui/Button'
import { Gallery } from '@/components/ui/Gallery'
import { Heading } from '@/components/ui/Heading'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { cabins } from '@/data/cabins'
import { media } from '@/data/media'
import { usePageMeta } from '@/hooks/usePageMeta'
import { bedsLabel } from '@/lib/format'
import type { Cabin } from '@/types'
import NotFoundPage from './NotFoundPage'

function CabinDetail({ cabin }: { cabin: Cabin }) {
  usePageMeta(cabin.name, cabin.summary)

  const facts = [
    [
      'Personas',
      cabin.kind === 'casa' ? `Hasta ${cabin.capacity.max}` : cabin.name.replace(/\D*([\d/]+).*/, '$1'),
    ],
    ['Superficie', cabin.area && `${cabin.area} m²`],
    ['Camas', bedsLabel(cabin.beds)],
    ['Baños', cabin.bathrooms],
  ].filter(([, value]) => value)

  return (
    <>
      <PageHero
        size="full"
        eyebrow={cabin.kind === 'casa' ? 'Casa individual' : 'Cabaña'}
        title={cabin.name}
        media={cabin.photos[0]?.media ?? media.jardin}
      />
      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <Heading size="lead">{cabin.summary}</Heading>
            <Reveal className="mt-10">
              <ButtonLink to={`/reserva?cabana=${cabin.slug}`} arrow>
                Consultar disponibilidad
              </ButtonLink>
            </Reveal>
          </div>
          <Reveal as="dl" className="border-t border-caramel/60">
            {facts.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-6 border-b border-caramel/60 py-4">
                <dt>{label}</dt>
                <dd className="text-right text-bark">{value}</dd>
              </div>
            ))}
          </Reveal>
        </div>
      </Section>
      {cabin.photos.length > 0 && <Gallery key={cabin.slug} photos={cabin.photos} />}
    </>
  )
}

export default function CabinPage() {
  const { slug } = useParams()
  const cabin = cabins.find((item) => item.slug === slug)
  return cabin ? <CabinDetail cabin={cabin} /> : <NotFoundPage />
}
