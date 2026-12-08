import React, { useState } from 'react'
import { ChevronLeft, RotateCcw, Check, ArrowRight } from 'lucide-react'
import { issues, type Issue, type IssueCategory } from '../../data/troubleshooting'
import { Link } from '../../router/Router'
import { cn } from '../../utils/cn'

/**
 * Deterministic, rule-based troubleshooting guide (not an AI). It inspects
 * nothing on the user's device or account and collects no personal data.
 */
const categories: { label: string; cats: IssueCategory[] }[] = [
  { label: 'Download', cats: ['download'] },
  { label: 'Installation', cats: ['installation', 'loading'] },
  { label: 'Sign-in', cats: ['sign-in'] },
  { label: 'Location', cats: ['location'] },
  { label: 'Weather', cats: ['weather'] },
  { label: 'Destination submission', cats: ['submission'] },
  { label: 'Owner access', cats: ['owner'] },
  { label: 'Offline information', cats: ['offline'] },
  { label: 'Notifications', cats: ['notifications'] },
]

const STEPS = ['Problem', 'Symptom', 'Checks', 'Try this', 'Result']

export function TroubleshootingAssistant() {
  const [step, setStep] = useState(0)
  const [cat, setCat] = useState<number | null>(null)
  const [symptom, setSymptom] = useState<{ issue: Issue; text: string } | null>(null)
  const [checked, setChecked] = useState<string[]>([])
  const [resolved, setResolved] = useState<boolean | null>(null)

  const restart = () => {
    setStep(0)
    setCat(null)
    setSymptom(null)
    setChecked([])
    setResolved(null)
  }
  const candidates = cat === null ? [] : issues.filter((i) => categories[cat].cats.includes(i.category))

  return (
    <div className="rounded-[var(--radius-panel)] border border-stone bg-surface p-5 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-display font-semibold">Troubleshooting assistant</p>
        <span className="text-caption text-muted">Guided steps from the manual — it doesn’t inspect your phone or account.</span>
      </div>
      <ol aria-label="Progress" className="mt-5 grid grid-cols-5 gap-1">
        {STEPS.map((s, i) => (
          <li key={s} aria-current={i === step ? 'step' : undefined} className="flex flex-col gap-1.5">
            <span className={cn('h-1 rounded-full', i < step ? 'bg-forest' : i === step ? 'bg-sunset' : 'bg-stone')} />
            <span className={cn('hidden text-caption sm:block', i === step ? 'font-semibold text-ink' : 'text-muted')}>{s}</span>
          </li>
        ))}
      </ol>

      <fieldset className="mt-6" aria-live="polite">
        {step === 0 && (
          <>
            <legend className="text-h4">What’s the problem about?</legend>
            <div className="mt-4 grid gap-2 sm:grid-cols-3">
              {categories.map((c, i) => (
                <Choice
                  key={c.label}
                  selected={cat === i}
                  onClick={() => {
                    setCat(i)
                    setSymptom(null)
                    setStep(1)
                  }}
                >
                  {c.label}
                </Choice>
              ))}
            </div>
          </>
        )}
        {step === 1 && (
          <>
            <legend className="text-h4">What are you seeing?</legend>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {candidates.flatMap((i) =>
                i.symptoms.map((s) => (
                  <Choice
                    key={i.id + s}
                    selected={symptom?.text === s}
                    onClick={() => {
                      setSymptom({ issue: i, text: s })
                      setChecked([])
                      setStep(2)
                    }}
                  >
                    {s}
                  </Choice>
                )),
              )}
            </div>
          </>
        )}
        {step === 2 && symptom && (
          <>
            <legend className="text-h4">Quick checks</legend>
            <p className="mt-1 text-small text-muted">Tick what you’ve already confirmed. These are possible causes, not a diagnosis.</p>
            <div className="mt-4 flex flex-col gap-2">
              {symptom.issue.causes.map((c) => (
                <label key={c} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-[var(--radius-control)] border border-stone px-3">
                  <input
                    type="checkbox"
                    checked={checked.includes(c)}
                    onChange={(e) => setChecked((x) => (e.target.checked ? [...x, c] : x.filter((y) => y !== c)))}
                    className="size-4 accent-[var(--color-forest)]"
                  />
                  <span className="text-small">Ruled out: {c.charAt(0).toLowerCase() + c.slice(1)}</span>
                </label>
              ))}
            </div>
            <button type="button" onClick={() => setStep(3)} className="mt-5 inline-flex min-h-11 items-center gap-1.5 rounded-[var(--radius-button)] bg-forest px-4 text-small font-semibold text-surface hover:bg-forest-hover">
              Show recommended steps <ArrowRight aria-hidden className="size-4" />
            </button>
          </>
        )}
        {step === 3 && symptom && (
          <>
            <legend className="text-h4">{symptom.issue.title}: try these steps</legend>
            <ol className="mt-4 flex flex-col gap-2">
              {symptom.issue.steps.map((s, k) => (
                <li key={s} className="grid grid-cols-[1.5rem_1fr] gap-2 text-small">
                  <span className="inline-flex size-6 items-center justify-center rounded-full bg-forest text-caption text-surface">{k + 1}</span>
                  <span className="pt-0.5">{s}</span>
                </li>
              ))}
            </ol>
            <p className="mt-6 font-semibold">Did this resolve the issue?</p>
            <div className="mt-3 flex gap-2">
              <Choice
                selected={false}
                onClick={() => {
                  setResolved(true)
                  setStep(4)
                }}
              >
                Yes
              </Choice>
              <Choice
                selected={false}
                onClick={() => {
                  setResolved(false)
                  setStep(4)
                }}
              >
                No
              </Choice>
            </div>
          </>
        )}
        {step === 4 && symptom && (
          <div role="status">
            {resolved ? (
              <p className="flex items-center gap-2 text-h4">
                <Check aria-hidden className="size-5 text-success" /> Glad that helped.
              </p>
            ) : (
              <>
                <p className="text-h4">Sorry — let’s get you further help.</p>
                <p className="mt-2 text-muted">Read the full article, then prepare an issue report to send through the official support channel.</p>
              </>
            )}
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1">
              <Link to={`/help/troubleshooting#${symptom.issue.id}`} className="inline-flex min-h-11 items-center gap-1 text-small font-semibold text-forest hover:underline">
                Full article <ArrowRight aria-hidden className="size-3.5" />
              </Link>
              {symptom.issue.related.map((r) => (
                <Link key={r.to} to={r.to} className="inline-flex min-h-11 items-center text-small font-semibold text-forest hover:underline">
                  {r.label}
                </Link>
              ))}
              {!resolved && (
                <Link to="/help#report" className="inline-flex min-h-11 items-center text-small font-semibold text-forest hover:underline">
                  Prepare an issue report
                </Link>
              )}
            </div>
          </div>
        )}
      </fieldset>

      <div className="mt-8 flex gap-2 border-t border-stone pt-5">
        <button type="button" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0} className="inline-flex min-h-11 items-center gap-1.5 rounded-[var(--radius-button)] border border-stone-strong px-4 text-small font-semibold text-forest disabled:opacity-40">
          <ChevronLeft aria-hidden className="size-4" /> Previous
        </button>
        <button type="button" onClick={restart} className="inline-flex min-h-11 items-center gap-1.5 px-3 text-small font-semibold text-muted hover:text-ink">
          <RotateCcw aria-hidden className="size-4" /> Restart
        </button>
      </div>
    </div>
  )
}

function Choice({ selected, onClick, children }: { selected: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={cn(
        'min-h-12 rounded-[var(--radius-button)] border px-4 py-2 text-left text-small font-medium transition-colors duration-150',
        selected ? 'border-forest bg-sage-soft' : 'border-stone-strong hover:border-forest',
      )}
    >
      {children}
    </button>
  )
}
