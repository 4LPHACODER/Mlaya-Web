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
import { Reveal } from '../shared/components/motion/Reveal'

type Props = Partial<typeof args>

export default function Home(props: Props) {
  const { showAnnotations, weatherTab, destinationStep } = { ...args, ...props }
  usePageMeta(homeMeta)
  return (
    <SiteLayout>
      {/* Story order (§11.2). Hero and capability bar are never revealed: both are visible on load.
          ProblemSolution, HowItWorks and ApplicationBenefits stagger their own lists instead. */}
      <Hero showAnnotations={showAnnotations} />
      <CapabilityStrip />
      <Reveal><ProductIntroduction /></Reveal>
      <ProblemSolution />
      {/* Dark section: sand focus rings (the shared component itself is unchanged for its feature page). */}
      <Reveal className="focus-scope-dark"><WeatherShowcase initialTab={weatherTab} /></Reveal>
      <Reveal><DestinationShowcase initialStep={destinationStep} /></Reveal>
      {/* Opacity only: no transform may touch the planning device frames' ancestors. */}
      <Reveal variant="fade" data-reveal-section="planning"><ArrivalForecastShowcase /></Reveal>
      <Reveal><OfflineAccessSection /></Reveal>
      <Reveal><AudienceSection /></Reveal>
      <HowItWorks />
      <Reveal><GallerySection /></Reveal>
      <ApplicationBenefits />
      <Reveal><ManualPreview /></Reveal>
      <Reveal><FaqPreview /></Reveal>
      <Reveal><FinalCta /></Reveal>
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
