/**
 * Every foreground/background token pair the design actually uses, with the contrast it
 * must reach. tests/contrast.test.ts checks them all against tokens.css.
 *
 * Add a row whenever a component puts a colour token on a surface token.
 * `kind`: text = 4.5:1, body = 7:1 (our aim for long reading), large = 3:1, ui = 3:1.
 */
export type ContrastKind = 'body' | 'text' | 'large' | 'ui';

export interface ContrastPair {
  foreground: string;
  background: string;
  kind: ContrastKind;
  note?: string;
}

/** Themes to check. Only light ships for now; dark gets added here when it lands. */
export const themes = ['light'] as const;

export const contrastPairs: ContrastPair[] = [
  { foreground: '--color-text', background: '--color-surface', kind: 'body' },
  { foreground: '--color-text', background: '--color-surface-sunken', kind: 'body' },
  { foreground: '--color-text', background: '--color-surface-raised', kind: 'body' },
  { foreground: '--color-text-muted', background: '--color-surface', kind: 'text' },
  { foreground: '--color-text-muted', background: '--color-surface-sunken', kind: 'text' },
  { foreground: '--color-text-inverse', background: '--color-surface-inverse', kind: 'body' },
  { foreground: '--color-link', background: '--color-surface', kind: 'text' },
  { foreground: '--color-link', background: '--color-surface-sunken', kind: 'text' },
  { foreground: '--color-link-hover', background: '--color-surface', kind: 'text' },
  { foreground: '--color-accent', background: '--color-surface', kind: 'text' },
  { foreground: '--color-on-accent', background: '--color-accent', kind: 'text' },
  {
    foreground: '--color-on-accent',
    background: '--color-accent-strong',
    kind: 'text',
    note: 'primary button hover',
  },
  { foreground: '--color-text', background: '--color-accent-subtle', kind: 'body' },
  // Link chips (tinted tiles) and their arrow, at rest and on hover; the filled primary button.
  { foreground: '--color-text', background: '--color-fill-quiet', kind: 'text' },
  { foreground: '--color-text', background: '--color-fill-quiet-hover', kind: 'text' },
  { foreground: '--color-accent', background: '--color-fill-quiet', kind: 'ui' },
  { foreground: '--color-surface', background: '--color-text', kind: 'text' },
  {
    foreground: '--color-border-strong',
    background: '--color-surface',
    kind: 'ui',
    note: 'form control and card edges',
  },
  { foreground: '--color-focus', background: '--color-surface', kind: 'ui', note: 'focus ring' },
  {
    foreground: '--color-focus',
    background: '--color-surface-sunken',
    kind: 'ui',
    note: 'focus ring',
  },
  {
    foreground: '--color-focus-inverse',
    background: '--color-surface-inverse',
    kind: 'ui',
    note: 'focus ring on dark',
  },
];
