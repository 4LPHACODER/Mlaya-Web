# MLAYA Intelligent Tourism Planning Design and Implementation Blueprint

## Executive design summary

Make the homepage section answer three questions in order. What can Tandag City’s arrival records tell me? How did the forecasts perform? What should I review before staffing, ordering supplies, or preparing facilities? The audience is a resort owner or tourism operator deciding whether MLAYA’s research can inform city-level planning.

Use a strong editorial introduction, followed by a laptop-led analytics demonstration and four task-specific phone dashboards. Keep analytical detail on the laptop and in expandable data views, while each handset makes a single workflow understandable at a glance. Build the devices from live HTML, CSS, and SVG so their text, data, and controls remain accessible and responsive. Retain MLAYA’s forest-green palette, warm surfaces, Plus Jakarta Sans headings, and Inter body type.

This document authorizes design documentation only. Begin implementation after explicit instruction to proceed with Phase 1. Keep all changes inside the homepage tourism showcase and its directly owned components and tests. Preserve `#arrivals` and both existing downstream destinations. The homepage shell, other sections, shared navigation, release/download flows, research and manual pages, routes, data sources, authentication, and backend are outside the implementation scope.

## 1. Existing implementation and audit

| Finding | Code or screenshot evidence | Design response |
|---|---|---|
| The phone divides a narrow right-hand area with three auxiliary cards. Its width becomes 62% of the available column below desktop, and its app typography starts at 11 px. | [ArrivalForecastShowcase.tsx](src/mEGAy9iVHeaQqg6f48jaNo.frame/components/ArrivalForecastShowcase.tsx) and the supplied desktop screenshot | Give the laptop the broadest span. Place a readable phone alongside it only where both have sufficient room. Use the page surface for details when frames become narrow. |
| A screenshot-oriented fixed-aspect shell wraps the full interactive dashboard. The interior has a focusable `overflow-auto` region and a second feature selector. | [PhoneMockup.tsx](src/shared/components/product/PhoneMockup.tsx) and [PhoneChrome.tsx](src/shared/components/features/demand-phone/PhoneChrome.tsx) | Use a section-local, content-height device shell. Keep feature activation in one navigator. Remove the demonstration’s nested scrolling and miniature tab bar. |
| Demand puts four tiles, a trend, a demand strip, a distribution chart, table disclosures, and a source in one handset. Season and Plan add their own controls. | [Existing phone screens](src/shared/components/features/demand-phone/) | Assign one primary visualization or task per screen. Put source notes, tables, and secondary analytical detail in normal page flow. |
| The lead, feature-selection copy, side cards, and metadata chips compete for attention. On mobile the figure is visually ordered before its explanation. | [ArrivalForecastShowcase.tsx](src/mEGAy9iVHeaQqg6f48jaNo.frame/components/ArrivalForecastShowcase.tsx) | Make the value proposition first in both DOM and visual order. Put the active feature heading, explanation, and mobile view together. Replace repeated side cards with contextual laptop panels. |
| The estimate renderer shades ±275.2 arrivals around ridge predictions. This visual can read like a prediction interval. | [EstimateScreen.tsx](src/shared/components/features/demand-phone/EstimateScreen.tsx) and [LineWithBand.tsx](src/shared/components/charts/LineWithBand.tsx) | Remove the band from this showcase. Show reported mean absolute error as a labeled test metric and disclose that prediction intervals are unavailable. |
| Existing plots use fixed SVG viewBoxes, small axis labels, focusable SVG points, and scrollable table wrappers. | [Chart.tsx](src/shared/components/charts/Chart.tsx) and [ChartDataTable.tsx](src/shared/components/charts/ChartDataTable.tsx) | Reuse the rendering conventions and evidence patterns where they fit. Use showcase-local sizing, fewer ticks, native point selection, and reflowing disclosures where existing primitives would shrink text or create nested scrolling. |

**Stack and entry point.** React 18.3, TypeScript 5.9, Vite 8.3, Tailwind CSS 4.3 through the Vite plugin, Framer Motion 11.18, Lucide React, and `tailwind-merge`. Charts are repository-native React/SVG, with no charting dependency. The home frame mounts `ArrivalForecastShowcase` directly. Existing styles are defined with Tailwind `@theme` and utility layers. The repository declares `dev`, `build`, and `preview` npm scripts. Its research regression tests use Node’s native test runner. [Home frame](src/mEGAy9iVHeaQqg6f48jaNo.frame/index.tsx) · [Package](package.json) · [Vite config](vite.config.ts) · [Tokens](src/shared/styles/tokens.css) · [Research tests](tests/tourism-research.test.mjs)

## 2. Visual direction and section architecture

1. **Introduction.** Use the exact eyebrow **INTELLIGENT TOURISM PLANNING** and heading **Anticipate Visitor Demand. Plan with Intelligence.** Suggested lead: “Explore how historical Tandag City visitor counts and forecasting research can help tourism operators prepare staffing, accommodation, supplies, and facilities for changing demand.” Keep the lead within 65–68 characters per line at wide sizes.
2. **Evidence strip.** Show **126,349 recorded arrivals**, **18 monthly observations**, and **12 forecasting families benchmarked**. Label the coverage Jan 2025–Jun 2026. Use a definition list with high-contrast numerals and thin rules. Keep model error with its evaluation context in the Forecasting view and evidence footer. Use the four feature tabs as the feature indicators.
3. **Interactive device stage.** Place the labeled feature tablist above the stage. Give the laptop a wide analytical canvas. Place the selected phone and its practical interpretation together in the companion column. Each of the four features has its own named phone panel. Render the selected dashboard only, keeping the four feature panels reachable through the navigator. At narrower widths, place the active phone immediately after its explanation and follow with the laptop’s responsive analytical view.
4. **Evidence and next actions.** Place the evidence disclosure and accessible data outside the bezels. Link **Read the research paper** to `/about/research#paper` and **Explore the Resort Owner Guide** to `/docs/resort-owner-guide`. Keep the scope sentence by the planning guidance: “Use city-wide arrival patterns alongside your own bookings and capacity records.” Label every phone **Mobile dashboard concept** and the laptop **Desktop dashboard concept**, adjacent to their headings at every width.

### Wide desktop wireframe

```text
┌────────────────────────────── Page container ──────────────────────────────┐
│ INTELLIGENT TOURISM PLANNING                                                │
│ Anticipate Visitor Demand. Plan with Intelligence.                          │
│ Value proposition                         126,349 | 18 months | 12 families │
│ [Visitor Demand] [Arrival Forecasting] [Seasonal Intelligence] [Planning]  │
│                                                                            │
│  DESKTOP DASHBOARD CONCEPT                    SELECTED FEATURE             │
│  ╭──────────── Laptop screen ──────────╮     Practical interpretation      │
│  │ Panel index │ Tandag City + period │      MOBILE DASHBOARD CONCEPT     │
│  │             │ KPI row              │      ╭── One of four phones ──╮   │
│  │             │ Main analytical plot │      │ Key value / status     │   │
│  │             │ Secondary panel      │      │ Focused chart or tasks │   │
│  ╰────────────────────────────────────╯      ╰───────────────────────╯   │
│  Data and interpretation · research paper · resort owner guide            │
└────────────────────────────────────────────────────────────────────────────┘
```

### Narrow wireframe

```text
Introduction → Evidence strip
┌───────────────────┬────────────────────┐
│ Visitor Demand    │ Arrival Forecasting│
│ Seasonal Intel.   │ Operational Planning│
└───────────────────┴────────────────────┘
Active feature title and practical explanation
Mobile dashboard concept → full-width, focused phone
Desktop dashboard concept → analytical cards and chart, in page flow
Data and interpretation → research paper → resort owner guide
```

Keep the laptop and phone on the same baseline at wide widths where practical. Separate screens by at least 24 px. Device feet or shadows may share the neutral background, with zero overlap across charts, labels, controls, or the companion explanation. Use an in-flow stage throughout. The tab control provides direct access to the four devices without a swipe requirement.

## 3. Four mobile dashboard specifications

All phones start with “Tandag City” and the relevant period. The primary value or selected state precedes its supporting view. Use at most one plot per phone at a time. The companion area contains secondary counts, full legends and data disclosures as necessary, and one specific operator takeaway. Use compact values only when the exact value is available in adjacent text or the table.

| Screen | Phone content and hierarchy | Companion content and operator outcome | Controls and fallback |
|---|---|---|---|
| **Visitor Demand Overview** | **7,710** recorded in Jun 2026, then **7,019.4 monthly average** and a recorded-arrivals line. Include compact peak and low labels, **8,665 Sep 2025** and **5,422 Apr 2025**. A status label combines icon and text for the selected observed month. Add a compact composition row with **99.7% domestic / 0.3% foreign**. | Provide 125,972 domestic and 377 foreign arrivals for the study window. Compare the selected month with the study average, and explain when to check staffing or supply plans against bookings. Use a two-row breakdown rather than inflating the foreign share to make a ring segment visible. | Default to Jun 2026. Native month selector in the associated detail area exposes all 18 months. An unavailable month keeps its date, shows “Monthly count unavailable,” and clears the observed status. Gap markers and the exact-value disclosure retain the full timeline. |
| **Tourist Arrival Forecasting** | Default to **Apr–Jun 2026 research test** and selected **Jun 2026**. Show **7,610 ridge estimate** beside **7,710 recorded**. Distinguish the two series and the test boundary. Place the selected estimate’s planning classification below the figures with a “Showcase threshold” label. | Explain the difference between a historical one-step evaluation and a subsequent study projection. Offer exact model values and plain-language MAE/MAPE. Keep “Prediction intervals unavailable” beside the chart or date selector. | Choose “Apr–Jun 2026 research test” or “Jul–Dec 2026 study projections.” Active period controls are synchronized with the laptop. Default to Jun for the test and Jul for the projections on first use, restoring previous selections afterward. In projection mode display the published ETS and bottom-up naïve outputs and mark observations unavailable. |
| **Seasonal Tourism Intelligence** | Show Sep 2025 peak and Apr 2025 low as **observed within this record**. Default plot is the six reported signed year-over-year percentage changes. Alternate view is a Jan–Dec 2025 demand calendar, with missing cells marked by a dash as well as a distinct fill. | Show grouped monthly totals where exact counts exist and the manuscript’s H1 comparison of **1.6% lower**. Clarify that one full annual cycle supports a description of the observed record. Operators can use the comparison to pick months to investigate against local events or booking trends. | Offer “Year over year” and “Demand calendar” via native labeled controls. Month-cell details expose the exact count or unavailable state. Keep text labels for Busier, Typical, Quieter, and Unavailable. The desktop totals chart remains available through the seasonal analysis. |
| **Operational Planning** | Start with a month selector, the month’s recorded demand classification, and three short prompts for the most relevant decisions. Default Sep 2025 illustrates a busier month. Use one icon per item and include “Planning guidance” beside the list. | Present the complete six-part checklist covering staffing, accommodation, inventory, maintenance, capacity, and seasonal preparation. Explain that prompts are authored for the showcase. Keep bookings, staffing levels, inventory levels, and capacity figures as operator inputs outside the demo. | Select any observed-record month, including those with unavailable counts. Without a count, suppress the month-specific prompts and offer a neutral instruction to review bookings and facility constraints. Never infer a demand label from missing data. |

Planning prompt matrix for the complete checklist:

| Decision | Busier | Typical | Quieter |
|---|---|---|---|
| Staffing | Review peak-shift coverage | Confirm regular shift coverage | Review quieter-period staffing |
| Accommodation | Confirm room turnaround and availability against bookings | Check housekeeping and occupancy plans | Schedule room inspections around bookings |
| Supplies | Review replenishment against confirmed bookings | Check stock against routine usage | Adjust replenishment to observed usage |
| Facilities | Check readiness of high-use facilities | Continue routine inspections | Schedule suitable maintenance work |
| Capacity | Review approved venue and staffing limits | Confirm booking allocations against approved limits | Review which facilities need to stay open |
| Seasonal preparation | Coordinate preparations for busy dates | Review the next month’s calendar | Plan preparation for the next busy period |

## 4. Laptop analytics dashboard

Use a charcoal display frame, compact hinge and base, and content-height screen. The left rail is an in-view index of sections in the current analytical panel. Use real anchor links for rendered content such as “Trend,” “Visitor mix,” or “Research notes.” At narrow container widths the rail becomes a wrapping list of links or disappears when the panels already follow directly. The external feature tabs change both devices. The laptop index moves within the current view and preserves the selected feature.

| Laptop view | Header controls and KPIs | Primary analysis | Secondary analysis |
|---|---|---|---|
| Demand | Month selector and recorded window. Show latest count, historical mean, and study total with scope on each. | Full monthly trend, line gaps, average reference, observed peak and low. Keep the axis interval honest and label units as arrivals. | Visitor mix, observed demand status, and an annual summary with 2025 full year and Jan–Jun 2026 partial year labeled separately. |
| Forecasting | Forecast period and month controls, selected estimate and recorded comparison when available. | Test chart or published projection series with boundary, direct legend, and selected-month detail. In projection mode show a compact forecast period caption as well as values by model. | Benchmark card with the model name, metric and protocol. Show 12 families, ridge and naïve MAE, ridge test MAPE, and the three-month caveat. Optional baseline overlay defaults off on phone and is available on laptop. |
| Season | Seasonal mode and coverage label. Show the observed extrema and matched-window H1 comparison. | Grouped Jan–Jun counts with gaps and a signed comparison chart, presented as two subpanels or via a labeled view switch when room is limited. | 2025 demand calendar with status legend. A clear research note describes the single complete annual cycle. |
| Planning | Month selector, associated recorded count and showcase classification. | Six-item checklist in a 2-column layout on wide screens and one column on narrower screens. | Context panel with recent known counts or mini trend, explicit gaps, and the link to the resort owner guide. Keep guidance conditional on the selected month and its evidence. |

Laptop header order is **view title → geographic scope and study period → controls**. Use 2–3 KPI tiles per view with `dt` and `dd`. Give the main plot 220–290 CSS px of height at wide layouts with a separate text legend. Use direct or adjacent labels for extremes where collision checks pass. Keep disclosure tables out of the display frame. For narrow layouts, retain the view title, controls, key output, and analytical cards in normal flow with a simple border frame.

## 5. Research evidence and chart specification

Source of record is the repository’s accepted manuscript and its curated adapters. The official study input covered all 18 months. The public site currently exposes exact monthly counts for nine months. Label gaps “Exact count unavailable in this showcase.” Use `monthlyArrivals` as the only recorded monthly series in this redesign. The summary covers the complete study window even when the chart displays gaps. [Manuscript](Tourist_Arrivals_Experimentation_Reseach.pdf) · [Recorded data](src/shared/data/research/tandagArrivals.ts) · [Benchmark data](src/shared/data/research/forecastPaper.ts) · [Existing evidence component](src/shared/components/research/ForecastPaper.tsx)

| Evidence | Display and interpretation | Trace |
|---|---|---|
| Recorded window and scope | Jan 2025–Jun 2026, 18 monthly observations, 126,349 arrivals. 86,684 in full-year 2025 and 39,665 in Jan–Jun 2026. Use the latter two as period totals with visibly different window lengths. | `arrivalSummary`, manuscript § III-B and Table I |
| Timeline, extrema and composition | Use the curated exact observations and preserve the nine nulls. 7,019.4 monthly mean, 8,665 peak, 5,422 low, 125,972 domestic and 377 foreign. Format counts with commas and shares to one decimal in the overview. | `monthlyArrivals`, `arrivalSummary`, Table I and Fig. 2 |
| Matched-period comparisons | Display the six rounded year-over-year rates in Jan–Jun order: −7%, −4%, −18%, +18%, +9%, −3%. Use the reported H1 aggregate change directly. Grouped bars omit unavailable counts and distinguish unavailable positions from zero. | `yoyChange`, `monthlyArrivals`, § III-B and Fig. 2(b) |
| Historical forecast test | Apr/May/Jun actuals **6,415 / 7,641 / 7,710**, calendar ridge **6,584 / 7,085 / 7,610**, naïve **6,208 / 6,415 / 7,641**. Mar 2026 actual **6,208** is pre-test context. Draw the test boundary between Mar and Apr and preserve overlapping dates across the prediction and recorded series. | `actuals`, named `testResults` rows, `monthlyArrivals`, Table V |
| Test metrics | Ridge **3.74% MAPE** and **275.2 arrivals MAE**, naïve **500.7 arrivals MAE**, **45% lower test MAE** for ridge. Describe MAPE as mean absolute percentage error for Apr–Jun 2026. Describe MAE as the mean size of error in arrivals. Ridge had the lowest observed test error, while ETS was selected on development data. The three test months limit generalization. App model and live performance are unverified for this showcase. | Abstract, § IV-C, Tables V and IX |
| Published projections | Jul–Dec 2026 only. Direct ETS **7,618 each month**, bottom-up naïve **7,710 each month**. Show “Study projections issued after Jun 2026” and “Recorded counts and prediction intervals unavailable here.” Draw the projection boundary between Jun and Jul. Keep both flat series separate from ridge’s retrospective test. | § IV-H and Fig. 10, values to be added to the showcase-local adapter with the source reference |
| Runtime and scope | Optional desktop research detail may report ridge training at **3.6 ms** and CNN-GRU at **3,689 ms** in the manuscript benchmark. Label as training time under the study setup. The 12 refers to forecasting families, not configuration count. | `costResults`, Abstract and Table VI |
| Status classification | Reuse `demandLevel`: Busier above mean + 0.5 SD, Quieter below mean − 0.5 SD, Typical at or between those boundaries, Unavailable for null. Label as a showcase comparison with the study record. Apply to a projection only when the referenced series is named. | `demandLevel`, `arrivalSummary` |

**Rendering rules.** Draw observations as solid forest with filled dots, ridge or primary projected estimates as dashed earth-orange with open dots, and the optional baseline as muted dotted marks with squares. Mark the boundary with a labeled vertical rule and describe it in the chart summary. Split lines at nulls and keep isolated points visible. Provide the displayed date range and units in the title or subtitle, plus a readable numerical axis and a zero baseline for bar charts. Use a shared scale for both series within each view. A forecast line may use a labeled nonzero axis to distinguish close values. For the 18-month line, use 4–6 date ticks on desktop and 3–4 on handset. Use above/below-zero positions and signed text for percentage comparisons. Use hatch or a dash and visible legend text for missing calendar cells. The 2025 calendar describes observed variation, with no claim of recurring peak dates.

**Chart states.** For one known point, render the point and its detail without a connecting line. For no known points, show a named unavailable state and retain accessible rows. Treat a verified zero as zero. Projections have no uncertainty bands, missing historical data have no interpolated geometry, and reported rounded percentages must never reconstruct missing raw totals. Expose an exact-value disclosure with date and series labels. Tooltip detail shows month, series, value or availability, alongside its source category. Keep test errors in text or a benchmark table.

## 6. Section design system

| Element | Implementation rule |
|---|---|
| Color | Use `surface #fcfbf7` for clean content and chart cards, `ivory #f4efdd` for the stage, `forest #345544` for controls and recorded series, `forest-dark #203c30` for titles and active accents, `ink #202820` for body, `muted #5d6a61` for secondary text, `stone #dde2d9` for dividers. Use `sage-soft #e6e8d6` and `sand-soft #f3e2c2` for quiet fills. |
| Data colors | Primary estimate and forecast annotation use `sunset-text #a4500a`, comparison series `muted #5d6a61`, guides `stone-strong #c3cbbf`, average line `muted` with a dash pattern. Use `forest` and `earth #51452f` for above/below groups when a label and shape provide the other channel. Verify contrast for essential marks against the final background and neighboring marks. |
| Type | Use Plus Jakarta Sans title and KPI faces, Inter labels and body. Use existing `text-h2` (28–44 px at default root) and `text-lead` for intro, `text-h3` (22–30 px) for major headings, 16–18 px and weight 600 for screen and chart headings, 14–16 px for device body/control labels, and minimum 13 px for chart ticks and captions. Use 28–34 px for primary device values, 22–28 px for supporting values and tabular numerals for comparable metrics. |
| Spacing and grid | Reuse `container-site` and `section-y`. Use 4/8/12/16/24/32/48/64 px increments. Card padding 16–24 px, device-screen padding 12–20 px, stage gaps 24–32 px, major internal block gaps 32–48 px. Use 12 columns at wide breakpoint, with the stage weighting the laptop roughly 8:4. Add `min-w-0` for grid tracks that contain charts or long text. |
| Surfaces and elevation | Reuse 8 px control, 10 px button, 14 px card, and 22 px stage radii. Use a thin border for analytical cards and reserve `shadow-device` or `shadow-float` for device edges. Draw the laptop base and phone camera using CSS. Use `forest-ink` or `ink` for hardware framing. Keep shadows away from clipped chart and focus edges. |
| Phone dimensions | Target **320–360 CSS px outer width** where space allows and fill the available container below that width. Use a 6–8 px bezel and approximately 26–32 px outer corner radius. Aim for 520–640 px content height at wide default typography. Use natural height at all sizes and eliminate aspect-ratio locking. At 320 CSS px viewport width, allow bezel reduction to 4 px or strip the ornamental frame. |
| Laptop dimensions | Target **720–880 CSS px outer width** in flagship composition, 8–12 px bezel and 14–18 px outer corners. Aim for 430–560 px height for the default screen at wide sizes. Use a purely decorative 10–16 px base. Switch its screen layout at 40rem of available container width rather than shrinking fixed desktop content. |
| Controls | Use 44×44 CSS px target areas, including visible tab row hits and native selects. Selected tabs combine dark fill/ink contrast, icon, and a visible underline or edge. Inactive tabs keep readable text, hover uses a sage fill, pressed uses `forest-hover`. Use existing focus color and 2 px outline with 2 px offset. Avoid focus-ring clipping. Preserve existing `TextLink` styling for resource links. |
| Motion | Default tab content changes immediately, with optional 140–180 ms opacity fade using `ease-out-strong` and no layout movement. Control hover 120–150 ms. Optional first chart emphasis uses a one-time opacity fade, leaving scales, legends, and layout stable. Turn off motion and smooth scrolling for reduced-motion users. |

### Iconography

| Use | Lucide icon |
|---|---|
| Feature navigation | `ChartNoAxesCombined` for Demand, `TrendingUp` for Forecasting, `CalendarDays` for Season, `ClipboardList` for Planning |
| Analytical details | `History` for recorded history, `UsersRound` for visitor distribution, `FlaskConical` for study evidence, `Info` for interpretation and unavailable intervals |
| Operations checklist | `Users` for staffing, `Hotel` for accommodation, `Package` for supplies, `Building2` for facilities, `ShieldCheck` for capacity checks, `CalendarDays` for seasonal preparation |
| Predictive methods | `BrainCircuit` beside an explicit description of the study’s predictive methods when that detail is shown |

Use 20–22 px icons in navigation, 18–20 px inside phone rows, 16–18 px for compact context, and stroke width 1.75–2. Pair icons with visible text. Mark duplicate SVG semantics `aria-hidden` and keep any icon-only control explicitly named. Use a 36–40 px navigation icon container inside the larger tab hit area.

## 7. Responsive layout and interaction

| Width | Layout contract |
|---|---|
| Below 40rem | Single column. Tabs use a 2×2 grid, falling to one column if longer labels or text zoom require it. Explanation and phone appear first in the panel. Laptop renders as full-width reflowing cards with a minimal frame and without the sidebar. Each chart has a responsive plot or equivalent compact listing. |
| 40rem to <64rem | Evidence strip fits up to three cells and wraps by available width. Feature navigation may use four tabs if full labels fit. Center the phone or place it alongside its explanation when both have room. Render the laptop beneath in its own row. |
| 64rem to <80rem | Keep a full-width laptop to protect axis and control legibility. Use an in-flow companion row or a paired stage only when both minimum widths fit. |
| 80rem and above | At a stage content width of at least 67rem, use a two-column device composition with laptop min 44rem, phone companion min 20rem, and gap min 1.5rem. Otherwise retain stacked layout. Reuse the 90rem site breakpoint for increased available spacing. |

Use one accessible tablist with four visible buttons and one stable panel ID per feature. Implement **manual activation** with Left/Right and Home/End moving focus in DOM order. Enter/Space or pointer activates. On a 2×2 layout the same linear arrow sequence applies, with wrapping. With a one-column fallback use the same orientation contract and keep button ordering consistent. The selected tab has `aria-selected`, its panel uses `aria-labelledby`, and the focused tab is the sole tab stop in the list. Tab from the tablist into the active panel. Keep focus on the selected control upon activation. Hide inactive panel wrappers and omit their expensive content. Avoid an exit animation that leaves the old view focusable.

Store `feature`, `observedMonth`, `forecastPeriod`, selected month by forecast period, and seasonal mode at the section entry point. Reuse the observed month across Demand and Planning with independent initial defaults until a visitor selects one. Keep forecast dates independent of planning dates. Period and month controls in either device update the same state. When visible in both devices, give them unique IDs and contextual labels. Switching feature preserves each control’s state without changing routes or browser history. A neutral month selection or chart legend interaction never changes the active feature.

Use view-size reservation on wide screens around the main plot and active device stage so selector changes preserve the control’s position. Allow natural height expansion for enlarged text, wrapping, detailed disclosures, or narrow layouts. For chart inspection, use pointer hover to preview a datum and a labeled native month selector for keyboard and touch. Display the same content in a reserved adjacent detail area. Escape clears temporary hover detail, and pointer exit clears it without discarding a committed selection. Avoid making every SVG marker a tab stop. Keep a normal-flow disclosure with a table at widths where it fits or a heading-and-value list for narrow widths. Keep any artwork-only chrome out of the accessibility tree.

## 8. Component architecture and file-level plan

Keep the home frame import and public section contract. Create a local directory at `src/mEGAy9iVHeaQqg6f48jaNo.frame/components/tourism-planning/`. In the table, paths beginning with `tourism-planning/` are relative to that exact home-frame components directory. Every path under the new directory is proposed. Keep all new types, copy, and renderers local to avoid changing shared consumers.

| File and component | Props and data | Interaction, accessibility, responsive behavior, reuse |
|---|---|---|
| `src/mEGAy9iVHeaQqg6f48jaNo.frame/components/ArrivalForecastShowcase.tsx` · section and stage | No props. Owns feature and control state, forwards typed callbacks and derives selected values through the local adapter. | Preserve `#arrivals`, labeled section, and heading order. Compose the stage through Tailwind grids, keep stable panel IDs with `useId`, and use Framer Motion reduced-motion detection if motion is implemented. |
| `tourism-planning/TourismPlanningIntro.tsx` · introduction | `{ titleId: string, observationCount: number, totalRecorded: number, familyCount: number }` | Uses the existing heading/lead/measure utilities, a responsive definition list, and semantic heading. No controls. |
| `tourism-planning/TourismFeatureNavigator.tsx` · tabs | `{ active: FeatureId, idPrefix: string, onSelect: (feature: FeatureId) => void }` | Uses the local feature labels and Lucide icons. Reuses existing active styling concepts and `cn`. Keep the shared `StepSelector` API for other home sections untouched. |
| `tourism-planning/DeviceFrames.tsx` · mobile and laptop frames | `MobileDashboardMockup` and `LaptopDashboardMockup` each accept `{ children: ReactNode }`. | Live DOM, natural height, no focusable outer frame or hidden screen content. Reference existing `PhoneMockup` silhouette and device shadow token. Reflow without transforms. |
| `tourism-planning/MobileDashboards.tsx` · four phone implementations | `VisitorDemandDashboard({ model, month })`, `ArrivalForecastDashboard({ model, period, month })`, `SeasonalIntelligenceDashboard({ model, seasonMode })`, `OperationalPlanningDashboard({ model, month, onMonthChange })`. Other controls are shared stage controls and can be placed alongside the phone. | Use the local plot and visible summaries. Adapt content and useful logic from existing `demand-phone` screens. No shared layout changes. Render the full six-item checklist in the companion/laptop, with three primary prompts on phone. |
| `tourism-planning/LaptopDashboard.tsx` · desktop views | `{ model: TourismModel, state: TourismState, onObservedMonthChange, onForecastPeriodChange, onForecastMonthChange, onSeasonModeChange }`, with callbacks typed to their corresponding fields. | Uses only the current feature panels, meaningful index links, scoped period controls and responsive cards. Render grouped totals or signed changes with the same adapter data. |
| `tourism-planning/TourismChart.tsx` · local analytical plots and chart detail | `{ title: string, description: string, points: readonly ChartRow[], series: readonly SeriesSpec[], kind: 'line' \| 'grouped' \| 'diverging', boundaryBefore?: string, selectedMonth?: string }`. Keep calendar markup in the seasonal panel. | Use responsive SVG with unique title/description IDs, and adjacent DOM legend and inspection detail. Reuse existing pure SVG primitives only when sizing and focus behavior satisfy this blueprint. Keep an axis/scale policy per plot kind, and local effects free of network access. |
| `tourism-planning/TourismResearchEvidence.tsx` · evidence and exact values | `{ model: TourismModel, state: TourismState }`. Use the displayed feature’s rows to drive the disclosure. | Reuse `TextLink` and the native `details` pattern. Keep accessible row labels and a readable stacked fallback. Render benchmark figures with units and protocol. |
| `tourism-planning/tourismPlanningModel.ts` · data, types and selectors | Imports `monthlyArrivals`, `arrivalSummary`, `yoyChange`, `demandLevel`, date/count formatting, `actuals`, `testResults`, and `costResults`. Adds only manuscript-traced projection data and showcase-authored prompts. | Pure transformations, chronological month keys, named model lookups, null preservation. Shared research files and publication UI stay read-only. |
| `tests/tourism-planning.test.mjs` · focused data regression | Import the local model using Node’s TypeScript stripping. Use explicit `.ts` imports on this testable dependency path, consistent with the existing tests and Vite support. | Verify values, null semantics, labels, bounds, model identification, and calendar/demand transitions. Use the existing research test alongside it. Browser checks use a focused preview harness or repository test tooling if present at implementation time. |

### Shared data contract

- `FeatureId = 'demand' | 'estimate' | 'season' | 'plan'`. `ForecastPeriod = 'test' | 'projection'`. `SeasonMode = 'yoy' | 'calendar'`. Use `YYYY-MM` strings as stable date keys with the existing UTC formatter.
- `TourismState` contains `feature`, `observedMonth: string | null` (null means use Jun 2026 for Demand and Sep 2025 for Planning), `forecastPeriod`, `forecastMonthByPeriod: Record<ForecastPeriod, string>`, and `seasonMode`. Initialize the record with Jun and Jul respectively.
- `ChartRow` holds `month: string`, `values: Readonly<Record<string, number | null>>`. `SeriesSpec` holds `id`, `label`, `style: 'recorded' | 'estimate' | 'baseline' | 'reference'`. Each row in a plot should define all shown series keys, using null where unavailable. Define test and projection series and boundaries as explicit period-view records. Keep context months outside the selectable target range.
- `TourismModel` exposes `summary`, `observations`, `benchmark`, `forecastViews`, `seasonRows`, and `getPlanningContext(month: string)`. Have `getPlanningContext` return the exact count or null, classification, and applicable prompts. The two device views consume the same selected evidence records. Keep site-specific copy and labels as view metadata alongside their feature IDs.
- Treat research files and shared charts as compatibility surfaces. Use a local renderer or thin adapter for new behavior if changing a shared component would alter the research page, destination showcase, or manual. Remove old tourism-only imports from the section as the replacement lands. Preserve existing files if they still have consumers.

## 9. Accessibility, performance and verification

### Accessibility requirements

- Meet applicable WCAG 2.2 AA criteria in the new section. Verify text contrast of at least 4.5:1 for ordinary text and 3:1 for qualifying large text, plus 3:1 for meaningful graphics and control boundaries when needed to identify them. Check the outlined focus against all surfaces. Preserve focus visibility and keep controls clear of sticky headers. Verify reflow at 320 CSS px and operation with 200% text resize and WCAG text-spacing overrides. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- Test meaningful order, label/role/value, keyboard operation, visible focus, and color-independent labels manually. Verify the correct tab and panel announcements in at least one desktop screen reader and VoiceOver on mobile or Safari. Use native select/change semantics. Add a polite status only when new results appear without equivalent focus or control feedback, and avoid repeated announcements from both devices.
- Use named SVG summaries and exact-value alternatives. Avoid moving page content under focus during chart inspection. If floating supplemental detail is used, make it dismissible, hoverable, and persistent while relevant. Keep reduced-motion mode readable immediately and ensure every touch task works without dragging or hover. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- Conformance review includes the homepage context, since section-only automated checks cannot establish a full-page conformance claim.

### Performance and test matrix

| Check | Target or assertion |
|---|---|
| Assets and execution | Zero new runtime dependencies, web fonts, bitmap assets, or data requests for the showcase. One active feature’s charts render at once. Keep SVG geometry and range filtering deterministic and prioritize legible tick counts over heavy responsive machinery. Use CSS container queries or existing breakpoint utilities. |
| Bundle and layout | Compare production build gzip output with the Phase 1 baseline. Proposed budget is ≤15 KiB incremental gzipped JavaScript for the showcase. Reserve chart boxes before first render. In controlled preview runs, target first-load CLS ≤0.1 and verify feature changes do not displace the tablist or reveal horizontal overflow. Keep user-opened disclosures in normal page flow. |
| Viewport matrix | Check 320, 390, 640, 768, 1024, 1280, 1440, and 1920 CSS px. Inspect all four features at 390 and 1440, both projection states at 320 and 768, and the laptop transition around 1024/1280. Check Chrome, Firefox, and Safari/WebKit where available. |
| Interaction | Pointer, touch, Arrow/Home/End, Enter/Space, Tab order and Escape work as specified. Both devices stay synchronized on forecast changes. A missing month clears count-driven classification and advice. Tab switches preserve selections and each active panel has only its own reachable controls. |
| Visual regression | Capture baseline and final images at 390 and 1440 px with the same viewport, fonts, and deterministic default state. Include base demand, forecast test, projection mode, seasonal calendar, planning missing month, and a keyboard focus state. Verify no content clipping, obscured labels, tooltips covering controls, or nested device scrolling. |
| Data QA | Assert 18 consecutive months with nine exact and nine null counts, totals and shares consistent with Table I, exact benchmark values by model identity, projection periods/endpoints, missing-value and zero distinctions, threshold boundaries, and signed YoY percentages. Verify ordinary forecast markup contains no MAE band or implied intervals. |
| Production and regression | Run `node --test tests/tourism-research.test.mjs tests/tourism-planning.test.mjs` after the planned test file exists and `npm run build`. Smoke-test the production preview at `/#arrivals` and both existing evidence/resource links. Compare unrelated homepage regions with the baseline. Run axe against the active section in all four views, with zero violations as the automated gate. |

## 10. Seven-phase implementation roadmap

### Phase 1 — Existing UI/UX audit and architecture

**Objective.** Establish a reproducible baseline, confirm source boundaries and localize changes.

- [ ] Capture 390 and 1440 px baselines for Demand and Forecasting, including the phone scroll region and existing tab transition. Record the build output, active homepage entry and both resource links.
- [ ] Confirm exact count coverage, benchmark rows, model selection terminology and the two projection series against the manuscript. Inventory live consumers of shared devices, charts and workflow controls.
- [ ] Record current viewport overflow, focus order, and numerical labels with their observed states.

**Files.** Read the home frame, `ArrivalForecastShowcase.tsx`, shared `demand-phone/`, `charts/`, `PhoneMockup.tsx`, tokens, research adapters, manuscript and `tests/tourism-research.test.mjs`.

**Deliverable and gate.** Baseline screenshots and a short audit record with measured viewport sizes, build result, exact coverage counts and verified research references. Existing research tests pass and any preexisting failures are recorded before implementation changes.

### Phase 2 — Design system and visual hierarchy

**Objective.** Establish the intro and a coherent reading order with section-local styling.

- [ ] Build `TourismPlanningIntro` with exact headline, evidence strip and content in DOM order. Establish stage surfaces, chart series styles and readable numeric hierarchy with existing tokens.
- [ ] Define `TourismState`, data contracts and model adapter. Add focused test assertions for data provenance, including named series and null counts.

**Files.** Modify `ArrivalForecastShowcase.tsx`. Create `tourism-planning/TourismPlanningIntro.tsx`, `tourism-planning/tourismPlanningModel.ts` and `tests/tourism-planning.test.mjs`.

**Deliverable and gate.** Intro leads at 390 and 1440 px. The three evidence highlights match the source. No global token changes. Model values and defaults pass the targeted tests.

### Phase 3 — Mobile dashboard redesign

**Objective.** Create four readable task-specific interfaces without internal scrolling.

- [ ] Implement the content-height handset and render all four phone variants using the common model and typed state.
- [ ] Build the demand trend and status, distinctly styled forecast windows, seasonal comparison/calendar, and condition-based operational prompts. Put expanded data in normal flow.
- [ ] Exercise unavailable months, min-width text wrapping, and visible labels before adding the laptop.

**Files.** Create `tourism-planning/DeviceFrames.tsx`, `tourism-planning/MobileDashboards.tsx` and `tourism-planning/TourismChart.tsx`. Update the entry and local model as needed.

**Deliverable and gate.** Four individually identifiable phones and no clipping or internal scrollbar at 320 and 390 CSS px. Core labels remain ≥13 px at default text size. Test view shows Jun ridge 7,610 and recorded 7,710. Projection mode has no error band or actuals after Jun.

### Phase 4 — Laptop analytics dashboard

**Objective.** Consolidate analytics into an organized conceptual desktop view.

- [ ] Implement laptop frame, analytical index, period controls, KPI row and the four analytical layouts.
- [ ] Add study limitations and source-backed metrics. Implement exact-value disclosure rows and preserve resource links.
- [ ] Verify chart boundaries, annual period labels and measured chart-label sizes.

**Files.** Create `tourism-planning/LaptopDashboard.tsx` and `tourism-planning/TourismResearchEvidence.tsx`. Extend local `DeviceFrames.tsx` and `TourismChart.tsx`.

**Deliverable and gate.** Laptop overview, forecast, season, and planning panels render from the same data as the phones. Concept label remains visible and all index links address visible targets.

### Phase 5 — Multi-device showcase and interactivity

**Objective.** Connect feature explanation, selected handset, and laptop analysis.

- [ ] Implement manual-activation tab semantics and one parent state owner. Connect month, forecast-period and seasonal controls, leaving control focus stable.
- [ ] Compose the laptop-led flagship stage with the active companion phone. Move evidence below controls in page flow. Remove superseded side cards, duplicate phone tabs and scroll regions from this showcase.
- [ ] Add a reduced-motion-safe fade only if the immediate content and focus behavior remain correct.

**Files.** Create `tourism-planning/TourismFeatureNavigator.tsx`. Modify `ArrivalForecastShowcase.tsx` and local device/evidence components.

**Deliverable and gate.** Four working feature selections, synchronized controls, deterministic initial values, persisted selections across tabs and no hidden focus targets. Feature activation never changes the URL or moves the tablist.

### Phase 6 — Responsive design, accessibility, and performance

**Objective.** Verify the feature can be used under constrained width, text enlargement, touch, and assistive technology.

- [ ] Implement frame simplification and the container-width switches. Reflow seasonal comparisons and data disclosures. Check the section against the responsive matrix.
- [ ] Verify chart detail with keyboard, pointer and touch. Check focus order, contrast, text spacing, screen reader output and reduced motion.
- [ ] Compare preview and build against budgets. Address duplicated markup, reserved-chart heights, and unnecessary rendering before final testing.

**Files.** Modify only the home-frame entry and local `tourism-planning/` components. Reference global tokens read-only.

**Deliverable and gate.** No page overflow, nested device scroll or obscured control at tested sizes. Zero axe violations in the four views, complementary manual accessibility evidence, and measured performance within the agreed baseline budget.

### Phase 7 — Testing, quality assurance, and final polish

**Objective.** Verify production behavior and trace all displayed data to its sources.

- [ ] Run the test and build commands in the verification matrix and check asset and runtime behavior in preview.
- [ ] Exercise deep link, keyboard and pointer navigation, missing months, period switching, links and reduced motion. Capture final comparison images at both agreed baseline viewports.
- [ ] Review the full diff for unrelated site changes, confirm no new dependencies, and record any environment-dependent verification that remains pending.

**Files.** `tests/tourism-planning.test.mjs`, `tests/tourism-research.test.mjs` and the scoped showcase implementation. Inspect the package and lockfile for unintended changes.

**Deliverable and gate.** Data tests and production build pass, all acceptance checks have recorded results, and the complete showcase remains inside the existing homepage entry and resource-link boundaries.

## 11. Final implementation checklist

- [ ] Exact introductory headline, purpose, proof points, and transition into the device stage.
- [ ] Four distinct handset dashboards and one comprehensive conceptual laptop, with all features reachable from a single navigation system.
- [ ] Coherent brand, readable metrics and labels, meaningful icons, and accessible legends.
- [ ] Labels distinguish historical observations, evaluation estimates, study projections, and authored guidance.
- [ ] Missing values stay unavailable, dates and benchmark numbers agree with source, and no uncertainty intervals are inferred.
- [ ] Device frames allow content to reflow. Text, focus rings and charts remain visible with no nested scrolling or page overflow.
- [ ] Verified keyboard, touch, screen-reader, contrast, text-resize and reduced-motion behavior.
- [ ] Build, regression tests, production-preview links and visual checks pass.
- [ ] Website changes are confined to the tourism showcase and its focused tests.
