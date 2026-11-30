/**
 * No hard corners (BRIEF.md section 8): anything that paints a box on any page is rounded.
 * A painted box is an image or video, a fill that differs from the page, or a border on all
 * four sides. Thin lines (rules, underlines, progress bars) have no corners to speak of, and
 * a box clipped by a rounded parent is rounded by that parent.
 *
 * One exception, Dena's call (2026-11-19): the decorative pixels ([data-pixels], and the logo,
 * [data-pixel-mark]) are square,
 * like the pixels on her CV.
 */
import { expect, test } from '@playwright/test';
import { routes } from './routes';

for (const route of routes) {
  test(`shape ${route.path} has no hard corners`, async ({ page }) => {
    await page.goto(route.path);
    await page.evaluate(() => document.fonts.ready);
    const square = await page.evaluate(() => {
      const LINE = 6; // Thinner than this is a line, not a box.
      const pageFill = getComputedStyle(document.documentElement).backgroundColor;
      const invisible = (colour: string) =>
        colour === 'transparent' || /(\/ 0\)|, 0\))$/.test(colour);
      const rounded = (cs: CSSStyleDeclaration) => parseFloat(cs.borderTopLeftRadius) > 0;

      const paints = (el: Element, cs: CSSStyleDeclaration) => {
        if (el.tagName === 'IMG' || el.tagName === 'VIDEO') return true;
        if (!invisible(cs.backgroundColor) && cs.backgroundColor !== pageFill) return true;
        return (['Top', 'Right', 'Bottom', 'Left'] as const).every((side) => {
          const width = cs.getPropertyValue(`border-${side.toLowerCase()}-width`);
          const colour = cs.getPropertyValue(`border-${side.toLowerCase()}-color`);
          return parseFloat(width) > 0 && !invisible(colour);
        });
      };

      // Hidden on purpose, itself or by a wrapper (e.g. the native input in React Aria's switch).
      const visuallyHidden = (el: Element) => {
        for (let node: Element | null = el; node; node = node.parentElement) {
          const cs = getComputedStyle(node);
          if (cs.clipPath === 'inset(50%)' || cs.clip === 'rect(0px, 0px, 0px, 0px)') return true;
        }
        return false;
      };

      const clippedRound = (el: Element) => {
        for (let up = el.parentElement; up; up = up.parentElement) {
          const cs = getComputedStyle(up);
          if (cs.overflowX !== 'visible' && rounded(cs)) return true;
        }
        return false;
      };

      return [...document.querySelectorAll('body *')]
        .filter((el) => {
          // The page transition curtain covers the whole screen; it has no visible corners.
          if (el.closest('[data-page-transition]')) return false;
          // The pixels are square on purpose (see the note at the top).
          if (el.closest('[data-pixels], [data-pixel-mark]')) return false;
          const cs = getComputedStyle(el);
          if (cs.display === 'none' || cs.visibility === 'hidden') return false;
          if (visuallyHidden(el) || parseFloat(cs.opacity) < 0.01) return false;
          const box = el.getBoundingClientRect();
          if (box.width < LINE || box.height < LINE) return false;
          return paints(el, cs) && !rounded(cs) && !clippedRound(el);
        })
        .map((el) => el.outerHTML.slice(0, 120));
    });
    expect(square).toEqual([]);
  });
}
