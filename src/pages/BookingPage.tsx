import { BookingForm } from '@/components/booking/BookingForm'
import { PageHero } from '@/components/layout/PageHero'
import { Heading } from '@/components/ui/Heading'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { bookingPolicies } from '@/data/booking'
import { media } from '@/data/media'
import { usePageMeta } from '@/hooks/usePageMeta'

export default function BookingPage() {
  usePageMeta('Reservar', 'Consultá disponibilidad por WhatsApp y conocé las condiciones de reserva.')

  return (
    <>
      <PageHero
        media={media.frente}
        eyebrow="Reservas"
        title={
          <>
            Reservá <em>tu</em> lugar
          </>
        }
      />
      <Section>
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <Heading size="lead" className="mb-10">
              Escribinos con tus fechas y cuántos son.
            </Heading>
            <BookingForm />
          </div>
          <Reveal as="dl">
            {bookingPolicies.map(({ icon: Icon, title, text }) => (
              <div key={title} className="border-t border-brown/20 py-5">
                <dt className="flex items-center gap-3 text-espresso">
                  <Icon aria-hidden className="size-[1.125rem] shrink-0 text-terracotta" strokeWidth={1.5} />
                  {title}
                </dt>
                <dd className="mt-1">{text}</dd>
              </div>
            ))}
          </Reveal>
        </div>
      </Section>
    </>
  )
}
