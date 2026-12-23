import { usePageMeta } from '../lib/seo'
import Button from '../components/ui/Button'

export default function NotFound() {
  usePageMeta('Page not found', 'This page does not exist.')
  return (
    <main id="main" className="gutter flex min-h-svh flex-col justify-center pt-24">
      <p className="text-outline font-heading text-[clamp(8rem,32vw,28rem)] font-extrabold leading-[0.8]" aria-hidden="true">
        404
      </p>
      <h1 className="mt-8 text-4xl font-extrabold uppercase sm:text-6xl">This dish is not on the menu</h1>
      <p className="mt-4 max-w-md text-muted">The page you are looking for does not exist or has moved.</p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Button to="/">Back home</Button>
        <Button to="/menu" variant="outline">See the menu</Button>
      </div>
    </main>
  )
}
