import { Check, ChevronDown } from 'lucide-react'
import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { cn } from '@/lib/cn'
import { FieldWrapper, fieldControl, type FieldProps } from './Field'

const LIST_HEIGHT = 304

interface SelectOption {
  value: string
  label: string
}

interface SelectFieldProps extends FieldProps {
  options: SelectOption[]
  value: string
  onChange: (value: string) => void
}

/**
 * Lista desplegable propia, con los colores de la web en lugar del menú del navegador.
 * El foco queda siempre en el botón: las flechas, Enter, Escape y las letras manejan la lista.
 */
export function SelectField({ label, className, options, value, onChange }: SelectFieldProps) {
  const id = useId()
  const button = useRef<HTMLButtonElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const [open, setOpen] = useState(false)
  const [upwards, setUpwards] = useState(false)
  const [active, setActive] = useState(0)

  const selected = Math.max(
    0,
    options.findIndex((option) => option.value === value),
  )
  const optionId = (index: number) => `${id}-${index}`

  // La opción marcada siempre queda a la vista dentro de la lista.
  useEffect(() => {
    const item = list.current?.children[active] as HTMLElement | undefined
    if (!open || !list.current || !item) return
    const { scrollTop, clientHeight } = list.current
    if (item.offsetTop < scrollTop) list.current.scrollTop = item.offsetTop
    else if (item.offsetTop + item.offsetHeight > scrollTop + clientHeight)
      list.current.scrollTop = item.offsetTop + item.offsetHeight - clientHeight
  }, [open, active])

  function show() {
    if (!button.current) return
    // Safari no enfoca los botones al tocarlos, y sin foco la lista no se cerraría al salir.
    button.current.focus()
    const { top, bottom } = button.current.getBoundingClientRect()
    setUpwards(bottom + LIST_HEIGHT > window.innerHeight && top > LIST_HEIGHT + 90)
    setActive(selected)
    setOpen(true)
  }

  function choose(index: number) {
    const option = options[index]
    if (option) onChange(option.value)
    setOpen(false)
  }

  function handleKeyDown(event: KeyboardEvent) {
    const { key } = event
    if (event.ctrlKey || event.metaKey || event.altKey) return
    if (key === 'Tab') return setOpen(false)

    const last = options.length - 1
    const moves: Record<string, number> = {
      ArrowDown: Math.min(active + 1, last),
      ArrowUp: Math.max(active - 1, 0),
      Home: 0,
      End: last,
    }
    const move = moves[key]

    if (key === 'Escape' && open) setOpen(false)
    else if (key === 'Enter' || key === ' ') {
      if (open) choose(active)
      else show()
    } else if (move !== undefined) {
      if (open) setActive(move)
      else show()
    } else if (key.length === 1) {
      // Con una letra o un número se salta a la próxima opción que empieza así.
      const from = open ? active : selected
      const match = options
        .map((_, step) => (from + 1 + step) % options.length)
        .find((index) => options[index]?.label.toLowerCase().startsWith(key.toLowerCase()))
      if (match === undefined) return
      if (!open) show()
      setActive(match)
    } else return
    event.preventDefault()
  }

  return (
    <FieldWrapper id={id} label={label} className={cn('relative', className)}>
      <button
        ref={button}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-lista`}
        aria-activedescendant={open ? optionId(active) : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onBlur={() => setOpen(false)}
        onKeyDown={handleKeyDown}
        className={cn(fieldControl, 'flex items-center justify-between gap-3 text-left')}
      >
        <span className={cn('truncate', !value && 'text-bark/70')}>{options[selected]?.label}</span>
        <ChevronDown
          aria-hidden
          className={cn(
            'size-5 shrink-0 text-earth transition-transform duration-500 ease-soft',
            open && 'rotate-180',
          )}
          strokeWidth={1.5}
        />
      </button>

      <ul
        ref={list}
        id={`${id}-lista`}
        role="listbox"
        aria-label={label}
        data-lenis-prevent
        // Tocar la lista no le saca el foco al botón, que la cerraría antes de elegir.
        onMouseDown={(event) => event.preventDefault()}
        style={{ maxHeight: LIST_HEIGHT }}
        className={cn(
          'absolute inset-x-0 z-20 overflow-y-auto overscroll-contain rounded-2xl border border-caramel/40 bg-white p-2 shadow-[0_18px_45px_-18px_rgb(53_36_27/0.35)] transition-[opacity,translate,visibility] duration-300 ease-soft',
          upwards ? 'bottom-full' : 'top-full mt-2',
          open
            ? 'visible translate-y-0 opacity-100'
            : cn('invisible opacity-0', upwards ? 'translate-y-2' : '-translate-y-2'),
        )}
      >
        {options.map((option, index) => (
          <li
            key={option.value}
            id={optionId(index)}
            role="option"
            aria-selected={index === selected}
            onMouseMove={() => setActive(index)}
            onClick={() => choose(index)}
            className={cn(
              'flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-xl px-4 py-2 transition-colors duration-200',
              index === active && 'bg-butter',
              index === selected && 'font-medium',
            )}
          >
            {option.label}
            {index === selected && (
              <Check aria-hidden className="size-4 shrink-0 text-earth" strokeWidth={2} />
            )}
          </li>
        ))}
      </ul>
    </FieldWrapper>
  )
}
