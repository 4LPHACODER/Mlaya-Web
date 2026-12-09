# Enhancing UI & UX — MLAYA Website

**Status:** All 7 phases complete (2026-12-09). Still for the owner: the Phase 6 screen-reader pass (script included), real-device field measurement (Phase 7), and the open decisions listed under Phase 7. See [Implementation progress](#implementation-progress).
**Scope:** the public MLAYA website in this repository (`/home/alphacoder/Projects/Mlaya-Web`). The homepage opening experience is the priority.
**Grounding:** every file path below was inspected in the current codebase. Paths marked **NEW** do not exist yet.

---

## Implementation progress

### Decisions recorded (2026-12-09)

| # | Question | Decision |
|---|---|---|
| D1 | Browser testing | **Approved:** `@playwright/test` and `@axe-core/playwright` as dev-only dependencies |
| D2 | Explore features | **Keep** navigation to `/features`; enhance visuals and microinteractions only |
| D3 | Screenshots | **Approved:** self-host all nine MLAYA screenshots, optimised, proportions untouched |
| D4 | Map data | **Abstract** geospatial background: contours, radar, grid, atmospheric light, restrained particles, parallax. No real coastline. |

### Phase 1 — Website audit and design foundation ✅

**Completed tasks**

| Task | Result |
|---|---|
| Design tokens | Added to `src/shared/styles/tokens.css`: `--color-forest-night`, `--color-sand-glow`, `--color-surface-raised`, `--color-focus-on-dark`, `--color-sunset-soft` (fixes F1), `--shadow-lift`, `--shadow-stage`, `--text-hero`, `--ease-emphasized`, `--duration-*`, `--stagger`, and ambient animations `--animate-float / -radar-sweep / -radar-pulse / -contour-drift` with keyframes |
| Utilities | `eyebrow`, `focus-scope-dark` (switches the focus ring on dark surfaces), `paused-ambient`. Global `:focus-visible` now reads `var(--focus-ring-color, var(--color-focus))`, so it is unchanged unless a dark scope opts in. |
| Motion config | **NEW** `src/shared/config/motion.ts`: easings, durations, stagger, springs, depth ranges, `reveal`, `revealOpacity`, `heroTimeline` |
| Hooks | **NEW** `src/shared/hooks/useFinePointer.ts` (hover + fine-pointer media query via `useSyncExternalStore`); **NEW** `src/shared/hooks/usePauseOffscreen.ts` (IntersectionObserver + page visibility) |
| Contrast table | Computed (below); `sunset-soft` value chosen to pass |
| Browser testing | **NEW** `playwright.config.ts` (builds, then serves `vite preview` on :4173), `e2e/viewports.ts`, `e2e/home.spec.ts` (regression), `e2e/baseline.spec.ts` (screenshots + metrics). Playwright's Chromium **runs in this environment** (F5 resolved). |
| Scripts | `npm test` (node unit tests), `npm run test:e2e`, `npm run test:baseline`, `npm run test:all` |
| Baseline | `e2e/baseline/`: hero screenshots at all 10 viewports, full-page at 375 and 1440, `metrics.json` (6.1 MB total) |
| `.gitignore` | Playwright output folders |

**Technical decisions**

- Dev tools are pinned exactly (`@playwright/test` 1.65.2, `@axe-core/playwright` 4.14.1), matching the repository's pinning style. Runtime dependencies are unchanged.
- The CSS motion tokens and `motion.ts` hold the same values. Tailwind emits keyframes only where an `animate-*` utility is used, so unused ambient animation costs nothing.
- Focus on dark surfaces is opt-in through `focus-scope-dark`, because components that hard-code `focus-visible:outline-focus` must be migrated one by one (Phase 5/6).
- Adding `--color-sunset-soft` makes two existing, previously broken classes render as intended: the "Accepted manuscript" badge (`src/shared/components/research/ForecastPaper.tsx`) and the Busier cells in `src/shared/components/charts/DemandStrip.tsx`. This is the only visible change in Phase 1.

**Contrast results (WCAG 2.x ratio)**

| Pair | Ratio | Requirement | Result |
|---|---:|---|---|
| on-dark `#f4efdd` / forest-night `#10231b` | 14.27 | 4.5 | ✅ |
| on-dark-muted `#c2ccbf` / forest-night | 9.92 | 4.5 | ✅ |
| sand `#dba458` / forest-night | 7.40 | 4.5 | ✅ |
| sand / forest-dark `#203c30` | 5.41 | 4.5 | ✅ |
| focus `#c4610c` / surface `#fcfbf7` | 4.01 | 3 (focus) | ✅ |
| focus `#c4610c` / forest-dark | **2.89** | 3 (focus) | ❌ existing issue → use `--color-focus-on-dark` |
| focus-on-dark `#dba458` / forest-dark / forest-night | 5.41 / 7.40 | 3 | ✅ |
| on-dark-line `#3a5a4b` / forest-night | 2.15 | decorative only | ⚠️ not for meaningful boundaries |
| sunset-text `#a4500a` / sunset-soft `#fbe9d9` | 4.76 | 4.5 | ✅ (first candidate `#f8e1cc` = 4.46 rejected) |

**Test results**

| Check | Result |
|---|---|
| `npm test` (node unit tests) | 12 / 12 pass |
| `npm run test:e2e` (Chromium) | **20 / 20 pass**: no horizontal overflow at all 10 viewports; hero headline and both CTA destinations (`/download` with Android SVG, `/features` navigates); final state under reduced motion; axe 0 serious/critical violations in hero + capability strip; tourism-planning devices identical across 4 features at 6 widths; removed footer stays removed |
| `npm run test:baseline` | 10 / 10 captured |
| `npm run build` | Pass. JS 786.35 kB (227.34 kB gzip) **unchanged**; CSS 77.68 kB (14.51 kB gzip, +0.8 kB from tokens). Playwright/axe strings in bundle: **0** |

**Measured tourism-planning devices** (page coordinates; identical for all four features)

| Width | Laptop screen | Phone |
|---:|---|---|
| 1920 / 1440 | 813 × 508 | 250 × 542 |
| 1280 | 741 × 463 | 250 × 542 |
| 1024 | 878 × 549 | 280 × 607 |
| 768 | 643 × 402 | 280 × 607 |
| 375 | 295 × 184 | 280 × 607 |

**Baseline metrics** (lab, local `vite preview`, unthrottled Chromium, single run; *not* field Core Web Vitals)

| Viewport | LCP | LCP element | CLS |
|---|---:|---|---:|
| 2560 | 2716 ms | hero `img` | 0.0000 |
| 1920 | 1976 ms | hero `img` | 0.0001 |
| 1440 | **3284 ms** | hero `img` | 0.0000 |
| 1366 | 1740 ms | hero `img` | 0.0000 |
| 1280 | 1768 ms | hero `img` | 0.0005 |
| 1024 | 1452 ms | `h1#hero-title` | 0.0012 |
| 768 | 1792 ms | hero `img` | 0.0000 |
| 430 | 1344 ms | lead `p` | 0.0000 |
| 375 | 2724 ms | hero `img` | 0.0000 |
| 320 | 1424 ms | lead `p` | 0.0000 |

First-view bytes (all viewports): **≈ 2.19 MB from `cdn.magicpatterns.com`**, 235 KB local JS/CSS, 75 KB Google font files. The hero dashboard JPG alone is **838 KB** and the logo PNG **782 KB**. Values vary between runs because of the third-party network.

**New findings from Phase 1**

| # | Finding | Action |
|---|---|---|
| F6 | Hero LCP is dominated by an 838 KB third-party JPG; 1440 already exceeds 2.5 s unthrottled | Pull screenshot self-hosting/optimisation forward to Phase 2 (decision D3 allows it), since the 3-phone hero would otherwise triple the cost |
| F7 | The logo is a 782 KB PNG from the CDN, loaded in the header on every page | Optimise and self-host with the screenshots (WebP/AVIF + PNG fallback at display sizes) |
| F8 | Existing hero chips "Weather Radar" and "Last Update" **cover parts of the app screen** (precipitation card, map controls); see `e2e/baseline/hero-desktop-1440.png` | Phase 2/3 callouts sit outside the glass (§6.3) |
| F9 | The default focus colour is 2.89:1 on forest-dark (FinalCta, footer) | Apply `focus-scope-dark` to dark sections in Phase 5/6 |
| F10 | Cross-origin resources report 0 bytes to the Performance API | Baseline records bytes at the network layer instead |

**Commands to reproduce locally**

```bash
npm ci
npx playwright install chromium   # one-time browser download (~126 MB, outside the project)
npm test                          # unit/data tests
npm run test:e2e                  # regression suite (builds and serves automatically)
npm run test:baseline             # refresh e2e/baseline/ screenshots + metrics.json
npx playwright show-report        # open the HTML report
# Field-style Lighthouse (optional, any Chrome): npx lighthouse http://localhost:4173 --preset=desktop
```

### Phase 2 — Immersive hero redesign ✅

**Completed tasks**

| Task | Result |
|---|---|
| Self-hosted screenshots (D3, moved forward from Phase 7 per F6) | All nine downloaded from the CDN into `public/screens/`: optimised `<name>.jpg` (1080 × 2460 fallback) plus AVIF and WebP at 360, 540, 720 and 1080 px wide. Proportions are exact (every width is a 1080/2460 scale, `object-cover` in a 1080/2460 box), so nothing is stretched or cropped. 81 files, 3.2 MB on disk; a visitor downloads only the one size they need. |
| Privacy | The Settings capture showed an account email. The stored copy now has it painted over in white (same rectangle as the existing on-screen mask), so the address is not published in the repository. The on-screen mask is kept. |
| Self-hosted logo (F7) | `public/brand/mlaya-logo-512.webp` (33 KB) and `.jpg` fallback (44 KB), down from the 782 KB PNG; `Logo.tsx` renders `<picture>` |
| Responsive images | `ApplicationScreenshot` renders `<picture>` (AVIF → WebP → JPG) with a `sizes` prop. The default `sizes` was checked against every route: the largest screenshot on any page renders at 281 CSS px. The two lightboxes pass their own `sizes` (≈ 36vh). |
| Hero (`Hero.tsx` → composer) | **NEW** `hero/heroContent.ts`, `hero/GeospatialBackground.tsx`, `hero/HeroHeadline.tsx`, `hero/HeroActions.tsx`, `hero/ProductShowcase.tsx`, `hero/FeatureCallout.tsx` |
| Background (D4, static layers) | Forest-night atmosphere with three radial lights, a 64/256 px coordinate grid, two contour fields (sage and sand), graticule ticks (`125°45′E … 126°30′E`, `09°15′N … 08°45′N`, approximate and decorative), survey markers (≥ 1024 px only), grain, and a sand hairline at the lower edge. Layers fade out behind the copy through a mask. |
| Headline | Verbatim; four editorial lines from 1024 px, natural wrapping below; "intelligence." in sand; `--text-hero` now also scales with viewport height |
| Three-phone stage | Real screenshots: Outdoor Spots (left, −7°), Weather Dashboard (front, priority), Forecast Timeline (right, +7°). Front width `--pw` = min(column, viewport-height fit, 300 px); rear phones 0.8 × `--pw`, with rotation space reserved; radar range rings and a still sweep behind. Below 768 px only the front phone is shown, and the hidden rear images are never downloaded (lazy + hidden). |
| Callouts | One per phone, **beneath** it with a connector, never over a screen (fixes F8); they switch to compact text-only chips on narrow stages (container query) |
| CTAs | `Button` gains an opt-in `elevated` prop (1 px lift, `--shadow-lift`, press scale, `group`). The hero uses `inverse` + Android icon and `inverse-outline` + arrow that nudges on hover. Destinations unchanged (`/download`, `/features`, D2). |
| Focus on dark | `Button` focus colour now reads `var(--focus-ring-color, var(--color-focus))`; the hero sets `focus-scope-dark` (sand, 7.40:1) |
| Homepage image preload | `index.html` preloads the front screenshot (AVIF, same `srcset`/`sizes`) **only on `/`**, so it downloads while the JS loads |
| Tests | **NEW** `tests/hero-content.test.mjs` (4 tests); `e2e/home.spec.ts` gains 12 hero tests (unclipped phones and no callout overlap at all 10 viewports, self-hosted responsive sources, self-hosted logo) |

**Technical decisions and deviations from the blueprint text**

| Decision | Reason |
|---|---|
| Hero uses `container-site` (1280), not `container-wide` (1440) | The copy lines up with the header logo; the background still bleeds full width |
| Callouts are placed beneath each phone (not in the side gutters with long connectors) | With three phones there is no free gutter that avoids covering a screen. Interaction (detail, region highlight) still comes in Phase 3. |
| **LCP-safe motion rule:** headline, lead and front phone move with transforms only and never fade from transparent; small elements may fade | Measured: the opacity fade delayed LCP by ≈ 500 ms (Chrome reports a faded element's LCP at its first visible frame). With the rule, LCP equals first paint. Phase 3's word reveal will use masks, not opacity. |
| `heroTimeline.primaryDevice` 0.4 s → 0.1 s | Same reason |
| Priority screenshots skip the 200 ms fade-in | Same reason; non-priority screenshots keep it |
| Hero height cap 60rem → 75rem | Acceptance criterion 1 (85–100% of the viewport): now 88% at 2560 × 1440, 100% at 1920 × 1080 |
| Hero `overflow-x: clip` (not `hidden`) | Clips the background horizontally without trapping the stage vertically or breaking `position: sticky` |

**Test results**

| Check | Result |
|---|---|
| `npm test` | **16 / 16** pass (12 existing + 4 hero content) |
| `npm run test:e2e` | **32 / 32** pass: Phase 1 checks plus phones unclipped and callouts never over a screen at all 10 viewports (3 phones ≥ 768 px, 1 below), self-hosted AVIF/WebP sources, `fetchpriority="high"` on the front phone, logo self-hosted; axe 0 serious/critical; tourism-planning devices unchanged |
| `npm run build` | Pass. JS 229.37 kB gzip (+2.0 kB; budget +12 kB); CSS 15.68 kB gzip (+1.2 kB) |
| Hero fills the screen | 2560 × 1440: 88% · 1920 × 1080: 100% · 1440–1024: whole space below the header; the Download CTA is above the fold at every desktop/laptop size measured |

**Metrics: Phase 1 → Phase 2** (lab, local `vite preview`, unthrottled Chromium, single run). The `e2e/phase2/` folder holds the Phase 2 screenshots and `metrics.json`.

| Viewport | LCP P1 (ms) | LCP P2 (ms) | CLS P2 | CDN KB on first view | Local KB |
|---|---:|---:|---:|---:|---:|
| 2560 | 2716 | 1572 | 0.0037 | 2188 → 246 | 306 |
| 1920 | 1976 | 992 | 0.0087 | 2188 → 246 | 306 |
| 1440 | 3284* | 1056 | 0.0100 | 2188 → 246 | 306 |
| 1366 | 1740 | 804 | 0.0102 | 2188 → 246 | 306 |
| 1280 | 1768 | 788 | 0.0102 | 2188 → 246 | 306 |
| 1024 | 1452 | 776 | 0.0161 | 2188 → 246 | 306 |
| 768 | 1792 | 1116 | 0.0162 | 2188 → 246 | 306 |
| 430 | 1344 | 648 | 0 | 2188 → 246 | 297 |
| 375 | 2724* | 716 | 0.0128 | 2188 → 246 | 297 |
| 320 | 1424 | 600 | 0 | 2188 → 246 | 297 |

\* Phase 1's 1440 and 375 values are inflated: the script took the full-page screenshot before reading LCP, which made lower images LCP candidates. Fixed in Phase 2 (metrics are read first).

The front screenshot went from **838 KB (JPG) to 15–33 KB (AVIF)**; the logo from **782 KB to 33 KB**.

**New findings from Phase 2**

| # | Finding | Action |
|---|---|---|
| F11 | Every remaining layout shift (0.004–0.016) is the web-font swap: with Google Fonts blocked, CLS is 0.0000 | Phase 7 font work (self-host + metric-matched fallbacks); within budget meanwhile |
| F12 | First paint is 0.6–1.5 s locally, gated by the render-blocking Google Fonts `@import` and the single 229 KB JS bundle; LCP now equals first paint | Phase 7 (fonts, code splitting) is now the main LCP lever |
| F13 | 246 KB still comes from the CDN on first view: destination photos and manual spreads in `src/shared/config/assets.ts`, which are outside decision D3 | Ask before self-hosting them |
| F14 | Headless Chromium sometimes captures AVIF images before they have decoded (blank screen in the picture, while the page is correct) | Baseline waits for `img.decode()` on visible images |
| F15 | The light header sits over the dark hero | Planned: tone-aware header (§9, Phase 5); could move earlier |

### Phase 3 — Motion and interactive experience ✅

**Completed tasks**

| Task | Result |
|---|---|
| Entrance timeline | Eyebrow fades in and its rule draws; the six headline words rise from masks (80 ms stagger, transform only); lead and front phone rise without fading (LCP-safe); rear phones slide out from behind the front phone; CTAs and coverage note fade in; callouts fade in and their connectors draw. Settled by ≈ 1.6 s (tested at 2.0 s); everything is clickable from first paint. |
| Pointer depth (fine pointers only) | One pair of springs (`spring.soft`) driven by pointer position anywhere in the hero: phone stage tilts ±4°, front phone shifts ±6 px, rear phones 0.4×, contour layer shifts the opposite way (±16 / ±12 px), sand light follows the pointer. The hero's box is measured on enter, scroll and resize, never per move. |
| Idle and ambient motion | Phones float ±6 px (7 s, phase-offset); radar sweep (12 s) and range-ring pulse (4 s); contour layer drifts 48 s alternate; two particle groups rise and fall out of phase (18 s / 27 s). Transform and opacity only. |
| Scroll | The stage drifts up to 40 px as the hero leaves the viewport (`useScroll`); native scrolling, no pinning |
| Interactive callouts | Each is a toggle button (`aria-pressed`, `aria-describedby` → its detail line). Hover or focus previews; click / Enter / Space pins; Escape clears. The active phone's screenshot gets a sand outline around the exact area described (measured regions in `heroContent.ts`) and the rest of that screen dims slightly; other phones dim. Hovering a phone previews its callout. |
| Off-screen pause | `usePauseOffscreen` adds `paused-ambient` to the hero when it leaves the viewport or the tab is hidden: 0 hero animations running |
| Reduced motion | Final state: no word masks, no entrance, no loops, no tilt, no pointer light, no scroll drift (tested) |
| **Dark header on the homepage** (from Phase 5, as recommended) | `Header.tsx` sets `data-tone="dark"` while the hero is beneath it, on `/` only: forest-night background, on-dark nav text, logo on its plate, `inverse` Download button, sand focus ring. Same height in both tones. `NavigationDropdown` triggers follow via `group-data-[tone=dark]/header:` variants (no prop changes). |
| **Frame-budget guard** (new) | `src/shared/hooks/useFrameBudget.ts`: after the entrance it samples 30 frames; if the median frame exceeds 24 ms, the background loops, radar motion and pointer effects switch off for that page load (phones keep floating). `data-ambient="full|reduced"` on the hero records the outcome. |
| **Metric-matched fallback fonts** (pulled from Phase 7) | `tokens.css` gains `Plus Jakarta Sans Fallback` and `Inter Fallback` `@font-face` rules: local Arial / Liberation Sans / Helvetica with `size-adjust` and ascent/descent overrides measured in Chromium on the site's own copy, so the web-font swap no longer re-wraps lines (fixes F11) |
| Tests | 8 new browser tests: entrance settles, reduced-motion parity, pointer tilt, touch gets no pointer effects, frame-budget guard (verifies whichever mode the machine selects), callout keyboard/Escape and highlight-inside-screen, off-screen pause, header tone (homepage only, constant height). New `regression-gpu` project and `npm run test:e2e:gpu`. `npm run test:e2e` now runs only the regression project (it previously also re-captured the baseline). |

**Problems found during Phase 3 and how they were resolved**

| Problem (measured) | Cause | Resolution |
|---|---|---|
| CLS rose to 0.14 (768) and 0.19 (375) | Web-font swap re-wrapped the headline's per-word boxes and the figure caption; Chrome weighted the shift by the large radar rings' visual size | Metric-matched fallback fonts; caption width 56ch → 62ch with `text-balance` (it was one word from wrapping). Worst case with fonts forced 600 ms late: **≤ 0.0018** at every width. |
| Ambient loops ran at ≈ 12 fps in software-composited Chromium (60 fps with nothing animating) | Bisected: blend-mode grain over moving layers (largest), a mask over animated content, full-section particle layers | Grain uses normal blending; animated contours moved out of the masked group (a static gradient veil now fades them behind the copy); particle layers cover only the right 46%. Software: 83 → 33 ms/frame; the guard covers the rest. GPU-composited Chromium: **16.7 ms/frame with everything on**, guard keeps `full`. |
| Worst interaction 432–528 ms (software) | Layout read per pointer move; pointer effects kept compositing busy | Cached hero rect; guard also disables pointer effects. Software: 288 ms. GPU: **88 ms** (176 ms at 4× CPU slowdown). |

**Test results**

| Check | Result |
|---|---|
| `npm test` | 16 / 16 pass |
| `npm run test:e2e` (software compositing; guard selects `reduced`) | **40 / 40** pass |
| `npm run test:e2e:gpu` (GPU compositing; guard selects `full`) | **40 / 40** pass |
| axe (header + hero + capability strip) | 0 serious/critical violations |
| `npm run build` | Pass. JS 235.55 kB gzip (+6.2 kB vs Phase 2, **+8.2 kB vs Phase 1**; budget +12 kB); CSS 16.61 kB gzip |
| Long tasks after first paint (GPU, 1× CPU, entrance + 30 pointer moves + 4 callout clicks) | none during interaction; startup tasks come from the single bundle (Phase 7) |

**Metrics: Phase 2 → Phase 3** (lab, local preview, software compositing, single run; `e2e/phase3/`)

| Viewport | LCP P2 (ms) | LCP P3 (ms) | CLS P2 | CLS P3 |
|---|---:|---:|---:|---:|
| 2560 | 1572 | 1388 | 0.0037 | 0.0003 |
| 1920 | 992 | 984 | 0.0087 | 0.0006 |
| 1440 | 1056 | 892 | 0.0100 | 0.0017 |
| 1366 | 804 | 944 | 0.0102 | 0.0012 |
| 1280 | 788 | 924 | 0.0102 | 0.0013 |
| 1024 | 776 | 1188 | 0.0161 | 0.0011 |
| 768 | 1116 | 828 | 0.0162 | 0.0013 |
| 430 | 648 | 740 | 0 | 0.0006 |
| 375 | 716 | 848 | 0.0128 | 0.0009 |
| 320 | 600 | 712 | 0 | 0.0014 |

LCP still equals first paint (± run-to-run noise of ≈ 200 ms on this machine); first paint remains gated by the Google Fonts request and the 236 kB bundle (F12).

**Technical decisions**

- No new dependencies: Framer Motion (springs, `useScroll`, `AnimatePresence`), CSS keyframes and SVG only.
- **LCP-safe motion rule** kept: masks and transforms for the headline; no opacity fades on LCP candidates.
- Callout detail text stays visible at all times; interaction adds emphasis, never hides information.
- Pointer effects require `(hover: hover) and (pointer: fine)` **and** a mouse `pointerType`, and no reduced motion, **and** a passing frame budget.
- The guard decides once per page load and only switches decoration off, never content.

**New findings from Phase 3**

| # | Finding | Action |
|---|---|---|
| F16 | Software-composited browsers (no or blocklisted GPU) cannot run full-screen ambient layers smoothly | Guard in place; keep future ambient effects small in area and free of blend modes and masks |
| F17 | Fallback-font matching covers Arial-family fallbacks (Windows, macOS, Linux). Android uses Roboto, which was not available to measure here | Phase 7 self-hosted fonts with `font-display` tuning remove the swap entirely |
| F18 | The logo on its white plate in the dark header reads as a sticker | Brand rule forbids recolouring; consider an ivory plate (`bg-ivory`) in Phase 5 |

### Phase 4 — Feature and product storytelling ✅

**Completed tasks**

| Task | Result |
|---|---|
| Capability bar (`CapabilityStrip.tsx`) | `id="capabilities"` (the existing `#capabilities` link on another page now has a target). Four equal linked cards (`bg-surface-raised`, stone border, `radius-card`, `shadow-lift`) rise **48 px** over the hero's bottom edge. 40 px icon tile (`sage-soft` → `forest` on hover/focus), title, unchanged summary, "Explore →" affordance. Pointer-tracked border glow (`pointer-border` utility; fine pointers only), 2 px lift, arrow nudge. Links and copy unchanged. |
| Layout | One row from 80 rem (1280 px), 2 × 2 from 40 rem, one column below. **Deviation from §11.1:** four across at 64 rem made each card 262 px tall and cramped, so the row starts at 80 rem. Equal heights (`auto-rows-fr`) only from two columns; single-column cards keep their natural height. |
| Hero overlap allowance | Hero bottom padding +3 rem at every size, so the cards never cover the caption (tested at 7 widths) |
| `Reveal`, `RevealGroup`, `RevealItem` (**NEW** `src/shared/components/motion/Reveal.tsx`) | Once-only reveals via Framer `whileInView` (IntersectionObserver), margin `-10%` bottom. `lift` = opacity + 16 px rise; `fade` = opacity only. Groups stagger children 80 ms. Reduced motion renders plain elements with no hidden state. `data-reveal` + print CSS keep everything visible on paper. |
| Narrative (§11.2) | Section-level `Reveal` (in `index.tsx`, so shared sections are untouched on other pages): Product introduction, Weather, Destinations, Offline access, Audience, Gallery, Manual, FAQ, Final CTA. Header + staggered lists inside the three homepage-only list sections: Problem/solution rows, How-it-works steps, Benefits. **Tourism Planning: `fade` only.** Hero and capability bar: never revealed. |
| Research link (story beat 7) | Tourism Planning intro caption gains "Read the research paper" → `/about/research#paper` |
| Accessibility fix (pre-existing) | `DataFreshnessIndicator` "· Updated …" text was 4.37:1 (90 % opacity on `success-soft`); opacity removed → 5.34:1. Found by the new full-page axe check; the component's other use (a feature page) only gains contrast. |
| Tests | 15 new browser tests (see below). Baseline full-page captures now scroll through first so reveals have run. |

**Not done, by decision**

- WeatherShowcase phone parallax (±24 px, §11.2 beat 4): `WeatherShowcase` is shared with the weather feature page, and the constraint not to modify unrelated pages outweighs a decorative parallax. A homepage-only wrapper can add it later if wanted.

**Problems found during Phase 4 and how they were resolved**

| Problem (measured) | Cause | Resolution |
|---|---|---|
| Hero entrance test failed (last callout at opacity 0.98 at 2.0 s after load) | First paint moved **after** the load event (FCP 1.7–1.9 s, load ≈ 1.0 s): Google Fonts responses were slower today (CSS 340–900 ms, files at ≈ 1.6 s). The entrance itself takes 1.3 s from first paint. | Test now measures the 1.8 s budget from first paint, as the acceptance criterion states |
| Programmatic positions drifted by up to 16 px after `scrollTo` | Existing behaviour: the global header compacts 80 → 64 px after the first scroll and Chrome's scroll anchoring compensates; late images above the target do the same | Not a hijack. The test now spies on every programmatic scroll call and cancelled wheel event (0 after load) and checks that wheel input scrolls natively |
| Reveal tests flaky under 6–8 parallel workers | The test's scroll loop could pass a section before any frame rendered, so IntersectionObserver never saw it (a real user scrolling back up still reveals it) | The scroll helper waits for two rendered frames per step; end state polled. 74 consecutive passes under load after the fix; one unexplained failure in the 60-run stress set before it |
| Baseline LCP looked 0.5–1 s worse than Phase 3 | Same Google Fonts latency (LCP = first paint) | Interleaved A/B against a Phase 3 build (Phase 4 files reverted, bundle 235.55 kB verified): medians equal within noise at 1440/768/375 with fonts live and blocked; CLS identical |

**Test results**

| Check | Result |
|---|---|
| `npm test` | 16 / 16 pass |
| `npm run test:e2e` (software compositing) | **55 / 55** pass (also 108 / 108 over two repeats) |
| `npm run test:e2e:gpu` | **55 / 55** pass |
| New Phase 4 tests | Capability links + copy; overlap = 48 px, cards below all hero content, equal heights, column count (7 widths); border glow follows the pointer and clears; every section reveals once and stays visible after scrolling back; no programmatic scrolls or cancelled wheel events; Tourism Planning wrapper is `fade`, **no transform on any frame ancestor in any frame**, frame sizes identical before and after; reduced motion has no reveal wrappers; research link navigates to `#paper`; axe over the whole revealed `main` |
| axe (whole homepage after reveals) | 0 serious/critical violations (after the contrast fix) |
| `npm run build` | Pass. JS **236.27 kB** gzip (+0.72 kB vs Phase 3; **+8.9 kB vs Phase 1**, budget +12 kB); CSS 17.01 kB gzip |

**Metrics: Phase 4** (lab, software compositing, single run, live Google Fonts; `e2e/phase4/`)

| Viewport | LCP P3 (ms) | LCP P4 (ms) | CLS P3 | CLS P4 |
|---|---:|---:|---:|---:|
| 2560 | 1388 | 2412 | 0.0003 | 0.0003 |
| 1920 | 984 | 1692 | 0.0006 | 0.0006 |
| 1440 | 892 | 1384 | 0.0017 | 0.0017 |
| 1366 | 944 | 1480 | 0.0012 | 0.0011 |
| 1280 | 924 | 1576 | 0.0013 | 0.0012 |
| 1024 | 1188 | 1360 | 0.0011 | 0.0011 |
| 768 | 828 | 2036 | 0.0013 | 0.0013 |
| 430 | 740 | 1204 | 0.0006 | 0.0006 |
| 375 | 848 | 1044 | 0.0009 | 0.0009 |
| 320 | 712 | 1012 | 0.0014 | 0.0014 |

The LCP column differs because of network conditions, not code: the interleaved A/B (5–11 runs each) gave Phase 3 vs Phase 4 medians of 1380 / 1424 ms (1440), 1868 / 1976 ms (768) and 1124 / 1068 ms (375) with fonts live, and 1012 / 1040, 1332 / 940 (11 runs), 704 / 692 ms with fonts blocked. This is the strongest evidence yet for self-hosting fonts (F12, Phase 7).

**New findings from Phase 4**

| # | Finding | Action |
|---|---|---|
| F19 | First paint depends on Google Fonts latency: 0.7–1.0 s without it, up to 2.4 s with it on the same machine and build | Phase 7: self-host fonts (bring forward if wanted) |
| F20 | The header's compaction (80 → 64 px) on first scroll shifts content by 16 px, corrected by scroll anchoring | Phase 5: consider a fixed 64 px header height with only padding/logo scale changing, or accept |
| F21 | Shared feature sections (Weather, Destinations) can only take homepage-only motion through wrappers | Keep motion in wrappers or opt-in props |

### Phase 5 — Component and design consistency ✅

The tone-aware header was delivered early, in Phase 3. This phase finished the header, the navigation and the closing section, and audited cards and buttons.

**Completed tasks**

| Task | Result |
|---|---|
| Header compaction without layout shift (fixes F20) | `Header.tsx`: a sticky `data-header-slot` of constant height (81 px, or 65 px below `lg`) holds the header's place in the flow. The header sits absolutely at its top and still compacts 80 → 64 px, so the 16 px it gives up shows the content scrolling beneath. The slot is `pointer-events: none`, so that strip stays clickable. Before: content moved 16 px and Chrome's scroll anchoring corrected `scrollY`. Now: `main` does not move, `scrollY` holds exactly, and scroll CLS is under 0.001 on `/`, `/features`, `/docs/weather` and `/help/faq`. |
| Logo compaction | Now a `scale(0.857)` transform from the left edge, with a constant layout width. The width transition had moved the nav sideways (0.0017 CLS in GPU mode). |
| Ivory logo plate (fixes F18) | `Logo` gains `surface="ivory"`: the white ground is multiplied to ivory on an isolated ivory plate, the same technique `light` already uses on ivory sections, and the artwork is unchanged. It is used only in the dark homepage header. Footer, bookend and other pages keep the white plate. |
| Active indicator | `ActiveBar` slides and resizes from the previously active item (FLIP with the native Web Animations API, 300 ms, transform only); under reduced motion it only fades. It is sand on the dark header and sunset on the light one. **Deviation from §9:** Framer `layoutId` cannot work here, because every route remounts the page and the header with it, leaving no element to animate from. A module-level record of the last bar position does the same job at 0 kB (Framer's imperative `animate` cost 2.1 kB). |
| Dropdowns | The `.98 → 1` scale and 8 px offset were already present (`NavigationDropdown`), so the work was verified rather than rewritten. Keyboard behaviour is covered by tests. |
| FinalCta bookend | `GeospatialBackground` gains `variant="bookend"`: atmosphere, grid, contours, copy veil and grain, always still, with no particles, markers or graticule labels, and the hairline on the top edge. FinalCta uses it in place of its own contour field and gains `isolate` and `focus-scope-dark`. SVG pattern ids now come from `useId`, so the two backgrounds do not share ids. |
| Button consistency | FinalCta's buttons use `elevated`, like the hero's, replacing a one-off shadow class. Hover lifts 1 px. Links unchanged. |
| Card audit | Homepage cards already use the radius tokens (`radius-card` / `radius-panel` / `radius-control`). The remaining hard-coded radii are inside the Tourism Planning dashboard screens, which are preserved, so nothing was changed. |
| Tests | New `e2e/consistency.spec.ts` (19 tests, below) |

**Problems found during Phase 5 and how they were resolved**

| Problem | Cause | Resolution |
|---|---|---|
| Active bar `layoutId` impossible | Route changes remount the header | FLIP from a remembered rect (above) |
| +2.1 kB JS for the bar animation | Framer's imperative `animate()` pulls in its sequence engine | Native `element.animate()`. Phase cost: +0.42 kB. |
| Scroll CLS 0.0017 in GPU mode | Logo width transition moved the nav | Logo scales instead of resizing |
| Header-compaction tests flaky on `/` | The 200 ms height transition started up to 400 ms late during the hero entrance | Tests wait until the main thread is idle and poll the final height |

**Test results**

| Check | Result |
|---|---|
| `npm test` | 16 / 16 pass |
| `npm run test:e2e` (software compositing) | **74 / 74** pass (19 new; the new file also passed 57 / 57 over three repeats) |
| `npm run test:e2e:gpu` | **74 / 74** pass |
| New tests | No page movement when compacting (4 routes): slot height, `scrollY`, `main` position, CLS. Strip under the compact header is click-through. Ivory plate in the dark tone, none in the light tone. Correct active item on 6 routes (none on `/privacy`). Bar slides from the previous item and settles; fade only with reduced motion. Dropdown: ArrowDown opens and focuses the first item, arrows move, Escape closes and returns focus, scale-in settles. Mobile drawer: open, Escape, focus returns. Header height constant across 3 routes × 3 widths. Bookend: no loops, 2 patterns, no particles or labels, unique pattern ids, CTA hrefs unchanged, elevated hover. axe on the header (both tones) and the bookend. |
| axe | 0 serious/critical violations |
| `npm run build` | Pass. JS **236.69 kB** gzip (+0.42 kB vs Phase 4; **+9.3 kB vs Phase 1**, budget +12 kB). CSS 17.08 kB. |

**Metrics** (`e2e/phase5/`): CLS identical to Phase 4 at all 10 widths (worst 0.0018). Single-run LCP 1.3–3.1 s with live Google Fonts: the font stylesheet alone took 0.4–2.1 s on this run. With fonts blocked (3 runs each): 1012–1048 ms (1440), 808–912 ms (768) and 672–732 ms (375), matching Phase 4 (1040 / 940 / 692).

**New findings from Phase 5**

| # | Finding | Action |
|---|---|---|
| F22 | Google Fonts latency now varies 0.4–2.1 s between runs and dominates LCP | Phase 7 self-hosting is the highest-value remaining performance task |
| F23 | Footer and bookend logos keep the white plate; the header uses ivory | Deliberate: the bookend sits directly above the footer, so the two match. Revisit only if a single plate is wanted everywhere. |
### Phase 6 — Responsive design and accessibility ✅

Most of §14–§15 was built in Phases 1–5. This phase measured the **whole homepage** against them at 10 widths, under zoom, enlarged text, WCAG text spacing and forced colours, and fixed what failed.

**Audit results before fixes**

| Check | Result |
|---|---|
| Horizontal overflow, all 10 widths | none |
| axe, whole homepage after reveals, all impacts, all 10 widths | 0 violations |
| Browser zoom 200% / 400% (1280 px screen → 640 / 320 CSS px) | reflows, nothing clipped |
| Target size (WCAG 2.2 AA, 24 × 24) | all pass. Below the §14 44 px touch goal: header Download (40), three standalone text links (26), gallery chips and footer links (36). |
| Focus rings (every tab stop measured against the real surface) | **footer links 2.89:1 on every page**; **gallery chips and Weather tabs orange on dark green (2.9:1)**; capability-card ring partly over the card shadow |
| Forced colours (Windows High Contrast) | filled buttons (`inverse`, `primary`) lost their outline and read as plain links |
| WCAG 1.4.12 text spacing | resort-owner card clipped its button; the hero headline clipped at 320 px |
| 200% default font size (Chrome's font-size preference, which also moves `rem` breakpoints) | **hero copy cut off and the page scrolled sideways at 375 and 320 px**: `rem`-based minimum sizes (headline 88 px, eyebrow) and non-wrapping buttons. Same overflow from How-it-works and the Manual preview. |

**Fixes**

| Fix | Where | Effect at default settings |
|---|---|---|
| Headline, `display`, `h1`, `h2` and eyebrow sizes gain a `vw` cap equal to their own default size at 320 px | `tokens.css` | None (tested: computed sizes equal the old formulas at all 10 widths) |
| `overflow-wrap: anywhere` on the headline and the Manual link titles | `HeroHeadline.tsx`, `ManualPreview.tsx` | None: no word breaks at any default width (tested) |
| `Button` gains an opt-in `wrap` prop: the label may wrap and the height becomes a minimum | `Button.tsx` and the homepage's hero, Audience, How-it-works, Manual and bookend CTAs | None. A global change was tried first and **reverted**: it changed button sizes on `/download` and `/help`. |
| Header logo and menu button in px (logo artwork and a 44 px target need not grow with text); header gap `gap-4 lg:gap-6` | `Header.tsx` | None |
| How-it-works number badge and column in px (44 px) | `HowItWorks.tsx` | None |
| Sand focus rings on dark surfaces: gallery section, tourist card, Weather (through its homepage wrapper), **footer** | `GallerySection`, `AudienceSection`, `index.tsx`, `Footer.tsx` | Keyboard focus colour only. The footer change applies site-wide: it fixes an AA failure on every page. |
| Capability cards: focus ring drawn 4 px inside the card | `CapabilityStrip.tsx` | Keyboard focus only (4:1 on white) |
| Forced colours: every `Button` keeps a 1 px `ButtonText` border | `Button.tsx` (`forced-colors:` only) | None |
| 44 px touch targets: header Download on coarse pointers (`pointer-coarse:h-11`); "Learn more", "Learn about Offline Access" and "See all questions" get a 44 px tap area through padding plus negative margin | `Header.tsx`, three section files | None (layout box unchanged) |
| Product introduction facts: one column below `19.9rem` (only reached with enlarged text) | `ProductIntroduction.tsx` | None |

Proof that default rendering did not move: full-page height identical to Phase 5 (14 936 px at 1440, 22 208 px at 375), pixel diff at 375 = 0 changed pixels, and at 1440 the only changed pixels sit in the hero's front phone (idle float and radar sweep captured at a different moment).

**Test results**

| Check | Result |
|---|---|
| `npm test` | 16 / 16 |
| `npm run test:e2e` | **101 / 101** (27 new in `e2e/responsive-a11y.spec.ts`) |
| `npm run test:e2e:gpu` | **101 / 101** |
| New tests | axe with **all impacts** plus overflow at 10 widths; rear phones hidden below 768; headline never breaks a word; size caps leave default sizes unchanged (10 widths); reflow at 200% and 400% zoom; text spacing at 4 widths; 200% default font size at 1440 / 768 / 375 (13 regions checked for clipped text, page overflow only from the shared Destinations section); 24 px targets at 2 widths; 44 px touch targets on a touch device at 375 and 768; **every focus ring ≥ 3:1 against its surface**, all stops; forced-colours borders; heading, landmarks, figure caption, callout descriptions and skip link. |
| `npm run build` | JS **236.95 kB** gzip (+0.26 kB vs Phase 5; **+9.6 kB vs Phase 1**, budget +12 kB). CSS 17.39 kB. |
| Metrics (`e2e/phase6/`) | CLS equal to or below Phase 5 at all widths (worst 0.0017). LCP 0.78–1.08 s at 320–1920 (Google Fonts was fast on this run; see F22). |

A test fix: the Phase 5 header-stability test now waits for `document.fonts.ready`. Under full parallel load a late Google Fonts swap (headline words and caption, 0.0011) was landing inside its measurement window. The header itself contributed 0.0002.

**Screen-reader pass (to be run by the owner: needs a person at the machine)**

Orca on Fedora (`orca` from the Activities search, or Super+Alt+S), Firefox or Chrome, at `npm run preview`'s address:

1. Load `/`. Orca should announce the page title. Press **H**: it reads one level-1 heading, "Explore with confidence. Plan with intelligence." It should be one phrase, not six words.
2. Press **Tab** once: "Skip to content, link". **Enter** moves to the main region.
3. From the top, **Tab** through the header: Home (current page), Features, then "User Manual, button, collapsed". **Down Arrow** opens it and reads the first item, and **Escape** returns to the button.
4. Continue to the hero: "Download for Android", "Explore Features", then three "toggle button, not pressed" items (Outdoor Spots, Weather Radar, Forecast Timeline). Each should also read its description ("Activities and current conditions", and so on). **Space** should announce "pressed". **Escape** clears it.
5. The phone screenshots should be read by their alt text. Background, radar and device frames should be silent.
6. Press **D** (landmarks) or use Orca's landmark list (Insert+Ctrl+L or similar): banner, navigation "Primary", main, contentinfo.
7. In Tourism Planning: the feature tabs should read "tab, 1 of 4, selected", and arrow keys should move between them.
8. Narrow the window to about 400 px, open the menu button, and confirm the dialog "Site menu" traps focus and **Escape** closes it.

Report anything read twice, silent controls, or controls without state.

**Not fixed, by decision (new findings)**

| # | Finding | Proposed action |
|---|---|---|
| F24 | With a 200% default font size on phones (≤ 375 px), the shared **Destinations** section overflows sideways: its "Explore MLAYA Features" button cannot wrap | One-line change in the shared `DestinationShowcase.tsx` (add `wrap`). It also appears on the destinations feature page, so it waits for your approval. |
| F25 | The Tourism Planning **device screens** (laptop 16:10, phone 9:19.5) clip their text under 200% text, text spacing and narrow zoom: they are fixed-ratio simulated displays | Preserved by your constraint. Option: a "View as text" toggle that shows the same figures outside the frames. |
| F26 | The shared **Weather** tab row scrolls sideways, which clips the top and bottom of its focus rings | Add vertical padding inside the scroller in the shared component (affects the weather page) |
| F27 | Footer links and gallery chips are 36 px tall: they pass AA (24 px) but miss the §14 44 px touch goal | Both are shared components; enlarge on coarse pointers if approved |
| F28 | 320 px **and** 200% text: the tourist card's and bookend buttons' `rem` padding still cut a few words | Beyond WCAG AA (1.4.4 is met through zoom, 1.4.10 at 400% zoom passes); revisit only if needed |
### Phase 7 — Optimization and final QA ✅

**Tasks**

| Task | Implementation |
|---|---|
| Self-hosted fonts (F11, F12, F17, F19, F22) | The Google Fonts `@import` is gone. `public/fonts/` holds the same variable files Google served: Inter and Plus Jakarta Sans, Latin and Latin-extended, plus Inter Greek (used by the research formulas). 5 files, 222 KB, SIL Open Font License. `@font-face` rules in `tokens.css` keep Google's subsets and unicode ranges, so rendering is unchanged. `index.html` preloads the two Latin files (75 KB); the others download only where a page uses those characters (none on the homepage). |
| Route-level code splitting | `index.tsx` (prototype) lazy-loads every page except the homepage, one chunk each. Navigation runs in a React transition: the current page stays on screen until the next is ready, so there is never a blank flash. Chunks preload on intent (hover, focus or touch on a link), and 6 s after load during idle time; idle preloading is skipped under Save-Data or on 2G. The 6 s delay keeps preloading clear of the entrance and the hero's frame-rate check. Scrolling to `#section` waits for the page chunk (it sits inside the Suspense boundary). The generated `__mp-prototype-entry.tsx` is untouched. |
| Favicon | Browsers requested `/favicon.ico` (404, a console error) before the script set the icon. A static `<link rel="icon">` is now in `index.html`, and its MIME type is corrected to `image/jpeg` (the logo is a JPEG; `seo.ts` declared PNG). |

**Results**

| Measure | Phase 6 | Phase 7 |
|---|---|---|
| Homepage JS, gzip | 236.95 kB, one file | **≈ 161 kB**: entry 100.3 kB + shared 58.5 kB + 2 small, preloaded in parallel (**−32 %**; −29 % vs Phase 1) |
| Other pages | in the homepage bundle | 1.5–14.6 kB each, loaded on demand |
| Third-party requests on load | Google Fonts CSS + font files, CDN | CDN only (destination photos, F6) |
| Lab LCP (Playwright, no throttling, 10 widths) | 0.78–2.06 s | **0.40–0.89 s** |
| Lab CLS (10 widths) | 0.0002–0.0017 | **0 at every width**: the font-swap shift is gone |
| Lighthouse mobile (simulated slow 4G, 4× CPU), median of 3, interleaved A/B | score 64–79, FCP 3.52 s, LCP 4.36 s, TBT 335 ms | **score 83 / 83 / 83, FCP 2.07 s, LCP 3.57 s, TBT 268 ms**, CLS 0 |
| Lighthouse desktop, median of 3 | score 91–95, LCP 1.10 s | **score 98–100, LCP 0.73 s**, CLS 0 |
| Lighthouse accessibility / best practices / SEO | — | **100** / 96 (favicon 404, now fixed) / 92 (`robots.txt`, F31) |
| Interaction latency (worst of 12 scripted interactions, median of 3, GPU) | 1440: 312 ms (1×), 648 ms (4× CPU); 375: 280 / 600 ms | 1440: 320 / **344** ms; 375: **168 / 424** ms |
| Visual comparison with Phase 6 (12 screenshots) | — | Text and layout identical at every width; differences only inside the hero phone (idle float and radar sweep, captured at a different moment) |

Acceptance: home JS smaller than the baseline ✅; all 51 routes load from a direct visit ✅; CLS ≤ 0.1 ✅; LCP ≤ 2.5 s ✅ on desktop and in lab runs, **gap documented for Lighthouse's throttled mobile profile (3.57 s)**; INP ≤ 200 ms **not demonstrable in this environment** (F30).

**Test results**

| Check | Result |
|---|---|
| `npm test` | 16 / 16 |
| `npm run test:e2e` | **109 / 109** (8 new in `e2e/performance.spec.ts`) |
| `npm run test:e2e:gpu` | **109 / 109** |
| New tests | No Google Fonts requests, preloads present, all six weights render; extended subsets not loaded on the homepage; no failed requests (favicon); no page chunk before the page settles; hover preloads one chunk, idle preloads all 14; navigating on a slow connection never shows a blank page, and Back works; `/about/research#paper` scrolls to the paper from a direct visit and from the homepage link; all 51 routes render their own page (and an unknown path the 404) with no script errors |
| Test adjustments | Active-indicator test waits for the new page's header (pages now arrive a moment after the URL changes). Hero frame-budget test reports unexpected animations by name. |

**Not fixed, by decision (new findings)**

| # | Finding | Proposed action |
|---|---|---|
| F29 | Mobile LCP under Lighthouse's throttling is 3.57 s: the site renders on the client, so nothing paints until about 160 kB of JS has downloaded and run. framer-motion is 70 % of the shared chunk. | (a) Pre-render the homepage HTML at build time, so text paints before JS (largest gain; needs the generated entry to hydrate, a structural change). (b) framer-motion's `LazyMotion` + `m` components (about −20 kB gzip; touches every animated component, including other pages). |
| F30 | Interaction latency in this headless environment is dominated by paint time (2–50 ms of script, 100–400 ms waiting for a frame), the same slow compositor that puts the hero in its lighter mode. Real-device INP cannot be inferred from it. The largest script cost is the Tourism Planning tab switch (≈ 50 ms at 1× CPU; protected component). | Measure field INP on real phones after deployment (for example the `web-vitals` library or Chrome UX Report). |
| F31 | `/robots.txt` does not exist (the preview server answers with the app's HTML), which costs Lighthouse SEO 8 points | A deployment-level file, with the production domain for its `Sitemap:` line; add once the domain is known |
| F32 | Destination photos and manual images still come from `cdn.magicpatterns.com` (≈ 1.8 MB, F6) | Self-host if approved (open since Phase 2) |

**Process notes:** Lighthouse 12 ran through `npx` (not added to the project). The Phase 6 comparison build was made in a scratch copy with only the Phase 7 changes undone. Its bundle was byte-identical in size to Phase 6 (236.95 kB).

---

## 1. Executive summary

MLAYA's website is accurate, accessible and consistent, but its first screen reads as a careful document rather than a technology product. The opening is a light two-column hero with one phone, three static labels and a faint contour pattern. It does not yet communicate *weather intelligence, geography and data* in the first few seconds.

This blueprint makes three central proposals.

1. **A "night terrain" hero.** A near-full-viewport hero on deep forest green, with cream editorial type, a live-feeling geospatial background and a three-phone product stage built only from **real app screenshots**. The background combines contours, radar rings, a coordinate grid and a pointer-responsive light.
2. **One motion system.** Shared duration, easing and stagger tokens on the animation library already installed (Framer Motion 11.18). Add no new animation dependency, use no WebGL, and honour `prefers-reduced-motion` everywhere.
3. **A scroll narrative without scroll hijacking.** A capability bar that bridges the hero and the page, then once-only reveal animations along the existing section order. The improved *Intelligent Tourism Planning* devices stay exactly as they are.

Performance and honesty constraints are first-class:
- Self-hosted responsive screenshots and code splitting protect LCP. Today all 16 pages ship in one 227 KiB-gzip bundle.
- Callouts describe only what the screenshots show.
- No invented weather, tourism or geographic data.

---

## 2. Existing website audit

### 2.1 Stack and architecture (verified)

| Area | Finding | Evidence |
|---|---|---|
| Framework | React 18.3 + TypeScript 5.9, Vite 8.3 SPA | `package.json`, `vite.config.ts` |
| Entry / routing | Custom in-memory router; every page ("frame") is imported eagerly | `src/sDvR3AbcxX43d2bnRPoQrd.prototype/index.tsx`, `src/shared/router/Router.tsx` |
| Styling | Tailwind CSS 4.3 (`@tailwindcss/vite`), tokens in `@theme`, utilities `container-site`, `container-wide`, `section-y`, `measure` | `src/shared/styles/tokens.css` |
| Animation | `framer-motion` 11.18 (10 files). Scroll-triggered animation is used in only 1 place. | `grep framer-motion src` |
| Icons | `lucide-react` 0.577 plus a custom `AndroidIcon` (Lucide has no Android logo) | `src/shared/components/ui/AndroidIcon.tsx` |
| Fonts | Plus Jakarta Sans (display), Inter (body) loaded by a CSS `@import` from Google Fonts | `src/sDvR3AbcxX43d2bnRPoQrd.prototype/index.css` line 2 |
| Images | 9 app screenshots, 1080 × 2460 JPG, hosted on an external CDN (`cdn.magicpatterns.com`), with optional privacy masks | `src/shared/data/screenshots.ts` |
| Device frame | `PhoneMockup` locks the screen to 1080/2460 and is used by ~20 components | `src/shared/components/product/PhoneMockup.tsx` |
| Build output | `index.js` 786 kB (227 kB gzip), CSS 74 kB (13.7 kB gzip), single chunk; Vite warns about chunk size | `npm run build` |
| Tests | Node built-in test runner with 2 data suites (12 tests) | `tests/tourism-research.test.mjs`, `tests/tourism-planning.test.mjs` |
| Lint | No lint script is defined | `package.json` |
| Reduced motion | Global CSS rule shortens all animations and transitions to 0.01 ms | `tokens.css` `@media (prefers-reduced-motion)` |

### 2.2 Homepage composition (verified order, `src/mEGAy9iVHeaQqg6f48jaNo.frame/index.tsx`)

```mermaid
flowchart TD
  H[Header · sticky, global] --> A[Hero]
  A --> B[CapabilityStrip]
  B --> C[ProductIntroduction]
  C --> D[ProblemSolution]
  D --> E[WeatherShowcase]
  E --> F[DestinationShowcase]
  F --> G[ArrivalForecastShowcase · Intelligent Tourism Planning]
  G --> I[OfflineAccessSection]
  I --> J[AudienceSection]
  J --> K[HowItWorks]
  K --> L[GallerySection]
  L --> M[ApplicationBenefits]
  M --> N[ManualPreview]
  N --> O[FaqPreview]
  O --> P[FinalCta]
  P --> Q[Footer]
```

### 2.3 Current hero (`src/mEGAy9iVHeaQqg6f48jaNo.frame/components/Hero.tsx`)

- Light `bg-surface` section with grid `48fr / 52fr` inside `container-site` (content max 1280 px).
- Eyebrow "WEATHER INTELLIGENCE FOR TOURISM" and H1 "Explore with **confidence.** Plan with **intelligence.**" at the `text-display` size (`clamp(2.375rem … 4.5rem)`).
- Two CTAs. **Download for Android** already uses `AndroidIcon`. **Explore Features** goes to the `/features` route with a trailing arrow.
- One `PhoneMockup` with the real `screenshots.dashboard`, placed in an ivory panel with `ContourField` and a decorative `Shoreline`.
- Three absolutely positioned `Annotation` chips: Weather Radar, Last Update, Forecast Timeline. They are static `<span>`s with no relation to screen regions, not interactive, and the third is hidden on mobile.
- The entrance animation is 0.28 s fades with 40 ms offsets, close to imperceptible.

### 2.4 Header (`src/shared/components/navigation/Header.tsx`)

- Already sticky with `backdrop-blur-sm`. It compacts from 80 px to 64 px after 12 px of scroll.
- The active page shows an `ActiveBar`, and dropdowns use a Framer Motion fade (`NavigationDropdown.tsx`).
- A "Download App" CTA with the Android icon, and a mobile drawer (`MobileNavigation.tsx`).
- It is global, so any change affects every page.

### 2.5 Capability strip (`CapabilityStrip.tsx`)

Four linked items (Weather Intelligence, Destination Discovery, Arrival Forecasting, Offline Access) built from `capabilities` in `src/shared/data/home.ts`. They are separated by dividers, with an ivory hover only.

### 2.6 Preserved recent work

- `ArrivalForecastShowcase.tsx` and `tourism-planning/*`: 16:10 laptop, 9:19.5 phone, stable frames, four features, no evidence footer.
- `FinalCta.tsx`: full phone, Android CTA.

### 2.7 Incidental findings

| # | Finding | Impact |
|---|---|---|
| F1 | `bg-sunset-soft` is used in `src/shared/components/charts/DemandStrip.tsx` but no `--color-sunset-soft` token exists, so the class produces nothing | Silent styling gap (research page). Fix in Phase 1 by adding the token. |
| F2 | Google Fonts arrive through a CSS `@import`: HTML → JS → CSS → font CSS → fonts | Late text paint, which directly affects LCP (the hero H1 is the likely LCP element) |
| F3 | Screenshots come from a third-party CDN as full-size 1080 × 2460 JPGs with no `srcset` | A 3-phone hero would triple image bytes. It depends on an external host. |
| F4 | All 16 frames are imported up front | The homepage pays for every page's JavaScript |
| F5 | No browser automation existed, and headless Brave/Firefox hang in this environment | **Resolved in Phase 1:** Playwright's bundled Chromium runs here |

---

## 3. Design problem identification

Each suspected weakness from the brief is checked against the code.

| Suspected weakness | Verdict | Evidence |
|---|---|---|
| Conventional two-column hero | **Confirmed** | `lg:grid-cols-[48fr_52fr]`, text left and panel right |
| Excessive unused horizontal space | **Partly.** At 1920 px the content is capped at 1280 px, leaving about 320 px of plain surface on each side. | `container-site` max width |
| Static product presentation | **Confirmed** | One phone, one 0.3 s fade, no depth or interaction |
| Limited storytelling | **Confirmed** | Annotations are labels without connection to screen regions |
| Insufficient depth and layering | **Confirmed** | A single flat ivory panel and a flat contour SVG |
| Limited motion and microinteractions | **Confirmed** | Short fades only. Buttons change colour without elevation or press feedback (`Button.tsx`). |
| No immersive first impression | **Confirmed** | Light surface, no atmosphere, the headline is the same weight as the rest of the page |
| Geospatial identity under-used | **Confirmed** | Static `ContourField` and decorative `Shoreline` only |
| Technology under-emphasised | **Confirmed** | Nothing visual signals data, forecasting or radar |
| Indicators decorative, not interactive | **Confirmed** | `Annotation` renders `<span>` with no focus or hover |
| Hero CTA uses a generic arrow | **Not an issue.** The hero, header, drawer and FinalCta already use `AndroidIcon`. | `Hero.tsx`, `Header.tsx`, `MobileNavigation.tsx`, `FinalCta.tsx` |

---

## 4. Target visual direction — "Night Terrain"

An original identity: **the view of Tandag's coast from a weather instrument at dusk.** It brings together deep forest greens, cream text, a warm sand "signal" colour, and cartographic line work that moves slowly like weather.

| Principle | Expression in MLAYA | Quality reference (not copied) |
|---|---|---|
| Product as hero | Real screenshots, large and lit, with depth | Apple-style product storytelling |
| Precise, quiet UI | Hairline borders, tight type, restrained motion | Linear-like refinement |
| Geospatial credibility | Contours, coordinate ticks, radar sweep | Mapbox-like cartographic language |
| Warm exploration | Cream and sand on forest; destination imagery | Airbnb-like warmth |
| Purposeful motion | Staggered reveals, small parallax, spring physics | Framer-like interaction |

**Explicitly avoided:** purple/blue SaaS gradients, glass cards everywhere, neon glows, floating 3D blobs, scroll hijacking, fake dashboards in hero phones.

Mood keywords for review: *instrumented · coastal · calm · precise · warm*.

---

## 5. Advanced hero section redesign

### 5.1 Composition

| Property | Specification |
|---|---|
| Height | `min-height: min(calc(100svh - var(--header-h)), 60rem)`, with a floor of `40rem` on desktop. On mobile the height is natural (no forced full screen), so CTAs are never pushed below the fold. |
| Width | Hero uses the existing `container-wide` (max **1440 px**, gutters `clamp(1rem, 3vw, 3rem)`). The rest of the page keeps `container-site`. The background bleeds full-width. |
| Surface | `--color-forest-night` (new, §12) with layered background (§7) |
| Grid ≥ 80rem | 12 columns. Copy in columns 1–6, product stage in columns 6–12 (one column of deliberate overlap with the stage's ambient light, never with text). |
| Vertical rhythm | Eyebrow → 20 px → H1 → 24 px → lead → 36 px → CTAs → 28 px → coverage line. The capability bar overlaps the hero bottom by 48 px (§11.1). |

```text
┌──────────────────────────── 1440 container (bg bleeds full width) ─────────────────────────┐
│  ◦ 9°04′N  · · · · · · · · contour + grid + radar rings (ambient) · · · · · · · · · · · · · │
│                                                       ╭────╮                                │
│  WEATHER INTELLIGENCE FOR TOURISM                ╭───╮│ P1 │╭───╮   ◉ Weather Radar ──┐    │
│                                                  │P2 ││    ││P3 │                     │    │
│  Explore with                                    │   ││dash││   │   ◉ Last Update ───┤    │
│  confidence.                                     │spt││ -  ││tml│                     │    │
│  Plan with                                       ╰───╯│board│╰───╯  ◉ Forecast Timeline┘    │
│  intelligence.                                        ╰────╯                                │
│                                                                                             │
│  Lead paragraph (≤ 60ch)                                                                     │
│  [▣ Download for Android]  [Explore features →]                                              │
│  ⌖ Designed for tourists and resort owners in Tandag City, Surigao del Sur.                 │
├──────────────┬──────────────┬──────────────┬──────────────────────────────────── capability bar overlaps ─┤
```

### 5.2 Typography

```css
/* NEW token in tokens.css */
--text-hero: clamp(2.75rem, 1.2rem + 5.2vw, 6.25rem);
--text-hero--line-height: 0.98;
--text-hero--letter-spacing: -0.035em;
--text-hero--font-weight: 700;
```

- The headline is preserved verbatim. It sits on four editorial lines at ≥ 64rem ("Explore with / confidence. / Plan with / intelligence.") and two lines on mobile, using `text-wrap: balance`.
- Weight contrast: the connective words ("Explore with", "Plan with") use weight 500 in `--color-on-dark-muted`. The key words use weight 700 in `--color-on-dark`, with **"intelligence."** in `--color-sand`. This is the single brand-colour emphasis.
- The eyebrow uses Inter 600, 0.8125rem, tracking 0.14em, `--color-sand`, with a 24 px hairline before it.
- The lead is `text-lead` in `--color-on-dark-muted`, `max-width: 58ch`.

### 5.3 CTA group

See §10. The primary CTA is **Download for Android** (existing `/download` route, unchanged APK logic in `src/shared/config/releases.ts`). The secondary CTA is **Explore features**.

### 5.4 Cinematic entrance (≈ 1.4 s total, content usable from first paint)

| t (ms) | Element | Motion | Duration |
|---:|---|---|---:|
| 0 | Header | opacity 0→1, y −8→0 | 400 |
| 0 | Background | gradient and contours fade 0→1; radar ring starts its first pulse | 700 |
| 60 | Eyebrow | opacity, y 8→0 | 400 |
| 120–440 | Headline | **word** reveal: each word clips up from `translateY(0.35em)` with opacity; stagger 80 ms | 520 each |
| 520 | Lead | opacity, y 8→0 | 450 |
| 620 | CTAs | opacity, y 8→0, stagger 80 ms | 400 |
| 400 | Primary phone | opacity, y 32→0, `rotateX 8°→0` with perspective 1200 px | 700 |
| 520 / 600 | Secondary / supporting phones | same, smaller travel, from behind | 650 |
| 900–1140 | Callouts | fade + 6 px slide, connector line draws (`pathLength 0→1`), stagger 120 ms | 450 |

Rules:
- No loading screen.
- The H1 starts its reveal at ≤ 120 ms so the LCP candidate is painted immediately.
- Buttons are clickable during their fade, because opacity does not block pointer events.
- With reduced motion, everything renders in its final state with no transforms.

---

## 6. Multi-device product showcase

### 6.1 Devices and real content

| Device | Screenshot (existing) | Role | Size at 1440 |
|---|---|---|---|
| Primary (front, centre) | `screenshots.dashboard`: Weather Dashboard (radar, precipitation, temperature, last update) | Weather intelligence | 300 px wide (≈ 683 px tall) |
| Secondary (rear left, −7°) | `screenshots.spots`: Outdoor Spots | Destination discovery | 240 px |
| Supporting (rear right, +7°) | `screenshots.timeline`: Forecast Timeline | Forecasting | 240 px |

- All three use the existing `PhoneMockup` and `ApplicationScreenshot`, so aspect ratio, masks, skeleton and error states are preserved.
- No interface is invented. If a future frame shows a concept, its caption must say "Concept".
- **Clipping guard:** the stage container has `overflow: visible`, and enough padding is reserved for the rotated rear phones. The hero section clips only the decorative background layer (`overflow-x: clip` on the background wrapper, never on the stage).
- **Depth:**
  - The rear phones sit at `scale(.92)` with `filter: brightness(.92)` and no blur, so they stay readable.
  - Shadows use `--shadow-device` plus a long ambient shadow tinted forest-night.
  - The front phone gets a faint sand rim light (`box-shadow: 0 0 0 1px rgb(219 164 88 / .25)`).

### 6.2 Interactive motion

| Effect | Range | Implementation | Disabled when |
|---|---|---|---|
| Idle float | ±6 px over 7 s, phase-offset per phone | CSS `@keyframes float` on transform only | reduced motion |
| Pointer tilt (stage) | ±4° rotateX/Y, front phone ±6 px translate | Framer `useMotionValue` + `useSpring({stiffness:120, damping:20})` from `pointermove` on the stage, throttled through rAF | `(pointer: coarse)`, reduced motion |
| Depth parallax | Rear phones move 0.4×, background 0.15× of front | same motion values, different multipliers | as above |
| Scroll parallax | Stage drifts up to −40 px as the hero leaves | `useScroll({ target: heroRef })` + `useTransform` | reduced motion |

```tsx
// hero/ProductShowcase.tsx (NEW) — representative
const x = useMotionValue(0), y = useMotionValue(0)
const rx = useSpring(useTransform(y, [-0.5, 0.5], [4, -4]), spring.soft)
const ry = useSpring(useTransform(x, [-0.5, 0.5], [-4, 4]), spring.soft)
const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)')
<motion.div
  onPointerMove={finePointer && !reduce ? (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.left) / r.width - 0.5); y.set((e.clientY - r.top) / r.height - 0.5)
  } : undefined}
  onPointerLeave={() => { x.set(0); y.set(0) }}
  style={{ rotateX: rx, rotateY: ry, transformPerspective: 1200 }}
/>
```

### 6.3 Interactive feature callouts

| Callout | Anchors to (screen region of `dashboard`) | Detail text (true to screenshot) |
|---|---|---|
| Weather Radar | the radar card near the top (≈ 12–24% of screen height) | "Precipitation and temperature layers on a live map." |
| Last Update | the "Last Update / Forecast Time" row (≈ 24–30%) | "Every reading shows when it was fetched." |
| Forecast Timeline | the supporting phone (timeline screen) | "Step through forecast times." |

- **Markup:** each callout is a `<button type="button" aria-describedby>` with an icon tile, a label and a detail line that expands on hover or focus. Activating it highlights the anchored region with a 2 px sand ring overlay on the phone (`pointer-events: none`). Escape clears it.
- **Connector:** an SVG path from the chip to the anchor, drawn with `pathLength` on entrance. Positions are computed in percentages of the phone box, so they scale with the device.
- **Surface:** a compact translucent chip (`bg-forest-ink/70`, 1 px `on-dark-line` border, `backdrop-filter: blur(8px)` **only here**).
- **Placement:** chips sit in the gutter outside the phone glass, so they never cover screen content.
- **Mobile:** chips become a 3-item list below the phones (same buttons, no connectors).

### 6.4 Screenshot quality and delivery

- Keep `object-cover` inside the locked 1080/2460 screen, so there is no stretching.
- **Self-host** the 3 hero screenshots (and later all 9) under `public/screens/` as AVIF + WebP at 360, 540 and 720 px widths, plus the JPG fallback. Extend `Screenshot` with an optional `sources` field; `ApplicationScreenshot` renders `<picture>` with `sizes`. This needs your approval to download the files from the current CDN.
- Primary phone: `priority` (eager, `fetchpriority="high"`). Rear phones: eager, default priority. All other screenshots stay lazy.
- No dark overlays or blur on screen content.

---

## 7. Geospatial background design

Layers, back to front (all `aria-hidden`, `pointer-events: none`):

| # | Layer | Technique | Motion | Cost |
|---|---|---|---|---|
| 1 | Atmosphere | Two radial gradients (forest → forest-night, faint sand haze top-right) | static | CSS only |
| 2 | Coordinate grid | 64 px SVG pattern of hairlines at 6% opacity, with edge ticks labelled `9°N` / `126°E` | static | one `<pattern>` |
| 3 | Contours | Existing `ContourField` paths, extended with an `animated` prop: `stroke-dashoffset` drift on 2 alternate lines | 40–60 s linear loop | SVG + CSS |
| 4 | Radar rings | 3 concentric circles centred behind the primary phone, with a 1 px sweep wedge (conic gradient) | sweep 1 turn per 12 s; ring pulse every 4 s | CSS transform/opacity |
| 5 | Markers | 3–5 small sand dots with pulse rings, placed on the contour lines | staggered 3 s pulse | CSS |
| 6 | Pointer light | 600 px radial sand glow at 8% that follows the pointer | CSS custom properties `--mx/--my` set in rAF | fine pointers only |
| 7 | Noise | 2% monochrome noise (inline SVG `feTurbulence`, rendered once) | static | low |

Honesty rules:
- The grid's `9°N / 126°E` ticks are approximate *decoration* labels for Tandag's region. They are stated as approximate in a code comment and are not shown as data.
- **No coastline is drawn as Tandag's real outline** unless a verified, licensed GeoJSON is supplied (e.g., OpenStreetMap under ODbL, with attribution). Until then, shapes stay abstract.
- Markers are not destinations, and they carry no labels.

Performance budget for the background:
- 0 canvas, 0 WebGL, at most 4 concurrently animating elements.
- Only `transform` and `opacity` (plus `stroke-dashoffset` on two paths) are animated.
- Animations pause (`animation-play-state: paused`) when the hero is off-screen (IntersectionObserver) or the tab is hidden.

Readability: text sits on the left where layers 3–6 fade out through a `mask-image: linear-gradient(90deg, transparent 0 35%, #000 60%)`. Contrast is verified on the darkest and lightest pixels behind the text.

---

## 8. Motion and animation specifications

### 8.1 Tokens

```css
/* tokens.css — NEW (alongside existing --ease-out-strong, --ease-in-out-strong) */
--duration-instant: 100ms;   /* press feedback */
--duration-fast: 150ms;      /* hover, colour */
--duration-base: 240ms;      /* dropdowns, small moves */
--duration-slow: 450ms;      /* reveals */
--duration-hero: 700ms;      /* device entrance */
--duration-ambient: 48s;     /* background drift */
--stagger: 80ms;
--ease-emphasized: cubic-bezier(0.2, 0, 0, 1);
```

```ts
// src/shared/config/motion.ts — NEW: the same values for Framer Motion
export const ease = { out: [0.23, 1, 0.32, 1], emphasized: [0.2, 0, 0, 1] } as const
export const duration = { fast: 0.15, base: 0.24, slow: 0.45, hero: 0.7 } as const
export const stagger = 0.08
export const spring = { soft: { stiffness: 120, damping: 20 }, press: { stiffness: 600, damping: 30 } } as const
export const reveal = { initial: { opacity: 0, y: 16 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '0px 0px -10% 0px' } }
```

### 8.2 Behaviour table

| Interaction | Behaviour | Tokens |
|---|---|---|
| Initial load | Coordinated stagger (§5.4) | hero, stagger |
| Headline | Word reveal with masked translate | slow, emphasized |
| Navigation | Transparent → surface transition on scroll | base |
| Buttons | Hover `translateY(-1px)` + shadow; press `scale(.98)` | fast / instant |
| Devices | Float, tilt and parallax (§6.2) | spring.soft |
| Callouts | Fade + slide; detail expands on hover/focus | base |
| Cards | Border emphasis + 2 px lift | fast |
| Scroll reveal | opacity + 16 px y, once | slow |
| Section transitions | Background colour cross-fades only via adjacent surfaces; no pinning | — |
| Dropdowns | Existing fade, plus `scale .98→1` from top | base |
| Background | Slow ambient loops, paused off-screen | ambient |

### 8.3 Technology choice

| Option | Decision | Reason |
|---|---|---|
| Framer Motion (installed) | **Use** for orchestration, springs, `useScroll`, `whileInView` | Already bundled, so 0 KB added |
| CSS keyframes and transitions | **Use** for ambient loops and hovers | Cheapest; runs off the main thread where possible |
| SVG animation | **Use** for contours and connectors | Crisp, small |
| IntersectionObserver | Through Framer `whileInView` and one small hook for pausing ambient loops | — |
| GSAP | **Not needed** | Duplicates Framer Motion |
| WebGL / Three.js / R3F | **Rejected** | No benefit that SVG/CSS cannot deliver within budget; +150 KB+ and GPU/battery cost |

Reduced motion: keep the existing global CSS rule, and additionally branch with `useReducedMotion()`. Components render final states, with no tilt, parallax, float or ambient loops; the radar ring is static.

---

## 9. Navigation enhancement (`Header.tsx`, global)

| Change | Specification |
|---|---|
| Hero-aware tone | On `/` while `scrollY < hero height − header height`, the header is transparent with on-dark text, a sand active bar and the logo on its cream plate. After that, the existing `bg-surface/95` + blur state applies. Implemented with a `tone` derived from `useRouter().path === '/'` and an IntersectionObserver on the hero sentinel. Other pages are unchanged. |
| Transition | `background-color`, `border-color`, `color` over `--duration-base`; height compaction kept |
| Active indicator | Existing `ActiveBar`, animated between items with a Framer `layoutId` (fade only under reduced motion) |
| Dropdowns | Existing component; add scale `.98→1` and an 8 px offset |
| CTA | "Download App" keeps `AndroidIcon`. On the transparent state it uses the `inverse` variant, otherwise `primary`. |
| Mobile | Drawer unchanged functionally. The toggle icon colour follows the tone. |
| Stability | Header height is identical in both tones, so tone changes cause no layout shift |

---

## 10. CTA and microinteraction design (`src/shared/components/ui/Button.tsx`)

To avoid restyling every button on the site, add an opt-in prop `elevated?: boolean` rather than changing the variants.

| CTA | Spec |
|---|---|
| **Download for Android** (primary) | `variant="inverse"` on the dark hero, `size="lg"`, leading `AndroidIcon` (20 px, `text-forest`), `gap-2.5`, `elevated`. Hover: −1 px lift and a deeper shadow. Press: `scale(.98)` for 100 ms. Optional single 1.2 s sand border sheen on first entrance only. Destination stays `/download`. |
| **Explore features** (secondary) | `variant="inverse-outline"`, same height, trailing `ArrowRight` that moves 3 px on hover. **Decision needed:** keep the `/features` route (current) or smooth-scroll to the new `#capabilities` bar on the homepage. Recommended: keep the route and add a separate "See how it works ↓" text link for in-page scrolling. |
| Focus | Existing 2 px `--color-focus` outline with 2 px offset. Verify ≥ 3:1 against forest-night. If it fails, use `--color-sand` on dark surfaces only. |

```css
/* elevated buttons */
.btn-elevated { transition: transform var(--duration-fast) var(--ease-out-strong), box-shadow var(--duration-fast); }
.btn-elevated:hover { transform: translateY(-1px); box-shadow: 0 12px 28px -12px rgb(0 0 0 / .55); }
.btn-elevated:active { transform: scale(.98); transition-duration: var(--duration-instant); }
```

---

## 11. Feature presentation and scroll storytelling

### 11.1 Capability bar (`CapabilityStrip.tsx`)

- Give it `id="capabilities"`. Four equal cards in one row at ≥ 64rem (2 × 2 at ≥ 40rem, 1 column below), in `container-wide`, overlapping the hero by 48 px (`-mt-12`, `relative z-10`).
- Card: `bg-surface`, 1 px `stone` border, `radius-card`, 20 px padding, a 40 px icon tile (`sage-soft` → `forest` on hover), title, the existing summary, and an "Explore →" affordance. The cards keep their current links (`/features/...`).
- Interaction: a pointer-tracked border highlight (`radial-gradient` at `--mx/--my` in a masked border layer), a 2 px lift and an arrow nudge. Fine pointers only, static elsewhere.
- Equal heights via `grid-auto-rows: 1fr`. Copy is unchanged.

### 11.2 Narrative progression (existing sections, reordered only where noted)

| # | Story beat | Section (file) | Treatment |
|---|---|---|---|
| 1 | Immersive introduction | `Hero.tsx` | §5–7 |
| 2 | Core capabilities | `CapabilityStrip.tsx` | §11.1 |
| 3 | Why MLAYA | `ProductIntroduction.tsx`, `ProblemSolution.tsx` | Reveal + stagger list items |
| 4 | Weather intelligence | `src/shared/components/features/WeatherShowcase.tsx` | Reveal; phone `y` parallax ±24 px |
| 5 | Destination discovery | `src/shared/components/features/DestinationShowcase.tsx` | Reveal; existing step swapper kept |
| 6 | Intelligent tourism planning | `ArrivalForecastShowcase.tsx` | **Section-level reveal only.** No transforms on device ancestors after entrance, so the frames stay stable. |
| 7 | Research-backed forecasting | (link to `/about/research#paper` from beat 6 intro; no new section) | — |
| 8 | Application experience | `OfflineAccessSection.tsx`, `AudienceSection.tsx`, `HowItWorks.tsx`, `GallerySection.tsx`, `ApplicationBenefits.tsx` | Reveal + gallery stagger |
| 9 | Documentation and help | `ManualPreview.tsx`, `FaqPreview.tsx` | Reveal |
| 10 | Final call to action | `FinalCta.tsx` | Share hero background layers 1–3 (static) to bookend the story |

Scroll rules: native scrolling only, with no pinning that traps the wheel. Reveals run once, and content is never hidden if JavaScript fails. Initial styles are applied by Framer Motion only after hydration, because this is an SPA.

```tsx
// src/shared/components/motion/Reveal.tsx — NEW
export function Reveal({ children, as: Tag = 'div', delay = 0, ...rest }) {
  const reduce = useReducedMotion()
  const M = motion[Tag]
  return reduce ? <Tag {...rest}>{children}</Tag>
    : <M {...rest} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
         viewport={{ once: true, margin: '0px 0px -10% 0px' }}
         transition={{ duration: duration.slow, ease: ease.out, delay }}>{children}</M>
}
```

---

## 12. Comprehensive design system

### 12.1 Colour (existing tokens kept; additions derived from them)

| Token | Value | Status | Use |
|---|---|---|---|
| `--color-forest-night` | `#10231b` | **NEW** (darker step of forest-ink `#172d23`) | Hero base, FinalCta bookend |
| `--color-forest-dark` / `-ink` / `forest` | existing | keep | Surfaces, actions |
| `--color-on-dark`, `--color-on-dark-muted`, `--color-on-dark-line` | existing | keep | Text and lines on dark |
| `--color-sand` | `#dba458` | keep | Signal accent, emphasis word, markers |
| `--color-sand-glow` | `rgb(219 164 88 / 0.16)` | **NEW** | Pointer light, rim light |
| `--color-sunset-soft` | `#f8e1cc` | **NEW** (fixes F1) | Busier fills in charts |
| `--color-surface-raised` | `#ffffff` | **NEW** | Cards over ivory |
| `--shadow-lift` | `0 12px 28px -12px rgb(16 35 27 / .45)` | **NEW** | Elevated buttons and cards |
| `--shadow-stage` | `0 60px 120px -40px rgb(16 35 27 / .7)` | **NEW** | Hero phones |
| Weather `--color-wx-*`, semantic success/info/warning/error | existing | keep | Unchanged |

Contrast targets, to be verified with a checker in Phase 1:
- on-dark `#f4efdd` on forest-night ≥ 13:1
- sand `#dba458` on forest-night ≥ 7:1
- on-dark-muted `#c2ccbf` on forest-night ≥ 9:1

### 12.2 Type scale

| Role | Token | Size | Weight / tracking |
|---|---|---|---|
| Hero | `--text-hero` (NEW) | 44 → 100 px | 700 / −0.035em |
| Display / H1 | `--text-display`, `--text-h1` | existing | existing |
| Section H2 | `--text-h2` | 28 → 44 px | 700 |
| H3 / H4 | existing | 22–30 / 18–22 px | 600 |
| Lead / body | existing | 17–20 / 16 px | 400 |
| Eyebrow | `.eyebrow` (NEW utility) | 13 px | 600 / 0.14em, uppercase |
| Nav label | 15 px | 500 | — |
| Dashboard numerals | `font-display tabular-nums` | 16–30 px | 700 |
| Caption | `--text-caption` | 13 px | 500 |

### 12.3 Components

| Component | Standard |
|---|---|
| Buttons | Existing variants plus `elevated`; heights 40/44/52 px |
| Cards | `radius-card` 14 px, 1 px stone, 20–24 px padding, lift on hover where linked |
| Device mockups | `PhoneMockup` (screenshots), `tourism-planning/DeviceFrames.tsx` (live dashboards). Do not merge them, as their contracts differ. |
| Badges / chips | 8 px radius, 13 px label |
| Feature callouts | `hero/FeatureCallout.tsx` (§6.3) |
| Section containers | `container-site` default; `container-wide` for hero and capability bar |
| Tooltips | Callout detail pattern: hover and focus, dismissable with Escape |
| Charts | `tourism-planning/TourismChart.tsx` conventions (13 px minimum labels) |

### 12.4 Depth rules

Use three elevation levels only: flat (border), lift (`--shadow-lift`) and stage (`--shadow-stage`). Translucency and blur are allowed only for hero callouts and the scrolled header.

---

## 13. Component architecture (adapted to the real tree)

```text
src/mEGAy9iVHeaQqg6f48jaNo.frame/index.tsx  (Home)
├── SiteLayout → Header (src/shared/components/navigation/Header.tsx)  [tone-aware]
├── Hero.tsx  [rewritten as composer]
│   └── hero/  (NEW folder)
│       ├── GeospatialBackground.tsx   layers 1–7; uses ContourField(animated)
│       ├── AnimatedHeadline.tsx       word reveal, semantic <h1>
│       ├── HeroActions.tsx            Button×2 (+ AndroidIcon)
│       ├── ProductShowcase.tsx        tilt/parallax stage
│       │   └── (PhoneMockup + ApplicationScreenshot) ×3
│       ├── FeatureCallout.tsx         button + connector + region highlight
│       └── heroContent.ts             copy, callout anchors, screenshot keys (pure data)
├── CapabilityStrip.tsx  [card bar, id="capabilities"]
├── ProductIntroduction / ProblemSolution           ← Reveal
├── WeatherShowcase / DestinationShowcase (shared)  ← Reveal (wrapper at Home level)
├── ArrivalForecastShowcase                          ← Reveal (section only; untouched inside)
├── Offline / Audience / HowItWorks / Gallery / Benefits / Manual / FAQ ← Reveal
└── FinalCta  [bookend background]
shared additions: src/shared/config/motion.ts, src/shared/components/motion/Reveal.tsx,
                  src/shared/hooks/useFinePointer.ts, src/shared/hooks/usePauseOffscreen.ts
```

```mermaid
flowchart LR
  motion[config/motion.ts] --> Hero & Reveal & CapabilityStrip & Header
  content[hero/heroContent.ts] --> AnimatedHeadline & ProductShowcase & FeatureCallout
  screenshots[data/screenshots.ts] --> ProductShowcase
  Reveal --> Sections[Home sections]
```

---

## 14. Responsive design specifications

| Viewport | Hero layout | Headline | Devices | Callouts | Background | Capability bar |
|---|---|---|---|---|---|---|
| 2560 | Content max 1440 centred; background full-bleed with the pointer light | 100 px (cap) | 3 phones, front 320 px | Beside the phones with connectors | all layers | 4 across |
| 1920 | same | 100 px | front 300 | connectors | all | 4 across |
| 1440 | 12-column, copy 1–6 | ≈ 90 px | front 300, rear 240 | connectors | all | 4 across |
| 1366 | same | ≈ 86 px | front 290, rear 230 | connectors | all | 4 across |
| 1280 | same | ≈ 80 px | front 270, rear 215 | connectors | all | 4 across |
| 1024 | 2 columns (copy 6 / stage 6) | ≈ 66 px | front 240, rear 190 (rear phones peek ±40%) | 2 chips with connectors, third in a list | no pointer light | 4 across, compact |
| 768 | Stacked: copy, then stage | ≈ 56 px | 3 phones, front 230 | List below the stage | contours + grid + 1 ring | 2 × 2 |
| 430 | Stacked; height natural | 46 px | **front only** 220 px; rear phones hidden | List below | contours + grid, static | 1 column, 2 × 2 at ≥ 400 px |
| 375 | same | 44 px | 210 px | list | static | 1 column |
| 320 | same; gutters 16 px | 40 px (floor) | 200 px | list | static | 1 column |

Guarantees:
- No horizontal overflow: the stage reserves rotation space and the background layer clips.
- Touch targets ≥ 44 px.
- The headline never breaks mid-word (`hyphens: manual`).
- Mobile shows a simplified, high-quality composition, not a squeezed desktop one.

---

## 15. Accessibility requirements

- **Semantics:**
  - `<h1>` holds the full headline text. Word spans contain the real words, so assistive technology reads one heading.
  - The background, noise and device chrome are `aria-hidden`.
  - Screenshots keep their existing `alt` text.
  - The stage is a `<figure>` with a caption: "Actual MLAYA screens: weather dashboard, outdoor spots, forecast timeline. Values are from the moment of capture, not live data."
- **Keyboard:** callouts are buttons in reading order. Their details show on focus, Escape closes them, and there are no focus traps. Header dropdowns keep their current keyboard model.
- **Contrast:** WCAG 2.2 AA. Text 4.5:1, large text and UI 3:1, focus indicator 3:1 on every surface (§10).
- **Motion:** `prefers-reduced-motion` gives final states with no loops. No content depends on animation. Pause off-screen.
- **Pointer:** no hover-only information. Callout details are also reachable by focus or tap.
- **Zoom and reflow:** 320 px width and 200% text without loss.

---

## 16. Performance optimization strategy

| Lever | Action | Expected effect (to be measured) |
|---|---|---|
| Code splitting | `React.lazy` for every non-home frame in `src/sDvR3AbcxX43d2bnRPoQrd.prototype/index.tsx`, with a `Suspense` fallback inside `SiteLayout` | Home JS well below the current 227 KB gzip |
| Fonts | Replace the CSS `@import` with `<link rel="preconnect">` + `<link rel="stylesheet">` in `index.html` (or self-host WOFF2 subsets); `font-display: swap`; preload the 700 display weight | Earlier H1 paint (LCP) |
| Hero images | Self-hosted AVIF/WebP `srcset`; `fetchpriority="high"` on the primary; width/height set (already) | Fewer bytes, no third-party host on the critical path |
| Below the fold | Keep `loading="lazy"` (existing default in `ApplicationScreenshot`) | — |
| Animation | transform and opacity only; ≤ 4 ambient loops; pause off-screen and when the tab is hidden; `will-change` only during the entrance | INP ≤ 200 ms, low GPU use |
| Layout | Reserve all device boxes (aspect ratios); the header tone does not change its height; the capability bar overlap is static | CLS ≤ 0.1 |
| Dependencies | **No new runtime dependencies** | — |

**Budgets:**
- LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1, measured with Lighthouse mobile (Moto G Power, slow 4G) and desktop.
- Hero section JS ≤ +12 KB gzip.
- Hero images ≤ 180 KB total at 1440.

Nothing is claimed as achieved until measured.

---

## 17. Existing functionality preservation

| Must not change | Guard |
|---|---|
| Routes and in-memory router | No changes to `Router.tsx`; lazy loading keeps the same `FRAME_START_PATH` map |
| APK download (`/download`, `releases.ts` validation) | CTA destinations unchanged; download page untouched |
| Intelligent Tourism Planning: 16:10 laptop, 9:19.5 phone, stable frames, 4 features, data labels, no evidence footer | No edits under `tourism-planning/`; Reveal wraps the section from outside, with no transform remaining after entrance; existing tests (`tests/tourism-planning.test.mjs`) must pass |
| FinalCta full phone + Android icon | Background change only, behind content |
| Screenshot honesty captions and masks | `ApplicationScreenshot` behaviour preserved; captions kept |
| Research data and wording | No data files edited |
| Header navigation, dropdown keyboard behaviour, mobile drawer | Tone styling only |

---

## 18. File-by-file implementation plan

| File | Change | Phase |
|---|---|---|
| `src/shared/styles/tokens.css` | Add colour, shadow, motion and `--text-hero` tokens; `.eyebrow` utility; `--color-sunset-soft` (F1); float/sweep/pulse keyframes | 1 |
| `src/shared/config/motion.ts` **NEW** | Shared motion constants | 1 |
| `src/shared/hooks/useFinePointer.ts` **NEW**, `usePauseOffscreen.ts` **NEW** | Capability and visibility hooks | 1 |
| `src/mEGAy9iVHeaQqg6f48jaNo.frame/components/Hero.tsx` | Rewrite as composer of `hero/*` | 2 |
| `src/mEGAy9iVHeaQqg6f48jaNo.frame/components/hero/*` **NEW** (6 files) | Background, headline, actions, showcase, callout, content | 2–3 |
| `src/shared/components/features/ContourField.tsx` | Optional `animated` prop (default off, so other pages are unchanged) | 2 |
| `src/shared/components/ui/Button.tsx` | Opt-in `elevated` prop | 2 |
| `src/shared/data/screenshots.ts`, `src/shared/components/product/ApplicationScreenshot.tsx` | Optional `sources` for `<picture>`; no change when absent | 2 / 7 |
| `public/screens/*` **NEW** | Self-hosted responsive screenshots and logo (approved, D3) | **2** (moved forward, F6/F7) |
| `src/mEGAy9iVHeaQqg6f48jaNo.frame/components/CapabilityStrip.tsx` | Card bar, `id="capabilities"`, overlap | 4 |
| `src/shared/components/motion/Reveal.tsx` **NEW** | Once-only reveal | 4 |
| `src/mEGAy9iVHeaQqg6f48jaNo.frame/index.tsx` | Wrap sections in `Reveal` | 4 |
| `src/shared/components/navigation/Header.tsx`, `NavigationDropdown.tsx` | Tone-aware header, `layoutId` active bar, dropdown scale | 5 |
| `src/mEGAy9iVHeaQqg6f48jaNo.frame/components/FinalCta.tsx` | Bookend background layers | 5 |
| `src/sDvR3AbcxX43d2bnRPoQrd.prototype/index.tsx` | `React.lazy` frame imports | 7 |
| `index.html`, `src/sDvR3AbcxX43d2bnRPoQrd.prototype/index.css` | Font loading moved to `<link>` + preconnect | 7 |
| `tests/hero-content.test.mjs` **NEW** | Hero copy and callout anchors reference existing screenshot keys; headline text preserved | 2 |
| `package.json` | Optional dev-only `@playwright/test` for visual/CWV checks (**approval required**); add `"test"` script | 6 |

---

## 19. Seven-phase implementation roadmap

### Phase 1 — Website audit and design foundation
- **Objectives:** lock the baseline; add tokens; agree the visual direction.
- **Existing problems:** no motion tokens; missing `sunset-soft`; no baseline measurements; no working browser runner.
- **Solutions:** tokens and `motion.ts`; contrast checks for the new pairs; baseline Lighthouse and screenshots at 375/768/1440/1920 (needs a working runner, see §20).
- **Files:** `tokens.css`, `src/shared/config/motion.ts`, the two hooks.
- **Dependencies:** none.
- **Expected result:** no visible change except the F1 fix.
- **Testing:** build, both test suites, token contrast table.
- **Acceptance:** tokens compile; contrast pairs documented ≥ targets; baseline metrics recorded.
- **Risks:** without a browser runner the baselines cannot be captured. Mitigation: approve Playwright, or provide manual screenshots and Lighthouse reports.

### Phase 2 — Immersive hero redesign
- **Objectives:** new composition, typography, background (static first), CTAs, three-phone stage.
- **Problems:** two-column static hero (§3).
- **Solutions:** §5, §6.1, §7 layers 1–5 static, §10.
- **Files:** `Hero.tsx`, `hero/*`, `ContourField.tsx`, `Button.tsx`, `tests/hero-content.test.mjs`.
- **Dependencies:** Phase 1 tokens.
- **Expected result:** dark, layered, product-led first screen.
- **Testing:** SSR markup checks (one `h1`, alt texts, Android icon present, links unchanged); manual review at 5 widths.
- **Acceptance:** headline verbatim; 3 real screenshots, none clipped; CTAs go to `/download` and `/features`; no horizontal overflow at 320–2560.
- **Risks:** the hero image weight raises LCP. Mitigation: priority only on the primary phone; Phase 7 self-hosting.

### Phase 3 — Motion and interactive experience
- **Objectives:** entrance sequence, tilt/parallax, interactive callouts, ambient loops, reduced motion.
- **Files:** `hero/*`, `tokens.css` keyframes.
- **Testing:** reduced-motion emulation; coarse-pointer emulation; keyboard callouts; Performance panel shows no long tasks over 50 ms during the entrance.
- **Acceptance:** total entrance ≤ 1.8 s; content interactive from first paint; no motion with reduced motion; callouts operable by keyboard and touch.
- **Risks:** motion sickness or distraction. Mitigation: small ranges, idle float ≤ 6 px, everything pauses off-screen.

### Phase 4 — Feature and product storytelling
- **Objectives:** capability bar; Reveal across sections; narrative links.
- **Files:** `CapabilityStrip.tsx`, `Reveal.tsx`, `index.tsx` (Home).
- **Testing:** scroll through the whole homepage; verify the Tourism Planning frames' sizes are unchanged before and after reveal.
- **Acceptance:** no scroll hijacking; every reveal fires once; content visible if animations fail; capability links unchanged.
- **Risks:** a reveal transform on the planning section. Mitigation: opacity-only reveal for that section.

### Phase 5 — Component and design consistency
- **Objectives:** tone-aware header, dropdown polish, FinalCta bookend, card and button consistency.
- **Files:** `Header.tsx`, `NavigationDropdown.tsx`, `FinalCta.tsx`, `Button.tsx`.
- **Testing:** every primary route (header unchanged off-home); dropdown keyboard; drawer.
- **Acceptance:** header height constant across tones; active indicator correct on all routes.
- **Risks:** the global header regresses on other pages. Mitigation: tone applies only when `path === '/'`.

### Phase 6 — Responsive design and accessibility
- **Objectives:** the §14 matrix and the §15 requirements.
- **Files:** hero, strip and header components.
- **Testing:** 10 viewports; axe on the homepage; screen reader pass (Orca on Fedora, VoiceOver if available); 200% zoom; text-spacing bookmarklet.
- **Acceptance:** 0 axe violations in the hero and bar; no overflow, clipping or overlap at any listed width.
- **Risks:** rear phones crowd tablets. Mitigation: the hide/peek rules in §14.

### Phase 7 — Optimization and final QA
- **Objectives:** code splitting, fonts, self-hosted images, measurement.
- **Files:** prototype entry, `index.html`, `index.css`, `screenshots.ts`, `ApplicationScreenshot.tsx`, `public/screens/*`.
- **Testing:** `npm run build` (chunk sizes), both test suites plus the hero test, Lighthouse ×3 runs (median), visual comparison with the Phase 1 baselines.
- **Acceptance:** measured LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 (or documented gaps); home JS smaller than baseline; all routes load.
- **Risks:** lazy frames flash. Mitigation: a lightweight skeleton fallback; prefetch on nav hover.

---

## 20. Testing and validation strategy

| Layer | Tool | Status here |
|---|---|---|
| Data / content | `node --test tests/*.test.mjs` (existing runner) | Works |
| Build | `npm run build` | Works |
| Types | `tsc --noEmit` (no `@types/react` installed, so implicit-any noise is filtered) | Works with caveat; recommend adding `@types/react` + `tsconfig.json` (dev-only, approval) |
| Markup / SSR | Vite `ssrLoadModule` + `renderToStaticMarkup` script (used for the planning showcase) | Works |
| Visual / responsive / CLS | Playwright (dev dependency) screenshots at the §14 widths | **Working** (Phase 1): `npm run test:e2e`, `npm run test:baseline` |
| Performance | Lighthouse CLI or Chrome DevTools | Needs a working browser; or you run it locally |
| Accessibility | axe-core via Playwright; manual Orca/keyboard pass | axe **working**; manual pass still to do |

---

## 21. Risks and mitigation

| Risk | Likelihood | Mitigation |
|---|---|---|
| A dark hero clashes with the light header | Medium | Tone-aware header (§9) |
| LCP regression from 3 phones and fonts | High without Phase 7 | Priority hints, `srcset`, font `<link>`, code splitting |
| Motion feels gimmicky | Medium | Small ranges, one entrance, review against reduced-motion parity |
| Callouts misplaced across sizes | Medium | Percentage anchors in `heroContent.ts`, tested at 5 widths |
| Implying real geography | Low | Abstract shapes; approximate ticks documented; real coastline only with a licensed source |
| Regressing the Tourism Planning stability | Low | No edits inside `tourism-planning/`; opacity-only reveal; existing tests |
| Third-party screenshot host outage | Medium | Self-host in Phase 7 |
| Global `Button` changes ripple | Low | Opt-in `elevated` prop |
| Unverifiable visuals in this environment | High | Approve Playwright, or you provide screenshots per phase |

---

## 22. Final acceptance criteria

1. The hero fills 85–100% of the viewport on desktop (≥ 1024 px) and shows the verbatim headline as the dominant element.
2. Three real screenshots appear in an unclipped, layered composition at ≥ 768 px; one at < 768 px.
3. The entrance completes in ≤ 1.8 s and never blocks interaction; with reduced motion, final states render with no movement.
4. Callouts are keyboard and touch operable, anchored to real screen regions, and never cover screen content.
5. The background is ambient, pauses off-screen, uses no canvas or WebGL, and keeps text contrast ≥ AA.
6. The header changes tone only on the homepage hero with constant height; all routes and dropdowns work.
7. The CTAs use the Android icon and the arrow as specified; `/download` and APK validation are unchanged.
8. The capability bar has 4 equal cards with the existing links and copy.
9. No horizontal overflow, clipping or overlap at 320, 375, 430, 768, 1024, 1280, 1366, 1440, 1920 and 2560 px.
10. Tourism Planning devices keep 16:10 / 9:19.5 and identical sizes across features; the evidence footer stays removed.
11. No new runtime dependencies; any dev dependency is approved.
12. Measured CWV meet targets, or the gaps are documented with causes.
13. Build and all tests pass.

---

## 23. Implementation checklist

- [x] P1 Tokens: colours, shadows, motion, `--text-hero`, `.eyebrow`, `--color-sunset-soft`
- [x] P1 `motion.ts`, `useFinePointer`, `usePauseOffscreen`
- [x] P1 Contrast table for the new pairs
- [x] P1 Baseline screenshots and lab LCP/CLS via Playwright (Lighthouse command documented for local runs)
- [x] P2 `hero/heroContent.ts` with screenshot keys and callout anchors
- [x] P2 `GeospatialBackground` (static layers)
- [x] P2 `HeroHeadline` (semantic, static first; word reveal in P3)
- [x] P2 `HeroActions` with `elevated` buttons
- [x] P2 `ProductShowcase` with 3 real phones, no clipping
- [x] P2 `tests/hero-content.test.mjs`
- [x] P3 Entrance timeline; word reveal; device entrance
- [x] P3 Tilt/parallax (fine pointer only); idle float
- [x] P3 `FeatureCallout` with connectors, region highlight, keyboard support
- [x] P3 Ambient loops with pause off-screen; reduced-motion parity
- [x] P3 Frame-budget guard; metric-matched fallback fonts (F11)
- [x] P4 Capability bar (`#capabilities`, overlap, pointer border)
- [x] P4 `Reveal` across sections; opacity-only on Tourism Planning
- [x] P5 → P3 Tone-aware header (homepage only)
- [x] P5 Active bar transition (FLIP; `layoutId` not viable, see Phase 5); dropdown scale (verified)
- [x] P5 FinalCta bookend background
- [x] P5 Header compaction without layout shift (F20); ivory logo plate (F18); elevated FinalCta buttons
- [x] P6 10-viewport matrix; axe (all impacts); keyboard; focus contrast; zoom; text spacing; 200% text; forced colours (screen-reader pass scripted for the owner)
- [x] P7 `React.lazy` frames with transitions and intent/idle preloading; self-hosted, preloaded fonts (F11, F12)
- [x] P2 (moved from P7) self-hosted `srcset` screenshots and logo; homepage preload
- [x] P7 Lighthouse medians (interleaved A/B); final visual comparison; build and tests (INP field measurement left to the owner, F30)

### Decisions needed before or during Phase 1

1. **Browser runner:** approve `@playwright/test` (dev-only) for visual, axe and performance checks, or you supply screenshots and Lighthouse runs per phase.
2. **Explore features:** keep the `/features` route (recommended) or switch it to an in-page scroll.
3. **Self-hosting screenshots:** approve downloading the 9 screenshots from the current CDN into `public/screens/` (Phase 7).
4. **Real coastline:** supply a licensed Tandag GeoJSON if the background should show true geography; otherwise it stays abstract.
