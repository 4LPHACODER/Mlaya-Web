import test from 'node:test'
import assert from 'node:assert/strict'
import { heroCopy, headlineText, heroDevices } from '../src/mEGAy9iVHeaQqg6f48jaNo.frame/components/hero/heroContent.ts'
import { screenshots, SCREENSHOT_WIDTHS } from '../src/shared/data/screenshots.ts'
import { existsSync } from 'node:fs'

test('headline is preserved verbatim', () => {
  assert.equal(headlineText, 'Explore with confidence. Plan with intelligence.')
})

test('calls to action keep their destinations', () => {
  assert.equal(heroCopy.primaryCta.to, '/download')
  assert.equal(heroCopy.secondaryCta.to, '/features')
})

test('hero shows three real screenshots, one per position, dashboard in front', () => {
  assert.deepEqual(heroDevices.map((d) => d.position), ['left', 'center', 'right'])
  assert.equal(heroDevices.find((d) => d.position === 'center').screenshot, 'dashboard')
  for (const d of heroDevices) assert.ok(d.screenshot in screenshots, `${d.screenshot} is a known screenshot`)
  assert.equal(new Set(heroDevices.map((d) => d.screenshot)).size, 3)
})

test('every screenshot is self-hosted with all responsive files present', () => {
  for (const s of Object.values(screenshots)) {
    assert.ok(s.file, `${s.id} has a file stem`)
    assert.ok(existsSync(`public${s.src}`), `public${s.src}`)
    for (const w of SCREENSHOT_WIDTHS) for (const ext of ['avif', 'webp']) assert.ok(existsSync(`public/screens/${s.file}-${w}.${ext}`), `${s.file}-${w}.${ext}`)
    assert.equal(s.width / s.height, 1080 / 2460, `${s.id} keeps its proportions`)
  }
})
