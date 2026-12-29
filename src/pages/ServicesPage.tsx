import { PageHero } from '@/components/layout/PageHero'
import { GuestDay } from '@/components/services/GuestDay'
import { media } from '@/data/media'
import { usePageMeta } from '@/hooks/usePageMeta'

export default function ServicesPage() {
  usePageMeta(
    'Servicios',
    'Pileta con solárium, quincho con parrillas, limpieza diaria, Wi-Fi y estacionamiento.',
  )

  return (
    <>
      <PageHero
        media={media.jardin}
        eyebrow="Servicios"
        title={
          <>
            Todo listo para <em>descansar</em>
          </>
        }
      >
        <p>Así es un día en Cabañas Vip, de la mañana a la noche.</p>
      </PageHero>
      <GuestDay />
    </>
  )
}
