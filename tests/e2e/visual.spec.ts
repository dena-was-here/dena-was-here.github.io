/**
 * Visual regression of key routes at three viewports (BRIEF.md section 12.2).
 * Runs only in the CI Linux container (PLAYWRIGHT_VISUAL=1), where baselines are made.
 * Never update baselines without showing Dena the diff (BRIEF.md 12.7).
 * Light theme only for now; add dark when it ships.
 */
import { expect, test } from '@playwright/test';
import { routes } from './routes';

const VIEWPORTS = [
  { name: 'mobile', width: 375, height: 812 },
  { name: 'laptop', width: 1440, height: 900 },
  { name: 'wide', width: 2560, height: 1440 },
];

for (const route of routes) {
  for (const viewport of VIEWPORTS) {
    test(`visual ${route.name} @ ${viewport.name}`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.setViewportSize(viewport);
      await page.goto(route.path);
      await page.evaluate(() => document.fonts.ready);
      await expect(page).toHaveScreenshot(`${route.name}-${viewport.name}.png`, { fullPage: true });
    });
  }
}
