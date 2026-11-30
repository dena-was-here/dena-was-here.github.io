/** Works without JavaScript: prerendered content and links (BRIEF.md sections 3 and 12.2). */
import { expect, test } from '@playwright/test';
import { routes } from './routes';

test.use({ javaScriptEnabled: false });

for (const route of routes) {
  test(`renders without JS: ${route.path}`, async ({ page, request }) => {
    const response = await page.goto(route.path);
    expect(response?.status()).toBe(200);
    await expect(page.locator('h1')).toBeVisible();
    expect((await page.locator('main').innerText()).trim().length).toBeGreaterThan(0);

    const hrefs = await page
      .locator('a[href^="/"]')
      .evaluateAll((links) => [...new Set(links.map((a) => a.getAttribute('href') ?? ''))]);
    for (const href of hrefs) {
      const res = await request.get(href);
      expect(res.status(), href).toBe(200);
    }
  });
}
