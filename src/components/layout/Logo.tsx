import logoUrl from '@/assets/logo/logo.svg'
import { site } from '@/data/site'
import { cn } from '@/lib/cn'

/** Único logo del sitio. Toma el color del texto para leerse sobre fondos claros y oscuros. */
export function Logo({ className }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label={site.name}
      style={{ mask: `url("${logoUrl}") center / contain no-repeat` }}
      className={cn('block aspect-[1874/1372] bg-current', className)}
    />
  )
}
