import React, { useId, useRef, useState } from 'react'
import { AlertTriangle, Check, Copy, FileDown, Loader2, Send, ShieldAlert } from 'lucide-react'
import { supportConfig, canSubmit } from '../../config/support'
import { Link } from '../../router/Router'
import { cn } from '../../utils/cn'

/**
 * One form engine for Contact, Feedback and Report an Issue.
 *
 * - With an approved `supportConfig.submissionEndpoint`, it POSTs JSON and
 *   shows success ONLY when the server confirms (2xx + optional { id }).
 * - Without one (today), it validates and prepares the message locally for
 *   copying or downloading, and states clearly that nothing was sent.
 * Text is trimmed and length-limited; server-side validation is still
 * required once an endpoint exists.
 */
export type FieldDef = {
  name: string
  label: string
  type: 'text' | 'email' | 'select' | 'textarea' | 'rating'
  required?: boolean
  max?: number
  options?: string[]
  hint?: string
  half?: boolean
}

type Status = { kind: 'idle' } | { kind: 'invalid' } | { kind: 'submitting' } | { kind: 'success'; id?: string } | { kind: 'failed'; message: string } | { kind: 'prepared' }

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function PreparedForm({ formName, fields, privacyNote, fileName }: { formName: string; fields: FieldDef[]; privacyNote?: string; fileName: string }) {
  const uid = useId()
  const [values, setValues] = useState<Record<string, string>>(() => Object.fromEntries(fields.map((f) => [f.name, ''])))
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const [copy, setCopy] = useState('')
  const lastSubmit = useRef(0)
  const live = canSubmit()

  const validate = () => {
    const e: Record<string, string> = {}
    for (const f of fields) {
      const v = values[f.name].trim()
      if (f.required && !v) e[f.name] = `${f.label} is required.`
      else if (f.type === 'email' && v && !EMAIL.test(v)) e[f.name] = 'Enter a valid email address, like name@example.com.'
      else if (f.max && v.length > f.max) e[f.name] = `Keep this under ${f.max} characters.`
    }
    setErrors(e)
    return e
  }

  const text = () => [`MLAYA — ${formName}`, '', ...fields.map((f) => `${f.label}: ${values[f.name].trim() || '—'}`)].join('\n')

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault()
    const e = validate()
    if (Object.keys(e).length) {
      setStatus({ kind: 'invalid' })
      document.getElementById(`${uid}-${Object.keys(e)[0]}`)?.focus()
      return
    }
    if (!live) {
      setStatus({ kind: 'prepared' })
      return
    }
    if (Date.now() - lastSubmit.current < 15000) {
      setStatus({ kind: 'failed', message: 'Please wait a few seconds before sending again.' })
      return
    }
    lastSubmit.current = Date.now()
    setStatus({ kind: 'submitting' })
    try {
      const res = await fetch(supportConfig.submissionEndpoint!, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ form: formName, fields: Object.fromEntries(fields.map((f) => [f.name, values[f.name].trim().slice(0, f.max ?? 5000)])) }),
      })
      if (!res.ok) throw new Error(res.status >= 500 ? 'The support service is unavailable right now. Please try again later.' : 'The service rejected the message. Check the fields and try again.')
      const data = (await res.json().catch(() => ({}))) as { id?: string }
      setStatus({ kind: 'success', id: data.id })
    } catch (err) {
      setStatus({ kind: 'failed', message: err instanceof TypeError ? 'Network problem — check your connection and try again.' : (err as Error).message })
    }
  }

  const set = (name: string, v: string) => {
    setValues((s) => ({ ...s, [name]: v }))
    if (errors[name]) setErrors((e) => ({ ...e, [name]: '' }))
  }

  return (
    <form noValidate onSubmit={onSubmit} className="rounded-[var(--radius-panel)] border border-stone bg-surface p-5 sm:p-8">
      <div className="flex gap-3 rounded-[var(--radius-card)] bg-warning-soft p-4">
        <ShieldAlert aria-hidden className="mt-0.5 size-5 shrink-0 text-warning" />
        <p className="text-small text-ink">{privacyNote ?? 'Do not include passwords, authentication tokens, API keys, payment details or other sensitive personal information.'}</p>
      </div>
      {!live && (
        <p className="mt-4 text-small text-muted">
          <strong className="font-semibold text-ink">Not connected to a support service.</strong> Completing this form prepares your message on this device to copy or download —
          it is not sent.
        </p>
      )}

      {status.kind === 'invalid' && (
        <p role="alert" className="mt-5 flex gap-2 rounded-[var(--radius-control)] bg-error-soft p-3 text-small text-error">
          <AlertTriangle aria-hidden className="mt-0.5 size-4 shrink-0" /> Please fix the highlighted fields.
        </p>
      )}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {fields.map((f) => {
          const id = `${uid}-${f.name}`
          const err = errors[f.name]
          const describedBy = [f.hint && `${id}-hint`, err && `${id}-err`].filter(Boolean).join(' ') || undefined
          const base = cn(
            'w-full rounded-[var(--radius-control)] border bg-surface px-3.5 text-ink focus:outline-none focus:ring-2',
            err ? 'border-error focus:ring-error/20' : 'border-stone-strong focus:border-forest focus:ring-forest/20',
          )
          return (
            <div key={f.name} className={cn('flex flex-col gap-1.5', !f.half && 'sm:col-span-2')}>
              <label htmlFor={id} className="text-small font-semibold">
                {f.label}
                {f.required ? <span className="text-error"> *</span> : <span className="font-normal text-muted"> (optional)</span>}
              </label>
              {f.type === 'textarea' ? (
                <textarea id={id} rows={4} maxLength={f.max} value={values[f.name]} onChange={(e) => set(f.name, e.target.value)} aria-invalid={!!err} aria-describedby={describedBy} className={cn(base, 'py-2.5')} />
              ) : f.type === 'select' ? (
                <select id={id} value={values[f.name]} onChange={(e) => set(f.name, e.target.value)} aria-invalid={!!err} aria-describedby={describedBy} className={cn(base, 'h-11')}>
                  <option value="">Select…</option>
                  {f.options!.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              ) : f.type === 'rating' ? (
                <div role="radiogroup" id={id} aria-label={f.label} className="flex gap-1.5">
                  {['1', '2', '3', '4', '5'].map((r) => (
                    <button
                      key={r}
                      type="button"
                      role="radio"
                      aria-checked={values[f.name] === r}
                      aria-label={`${r} of 5`}
                      onClick={() => set(f.name, values[f.name] === r ? '' : r)}
                      className={cn('size-11 rounded-[var(--radius-control)] border text-small font-semibold', values[f.name] === r ? 'border-forest bg-forest text-surface' : 'border-stone-strong text-ink hover:border-forest')}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              ) : (
                <input id={id} type={f.type} maxLength={f.max} value={values[f.name]} onChange={(e) => set(f.name, e.target.value)} aria-invalid={!!err} aria-describedby={describedBy} className={cn(base, 'h-11')} />
              )}
              {f.hint && (
                <p id={`${id}-hint`} className="text-caption font-normal text-muted">
                  {f.hint}
                </p>
              )}
              {err && (
                <p id={`${id}-err`} className="text-caption font-normal text-error">
                  {err}
                </p>
              )}
            </div>
          )
        })}
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        <button
          type="submit"
          disabled={status.kind === 'submitting'}
          className="inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-button)] bg-forest px-5 font-semibold text-surface hover:bg-forest-hover disabled:opacity-60"
        >
          {status.kind === 'submitting' ? <Loader2 aria-hidden className="size-4 animate-spin" /> : <Send aria-hidden className="size-4" />}
          {live ? (status.kind === 'submitting' ? 'Sending…' : 'Send') : 'Prepare message'}
        </button>
        <button
          type="button"
          onClick={() => {
            setValues(Object.fromEntries(fields.map((f) => [f.name, ''])))
            setErrors({})
            setStatus({ kind: 'idle' })
            setCopy('')
          }}
          className="inline-flex min-h-11 items-center px-3 text-small font-semibold text-muted hover:text-ink"
        >
          Clear
        </button>
      </div>

      <div role="status" aria-live="polite">
        {status.kind === 'success' && (
          <p className="mt-6 flex gap-2 rounded-[var(--radius-card)] bg-success-soft p-4 text-ink">
            <Check aria-hidden className="mt-0.5 size-5 text-success" /> Received by the support service{status.id ? ` — reference ${status.id}` : ''}.
          </p>
        )}
        {status.kind === 'failed' && <p className="mt-6 rounded-[var(--radius-card)] bg-error-soft p-4 text-small text-error">{status.message}</p>}
        {status.kind === 'prepared' && (
          <div className="mt-6 rounded-[var(--radius-card)] border border-stone bg-ivory p-4">
            <p className="font-semibold">Message prepared — not sent</p>
            <pre className="mt-3 max-h-60 overflow-auto whitespace-pre-wrap break-words rounded-[var(--radius-control)] bg-surface p-3 font-mono text-caption text-ink">{text()}</pre>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(text())
                    setCopy('Copied. Nothing has been sent.')
                  } catch {
                    setCopy('Copy failed — use Download instead.')
                  }
                }}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-[var(--radius-button)] border border-stone-strong bg-surface px-4 text-small font-semibold text-forest"
              >
                <Copy aria-hidden className="size-4" /> Copy
              </button>
              <button
                type="button"
                onClick={() => {
                  const url = URL.createObjectURL(new Blob([text()], { type: 'text/plain' }))
                  const a = document.createElement('a')
                  a.href = url
                  a.download = fileName
                  a.click()
                  URL.revokeObjectURL(url)
                  setCopy('Saved as a text file on this device. Nothing has been sent.')
                }}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-[var(--radius-button)] border border-stone-strong bg-surface px-4 text-small font-semibold text-forest"
              >
                <FileDown aria-hidden className="size-4" /> Download .txt
              </button>
            </div>
            <p className="mt-2 min-h-5 text-small text-muted">{copy}</p>
            <SupportChannels />
          </div>
        )}
      </div>
    </form>
  )
}

export function SupportChannels() {
  if (supportConfig.channels.length === 0) {
    return (
      <p className="mt-2 text-small text-muted">
        No public support channel has been published yet. The user manual directs users to the development team’s official project communication channel; it will be listed on
        the{' '}
        <Link to="/contact" className="font-semibold text-forest underline">
          Contact page
        </Link>{' '}
        once announced.
      </p>
    )
  }
  return (
    <ul className="mt-2 flex flex-wrap gap-x-5 text-small">
      {supportConfig.channels.map((c) => (
        <li key={c.href}>
          <Link to={c.href} className="font-semibold text-forest underline">
            {c.label}
          </Link>
        </li>
      ))}
    </ul>
  )
}

export const issueFields: FieldDef[] = [
  { name: 'title', label: 'Issue title', type: 'text', required: true, max: 120 },
  {
    name: 'category',
    label: 'Category',
    type: 'select',
    required: true,
    half: true,
    options: ['Application Crash', 'Download Problem', 'Installation Problem', 'Sign-In Problem', 'Location Problem', 'Weather Loading', 'Outdated Information', 'Destination Problem', 'Arrival Forecasting Problem', 'Offline Access Problem', 'Notifications', 'User Interface', 'Other'],
  },
  { name: 'frequency', label: 'How often', type: 'select', half: true, options: ['Every time', 'Sometimes', 'Once'] },
  { name: 'version', label: 'App version', type: 'text', half: true, max: 40 },
  { name: 'android', label: 'Android version', type: 'text', half: true, max: 40 },
  { name: 'device', label: 'Device model', type: 'text', half: true, max: 80 },
  { name: 'role', label: 'Your role', type: 'select', half: true, options: ['Tourist', 'Resort Owner'] },
  { name: 'description', label: 'What happened', type: 'textarea', required: true, max: 2000 },
  { name: 'expected', label: 'What you expected', type: 'textarea', max: 1000 },
  { name: 'steps', label: 'Steps to reproduce', type: 'textarea', max: 2000 },
  { name: 'error', label: 'Error message', type: 'text', max: 300, hint: 'Screenshots: attach them when you contact support, after removing personal information. This site does not upload files.' },
]
