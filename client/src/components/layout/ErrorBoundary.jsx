import { Component } from 'react'

// Catches unexpected crashes and shows a friendly page instead of a blank screen.
export default class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (!this.state.hasError) return this.props.children
    return (
      <main id="main" className="gutter flex min-h-svh flex-col justify-center">
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-accent">Something went wrong</p>
        <h1 className="text-[clamp(3rem,10vw,8rem)] font-extrabold uppercase leading-[0.9]">
          Kitchen <span className="text-accent">fire.</span>
        </h1>
        <p className="mt-6 max-w-md text-lg text-muted">An unexpected error happened. Please reload the page.</p>
        <a href="/" className="mt-8 inline-flex min-h-12 w-fit items-center rounded-sm bg-accent px-7 py-3 text-sm font-bold uppercase tracking-wider text-accent-contrast">
          Back to home
        </a>
      </main>
    )
  }
}
