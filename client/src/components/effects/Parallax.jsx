import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { photo } from '../../lib/images'

/**
 * Image that moves slower than the page while you scroll (parallax).
 * The picture is taller than its frame so it has room to move.
 */
export default function Parallax({
  src,
  alt = '',
  width = 1200,
  strength = 10,
  priority = false,
  className = '',
}) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? ['0%', '0%'] : [`-${strength}%`, `${strength}%`],
  )

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.img
        src={photo(src, width)}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        style={{ y }}
        className="absolute -top-[15%] left-0 h-[130%] w-full object-cover"
      />
    </div>
  )
}
