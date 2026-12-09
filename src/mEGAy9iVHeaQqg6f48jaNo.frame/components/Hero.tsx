import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, CloudSun, MapPin, ChartLine, Clock } from 'lucide-react'
import { AndroidIcon } from '../../shared/components/ui/AndroidIcon'
import { Button } from '../../shared/components/ui/Button'
import { PhoneMockup } from '../../shared/components/product/PhoneMockup'
import { ApplicationScreenshot } from '../../shared/components/product/ApplicationScreenshot'
import { screenshots } from '../../shared/data/screenshots'
import { siteConfig } from '../../shared/config/site'
import { ContourField } from '../../shared/components/features/ContourField'

const ease = [0.23, 1, 0.32, 1] as const

export function Hero({ showAnnotations = true }: { showAnnotations?: boolean }) {
  const reduce = useReducedMotion()
  const enter = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.28, ease, delay } }

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-surface">
      <div className="container-site grid items-center gap-12 pb-14 pt-10 md:pt-14 lg:grid-cols-[48fr_52fr] lg:gap-10 lg:pb-20 lg:pt-16">
        <div>
          <motion.p {...enter(0)} className="text-small font-semibold tracking-[0.06em] text-sunset-text">
            WEATHER INTELLIGENCE FOR TOURISM
          </motion.p>
          <motion.h1 {...enter(0.04)} id="hero-title" className="mt-4 text-display text-ink">
            Explore with <span className="text-forest">confidence.</span>
            <br className="hidden sm:block" /> Plan with <span className="text-forest">intelligence.</span>
          </motion.h1>
          <motion.p {...enter(0.08)} className="measure mt-6 text-lead text-muted">
            Discover destinations, understand changing weather conditions, and prepare for your next adventure with MLAYA — your mobile companion
            for more informed tourism experiences and resort planning in Tandag City.
          </motion.p>
          <motion.div {...enter(0.12)} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button to="/download" size="lg" iconLeft={<AndroidIcon className="size-5" />}>
              Download for Android
            </Button>
            <Button to="/features" size="lg" variant="outline" iconRight={<ArrowRight aria-hidden className="size-4" />}>
              Explore Features
            </Button>
          </motion.div>
          <p className="mt-8 flex items-start gap-2 text-small text-muted">
            <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-sunset" />
            Designed for tourists and resort owners in {siteConfig.coverageShort}.
          </p>
        </div>

        <figure className="relative">
          <div className="relative overflow-hidden rounded-[var(--radius-panel)] bg-ivory">
            <ContourField className="text-sage" />
            <Shoreline />
            <div className="relative flex justify-center px-6 pb-10 pt-10 sm:pb-12 sm:pt-12">
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 24, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.3, ease, delay: 0.1 }}
                className="w-[54%] max-w-[270px] sm:w-[46%]"
              >
                <PhoneMockup>
                  <ApplicationScreenshot screenshot={screenshots.dashboard} priority />
                </PhoneMockup>
              </motion.div>
            </div>

            {showAnnotations && (
              <>
                <Annotation icon={CloudSun} label="Weather Radar" detail="Precipitation · Temperature" className="left-3 top-[26%] sm:left-6" />
                <Annotation icon={Clock} label="Last Update" detail="Shown on every reading" className="right-3 top-[44%] sm:right-6" />
                <Annotation icon={ChartLine} label="Forecast Timeline" detail="Step through times" className="bottom-[14%] left-3 hidden sm:left-6 sm:flex" />
              </>
            )}
          </div>
          <figcaption className="mt-3 text-caption font-normal text-muted">
            Actual MLAYA weather dashboard screenshot. Values shown are from the moment of capture, not live data.
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

function Annotation({ icon: Icon, label, detail, className }: { icon: typeof CloudSun; label: string; detail: string; className: string }) {
  return (
    <span
      className={`absolute z-10 flex items-center gap-2.5 rounded-[var(--radius-button)] border border-stone bg-surface/95 py-2 pl-2 pr-3 shadow-[var(--shadow-raise)] ${className}`}
    >
      <span className="inline-flex size-7 items-center justify-center rounded-md bg-forest text-surface">
        <Icon aria-hidden className="size-4" />
      </span>
      <span className="leading-tight">
        <span className="block text-caption font-semibold text-ink">{label}</span>
        <span className="hidden text-[0.75rem] text-muted md:block">{detail}</span>
      </span>
    </span>
  )
}

/** Sea at the foot of the panel — a single quiet band, not data. */
function Shoreline() {
  return (
    <svg aria-hidden viewBox="0 0 600 120" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[22%] w-full">
      <path d="M0 60 C 90 30, 160 70, 260 52 S 430 18, 520 40 S 590 50, 600 44 L600 120 L0 120 Z" className="fill-sage/25" />
      <path d="M0 84 C 110 62, 190 96, 300 80 S 470 54, 600 72 L600 120 L0 120 Z" className="fill-forest/10" />
    </svg>
  )
}
