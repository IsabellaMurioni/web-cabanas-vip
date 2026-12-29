import type { MediaTone } from '@/components/ui/MediaSlot'

interface Space {
  id: string
  title: string
  text: string
  tone: MediaTone
  src?: string
}

/** Espacios comunes que se muestran en el inicio. */
export const spaces: Space[] = [
  {
    id: 'pileta',
    title: 'La pileta',
    text: 'Para refrescarse y tomar sol, en medio del jardín.',
    tone: 'brown',
  },
  {
    id: 'relax',
    title: 'La zona de relax',
    text: 'Reposeras al sol, mesas y sombrillas de paja sobre el césped.',
    tone: 'rose',
  },
  {
    id: 'parrillas',
    title: 'Las parrillas',
    text: 'Un quincho cubierto, con parrilla y mesa para comer todos juntos.',
    tone: 'terracotta',
  },
]
