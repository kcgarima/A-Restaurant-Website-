import { motion } from 'framer-motion'

// Rounded card with a soft shadow. Set hover to lift it gently on hover.
export default function Card({ hover = false, className = '', children, ...props }) {
  return (
    <motion.div
      whileHover={hover ? { y: -6 } : undefined}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      className={`overflow-hidden rounded-3xl border border-line bg-surface shadow-soft ${
        hover ? 'hover:shadow-lift' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  )
}
