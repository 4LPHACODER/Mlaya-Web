import { expect, test, type Page } from '@playwright/test'
import { routes } from '../src/shared/config/routes'

/** Phase 7: self-hosted fonts, route-level code splitting, and every route still loading. */

const pageChunk = /\/assets\/[A-Za-z0-9]+\.frame-[\w-]+\.js$/

function track(page: Page) {
  const requests: string[] = []
  page.on('request', (r) => requests.push(r.url()))
  return requests
}

test.describe('fonts (Phase 7)', () => {
  test('come from this site, are preloaded, and render the real faces', async ({ page }) => {
    const requests = track(page)
    await page.goto('/')
    await page.evaluate(() => document.fonts.ready)
    expect(requests.filter((u) => /fonts\.(googleapis|gstatic)\.com/.test(u)), 'no Google Fonts requests').toEqual([])
    expect(requests.filter((u) => u.includes('/fonts/'))).toEqual(
      expect.arrayContaining([expect.stringContaining('/fonts/inter-latin.woff2'), expect.stringContaining('/fonts/plus-jakarta-sans-latin.woff2')]),
    )
    const loaded = await page.evaluate(() => ({
      inter: [400, 500, 600].every((w) => document.fonts.check(`${w} 16px Inter`)),
      jakarta: [500, 600, 700].every((w) => document.fonts.check(`${w} 16px "Plus Jakarta Sans"`)),
      preloads: [...document.querySelectorAll('link[rel="preload"][as="font"]')].map((l) => (l as HTMLLinkElement).crossOrigin),
    }))
    expect(loaded.inter).toBe(true)
    expect(loaded.jakarta).toBe(true)
    expect(loaded.preloads).toEqual(['anonymous', 'anonymous'])
  })

  test('the Latin-extended and Greek files download only where a page uses those characters', async ({ page }) => {
    const requests = track(page)
    await page.goto('/')
    await page.evaluate(() => document.fonts.ready)
    expect(requests.filter((u) => /latin-ext|greek/.test(u))).toEqual([])
  })
})

test('the homepage makes no failed requests to this site (favicon included)', async ({ page }) => {
  const failed: string[] = []
  page.on('response', (r) => {
    if (r.status() >= 400 && new URL(r.url()).origin === new URL(page.url() || r.url()).origin) failed.push(`${r.status()} ${r.url()}`)
  })
  await page.goto('/', { waitUntil: 'load' })
  await page.waitForTimeout(500)
  expect(failed).toEqual([])
  await expect(page.locator('link[rel="icon"]')).toHaveAttribute('type', 'image/jpeg')
})

test.describe('code splitting (Phase 7)', () => {
  test('the homepage loads no other page’s code before it settles', async ({ page }) => {
    const requests = track(page)
    await page.goto('/', { waitUntil: 'load' })
    await page.waitForTimeout(4500) // past the entrance and the hero's frame-rate check; idle preloading starts at 6 s
    expect(requests.filter((u) => pageChunk.test(u))).toEqual([])
  })

  test('pointing at a link preloads that page; idle time preloads the rest', async ({ page }) => {
    const requests = track(page)
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/', { waitUntil: 'load' })
    await page.locator('nav[aria-label="Primary"]').getByRole('link', { name: 'Features' }).hover()
    await expect.poll(() => requests.filter((u) => pageChunk.test(u)).length).toBe(1)
    await expect.poll(() => requests.filter((u) => pageChunk.test(u)).length, { timeout: 15_000 }).toBe(14) // every page except the 404
  })

  test('navigating keeps the current page on screen until the next is ready (no blank flash)', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.route(pageChunk, async (route) => {
      await new Promise((r) => setTimeout(r, 700)) // a slow connection
      await route.continue()
    })
    await page.goto('/', { waitUntil: 'load' })
    await page.evaluate(() => {
      ;(window as unknown as { blank: boolean }).blank = false
      new MutationObserver(() => {
        if (document.querySelector('[aria-busy="true"][aria-label="Loading page"]') || !document.querySelector('header[data-site-header]')) {
          ;(window as unknown as { blank: boolean }).blank = true
        }
      }).observe(document.body, { childList: true, subtree: true })
    })
    await page.locator('nav[aria-label="Primary"]').getByRole('link', { name: 'Features' }).click()
    await expect(page.locator('h1')).not.toHaveText('Explore with confidence. Plan with intelligence.', { timeout: 10_000 })
    expect(await page.evaluate(() => (window as unknown as { blank: boolean }).blank)).toBe(false)
    // Back returns to the homepage.
    await page.goBack()
    await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName('Explore with confidence. Plan with intelligence.')
  })

  test('a link to a section of another page scrolls there once that page has loaded', async ({ page }) => {
    await page.goto('/about/research#paper')
    await expect(page.locator('#paper')).toBeInViewport()
    await page.goto('/')
    await page.locator('[data-research-link]').click()
    await expect(page).toHaveURL(/\/about\/research#paper$/)
    await expect(page.locator('#paper')).toBeInViewport()
  })
})

test.describe('every route loads (Phase 7)', () => {
  test(`all ${routes.length} routes render their page from a direct visit`, async ({ page }) => {
    test.setTimeout(180_000)
    const errors: string[] = []
    page.on('pageerror', (e) => errors.push(e.message))
    for (const { path, title } of routes) {
      await page.goto(path)
      await expect(page.locator('h1').first(), path).toBeVisible()
      await expect(page.locator('h1').first(), `${path} is not the 404 page`).not.toHaveText(/taken a different route/)
      await expect(page.locator('[aria-label="Loading page"]'), path).toHaveCount(0)
      expect(await page.title(), path).toContain('MLAYA')
      expect(title).toBeTruthy()
    }
    await page.goto('/not-a-real-page')
    await expect(page.locator('h1')).toHaveText(/taken a different route/)
    expect(errors).toEqual([])
  })
})
