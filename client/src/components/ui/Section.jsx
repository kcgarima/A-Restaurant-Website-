import Reveal from '../effects/Reveal'

// Page section: left-aligned, big heading, scroll-reveal.
export default function Section({ id, eyebrow, title, className = '', children }) {
  return (
    <section id={id} className={`px-5 py-20 sm:px-10 md:py-32 lg:px-16 ${className}`}>
      {(eyebrow || title) && (
        <Reveal className="mb-14 max-w-4xl">
          {eyebrow && (
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
          )}
          {title && (
            <h2 className="text-5xl leading-[0.95] sm:text-7xl">{title}</h2>
          )}
        </Reveal>
      )}
      {children}
    </section>
  )
}
