import React from 'react'
import { Check } from 'lucide-react'
import { audiences } from '../../shared/data/home'
import { assets } from '../../shared/config/assets'
import { Button } from '../../shared/components/ui/Button'

/** Two complementary halves: an immersive coastal panel for tourists, an operational forest panel for resort owners. */
export function AudienceSection() {
  const { tourist, owner } = audiences
  return (
    <section aria-labelledby="audience-title" className="section-y bg-surface">
      <div className="container-site">
        <div className="max-w-2xl">
          <h2 id="audience-title" className="text-h2 text-forest-dark">
            Different journeys. One companion.
          </h2>
          <p className="mt-4 text-lead text-muted">
            MLAYA supports tourists exploring destinations and resort owners preparing for potential visitor demand.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {/* Tourists — image-led */}
          <article aria-labelledby="aud-tourist" className="focus-scope-dark relative flex min-h-[560px] flex-col overflow-hidden rounded-[var(--radius-panel)] bg-forest-ink">
            <img
              src={assets.photos.coast.src}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute inset-0 size-full object-cover"
            />
            <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgb(23_45_35/0.94)_45%,rgb(23_45_35/0.2))]" />
            <div className="relative mt-auto p-6 sm:p-10">
              <p className="text-small font-semibold text-sand">For tourists</p>
              <h3 id="aud-tourist" className="mt-2 text-h3 text-on-dark">
                {tourist.heading}
              </h3>
              <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {tourist.benefits.map((b) => (
                  <li key={b} className="flex gap-2.5 text-small text-on-dark">
                    <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-sand" />
                    {b}
                  </li>
                ))}
              </ul>
              <Button to={tourist.cta.to} variant="inverse" wrap className="mt-8">
                {tourist.cta.label}
              </Button>
              <p className="mt-4 text-caption font-normal text-on-dark-muted">Representative image, not a specific destination.</p>
            </div>
          </article>

          {/* Resort owners — operational */}
          <article aria-labelledby="aud-owner" className="flex flex-col overflow-hidden rounded-[var(--radius-panel)] border border-stone bg-ivory">
            <div className="grid flex-1 gap-0 sm:grid-cols-[1fr_40%]">
              <div className="flex flex-col p-6 sm:p-10">
                <p className="text-small font-semibold text-sunset-text">For resort owners</p>
                <h3 id="aud-owner" className="mt-2 text-h3">
                  {owner.heading}
                </h3>
                <ol className="mt-6 flex flex-col divide-y divide-stone-strong/60 border-y border-stone-strong/60">
                  {owner.benefits.map((b) => (
                    <li key={b} className="py-2.5 text-small text-ink">
                      {b}
                    </li>
                  ))}
                </ol>
                <Button to={owner.cta.to} wrap className="mt-8 self-start">
                  {owner.cta.label}
                </Button>
              </div>
              <div className="relative hidden sm:block">
                <img
                  src={assets.photos.resort.src}
                  alt={assets.photos.resort.alt}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 size-full object-cover"
                />
              </div>
            </div>
            <p className="border-t border-stone px-6 py-3 text-caption font-normal text-muted sm:px-10">
              MLAYA does not manage staffing, inventory, payments or reservations. Image is representative.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}
