import { Link } from 'react-router'
import { cn } from '@/lib/cn'
import { bedsLabel } from '@/lib/format'
import type { Cabin } from '@/types'
import { MediaSlot } from './MediaSlot'

export function CabinCard({ cabin, className }: { cabin: Cabin; className?: string }) {
  const facts = [cabin.area && `${cabin.area} m²`, bedsLabel(cabin.beds)].filter(Boolean).join(' · ')

  return (
    <Link
      to={`/cabanas/${cabin.slug}`}
      className={cn('group relative block aspect-[4/5] overflow-hidden text-white', className)}
    >
      <MediaSlot
        tone="brown"
        className="absolute inset-0 h-full transition-transform duration-1000 ease-soft group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-linear-to-t from-espresso/90 via-espresso/20 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6 text-center sm:p-8">
        <h3 className="text-lead">{cabin.name}</h3>
        <p className="mt-3 text-[0.9375rem] text-white/85">{facts}</p>
        <span className="mt-6 inline-flex min-h-11 items-center rounded-full border border-white/60 px-6 text-[0.9375rem] transition-colors duration-300 group-hover:border-aqua group-hover:bg-aqua group-hover:text-espresso">
          Ver {cabin.kind === 'casa' ? 'la casa' : 'la cabaña'}
        </span>
      </div>
    </Link>
  )
}
