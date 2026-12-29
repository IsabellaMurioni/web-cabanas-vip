import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { navItems, site, whatsappUrl } from '@/data/site'
import { Logo } from './Logo'

const link = 'inline-block py-1.5 underline-offset-4 hover:underline'

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="mb-3 font-sans text-sm font-normal tracking-normal text-cream/65">{title}</h2>
      <ul>{children}</ul>
    </div>
  )
}

function External({ href, children }: { href: string; children: ReactNode }) {
  return (
    <li>
      <a href={href} target="_blank" rel="noreferrer" className={link}>
        {children}
      </a>
    </li>
  )
}

export function Footer() {
  return (
    <footer className="bg-espresso px-gutter pt-section pb-28 text-cream lg:pb-10">
      <div className="mx-auto max-w-[100rem]">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1fr_auto_auto_auto] lg:gap-x-20">
          <Logo tone="cream" className="h-28 justify-self-start" />

          <Column title="Explorar">
            {[...navItems, { label: 'Reservar', to: '/reserva' }].map(({ label, to }) => (
              <li key={to}>
                <Link to={to} className={link}>
                  {label}
                </Link>
              </li>
            ))}
          </Column>

          <Column title="Contacto">
            <External href={whatsappUrl()}>WhatsApp {site.phoneLabel}</External>
            <li>
              <a href={`mailto:${site.email}`} className={`${link} wrap-anywhere`}>
                {site.email}
              </a>
            </li>
            <External href={site.mapsUrl}>Cómo llegar</External>
          </Column>

          <Column title="Seguinos">
            <External href={site.instagramUrl}>Instagram</External>
            <External href={site.facebookUrl}>Facebook</External>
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
