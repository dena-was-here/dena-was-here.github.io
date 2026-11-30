/**
 * Components the site doesn't use yet (Dena, 2026-11-23). Their code, kit examples and
 * tests stay, ready for when a page or case study needs them, but the /kit page doesn't
 * import them, so none of their code or CSS reaches visitors (2026-11-24).
 *
 * tests/kit-usage.test.ts works out what the pages, layout and case studies actually use and
 * fails when this list is out of date: start using one, and the test says to remove it here
 * and from the import patterns in KitIndex.tsx, so it shows on /kit again; stop using one,
 * and it says to add it to both.
 */
export const hiddenFromKit: readonly string[] = [
  'Accordion',
  'BeforeAfter',
  'Card',
  'CaseStudyCard',
  'Disclosure',
  'DownloadLink',
  'Parallax',
  'Quote',
  'Reveal',
  'ScrollProgress',
  'SharedElement',
  'Spacer',
  'Stagger',
  'Switch',
  'Tabs',
  'Video',
  'WorkCanvas',
  'WorkWall',
];

/**
 * Icons only the hidden components above use (Dena, 2026-11-24: the kit shows what's really
 * in use). They stay in the icon set for when those components come back; the same test
 * keeps this list honest.
 */
export const iconsHiddenFromKit: readonly string[] = [
  'chevronDown',
  'download',
  'grip',
  'pause',
  'play',
];
