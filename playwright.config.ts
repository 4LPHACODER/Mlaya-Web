import { defineConfig, devices } from '@playwright/test'

/**
 * Dev-only browser testing (never bundled: Vite builds from src/ only).
 *   npm run test:e2e        regression checks (overflow, links, device stability, a11y, motion, interaction)
 *   npm run test:e2e:gpu    the same checks on GPU-composited Chromium (full ambient motion path)
 *   npm run test:baseline   screenshots + LCP/CLS baseline into e2e/baseline/
 * Runs against the production build served by `vite preview`.
 */
const PORT = 4173

export default defineConfig({
  testDir: './e2e',
  timeout: 60_000,
  fullyParallel: true,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: `http://localhost:${PORT}`,
    ...devices['Desktop Chrome'],
    // Third-party fonts and screenshots may be slow; wait for the network to settle in tests that need it.
    actionTimeout: 15_000,
  },
  webServer: {
    command: `npm run build && npx vite preview --port ${PORT} --strictPort`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: true,
    timeout: 180_000,
  },
  projects: [
    { name: 'regression', testMatch: /.*\.spec\.ts/, testIgnore: /baseline\.spec\.ts/ },
    // Same suite on GPU-composited Chromium (new headless). Falls back to software where no GPU exists.
    {
      name: 'regression-gpu',
      testMatch: /.*\.spec\.ts/,
      testIgnore: /baseline\.spec\.ts/,
      use: { channel: 'chromium', launchOptions: { args: ['--enable-gpu', '--ignore-gpu-blocklist', '--use-angle=gl'] } },
    },
    { name: 'baseline', testMatch: /baseline\.spec\.ts/, fullyParallel: false },
  ],
})
