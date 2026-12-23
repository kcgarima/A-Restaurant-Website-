import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import site from '../config/site'
import { photo } from '../lib/images'
import { usePageMeta } from '../lib/seo'
import PageHeader from '../components/layout/PageHeader'

function Lightbox({ index, onClose, onMove }) {
  const closeRef = useRef(null)
  const [key, alt] = site.gallery[index]

  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onMove(1)
      if (e.key === 'ArrowLeft') onMove(-1)
    }
    window.addEventListener('keydown', onKey)
    document.documentElement.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = ''
    }
  }, [onClose, onMove])

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      data-lenis-prevent
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <img src={photo(key, 1600)} alt={alt} onClick={(e) => e.stopPropagation()} className="max-h-[85vh] max-w-full rounded-sm object-contain" />
      <p className="absolute inset-x-0 bottom-4 px-16 text-center text-sm text-white/80">{alt}</p>
      <button ref={closeRef} type="button" onClick={onClose} aria-label="Close" className="absolute right-4 top-4 h-12 w-12 cursor-pointer rounded-sm border border-white/30 text-2xl text-white hover:border-accent">&times;</button>
      <button type="button" onClick={(e) => { e.stopPropagation(); onMove(-1) }} aria-label="Previous photo" className="absolute left-3 top-1/2 h-12 w-12 -translate-y-1/2 cursor-pointer rounded-sm border border-white/30 text-xl text-white hover:border-accent">&larr;</button>
      <button type="button" onClick={(e) => { e.stopPropagation(); onMove(1) }} aria-label="Next photo" className="absolute right-3 top-1/2 h-12 w-12 -translate-y-1/2 cursor-pointer rounded-sm border border-white/30 text-xl text-white hover:border-accent">&rarr;</button>
    </motion.div>
  )
}

export default function Gallery() {
  usePageMeta('Gallery', 'Photos of our food, fire and dining room.')
  const [open, setOpen] = useState(null)
  const total = site.gallery.length

  const close = useCallback(() => setOpen(null), [])
  const move = useCallback((d) => setOpen((i) => (i === null ? i : (i + d + total) % total)), [total])

  return (
    <main id="main">
      <PageHeader eyebrow="Gallery" lines={['Eat with', 'your eyes.']} highlight={['eyes']} />
      <section className="gutter pb-24 md:pb-32">
        <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          {site.gallery.map(([key, alt, aspect], i) => (
            <li key={key} className="mb-4 break-inside-avoid">
              <button type="button" onClick={() => setOpen(i)} aria-label={`Open photo: ${alt}`} className={`group block w-full cursor-pointer overflow-hidden rounded-sm ${aspect}`}>
                <img src={photo(key, 800)} alt={alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </button>
            </li>
          ))}
        </ul>
      </section>
      <AnimatePresence>
        {open !== null && <Lightbox index={open} onClose={close} onMove={move} />}
      </AnimatePresence>
    </main>
  )
}
