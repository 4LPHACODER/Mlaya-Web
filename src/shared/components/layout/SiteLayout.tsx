import React from 'react'
import { Header } from '../navigation/Header'
import { Footer } from './Footer'
import { ErrorBoundary } from './ErrorBoundary'
import { useRouter } from '../../router/Router'

/** Every page: skip link, sticky header, main landmark, footer. */
export function SiteLayout({ children }: { children: React.ReactNode }) {
  const { path } = useRouter()
  return (
    <div className="flex min-h-full flex-col bg-surface font-sans text-ink">
      <a
        href="#main"
        className="sr-only z-[60] rounded-[var(--radius-button)] bg-forest px-4 py-3 font-semibold text-surface focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        <ErrorBoundary resetKey={path}>{children}</ErrorBoundary>
      </main>
      <Footer />
    </div>
  )
}
