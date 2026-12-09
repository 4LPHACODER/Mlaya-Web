import React from 'react'
import { ScreenshotGallery } from '../../shared/components/product/ScreenshotGallery'
import { galleryScreenshots, pendingScreenshotCategories } from '../../shared/data/screenshots'

export function GallerySection() {
  return (
    <section aria-labelledby="gallery-title" className="focus-scope-dark section-y bg-forest-dark text-on-dark">
      <div className="container-site">
        <div className="max-w-2xl">
          <p className="text-small font-semibold tracking-[0.06em] text-sand">INSIDE THE APPLICATION</p>
          <h2 id="gallery-title" className="mt-3 text-h2 text-on-dark">
            Experience MLAYA.
          </h2>
          <p className="mt-4 text-lead text-on-dark-muted">
            Explore the interface and see how MLAYA brings weather information, destination discovery and tourism planning together.
          </p>
        </div>
        <div className="mt-12">
          <ScreenshotGallery items={galleryScreenshots} />
        </div>
        <p className="mt-12 border-t border-on-dark-line pt-6 text-caption font-normal text-on-dark-muted">
          All screens are unedited captures of the Android app; one account email is hidden. Not yet captured: {pendingScreenshotCategories.join(', ')}.
        </p>
      </div>
    </section>
  )
}
