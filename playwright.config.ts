import { defineConfig, devices } from '@playwright/test';

const port = 4322;
const desktop = { width: 1440, height: 900 };
const mobile = { width: 375, height: 800 };
// axe scans run on Chromium only. The other engines run the user journeys and layout checks.
const journeys = /(docs|layout|site)\.spec\.ts/;

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    trace: 'retain-on-failure',
  },
  projects: [
    // Set PW_CHANNEL=chrome to use an installed Chrome instead of Playwright's Chromium.
    { name: 'desktop', use: { ...devices['Desktop Chrome'], channel: process.env.PW_CHANNEL, viewport: desktop } },
    { name: 'mobile', use: { ...devices['Pixel 7'], channel: process.env.PW_CHANNEL, viewport: mobile } },
    { name: 'firefox', testMatch: journeys, use: { ...devices['Desktop Firefox'], viewport: desktop } },
    { name: 'webkit', testMatch: journeys, use: { ...devices['Desktop Safari'], viewport: desktop } },
    { name: 'mobile-webkit', testMatch: journeys, use: { ...devices['iPhone 15'], viewport: mobile } },
  ],
  webServer: {
    command: 'node tests/e2e/server.mjs',
    url: `http://127.0.0.1:${port}`,
    env: { PORT: String(port) },
    reuseExistingServer: !process.env.CI,
  },
});
