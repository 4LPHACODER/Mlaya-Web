import React from 'react'
import { SiteLayout } from '../shared/components/layout/SiteLayout'
import { homeMeta, usePageMeta } from '../shared/config/seo'
import { Hero } from './components/Hero'
import { CapabilityStrip } from './components/CapabilityStrip'
import { ProductIntroduction } from './components/ProductIntroduction'
import { ProblemSolution } from './components/ProblemSolution'
import { WeatherShowcase } from '../shared/components/features/WeatherShowcase'
import { DestinationShowcase } from '../shared/components/features/DestinationShowcase'
import { ArrivalForecastShowcase } from './components/ArrivalForecastShowcase'
import { OfflineAccessSection } from './components/OfflineAccessSection'
import { AudienceSection } from './components/AudienceSection'
import { HowItWorks } from './components/HowItWorks'
import { GallerySection } from './components/GallerySection'
import { ApplicationBenefits } from './components/ApplicationBenefits'
import { ManualPreview } from './components/ManualPreview'
import { FaqPreview } from './components/FaqPreview'
import { FinalCta } from './components/FinalCta'

type Props = Partial<typeof args>

export default function Home(props: Props) {
  const { showAnnotations, weatherTab, destinationStep } = { ...args, ...props }
  usePageMeta(homeMeta)
  return (
    <SiteLayout>
      <Hero showAnnotations={showAnnotations} />
      <CapabilityStrip />
      <ProductIntroduction />
      <ProblemSolution />
      <WeatherShowcase initialTab={weatherTab} />
      <DestinationShowcase initialStep={destinationStep} />
      <ArrivalForecastShowcase />
      <OfflineAccessSection />
      <AudienceSection />
      <HowItWorks />
      <GallerySection />
      <ApplicationBenefits />
      <ManualPreview />
      <FaqPreview />
      <FinalCta />
    </SiteLayout>
  )
}

export const args = {
  showAnnotations: true,
  weatherTab: 'radar',
  destinationStep: 'search',
}

export const argTypes = {
  showAnnotations: { control: 'boolean' },
  weatherTab: { control: 'select', options: ['radar', 'wind', 'wave', 'cloud', 'timeline'] },
  destinationStep: { control: 'radio', options: ['search', 'explore', 'save', 'route'] },
}
