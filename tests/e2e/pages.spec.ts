/**
 * Page-level behaviour: 404s, the case study template, the work list, the CV and footer.
 */
import { expect, test } from '@playwright/test';
import { pages } from '../../src/content/pages';
import { routes } from './routes';

test('an unknown address returns a real 404 with the not-found page', async ({ page }) => {
  const response = await page.goto('/no-such-page');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1, name: pages.notFound.heading })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Go to the home page' })).toHaveAttribute(
    'href',
    '/',
  );
});

test('the case study is an article with hero, chapters in order, and a next link', async ({
  page,
}) => {
  await page.goto('/work/numerik');
  const article = page.getByRole('article');
  await expect(article).toHaveCount(1);
  await expect(article.getByRole('heading', { level: 1 })).toHaveText('Numerik design system');
  const chapters = await article.locator('h2').allTextContents();
  expect(chapters).toEqual([
    'What I did', // The expertise chips under the outcome.
    'The starting point',
    'What I built',
    'Keeping design and code in step',
    'What changed',
    "What I'd do differently",
  ]);
  await expect(page.getByRole('navigation', { name: 'Breadcrumb' })).toBeVisible();
  // Previous and next follow the folder order, wrapping round: before 01 Numerik comes the
  // last study (05 Teeny Rockers), after it 02 Ask Numerik.
  const more = page.getByRole('navigation', { name: 'More case studies' });
  await expect(more.getByRole('link')).toHaveText(['Teeny Rockers', /Ask Numerik/]);
});

test('the case study accent is applied and contrast-checked', async ({ page }) => {
  await page.goto('/work/teeny-rockers');
  const accent = await page
    .getByRole('article')
    .evaluate((el) => (el as HTMLElement).style.getPropertyValue('--color-accent'));
  // Teeny Rockers' source accent is the logo's hot pink; whatever it was, it arrives as a
  // contrast-adjusted oklch colour.
  expect(accent).toMatch(/^oklch\(/);
  expect(accent).not.toBe('#ec008c');
});

test('home: a greeting and intro, expertise chips that open the matching work, and the work', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.locator('main h1')).toHaveText("Hi, I'm Dena");
  await expect(
    page.getByText(/^Design Lead at Numerik.*Open to senior product design/),
  ).toBeVisible();
  const titles = page
    .getByRole('main')
    .getByRole('list')
    .filter({ hasText: 'Design engineer' })
    .getByRole('listitem');
  await expect(titles).toHaveText(['Senior product designer', 'UI/UX designer', 'Design engineer']);
  await expect(page.getByText(/^15\+ years making complex software feel simple/)).toBeVisible();
  const chips = page.getByRole('region', { name: 'What I do' }).getByRole('listitem');
  await expect(chips).toHaveCount(10);
  const featured = page.getByRole('region', { name: 'Selected work' });
  const studies = routes.filter((route) => route.path.startsWith('/work/'));
  // At most four on the home page; the rest are a link away.
  await expect(featured.getByRole('article')).toHaveCount(Math.min(studies.length, 4));
  await expect(featured.getByRole('link', { name: 'See all case studies' })).toHaveAttribute(
    'href',
    '/work',
  );

  await page
    .getByRole('region', { name: 'What I do' })
    .getByRole('link', { name: 'Design systems' })
    .click();
  await expect(page).toHaveURL(/\/work\?expertise=design-systems$/);
  await expect(page.getByText('Showing the case studies for Design systems.')).toBeVisible();
  const list = page.getByRole('region', { name: 'Selected projects' });
  await expect(list.getByRole('link', { name: /Numerik design system/ })).toBeVisible();
  await expect(list.getByRole('link', { name: /Teeny Rockers/ })).toHaveCount(0);

  await page.getByRole('link', { name: 'Show all case studies' }).click();
  await expect(page).toHaveURL(/\/work$/);
  await expect(list.getByRole('link', { name: /Teeny Rockers/ })).toBeVisible();
});

test('a case study lists what it shows as labels, not links', async ({ page }) => {
  await page.goto('/work/herding-meeple');
  const list = page
    .getByRole('heading', { name: 'What I did' })
    .locator('xpath=following-sibling::ul[1]');
  await expect(list.getByText('Accessibility')).toBeVisible();
  await expect(list.getByRole('link')).toHaveCount(0);
});

test('Work: every case study listed, linking to it', async ({ page }) => {
  await page.goto('/work');
  await expect(page.locator('main h1')).toHaveText('Work');
  const work = page.getByRole('region', { name: 'Selected projects' });
  // One article per case study page in the route list.
  const studies = routes.filter((route) => route.path.startsWith('/work/'));
  await expect(work.getByRole('article')).toHaveCount(studies.length);
  await expect(work.getByRole('link', { name: 'Numerik design system' })).toHaveAttribute(
    'href',
    '/work/numerik',
  );
});

test('Work stays the current page in the nav on a case study', async ({ page, isMobile }) => {
  test.skip(isMobile, 'The main nav is behind the menu button on phones.');
  await page.goto('/work/numerik');
  await expect(
    page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Work' }),
  ).toHaveAttribute('aria-current', 'page');
});

test('the CV opens with the about story', async ({ page }) => {
  await page.goto('/cv');
  await expect(page.locator('main h1')).toHaveText('CV');
  await expect(page.getByText("Hi, I'm Dena.")).toBeVisible();
});

test('every page ends with the same way to get in touch: email, phone, LinkedIn', async ({
  page,
}) => {
  for (const path of ['/', '/cv', '/work/teeny-rockers', '/404']) {
    await page.goto(path);
    const signOff = page.getByRole('contentinfo').getByRole('region', { name: 'Get in touch' });
    await expect(signOff.getByRole('link', { name: /@/ })).toHaveAttribute('href', /^mailto:/);
    await expect(signOff.locator('a[href^="tel:"]')).toBeVisible();
    await expect(signOff.getByRole('button', { name: 'Copy email address' })).toBeVisible();
    await expect(signOff.getByRole('button', { name: 'Copy phone number' })).toBeVisible();
    await expect(signOff.getByRole('link', { name: /LinkedIn/ })).toBeVisible();
    // No CV button: CV is in the sticky header's nav.
    await expect(signOff.getByRole('link', { name: 'My CV' })).toHaveCount(0);
  }
});

test('the Contact page is gone, and nothing links to it', async ({ page }) => {
  const response = await page.goto('/contact');
  expect(response?.status()).toBe(404);
  await page.goto('/');
  await expect(page.locator('a[href="/contact"]')).toHaveCount(0);
});

test('case study text stays charcoal; its colour is in the pixels', async ({ page }) => {
  const colour = (selector: string) =>
    page
      .locator(selector)
      .first()
      .evaluate((el) => getComputedStyle(el).color);
  await page.goto('/cv');
  const charcoal = await colour('main h1');
  await page.goto('/work/teeny-rockers');
  expect(await colour('main h1')).toBe(charcoal);
  expect(await colour('main h2')).toBe(charcoal);
  // The study's pixels are drawn in its accent, not the site palette.
  await expect(page.locator('article [data-pixels]')).toHaveClass(/accent/);
});

test('page pixels sit hard in the corners: top right, and bottom right of the footer', async ({
  page,
}) => {
  await page.goto('/');
  const edges = await page.evaluate(() => {
    const top = document.querySelector('[data-page-corner] [data-pixels]')?.getBoundingClientRect();
    const foot = document.querySelector('footer [data-pixels]')?.getBoundingClientRect();
    const footer = document.querySelector('footer')?.getBoundingClientRect();
    // The page's own right edge (inside any space the browser keeps for the scrollbar).
    const width = document.body.getBoundingClientRect().right;
    return {
      top: top && [Math.round(top.top + scrollY), Math.round(width - top.right)],
      foot: foot &&
        footer && [Math.round(footer.bottom - foot.bottom), Math.round(width - foot.right)],
    };
  });
  expect(edges.top).toEqual([0, 0]);
  expect(edges.foot).toEqual([0, 0]);
});

test('a work row lights up on hover or focus: tint, and its pixel tile grows', async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, 'Hover is for a mouse or trackpad; touch gets the plain row.');
  await page.emulateMedia({ reducedMotion: 'reduce' }); // No pop-in to wait for.
  await page.goto('/work');
  const row = page.getByRole('region', { name: 'Selected projects' }).getByRole('article').first();
  const extra = row.locator('[data-pixels] [data-extra]').first();
  const tint = () => row.evaluate((el) => getComputedStyle(el).backgroundColor);
  const resting = await tint();
  await expect(extra).toHaveCSS('opacity', '0');

  await row.hover();
  await expect.poll(tint).not.toBe(resting);
  await expect(extra).toHaveCSS('opacity', '1');

  await page.locator('header').hover();
  await expect.poll(tint).toBe(resting);
  await row.getByRole('link').focus();
  await expect(extra).toHaveCSS('opacity', '1');
});

test('the pixels are decoration, hidden from assistive tech', async ({ page }) => {
  await page.goto('/work');
  const pixels = page.locator('[data-pixels]');
  expect(await pixels.count()).toBeGreaterThan(2);
  for (const element of await pixels.all()) {
    expect(await element.evaluate((el) => el.closest('[aria-hidden="true"]') !== null)).toBe(true);
  }
});

test('case study images open larger, at actual size too, and close back to the image', async ({
  page,
}) => {
  const viewerLoads: string[] = [];
  page.on('request', (request) => {
    if (request.url().includes('LightboxDialog')) viewerLoads.push(request.url());
  });
  // networkidle: the study's own code (a separate chunk) has loaded, so the image responds.
  // On a slow machine an earlier click lands before it has, and does nothing.
  await page.goto('/work/numerik', { waitUntil: 'networkidle' });
  // The viewer's code waits until someone heads for an image.
  expect(viewerLoads).toEqual([]);

  const image = page.getByRole('button', { name: /^View larger: The component library in Figma/ });
  await image.scrollIntoViewIfNeeded();
  await image.click();
  const dialog = page.getByRole('dialog', { name: /^The component library in Figma/ });
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText('The library is split into pages');

  await dialog.getByRole('button', { name: 'Actual size' }).click();
  const area = dialog.getByRole('region', { name: /at actual size$/ });
  // Wider than the screen at actual size, so it scrolls.
  await expect.poll(() => area.evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(true);

  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(image).toBeFocused();
});

test('switching the CV focus slides the pill and the expertise as one View Transition', async ({
  page,
  browserName,
}) => {
  test.skip(
    browserName !== 'chromium',
    'Slows animations down through the Chrome DevTools protocol',
  );
  // The slide only lasts ~0.4s; run animations at a tenth of their speed while we look, so a
  // busy test machine can't miss it.
  const devtools = await page.context().newCDPSession(page);
  await devtools.send('Animation.enable');
  const speed = (playbackRate: number) =>
    devtools.send('Animation.setPlaybackRate', { playbackRate });
  // What's animating right now, by View Transition part (group = movement, old/new = fades).
  const animating = () =>
    page.evaluate(() =>
      document
        .getAnimations()
        .map((animation) => (animation.effect as KeyframeEffect | null)?.pseudoElement ?? '')
        .filter((part) => part.startsWith('::view-transition-')),
    );

  await page.goto('/cv');
  // Two elements sharing a name would make the browser skip the transition, silently.
  const names = await page.evaluate(() =>
    [...document.querySelectorAll('*')]
      .map((el) => getComputedStyle(el).viewTransitionName)
      .filter((name) => name && name !== 'none'),
  );
  expect(new Set(names).size).toBe(names.length);

  const group = page.getByRole('radiogroup', { name: 'Show expertise for' });
  await speed(0.1);
  await group.getByText('UI design').click();
  const sliding = async (prefix: string) =>
    (await animating()).some((part) => part.startsWith(`::view-transition-group(${prefix}`));
  await expect.poll(() => sliding('pill-')).toBe(true);
  expect(await sliding('expertise-')).toBe(true);

  // Reduced motion: nothing slides; only the cross-fades are left.
  await speed(1);
  await expect.poll(animating).toEqual([]);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await speed(0.1);
  await group.getByText('Product design').click();
  await expect.poll(async () => (await animating()).length).toBeGreaterThan(0);
  const reduced = await animating();
  expect(reduced.filter((part) => part.startsWith('::view-transition-group('))).toEqual([]);
  await speed(1);
});

test('the CV expertise can be focused on a role, and each focus has its own link', async ({
  page,
}) => {
  const headings = () =>
    page
      .getByRole('region', { name: 'Expertise' })
      .getByRole('list')
      .first()
      .getByRole('heading', { level: 3 })
      .allTextContents();

  await page.goto('/cv?focus=ui');
  const group = page.getByRole('radiogroup', { name: 'Show expertise for' });
  await expect(group.getByRole('radio', { name: 'UI design' })).toBeChecked();
  await expect
    .poll(headings)
    .toEqual([
      'UI & visual design',
      'Interaction & information architecture',
      'Accessibility',
      'Design systems',
      'HTML & CSS',
      'UX',
    ]);

  await group.getByText('Product design').click();
  await expect(page).toHaveURL(/\/cv\?focus=product$/);
  await expect
    .poll(async () => (await headings()).slice(0, 3))
    .toEqual(['UI & visual design', 'Design systems', 'Complex domains']);
  const more = page.getByRole('button', { name: /^Show \d+ more$/ });
  await more.click();
  await expect(page.getByRole('list', { name: 'More expertise' })).toContainText(
    'Interaction & information architecture',
  );

  await group.getByText('Leadership').click();
  await expect(page).toHaveURL(/\/cv\?focus=leadership$/);
  await expect
    .poll(async () => (await headings()).slice(0, 2))
    .toEqual(['Management & leadership', 'Product ownership']);

  await group.getByText('All', { exact: true }).click();
  await expect(page).toHaveURL(/\/cv$/);
  await expect(more).toHaveCount(0);
  await expect.poll(async () => (await headings()).length).toBe(10);
});

test('corner pixels stay on top of the header after moving between pages', async ({ page }) => {
  const cornerOnTop = () =>
    page.evaluate(() => {
      const cluster = document.querySelector('[data-page-corner] [data-pixels]');
      if (!cluster) return false;
      const box = cluster.getBoundingClientRect();
      // The corner lets clicks through (pointer-events: none), so hit-testing would skip it:
      // switch that off just while checking what's painted on top.
      const corner = cluster.closest<HTMLElement>('[data-page-corner]');
      corner?.style.setProperty('pointer-events', 'auto');
      // Every point across the top row of the corner should hit the pixels, not the header.
      const onTop = [0.1, 0.5, 0.9].every((x) => {
        const hit = document.elementFromPoint(box.left + box.width * x, box.top + 2);
        return hit?.closest('[data-page-corner]') !== null;
      });
      corner?.style.removeProperty('pointer-events');
      return onTop;
    });

  await page.goto('/');
  await expect.poll(cornerOnTop).toBe(true);
  // Start on the CV, then go home with the site name in the header.
  await page.goto('/cv', { waitUntil: 'networkidle' });
  await page
    .getByRole('banner')
    .getByRole('link', { name: /^Dena Emanuel ?, home$/ })
    .click();
  await expect(page).toHaveURL(/\/$/);
  await expect.poll(cornerOnTop, { timeout: 3000 }).toBe(true);
});

test('wide figures line up with the text and stay on the page', async ({ page }) => {
  await page.goto('/work/numerik');
  const result = await page.evaluate(() => {
    const figure = [...document.querySelectorAll('figure')].find((f) =>
      f.querySelector('img')?.alt.startsWith('The component library'),
    );
    const section = figure?.closest('section');
    const text = section?.querySelector(':scope p');
    if (!figure || !text) return null;
    const box = figure.getBoundingClientRect();
    return {
      startsWithText: Math.abs(box.left - text.getBoundingClientRect().left) < 1,
      onPage: box.left >= 0 && box.right <= document.documentElement.clientWidth,
      noSideScroll: document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    };
  });
  expect(result).toEqual({ startsWithText: true, onPage: true, noSideScroll: true });
});

test('bots are turned away, except link previews; every page is noindex', async ({
  page,
  request,
}) => {
  const robots = await (await request.get('/robots.txt')).text();
  // Everyone else is disallowed, and that's the last rule in the file.
  expect(robots).toMatch(/User-agent: \*\s+Disallow: \/\s*$/);
  // Only link-preview fetchers are let in, never a search engine or AI crawler.
  const allowed = robots
    .split(/\n\s*\n/)
    .filter((group) => /^Allow: \/$/m.test(group))
    .flatMap((group) => [...group.matchAll(/^User-agent: (\S+)/gm)].map((match) => match[1]));
  expect(allowed.length).toBeGreaterThan(0);
  for (const agent of allowed) {
    expect(agent).not.toMatch(
      /googlebot|bingbot|gptbot|claude|ccbot|perplexity|meta-externalagent|applebot|\*/i,
    );
  }
  for (const path of ['/', '/cv', '/work/numerik', '/kit']) {
    await page.goto(path);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      'content',
      'noindex, nofollow',
    );
  }
});

test('easter egg: the footer pixels link to the design system guide, with a hint', async ({
  page,
}) => {
  await page.goto('/cv');
  const egg = page.getByRole('contentinfo').getByRole('link', { name: 'Peek behind the pixels' });
  await expect(egg).toHaveAttribute('href', '/kit');
  const hint = egg.getByText('Peek behind the pixels');
  await expect(hint).toHaveCSS('opacity', '0');
  await egg.focus();
  await expect(hint).toHaveCSS('opacity', '1');
  await egg.click();
  await expect(page).toHaveURL(/\/kit$/);
});

test.describe('corner easter egg: Game of Life', () => {
  const corner = '[data-page-corner]';

  test('a click plays for about six seconds, then the corner settles back', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.locator(`${corner} [data-pixels] > span`).nth(10).click();
    await expect(page.locator(corner)).toHaveAttribute('data-state', 'playing');
    await expect(page.locator(`${corner} canvas`)).toBeAttached();
    // About 6 s of play and 1.5 s of settling; then the page's own pixels are back.
    await expect(page.locator(`${corner} canvas`)).not.toBeAttached({ timeout: 10_000 });
    await expect(page.locator(corner)).not.toHaveAttribute('data-state');
    await expect(page.locator(`${corner} [data-pixels]`)).toBeVisible();
  });

  test('reduced motion gets a soft dim, not the game', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/cv', { waitUntil: 'networkidle' });
    await page.locator(`${corner} [data-pixels] > span`).nth(10).click();
    await expect(page.locator(corner)).toHaveAttribute('data-state', 'calm');
    await expect(page.locator(`${corner} canvas`)).not.toBeAttached();
    await expect(page.locator(corner)).not.toHaveAttribute('data-state', { timeout: 3000 });
  });

  test('keyboard users get a named button after the page content', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    const button = page.getByRole('button', { name: 'Play with the pixels' });
    await button.focus();
    await expect(button).toBeVisible();
    await page.keyboard.press('Enter');
    await expect(page.locator(corner)).toHaveAttribute('data-state', 'playing');
  });
});
