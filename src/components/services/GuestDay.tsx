import { Carousel } from '@/components/ui/Carousel'
import { HandTitle } from '@/components/ui/HandTitle'
import { Heading } from '@/components/ui/Heading'
import { Reveal } from '@/components/ui/Reveal'
import { dayMoments } from '@/data/services'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useNavbarColor } from '@/hooks/useNavbarColor'
import { cn } from '@/lib/cn'
import type { DayMoment } from '@/types'
import { AlwaysIncluded } from './AlwaysIncluded'

/** Color de la página y de la barra en cada momento. La barra va un tono más marcada. */
const moods = {
  manana: { page: 'bg-cream', navbar: 'var(--color-butter)' },
  tarde: { page: 'bg-mist', navbar: 'var(--color-aqua)' },
  noche: { page: 'bg-sand', navbar: 'var(--color-dune)' },
  incluido: { page: 'bg-white', navbar: 'var(--color-butter)' },
}

interface LayoutProps {
  moment: DayMoment
}

function Intro({ moment }: LayoutProps) {
  return (
    <>
      <HandTitle as="h2">{moment.title}</HandTitle>
      <Heading as="p" size="lead" className="mt-4 max-w-md lg:mt-6">
        {moment.phrase}
      </Heading>
    </>
  )
}

function ServiceList({ moment, className }: LayoutProps & { className?: string }) {
  return (
    <Reveal as="ul" className={cn('grid gap-8', className)}>
      {moment.services.map(({ title, description }) => (
        <li key={title} className="border-t border-caramel pt-5">
          <h3 className="text-2xl">{title}</h3>
          <p className="mt-2 max-w-sm">{description}</p>
        </li>
      ))}
    </Reveal>
  )
}

/** Texto a la izquierda; las fotos a la derecha. */
function Morning({ moment }: LayoutProps) {
  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-x-10">
      <div className="flex flex-col justify-between gap-12 lg:col-span-4">
        <div>
          <Intro moment={moment} />
        </div>
        <ServiceList moment={moment} />
      </div>
      <Reveal className="lg:col-span-7 lg:col-start-6">
        <Carousel
          items={moment.media}
          label={moment.title}
          sizes="(min-width: 1024px) 58vw, 100vw"
          className="aspect-[4/3]"
        />
      </Reveal>
    </div>
  )
}

/** Una foto panorámica y el texto debajo, a lo ancho. */
function Afternoon({ moment }: LayoutProps) {
  return (
    <>
      <Reveal>
        <Carousel
          items={moment.media}
          label={moment.title}
          className="aspect-[4/3] lg:aspect-auto lg:h-[min(72svh,46rem)]"
        />
      </Reveal>
      <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-2">
        <div>
          <Intro moment={moment} />
        </div>
        <ServiceList moment={moment} className="content-start sm:grid-cols-2" />
      </div>
    </>
  )
}

/** Todo centrado: el título, la foto enmarcada por el fondo y los servicios debajo. */
function Night({ moment }: LayoutProps) {
  return (
    <div className="mx-auto max-w-5xl">
      <div className="flex flex-col items-center text-center">
        <Intro moment={moment} />
      </div>
      <Reveal className="mt-10 lg:mt-14">
        <Carousel
          items={moment.media}
          label={moment.title}
          sizes="(min-width: 1024px) 64rem, 100vw"
          className="aspect-[4/3] lg:aspect-auto lg:h-[min(68svh,42rem)]"
        />
      </Reveal>
      <ServiceList moment={moment} className="mt-10 sm:grid-cols-2 lg:mt-14 lg:gap-x-10" />
    </div>
  )
}

const layouts = { manana: Morning, tarde: Afternoon, noche: Night }

/** Los servicios, contados de la mañana a la noche. El fondo y la barra acompañan la luz del día. */
export function GuestDay() {
  const [ref, active] = useActiveSection<HTMLDivElement>('manana')

  const mood = moods[active as keyof typeof moods]
  useNavbarColor(mood.navbar)

  return (
    <div ref={ref} className={cn('transition-colors duration-1000', mood.page)}>
      {dayMoments.map((moment) => {
        const Layout = layouts[moment.id]
        return (
          <section key={moment.id} data-section={moment.id} className="px-gutter py-section">
            <Layout moment={moment} />
          </section>
        )
      })}
      <AlwaysIncluded />
    </div>
  )
}
