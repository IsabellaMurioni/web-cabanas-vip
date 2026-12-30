import { Cctv, Fan, SquareParking, Wifi } from 'lucide-react'
import type { DayMoment, IncludedService } from '@/types'
import { media } from './media'

/** La página de servicios sigue el día de un huésped. */
export const dayMoments: DayMoment[] = [
  {
    id: 'manana',
    title: 'A la mañana',
    phrase: 'Un desayuno sin apuro, en tu propia cocina.',
    services: [
      {
        title: 'Cocina equipada',
        description: 'Vajilla completa, microondas, cafetera, tostadora y pava eléctrica.',
      },
      { title: 'Limpieza diaria', description: 'Servicio de mucama todos los días.' },
    ],
    media: [media.jugo, media.desayuno, media.dormitorio, media.comedor],
  },
  {
    id: 'tarde',
    title: 'A la tarde',
    phrase: 'De la reposera al agua, y del agua a la reposera.',
    services: [
      { title: 'Pileta con solárium', description: 'Área de descanso con reposeras.' },
      { title: 'Sector de juegos', description: 'Área recreativa para los más chicos.' },
    ],
    media: [media.piletaDesdeArriba, media.solarium, media.hamacas],
  },
  {
    id: 'noche',
    title: 'A la noche',
    phrase: 'Un asado en el quincho, todos en la misma mesa.',
    services: [
      { title: 'Quincho con parrillas', description: 'Espacio cubierto con parrilla y mesa para reunirse.' },
      { title: 'TV por cable', description: 'En tu cabaña, para terminar el día.' },
    ],
    media: [media.picada, media.jardinDeNoche, media.quincho, media.cascada],
  },
]

export const includedServices: IncludedService[] = [
  { icon: Wifi, title: 'Wi-Fi', description: 'Conexión en tu cabaña.' },
  { icon: SquareParking, title: 'Estacionamiento', description: 'Privado e incluido en la estadía.' },
  { icon: Fan, title: 'Ventiladores', description: 'En todas las habitaciones.' },
  { icon: Cctv, title: 'Cámaras de seguridad', description: 'Vigilancia las 24 horas.' },
]
