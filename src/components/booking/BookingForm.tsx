import { useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router'
import { Button } from '@/components/ui/Button'
import { SelectField, TextAreaField, TextField } from '@/components/ui/Field'
import { cabins } from '@/data/cabins'
import { whatsappUrl } from '@/data/site'
import { bookingMessage, nextDay, toDateInput } from '@/lib/booking'

const MAX_GUESTS = Math.max(...cabins.map(({ capacity }) => capacity.max))
const ANY_CABIN = 'Todavía no sé, recomiéndenme'

/** Arma la consulta y abre WhatsApp con el mensaje ya escrito. */
export function BookingForm() {
  const [params] = useSearchParams()
  const [slug, setSlug] = useState(
    () => cabins.find((cabin) => cabin.slug === params.get('cabana'))?.slug ?? '',
  )
  const [guests, setGuests] = useState('')
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')

  const cabin = cabins.find((item) => item.slug === slug)
  const maxGuests = cabin?.capacity.max ?? MAX_GUESTS
  const today = toDateInput(new Date())

  function changeCabin(value: string) {
    setSlug(value)
    const max = cabins.find((item) => item.slug === value)?.capacity.max ?? MAX_GUESTS
    if (Number(guests) > max) setGuests('')
  }

  function changeCheckIn(value: string) {
    setCheckIn(value)
    if (checkOut && checkOut <= value) setCheckOut('')
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const url = whatsappUrl(
      bookingMessage({
        name: String(data.get('nombre')),
        guests,
        cabin: cabin?.name ?? ANY_CABIN,
        checkIn,
        checkOut,
        notes: String(data.get('mensaje')),
      }),
    )

    // Si el navegador bloquea la pestaña nueva, se abre en la misma.
    const tab = window.open(url, '_blank')
    if (tab) tab.opener = null
    else window.location.assign(url)
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
      <TextField
        label="Nombre y apellido"
        name="nombre"
        autoComplete="name"
        pattern=".*\S.*"
        required
        className="sm:col-span-2"
      />
      <SelectField label="Cabaña" name="cabana" required value={slug} onChange={(event) => changeCabin(event.target.value)}>
        <option value="" disabled>
          Elegí una
        </option>
        {cabins.map(({ slug: value, name }) => (
          <option key={value} value={value}>
            {name}
          </option>
        ))}
        <option value="cualquiera">Todavía no sé</option>
      </SelectField>
      <SelectField label="Personas" name="personas" required value={guests} onChange={(event) => setGuests(event.target.value)}>
        <option value="" disabled>
          ¿Cuántos son?
        </option>
        {Array.from({ length: maxGuests }, (_, index) => (
          <option key={index + 1}>{index + 1}</option>
        ))}
      </SelectField>
      <TextField
        label="Ingreso"
        name="ingreso"
        type="date"
        min={today}
        required
        value={checkIn}
        onChange={(event) => changeCheckIn(event.target.value)}
      />
      <TextField
        label="Salida"
        name="salida"
        type="date"
        min={nextDay(checkIn || today)}
        required
        value={checkOut}
        onChange={(event) => setCheckOut(event.target.value)}
      />
      <TextAreaField label="Mensaje" name="mensaje" rows={3} className="sm:col-span-2" />
      <div className="sm:col-span-2">
        <Button type="submit" arrow className="w-full sm:w-auto">
          Enviar por WhatsApp
        </Button>
        <p className="mt-4 text-sm">Se abre WhatsApp con tu consulta escrita. Solo tenés que enviarla.</p>
      </div>
    </form>
  )
}
