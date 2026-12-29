import logoBrown from '@/assets/logo/logo-marron.png'
import logoCream from '@/assets/logo/logo-crema.png'
import { site } from '@/data/site'
import { cn } from '@/lib/cn'

export function Logo({ tone, className }: { tone: 'brown' | 'cream'; className?: string }) {
  return (
    <img
      src={tone === 'cream' ? logoCream : logoBrown}
      alt={site.name}
      width={480}
      height={387}
      className={cn('w-auto', className)}
    />
  )
}
