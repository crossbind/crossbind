// @ts-check
const { defineConfig, devices } = require('@playwright/test');

/**
 * @see https://playwright.dev/docs/test-configuration
 */
// CROSSBIND_E2E_PORT lets sequential/parallel e2e runs give each project a unique free
// port (avoids teardown races on the shared default).
const port = process.env.CROSSBIND_E2E_PORT || '8787';

module.exports = defineConfig({
  testDir: './e2e',
  // Long enough for the expect's wait: a first dev compile with a cold cache took 46 s on Windows.
  timeout: 60 * 1000,
  expect: {
    timeout: 50000,
  },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,

  reporter: 'html',

  use: {
    baseURL: `http://localhost:${port}`,
    trace: 'on-first-retry',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],

  /* Run your local dev server before starting the tests */
  webServer: {
    command: `pnpm run dev --port ${port}`,
    url: `http://localhost:${port}`,
    reuseExistingServer: !process.env.CI,
  },
});
