import type { MediaTone } from '@/components/ui/MediaSlot'
import type { Media } from '@/types'
import { media } from './media'

interface Space {
  id: string
  title: string
  text: string
  tone: MediaTone
  media: Media
}

/** Espacios comunes que se muestran en el inicio. */
export const spaces: Space[] = [
  {
    id: 'pileta',
    title: 'La pileta',
    text: 'Para refrescarse y tomar sol, en medio del jardín.',
    tone: 'aqua',
    media: media.pileta,
  },
  {
    id: 'relax',
    title: 'La zona de relax',
    text: 'Reposeras al sol, mesas y sombrillas de paja sobre el césped.',
    tone: 'peach',
    media: media.relax,
  },
  {
    id: 'parrillas',
    title: 'Las parrillas',
    text: 'Parrillas al aire libre y un quincho cubierto, para comer todos juntos.',
    tone: 'caramel',
    media: media.parrillas,
  },
]
