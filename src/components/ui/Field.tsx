import type { ComponentProps, ReactNode } from 'react'
import { useId } from 'react'
import { cn } from '@/lib/cn'

/** Aspecto común de los campos: solo la línea de abajo. */
export const fieldControl =
  'w-full rounded-none border-0 border-b border-bark/50 bg-transparent py-3 text-body text-bark transition-colors placeholder:text-bark/70 hover:border-bark focus:border-earth focus:outline-none focus-visible:shadow-[0_1px_0_0_var(--color-earth)]'

export interface FieldProps {
  label: string
  className?: string
}

export function FieldWrapper({
  id,
  label,
  required,
  className,
  children,
}: FieldProps & { id: string; required?: boolean; children: ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="text-sm">
        {label}
        {!required && <span className="text-bark/80"> (opcional)</span>}
      </label>
      {children}
    </div>
  )
}

export function TextField({ label, className, ...props }: FieldProps & Omit<ComponentProps<'input'>, 'id'>) {
  const id = useId()
  return (
    <FieldWrapper id={id} label={label} required={props.required} className={className}>
      <input id={id} className={fieldControl} {...props} />
    </FieldWrapper>
  )
}

export function TextAreaField({
  label,
  className,
  ...props
}: FieldProps & Omit<ComponentProps<'textarea'>, 'id'>) {
  const id = useId()
  return (
    <FieldWrapper id={id} label={label} required={props.required} className={className}>
      <textarea id={id} rows={4} className={cn(fieldControl, 'resize-y')} {...props} />
    </FieldWrapper>
  )
}
