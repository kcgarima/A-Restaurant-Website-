import site from '../config/site'
import { usePageMeta } from '../lib/seo'
import PageHeader from '../components/layout/PageHeader'
import Parallax from '../components/effects/Parallax'
import Reveal from '../components/effects/Reveal'
import Button from '../components/ui/Button'

const initials = (name) => name.split(' ').map((p) => p[0]).join('')

export default function About() {
  usePageMeta('About Us', 'The story behind ' + site.name + ': five family kitchens, one fire.')
  const { story, values, team } = site.about

  return (
    <main id="main">
      <PageHeader eyebrow="Our story" lines={['Five kitchens,', 'one fire.']} highlight={['fire']} />

      <section className="gutter grid gap-12 pb-24 md:pb-32 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="aspect-[4/5] overflow-hidden rounded-sm">
            <Parallax src="fire" alt="Skewers over an open flame" width={900} className="h-full" />
          </div>
        </div>
        <div className="space-y-6 text-lg text-muted lg:col-span-6 lg:col-start-7 lg:pt-24">
          {story.map((p) => (
            <Reveal key={p.slice(0, 20)}><p>{p}</p></Reveal>
          ))}
        </div>
      </section>

      <section className="gutter bg-surface py-20 md:py-32">
        <h2 className="mb-14 text-5xl leading-[0.95] sm:text-7xl">What we believe</h2>
        <div className="grid gap-10 md:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.1} className={i === 1 ? 'md:mt-16' : i === 2 ? 'md:mt-32' : ''}>
              <div className="list-none">
                <span className="font-heading text-6xl font-extrabold text-accent">0{i + 1}</span>
                <h3 className="mt-3 text-2xl font-extrabold uppercase">{v.title}</h3>
                <p className="mt-3 text-muted">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="gutter py-20 md:py-32">
        <h2 className="mb-14 text-5xl leading-[0.95] sm:text-7xl">The people</h2>
        <div className="grid gap-10 sm:grid-cols-3">
          {team.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.1}>
              <div className="list-none border-t border-line pt-6">
                <span aria-hidden="true" className="text-outline font-heading text-8xl font-extrabold">{initials(m.name)}</span>
                <h3 className="mt-4 text-xl font-bold">{m.name}</h3>
                <p className="text-muted">{m.role}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Button to="/reserve" className="mt-16">Reserve a table</Button>
      </section>
    </main>
  )
}
