/** Semantic structure of every route (BRIEF.md sections 6 and 12.2). */
import { expect, test } from '@playwright/test';
import { canTabToLinks, NO_LINK_TABBING, tabKey } from './keys';
import { routes } from './routes';

for (const route of routes) {
  test.describe(`structure ${route.path}`, () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(route.path);
    });

    test('has exactly one h1', async ({ page }) => {
      await expect(page.locator('h1')).toHaveCount(1);
    });

    test('never skips a heading level', async ({ page }) => {
      const levels = await page
        .locator('h1, h2, h3, h4, h5, h6')
        .evaluateAll((els) => els.map((el) => Number(el.tagName.slice(1))));
      const skips = levels.flatMap((level, i) =>
        i > 0 && level > (levels[i - 1] ?? 1) + 1 ? [`h${levels[i - 1]} -> h${level}`] : [],
      );
      expect(skips).toEqual([]);
    });

    test('has one <main id="main">', async ({ page }) => {
      await expect(page.locator('main')).toHaveCount(1);
      await expect(page.locator('main')).toHaveAttribute('id', 'main');
    });

    test('labels every <nav>', async ({ page }) => {
      const unlabelled = await page
        .locator('nav')
        .evaluateAll(
          (navs) =>
            navs.filter((n) => !n.getAttribute('aria-label') && !n.getAttribute('aria-labelledby'))
              .length,
        );
      expect(unlabelled).toBe(0);
    });

    test('is in New Zealand English', async ({ page }) => {
      await expect(page.locator('html')).toHaveAttribute('lang', 'en-NZ');
    });

    test('has a title and a meta description', async ({ page }) => {
      expect((await page.title()).trim()).not.toBe('');
      const description = await page.locator('meta[name="description"]').getAttribute('content');
      expect(description?.trim()).toBeTruthy();
    });

    test('skip link is the first focusable element', async ({ page, browserName }) => {
      test.skip(!(await canTabToLinks(page, browserName)), NO_LINK_TABBING);
      await page.keyboard.press(tabKey(browserName));
      const focused = page.locator(':focus');
      await expect(focused).toHaveAttribute('href', '#main');
      await expect(focused).toBeInViewport();
    });

    test('noindex matches the route list', async ({ page }) => {
      const robots = page.locator('meta[name="robots"][content*="noindex"]');
      await expect(robots).toHaveCount(route.indexable ? 0 : 1);
    });
  });
}

test('titles and descriptions are unique across routes', async ({ page }) => {
  const titles: string[] = [];
  const descriptions: string[] = [];
  for (const route of routes) {
    await page.goto(route.path);
    titles.push(await page.title());
    descriptions.push(
      (await page.locator('meta[name="description"]').getAttribute('content')) ?? '',
    );
  }
  expect(new Set(titles).size).toBe(titles.length);
  expect(new Set(descriptions).size).toBe(descriptions.length);
});
