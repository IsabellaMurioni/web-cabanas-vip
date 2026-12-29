import { ArrowRight } from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'
import { Link } from 'react-router'
import { cn } from '@/lib/cn'

type Variant = 'solid' | 'outline' | 'light'

const variants: Record<Variant, string> = {
  solid:
    'border-coral bg-coral font-bold text-white text-shadow-soft hover:border-aqua hover:bg-aqua hover:text-ink hover:text-shadow-none',
  outline: 'border-caramel text-ink hover:bg-peach',
  light: 'border-white bg-white font-bold text-toffee hover:border-aqua hover:bg-aqua hover:text-ink',
}

interface StyleProps {
  variant?: Variant
  arrow?: boolean
  className?: string
  children: ReactNode
}

function buttonClass(variant: Variant, className?: string) {
  return cn(
    'group inline-flex min-h-11 items-center justify-center gap-3 rounded-full border px-6 py-2 text-[0.9375rem] whitespace-nowrap transition-colors duration-300',
    'disabled:pointer-events-none disabled:opacity-50',
    variants[variant],
    className,
  )
}

function Content({ arrow, children }: Pick<StyleProps, 'arrow' | 'children'>) {
  return (
    <>
      {children}
      {arrow && (
        <ArrowRight
          aria-hidden
          className="size-4 transition-transform duration-500 ease-soft group-hover:translate-x-1"
          strokeWidth={1.5}
        />
      )}
    </>
  )
}

export function Button({
  variant = 'solid',
  arrow,
  className,
  children,
  type = 'button',
  ...props
}: StyleProps & Omit<ComponentProps<'button'>, keyof StyleProps>) {
  return (
    <button type={type} className={buttonClass(variant, className)} {...props}>
      <Content arrow={arrow}>{children}</Content>
    </button>
  )
}

/** Botón que navega: rutas internas con `/`, el resto abre en otra pestaña. */
export function ButtonLink({
  to,
  variant = 'solid',
  arrow,
  className,
  children,
}: StyleProps & { to: string }) {
  const styles = buttonClass(variant, className)
  const content = <Content arrow={arrow}>{children}</Content>

  return to.startsWith('/') ? (
    <Link to={to} className={styles}>
      {content}
    </Link>
  ) : (
    <a href={to} target="_blank" rel="noreferrer" className={styles}>
      {content}
    </a>
  )
}
