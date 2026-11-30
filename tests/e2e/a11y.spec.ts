/**
 * axe scan of every route (and so every /kit example) in every display mode
 * (BRIEF.md section 12.2). Mobile and desktop come from the Playwright projects.
 */
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { routes } from './routes';

const WCAG_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

type Media = Parameters<Page['emulateMedia']>[0];
const modes: { name: string; media: Media }[] = [
  { name: 'light', media: { colorScheme: 'light' } },
  // Light only ships for now; this keeps dark covered the day it lands.
  { name: 'dark', media: { colorScheme: 'dark' } },
  { name: 'reduced motion', media: { reducedMotion: 'reduce' } },
  { name: 'forced colours', media: { forcedColors: 'active' } },
];

for (const route of routes) {
  for (const mode of modes) {
    test(`axe ${route.path} (${mode.name})`, async ({ page }) => {
      await page.emulateMedia(mode.media);
      await page.goto(route.path);
      const results = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
      const summary = results.violations.map(
        (v) =>
          `${v.id} (${v.impact}): ${v.help} -> ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`,
      );
      expect(summary).toEqual([]);
    });
  }
}
