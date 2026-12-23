import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import site from '../config/site'
import { items } from '../data/menu'
import { photo } from '../lib/images'
import { whatsappLink } from '../lib/forms'
import { usePageMeta } from '../lib/seo'
import Button from '../components/ui/Button'
import Section from '../components/ui/Section'
import SplitText from '../components/effects/SplitText'
import Parallax from '../components/effects/Parallax'
import Marquee from '../components/effects/Marquee'
import Reveal from '../components/effects/Reveal'

function Testimonials() {
  const [i, setI] = useState(0)
  const t = site.testimonials[i]
  return (
    <div className="max-w-4xl">
      <AnimatePresence mode="wait">
        <motion.figure
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.35 }}
          className="min-h-56"
        >
          <blockquote className="font-heading text-3xl font-bold leading-tight sm:text-5xl">
            &ldquo;{t.quote}&rdquo;
          </blockquote>
          <figcaption className="mt-6 text-muted">
            <span className="font-bold text-ink">{t.name}</span> &mdash; {t.role}
          </figcaption>
        </motion.figure>
      </AnimatePresence>
      <div className="mt-8 flex gap-3" role="group" aria-label="Choose testimonial">
        {site.testimonials.map((x, n) => (
          <button
            key={x.name}
            type="button"
            onClick={() => setI(n)}
            aria-label={`Show review by ${x.name}`}
            aria-current={n === i}
            className="flex h-11 w-11 cursor-pointer items-center justify-center"
          >
            <span className={`h-1 rounded-full transition-all ${n === i ? 'w-10 bg-accent' : 'w-5 bg-line'}`} />
          </button>
        ))}
      </div>
    </div>
  )
}

export default function Home() {
  usePageMeta('Modern Himalayan Restaurant', site.description)
  const strip = useRef(null)
  const featured = items.filter((d) => d.featured)
  const momo = items.find((d) => d.category === 'momo') ?? items[0]

  const scrollStrip = (dir) => {
    const el = strip.current
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.7, behavior: 'smooth' })
  }

  return (
    <main id="main">
      {/* Hero: forced dark so the photo stays moody in light mode */}
      <section className="dark relative flex min-h-svh items-end overflow-hidden bg-bg text-ink">
        <div className="absolute inset-0">
          <Parallax src="hero" alt="" width={1800} priority className="h-full" />
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/50 to-bg/30" />
        </div>
        <div className="gutter relative w-full pb-16 pt-40 md:pb-24">
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-secondary">
            Thamel, Kathmandu &middot; Himalayan kitchen
          </p>
          <SplitText
            lines={['Taste the', 'Himalaya,', 'served with fire.']}
            highlight={['fire']}
            className="text-[clamp(3rem,10.5vw,10rem)] font-extrabold uppercase leading-[0.88]"
          />
          <p className="mt-8 max-w-lg text-lg text-ink/80">{site.tagline}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button to="/reserve">Reserve a table</Button>
            <Button href={whatsappLink('Hello! I would like to place an order.')} target="_blank" rel="noopener noreferrer" variant="outline">
              Order on WhatsApp
            </Button>
            <Button to="/menu" variant="ghost">See the menu</Button>
          </div>
        </div>
      </section>

      <div className="border-y border-line py-6">
        <Marquee items={site.marquee} className="font-heading text-4xl font-extrabold uppercase sm:text-6xl" />
      </div>

      {/* Momo feature: image with overlapping text */}
      <section className="gutter py-20 md:py-32">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="aspect-[4/3] overflow-hidden rounded-sm">
              <Parallax src="momo" alt="Bowls of steamed momo" width={1200} className="h-full" />
            </div>
          </div>
          <Reveal className="lg:col-span-6 lg:-ml-24 lg:mt-40">
            <div className="rounded-sm border border-line bg-surface p-8 sm:p-12">
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-accent">Signature</p>
              <h2 className="text-4xl font-extrabold uppercase leading-none sm:text-6xl">
                Folded by hand, steamed to order
              </h2>
              <p className="mt-6 text-muted">{momo.description}</p>
              <Button to="/menu" className="mt-8">Explore momo</Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Popular dishes: horizontal snap strip */}
      <section className="py-16 md:py-24">
        <div className="gutter mb-10 flex items-end justify-between gap-6">
          <Reveal>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-accent">Popular</p>
            <h2 className="text-5xl leading-[0.95] sm:text-7xl">Guest favourites</h2>
          </Reveal>
          <div className="hidden gap-3 sm:flex">
            <button type="button" onClick={() => scrollStrip(-1)} aria-label="Scroll left" className="h-12 w-12 cursor-pointer rounded-sm border border-line hover:border-accent hover:text-accent">&larr;</button>
            <button type="button" onClick={() => scrollStrip(1)} aria-label="Scroll right" className="h-12 w-12 cursor-pointer rounded-sm border border-line hover:border-accent hover:text-accent">&rarr;</button>
          </div>
        </div>
        <ul
          ref={strip}
          data-lenis-prevent
          className="gutter flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none]"
        >
          {featured.map((d, n) => (
            <li key={d.id} className={`w-[78vw] shrink-0 snap-start sm:w-80 ${n % 2 ? 'sm:mt-12' : ''}`}>
              <div className="aspect-[4/5] overflow-hidden rounded-sm">
                <img src={photo(d.image, 600)} alt={d.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
              </div>
              <div className="mt-4 flex items-start justify-between gap-3">
                <h3 className="text-xl font-bold">{d.name}</h3>
                <span className="rounded-sm bg-secondary px-2 py-1 text-sm font-bold text-secondary-contrast">
                  {site.currency.symbol} {d.price}
                </span>
              </div>
              <p className="mt-1 text-sm text-muted">{d.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <Section eyebrow="Why us" title="Cooked with intent">
        <ol className="border-t border-line">
          {site.why.map((w, n) => (
            <Reveal key={w.title}>
              <li className="grid gap-2 border-b border-line py-8 md:grid-cols-12 md:items-baseline">
                <span className="font-heading text-2xl font-extrabold text-accent md:col-span-1">0{n + 1}</span>
                <h3 className="text-3xl font-extrabold uppercase md:col-span-5 md:text-4xl">{w.title}</h3>
                <p className="text-muted md:col-span-5 md:col-start-8">{w.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section eyebrow="Kind words" title="What guests say" className="bg-surface">
        <Testimonials />
      </Section>

      {/* Hours + location */}
      <section className="gutter grid gap-12 py-20 md:py-32 lg:grid-cols-2">
        <Reveal>
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-accent">Visit</p>
          <h2 className="text-5xl leading-[0.95] sm:text-7xl">Come hungry</h2>
          <ul className="mt-8 space-y-4">
            {site.hours.map((h) => (
              <li key={h.days} className="flex justify-between gap-6 border-b border-line pb-4">
                <span className="font-bold">{h.days}</span>
                <span className="text-muted">{h.time}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-muted">{site.contact.address}</p>
          <Button
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.contact.mapQuery)}`}
            target="_blank"
            rel="noopener noreferrer"
            variant="outline"
            className="mt-6"
          >
            Get directions
          </Button>
        </Reveal>
        <div className="aspect-[4/3] overflow-hidden rounded-sm lg:mt-16">
          <Parallax src="interior" alt="The dining room" width={1200} className="h-full" />
        </div>
      </section>

      <section className="bg-accent px-5 py-20 text-accent-contrast sm:px-10 md:py-32 lg:px-16">
        <h2 className="text-[clamp(2.5rem,8vw,7rem)] font-extrabold uppercase leading-[0.9]">
          Save your table tonight
        </h2>
        <Button to="/reserve" variant="outline" className="mt-10 !border-current !text-current hover:!bg-bg hover:!text-ink">
          Reserve now
        </Button>
      </section>
    </main>
  )
}
