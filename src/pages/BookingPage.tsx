import { PageHero } from '@/components/layout/PageHero'
import { ButtonLink } from '@/components/ui/Button'
import { Heading } from '@/components/ui/Heading'
import { Section } from '@/components/ui/Section'
import { bookingPolicies } from '@/data/booking'
import { whatsappUrl } from '@/data/site'
import { usePageMeta } from '@/hooks/usePageMeta'

export default function BookingPage() {
  usePageMeta('Reservar', 'Consultá disponibilidad por WhatsApp y conocé las condiciones de reserva.')

  return (
    <>
      <PageHero eyebrow="Reservas" title={<>Reservá <em>tu</em> lugar</>} />
      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <Heading size="lead">Escribinos con tus fechas y cuántos son.</Heading>
            <ButtonLink to={whatsappUrl()} arrow className="mt-10">
              Consultar por WhatsApp
            </ButtonLink>
          </div>
          <dl>
            {bookingPolicies.map(({ question, answer }) => (
              <div key={question} className="border-t border-brown/20 py-5">
                <dt className="text-espresso">{question}</dt>
                <dd className="mt-1">{answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>
    </>
  )
}
