import { motion } from 'framer-motion'

const container = {
  hidden: {},
  show: (stagger) => ({ transition: { staggerChildren: stagger, delayChildren: 0.15 } }),
}

const word = {
  hidden: { y: '110%' },
  show: { y: '0%', transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
}

/**
 * Headline whose words slide up from behind a mask, one after another.
 *  lines     - array of strings, one per visual line
 *  highlight - words (lowercase) to color with the accent
 *  inView    - true: play when scrolled into view; false: play on load
 */
export default function SplitText({
  lines,
  as = 'h1',
  className = '',
  highlight = [],
  stagger = 0.08,
  inView = false,
}) {
  const Tag = motion[as]
  const trigger = inView
    ? { whileInView: 'show', viewport: { once: true, margin: '-60px' } }
    : { animate: 'show' }

  return (
    // aria-label gives screen readers the full sentence; the split spans are hidden from them
    <Tag
      aria-label={lines.join(' ')}
      className={className}
      variants={container}
      custom={stagger}
      initial="hidden"
      {...trigger}
    >
      {lines.map((line, i) => (
        <span key={i} aria-hidden="true" className="block">
          {line.split(' ').map((w, j) => (
            // The outer span is the mask; the inner span slides up inside it.
            <span key={j} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
              <motion.span
                variants={word}
                className={`inline-block ${
                  highlight.includes(w.toLowerCase().replace(/[^a-z]/g, '')) ? 'text-accent' : ''
                }`}
              >
                {w}
              </motion.span>
              {'\u00A0'}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  )
}
