/**
 * Reduced motion (BRIEF.md sections 7 and 12.2). With prefers-reduced-motion: reduce, no
 * transform-based animation runs. Non-blocking transition tests arrive with the page
 * transition in step 3; signature-moment tests in step 5.
 */
import { expect, test } from '@playwright/test';
import { routes } from './routes';

for (const route of routes) {
  test(`no transform animations under reduced motion: ${route.path}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(route.path);
    // Scroll to the end and back to trigger any scroll-linked reveals.
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.evaluate(() => window.scrollTo(0, 0));
    const moving = await page.evaluate(() =>
      document
        .getAnimations()
        .filter((animation) => {
          const effect = animation.effect as KeyframeEffect | null;
          return (effect?.getKeyframes() ?? []).some((frame) =>
            ['transform', 'translate', 'scale', 'rotate'].some((prop) => prop in frame),
          );
        })
        .map((animation) => {
          const target = (animation.effect as KeyframeEffect | null)?.target;
          return target instanceof Element ? target.outerHTML.slice(0, 100) : String(target);
        }),
    );
    expect(moving).toEqual([]);
  });
}
