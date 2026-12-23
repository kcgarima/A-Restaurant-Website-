import { Link } from 'react-router-dom'
import site from '../../config/site'
import { whatsappLink } from '../../lib/forms'

const year = new Date().getFullYear()

export default function Footer() {

  return (
    <footer className="gutter border-t border-line pb-8 pt-20">
      <p
        aria-hidden="true"
        className="text-outline font-heading text-[clamp(2.5rem,9vw,8rem)] font-extrabold uppercase leading-[0.9]"
      >
        {site.name}
      </p>

      <div className="mt-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h2 className="mb-4 text-sm uppercase tracking-[0.2em] text-accent">Explore</h2>
          <ul className="space-y-2">
            {[...site.nav, { label: 'Reserve a table', to: '/reserve' }].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="inline-block py-1 hover:text-accent">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-sm uppercase tracking-[0.2em] text-accent">Hours</h2>
          <ul className="space-y-2 text-muted">
            {site.hours.map((h) => (
              <li key={h.days}>
                <span className="text-ink">{h.days}</span>
                <br />
                {h.time}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-sm uppercase tracking-[0.2em] text-accent">Visit</h2>
          <address className="space-y-2 not-italic text-muted">
            <p>{site.contact.address}</p>
            <p><a href={`tel:${site.contact.phone.replace(/\s/g, '')}`} className="inline-block py-1 hover:text-accent">{site.contact.phone}</a></p>
            <p><a href={`mailto:${site.contact.email}`} className="inline-block py-1 hover:text-accent">{site.contact.email}</a></p>
          </address>
        </div>

        <div>
          <h2 className="mb-4 text-sm uppercase tracking-[0.2em] text-accent">Follow</h2>
          <ul className="space-y-2">
            {Object.entries(site.socials).map(([name, url]) => (
              <li key={name}>
                <a href={url} target="_blank" rel="noopener noreferrer" className="inline-block py-1 hover:text-accent">{name}</a>
              </li>
            ))}
            <li>
              <a href={whatsappLink('Hello! I have a question.')} target="_blank" rel="noopener noreferrer" className="inline-block py-1 hover:text-accent">WhatsApp</a>
            </li>
          </ul>
        </div>
      </div>

      <p className="mt-16 border-t border-line pt-6 text-sm text-muted">
        &copy; {year} {site.name}. All rights reserved.
      </p>
    </footer>
  )
}
