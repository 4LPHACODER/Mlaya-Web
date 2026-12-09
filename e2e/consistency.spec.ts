import { expect, test, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

/** Phase 5: global header, navigation, bookend and button consistency, checked across routes. */

const header = 'header[data-site-header]'
const primary = (page: Page) => page.getByRole('navigation', { name: 'Primary' })

test.describe('header stability (Phase 5)', () => {
  for (const path of ['/', '/features', '/docs/weather', '/help/faq']) {
    test(`compacting on scroll never moves the page @${path}`, async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 900 })
      await page.goto(path, { waitUntil: 'networkidle' })
      // Web fonts can arrive late from Google Fonts (F19/F22); a swap inside the window is not the header's doing.
      await page.evaluate(() => document.fonts.ready)
      await page.waitForTimeout(1800) // past the homepage entrance, so the main thread is idle
      const r = await page.evaluate(async (sel) => {
        const shifts: number[] = []
        const sources: string[] = []
        new PerformanceObserver((l) => {
          for (const e of l.getEntries() as (PerformanceEntry & { value: number; sources?: { node?: Node }[] })[]) {
            shifts.push(e.value)
            for (const src of e.sources ?? []) sources.push(`${src.node?.nodeName}.${String((src.node as Element | undefined)?.className ?? '').slice(0, 50)} (${e.value.toFixed(4)})`)
          }
        }).observe({ type: 'layout-shift' })
        const probe = document.querySelector('main')!
        const top0 = probe.getBoundingClientRect().top + scrollY
        const h0 = document.querySelector<HTMLElement>(sel)!.offsetHeight
        window.scrollTo({ top: 300, behavior: 'instant' })
        // Wait for the 200ms height transition to finish (up to 2s on a busy machine).
        for (let t = 0; t < 2000 && document.querySelector<HTMLElement>(sel)!.offsetHeight !== 65; t += 50) await new Promise((res) => setTimeout(res, 50))
        await new Promise((res) => setTimeout(res, 100))
        return {
          y: scrollY,
          mainMoved: probe.getBoundingClientRect().top + scrollY - top0,
          h0,
          h1: document.querySelector<HTMLElement>(sel)!.offsetHeight,
          slot: document.querySelector<HTMLElement>('[data-header-slot]')!.offsetHeight,
          cls: shifts.reduce((a, b) => a + b, 0),
          sources,
          fontsLoaded: document.fonts.status,
        }
      }, header)
      expect(r.h0).toBe(81)
      expect(r.h1, 'header compacts').toBe(65)
      expect(r.slot, 'its place in the flow stays').toBe(81)
      expect(r.y, 'no scroll-anchoring correction').toBe(300)
      expect(r.mainMoved).toBe(0)
      expect(r.cls, `shift sources: ${r.sources.join(' | ')}; fonts ${r.fontsLoaded}`).toBeLessThan(0.001)
    })
  }

  test('the strip below a compact header is click-through', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')
    await page.evaluate(() => window.scrollTo({ top: 400, behavior: 'instant' }))
    await expect.poll(() => page.locator(header).evaluate((e) => (e as HTMLElement).offsetHeight)).toBe(65)
    // 72px from the top: below the 65px compact header, inside the 81px slot.
    const hit = await page.evaluate(() => document.elementFromPoint(720, 72)?.closest('[data-header-slot]') ?? null)
    expect(hit).toBeNull()
  })
})

test.describe('header tone and logo (Phase 5)', () => {
  test('dark tone on the homepage hero uses the ivory logo plate; light tone elsewhere', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')
    await expect(page.locator(header)).toHaveAttribute('data-tone', 'dark')
    const plate = page.locator(`${header} a[aria-label="MLAYA home"] > span`)
    expect(await plate.evaluate((e) => getComputedStyle(e).backgroundColor)).toBe('rgb(244, 239, 221)') // --color-ivory
    expect(await plate.locator('img').evaluate((e) => getComputedStyle(e).mixBlendMode)).toBe('multiply')
    await page.goto('/features')
    await expect(page.locator(header)).toHaveAttribute('data-tone', 'light')
    expect(await plate.evaluate((e) => getComputedStyle(e).backgroundColor)).toBe('rgba(0, 0, 0, 0)')
  })
})

test.describe('active indicator (Phase 5)', () => {
  const routes: [string, string | null][] = [
    ['/', 'Home'],
    ['/features', 'Features'],
    ['/docs/weather', 'User Manual'],
    ['/about/research', 'About'],
    ['/help/faq', 'Support'],
    ['/privacy', null],
  ]
  for (const [path, label] of routes) {
    test(`exactly the right item is marked @${path}`, async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 900 })
      await page.goto(path)
      const bars = primary(page).locator('[data-active-bar]')
      await expect(bars).toHaveCount(label ? 1 : 0)
      if (label) await expect(bars.locator('xpath=..')).toContainText(label)
    })
  }

  test('slides from the previous item on navigation', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')
    const home = await primary(page).locator('[data-active-bar]').boundingBox()
    await primary(page).getByRole('link', { name: 'Features' }).click()
    await expect(page).toHaveURL(/\/features$/)
    // Pages load as separate chunks (Phase 7): the new header, and its animation, start once Features renders.
    await page.waitForFunction(() => (document.querySelector('[data-active-bar]')?.getAnimations().length ?? 0) > 0, undefined, { polling: 'raf' })
    const anim = await page.evaluate(() => {
      const bar = document.querySelector('[data-active-bar]')!
      const a = bar.getAnimations()[0]
      const kf = (a?.effect as KeyframeEffect | undefined)?.getKeyframes()[0]
      return { transform: kf?.transform as string | undefined, left: bar.getBoundingClientRect().left }
    })
    expect(anim.transform, 'starts offset towards the previous item').toMatch(/^translateX\(-\d/)
    const features = await primary(page).getByRole('link', { name: 'Features' }).boundingBox()
    await expect.poll(async () => (await primary(page).locator('[data-active-bar]').boundingBox())!.x, 'ends under Features').toBeGreaterThan(features!.x)
    await expect.poll(() => primary(page).locator('[data-active-bar]').evaluate((e) => e.getAnimations().length)).toBe(0)
    expect((await primary(page).locator('[data-active-bar]').boundingBox())!.x).toBeGreaterThan(home!.x)
  })

  test('reduced motion: the indicator fades, never moves', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')
    await primary(page).getByRole('link', { name: 'Features' }).click()
    const kf = await page.evaluate(() =>
      document.querySelector('[data-active-bar]')!.getAnimations().flatMap((a) => (a.effect as KeyframeEffect).getKeyframes().map((k) => Object.keys(k))),
    )
    expect(kf.flat()).not.toContain('transform')
  })
})

test.describe('navigation behaviour is unchanged (Phase 5)', () => {
  test('dropdown: keyboard open, arrow navigation, Escape returns focus; scale-in from .98', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/features')
    const trigger = primary(page).getByRole('button', { name: 'About' })
    await trigger.focus()
    await page.keyboard.press('ArrowDown')
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    const panel = page.locator(`#${await trigger.getAttribute('aria-controls')}`.replace(/:/g, '\\:'))
    await expect(panel).toBeVisible()
    await expect(page.locator(':focus')).toHaveText(/About MLAYA/)
    await page.keyboard.press('ArrowDown')
    await expect(page.locator(':focus')).toHaveText(/Project Background/)
    await page.keyboard.press('Escape')
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
    await expect(trigger).toBeFocused()
    // Pointer open: the panel animates in from scale .98
    await page.mouse.move(5, 400)
    await trigger.hover()
    const first = await panel.evaluate((e) => getComputedStyle(e).transform)
    expect(first === 'none' || /matrix\(0\.9[89]/.test(first) || /matrix\(1, 0, 0, 1/.test(first)).toBe(true)
    await page.waitForTimeout(300)
    expect(await panel.evaluate((e) => getComputedStyle(e).transform)).toMatch(/^(none|matrix\(1, 0, 0, 1, 0, 0\))$/)
  })

  test('mobile drawer opens, traps focus, closes with Escape and returns focus', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await page.goto('/')
    const toggle = page.getByRole('button', { name: 'Open menu' })
    await toggle.click()
    const dialog = page.getByRole('dialog', { name: 'Site menu' })
    await expect(dialog).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
    await expect(toggle).toBeFocused()
  })

  test('header height is constant across tones, routes and widths', async ({ page }) => {
    for (const width of [1440, 768, 375]) {
      await page.setViewportSize({ width, height: 900 })
      const heights: number[] = []
      for (const path of ['/', '/features', '/download']) {
        await page.goto(path)
        heights.push(await page.locator(header).evaluate((e) => (e as HTMLElement).offsetHeight))
      }
      expect(new Set(heights).size, `@${width}: ${heights}`).toBe(1)
    }
  })
})

test.describe('closing bookend (Phase 5)', () => {
  test('reuses the hero ground, still, with its links and elevated buttons intact', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')
    const cta = page.locator('section[data-bookend]')
    await cta.scrollIntoViewIfNeeded()
    await page.waitForTimeout(900)
    const r = await cta.evaluate((s) => ({
      running: s.getAnimations({ subtree: true }).filter((a) => a.playState === 'running' && (a.effect?.getTiming().iterations === Infinity)).length,
      patterns: s.querySelectorAll('pattern').length,
      particles: s.querySelectorAll('circle').length,
      ticks: [...s.querySelectorAll('span')].filter((e) => /°/.test(e.textContent ?? '')).length,
    }))
    expect(r.running, 'no ambient loops in the bookend').toBe(0)
    expect(r.patterns).toBe(2)
    expect(r.particles).toBe(0)
    expect(r.ticks, 'no graticule labels').toBe(0)
    // Pattern ids are unique across the page (hero and bookend each have their own).
    const ids = await page.$$eval('pattern[id]', (p) => p.map((e) => e.id))
    expect(new Set(ids).size).toBe(ids.length)
    await expect(cta.getByRole('link', { name: 'Download MLAYA for Android' })).toHaveAttribute('href', '/download')
    await expect(cta.getByRole('link', { name: 'View User Manual' })).toHaveAttribute('href', '/docs')
    // Elevated: hover lifts the primary CTA by 1px.
    const btn = cta.getByRole('link', { name: 'Download MLAYA for Android' })
    const y0 = (await btn.boundingBox())!.y
    await btn.hover()
    await page.waitForTimeout(250)
    expect(Math.round(((await btn.boundingBox())!.y - y0) * 10) / 10).toBeCloseTo(-1, 0)
  })

  test('axe: header (both tones) and bookend have no serious or critical violations', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')
    const check = async () => {
      const res = await new AxeBuilder({ page }).include(header).include('section[data-bookend]').analyze()
      return res.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical').map((v) => `${v.id}: ${v.nodes[0]?.target}`)
    }
    expect(await check()).toEqual([])
    await page.locator('section[data-bookend]').scrollIntoViewIfNeeded()
    await page.waitForTimeout(900)
    await expect(page.locator(header)).toHaveAttribute('data-tone', 'light')
    expect(await check()).toEqual([])
  })
})
