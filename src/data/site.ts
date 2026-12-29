import type { NavItem } from '@/types'

const WHATSAPP_NUMBER = '5491150995700'

export const site = {
  name: 'Cabañas VIP',
  location: 'Santa Clara del Mar',
  region: 'Buenos Aires, Argentina',
  phoneLabel: '+54 9 11 5099-5700',
  email: 'ventashotelesdelacosta@hotmail.com',
  mapsUrl: 'https://maps.app.goo.gl/FekrkNxunaeV9yBF7',
  instagramUrl: 'https://www.instagram.com/cabanas.vip/',
  facebookUrl: 'https://www.facebook.com/complejocabanasvip/',
} as const

export function whatsappUrl(message = '¡Hola! Quiero consultar por una cabaña.') {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const navItems: NavItem[] = [
  { label: 'Inicio', to: '/' },
  { label: 'Cabañas', to: '/cabanas' },
  { label: 'Casa Jamaica', to: '/cabanas/casa-jamaica' },
  { label: 'Servicios', to: '/servicios' },
]
