import { Link } from 'react-router'
import { cabins } from '@/data/cabins'
import { cn } from '@/lib/cn'
import { bedsLabel } from '@/lib/format'
import type { Cabin } from '@/types'
import { MediaSlot, type MediaTone } from './MediaSlot'

const tones: MediaTone[] = ['cream', 'mist', 'sand']

export function CabinCard({ cabin, className }: { cabin: Cabin; className?: string }) {
  const facts = [cabin.area && `${cabin.area} m²`, bedsLabel(cabin.beds)].filter(Boolean).join(' · ')

  const cover = cabin.photos[0]?.media

  return (
    <Link
      to={`/cabanas/${cabin.slug}`}
      className={cn(
        'group relative block aspect-[4/5] overflow-hidden',
        cover ? 'text-white' : 'text-bark',
        className,
      )}
    >
      <MediaSlot
        media={cover}
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        tone={tones[cabins.indexOf(cabin) % tones.length]}
        className="absolute inset-0 h-full transition-transform duration-1000 ease-soft group-hover:scale-105"
      />
      {cover && <div className="absolute inset-0 bg-linear-to-t from-shade/85 via-shade/30 to-transparent" />}
      <div className="absolute inset-x-0 bottom-0 p-6 text-center sm:p-8">
        <h3 className="text-lead">{cabin.name}</h3>
        <p className="mt-3 text-[0.9375rem]">{facts}</p>
        <span className="mt-6 inline-flex min-h-11 items-center rounded-full border border-current/60 px-6 text-[0.9375rem] transition-colors duration-300 group-hover:border-white group-hover:bg-white group-hover:text-bark">
          Ver {cabin.kind === 'casa' ? 'la casa' : 'la cabaña'}
        </span>
      </div>
    </Link>
  )
}
