import React, { useCallback, useId, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { TourismPlanningIntro } from './tourism-planning/TourismPlanningIntro'
import { TourismFeatureNavigator, featureIcons, panelId, tabId } from './tourism-planning/TourismFeatureNavigator'
import { ConceptLabel, LaptopMockup, SmartphoneMockup } from './tourism-planning/DeviceFrames'
import {
  ArrivalForecastDashboard,
  OperationalPlanningDashboard,
  SeasonalIntelligenceDashboard,
  VisitorDemandDashboard,
} from './tourism-planning/MobileDashboards'
import { LaptopDashboard } from './tourism-planning/LaptopDashboard'
import {
  DEFAULT_DEMAND_MONTH,
  DEFAULT_PLAN_MONTH,
  initialState,
  tourismModel as model,
  type FeatureId,
  type ForecastPeriod,
  type SeasonMode,
  type TourismState,
} from './tourism-planning/tourismPlanningModel'

/**
 * Homepage · Intelligent Tourism Planning.
 *
 * Layout stability: the stage is one persistent tab panel. Device sizes come only from the
 * grid track widths (fixed fractions) and fixed aspect ratios — laptop screen 16:10, phone
 * 9:19.5 — so switching features changes content, never device size or position. All four
 * feature descriptions occupy the same grid cell, reserving the height of the longest one.
 */
export function ArrivalForecastShowcase() {
  const prefix = useId().replace(/:/g, '')
  const titleId = `${prefix}-title`
  const reduce = useReducedMotion()
  const [state, setState] = useState<TourismState>(initialState)
  const [calendarMonth, setCalendarMonth] = useState(DEFAULT_PLAN_MONTH)

  const setFeature = useCallback((feature: FeatureId) => setState((s) => ({ ...s, feature })), [])
  const setObservedMonth = useCallback((observedMonth: string) => setState((s) => ({ ...s, observedMonth })), [])
  const setForecastPeriod = useCallback((forecastPeriod: ForecastPeriod) => setState((s) => ({ ...s, forecastPeriod })), [])
  const setForecastMonth = useCallback(
    (month: string) => setState((s) => ({ ...s, forecastMonthByPeriod: { ...s.forecastMonthByPeriod, [s.forecastPeriod]: month } })),
    [],
  )
  const setSeasonMode = useCallback((seasonMode: SeasonMode) => setState((s) => ({ ...s, seasonMode })), [])

  const fade = reduce ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.16, ease: [0.23, 1, 0.32, 1] as const } }

  const phone = (() => {
    switch (state.feature) {
      case 'demand':
        return <VisitorDemandDashboard model={model} month={state.observedMonth ?? DEFAULT_DEMAND_MONTH} />
      case 'estimate':
        return (
          <ArrivalForecastDashboard
            model={model}
            period={state.forecastPeriod}
            month={state.forecastMonthByPeriod[state.forecastPeriod]}
            onPeriodChange={setForecastPeriod}
            onMonthChange={setForecastMonth}
          />
        )
      case 'season':
        return (
          <SeasonalIntelligenceDashboard
            model={model}
            seasonMode={state.seasonMode}
            onSeasonModeChange={setSeasonMode}
            calendarMonth={calendarMonth}
            onCalendarMonthChange={setCalendarMonth}
          />
        )
      case 'plan':
        return <OperationalPlanningDashboard model={model} month={state.observedMonth ?? DEFAULT_PLAN_MONTH} onMonthChange={setObservedMonth} />
    }
  })()

  return (
    <section id="arrivals" aria-labelledby={titleId} className="section-y scroll-mt-20 overflow-x-clip bg-surface">
      <div className="container-site flex flex-col gap-8 lg:gap-10">
        <TourismPlanningIntro
          titleId={titleId}
          observationCount={model.summary.observationCount}
          totalRecorded={model.summary.totalRecorded}
          familyCount={model.summary.familyCount}
          coverage={model.summary.coverage}
        />

        <div className="flex flex-col gap-5">
          <TourismFeatureNavigator active={state.feature} idPrefix={prefix} onSelect={setFeature} />

          <div
            id={panelId(prefix)}
            role="tabpanel"
            aria-labelledby={tabId(prefix, state.feature)}
            className="@container rounded-[var(--radius-panel)] bg-ivory p-4 sm:p-6 xl:p-8"
          >
            {/* Feature description: all four share one grid cell, so its height is the longest one's. */}
            <div className="grid">
              {model.features.map((f) => {
                const Icon = featureIcons[f.id]
                const on = f.id === state.feature
                return (
                  <div
                    key={f.id}
                    aria-hidden={!on}
                    className={`col-start-1 row-start-1 grid content-start gap-x-10 gap-y-3 @min-[48rem]:grid-cols-[minmax(0,7fr)_minmax(0,3fr)] ${on ? '' : 'invisible'}`}
                  >
                    <div className="min-w-0">
                      <p className="flex items-center gap-2 text-caption font-semibold uppercase tracking-[0.08em] text-muted">
                        <Icon aria-hidden strokeWidth={1.75} className="size-[18px] text-forest" />
                        Selected feature
                      </p>
                      <h3 className="mt-1.5 text-h3 text-forest-dark">{f.title}</h3>
                      <p className="mt-1.5 max-w-[68ch] text-ink">{f.summary}</p>
                    </div>
                    <p className="self-end border-l-2 border-sand pl-3 text-small text-ink">
                      <span className="font-semibold">For operators: </span>
                      {f.takeaway}
                    </p>
                  </div>
                )
              })}
            </div>

            {/* Device stage: laptop ≈70%, phone ≈30%, bottoms aligned. Track widths never depend on content. */}
            <div className="mt-6 grid items-end gap-8 @min-[60rem]:grid-cols-[minmax(0,7fr)_minmax(0,3fr)] @min-[60rem]:gap-8">
              <figure className="min-w-0">
                <figcaption className="mb-3">
                  <ConceptLabel>Desktop dashboard concept</ConceptLabel>
                </figcaption>
                <LaptopMockup label="Desktop dashboard concept" contentKey={state.feature}>
                  <motion.div key={state.feature} {...fade} className="min-h-full">
                    <LaptopDashboard
                      model={model}
                      state={state}
                      calendarMonth={calendarMonth}
                      onObservedMonthChange={setObservedMonth}
                      onForecastPeriodChange={setForecastPeriod}
                      onForecastMonthChange={setForecastMonth}
                      onSeasonModeChange={setSeasonMode}
                      onCalendarMonthChange={setCalendarMonth}
                    />
                  </motion.div>
                </LaptopMockup>
              </figure>

              <figure className="mx-auto w-full max-w-[280px] min-w-0 @min-[60rem]:max-w-[250px]">
                <figcaption className="mb-3">
                  <ConceptLabel>Mobile dashboard concept</ConceptLabel>
                </figcaption>
                <SmartphoneMockup label="Mobile dashboard concept" contentKey={state.feature}>
                  <motion.div key={state.feature} {...fade} className="flex min-h-0 flex-1 flex-col">
                    {phone}
                  </motion.div>
                </SmartphoneMockup>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
