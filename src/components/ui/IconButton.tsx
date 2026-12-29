import type { LucideIcon } from 'lucide-react'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'

interface IconButtonProps extends Omit<ComponentProps<'button'>, 'children'> {
  icon: LucideIcon
  label: string
}

export function IconButton({ icon: Icon, label, className, ...props }: IconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      className={cn(
        'flex size-12 shrink-0 items-center justify-center rounded-full border border-current/40 transition-[opacity,border-color] duration-300 hover:border-current disabled:pointer-events-none disabled:opacity-30',
        className,
      )}
      {...props}
    >
      <Icon aria-hidden className="size-5" strokeWidth={1.25} />
    </button>
  )
}
