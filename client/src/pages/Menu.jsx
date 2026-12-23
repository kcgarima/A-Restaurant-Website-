import { useMemo, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import site from '../config/site'
import { categories, items } from '../data/menu'
import { photo } from '../lib/images'
import { whatsappLink } from '../lib/forms'
import { usePageMeta } from '../lib/seo'
import PageHeader from '../components/layout/PageHeader'
import { inputClass } from '../components/ui/Field'

function Spicy({ level }) {
  if (!level) return null
  return (
    <span className="flex items-center gap-0.5" role="img" aria-label={`Spice level ${level} of 3`}>
      {[1, 2, 3].map((n) => (
        <span key={n} className={`h-3 w-1 rounded-full ${n <= level ? 'bg-accent' : 'bg-line'}`} />
      ))}
    </span>
  )
}

function Dish({ d }) {
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="grid grid-cols-[88px_1fr] items-center gap-x-5 gap-y-3 border-b border-line py-6 sm:grid-cols-[140px_1fr_auto] sm:gap-x-8"
    >
      <img
        src={photo(d.image, 400)}
        alt=""
        loading="lazy"
        className="aspect-square w-full rounded-sm object-cover"
      />
      <div>
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="text-2xl font-extrabold sm:text-3xl">{d.name}</h3>
          <span
            role="img"
            aria-label={d.veg ? 'Vegetarian' : 'Non-vegetarian'}
            className={`inline-block h-4 w-4 rounded-sm border-2 p-0.5 ${d.veg ? 'border-green-500' : 'border-accent'}`}
          >
            <span className={`block h-full w-full rounded-full ${d.veg ? 'bg-green-500' : 'bg-accent'}`} />
          </span>
          <Spicy level={d.spicy} />
          {d.tag && (
            <span className="rounded-sm border border-secondary px-2 py-0.5 text-xs font-bold uppercase tracking-wider text-secondary">
              {d.tag}
            </span>
          )}
        </div>
        <p className="mt-2 max-w-xl text-muted">{d.description}</p>
      </div>
      <div className="col-span-2 flex items-center justify-between gap-4 sm:col-span-1 sm:flex-col sm:items-end">
        <span className="rounded-sm bg-secondary px-3 py-1.5 font-bold text-secondary-contrast">
          {site.currency.symbol} {d.price}
        </span>
        <a
          href={whatsappLink(`Hello! I would like to order: ${d.name} (${site.currency.symbol} ${d.price})`)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center text-sm font-bold uppercase tracking-wider text-accent hover:underline"
        >
          Order &rarr;
        </a>
      </div>
    </motion.li>
  )
}

export default function Menu() {
  usePageMeta('Menu', 'Momo, thali, Newari plates, grill, drinks and desserts. Browse the full menu with prices.')
  const [cat, setCat] = useState('all')
  const [query, setQuery] = useState('')
  const [diet, setDiet] = useState('all')
  const [maxSpicy, setMaxSpicy] = useState(3)
  const [sort, setSort] = useState('menu')

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = items.filter(
      (d) =>
        (cat === 'all' || d.category === cat) &&
        (diet === 'all' || (diet === 'veg') === d.veg) &&
        d.spicy <= maxSpicy &&
        (!q || d.name.toLowerCase().includes(q) || d.description.toLowerCase().includes(q)),
    )
    if (sort === 'low') return [...list].sort((a, b) => a.price - b.price)
    if (sort === 'high') return [...list].sort((a, b) => b.price - a.price)
    return list
  }, [cat, query, diet, maxSpicy, sort])

  const reset = () => {
    setCat('all')
    setQuery('')
    setDiet('all')
    setMaxSpicy(3)
    setSort('menu')
  }

  return (
    <main id="main">
      <PageHeader
        eyebrow="The menu"
        lines={['Fire,', 'steam &', 'spice.']}
        highlight={['spice']}
        subtitle="Everything is cooked to order. Prices in Nepali rupees."
      />

      {/* Category tabs */}
      <div className="sticky top-16 z-30 border-y border-line bg-bg/90 backdrop-blur-md">
        <LayoutGroup>
          <div role="tablist" aria-label="Menu categories" data-lenis-prevent className="gutter flex gap-2 overflow-x-auto [scrollbar-width:none]">
            {[{ id: 'all', name: 'All' }, ...categories].map((c) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={cat === c.id}
                onClick={() => setCat(c.id)}
                className={`relative min-h-12 shrink-0 cursor-pointer px-4 text-sm font-bold uppercase tracking-wider transition-colors ${cat === c.id ? 'text-accent' : 'text-muted hover:text-ink'}`}
              >
                {c.name}
                {cat === c.id && (
                  <motion.span layoutId="menu-tab" className="absolute inset-x-3 bottom-0 h-0.5 bg-accent" />
                )}
              </button>
            ))}
          </div>
        </LayoutGroup>
      </div>

      {/* Filters */}
      <div className="gutter grid gap-4 py-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label htmlFor="search" className="mb-2 block text-xs font-bold uppercase tracking-wider text-muted">Search</label>
          <input id="search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Try “momo”" className={inputClass} />
        </div>
        <div>
          <label htmlFor="diet" className="mb-2 block text-xs font-bold uppercase tracking-wider text-muted">Diet</label>
          <select id="diet" value={diet} onChange={(e) => setDiet(e.target.value)} className={inputClass}>
            <option value="all">All dishes</option>
            <option value="veg">Vegetarian</option>
            <option value="non">Non-vegetarian</option>
          </select>
        </div>
        <div>
          <label htmlFor="spicy" className="mb-2 block text-xs font-bold uppercase tracking-wider text-muted">Max spice</label>
          <select id="spicy" value={maxSpicy} onChange={(e) => setMaxSpicy(Number(e.target.value))} className={inputClass}>
            <option value={0}>Not spicy</option>
            <option value={1}>Mild</option>
            <option value={2}>Medium</option>
            <option value={3}>Any heat</option>
          </select>
        </div>
        <div>
          <label htmlFor="sort" className="mb-2 block text-xs font-bold uppercase tracking-wider text-muted">Sort</label>
          <select id="sort" value={sort} onChange={(e) => setSort(e.target.value)} className={inputClass}>
            <option value="menu">Menu order</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
        </div>
      </div>

      <section className="gutter pb-24 md:pb-32" aria-live="polite">
        <p className="mb-2 text-sm text-muted">
          {shown.length} {shown.length === 1 ? 'dish' : 'dishes'}
        </p>
        <ul className="border-t border-line">
          <AnimatePresence mode="popLayout">
            {shown.map((d) => (
              <Dish key={d.id} d={d} />
            ))}
          </AnimatePresence>
        </ul>
        {shown.length === 0 && (
          <div className="py-20">
            <p className="font-heading text-4xl font-extrabold uppercase">Nothing matches</p>
            <p className="mt-3 text-muted">Try a different search or clear the filters.</p>
            <button type="button" onClick={reset} className="mt-6 min-h-12 cursor-pointer rounded-sm bg-accent px-7 text-sm font-bold uppercase tracking-wider text-accent-contrast hover:bg-accent-hover">
              Clear filters
            </button>
          </div>
        )}
      </section>
    </main>
  )
}
