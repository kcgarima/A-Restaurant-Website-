import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

// A soft glow that follows the mouse. Only on devices with a real mouse.
export default function CursorGlow() {
  const reduce = useReducedMotion()
  const [hasMouse] = useState(() => window.matchMedia('(hover: hover) and (pointer: fine)').matches)
  const enabled = hasMouse && !reduce
  const x = useMotionValue(-600)
  const y = useMotionValue(-600)
  const sx = useSpring(x, { stiffness: 120, damping: 20, mass: 0.5 })
  const sy = useSpring(y, { stiffness: 120, damping: 20, mass: 0.5 })

  useEffect(() => {
    if (!enabled) return
    const move = (e) => {
      x.set(e.clientX - 260) // 260 = half of the glow size
      y.set(e.clientY - 260)
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [enabled, x, y])

  if (!enabled) return null

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: sx,
        y: sy,
        background:
          'radial-gradient(circle, color-mix(in srgb, var(--c-accent) 20%, transparent), transparent 65%)',
      }}
      className="pointer-events-none fixed left-0 top-0 z-40 h-[520px] w-[520px]"
    />
  )
}
