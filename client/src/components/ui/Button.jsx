import { Link } from 'react-router-dom'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

// Motion versions of the tags we may render.
const MotionButton = motion.create('button')
const MotionAnchor = motion.create('a')
const MotionLink = motion.create(Link)

const variants = {
  primary: 'bg-accent text-accent-contrast hover:bg-accent-hover',
  outline: 'border-2 border-ink text-ink hover:bg-ink hover:text-bg',
  ghost: 'text-ink underline decoration-accent decoration-2 underline-offset-8 hover:text-accent',
}

/**
 * Reusable button with a "magnetic" pull toward the mouse.
 *  - <Button to="/menu">     -> router link
 *  - <Button href="tel:..."> -> normal link
 *  - <Button onClick>        -> real button
 */
export default function Button({
  to,
  href,
  variant = 'primary',
  magnetic = true,
  className = '',
  children,
  ...props
}) {
  const reduce = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 })

  // Move the button a little toward the cursor (mouse only, not touch).
  const onPointerMove = (e) => {
    if (!magnetic || reduce || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * 0.3)
    y.set((e.clientY - (r.top + r.height / 2)) * 0.3)
  }
  const onPointerLeave = () => {
    x.set(0)
    y.set(0)
  }

  // min-h-12 = 48px, comfortably above the 44px touch minimum.
  const classes = `inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-sm px-7 py-3 text-sm font-bold uppercase tracking-wider transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`
  const shared = {
    className: classes,
    style: { x: sx, y: sy },
    whileTap: { scale: 0.96 },
    onPointerMove,
    onPointerLeave,
    ...props,
  }

  if (to) return <MotionLink to={to} {...shared}>{children}</MotionLink>
  if (href) return <MotionAnchor href={href} {...shared}>{children}</MotionAnchor>
  return <MotionButton {...shared}>{children}</MotionButton>
}
