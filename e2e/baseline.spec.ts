import { test } from '@playwright/test'
import { mkdirSync, writeFileSync } from 'node:fs'
import { viewports } from './viewports'

/**
 * Phase 1 baseline. Writes to e2e/baseline/:
 *   hero-<viewport>.png       first screen at each §14 viewport
 *   home-full-<viewport>.png  full homepage at 375 and 1440
 *   metrics.json              LCP / CLS / transfer per viewport (lab values, local preview server)
 */
const OUT = process.env.BASELINE_DIR ?? 'e2e/baseline'
mkdirSync(OUT, { recursive: true })
const metrics: Record<string, unknown> = {}

test.afterAll(() => writeFileSync(`${OUT}/metrics.json`, JSON.stringify(metrics, null, 2) + '\n'))

for (const vp of viewports) {
  test(`baseline @${vp.name}`, async ({ page }) => {
    await page.addInitScript(() => {
      const w = window as unknown as { __lcp: number; __cls: number; __lcpEl: string }
      w.__lcp = 0
      w.__cls = 0
      w.__lcpEl = ''
      ;(w as any).__shifts = []
      new PerformanceObserver((list) => {
        for (const e of list.getEntries() as (PerformanceEntry & { element?: Element })[]) {
          w.__lcp = e.startTime
          w.__lcpEl = e.element ? `${e.element.tagName.toLowerCase()}${e.element.id ? '#' + e.element.id : ''}` : ''
        }
      }).observe({ type: 'largest-contentful-paint', buffered: true })
      new PerformanceObserver((list) => {
        for (const e of list.getEntries() as (PerformanceEntry & { value: number; hadRecentInput: boolean })[]) if (!e.hadRecentInput) { w.__cls += e.value; (w as any).__shifts.push([Math.round(e.startTime), Number(e.value.toFixed(4)), ((e as any).sources ?? []).map((x: any) => x.node?.nodeName + '.' + String(x.node?.className ?? '').slice(0, 50)).join(' | ')]) }
      }).observe({ type: 'layout-shift', buffered: true })
    })
    // Cross-origin resources hide their size from the Performance API, so record bytes from the network layer.
    const bytes: Record<string, number> = {}
    page.on('requestfinished', async (r) => {
      const size = (await r.sizes()).responseBodySize
      const host = new URL(r.url()).host
      bytes[host] = (bytes[host] ?? 0) + size
    })
    await page.setViewportSize({ width: vp.width, height: vp.height })
    await page.goto('/', { waitUntil: 'networkidle' })
    // Wait until every visible hero screenshot has loaded, faded in and decoded (AVIF decodes asynchronously).
    await page.waitForFunction(() => {
      const imgs = [...document.querySelectorAll('section[aria-labelledby="hero-title"] figure img')] as HTMLImageElement[]
      const shown = imgs.filter((i) => i.getBoundingClientRect().width > 0)
      return shown.length > 0 && shown.every((i) => i.complete && i.naturalWidth > 0 && getComputedStyle(i).opacity === '1')
    }, null, { timeout: 15_000 })
    await page.$$eval('section[aria-labelledby="hero-title"] figure img', (list) =>
      Promise.all(list.filter((i) => i.getBoundingClientRect().width > 0).map((i) => (i as HTMLImageElement).decode().catch(() => {}))),
    )
    await page.waitForTimeout(1200) // let the entrance animation settle
    const lab = await page.evaluate(() => {
      const w = window as unknown as { __lcp: number; __cls: number; __lcpEl: string }
      const res = performance.getEntriesByType('resource') as PerformanceResourceTiming[]
      const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming
      return {
        lcpMs: Math.round(w.__lcp),
        lcpElement: w.__lcpEl,
        cls: Number(w.__cls.toFixed(4)),
        domContentLoadedMs: Math.round(nav.domContentLoadedEventEnd),
        requests: res.length,
        shifts: (window as any).__shifts.filter((x: any[]) => x[1] >= 0.002),
        thirdPartyRequests: res.filter((r) => !r.name.startsWith(location.origin)).length,
      }
    })
    // Screenshots after reading metrics: a full-page capture enlarges the viewport and creates new LCP candidates.
    await page.screenshot({ path: `${OUT}/hero-${vp.name}.png` })
    if (vp.width === 375 || vp.width === 1440) {
      // Scroll reveals (Phase 4) start only when a section enters the viewport: scroll through first.
      await page.evaluate(async () => {
        for (let y = 0; y < document.documentElement.scrollHeight; y += Math.round(innerHeight * 0.6)) {
          window.scrollTo({ top: y, behavior: 'instant' })
          await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))
          await new Promise((r) => setTimeout(r, 60))
        }
        window.scrollTo({ top: 0, behavior: 'instant' })
      })
      await page.waitForTimeout(900)
      await page.screenshot({ path: `${OUT}/home-full-${vp.name}.png`, fullPage: true })
    }
    metrics[vp.name] = { ...lab, bytesByHostKB: Object.fromEntries(Object.entries(bytes).map(([h, b]) => [h, Math.round(b / 1024)])) }
  })
}
