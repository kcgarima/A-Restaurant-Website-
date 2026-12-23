import { useState } from 'react'
import site from '../config/site'
import { isDark, setDark } from '../lib/theme'
import Button from '../components/ui/Button'
import Section from '../components/ui/Section'
import Parallax from '../components/effects/Parallax'
import SplitText from '../components/effects/SplitText'
import Marquee from '../components/effects/Marquee'
import Reveal from '../components/effects/Reveal'

const dishes = [
  { name: 'Jhol Momo', note: 'Steamed dumplings in warm sesame-tomato broth', price: 320 },
  { name: 'Dal Bhat Thali', note: 'Lentils, rice, greens, pickle, one bold curry', price: 650 },
  { name: 'Newari Khaja Set', note: 'Beaten rice, spiced buffalo, egg, black soybeans', price: 580 },
  { name: 'Sekuwa Skewers', note: 'Wood-fire grilled, timur pepper, lemon', price: 460 },
]

const swatches = ['bg', 'surface', 'ink', 'accent', 'secondary']

// Phase 1 design-system preview (the real Home page comes in Phase 2).
export default function Preview() {
  const [dark, setDarkState] = useState(isDark())

  const toggleDark = () => {
    setDark(!dark)
    setDarkState(!dark)
  }

  return (
    <main>
      {/* Temporary top bar for the preview only */}
      <div className="fixed inset-x-0 top-0 z-50 flex items-center justify-between bg-gradient-to-b from-bg/90 to-transparent px-5 pb-8 pt-4 sm:px-10 lg:px-16">
        <span className="font-heading text-lg font-extrabold tracking-tight">{site.name}</span>
        <Button variant="outline" magnetic={false} onClick={toggleDark} className="min-h-11 bg-bg/60 py-2 backdrop-blur">
          {dark ? 'Light' : 'Dark'}
        </Button>
      </div>

      {/* HERO: always uses dark colors ("dark" class) because text sits on a photo */}
      <header className="dark relative min-h-svh overflow-hidden text-ink">
        <div className="absolute inset-0">
          <Parallax
            src={site.images.hero}
            alt="Nepali thali with rice, curries and pickles"
            width={2000}
            priority
            className="h-full"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/60 to-bg/30" />

        <div className="relative z-10 flex min-h-svh flex-col justify-end px-5 pb-14 pt-32 sm:px-10 lg:px-16">
          <p className="mb-6 text-sm font-bold uppercase tracking-[0.25em] text-secondary">
            Modern Himalayan kitchen - Kathmandu
          </p>
          <SplitText
            lines={['Taste the', 'Himalaya.']}
            highlight={['himalaya']}
            className="text-[clamp(3.5rem,13vw,12rem)] font-extrabold uppercase leading-[0.85]"
          />
          <div className="mt-12 flex flex-wrap items-end justify-between gap-8">
            <p className="max-w-sm text-lg text-ink/80">{site.description}</p>
            <div className="flex flex-wrap gap-4">
              <Button to="/wipe-demo">Order online</Button>
              <Button variant="outline">Reserve a table</Button>
            </div>
          </div>
        </div>
      </header>

      {/* MARQUEE */}
      <Marquee items={site.marquee} className="bg-accent py-5 text-accent-contrast" />

      {/* FEATURE 1: image left, text overlapping from the right */}
      <section className="relative px-5 py-24 sm:px-10 md:py-40 lg:px-16">
        <div className="grid grid-cols-12 items-start gap-y-10">
          <Parallax
            src={site.images.momo}
            alt="Steamed and pan-fried momo in rustic bowls"
            className="col-span-12 aspect-[4/5] md:col-span-7"
          />
          <Reveal className="relative z-10 col-span-12 md:col-span-6 md:col-start-7 md:-ml-24 md:mt-40">
            <span className="text-outline block font-heading text-[clamp(6rem,18vw,15rem)] font-extrabold leading-none">
              01
            </span>
            <div className="border-l-4 border-accent bg-bg py-2 pl-6 md:bg-surface md:p-10">
              <h2 className="text-5xl uppercase leading-[0.95] sm:text-6xl">Folded by hand, every morning</h2>
              <p className="mt-6 max-w-md text-lg text-muted">
                Our momo are pleated one at a time, steamed to order and served with a fiery
                tomato achar that wakes everything up.
              </p>
              <Button variant="ghost" className="mt-6 px-0">See the menu</Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* MENU LIST: plain rows instead of cards */}
      <Section eyebrow="On the pass" title="Tonight's fire" className="bg-surface">
        <ul className="grid grid-cols-12 gap-y-4">
          {dishes.map((d, i) => (
            <li key={d.name} className="col-span-12 md:col-span-10 lg:col-span-9" style={{ marginLeft: `${i % 2 ? 8 : 0}%` }}>
              <Reveal delay={i * 0.08} y={24}>
                <div className="group flex items-baseline justify-between gap-6 border-b border-line py-6 transition-all duration-300 hover:pl-4">
                  <div>
                    <h3 className="text-3xl uppercase transition-colors group-hover:text-accent sm:text-5xl">
                      {d.name}
                    </h3>
                    <p className="mt-1 text-muted">{d.note}</p>
                  </div>
                  <span className="whitespace-nowrap rounded-sm bg-secondary px-3 py-1 font-heading text-xl font-bold text-secondary-contrast sm:text-2xl">
                    {site.currency.symbol} {d.price}
                  </span>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      {/* FEATURE 2: mirrored, smaller image */}
      <section className="px-5 py-24 sm:px-10 md:py-40 lg:px-16">
        <div className="grid grid-cols-12 items-end gap-y-10">
          <Reveal className="col-span-12 md:col-span-5">
            <SplitText
              as="h2"
              inView
              lines={['Warm light,', 'loud flavour.']}
              highlight={['loud']}
              className="text-6xl font-extrabold uppercase leading-[0.9] sm:text-8xl"
            />
            <p className="mt-8 max-w-sm text-lg text-muted">
              Come for the thali, stay for the second round. Dinner here is slow on purpose.
            </p>
          </Reveal>
          <Parallax
            src={site.images.interior}
            alt="Moody restaurant interior with booth seating"
            className="col-span-12 aspect-[16/11] md:col-span-6 md:col-start-7"
          />
        </div>
      </section>

      {/* DESIGN TOKENS */}
      <Section eyebrow="Design system" title="Midnight Ember" className="border-t border-line">
        <div className="grid grid-cols-12 gap-y-10">
          <div className="col-span-12 flex flex-wrap gap-3 md:col-span-7">
            {swatches.map((s) => (
              <div key={s} className="w-24">
                <div className="h-24 rounded-sm border border-line" style={{ background: `var(--c-${s})` }} />
                <p className="mt-2 text-sm font-bold uppercase tracking-wider">{s}</p>
              </div>
            ))}
          </div>
          <div className="col-span-12 flex flex-wrap items-center gap-4 md:col-span-5">
            <Button>Primary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button to="/wipe-demo" variant="outline" className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-contrast">
              Test page wipe
            </Button>
          </div>
        </div>
      </Section>
    </main>
  )
}
