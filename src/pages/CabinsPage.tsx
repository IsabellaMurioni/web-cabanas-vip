import { PageHero } from '@/components/layout/PageHero'
import { CabinCard } from '@/components/ui/CabinCard'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { cabins } from '@/data/cabins'
import { media } from '@/data/media'
import { usePageMeta } from '@/hooks/usePageMeta'

export default function CabinsPage() {
  usePageMeta(
    'Cabañas',
    'Cabañas para 2, 3, 4 y 6/7 personas, y Casa Jamaica para 5, en Santa Clara del Mar.',
  )

  return (
    <>
      <PageHero
        media={media.desdeElAire}
        eyebrow="De 2 a 7 personas"
        title={
          <>
            Encontrá <em>tu</em> cabaña
          </>
        }
      />
      <Section>
        {/* Flex y no grid: así la última fila queda centrada. */}
        <Reveal className="flex flex-wrap justify-center gap-4">
          {cabins.map((cabin) => (
            <CabinCard
              key={cabin.slug}
              cabin={cabin}
              className="w-full sm:w-[calc((100%-1rem)/2)] xl:w-[calc((100%-2rem)/3)]"
            />
          ))}
        </Reveal>
      </Section>
    </>
  )
}
