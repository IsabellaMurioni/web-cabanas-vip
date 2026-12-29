import { cn } from '@/lib/cn'

const tones = {
  stone: 'bg-stone',
  rose: 'bg-rose',
  terracotta: 'bg-terracotta',
  brown: 'bg-brown',
}

interface MediaSlotProps {
  tone?: keyof typeof tones
  className?: string
}

/** Espacio reservado para una foto o video que se carga en la etapa de contenido. */
export function MediaSlot({ tone = 'stone', className }: MediaSlotProps) {
  return <div aria-hidden className={cn('w-full', tones[tone], className)} />
}
