/** Lo que se muestra y se manda cuando un dato queda sin elegir. */
export const UNDECIDED = 'No lo sé todavía'

/** Solo el nombre es obligatorio: el resto puede venir vacío. */
export interface BookingRequest {
  name: string
  guests: string
  cabin: string
  checkIn: string
  checkOut: string
  notes: string
}

/** Fecha local en formato AAAA-MM-DD, el que usan los campos de fecha. */
export function toDateInput(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

/** Día siguiente a una fecha AAAA-MM-DD. */
export function nextDay(value: string) {
  const date = new Date(`${value}T12:00:00`)
  date.setDate(date.getDate() + 1)
  return toDateInput(date)
}

const readableDate = (value: string) => value.split('-').reverse().join('/') || UNDECIDED

export function bookingMessage({ name, guests, cabin, checkIn, checkOut, notes }: BookingRequest) {
  const lines = [
    '¡Hola! Quiero consultar disponibilidad en Cabañas VIP.',
    '',
    `*Nombre:* ${name.trim()}`,
    `*Personas:* ${guests || UNDECIDED}`,
    `*Cabaña:* ${cabin || UNDECIDED}`,
    `*Ingreso:* ${readableDate(checkIn)}`,
    `*Salida:* ${readableDate(checkOut)}`,
  ]
  if (notes.trim()) lines.push(`*Mensaje:* ${notes.trim()}`)
  return lines.join('\n')
}
