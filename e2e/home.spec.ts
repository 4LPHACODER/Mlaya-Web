import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { viewports } from './viewports'

test.describe('homepage regression', () => {
  for (const vp of viewports) {
    test(`no horizontal page overflow @${vp.name}`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height })
      await page.goto('/')
      await page.waitForLoadState('networkidle')
      const { scrollWidth, clientWidth } = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }))
      expect(scrollWidth, `document is ${scrollWidth - clientWidth}px wider than the viewport`).toBeLessThanOrEqual(clientWidth)
    })
  }

  test('hero keeps its headline and both calls to action', async ({ page }) => {
    await page.goto('/')
    const h1 = page.locator('h1#hero-title')
    await expect(h1).toHaveText(/Explore with\s*confidence\.\s*Plan with\s*intelligence\./)
    const download = page.getByRole('link', { name: /Download for Android/ })
    await expect(download).toHaveAttribute('href', '/download')
    await expect(download.locator('svg')).toHaveCount(1) // Android icon, not a generic arrow
    const explore = page.getByRole('link', { name: /Explore Features/ })
    await expect(explore).toHaveAttribute('href', '/features')
    await explore.click()
    await expect(page).toHaveURL(/\/features$/)
  })

  test('hero renders in its final state with reduced motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    const opacity = await page.locator('h1#hero-title').evaluate((el) => getComputedStyle(el).opacity)
    expect(Number(opacity)).toBe(1)
  })

  test('axe: no serious or critical violations in the opening experience', async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('networkidle')
    const results = await new AxeBuilder({ page }).include('header[data-site-header]').include('main > section:first-of-type').include('section[aria-label="What MLAYA does"]').analyze()
    const blocking = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')
    expect(blocking.map((v) => `${v.id}: ${v.nodes.length} node(s)`)).toEqual([])
  })
})

test.describe('immersive hero (Phase 2)', () => {
  const hero = 'section[aria-labelledby="hero-title"]'

  for (const vp of viewports) {
    test(`phones are unclipped and callouts never cover a screen @${vp.name}`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height })
      await page.goto('/')
      await page.waitForLoadState('networkidle')
      const report = await page.evaluate((sel) => {
        const section = document.querySelector(sel)!
        const s = section.getBoundingClientRect()
        const screens = [...section.querySelectorAll('figure img')]
          .map((i) => i.getBoundingClientRect())
          .filter((r) => r.width > 0)
        const chips = [...section.querySelectorAll('figure ul > li')]
          .map((li) => li.getBoundingClientRect())
          .filter((r) => r.width > 0)
        const overlaps = chips.some((c) => screens.some((r) => c.left < r.right && c.right > r.left && c.top < r.bottom && c.bottom > r.top))
        const clipped = screens.some((r) => r.left < s.left - 0.5 || r.right > s.right + 0.5 || r.top < s.top - 0.5 || r.bottom > s.bottom + 0.5)
        return { phones: screens.length, chips: chips.length, overlaps, clipped }
      }, hero)
      const expected = vp.width >= 768 ? 3 : 1
      expect(report.phones).toBe(expected)
      expect(report.chips).toBe(expected)
      expect(report.overlaps).toBe(false)
      expect(report.clipped).toBe(false)
    })
  }

  test('hero screenshots are self-hosted, responsive and decode', async ({ page }) => {
    await page.goto('/')
    const imgs = page.locator(`${hero} figure img`)
    await expect(imgs).toHaveCount(3)
    const sources = await imgs.evaluateAll((list) =>
      Promise.all(list.map(async (i) => { await (i as HTMLImageElement).decode(); return (i as HTMLImageElement).currentSrc })),
    )
    for (const src of sources) expect(new URL(src).pathname).toMatch(/^\/screens\/(spots|dashboard|timeline)-\d+\.(avif|webp)$/)
    await expect(page.locator(`${hero} figure img`).nth(1)).toHaveAttribute('fetchpriority', 'high')
  })

  test('logo is self-hosted', async ({ page }) => {
    await page.goto('/')
    const src = await page.locator('header img').first().evaluate((i) => (i as HTMLImageElement).currentSrc)
    expect(new URL(src).pathname).toMatch(/^\/brand\/mlaya-logo-512\.(webp|jpg)$/)
  })
})

test.describe('hero motion and interaction (Phase 3)', () => {
  const hero = 'section[aria-labelledby="hero-title"]'
  const heroAnimations = (sel: string) =>
    document.getAnimations().filter((a) => {
      const t = (a.effect as KeyframeEffect | null)?.target as Element | null
      const timing = a.effect?.getTiming()
      const long = timing?.iterations === Infinity || Number(timing?.duration ?? 0) > 50 // ignore 0.01 ms reduced-motion transitions
      return a.playState === 'running' && long && !!t && !!t.closest(sel)
    }).length

  test('entrance settles within 1.8 s and ambient loops run', async ({ page }) => {
    await page.goto('/')
    // The budget runs from first paint, not from the load event: Google Fonts can hold first paint
    // back past load by a variable network delay (Phase 7 removes that dependency).
    await page.waitForFunction(() => performance.getEntriesByName('first-contentful-paint').length > 0)
    await page.waitForFunction(() => performance.now() >= performance.getEntriesByName('first-contentful-paint')[0].startTime + 1800)
    const state = await page.evaluate((sel) => {
      const words = [...document.querySelectorAll(`${sel} h1 span.inline-block > span`)]
      const settled = words.every((w) => getComputedStyle(w).transform === 'none' || getComputedStyle(w).transform === 'matrix(1, 0, 0, 1, 0, 0)')
      const callouts = [...document.querySelectorAll(`${sel} ul > li`)].filter((li) => li.getBoundingClientRect().width > 0)
      return { words: words.length, settled, calloutsVisible: callouts.every((li) => getComputedStyle(li).opacity === '1') }
    }, hero)
    expect(state.words).toBe(6) // Explore · with · confidence. · Plan · with · intelligence.
    expect(state.settled).toBe(true)
    expect(state.calloutsVisible).toBe(true)
    expect(await page.evaluate(heroAnimations, hero)).toBeGreaterThan(0)
  })

  test('reduced motion: final state, no loops, no tilt, no word masks', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    await page.waitForTimeout(300)
    expect(await page.evaluate(heroAnimations, hero)).toBe(0)
    await expect(page.locator(`${hero} [data-tilt-stage]`)).toHaveCount(0)
    await expect(page.locator(`${hero} [data-pointer-light]`)).toHaveCount(0)
    await expect(page.locator(`${hero} h1 span.overflow-hidden`)).toHaveCount(0)
  })

  test('pointer tilts the stage (fine pointer only)', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')
    await page.waitForTimeout(300) // before the frame-budget guard samples (≥ 1.9 s)
    const stage = page.locator(`${hero} [data-tilt-stage]`)
    await expect(stage).toHaveCount(1)
    await page.mouse.move(1350, 200, { steps: 6 })
    await page.waitForTimeout(500)
    const transform = await stage.evaluate((el) => getComputedStyle(el).transform)
    expect(transform).not.toBe('none')
  })

  test('frame-budget guard: full ambient or a consistent lighter mode', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')
    await page.waitForTimeout(4000)
    const mode = await page.locator(hero).getAttribute('data-ambient')
    test.info().annotations.push({ type: 'ambient mode', description: String(mode) })
    const running = await page.evaluate((sel) =>
      document.getAnimations().filter((a) => a.playState === 'running' && ((a.effect as KeyframeEffect | null)?.target as Element | null)?.closest(sel)).map((a) => (a as CSSAnimation).animationName),
    hero)
    if (mode === 'full') {
      expect(running).toEqual(expect.arrayContaining(['mlaya-contour-drift', 'mlaya-radar-sweep', 'mlaya-float']))
      await expect(page.locator(`${hero} [data-tilt-stage]`)).toHaveCount(1)
    } else {
      expect(mode).toBe('reduced')
      expect(running.filter((n) => n !== 'mlaya-float'), 'only the float runs').toEqual([]) // phones still float; background is still
      await expect(page.locator(`${hero} [data-tilt-stage]`)).toHaveCount(0)
      await expect(page.locator(`${hero} [data-pointer-light]`)).toHaveCount(0)
    }
  })

  test('touch devices get no pointer effects', async ({ browser }) => {
    const context = await browser.newContext({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } })
    const page = await context.newPage()
    await page.goto('/')
    await page.waitForTimeout(400)
    await expect(page.locator(`${hero} [data-tilt-stage]`)).toHaveCount(0)
    await expect(page.locator(`${hero} [data-pointer-light]`)).toHaveCount(0)
    await context.close()
  })

  test('callouts: keyboard toggles the screen highlight, Escape clears it', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')
    const callout = (name: string) => page.locator(hero).getByRole('button', { name, exact: true })
    const radar = callout('Weather Radar')
    await radar.focus()
    await expect(page.locator(`${hero} [data-region-highlight]`)).toHaveCount(1) // focus previews
    await page.keyboard.press('Enter')
    await expect(radar).toHaveAttribute('aria-pressed', 'true')
    await page.keyboard.press('Escape')
    await expect(radar).toHaveAttribute('aria-pressed', 'false')
    await expect(page.locator(`${hero} [data-region-highlight]`)).toHaveCount(0)
    // The highlight sits inside the dashboard phone's screen
    await callout('Forecast Timeline').click()
    const inside = await page.evaluate((sel) => {
      const h = document.querySelector(`${sel} [data-region-highlight]`)!.getBoundingClientRect()
      const img = [...document.querySelectorAll(`${sel} figure img`)].find((i) => i.getAttribute('src')!.includes('timeline'))!.getBoundingClientRect()
      return h.left >= img.left - 2 && h.right <= img.right + 2 && h.top >= img.top - 2 && h.bottom <= img.bottom + 2
    }, hero)
    expect(inside).toBe(true)
    await expect(radar).toHaveAttribute('aria-describedby', 'hero-callout-center-detail')
  })

  test('ambient motion pauses when the hero is off-screen', async ({ page }) => {
    await page.goto('/')
    await page.waitForTimeout(2000) // let the one-off entrance finish; only loops remain
    await expect(page.locator(hero)).not.toHaveClass(/paused-ambient/)
    await page.mouse.wheel(0, 2200)
    await expect(page.locator(hero)).toHaveClass(/paused-ambient/)
    expect(await page.evaluate(heroAnimations, hero)).toBe(0)
  })

  test('header is dark over the hero only, on the homepage only', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')
    const header = page.locator('header[data-site-header]')
    await expect(header).toHaveAttribute('data-tone', 'dark')
    const before = await header.evaluate((h) => h.getBoundingClientRect().height)
    await page.mouse.wheel(0, 1600)
    await expect(header).toHaveAttribute('data-tone', 'light')
    await page.goto('/features')
    await expect(header).toHaveAttribute('data-tone', 'light')
    await page.goto('/')
    await expect(header).toHaveAttribute('data-tone', 'dark')
    expect(await header.evaluate((h) => h.getBoundingClientRect().height)).toBe(before)
  })
})

test.describe('intelligent tourism planning devices stay stable', () => {
  const features = ['Visitor Demand', 'Arrival Forecasting', 'Seasonal Intelligence', 'Operational Planning']
  for (const width of [1920, 1440, 1280, 1024, 768, 375]) {
    test(`identical laptop and phone boxes across features @${width}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 })
      await page.goto('/#arrivals')
      const laptop = page.locator('#arrivals .aspect-\\[16\\/10\\]')
      const phone = page.locator('#arrivals .aspect-\\[9\\/19\\.5\\]')
      const boxes: { feature: string; laptop: number[]; phone: number[] }[] = []
      for (const feature of features) {
        await page.getByRole('tab', { name: feature }).click()
        await page.waitForTimeout(250)
        // Page coordinates (not viewport): clicking a tab may scroll the page.
        const box = (el: Element) => {
          const r = el.getBoundingClientRect()
          return [r.left + window.scrollX, r.top + window.scrollY, r.width, r.height].map(Math.round)
        }
        boxes.push({ feature, laptop: await laptop.evaluate(box), phone: await phone.evaluate(box) })
      }
      for (const b of boxes.slice(1)) {
        expect(b.laptop, `${b.feature} laptop`).toEqual(boxes[0].laptop)
        expect(b.phone, `${b.feature} phone`).toEqual(boxes[0].phone)
      }
      const [, , lw, lh] = boxes[0].laptop
      const [, , pw, ph] = boxes[0].phone
      expect(Math.abs(lw / lh - 16 / 10)).toBeLessThan(0.02)
      expect(Math.abs(ph / pw - 19.5 / 9)).toBeLessThan(0.03)
      test.info().annotations.push({ type: 'boxes', description: JSON.stringify(boxes[0]) })
    })
  }

  test('removed supplementary footer stays removed', async ({ page }) => {
    await page.goto('/')
    const section = page.locator('#arrivals')
    await expect(section.getByText('Data and interpretation')).toHaveCount(0)
    await expect(section.getByText('concepts built from the research record')).toHaveCount(0)
  })
})

/** Scroll the whole page in 60%-of-viewport steps with native scrolling, so each reveal's observer fires. */
async function scrollThrough(page: import('@playwright/test').Page) {
  await page.evaluate(async () => {
    const step = Math.round(innerHeight * 0.6)
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo({ top: y, behavior: 'instant' })
      // Two rendered frames, so IntersectionObserver sees this position even on a busy machine.
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))
      await new Promise((r) => setTimeout(r, 60))
    }
  })
  await page.waitForTimeout(900) // the last reveals finish (0.45 s plus stagger)
}

test.describe('feature storytelling (Phase 4)', () => {
  const caps = [
    ['Weather Intelligence', '/features/weather'],
    ['Destination Discovery', '/features/destinations'],
    ['Arrival Forecasting', '/features/arrival-prediction'],
    ['Offline Access', '/features/offline'],
  ] as const

  test('capability bar keeps its four links and copy', async ({ page }) => {
    await page.goto('/')
    const links = page.locator('#capabilities a')
    await expect(links).toHaveCount(4)
    for (const [i, [name, href]] of caps.entries()) {
      await expect(links.nth(i)).toHaveAttribute('href', href)
      await expect(links.nth(i)).toContainText(name)
    }
    await links.nth(1).click()
    await expect(page).toHaveURL(/\/features\/destinations$/)
  })

  for (const vp of viewports.filter((v) => [1920, 1440, 1280, 1024, 768, 375, 320].includes(v.width))) {
    test(`capability bar overlaps the hero by 48px without covering it @${vp.name}`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height })
      await page.goto('/')
      await page.waitForTimeout(1800)
      const m = await page.evaluate(() => {
        const hero = document.querySelector('section[aria-labelledby="hero-title"]')!
        const bar = document.querySelector('#capabilities')!
        const heroContentBottom = Math.max(...[...hero.querySelectorAll('figure, figcaption, p, a, button')].map((e) => e.getBoundingClientRect().bottom))
        const cards = [...bar.querySelectorAll('a')].map((a) => a.getBoundingClientRect())
        return {
          overlap: hero.getBoundingClientRect().bottom - bar.getBoundingClientRect().top,
          gap: Math.min(...cards.map((c) => c.top)) - heroContentBottom,
          heights: cards.map((c) => Math.round(c.height)),
          columns: new Set(cards.map((c) => Math.round(c.left))).size,
        }
      })
      expect(Math.round(m.overlap)).toBe(48)
      expect(m.gap, 'cards start below every piece of hero content').toBeGreaterThanOrEqual(0)
      if (vp.width >= 640) expect(new Set(m.heights).size, 'equal card heights').toBe(1)
      expect(m.columns).toBe(vp.width >= 1280 ? 4 : vp.width >= 640 ? 2 : 1)
    })
  }

  test('capability border glow follows a fine pointer', async ({ page }) => {
    await page.goto('/')
    const card = page.locator('#capabilities a').nth(2)
    await card.scrollIntoViewIfNeeded()
    const box = (await card.boundingBox())!
    await page.mouse.move(box.x + 40, box.y + 30)
    await page.mouse.move(box.x + 60, box.y + 32)
    expect(parseFloat(await card.evaluate((el) => el.style.getPropertyValue('--mx')))).toBeCloseTo(60, -1)
    await expect.poll(() => card.evaluate((el) => getComputedStyle(el, '::before').opacity)).toBe('1')
    await page.mouse.move(5, 5)
    await expect.poll(() => card.evaluate((el) => getComputedStyle(el, '::before').opacity)).toBe('0')
  })

  test('sections reveal once on native scroll and stay visible', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')
    // Content exists for assistive tech and find-in-page before any reveal.
    await expect(page.getByRole('heading', { name: 'Ready for your next journey.' })).toBeAttached()
    const hiddenBefore = await page.$$eval('[data-reveal]:not([data-reveal="group"])', (els) => els.filter((e) => getComputedStyle(e).opacity === '0').length)
    expect(hiddenBefore, 'below-the-fold content waits for its reveal').toBeGreaterThan(5)
    // The hero, capability bar and header are never revealed.
    expect(await page.locator('section[aria-labelledby="hero-title"] [data-reveal], #capabilities [data-reveal]').count()).toBe(0)

    await scrollThrough(page)
    const state = () =>
      page.$$eval('[data-reveal]', (els) =>
        els.map((e) => ({ o: getComputedStyle(e).opacity, t: getComputedStyle(e).transform })).filter((s) => s.o !== '1' || s.t !== 'none').length,
      )
    await expect.poll(state, { message: 'every reveal finished at opacity 1 with no transform' }).toBe(0)
    // Once only: scrolling back up and down does not hide anything again.
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
    await page.waitForTimeout(200)
    await scrollThrough(page)
    expect(await state(), 'once only: nothing hidden again').toBe(0)
  })

  test('no scroll hijacking: the page never scrolls itself, wheel scrolling is native', async ({ page }) => {
    // Record every programmatic scroll the page makes, and block non-passive wheel/touch listeners' preventDefault.
    await page.addInitScript(() => {
      const w = window as any
      w.__scrollCalls = 0
      w.__prevented = 0
      for (const [o, m] of [[window, 'scrollTo'], [window, 'scrollBy'], [window, 'scroll'], [Element.prototype, 'scrollIntoView'], [Element.prototype, 'scrollTo'], [Element.prototype, 'scrollBy']] as const) {
        const orig = (o as any)[m]
        ;(o as any)[m] = function (...a: unknown[]) {
          if (!w.__testScrolling) w.__scrollCalls++
          return orig.apply(this, a)
        }
      }
      const pd = Event.prototype.preventDefault
      Event.prototype.preventDefault = function () {
        if (this.type === 'wheel' || this.type === 'touchmove') w.__prevented++
        return pd.call(this)
      }
    })
    await page.goto('/')
    await page.waitForTimeout(1500)
    // The router's scroll-to-top on navigation happens before any user input; count from here.
    await page.evaluate(() => ((window as any).__scrollCalls = 0))
    const before = await page.evaluate(() => scrollY)
    for (let i = 0; i < 12; i++) {
      await page.mouse.wheel(0, 500)
      await page.waitForTimeout(120)
    }
    await page.waitForTimeout(700)
    const after = await page.evaluate(() => scrollY)
    expect(after - before, 'twelve wheel steps of 500px move the page about 6000px').toBeGreaterThan(5000)
    expect(await page.evaluate(() => (window as any).__scrollCalls), 'programmatic scrolls by the page').toBe(0)
    expect(await page.evaluate(() => (window as any).__prevented), 'cancelled wheel events').toBe(0)
  })

  test('tourism planning reveal is opacity-only and leaves the device frames untouched', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')
    const wrapper = page.locator('[data-reveal-section="planning"]')
    await expect(wrapper).toHaveAttribute('data-reveal', 'fade')
    const laptop = page.locator('#arrivals .aspect-\\[16\\/10\\]')
    const phone = page.locator('#arrivals .aspect-\\[9\\/19\\.5\\]')
    const size = async () => [...(await laptop.evaluate((e) => [e.clientWidth, e.clientHeight])), ...(await phone.evaluate((e) => [e.clientWidth, e.clientHeight]))]
    const before = await size()
    expect(await wrapper.evaluate((e) => getComputedStyle(e).opacity)).toBe('0')
    // Sample every frame while the section scrolls in and fades: no transform, ever.
    const transforms = await wrapper.evaluate(async (el) => {
      const seen = new Set<string>()
      const ancestors: Element[] = []
      for (let n = document.querySelector('#arrivals .aspect-\\[16\\/10\\]'); n && n !== document.body; n = n.parentElement) ancestors.push(n)
      el.scrollIntoView({ behavior: 'instant', block: 'start' })
      const t0 = performance.now()
      while (performance.now() - t0 < 900) {
        await new Promise((r) => requestAnimationFrame(r))
        for (const a of ancestors) seen.add(getComputedStyle(a).transform)
      }
      return [...seen]
    })
    expect(transforms).toEqual(['none'])
    await expect.poll(() => wrapper.evaluate((e) => getComputedStyle(e).opacity)).toBe('1')
    expect(await size(), 'frame sizes identical before and after the reveal').toEqual(before)
  })

  test('reduced motion: no reveal wrappers, nothing hidden', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    expect(await page.locator('[data-reveal]').count()).toBe(0)
    const hidden = await page.$$eval('main section', (els) => els.filter((e) => getComputedStyle(e).opacity !== '1').length)
    expect(hidden).toBe(0)
  })

  test('axe: no serious or critical violations across the revealed homepage', async ({ page }) => {
    await page.goto('/')
    await scrollThrough(page)
    const results = await new AxeBuilder({ page }).include('#capabilities').include('main').analyze()
    const serious = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')
    expect(serious.map((v) => `${v.id}: ${v.nodes.length} × ${v.nodes[0]?.target}`)).toEqual([])
  })

  test('tourism planning links to the research paper', async ({ page }) => {
    await page.goto('/')
    const link = page.locator('#arrivals [data-research-link]')
    await expect(link).toHaveAttribute('href', '/about/research#paper')
    await link.click()
    await expect(page).toHaveURL(/\/about\/research#paper$/)
    await expect(page.locator('#paper')).toBeVisible()
  })
})
