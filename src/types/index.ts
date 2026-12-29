import type { LucideIcon } from 'lucide-react'

/** Sin `src` se muestra un color liso en su lugar. */
export interface Photo {
  label: string
  src?: string
}

export interface Cabin {
  slug: string
  /** Nombre visible. Se reemplaza por el nombre propio cuando esté confirmado. */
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
  photos: Photo[]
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
