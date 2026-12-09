import React from 'react'
import { TextLink } from '../../shared/components/ui/TextLink'
import { PhoneMockup } from '../../shared/components/product/PhoneMockup'
import { ApplicationScreenshot } from '../../shared/components/product/ApplicationScreenshot'
import { screenshots } from '../../shared/data/screenshots'
import { assets } from '../../shared/config/assets'

/** Editorial introduction: text on the left, a representative coast photo with a real app screen overlapping it. */
export function ProductIntroduction() {
  return (
    <section aria-labelledby="intro-title" className="section-y bg-ivory">
      <div className="container-site grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <p className="text-small font-semibold tracking-[0.06em] text-sunset-text">MEET MLAYA</p>
          <h2 id="intro-title" className="mt-3 text-h2 text-forest-dark">
            Better information for every journey.
          </h2>
          <div className="measure mt-6 flex flex-col gap-4 text-lead text-muted">
            <p>MLAYA brings weather information, destination exploration and tourism planning together in a unified mobile experience.</p>
            <p>
              Designed around the tourism context of Tandag City, it helps visitors explore destinations and review environmental conditions,
              while supporting resort owners with available tourist arrival estimates.
            </p>
            <p className="text-body">
              Whether you’re preparing for a coastal adventure, discovering a new destination or planning resort operations, MLAYA provides
              information that can support more informed decisions.
            </p>
          </div>
          <dl className="mt-8 grid max-w-lg grid-cols-3 gap-4 max-[19.9rem]:grid-cols-1 border-t border-stone-strong/70 pt-6">
            {[
              ['Weather', 'Radar, wind, waves, cloud'],
              ['Places', 'Search, save, route'],
              ['Planning', 'Arrival estimates'],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="font-display font-semibold text-ink">{k}</dt>
                <dd className="mt-1 text-small text-muted">{v}</dd>
              </div>
            ))}
          </dl>
          <TextLink to="/about" arrow className="mt-[calc(2rem-9px)] -mb-[9px] py-[9px]">
            Learn more about MLAYA
          </TextLink>
        </div>

        <figure className="relative lg:col-span-5 lg:col-start-8">
          <div className="relative ml-auto w-[82%] overflow-hidden rounded-[var(--radius-panel)]">
            <img
              src={assets.photos.coast.src}
              alt={assets.photos.coast.alt}
              width={assets.photos.coast.width}
              height={assets.photos.coast.height}
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          <div className="absolute bottom-[-6%] left-0 w-[36%] max-w-[190px]">
            <PhoneMockup>
              <ApplicationScreenshot screenshot={screenshots.spots} />
            </PhoneMockup>
          </div>
          <figcaption className="ml-auto mt-3 w-[82%] pl-[22%] text-caption font-normal text-muted sm:pl-0">
            Representative coastal image, not a specific Tandag destination. Inset: actual Outdoor Spots screen.
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
