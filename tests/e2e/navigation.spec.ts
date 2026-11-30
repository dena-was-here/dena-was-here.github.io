/**
 * The shell: client-side navigation, focus, title, announcements, Back/Forward, scroll
 * restoration and page transitions (BRIEF.md sections 6, 7 and 13 step 3).
 */
import { expect, test, type Page } from '@playwright/test';

/**
 * Waits for hydration and for the header's lazily loaded menu, so client-side routing and
 * the menu are live.
 */
async function ready(page: Page) {
  await expect(page.locator('header[data-enhanced]').first()).toBeAttached();
  await expect(page.locator('header button[aria-label="Menu"]').first()).toBeAttached();
}

/** Uses the main nav, or the menu if the header is narrow. */
async function navTo(page: Page, label: string) {
  const menu = page.getByRole('button', { name: 'Menu', exact: true });
  if (await menu.isVisible()) {
    await menu.click();
    await page.getByRole('dialog').getByRole('link', { name: label, exact: true }).click();
  } else {
    await page
      .getByRole('navigation', { name: 'Main' })
      .getByRole('link', { name: label, exact: true })
      .click();
  }
}

const announcer = (page: Page) => page.locator('[data-route-announcer]');
const curtain = (page: Page) => page.locator('[data-page-transition="site"]');
/**
 * Goes home (Work) from the keyboard, through the menu when the header is narrow. Focuses
 * without scrolling, so a test can check scroll restoration afterwards.
 */
async function keyboardHome(page: Page) {
  const focusAndEnter = async (target: ReturnType<Page['getByRole']>) => {
    await target.evaluate((el: HTMLElement) => el.focus({ preventScroll: true }));
    await page.keyboard.press('Enter');
  };
  // Scoped to the site header: the kit page has example menus and navs of its own.
  const header = page.getByRole('banner');
  const menu = header.getByRole('button', { name: 'Menu', exact: true });
  if (await menu.isVisible()) {
    await focusAndEnter(menu);
    await focusAndEnter(page.getByRole('dialog').getByRole('link', { name: 'Work', exact: true }));
  } else {
    await focusAndEnter(
      page
        .getByRole('navigation', { name: 'Main' })
        .getByRole('link', { name: 'Work', exact: true }),
    );
  }
}

test.describe('navigation', () => {
  test('moves focus to the new h1, updates the title and announces it', async ({ page }) => {
    await page.goto('/');
    await ready(page);
    await navTo(page, 'CV');
    await expect(page).toHaveURL(/\/cv$/);
    await expect(page.locator('main h1')).toBeFocused();
    await expect(page).toHaveTitle('CV | Dena Emanuel');
    await expect(announcer(page)).toHaveText('CV | Dena Emanuel');
  });

  test('works from the keyboard', async ({ page }) => {
    await page.goto('/cv');
    await ready(page);
    // Work in the Main nav (or the menu, on phones) is the way home.
    await keyboardHome(page);
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator('main h1')).toBeFocused();
  });

  test('Back and Forward work, move focus, and restore scroll position', async ({ page }) => {
    await page.goto('/kit');
    await ready(page);
    // Scroll partway down the long kit page, then leave from the keyboard without scrolling.
    await page.evaluate(() => window.scrollTo(0, 3000));
    const before = await page.evaluate(() => window.scrollY);
    expect(before).toBeGreaterThan(2500);
    await keyboardHome(page);
    await expect(page).toHaveURL(/\/$/);

    await page.goBack();
    await expect(page).toHaveURL(/\/kit$/);
    await expect(page.locator('main h1')).toBeFocused();
    await expect(announcer(page)).toHaveText('Kit: living style guide');
    await expect
      .poll(async () => Math.abs((await page.evaluate(() => window.scrollY)) - before))
      .toBeLessThan(50);

    await page.goForward();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator('main h1')).toBeFocused();
  });

  test('the transition never blocks: hidden from AT, click-through, gone within a second', async ({
    page,
  }) => {
    // Start on a case study, so both pages we visit are new.
    await page.goto('/work/numerik');
    await ready(page);
    await navTo(page, 'CV');

    // Mid-transition: the curtain is decorative and lets clicks through.
    await expect(curtain(page)).toHaveAttribute('aria-hidden', 'true');
    await expect(curtain(page)).toHaveCSS('pointer-events', 'none');
    await expect(page.locator('main h1')).toHaveText('CV');

    // Clicking straight through to another page mid-wipe works.
    await navTo(page, 'Work');
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator('main h1')).toHaveText('Work');

    // Fully revealed (every pixel faded out) in under a second.
    await page.waitForTimeout(1000);
    const visible = await curtain(page).evaluate(
      (el) =>
        [...el.children].filter((tile) => parseFloat(getComputedStyle(tile).opacity) > 0.01).length,
    );
    expect(visible).toBe(0);
  });

  test('the transition plays both ways, back to the first page too', async ({ page }) => {
    await page.goto('/');
    await ready(page);
    await navTo(page, 'CV');
    await expect(page).toHaveURL(/\/cv$/);
    await navTo(page, 'Work');
    await expect(page).toHaveURL(/\/$/);
    await expect(curtain(page)).toHaveCount(1);
  });

  test('reduced motion: no curtain, content just arrives', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await ready(page);
    await navTo(page, 'CV');
    await expect(page.locator('main h1')).toHaveText('CV');
    await expect(curtain(page)).toHaveCount(0);
  });

  test('without JS, plain links still navigate', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto('/');
    await page
      .getByRole('navigation', { name: 'Main' })
      .getByRole('link', { name: 'CV', exact: true })
      .click();
    await expect(page).toHaveURL(/\/cv$/);
    await expect(page.locator('main h1')).toHaveText('CV');
    await context.close();
  });
});

test('Contact in the header jumps to "Get in touch" in the footer, on any page', async ({
  page,
}) => {
  // networkidle: on phones, wait for the menu to load before choosing menu or nav.
  await page.goto('/cv', { waitUntil: 'networkidle' });
  await navTo(page, 'Contact');
  await expect(page).toHaveURL(/\/cv#contact$/);
  const getInTouch = page.getByRole('region', { name: 'Get in touch' });
  await expect(getInTouch).toBeInViewport();
  // The menu (on phones) has closed, and the heading isn't hidden under the sticky header.
  await expect(page.getByRole('dialog')).toHaveCount(0);
  const headingTop = await getInTouch
    .getByRole('heading', { name: 'Get in touch' })
    .evaluate((el) => el.getBoundingClientRect().top);
  const headerBottom = await page
    .getByRole('banner')
    .evaluate((el) => el.getBoundingClientRect().bottom);
  expect(headingTop).toBeGreaterThanOrEqual(headerBottom - 1);
  // Tab carries on from there: the first stop is in the footer's contact links.
  await page.keyboard.press('Tab');
  await expect(page.locator(':focus')).toHaveAttribute('href', /^mailto:/);
});
