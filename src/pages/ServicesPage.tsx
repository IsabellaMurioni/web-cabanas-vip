import { PageHero } from '@/components/layout/PageHero'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { services } from '@/data/services'
import { usePageMeta } from '@/hooks/usePageMeta'

export default function ServicesPage() {
  usePageMeta('Servicios', 'Pileta con solárium, quincho con parrillas, limpieza diaria, Wi-Fi y estacionamiento.')

  return (
    <>
      <PageHero eyebrow="Servicios" title={<>Todo listo para <em>descansar</em></>} />
      <Section>
        <Reveal as="ul" className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ id, title, description }) => (
            <li key={id} className="border-t border-brown/20 py-8">
              <h2 className="text-lead">{title}</h2>
              <p className="mt-3 max-w-sm">{description}</p>
            </li>
          ))}
        </Reveal>
      </Section>
    </>
  )
}
