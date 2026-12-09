import { expect, test, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { viewports } from './viewports'

/** Phase 6: the §14 responsive matrix and §15 accessibility requirements, over the whole homepage. */

async function revealAll(page: Page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += Math.round(innerHeight * 0.6)) {
      window.scrollTo({ top: y, behavior: 'instant' })
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))
      await new Promise((r) => setTimeout(r, 40))
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  })
  await page.waitForTimeout(900)
}

/**
 * Text-bearing elements cut off by a clipping ancestor. Excluded: screen-reader-only text, content in
 * a scroll container (reachable by scrolling), and the Tourism Planning device screens: fixed-ratio
 * simulated laptop and phone displays that are preserved by decision (finding F25).
 */
const clippedText = (scope: string) =>
  [...document.querySelectorAll(`${scope} :is(h1, h2, h3, h4, p, li, a, button, dt, dd)`)].flatMap((e) => {
    const r = e.getBoundingClientRect()
    if (!r.width || e.closest('[aria-hidden="true"], .sr-only')) return []
    if (e.closest('#arrivals [class*="aspect-[16/10]"], #arrivals [class*="aspect-[9/19.5]"]')) return []
    for (let a = e.parentElement; a && a !== document.body; a = a.parentElement) {
      const cs = getComputedStyle(a)
      if (/auto|scroll/.test(cs.overflowX + cs.overflowY)) return []
      if (!/hidden|clip/.test(cs.overflowX + cs.overflowY)) continue
      const ar = a.getBoundingClientRect()
      return r.right > ar.right + 2 || r.left < ar.left - 2 || r.bottom > ar.bottom + 2 ? [`${e.tagName} "${e.textContent!.trim().slice(0, 30)}"`] : []
    }
    return []
  })

test.describe('responsive matrix (Phase 6)', () => {
  for (const vp of viewports) {
    test(`whole homepage: no overflow, no axe violations of any impact @${vp.name}`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height })
      await page.goto('/')
      await revealAll(page)
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0)
      const res = await new AxeBuilder({ page }).analyze()
      expect(res.violations.map((v) => `${v.impact} ${v.id}: ${v.nodes[0]?.target}`)).toEqual([])
    })
  }

  test('rear phones hide on phones, show from 768px; the headline never breaks inside a word', async ({ page }) => {
    for (const [w, rear] of [[375, false], [430, false], [768, true], [1440, true]] as const) {
      await page.setViewportSize({ width: w, height: 900 })
      await page.goto('/')
      const shown = await page.$$eval('section[aria-labelledby="hero-title"] figure img', (imgs) => imgs.filter((i) => i.getBoundingClientRect().width > 0).length)
      expect(shown, `@${w}`).toBe(rear ? 3 : 1)
      const h1 = await page.locator('h1').evaluate((e) => ({ hyphens: getComputedStyle(e).hyphens, wb: getComputedStyle(e).wordBreak, ow: getComputedStyle(e).overflowWrap }))
      expect(h1.hyphens).toBe('manual')
      expect(h1.wb).toBe('normal')
      // No word wraps internally at default settings (overflow-wrap: anywhere is only a safety net):
      // each word is its own inline-block, so a broken word would be twice as tall as the others.
      const heights = await page.locator('h1 span.inline-block.overflow-hidden').evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().height)))
      expect(heights).toHaveLength(6)
      const wrapped = heights.filter((hgt) => hgt > Math.min(...heights) * 1.3)
      expect(wrapped, `@${w}`).toEqual([])
    }
  })

  test('size caps added for enlarged text change nothing at default size (320–2560px)', async ({ page }) => {
    for (const vp of viewports) {
      await page.setViewportSize({ width: vp.width, height: vp.height })
      await page.goto('/')
      const r = await page.evaluate(() => {
        // The Phase 5 formulas, evaluated by the browser itself.
        const probe = (fs: string) => {
          const d = document.createElement('div')
          d.style.fontSize = fs
          document.body.append(d)
          const v = parseFloat(getComputedStyle(d).fontSize)
          d.remove()
          return v
        }
        const size = (sel: string) => parseFloat(getComputedStyle(document.querySelector(sel)!).fontSize)
        return {
          hero: [size('h1'), probe('clamp(2.75rem, min(1.2rem + 5.2vw, 0.6rem + 9.5svh), 6.25rem)')],
          h2: [size('#intro-title'), probe('clamp(1.75rem, 1.4rem + 1.5vw, 2.75rem)')],
          eyebrow: [size('section[aria-labelledby="hero-title"] .eyebrow'), probe('0.8125rem')],
        }
      })
      for (const [k, [now, before]] of Object.entries(r)) expect(Math.abs(now - before), `${k} @${vp.name}`).toBeLessThan(0.05)
    }
  })
})

test.describe('zoom, text size and spacing (Phase 6)', () => {
  for (const [w, h, label] of [[640, 400, '1280 at 200% zoom'], [320, 200, '1280 at 400% zoom']] as const) {
    test(`reflow: ${label}`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: h })
      await page.goto('/')
      await revealAll(page)
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0)
      expect(await page.evaluate(clippedText, 'body')).toEqual([])
    })
  }

  for (const w of [1440, 768, 375, 320]) {
    test(`WCAG 1.4.12 text spacing: nothing clipped @${w}`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: 900 })
      await page.goto('/')
      await page.addStyleTag({
        content: '* { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; } p { margin-bottom: 2em !important; }',
      })
      await revealAll(page)
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0)
      expect(await page.evaluate(clippedText, 'body')).toEqual([])
    })
  }

  // Chrome's default font size set to 32px (200%): rem breakpoints and sizes respond as for a real reader.
  for (const w of [1440, 768, 375]) {
    test(`200% default text size: hero, header, capability bar and homepage sections fit @${w}`, async ({ page }) => {
      const cdp = await page.context().newCDPSession(page)
      await cdp.send('Page.enable')
      await cdp.send('Page.setFontSizes', { fontSizes: { standard: 32, fixed: 26 } })
      await page.setViewportSize({ width: w, height: 900 })
      await page.goto('/')
      await revealAll(page)
      expect(await page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).fontSize))).toBe(32)
      const scopes = [
        'header[data-site-header]',
        'section[aria-labelledby="hero-title"]',
        '#capabilities',
        'section[aria-labelledby="intro-title"]',
        'section[aria-labelledby="problems-title"]',
        'section[aria-labelledby="offline-title"]',
        'section[aria-labelledby="audience-title"]',
        'section[aria-labelledby="how-title"]',
        'section[aria-labelledby="gallery-title"]',
        'section[aria-labelledby="benefits-title"]',
        'section[aria-labelledby="manual-title"]',
        'section[aria-labelledby="faq-title"]',
        'section[data-bookend]',
      ]
      for (const s of scopes) expect(await page.evaluate(clippedText, s), s).toEqual([])
      // Page-level overflow may come only from the shared Destinations section (finding F24).
      const outside = await page.evaluate(() => {
        const vw = document.documentElement.clientWidth
        const clipped = (e: Element) => {
          for (let a = e.parentElement; a && a !== document.body; a = a.parentElement) if (/hidden|clip|auto|scroll/.test(getComputedStyle(a).overflowX)) return true
          return false
        }
        return [...document.querySelectorAll('body *')]
          .filter((e) => e.getBoundingClientRect().right > vw + 1 && !clipped(e))
          .filter((e) => !e.closest('#destinations'))
          .map((e) => `${e.tagName}.${String(e.className).slice(0, 40)}`)
      })
      expect(outside).toEqual([])
    })
  }
})

test.describe('targets, focus and forced colours (Phase 6)', () => {
  for (const w of [1440, 375]) {
    test(`WCAG 2.5.8: every target is at least 24 × 24 @${w}`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: 900 })
      await page.goto('/')
      await revealAll(page)
      const small = await page.$$eval('a[href], button, [role="tab"], input, select, summary', (els) =>
        els
          .filter((e) => {
            const r = e.getBoundingClientRect()
            if (!r.width || e.closest('[aria-hidden="true"]') || e.matches('.sr-only:not(:focus)')) return false
            if (e.tagName === 'A' && getComputedStyle(e).display === 'inline') return false // inline text links are exempt
            return r.width < 24 || r.height < 24
          })
          .map((e) => `${e.tagName} "${(e.getAttribute('aria-label') || e.textContent || '').trim().slice(0, 30)}"`),
      )
      expect(small).toEqual([])
    })
  }

  test('touch screens: hero, header, capability bar and homepage calls to action reach 44px', async ({ browser }) => {
    for (const width of [375, 768]) {
      const ctx = await browser.newContext({ viewport: { width, height: 900 }, hasTouch: true, isMobile: true })
      const page = await ctx.newPage()
      await page.goto('/')
      await revealAll(page)
      const short = await page.evaluate(() => {
        const sel = [
          'header[data-site-header] :is(a, button)',
          'section[aria-labelledby="hero-title"] :is(a, button)',
          '#capabilities a',
          'section[data-bookend] a',
          'article[aria-labelledby^="aud-"] a',
          'section[aria-labelledby="intro-title"] a',
          'section[aria-labelledby="offline-title"] a',
          'section[aria-labelledby="faq-title"] > div a',
        ].join(', ')
        return [...document.querySelectorAll(sel)]
          .filter((e) => e.getBoundingClientRect().width > 0)
          .filter((e) => e.getBoundingClientRect().height < 44)
          .map((e) => `${(e.getAttribute('aria-label') || e.textContent || '').trim().slice(0, 30)} ${Math.round(e.getBoundingClientRect().height)}`)
      })
      expect(short, `@${width}`).toEqual([])
      await ctx.close()
    }
  })

  test('every focus ring on the homepage reaches 3:1 against the surface it sits on', async ({ page }) => {
    test.setTimeout(120_000)
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')
    await revealAll(page)
    await page.addStyleTag({ content: '*, *::before { transition: none !important; }' }) // read final ring colours
    const results: string[] = []
    const seen = new Set<string>()
    let first: string | undefined
    for (let i = 0; i < 300; i++) {
      await page.keyboard.press('Tab')
      const r = await page.evaluate(() => {
        const e = document.activeElement as HTMLElement | null
        if (!e || e === document.body || !e.matches(':focus-visible')) return null
        const key = e.tagName + (e.getAttribute('href') ?? '') + (e.textContent ?? '').trim().slice(0, 40)
        const cs = getComputedStyle(e)
        const rgb = (c: string) => (c.match(/[\d.]+/g) ?? []).slice(0, 4).map(Number)
        const lum = ([r, g, b]: number[]) => {
          const f = (x: number) => ((x /= 255) <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)
          return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)
        }
        // The surface under the ring: the element itself for an inset ring, else the nearest opaque ancestor.
        // The hero and the closing bookend paint their ground in a child layer: forest-night.
        let surface = [16, 35, 27]
        let n: Element | null = parseFloat(cs.outlineOffset) < 0 ? e : e.parentElement
        for (; n; n = n.parentElement) {
          if (n.matches('section[aria-labelledby="hero-title"], section[data-bookend]')) break
          const c = rgb(getComputedStyle(n).backgroundColor)
          if (c.length === 3 || (c.length === 4 && c[3] >= 0.9)) {
            surface = c.slice(0, 3)
            break
          }
        }
        const ring = rgb(cs.outlineColor).slice(0, 3)
        const [a, b] = [lum(ring), lum(surface)].sort((x, y) => y - x)
        return { key, label: (e.getAttribute('aria-label') || e.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40), style: cs.outlineStyle, width: parseFloat(cs.outlineWidth), ratio: (a + 0.05) / (b + 0.05) }
      })
      if (!r) continue
      if (r.key === first) break // wrapped around to the start
      first ??= r.key
      if (seen.has(r.key)) continue
      seen.add(r.key)
      if (r.style === 'none' || r.width < 2 || r.ratio < 3) results.push(`${r.label}: ${r.style} ${r.width}px ${r.ratio.toFixed(2)}:1`)
    }
    expect(seen.size, 'tab stops visited').toBeGreaterThan(60)
    expect(results).toEqual([])
  })

  test('forced colours: buttons keep a visible boundary', async ({ page }) => {
    await page.emulateMedia({ forcedColors: 'active' })
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')
    for (const name of ['Download for Android', 'Explore Features', 'Download App']) {
      const style = await page.getByRole('link', { name, exact: true }).first().evaluate((e) => getComputedStyle(e).borderTopStyle)
      expect(style, name).toBe('solid')
    }
  })
})

test.describe('semantics for assistive technology (Phase 6)', () => {
  test('one heading for the headline, landmarks, figure caption, decorative layers hidden', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)
    await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName('Explore with confidence. Plan with intelligence.')
    await expect(page.getByRole('banner')).toHaveCount(1)
    await expect(page.getByRole('main')).toHaveCount(1)
    await expect(page.getByRole('contentinfo')).toHaveCount(1)
    const hero = page.locator('section[aria-labelledby="hero-title"]')
    await expect(hero.locator('figure > figcaption')).toContainText('Actual MLAYA screens')
    // Background, radar and device chrome are hidden; the screenshots keep their alt text.
    expect(await hero.locator('[aria-hidden="true"]').count()).toBeGreaterThan(2)
    const alts = await hero.locator('figure img').evaluateAll((imgs) => imgs.map((i) => (i as HTMLImageElement).alt))
    expect(alts.every((a) => a.length > 10)).toBe(true)
    // Callouts are toggle buttons in reading order, each described by its visible detail.
    const callouts = hero.getByRole('button', { pressed: false })
    await expect(callouts).toHaveCount(3)
    for (const b of await callouts.all()) {
      const id = await b.getAttribute('aria-describedby')
      await expect(page.locator(`#${id}`)).toBeVisible()
    }
    // The skip link reaches main.
    await page.keyboard.press('Tab')
    await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(page.locator('main#main')).toBeFocused()
  })
})
