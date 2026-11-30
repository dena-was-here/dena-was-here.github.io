import axe from 'axe-core';
import { expect } from 'vitest';

/**
 * axe in jsdom for unit tests. Colour contrast is off here because jsdom has no layout or
 * computed colours; contrast is covered by the token manifest test and the Playwright axe scan.
 */
export async function axeViolations(node: Element) {
  const results = await axe.run(node, {
    runOnly: {
      type: 'tag',
      values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'],
    },
    rules: {
      'color-contrast': { enabled: false },
      // A rendered fragment has no landmarks; page-level rules run in Playwright.
      region: { enabled: false },
      'landmark-one-main': { enabled: false },
      'page-has-heading-one': { enabled: false },
    },
  });
  return results.violations;
}

export async function expectNoAxeViolations(node: Element) {
  const violations = await axeViolations(node);
  expect(violations.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
}
