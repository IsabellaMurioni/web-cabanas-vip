import { useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router'
import { Button } from '@/components/ui/Button'
import { TextAreaField, TextField } from '@/components/ui/Field'
import { SelectField } from '@/components/ui/SelectField'
import { cabins } from '@/data/cabins'
import { whatsappUrl } from '@/data/site'
import { UNDECIDED, bookingMessage, nextDay, toDateInput } from '@/lib/booking'

const MAX_GUESTS = Math.max(...cabins.map(({ capacity }) => capacity.max))
const undecided = { value: '', label: UNDECIDED }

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
        cabin: cabin?.name ?? '',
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
      <SelectField
        label="Cabaña"
        value={slug}
        onChange={changeCabin}
        options={[undecided, ...cabins.map((item) => ({ value: item.slug, label: item.name }))]}
      />
      <SelectField
        label="Personas"
        value={guests}
        onChange={setGuests}
        options={[
          undecided,
          ...Array.from({ length: maxGuests }, (_, index) => ({
            value: String(index + 1),
            label: index === 0 ? '1 persona' : `${index + 1} personas`,
          })),
        ]}
      />
      <TextField
        label="Ingreso"
        name="ingreso"
        type="date"
        min={today}
        value={checkIn}
        onChange={(event) => changeCheckIn(event.target.value)}
      />
      <TextField
        label="Salida"
        name="salida"
        type="date"
        min={nextDay(checkIn || today)}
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
