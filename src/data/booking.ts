import type { FaqItem } from '@/types'

export const bookingPolicies: FaqItem[] = [
  { question: 'Ingreso y salida', answer: 'Ingreso desde las 16:00 h. Salida hasta las 09:00 h, sin excepción en temporada alta. El resto del año, consultanos.' },
  { question: 'Seña', answer: 'Se abona el 30% del total por transferencia bancaria para confirmar la reserva.' },
  { question: 'Saldo', answer: 'El 70% restante se abona al ingresar, en efectivo. Consultanos por otros medios de pago.' },
  { question: 'Cancelación', answer: 'La seña no es reembolsable. Podés cambiar la fecha con un mes de anticipación, según disponibilidad. Si cancelás, el valor de la seña queda para una futura estadía.' },
  { question: 'Estadía mínima', answer: 'En verano, 7 noches (consultanos por otras opciones). En temporada baja y media, 2 noches.' },
]

export const faqs: FaqItem[] = [
  { question: '¿Cómo hago una reserva?', answer: 'Escribinos por WhatsApp o completá el formulario de reserva. Te pedimos algunos datos y una seña para confirmar tu estadía.' },
  { question: '¿Se aceptan mascotas?', answer: 'Sí. Avisanos al momento de reservar y mantené a tu mascota bajo supervisión.' },
  { question: '¿Hay estacionamiento?', answer: 'Sí, es gratuito y está incluido en el precio de la estadía.' },
  { question: '¿Con cuánta anticipación conviene reservar?', answer: 'Recomendamos al menos 15 días, sobre todo en temporada alta. También tomamos reservas de último momento según disponibilidad.' },
]
