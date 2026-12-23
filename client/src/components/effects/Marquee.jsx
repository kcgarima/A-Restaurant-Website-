// Endless horizontal strip of words. The CSS animation lives in index.css.
export default function Marquee({ items, className = '' }) {
  // The list is rendered twice below so the strip loops without a gap.
  return (
    <div className={`marquee overflow-hidden ${className}`} aria-label={items.join(', ')} role="img">
      <div aria-hidden="true" className="marquee-track flex w-max">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {items.map((item) => (
              <span key={item + copy} className="flex items-center">
                <span className="px-6 font-heading text-4xl font-extrabold uppercase tracking-tight sm:text-6xl">
                  {item}
                </span>
                <span className="text-3xl sm:text-5xl">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
