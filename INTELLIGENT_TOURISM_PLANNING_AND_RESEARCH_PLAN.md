# Intelligent Tourism Planning & Research — Enhancement Plan

**Scope:** two parts of the MLAYA website.

1. **Home → "Plan ahead for changing visitor demand."** (`src/mEGAy9iVHeaQqg6f48jaNo.frame/components/ArrivalForecastShowcase.tsx`)
   Swap the flat, number-free schematic for an interactive **phone dashboard**. It should follow the same pattern as **"Find your next destination."** (`src/shared/components/features/DestinationShowcase.tsx`) and put **visitor-demand awareness** first.
2. **About → "Research-driven technology for tourism planning."** (`src/uK6h8RLHpdeGDTVz78J3Rw.frame/index.tsx`, `Research()`)
   Add the paper *Predictive Accuracy and Computational Cost of Statistical, Machine-Learning and Lightweight Deep-Learning Forecasters for Tourist Arrivals* (`Tourist_Arrivals_Experimentation_Reseach.pdf`) as a **Publishable Research Paper**, with charts redrawn from its tables.

---

## 0. Why we can now show real numbers

The site currently shows no figures until there is a verified result with a cited source. Two notices enforce this:

- *"Illustrative · not MLAYA data"* on the home chart
- *"Research results not yet published"* on the Research page

The paper is that cited source. It reports the official monthly Tandag City arrivals for Jan 2025 – Jun 2026 and every model's error. So we can now publish **real historical figures and research results**, provided each one carries its source line.

Three guardrails still apply:

| # | Guardrail | Why |
|---|-----------|-----|
| G1 | Do **not** say the app's live forecast is the ridge model (or any model from the paper) unless the team confirms it. | The paper compares 12 forecasting families. It does not document what runs in production. Research area D still says the app model "is not documented". |
| G2 | Every figure carries the caption *"Source: Rebosura et al. (2026), Tandag City monthly arrival record, Jan 2025 – Jun 2026."* | The paper's CC BY-NC-ND 4.0 license requires attribution. It also keeps the site honest. |
| G3 | The phone dashboard is a **coded rendition**, not a screenshot. Label it *"Dashboard concept built from research data — not a capture of the app."* Replace it with a real owner-screen capture when one is supplied. | Follows the same rule as the existing "Actual screenshot:" captions. |
| G4 | Show the paper's status as **"Accepted manuscript · ICMLDE 2026 / Procedia Computer Science"**. Switch to **"Published"** with a DOI only after the Elsevier volume and page numbers exist. The PDF still has `00 (2026) 000–000`. | Avoids a premature publication claim. |
| G5 | Call Jul–Dec 2026 values **"unobserved projections"**, never forecasts with known accuracy. | That is the paper's own wording (§III-H). |

---

## 1. Data layer (do this first)

### 1.1 New file: `src/shared/data/research/tandagArrivals.ts`

```ts
/** Source: Rebosura et al. (2026), Table I, Table V, Fig. 2. Official Tandag City monthly arrival record. */
export const ARRIVALS_SOURCE =
  'Source: Rebosura et al. (2026), Tandag City monthly tourist-arrival record, Jan 2025 – Jun 2026.'

export type MonthPoint = { month: string; total: number; exact: boolean }

// exact:true = value stated in the paper's text or tables.
// exact:false = read off Fig. 2 or derived from YoY %. REPLACE with the supplementary dataset CSV before release.
export const monthlyArrivals: MonthPoint[] = [
  { month: '2025-01', total: 6050, exact: false },
  { month: '2025-02', total: 6300, exact: false },
  { month: '2025-03', total: 7571, exact: false },
  { month: '2025-04', total: 5422, exact: true },  // record low
  { month: '2025-05', total: 7010, exact: false },
  { month: '2025-06', total: 7948, exact: false },
  { month: '2025-07', total: 7780, exact: false },
  { month: '2025-08', total: 8268, exact: true },
  { month: '2025-09', total: 8665, exact: true },  // record peak
  { month: '2025-10', total: 7870, exact: false },
  { month: '2025-11', total: 7070, exact: false },
  { month: '2025-12', total: 6760, exact: false },
  { month: '2026-01', total: 5630, exact: false },
  { month: '2026-02', total: 6061, exact: false },
  { month: '2026-03', total: 6208, exact: true },
  { month: '2026-04', total: 6415, exact: true },
  { month: '2026-05', total: 7641, exact: true },
  { month: '2026-06', total: 7710, exact: true },
]

export const arrivalSummary = {
  totalRecorded: 126_349, domestic: 125_972, foreign: 377, domesticShare: 99.7,
  total2025: 86_684, totalJanJun2026: 39_665,
  mean: 7019.4, sd: 957.5, cv: 13.6,
  peak: { month: '2025-09', total: 8665 }, low: { month: '2025-04', total: 5422 },
  foreignPerMonth: { mean: 20.9, min: 7, max: 32 },
}

/** Jan–Jun year-over-year change (%), from Fig. 2b. */
export const yoyChange = { Jan: -7, Feb: -4, Mar: -18, Apr: +18, May: +9, Jun: -3 }
```

> ⚠️ **Release blocker:** the paper names its supplementary dataset ("Data availability"). Load the 11 `exact:false` months from that CSV. The 2025 values above sum to 86,725, which is 41 more than the stated 86,684, so they are close but **not** publishable as exact.

### 1.2 New file: `src/shared/data/research/forecastPaper.ts`

This file holds the paper's metadata and the tables the charts need, typed and copied straight from the PDF:

- `paperMeta`: title, 7 authors with ORCID links, affiliation (CITE, NEMSU, Tandag City), venue (*5th International Conference on Machine Learning and Data Engineering, ICMLDE 2026 — Procedia Computer Science*), license `CC BY-NC-ND 4.0`, keywords, abstract, `status: 'accepted'`, `doi: null`, `pdf: '/research/tourist-arrivals-forecasting-2026.pdf'`.
- `testResults` (Table V): `{ model, apr, may, jun, mae, rmse, mape, mase, delta, fixedMae }` for all 12 models. Actuals are 6,415 / 7,641 / 7,710.
- `devResults` (Table IV): dev MAE, selection MAE and Δ% for all 12 models.
- `costResults` (Table VI): train ms, latency ms, size KiB, parameter count.
- `ablations` (Table VII): 13 rows.
- `researchAnswers` (Table VIII): RQ1–RQ3.
- `threats` (Table IX).

The **headline numbers** used across the site:

| Label | Value | Paper ref |
|---|---|---|
| Forecasting families benchmarked | **12** (29 configurations, 45 with components) | Abstract |
| Lowest test error | **Ridge + month encoding: MAE 275.2 · MAPE 3.74%** | Table V |
| Better than naïve | **45.0%** | Table V |
| Ridge training time | **3.6 ms** · 0.67 ms latency · 1.4 KiB | Table VI |
| Neural-ensemble cost vs ridge | **≈320–1,000×** | Abstract |
| Months of data | **18** (126,349 arrivals) | Table I |

---

## 2. Home section: "Plan ahead for changing visitor demand."

### 2.1 Layout (mirror of DestinationShowcase)

`DestinationShowcase` puts the phone on the **left** and the steps on the **right**. The arrivals section is the next feature block, so we **flip** it to keep the page's zig-zag rhythm: copy and steps on the left, phone and graphs on the right.

```
┌───────────────────────────── section#arrivals (bg-surface) ─────────────────────────────┐
│  INTELLIGENT TOURISM PLANNING                         ┌──────────────┐   ┌─────────────┐ │
│  Plan ahead for changing visitor demand.              │ ▂▂ 9:41   ▮▮ │   │ DEMAND PULSE│ │
│  lead copy (unchanged)                                │ Visitor      │   │ 7,710  ▲0.9%│ │
│                                                       │ demand       │   │ Jun 2026    │ │
│  ① Visitor-demand awareness  ◀ selected               │ ┌──────────┐ │   ├─────────────┤ │
│     See how arrivals rise and fall month by month.    │ │ KPI  KPI │ │   │ SEASON      │ │
│  ② Read the estimate                                  │ │ ~~~/\~~~ │ │   │ ▁▃▅█▆▃▁▂▃▅▆ │ │
│     Past records, the forecast boundary, the band.    │ │ ▁▃▅█▆▃▁  │ │   │ peak = Sep  │ │
│  ③ Compare the season                                 │ └──────────┘ │   ├─────────────┤ │
│     This year vs last year, month by month.           │ [Demand][Est]│   │ ACCURACY    │ │
│  ④ Plan operations                                    │ [Season][Plan│   │ 3.74% MAPE  │ │
│     Turn demand levels into staffing & supply cues.   └──────────────┘   └─────────────┘ │
│                                                        Dashboard concept built from       │
│  ── 6 planning-use chips (existing planningUses) ──    research data — not an app capture │
│  ⓘ estimate disclaimer (kept, unchanged)                                                 │
│  [Explore the Resort Owner Guide →]  [Read the research →]                               │
└──────────────────────────────────────────────────────────────────────────────────────────┘
```

- Grid: `lg:grid-cols-12`. Copy and steps take `lg:col-span-5`. The visual column takes `lg:col-span-7 lg:col-start-6` and holds the **phone** (≈ 58%) plus a **stack of three "pulse" cards** (≈ 42%) that float beside it.
- On mobile, the phone comes first and centres at `w-[62%] max-w-[290px]` (same as DestinationShowcase). The pulse cards become a horizontal scroll row below it.
- The step list reuses DestinationShowcase's `<ol>` / `aria-pressed` button pattern, border-left indicator and icon bubble. **Extract** that pattern into `src/shared/components/ui/StepSelector.tsx` so both sections share one implementation.
- Screen swap uses the same `AnimatePresence` slide (x: 8 → 0 → −8, 0.2 s) and respects `useReducedMotion`.
- Keep the four existing caption/`dl` facts (Area · Period · Last update · Uncertainty). Move them under the phone as small chips.

### 2.2 The four phone screens

Each screen is a React component rendered inside the existing `PhoneMockup` (1080 × 2460 aspect). Build them from DOM and inline SVG, not images, so the text stays crisp and accessible. They use shared parts: `PhoneStatusBar`, `PhoneAppBar` ("Arrivals · Tandag City") and `PhoneTabBar` (4 tabs that mirror the steps). The tabs are also clickable, which gives two ways to drive the same state.

#### Screen ① **Demand** (the default; this is the "Visitor-demand awareness" focus)

```
┌───────────────────────────┐
│ ← Visitor demand      ⋮   │
│ Tandag City · Monthly     │
│ ┌──────────┐┌──────────┐  │
│ │ Latest   ││ 2025     │  │
│ │ 7,710    ││ 86,684   │  │
│ │ Jun 2026 ││ arrivals │  │
│ └──────────┘└──────────┘  │
│ ┌──────────┐┌──────────┐  │
│ │ Peak     ││ Low      │  │
│ │ 8,665 Sep││ 5,422 Apr│  │
│ └──────────┘└──────────┘  │
│ Arrivals, Jan 25 – Jun 26 │
│ 9k ┤        ╭╮            │
│    │  ╭╮ ╭─╯ ╰╮       ╭─  │
│ 6k ┤─╯╰─╯     ╰──╮ ╭─╯   │
│    └┬────┬────┬───╰┬──┬─  │
│ ▓ above avg ░ below avg   │  ← bars under line, coloured vs mean 7,019
│ Domestic 99.7% · Foreign  │
│ 7–32 / month              │
│ [Demand][Estimate][Season][Plan]
└───────────────────────────┘
```

- **Chart A1:** 18-month line in `forest`, with a dashed mean reference line at 7,019 labelled "18-mo average". Peak and low points get labels.
- **Chart A2:** a "demand-level strip" under the x-axis, with one cell per month coloured by z-score: `< −0.5 SD` sand-soft = *quieter*; `±0.5 SD` stone = *typical*; `> +0.5 SD` sunset = *busier*. This is what makes the demand pattern readable at a glance.
- **Donut micro-chart:** domestic 99.7% vs foreign 0.3%.

#### Screen ② **Estimate** (how an arrival estimate reads, now with real research numbers)

```
┌───────────────────────────┐
│ ← Arrival estimate        │
│ Research test · Apr–Jun 26│
│        ┊ forecast boundary│
│ 8k     ┊        ●─ ─●     │  ● actual  ─ ─ estimate
│        ┊    ●─ ─ ○        │  ░ ±MAE band (±275)
│ 6k ─╮╭─┊─●              │
│     ╰╯ ┊                  │
│  Jan Feb Mar│Apr May Jun  │
│ ┌───────────────────────┐ │
│ │ Error  3.74% MAPE     │ │
│ │ 45% better than naïve │ │
│ └───────────────────────┘ │
│ Apr +3%  May −7%  Jun −1% │  ← per-month signed error chips
└───────────────────────────┘
```

- Data: actuals vs the lowest-error ridge test forecasts (6,584 / 7,085 / 7,610), with the naïve forecast as a faint grey dashed line.
- The band is ±MAE (275), and its tooltip says so. It is **not** a prediction interval; the paper reports none (Table IX "point forecasts only").
- Footnote: *"Research test of the lowest-error model. The model used in the app may differ."* (G1)

#### Screen ③ **Season**: this year vs last year

- **Chart C1:** grouped bars for Jan–Jun, 2025 (sand) vs 2026 (forest), with YoY labels above (−7, −4, −18, +18, +9, −3%). This reproduces Fig. 2b.
- **Insight card:** *"The season shifted: March fell 18% and April rose 18%. Jan–Jun total was 1.6% below 2025."*
- A quick filter chip switches between "Totals" and "Change %" (a diverging bar from 0).

#### Screen ④ **Plan**: from demand to operations

- **Chart D1:** a 12-month demand calendar heatmap (Jan–Dec 2025), using the same three levels as Screen ①.
- Below it, a **planning checklist** keyed to the selected month's level. It reuses `planningUses` icons: Staffing, Supply, Facility, Seasonal. For example, Sep (busier) → "Review staffing rosters · Increase supply orders · Check facility capacity".
- Label: *"Planning prompts written for this website; not generated by the app."* The checklist is editorial guidance, not an app feature.

### 2.3 "Pulse" cards beside the phone (desktop)

Three small cards, `rounded-[var(--radius-card)] border-stone bg-ivory`, each with one sparkline or number. They follow the selected step, so the card matching the active screen gets a `ring-forest`.

| Card | Content | Visual |
|---|---|---|
| **Demand pulse** | 7,710 · Jun 2026 · ▲ 0.9% vs May | 6-month sparkline |
| **Season shape** | Peak Sep · Trough Apr/Jan | 12-bar mini histogram with peak highlighted |
| **Research accuracy** | 3.74% MAPE · 12 models tested | link "How we know →" to `/about/research#paper` |

### 2.4 Copy changes

- Eyebrow and H2 stay the same.
- Add one line under the lead: *"Built on 18 months of official Tandag City arrival records — 126,349 visitors."*
- Steps (new `arrivalSteps` in `src/shared/data/home.ts`):
  1. **Visitor-demand awareness**: "See how arrivals rise and fall each month and where the current month sits against the average."
  2. **Read the estimate**: "Past records, the forecast boundary and how far estimates typically miss."
  3. **Compare the season**: "This year against last year, month by month."
  4. **Plan operations**: "Turn quieter, typical and busier months into staffing, supply and facility prompts."
- Keep the blue disclaimer callout **unchanged**.
- Add a second link: **"Read the research paper →"** pointing to `/about/research#paper`.

### 2.5 Accessibility and quality

- Every SVG chart gets `role="img"` plus `<title>`/`<desc>`, and a **"Data table"** toggle, the same as `ArrivalForecastChart.tsx`.
- Chart points are focusable (`tabIndex=0`) and show a tooltip on focus or hover.
- Demand levels use **colour plus a pattern or label** (e.g. a "▲ busier" text glyph), so meaning never depends on colour alone.
- Text inside the phone stays at least 11 px at the smallest phone width. If it can't fit, hide secondary labels below `sm` instead of shrinking them.
- Use tokens only (`--color-forest`, `--color-sunset`, `--color-sand`, `--color-stone-strong`); no new hex values. Check light-surface contrast for the sunset text (≥ 4.5:1 → use `text-sunset-text`).

### 2.6 New and changed files (Home)

```
src/shared/data/research/tandagArrivals.ts                 NEW
src/shared/data/home.ts                                    + arrivalSteps
src/shared/components/ui/StepSelector.tsx                  NEW (extracted from DestinationShowcase)
src/shared/components/features/DestinationShowcase.tsx     use StepSelector
src/shared/components/charts/Sparkline.tsx                 NEW
src/shared/components/charts/LineWithBand.tsx              NEW
src/shared/components/charts/GroupedBars.tsx               NEW
src/shared/components/charts/DemandStrip.tsx               NEW (strip + calendar heatmap)
src/shared/components/charts/ChartDataTable.tsx            NEW (shared table toggle)
src/shared/components/features/demand-phone/
    DemandScreen.tsx  EstimateScreen.tsx  SeasonScreen.tsx  PlanScreen.tsx
    PhoneChrome.tsx  (status bar, app bar, tab bar)
src/mEGAy9iVHeaQqg6f48jaNo.frame/components/ArrivalForecastShowcase.tsx   REWRITE
```

---

## 3. Research page: "Research-driven technology for tourism planning."

### 3.1 New page structure

```
PageHero (unchanged title + lead)
│
├─ §1  Research programme                     (existing MLAYA thesis title + areas A–E)
│      └─ area D text updated → links to §2
│
├─ §2  #paper  PUBLISHABLE RESEARCH PAPER     ◀ NEW, full-width band (bg-ivory)
│      ├─ Paper card: badge, title, authors, venue, license, [Download PDF] [Cite]
│      ├─ Key-findings stat row (4 tiles)
│      ├─ Abstract (collapsible)
│      ├─ Figures (tabbed or stacked):
│      │    F1  The data: 18 months of Tandag arrivals
│      │    F2  Leaderboard: test MAE by model vs naïve
│      │    F3  Actual vs predicted, Apr–Jun 2026
│      │    F4  Accuracy vs cost (error–latency scatter)
│      │    F5  Rank shift: selection → test (slope chart)
│      │    F6  What helped, what hurt (ablation bars)
│      ├─ Research questions answered (RQ1–RQ3 table)
│      ├─ Method at a glance (8-stage pipeline diagram)
│      └─ Limitations & future work
│
└─ §3  Aside: "Caching research results not yet published"   (EmptyState kept, re-scoped)
```

### 3.2 Paper card ("Publishable Research Paper")

```
┌────────────────────────────────────────────────────────────────────────────┐
│ 📄 PUBLISHABLE RESEARCH PAPER     [Accepted manuscript · ICMLDE 2026]      │
│                                                                            │
│ Predictive Accuracy and Computational Cost of Statistical,                 │
│ Machine-Learning and Lightweight Deep-Learning Forecasters                 │
│ for Tourist Arrivals                                                       │
│                                                                            │
│ C. E. C. T. Rebosura · S. A. Pacheco · E. M. Almorfe · A. M. Manlino ·     │
│ N. Z. G. Campos · B. Jaranta · B. S. Asis                                  │
│ College of Information Technology Education, NEMSU, Tandag City            │
│ Procedia Computer Science · 5th ICMLDE 2026 · CC BY-NC-ND 4.0              │
│                                                                            │
│ Keywords: tourism demand forecasting · small-sample forecasting ·          │
│ rolling-origin evaluation · RNNs · ridge regression · hybrid forecasting   │
│                                                                            │
│ [⬇ Download PDF (706 KB)]   [❝ Cite]   [ORCID links ▾]                     │
└────────────────────────────────────────────────────────────────────────────┘
```

- **Badge:** "Accepted manuscript" (sunset-soft). It becomes "Published · DOI" once a DOI exists (G4).
- **PDF:** copy the file **unmodified** to `public/research/tourist-arrivals-forecasting-2026.pdf`. ND licensing means no edits to the PDF.
- **Cite** opens a popover with APA and IEEE strings plus a "Copy" button.
- **Privacy:** show names and ORCID links only. Leave out the author e-mail list printed in the PDF footer, unless the authors agree to show it on the site.
- Add the paper to `src/shared/data/searchIndex.ts`, and include `ScholarlyArticle` JSON-LD in `usePageMeta` / `seo.ts`.

### 3.3 Key-findings stat row

| 12 | 3.74% | 45% | ≈1,000× |
|---|---|---|---|
| forecasting families benchmarked | MAPE of the lowest-error model (ridge + month encoding) | improvement over the naïve forecast | max. extra training cost of neural ensembles vs ridge, with no accuracy gain |

Each tile has a one-line footnote with its table reference (Table V, Table VI).

### 3.4 Figures (redrawn from the tables; no images of the PDF)

These are redrawn with the site's tokens so they're responsive and accessible, and each has a "Data table" toggle. Captions cite the figure or table they reproduce.

| # | Chart | Data | Encoding | Message |
|---|---|---|---|---|
| **F1** | Monthly arrivals | `monthlyArrivals` | Line (forest) plus foreign-arrival bars on a secondary axis; dev window (Sep 25–Mar 26) and test window (Apr–Jun 26) shaded | "One full year plus six months: too short for seasonal models." |
| **F2** | Test-MAE leaderboard | Table V | Horizontal bars sorted ascending, naïve reference line at 500.7; ridge in sunset, ETS (dev-selected) outlined, neural in sage, trees in stone | "Only ridge clearly beat naïve on the test window." |
| **F3** | Actual vs predicted | Table V Apr–Jun | Actual (thick ink) with Ridge, Naïve, ETS, LSTM; legend toggles; prequential/fixed-origin switch | Shows ETS lagging and ridge tracking the May rise. |
| **F4** | Accuracy vs cost | Tables V + VI | Scatter: x = latency (log), y = test MAE, size = model KiB; dashed Pareto frontier Naïve→Ridge | "Cheapest models were also the most accurate." |
| **F5** | Rank shift | Table IV vs V MAE ranks | Slope chart: selection rank → test rank; ETS (1→8) and Ridge (3→1) highlighted; Spearman ρ = 0.59 shown | "The development winner did not stay the winner." |
| **F6** | Ablations | Table VII | Diverging bars of Δ% (negative = helped, in forest; positive = hurt, in sunset) | "Differencing (−37.7%) and month encoding (−29.7%) helped; trends (+67.8%) hurt." |

Chart components live in `src/shared/components/charts/`, reusing the Home primitives plus `HBarChart`, `ScatterLog`, `SlopeChart` and `DivergingBars`.

### 3.5 Research questions answered

Render Table VIII as three cards:

- **RQ1:** Do ML/DL models beat naïve and classical models with 18 months of data? **Partly.** Ridge did; tree ensembles and all four neural nets did not.
- **RQ2:** Is model selection stable? **No.** ETS was selected but ranked 8th on test (ρ = 0.59).
- **RQ3:** What drives accuracy? **Structure, not complexity.** Differencing and calendar encoding helped; trends, depth and residual correction hurt; cost was unrelated to accuracy.

### 3.6 Method at a glance

An 8-step horizontal pipeline that reproduces Fig. 1. On mobile it wraps into a 2×4 grid:

```mermaid
flowchart LR
  A[1 · Data acquisition<br/>Jan 2025–Jun 2026] --> B[2 · Validation<br/>18 months, SHA-256]
  B --> C[3 · Causal features<br/>lags 1–3, month sin/cos]
  C --> D[4 · Model library<br/>12 families · 29 configs]
  D --> E[5 · Development<br/>7 expanding origins]
  E --> F[6 · Selection & freeze<br/>3 common origins]
  F --> G[7 · Final test<br/>Apr–Jun 2026 untouched]
  G --> H[8 · Reporting<br/>accuracy · ablation · cost]
```

Below it, the 18-month timeline strip shows which months were used for training only, as development targets and as final-test targets (Fig. 1 bottom, Fig. 3).

### 3.7 Changes to existing Research content

- **Area D, "Tourist arrival forecasting"** → *"A separate analytical capability for visitor-demand estimates. Our benchmark of twelve forecasting families on Tandag City's arrival record is published below. The model used inside the app is documented separately."* Link to `#paper`. (G1)
- **EmptyState** → retitle to *"Caching research results not yet published"*. The TTL and Random Forest cache work still has no published figures.
- Remove the line *"No public research documents have been approved for download yet."* and replace it with the PDF link.
- **About → Project development** paragraph: replace *"Dates, participant numbers and evaluation results have not been supplied"* with a scoped version that points to the paper for forecasting results.

### 3.8 Limitations & future work (shown openly)

- Bullets from Table IX, each with a risk chip (High / Moderate / Low): three test months; selection on three origins; one city and one period with no covariates; point forecasts only.
- Future work (§IV-H): 3–4 years of data, exogenous drivers (festivals, school calendars), probabilistic forecasts, pooling neighbouring municipalities.
- Recommended operating protocol (§IV-F): *"Refit naïve and ridge monthly; switch models only after beating naïve over ≥ 12 one-step origins."*

---

## 4. Delivery phases

| Phase | Work | Done when |
|---|---|---|
| **P0 – Data** | `tandagArrivals.ts`, `forecastPaper.ts`; load exact months from the supplementary CSV; copy the PDF into `public/research/` | All 18 months marked `exact:true`; totals match 86,684 / 39,665 / 126,349 in a unit check |
| **P1 – Chart primitives** | `charts/*` with data-table toggle, tooltip and keyboard focus | Each primitive renders in light theme, passes axe, and has a reduced-motion path |
| **P2 – Home phone dashboard** | `StepSelector` extraction, 4 phone screens, pulse cards, copy | Steps, tabs and pulse cards stay in sync; layout holds at 360 px / 768 px / 1280 px; DestinationShowcase unchanged visually |
| **P3 – Research paper band** | Paper card, stat row, F1–F6, RQ cards, pipeline, limitations | Every number traces to a paper table; every chart has a source caption |
| **P4 – Wiring** | search index, SEO JSON-LD, `routes.ts` status, cross-links Home ↔ Research | `/about/research#paper` deep-link scrolls correctly; Lighthouse a11y ≥ 95 |
| **P5 – Review** | Team sign-off on G1 (app model wording) and G4 (publication status); author consent for names and ORCIDs | Written approval recorded |

## 5. Open questions for the team

1. **Which model does the app actually run for arrival estimates?** If it is the ridge model from the paper, the phone's Estimate screen can say so and drop the G1 footnote.
2. Has the paper been **published**, and is there a **DOI**? Until it is, the badge stays "Accepted manuscript".
3. May the site show the **author list and ORCIDs**? The current Team page shows nothing until approval.
4. Can we get an **owner-dashboard screenshot** from the app? If so, Screen ② can become a real capture, like the destination section.
