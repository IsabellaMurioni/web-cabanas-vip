import { useState } from 'react'
import { PageHero } from '@/components/layout/PageHero'
import { Button } from '@/components/ui/Button'
import { CabinCard } from '@/components/ui/CabinCard'
import { TextAreaField, TextField } from '@/components/ui/Field'
import { Heading } from '@/components/ui/Heading'
import { Section } from '@/components/ui/Section'
import { SelectField } from '@/components/ui/SelectField'
import { cabins } from '@/data/cabins'
import { usePageMeta } from '@/hooks/usePageMeta'

const colors = [
  ['Blanco', 'bg-white'],
  ['Sol suave', 'bg-cream'],
  ['Amarillo pastel', 'bg-sun'],
  ['Amarillo clarito', 'bg-butter'],
  ['Beige', 'bg-sand'],
  ['Turquesa suave', 'bg-mist'],
  ['Turquesa', 'bg-aqua'],
  ['Marrón', 'bg-earth'],
  ['Marrón oscuro', 'bg-bark'],
]

export default function StyleGuidePage() {
  usePageMeta('Guía de estilos')
  const [guests, setGuests] = useState('')

  return (
    <>
      <PageHero
        eyebrow="Guía de estilos"
        title={
          <>
            El <em>sistema</em> visual
          </>
        }
      />

      <Section>
        <Heading eyebrow="Colores">Paleta</Heading>
        <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
          {colors.map(([name, className]) => (
            <li key={name}>
              <div className={`aspect-square border border-bark/15 ${className}`} />
              <p className="mt-2 text-sm">{name}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="cream">
        <div className="space-y-12">
          <Heading size="display">
            Cabañas Vip, <em>a pasos</em> del mar
          </Heading>
          <Heading eyebrow="Texto manuscrito">
            ¿Cuántos <em>son</em>?
          </Heading>
          <Heading size="lead" className="max-w-3xl">
            Cabañas independientes, con cocina equipada, pileta y quincho para compartir.
          </Heading>
          <p className="max-w-xl">Texto de lectura: ingreso desde las 16:00 h y salida hasta las 09:00 h.</p>
        </div>
      </Section>

      <Section>
        <Heading eyebrow="Acciones">Botones</Heading>
        <div className="mt-12 flex flex-wrap gap-4">
          <Button>Reservar</Button>
          <Button variant="outline" arrow>
            Ver las cabañas
          </Button>
          <Button disabled>No disponible</Button>
        </div>
      </Section>

      <Section tone="aqua">
        <Heading>
          Sobre <em>turquesa</em>
        </Heading>
        <div className="mt-12 flex flex-wrap gap-4">
          <Button variant="light">Reservar</Button>
        </div>
      </Section>

      <Section>
        <Heading eyebrow="Cabañas">Tarjetas</Heading>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {cabins.slice(2).map((cabin) => (
            <CabinCard key={cabin.slug} cabin={cabin} />
          ))}
        </div>
      </Section>

      <Section tone="cream">
        <Heading eyebrow="Reservas">Formulario</Heading>
        <form
          className="mt-12 grid max-w-4xl gap-8 sm:grid-cols-2"
          onSubmit={(event) => event.preventDefault()}
        >
          <TextField label="Nombre" name="nombre" autoComplete="name" required />
          <SelectField
            label="Personas"
            value={guests}
            onChange={setGuests}
            options={['', '1', '2', '3', '4', '5', '6', '7'].map((count) => ({
              value: count,
              label: count || 'No lo sé todavía',
            }))}
          />
          <TextField label="Ingreso" name="ingreso" type="date" />
          <TextField label="Salida" name="salida" type="date" />
          <TextAreaField label="Mensaje" name="mensaje" className="sm:col-span-2" />
          <Button type="submit" className="justify-self-start">
            Enviar
          </Button>
        </form>
      </Section>
    </>
  )
}
