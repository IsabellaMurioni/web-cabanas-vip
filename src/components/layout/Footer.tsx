import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { SocialIcon } from '@/components/ui/SocialIcon'
import { navItems, site, socials, whatsappUrl } from '@/data/site'
import { Logo } from './Logo'

const linkClass = 'inline-flex min-h-11 items-center gap-3 underline-offset-4 hover:underline'

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="mb-5 font-sans text-sm font-normal tracking-normal text-cream/65">{title}</h2>
      <ul className="space-y-1">{children}</ul>
    </div>
  )
}

export function Footer() {
  return (
    <footer className="bg-espresso px-gutter pt-section pb-28 text-center text-cream lg:pb-10">
      <div className="mx-auto max-w-[100rem]">
        <Logo tone="cream" className="mx-auto h-32 lg:h-40" />

        <div className="mx-auto mt-16 grid max-w-6xl gap-16 md:grid-cols-3 md:gap-10 lg:mt-24">
          <Column title="Explorar">
            {[...navItems, { label: 'Reservar', to: '/reserva' }].map(({ label, to }) => (
              <li key={to}>
                <Link to={to} className={linkClass}>
                  {label}
                </Link>
              </li>
            ))}
          </Column>

          <Column title="Contacto">
            <li className="pb-3">
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noreferrer"
                aria-label={`WhatsApp ${site.phoneLabel}`}
                className="inline-flex min-h-12 items-center rounded-full border border-cream px-7 whitespace-nowrap transition-colors duration-300 hover:bg-cream hover:text-espresso"
              >
                {site.phoneLabel}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className={`${linkClass} wrap-anywhere`}>
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.mapsUrl} target="_blank" rel="noreferrer" className={linkClass}>
                Cómo llegar
              </a>
            </li>
          </Column>

          <Column title="Seguinos">
            {socials.map(({ network, label, url }) => (
              <li key={network}>
                <a href={url} target="_blank" rel="noreferrer" className={linkClass}>
                  <SocialIcon network={network} className="size-[1.125rem]" />
                  {label}
                </a>
              </li>
            ))}
          </Column>
        </div>

        <div className="mt-section flex flex-col gap-2 border-t border-cream/15 pt-6 text-sm text-cream/65 sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. Todos los derechos reservados.
          </p>
          <p>
            {site.location}, {site.region}
          </p>
        </div>
      </div>
    </footer>
  )
}
