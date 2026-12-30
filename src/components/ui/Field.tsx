import type { ComponentProps, ReactNode } from 'react'
import { useId } from 'react'
import { cn } from '@/lib/cn'

const control =
  'w-full rounded-none border-0 border-b border-espresso/50 bg-transparent py-3 text-body text-espresso transition-colors placeholder:text-espresso/70 hover:border-espresso focus:border-clay focus:outline-none focus-visible:shadow-[0_1px_0_0_var(--color-clay)]'

interface FieldProps {
  label: string
  className?: string
}

function Wrapper({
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
        {!required && <span className="text-espresso/80"> (opcional)</span>}
      </label>
      {children}
    </div>
  )
}

export function TextField({ label, className, ...props }: FieldProps & Omit<ComponentProps<'input'>, 'id'>) {
  const id = useId()
  return (
    <Wrapper id={id} label={label} required={props.required} className={className}>
      <input id={id} className={control} {...props} />
    </Wrapper>
  )
}

export function SelectField({
  label,
  className,
  children,
  ...props
}: FieldProps & Omit<ComponentProps<'select'>, 'id'>) {
  const id = useId()
  return (
    <Wrapper id={id} label={label} required={props.required} className={className}>
      <select id={id} className={control} {...props}>
        {children}
      </select>
    </Wrapper>
  )
}

export function TextAreaField({
  label,
  className,
  ...props
}: FieldProps & Omit<ComponentProps<'textarea'>, 'id'>) {
  const id = useId()
  return (
    <Wrapper id={id} label={label} required={props.required} className={className}>
      <textarea id={id} rows={4} className={cn(control, 'resize-y')} {...props} />
    </Wrapper>
  )
}
