import type { SocialNetwork } from '@/components/ui/SocialIcon'
import type { NavItem } from '@/types'
import { cabins } from './cabins'

const WHATSAPP_NUMBER = '5491150995700'

export const site = {
  name: 'Cabañas VIP',
  location: 'Santa Clara del Mar',
  region: 'Buenos Aires, Argentina',
  phoneLabel: '+54 9 11 5099-5700',
  email: 'ventashotelesdelacosta@hotmail.com',
  mapsUrl: 'https://maps.app.goo.gl/FekrkNxunaeV9yBF7',
} as const

export const socials: Array<{ network: SocialNetwork; label: string; url: string }> = [
  { network: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/cabanas.vip/' },
  { network: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/complejocabanasvip/' },
  { network: 'tiktok', label: 'TikTok', url: 'https://www.tiktok.com/@cabanas.vipp' },
]

export function whatsappUrl(message = '¡Hola! Quiero consultar por una cabaña.') {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const navItems: NavItem[] = [
  { label: 'Inicio', to: '/' },
  {
    label: 'Cabañas',
    to: '/cabanas',
    children: cabins.map(({ name, slug }) => ({ label: name, to: `/cabanas/${slug}` })),
  },
  { label: 'Servicios', to: '/servicios' },
]
