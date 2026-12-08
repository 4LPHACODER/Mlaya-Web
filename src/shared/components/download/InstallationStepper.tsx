import React, { useEffect, useState } from 'react'
import { AlertTriangle, Check, ChevronDown, ChevronLeft, ChevronRight, RotateCcw, Smartphone } from 'lucide-react'
import { installSteps } from '../../data/installation'
import { PhoneMockup } from '../product/PhoneMockup'
import { ApplicationScreenshot } from '../product/ApplicationScreenshot'
import { Link } from '../../router/Router'
import { cn } from '../../utils/cn'

/**
 * Guided installation walkthrough. The current step survives navigation
 * within the session. "Guide completed" is about the guide — the website
 * cannot know whether MLAYA was actually installed.
 */
const KEY = 'mlaya-install-step'

export function InstallationStepper({ initialStep }: { initialStep?: number }) {
  const [i, setI] = useState<number>(() => {
    if (initialStep !== undefined) return initialStep
    const saved = typeof sessionStorage !== 'undefined' ? Number(sessionStorage.getItem(KEY)) : 0
    return Number.isFinite(saved) ? saved : 0
  })
  const [more, setMore] = useState(false)
  const n = installSteps.length
  const done = i >= n
  const s = installSteps[Math.min(i, n - 1)]

  useEffect(() => {
    try {
      sessionStorage.setItem(KEY, String(i))
    } catch {
      /* storage unavailable — fine */
    }
    setMore(false)
  }, [i])

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <nav aria-label="Installation steps" className="lg:col-span-4">
        <p className="text-small text-muted">
          {done ? 'Guide completed' : `Step ${i + 1} of ${n}`}
        </p>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-stone" aria-hidden>
          <div className="h-full bg-forest transition-[width] duration-200" style={{ width: `${(Math.min(i, n) / n) * 100}%` }} />
        </div>
        <ol className="mt-5 flex flex-col">
          {installSteps.map((st, k) => (
            <li key={st.id}>
              <button
                type="button"
                onClick={() => setI(k)}
                aria-current={k === i ? 'step' : undefined}
                className={cn(
                  'flex min-h-11 w-full items-center gap-3 rounded-[var(--radius-control)] px-2 text-left text-small transition-colors duration-150',
                  k === i ? 'bg-ivory font-semibold text-ink' : 'text-muted hover:text-ink',
                )}
              >
                <span
                  className={cn(
                    'inline-flex size-6 shrink-0 items-center justify-center rounded-full text-caption',
                    k < i || done ? 'bg-forest text-surface' : k === i ? 'bg-sunset text-white' : 'bg-stone text-ink',
                  )}
                >
                  {k < i || done ? <Check aria-hidden className="size-3.5" /> : k + 1}
                </span>
                {st.title}
              </button>
            </li>
          ))}
        </ol>
      </nav>

      <div className="rounded-[var(--radius-panel)] border border-stone bg-surface p-6 sm:p-8 lg:col-span-8">
        {done ? (
          <div role="status" className="py-8">
            <Check aria-hidden className="size-8 text-success" />
            <h3 className="mt-3 text-h3">Guide completed</h3>
            <p className="mt-2 max-w-xl text-muted">
              You’ve read every step. This page cannot confirm whether MLAYA is installed on your device — if something didn’t work, try the troubleshooting guide.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/docs/getting-started" className="inline-flex min-h-11 items-center rounded-[var(--radius-button)] bg-forest px-5 font-semibold text-surface hover:bg-forest-hover">
                Getting Started
              </Link>
              <Link to="/help/download" className="inline-flex min-h-11 items-center rounded-[var(--radius-button)] border border-stone-strong px-5 font-semibold text-forest hover:bg-ivory">
                Installation troubleshooting
              </Link>
            </div>
          </div>
        ) : (
          <div aria-live="polite" className="grid gap-8 md:grid-cols-[1fr_auto]">
            <div>
              <p className="font-display text-small font-bold text-sunset-text">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="mt-1 text-h3">{s.title}</h3>
              <p className="measure mt-3 text-ink">{s.body}</p>
              {s.notice && (
                <p className="mt-4 flex gap-2 rounded-[var(--radius-control)] bg-warning-soft p-3 text-small text-ink">
                  <AlertTriangle aria-hidden className="mt-0.5 size-4 shrink-0 text-warning" />
                  {s.notice}
                </p>
              )}
              {s.more && (
                <div className="mt-4">
                  <button type="button" aria-expanded={more} onClick={() => setMore((m) => !m)} className="inline-flex min-h-11 items-center gap-1.5 text-small font-semibold text-forest">
                    <ChevronDown aria-hidden className={cn('size-4 transition-transform duration-150', more && 'rotate-180')} /> More detail
                  </button>
                  {more && <p className="measure text-small text-muted">{s.more}</p>}
                </div>
              )}
              {s.link && (
                <Link to={s.link.to} className="mt-4 inline-flex min-h-11 items-center text-small font-semibold text-forest underline underline-offset-4">
                  {s.link.label}
                </Link>
              )}
            </div>
            <div className="mx-auto w-36 md:w-40">
              {s.screenshot ? (
                <PhoneMockup>
                  <ApplicationScreenshot screenshot={s.screenshot} />
                </PhoneMockup>
              ) : (
                <div className="flex aspect-[9/16] flex-col items-center justify-center gap-2 rounded-[var(--radius-card)] border border-dashed border-stone-strong bg-ivory p-4 text-center">
                  <Smartphone aria-hidden className="size-6 text-muted" />
                  <p className="text-caption font-normal text-muted">Android screens vary by device, so none is shown.</p>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="mt-8 flex flex-wrap gap-2 border-t border-stone pt-6">
          <StepBtn onClick={() => setI(Math.max(0, i - 1))} disabled={i === 0} icon={ChevronLeft}>
            Previous
          </StepBtn>
          {!done && (
            <StepBtn onClick={() => setI(i + 1)} icon={ChevronRight} primary>
              {i === n - 1 ? 'Finish guide' : 'Next'}
            </StepBtn>
          )}
          <StepBtn onClick={() => setI(0)} icon={RotateCcw}>
            Restart guide
          </StepBtn>
          <Link to="/help/download" className="inline-flex min-h-11 items-center px-2 text-small font-semibold text-muted hover:text-ink">
            Having trouble?
          </Link>
        </div>
      </div>
    </div>
  )
}

function StepBtn({ onClick, disabled, icon: Icon, children, primary }: { onClick: () => void; disabled?: boolean; icon: typeof Check; children: React.ReactNode; primary?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'inline-flex min-h-11 items-center gap-1.5 rounded-[var(--radius-button)] px-4 text-small font-semibold transition-colors duration-150 disabled:opacity-40',
        primary ? 'bg-forest text-surface hover:bg-forest-hover' : 'border border-stone-strong text-forest hover:bg-ivory',
      )}
    >
      <Icon aria-hidden className="size-4" />
      {children}
    </button>
  )
}
