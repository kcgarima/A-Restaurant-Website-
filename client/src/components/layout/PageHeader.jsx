import SplitText from '../effects/SplitText'

// Big title block used at the top of every inner page.
export default function PageHeader({ eyebrow, lines, subtitle, highlight = [] }) {
  return (
    <header className="gutter pb-12 pt-40 md:pb-20 md:pt-48">
      {eyebrow && (
        <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-accent">{eyebrow}</p>
      )}
      <SplitText
        lines={lines}
        highlight={highlight}
        className="text-[clamp(3rem,11vw,9rem)] font-extrabold uppercase leading-[0.88]"
      />
      {subtitle && <p className="mt-8 max-w-xl text-lg text-muted">{subtitle}</p>}
    </header>
  )
}
