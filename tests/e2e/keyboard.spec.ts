/**
 * Keyboard: logical order, visible focus, no traps (BRIEF.md sections 6 and 12.2).
 * Route-change focus, Escape-closes-dialog and slider keys are added with those
 * features in steps 3 and 5.
 */
import { expect, test } from '@playwright/test';
import { canTabToLinks, NO_LINK_TABBING, tabKey } from './keys';
import { routes } from './routes';

const MAX_TABS = 200;

interface FocusInfo {
  key: string;
  isBody: boolean;
  outlineWidth: number;
  outlineStyle: string;
  boxShadow: string;
}

for (const route of routes) {
  test.describe(`keyboard ${route.path}`, () => {
    test('nothing uses a positive tabindex', async ({ page }) => {
      await page.goto(route.path);
      await expect(page.locator('[tabindex]:not([tabindex="0"]):not([tabindex^="-"])')).toHaveCount(
        0,
      );
    });

    test('every focus stop shows a visible focus indicator, and Tab never gets trapped', async ({
      page,
      browserName,
    }) => {
      test.skip(!(await canTabToLinks(page, browserName)), NO_LINK_TABBING);
      await page.goto(route.path);
      const seen: string[] = [];
      let escaped = false;

      for (let i = 0; i < MAX_TABS; i++) {
        await page.keyboard.press(tabKey(browserName));
        const info = await page.evaluate((): FocusInfo => {
          const el = document.activeElement as HTMLElement | null;
          if (!el || el === document.body) {
            return { key: 'body', isBody: true, outlineWidth: 0, outlineStyle: '', boxShadow: '' };
          }
          const cs = getComputedStyle(el);
          return {
            // A unique id per element (descriptions alone can collide, e.g. two hidden inputs).
            key: (el.dataset.tabProbe ??= String(
              document.querySelectorAll('[data-tab-probe]').length,
            )),
            isBody: false,
            outlineWidth: parseFloat(cs.outlineWidth),
            outlineStyle: cs.outlineStyle,
            boxShadow: cs.boxShadow,
          };
        });

        if (info.isBody || info.key === seen[0]) {
          escaped = true;
          break;
        }

        // Headless Firefox keeps focus on the last element when you Tab off the end of the
        // page. That's only "the end" if it really is the last tabbable element on the page;
        // getting stuck anywhere else is a trap and fails below.
        if (info.key === seen[seen.length - 1]) {
          escaped = await page.evaluate(() => {
            const tabbable = [
              ...document.querySelectorAll<HTMLElement>(
                'a[href], button, input, select, textarea, summary, [tabindex]:not([tabindex^="-"])',
              ),
            ].filter((el) => !el.matches(':disabled') && el.getClientRects().length > 0);
            return tabbable.at(-1) === document.activeElement;
          });
          break;
        }

        const visible =
          (info.outlineStyle !== 'none' && info.outlineWidth >= 2) || info.boxShadow !== 'none';
        expect(visible, `focus indicator on ${info.key}`).toBe(true);
        seen.push(info.key);
      }

      expect(escaped, `Tab was still cycling inside the page after ${MAX_TABS} presses`).toBe(true);
      // Guard against a vacuous pass: every route has at least the skip link.
      expect(seen.length, 'Tab never reached anything').toBeGreaterThan(0);
    });
  });
}
