import Button from '../components/ui/Button'

// Tiny second page so you can see the page-transition wipe.
export default function WipeDemo() {
  return (
    <main className="flex min-h-svh flex-col justify-center px-5 sm:px-10 lg:px-16">
      <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-accent">Page transition</p>
      <h1 className="text-[clamp(3rem,12vw,10rem)] font-extrabold uppercase leading-[0.9]">
        Wiped <span className="text-accent">in.</span>
      </h1>
      <div className="mt-10">
        <Button to="/">Back to preview</Button>
      </div>
    </main>
  )
}
