/**
 * Liquid layout: no horizontal overflow and nothing clipped across the viewport matrix,
 * plus reflow at 320px with 200% text and the WCAG 1.4.12 text-spacing override
 * (BRIEF.md sections 5 and 12.2).
 */
import { expect, test, type Page } from '@playwright/test';
import { routes } from './routes';

const WIDTHS = [320, 375, 768, 1024, 1440, 1920, 2560, 3440];
const LANDSCAPE_PHONE = { width: 844, height: 390 };

/** WCAG 1.4.12 text spacing, as injected by the standard bookmarklet. */
const TEXT_SPACING = `
  * {
    line-height: 1.5 !important;
    letter-spacing: 0.12em !important;
    word-spacing: 0.16em !important;
  }
  p { margin-block-end: 2em !important; }
`;

async function overflowReport(page: Page) {
  return page.evaluate(() => {
    const doc = document.documentElement;
    const horizontal = doc.scrollWidth > doc.clientWidth + 1;
    const clipped = [...document.querySelectorAll('body *')]
      .filter((el) => {
        if (el.closest('.visually-hidden, [data-allow-clip], [aria-hidden="true"]')) return false;
        const cs = getComputedStyle(el);
        // Visually hidden text is clipped on purpose (e.g. React Aria's VisuallyHidden).
        if (cs.clipPath === 'inset(50%)' || cs.clip === 'rect(0px, 0px, 0px, 0px)') return false;
        if (!/hidden|clip/.test(`${cs.overflowX} ${cs.overflowY}`)) return false;
        return el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1;
      })
      .map((el) => el.outerHTML.slice(0, 100));
    return { horizontal, scrollWidth: doc.scrollWidth, clientWidth: doc.clientWidth, clipped };
  });
}

for (const route of routes) {
  test.describe(`layout ${route.path}`, () => {
    for (const width of WIDTHS) {
      test(`no overflow at ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(route.path);
        const report = await overflowReport(page);
        expect(report.horizontal, JSON.stringify(report)).toBe(false);
        expect(report.clipped).toEqual([]);
      });
    }

    test('no overflow on a landscape phone', async ({ page }) => {
      await page.setViewportSize(LANDSCAPE_PHONE);
      await page.goto(route.path);
      const report = await overflowReport(page);
      expect(report.horizontal, JSON.stringify(report)).toBe(false);
      expect(report.clipped).toEqual([]);
    });

    test('reflows at 320px with 200% text and WCAG text spacing', async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 640 });
      await page.goto(route.path);
      await page.evaluate(() => {
        document.documentElement.style.setProperty('font-size', '200%');
      });
      await page.addStyleTag({ content: TEXT_SPACING });
      const report = await overflowReport(page);
      expect(report.horizontal, JSON.stringify(report)).toBe(false);
      expect(report.clipped).toEqual([]);
    });
  });
}
