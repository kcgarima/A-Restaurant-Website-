import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

// Motion versions of the tags we may render.
const MotionButton = motion.create('button')
const MotionAnchor = motion.create('a')
const MotionLink = motion.create(Link)

const variants = {
  primary: 'bg-accent text-accent-contrast hover:bg-accent-hover shadow-soft',
  outline: 'border-2 border-accent text-accent hover:bg-accent hover:text-accent-contrast',
  ghost: 'text-ink hover:bg-secondary',
}

/**
 * Reusable button.
 *  - <Button to="/menu">  -> router link
 *  - <Button href="tel:..."> -> normal link
 *  - <Button onClick>     -> real button
 */
export default function Button({
  to,
  href,
  variant = 'primary',
  className = '',
  children,
  ...props
}) {
  // min-h-11 = 44px, the minimum comfortable touch size.
  const classes = `inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-2.5 font-medium transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`
  const motionProps = { whileHover: { scale: 1.03 }, whileTap: { scale: 0.97 } }

  if (to) return <MotionLink to={to} className={classes} {...motionProps} {...props}>{children}</MotionLink>
  if (href) return <MotionAnchor href={href} className={classes} {...motionProps} {...props}>{children}</MotionAnchor>
  return <MotionButton className={classes} {...motionProps} {...props}>{children}</MotionButton>
}
