import React, { useEffect, useState } from 'react'
import { Check, ImagePlus, RotateCcw, Eye } from 'lucide-react'
import { PhoneMockup } from '../../shared/components/product/PhoneMockup'
import { ApplicationScreenshot } from '../../shared/components/product/ApplicationScreenshot'
import { TextField } from '../../shared/components/ui/Input'
import { Button } from '../../shared/components/ui/Button'
import { screenshots } from '../../shared/data/screenshots'

/**
 * Illustrative Add Spot form mirroring the fields in the real screen. Local
 * state only: no location or camera access, the chosen image never leaves
 * the browser, and "Preview Submission" only renders a preview.
 */
const categories = ['Beach', 'Leisure', 'Park']

export function AddSpotPreview() {
  const [form, setForm] = useState({ name: '', category: 'Beach', description: '', location: '' })
  const [image, setImage] = useState<string | null>(null)
  const [preview, setPreview] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => () => {
    if (image) URL.revokeObjectURL(image)
  }, [image])

  const reset = () => {
    setForm({ name: '', category: 'Beach', description: '', location: '' })
    setImage(null)
    setPreview(false)
    setError(null)
  }

  return (
    <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-8">
      <form
        className="rounded-[var(--radius-panel)] border border-stone bg-surface p-5 sm:p-8 lg:col-span-7"
        onSubmit={(e) => {
          e.preventDefault()
          if (!form.name.trim()) {
            setError('Enter a spot name to preview.')
            return
          }
          setError(null)
          setPreview(true)
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-display font-semibold">Add Spot — website preview</p>
          <span className="rounded-[var(--radius-control)] bg-warning-soft px-2 py-1 text-caption text-warning">Nothing is submitted</span>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <TextField label="Spot name" value={form.name} error={error ?? undefined} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. a beach you visited" />
          <div className="flex flex-col gap-1.5">
            <label htmlFor="as-cat" className="text-small font-semibold">
              Category
            </label>
            <select
              id="as-cat"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="h-11 rounded-[var(--radius-control)] border border-stone-strong bg-surface px-3 focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20"
            >
              {categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <p className="text-caption font-normal text-muted">Categories seen in app screenshots; the full list isn’t documented.</p>
          </div>
          <div className="flex flex-col gap-1.5 sm:col-span-2">
            <label htmlFor="as-desc" className="text-small font-semibold">
              Description
            </label>
            <textarea
              id="as-desc"
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="rounded-[var(--radius-control)] border border-stone-strong bg-surface px-3.5 py-2.5 focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20"
            />
          </div>
          <TextField
            className="sm:col-span-2"
            label="Location / address"
            hint="Typed only — this page never reads your device location."
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
          />
          <div className="sm:col-span-2">
            <p className="text-small font-semibold">Photo</p>
            <label className="mt-1.5 flex min-h-28 cursor-pointer flex-col items-center justify-center gap-2 overflow-hidden rounded-[var(--radius-card)] border border-dashed border-stone-strong bg-ivory text-small text-muted transition-colors duration-150 hover:border-forest">
              {image ? (
                <img src={image} alt="Your selected photo preview" className="max-h-48 w-full object-cover" />
              ) : (
                <>
                  <ImagePlus aria-hidden className="size-5" />
                  Choose an image (stays on your device)
                </>
              )}
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => {
                  const f = e.target.files?.[0]
                  if (f) setImage(URL.createObjectURL(f))
                }}
              />
            </label>
            <p className="mt-1.5 text-caption font-normal text-muted">In the app you choose Gallery or Camera. This page never opens your camera.</p>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button type="submit" iconLeft={<Eye aria-hidden className="size-4" />}>
            Preview Submission
          </Button>
          <Button variant="ghost" onClick={reset} iconLeft={<RotateCcw aria-hidden className="size-4" />}>
            Reset
          </Button>
        </div>

        {preview && (
          <div role="status" className="mt-8 rounded-[var(--radius-card)] border border-sage bg-sage-soft p-5">
            <p className="flex items-center gap-2 text-small font-semibold text-forest">
              <Check aria-hidden className="size-4" /> Preview only — no spot was created
            </p>
            <p className="mt-3 font-display text-h4">{form.name}</p>
            <p className="text-small text-muted">
              {form.category}
              {form.location && ` · ${form.location}`}
            </p>
            {form.description && <p className="mt-2 text-small text-ink">{form.description}</p>}
            {image && <img src={image} alt="" className="mt-3 max-h-40 rounded-[var(--radius-control)] object-cover" />}
            <p className="mt-3 text-caption font-normal text-muted">In the app, tap Submit Spot while online to send it.</p>
          </div>
        )}
      </form>

      <figure className="mx-auto w-[56%] max-w-[260px] lg:col-span-4 lg:col-start-9 lg:w-[80%]">
        <PhoneMockup>
          <ApplicationScreenshot screenshot={screenshots.addSpot} />
        </PhoneMockup>
        <figcaption className="mt-3 text-center text-caption font-normal text-muted">Actual Add Spot screen</figcaption>
      </figure>
    </div>
  )
}
