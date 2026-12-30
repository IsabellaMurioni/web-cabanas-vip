import type { LucideIcon } from 'lucide-react'

export interface Media {
  src: string
  srcSet?: string
  alt: string
  /** Punto de la imagen que se mantiene a la vista al recortar, como `50% 30%`. */
  position?: string
  /** Si está, `src` es la foto que se ve mientras carga. */
  video?: { phone: string; desktop: string }
}

/** Sin `media` se muestra un color liso en su lugar. */
export interface Photo {
  label: string
  /** Cabaña a la que corresponde, cuando un tipo reúne varias. */
  unit?: string
  media?: Media
}

export interface Cabin {
  slug: string
  /** Nombre visible: las cabañas se agrupan por capacidad. */
  name: string
  kind: 'cabana' | 'casa'
  capacity: { min: number; max: number }
  /** Superficie en m². Ausente cuando todavía no está confirmada. */
  area?: number
  bedrooms?: number
  beds: { double: number; single: number }
  bathrooms: number
  summary: string
  photos: Photo[]
}

export interface Service {
  title: string
  description: string
}

export interface IncludedService extends Service {
  icon: LucideIcon
}

/** Un momento del día, con los servicios que se usan en ese rato. */
export interface DayMoment {
  id: 'manana' | 'tarde' | 'noche'
  title: string
  phrase: string
  services: Service[]
  media: Media[]
}

export interface FaqItem {
  question: string
  answer: string
}

export interface BookingPolicy {
  icon: LucideIcon
  title: string
  text: string
}

export interface NavItem {
  label: string
  to: string
  children?: NavItem[]
}
