import React, { useState } from 'react'
import { ThumbsDown, ThumbsUp } from 'lucide-react'
import { Link } from '../../router/Router'

/**
 * "Was this guide helpful?" No feedback backend is connected, so nothing is
 * transmitted — the component says so, and points to the Help Center.
 */
export function DocumentationFeedback() {
  const [answer, setAnswer] = useState<'yes' | 'no' | null>(null)
  return (
    <div className="mt-14 rounded-[var(--radius-card)] border border-stone bg-ivory p-5">
      <p className="font-semibold">Was this guide helpful?</p>
      <div className="mt-3 flex gap-2">
        {(['yes', 'no'] as const).map((a) => (
          <button
            key={a}
            type="button"
            aria-pressed={answer === a}
            onClick={() => setAnswer(a)}
            className="inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-button)] border border-stone-strong bg-surface px-4 text-small font-semibold text-ink aria-pressed:border-forest aria-pressed:bg-sage-soft"
          >
            {a === 'yes' ? <ThumbsUp aria-hidden className="size-4" /> : <ThumbsDown aria-hidden className="size-4" />}
            {a === 'yes' ? 'Yes' : 'No'}
          </button>
        ))}
      </div>
      <p role="status" className="mt-3 text-small text-muted">
        {answer === 'yes' && 'Thanks. Your answer stays in this browser — feedback is not sent anywhere yet.'}
        {answer === 'no' && (
          <>
            Sorry it didn’t help. Feedback is not sent anywhere yet — try the{' '}
            <Link to="/help" className="font-semibold text-forest underline">
              Help Center
            </Link>{' '}
            or the troubleshooting assistant.
          </>
        )}
      </p>
    </div>
  )
}
