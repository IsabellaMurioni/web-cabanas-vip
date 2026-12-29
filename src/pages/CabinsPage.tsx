import { PageHero } from '@/components/layout/PageHero'
import { CabinCard } from '@/components/ui/CabinCard'
import { Section } from '@/components/ui/Section'
import { cabins } from '@/data/cabins'
import { usePageMeta } from '@/hooks/usePageMeta'

export default function CabinsPage() {
  usePageMeta('Cabañas', 'Cabañas para 2, 3, 4 y 6/7 personas, y Casa Jamaica para 5, en Santa Clara del Mar.')

  return (
    <>
      <PageHero eyebrow="De 2 a 7 personas" title={<>Encontrá <em>tu</em> cabaña</>} />
      <Section>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {cabins.map((cabin) => (
            <CabinCard key={cabin.slug} cabin={cabin} />
          ))}
        </div>
      </Section>
    </>
  )
}
