import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

const COVER_TIME = 0.5 // seconds until the wipe fully covers the screen

/**
 * Page change: an accent-colored panel wipes up over the screen, the page
 * swaps while it is covered, then the panel leaves at the top.
 * Reduced motion: a quick fade instead.
 */
export default function PageTransition({ children }) {
  const { pathname } = useLocation()
  const reduce = useReducedMotion()
  const [wipeId, setWipeId] = useState(0)
  const lastPath = useRef(pathname)

  // Start a new wipe every time the URL changes (but not on first load).
  useEffect(() => {
    if (lastPath.current !== pathname) {
      lastPath.current = pathname
      setWipeId((n) => n + 1)
    }
  }, [pathname])

  return (
    <>
      <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
        <motion.div
          key={pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.3, delay: reduce ? 0 : 0.1 } }}
          exit={{ opacity: 0, transition: { duration: reduce ? 0.15 : 0, delay: reduce ? 0 : COVER_TIME } }}
        >
          {children}
        </motion.div>
      </AnimatePresence>

      {!reduce && wipeId > 0 && (
        <motion.div
          key={wipeId}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[60] bg-accent"
          initial={{ y: '100%' }}
          animate={{ y: ['100%', '0%', '-100%'] }}
          transition={{ duration: COVER_TIME * 2, times: [0, 0.5, 1], ease: 'easeInOut' }}
        />
      )}
    </>
  )
}
