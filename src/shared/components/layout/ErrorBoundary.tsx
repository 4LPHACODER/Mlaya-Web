import React from 'react'
import { AlertTriangle, Home, RotateCw } from 'lucide-react'

/**
 * Page-level error boundary. Keeps header and footer usable if a page section
 * throws, and shows a plain message — never a stack trace or internal detail.
 */
type State = { failed: boolean }

export class ErrorBoundary extends React.Component<{ children: React.ReactNode; resetKey?: string }, State> {
  state: State = { failed: false }

  static getDerivedStateFromError(): State {
    return { failed: true }
  }

  componentDidUpdate(prev: { resetKey?: string }) {
    if (prev.resetKey !== this.props.resetKey && this.state.failed) this.setState({ failed: false })
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <section role="alert" className="section-y bg-ivory">
        <div className="container-prose">
          <AlertTriangle aria-hidden className="size-8 text-warning" />
          <h1 className="mt-4 text-h2">Something went wrong on this page.</h1>
          <p className="mt-3 text-muted">The rest of the site still works. Try again, or go back to the homepage.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => this.setState({ failed: false })}
              className="inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-button)] bg-forest px-5 font-semibold text-surface hover:bg-forest-hover"
            >
              <RotateCw aria-hidden className="size-4" /> Try again
            </button>
            <a href="/" className="inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-button)] border border-stone-strong px-5 font-semibold text-forest hover:bg-surface">
              <Home aria-hidden className="size-4" /> Return home
            </a>
          </div>
        </div>
      </section>
    )
  }
}
