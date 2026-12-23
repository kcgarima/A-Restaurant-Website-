import { useState } from 'react'
import site from './config/site'
import { isDark, setDark } from './lib/theme'
import Button from './components/ui/Button'
import Card from './components/ui/Card'
import Section from './components/ui/Section'

// Phase 1: a design-system preview page. Real pages and routes arrive in Phase 2.
export default function App() {
  const [dark, setDarkState] = useState(isDark())

  const toggleDark = () => {
    setDark(!dark)
    setDarkState(!dark)
  }

  return (
    <main>
      <Section eyebrow="Design system" title={site.name} subtitle={site.tagline}>
        <div className="flex flex-wrap justify-center gap-4">
          <Button>Primary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button onClick={toggleDark}>{dark ? 'Light mode' : 'Dark mode'}</Button>
        </div>
      </Section>

      <Section title="Cards" subtitle="Rounded corners, soft shadows, gentle hover lift.">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {['Buff Momo', 'Dal Bhat Thali', 'Newari Khaja Set'].map((name) => (
            <Card key={name} hover className="p-6">
              <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold">
                Sample
              </span>
              <h3 className="mt-4 text-xl font-semibold">{name}</h3>
              <p className="mt-2 text-muted">A short description of the dish goes here.</p>
              <p className="mt-4 font-semibold text-accent">{site.currency.symbol} 350</p>
            </Card>
          ))}
        </div>
      </Section>
    </main>
  )
}
