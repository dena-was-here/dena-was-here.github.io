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
      await page.goto(route.path, { waitUntil: 'networkidle' });
      // A full-page shot includes images below the fold, which load lazily as it's taken, so
      // two shots in a row never matched (first CI run, 2026-11-30). Load them all first.
      await page.evaluate(async () => {
        const images = [...document.images];
        for (const image of images) image.loading = 'eager';
        await Promise.all(images.map((image) => image.decode().catch(() => undefined)));
        await document.fonts.ready;
      });
      // Long pages (the kit) take a while to capture twice at 2560 wide.
      await expect(page).toHaveScreenshot(`${route.name}-${viewport.name}.png`, {
        fullPage: true,
        timeout: 20_000,
      });
    });
  }
}
