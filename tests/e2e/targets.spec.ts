/**
 * Every interactive target is at least 44x44 CSS px (BRIEF.md section 6; WCAG 2.2 asks for 24).
 * Exempt, as WCAG 2.5.8 allows: links inline in a sentence (inside a <p>), and anything
 * marked data-target-exempt="inline" by a kit component that renders inline text links.
 *
 * What gets measured is the thing you actually press: a visually hidden native input
 * (React Aria's switch checkbox, slider range) is measured by its visible wrapper (the
 * switch label, the slider thumb). Tab panels are focusable containers, not pointer
 * targets, so they're skipped.
 */
import { expect, test } from '@playwright/test';
import { routes } from './routes';

const MIN = 44;
const INTERACTIVE =
  'a[href], button, input, select, textarea, summary, [role="button"], [role="link"], [role="switch"], [role="tab"], [role="slider"], [tabindex="0"]';

for (const route of routes) {
  test(`targets ${route.path} are at least ${MIN}x${MIN}`, async ({ page }) => {
    await page.goto(route.path);
    const small = await page.locator(INTERACTIVE).evaluateAll((els, min) => {
      return els
        .filter((el) => !el.closest('p, [data-target-exempt="inline"], [role="tabpanel"]'))
        .filter((el) => {
          const cs = getComputedStyle(el);
          // No layout box at all (e.g. React Aria's hidden collection builder): not a target.
          return (
            cs.display !== 'none' && cs.visibility !== 'hidden' && el.getClientRects().length > 0
          );
        })
        .map((el) => {
          // Visually hidden (the .visually-hidden utility or React Aria's VisuallyHidden).
          const isVisuallyHidden = (node: Element) => {
            const s = getComputedStyle(node);
            return s.clipPath === 'inset(50%)' || s.clip === 'rect(0px, 0px, 0px, 0px)';
          };
          let target: Element = el;
          let hidden = el.parentElement;
          while (hidden && hidden !== document.body && !isVisuallyHidden(hidden)) {
            hidden = hidden.parentElement;
          }
          if (isVisuallyHidden(el) || (hidden && hidden !== document.body)) {
            target = (hidden && hidden !== document.body ? hidden : el).parentElement ?? el;
          }
          const r = target.getBoundingClientRect();
          return {
            el: el.outerHTML.slice(0, 100),
            w: Math.round(r.width),
            h: Math.round(r.height),
          };
        })
        .filter(({ w, h }) => w < min || h < min);
    }, MIN);
    expect(small).toEqual([]);
  });
}
