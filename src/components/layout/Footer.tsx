import { Mail, MapPin, Phone } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { SocialIcon } from '@/components/ui/SocialIcon'
import { navItems, site, socials, whatsappUrl } from '@/data/site'
import { Logo } from './Logo'

const linkClass = 'inline-block py-1.5 underline-offset-4 hover:underline'

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="border-b-2 border-caramel pb-4 text-peach text-[1.875rem] leading-none font-normal tracking-normal">
        {title}
      </h2>
      <ul className="mt-5 space-y-1 text-lg">{children}</ul>
    </div>
  )
}

/** Enlace con su ícono dentro de un círculo fino. */
function IconLink({ href, icon, children }: { href: string; icon: ReactNode; children: ReactNode }) {
  const external = href.startsWith('http')
  return (
    <li>
      <a
        href={href}
        {...(external && { target: '_blank', rel: 'noreferrer' })}
        className="group inline-flex items-center gap-3 py-1.5"
      >
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-caramel transition-colors duration-300 group-hover:border-aqua group-hover:bg-aqua group-hover:text-espresso">
          {icon}
        </span>
        <span className="wrap-anywhere underline-offset-4 group-hover:underline">{children}</span>
      </a>
    </li>
  )
}

const [emailUser, emailDomain] = site.email.split('@')
const iconProps = { 'aria-hidden': true, className: 'size-3.5', strokeWidth: 1.5 }

export function Footer() {
  return (
    <footer
      data-dark
      className="bg-espresso px-gutter pt-16 pb-24 text-white lg:px-[clamp(3rem,5.5vw,7rem)] lg:pt-20 lg:pb-8"
    >
      <div className="mx-auto max-w-[100rem]">
        <Logo className="mx-auto h-20 lg:h-24" />

        <div className="mt-12 grid gap-y-12 md:grid-cols-[1fr_1.9fr_1fr] md:gap-x-8 lg:mt-14 lg:grid-cols-3 lg:gap-x-14">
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
            <IconLink href={whatsappUrl()} icon={<Phone {...iconProps} />}>
              {site.phoneLabel}
            </IconLink>
            <IconLink href={`mailto:${site.email}`} icon={<Mail {...iconProps} />}>
              {/* En columnas angostas, el corte va antes de la arroba. */}
              {emailUser}
              <wbr />@{emailDomain}
            </IconLink>
            <IconLink href={site.mapsUrl} icon={<MapPin {...iconProps} />}>
              {site.location}, {site.region}
            </IconLink>
          </Column>

          <Column title="Seguinos">
            {socials.map(({ network, label, url }) => (
              <IconLink key={network} href={url} icon={<SocialIcon network={network} className="size-3.5" />}>
                {label}
              </IconLink>
            ))}
          </Column>
        </div>

        <p className="mt-16 border-t border-white/20 pt-7 text-center text-[0.9375rem] text-white/65">
          © {new Date().getFullYear()} {site.name}. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  )
}
