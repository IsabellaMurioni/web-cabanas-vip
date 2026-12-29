import { HandTitle } from '@/components/ui/HandTitle'
import { Heading } from '@/components/ui/Heading'
import { MediaSlot, type MediaTone } from '@/components/ui/MediaSlot'
import { Reveal } from '@/components/ui/Reveal'
import { dayMoments } from '@/data/services'
import { useActiveSection } from '@/hooks/useActiveSection'
import { cn } from '@/lib/cn'
import type { DayMoment } from '@/types'
import { AlwaysIncluded } from './AlwaysIncluded'

const backgrounds: Record<string, string> = {
  manana: 'bg-peach-light text-brown',
  tarde: 'bg-aqua-light text-brown',
  noche: 'bg-espresso text-white',
  incluido: 'bg-white text-brown',
}

interface LayoutProps {
  moment: DayMoment
  /** El fondo está oscuro en este momento. */
  dark: boolean
}

function Photo({
  moment,
  index = 0,
  tone,
  sizes,
  className,
}: Pick<LayoutProps, 'moment'> & { index?: number; tone: MediaTone; sizes?: string; className?: string }) {
  return <MediaSlot tone={tone} media={moment.media[index]} sizes={sizes} className={className} />
}

function Intro({ moment, dark }: LayoutProps) {
  return (
    <>
      <HandTitle as="h2" tone={dark ? 'inherit' : 'toffee'}>
        {moment.title}
      </HandTitle>
      <Heading as="p" size="lead" className="mt-4 max-w-md lg:mt-6">
        {moment.phrase}
      </Heading>
    </>
  )
}

function ServiceList({ moment, className }: Pick<LayoutProps, 'moment'> & { className?: string }) {
  return (
    <Reveal as="ul" className={cn('grid gap-8', className)}>
      {moment.services.map(({ title, description }) => (
        <li key={title} className="border-t-2 border-caramel pt-5">
          <h3 className="text-2xl">{title}</h3>
          <p className="mt-2 max-w-sm">{description}</p>
        </li>
      ))}
    </Reveal>
  )
}

/** Texto a la izquierda; dos fotos escalonadas a la derecha. */
function Morning({ moment, dark }: LayoutProps) {
  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-x-10">
      <div className="flex flex-col justify-between gap-12 lg:col-span-4">
        <div>
          <Intro moment={moment} dark={dark} />
        </div>
        <ServiceList moment={moment} />
      </div>
      <Reveal className="grid grid-cols-5 items-end gap-3 sm:gap-5 lg:col-span-7 lg:col-start-6">
        <Photo
          moment={moment}
          tone="peach"
          sizes="(min-width: 1024px) 35vw, 60vw"
          className="col-span-3 aspect-[3/4]"
        />
        <Photo
          moment={moment}
          index={1}
          tone="caramel"
          sizes="(min-width: 1024px) 23vw, 40vw"
          className="col-span-2 aspect-[3/4]"
        />
      </Reveal>
    </div>
  )
}

/** Una foto panorámica y el texto debajo, a lo ancho. */
function Afternoon({ moment, dark }: LayoutProps) {
  return (
    <>
      <Reveal>
        <Photo moment={moment} tone="aqua" className="aspect-[4/3] lg:aspect-auto lg:h-[min(56svh,40rem)]" />
      </Reveal>
      <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-2">
        <div>
          <Intro moment={moment} dark={dark} />
        </div>
        <ServiceList moment={moment} className="content-start sm:grid-cols-2" />
      </div>
    </>
  )
}

/** Todo centrado: el título, la foto enmarcada por el fondo oscuro y los servicios debajo. */
function Night({ moment, dark }: LayoutProps) {
  return (
    <div className="mx-auto max-w-5xl">
      <div className="flex flex-col items-center text-center">
        <Intro moment={moment} dark={dark} />
      </div>
      <Reveal className="mt-10 lg:mt-14">
        <Photo
          moment={moment}
          tone="caramel"
          sizes="(min-width: 1024px) 64rem, 100vw"
          className="aspect-[4/3] lg:aspect-auto lg:h-[min(56svh,38rem)]"
        />
      </Reveal>
      <ServiceList moment={moment} className="mt-10 sm:grid-cols-2 lg:mt-14 lg:gap-x-10" />
    </div>
  )
}

const layouts = { manana: Morning, tarde: Afternoon, noche: Night }

/** Los servicios, contados de la mañana a la noche. El fondo acompaña la luz del día. */
export function GuestDay() {
  const [ref, active] = useActiveSection<HTMLDivElement>('manana')
  const dark = active === 'noche'

  return (
    <div
      ref={ref}
      data-dark={dark || undefined}
      className={cn('transition-colors duration-1000', backgrounds[active])}
    >
      {dayMoments.map((moment) => {
        const Layout = layouts[moment.id]
        return (
          <section key={moment.id} data-section={moment.id} className="px-gutter py-section">
            <Layout moment={moment} dark={dark} />
          </section>
        )
      })}
      <AlwaysIncluded />
    </div>
  )
}
