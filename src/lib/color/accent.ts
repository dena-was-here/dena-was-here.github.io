/**
 * Contrast helpers for colour tokens and per-case-study accents (BRIEF.md section 6).
 *
 * An extracted brand accent rarely passes contrast as-is. ensureContrast keeps its hue and
 * as much chroma as fits in sRGB, and moves lightness the shortest distance needed to pass
 * against the surface it will sit on.
 */
import Color from 'colorjs.io';

/** WCAG 2.x minimum contrast ratios. */
export const CONTRAST = {
  text: 4.5,
  largeText: 3,
  ui: 3,
  /** Our aim for body copy where the palette allows. */
  body: 7,
} as const;

/** colorjs.io uses null/NaN for "none" (e.g. the hue of a grey). */
function num(value: number | null | undefined, fallback: number): number {
  return typeof value === 'number' && !Number.isNaN(value) ? value : fallback;
}

export function contrastRatio(foreground: string, background: string): number {
  return new Color(foreground).contrast(new Color(background), 'WCAG21');
}

/** Serialises a colour at lightness `l`, gamut-mapped into sRGB, as an oklch() string. */
function atLightness(l: number, c: number, h: number): string {
  const [ml, mc, mh] = new Color('oklch', [l, c, h]).toGamut({ space: 'srgb' }).to('oklch').coords;
  return `oklch(${(num(ml, l) * 100).toFixed(2)}% ${num(mc, 0).toFixed(4)} ${num(mh, h).toFixed(2)})`;
}

/**
 * Returns `color` adjusted (lightness only) until it reaches `min` contrast against
 * `surface`. Already-passing colours come back unchanged, as an oklch() string.
 */
export function ensureContrast(
  color: string,
  surface: string,
  min: number = CONTRAST.text,
): string {
  const [rawL, rawC, rawH] = new Color(color).to('oklch').coords;
  const l0 = num(rawL, 0);
  const c = num(rawC, 0);
  const h = num(rawH, 0);

  const start = atLightness(l0, c, h);
  if (contrastRatio(start, surface) >= min) return start;

  // Light surface: darken. Dark surface: lighten. Black and white always reach the far
  // end, so the search always has a passing bound.
  const darken = num(new Color(surface).to('oklch').coords[0], 1) > 0.5;
  let pass = darken ? 0 : 1;
  let fail = l0;

  for (let i = 0; i < 24; i++) {
    const mid = (pass + fail) / 2;
    if (contrastRatio(atLightness(mid, c, h), surface) >= min) pass = mid;
    else fail = mid;
  }

  // Rounding in serialisation can nudge the ratio down a hair: step further until the
  // string we return really passes.
  let l = pass;
  let result = atLightness(l, c, h);
  while (contrastRatio(result, surface) < min) {
    l = darken ? Math.max(0, l - 0.005) : Math.min(1, l + 0.005);
    result = atLightness(l, c, h);
  }
  return result;
}
