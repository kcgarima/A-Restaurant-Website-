import { motion } from 'framer-motion'

// Page section with consistent spacing, an optional heading, and a scroll-reveal fade-in.
export default function Section({ id, eyebrow, title, subtitle, className = '', children }) {
  return (
    <section id={id} className={`px-4 py-16 sm:px-6 md:py-24 ${className}`}>
      <motion.div
        className="mx-auto max-w-6xl"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        {(eyebrow || title || subtitle) && (
          <header className="mx-auto mb-12 max-w-2xl text-center">
            {eyebrow && (
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">
                {eyebrow}
              </p>
            )}
            {title && <h2 className="text-3xl font-bold sm:text-4xl">{title}</h2>}
            {subtitle && <p className="mt-4 text-lg text-muted">{subtitle}</p>}
          </header>
        )}
        {children}
      </motion.div>
    </section>
  )
}
