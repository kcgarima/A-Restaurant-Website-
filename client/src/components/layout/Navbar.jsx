import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import site from '../../config/site'
import ThemeToggle from './ThemeToggle'
import Button from '../ui/Button'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  // The menu counts as open only on the page where it was opened, so it closes on navigation.
  const [openPath, setOpenPath] = useState(null)
  const { pathname } = useLocation()
  const open = openPath === pathname
  const setOpen = (v) => setOpenPath(v ? pathname : null)
  const { scrollY } = useScroll()

  // Shrink the bar and give it a background after a little scrolling.
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 40))

  // While the menu is open: lock page scroll and let Escape close it.
  useEffect(() => {
    if (!open) return
    document.documentElement.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && setOpenPath(null)
    window.addEventListener('keydown', onKey)
    return () => {
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open, pathname])

  const linkClass = ({ isActive }) =>
    `relative py-2 text-sm font-bold uppercase tracking-wider transition-colors hover:text-accent ${
      isActive ? 'text-accent' : ''
    }`

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[70] -translate-y-20 rounded-sm bg-accent px-4 py-2 font-bold text-accent-contrast focus:translate-y-0"
      >
        Skip to content
      </a>

      <header
        className={`gutter fixed inset-x-0 top-0 z-50 flex items-center justify-between transition-all duration-300 ${
          scrolled ? 'h-16 border-b border-line bg-bg/85 backdrop-blur-md' : 'h-24 bg-gradient-to-b from-bg/80 to-transparent'
        }`}
      >
        <Link to="/" className="font-heading text-lg font-extrabold tracking-tight sm:text-xl" aria-label={`${site.name} - home`}>
          {site.name}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {site.nav.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Button to="/reserve" magnetic={false} className="hidden min-h-11 py-2 sm:inline-flex">
            Reserve
          </Button>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="relative z-[60] flex h-11 w-11 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-sm border border-line lg:hidden"
          >
            <span className={`h-0.5 w-5 bg-current transition-transform ${open ? 'translate-y-2 rotate-45' : ''}`} />
            <span className={`h-0.5 w-5 bg-current transition-opacity ${open ? 'opacity-0' : ''}`} />
            <span className={`h-0.5 w-5 bg-current transition-transform ${open ? '-translate-y-2 -rotate-45' : ''}`} />
          </button>
        </div>
      </header>

      {/* Mobile menu: full-screen panel that slides in from the right */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            data-lenis-prevent
            className="gutter fixed inset-0 z-[55] flex flex-col justify-center overscroll-contain bg-bg lg:hidden"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav aria-label="Mobile">
              <ul className="space-y-2">
                {[...site.nav, { label: 'Reserve', to: '/reserve' }].map((l, i) => (
                  <motion.li
                    key={l.to}
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0, transition: { delay: 0.15 + i * 0.06 } }}
                  >
                    <NavLink
                      to={l.to}
                      end={l.to === '/'}
                      className={({ isActive }) =>
                        `block py-1 font-heading text-5xl font-extrabold uppercase tracking-tight sm:text-7xl ${
                          isActive ? 'text-accent' : ''
                        }`
                      }
                    >
                      {l.label}
                    </NavLink>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <p className="mt-10 text-muted">{site.contact.phone}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
