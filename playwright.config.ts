import { defineConfig, devices } from '@playwright/test';

const PORT = 4173;
const CI = Boolean(process.env.CI);

/**
 * Visual regression baselines must be made in the CI Linux container (BRIEF.md 12.2), so the
 * "visual" project only exists when PLAYWRIGHT_VISUAL=1 (set in the CI workflow).
 */
const VISUAL = process.env.PLAYWRIGHT_VISUAL === '1';
const notVisual = { testIgnore: /visual\.spec\.ts/ };

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  forbidOnly: CI,
  // No retries: a flaky test gets fixed or quarantined with a note (BRIEF.md 12.7).
  retries: 0,
  // Capped locally: many parallel Firefox instances crash its software renderer on Windows.
  workers: CI ? 2 : 3,
  reporter: CI ? [['github'], ['html', { open: 'never' }]] : [['list']],
  snapshotPathTemplate: '{testDir}/__screenshots__/{testFilePath}/{arg}{ext}',
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: 'retain-on-failure',
  },
  webServer: {
    command: 'npm run preview',
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !CI,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] }, ...notVisual },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] }, ...notVisual },
    { name: 'webkit', use: { ...devices['Desktop Safari'] }, ...notVisual },
    { name: 'pixel', use: { ...devices['Pixel 7'] }, ...notVisual },
    { name: 'iphone', use: { ...devices['iPhone 15'] }, ...notVisual },
    ...(VISUAL
      ? [{ name: 'visual', use: { ...devices['Desktop Chrome'] }, testMatch: /visual\.spec\.ts/ }]
      : []),
  ],
});
