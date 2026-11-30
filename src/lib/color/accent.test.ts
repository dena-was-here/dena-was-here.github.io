import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { CONTRAST, contrastRatio, ensureContrast } from './accent';

const WHITE = 'oklch(100% 0 0)';
const NAVY = 'oklch(23% 0.055 262)'; // --color-navy-900, the future dark surface

const anyOklch = fc
  .record({
    l: fc.double({ min: 0, max: 1, noNaN: true }),
    c: fc.double({ min: 0, max: 0.4, noNaN: true }),
    h: fc.double({ min: 0, max: 360, noNaN: true }),
  })
  .map(({ l, c, h }) => `oklch(${(l * 100).toFixed(3)}% ${c.toFixed(4)} ${h.toFixed(2)})`);

describe('ensureContrast', () => {
  it('leaves a colour that already passes unchanged (in hue)', () => {
    const out = ensureContrast('oklch(40% 0.1 150)', WHITE);
    expect(out).toMatch(/^oklch\(40\.00% 0\.1000 150\.00\)$/);
  });

  it('darkens a pale accent until it passes on white', () => {
    const out = ensureContrast('oklch(85% 0.15 90)', WHITE);
    expect(contrastRatio(out, WHITE)).toBeGreaterThanOrEqual(CONTRAST.text);
  });

  it('fuzz: any extracted accent passes text contrast against white', () => {
    fc.assert(
      fc.property(anyOklch, (accent) => {
        expect(contrastRatio(ensureContrast(accent, WHITE), WHITE)).toBeGreaterThanOrEqual(
          CONTRAST.text,
        );
      }),
      { numRuns: 300 },
    );
  });

  it('fuzz: any extracted accent passes text contrast against dark navy', () => {
    fc.assert(
      fc.property(anyOklch, (accent) => {
        expect(contrastRatio(ensureContrast(accent, NAVY), NAVY)).toBeGreaterThanOrEqual(
          CONTRAST.text,
        );
      }),
      { numRuns: 300 },
    );
  });

  it('fuzz: hits any requested ratio, e.g. 7:1 for body copy', () => {
    fc.assert(
      fc.property(anyOklch, (accent) => {
        const out = ensureContrast(accent, WHITE, CONTRAST.body);
        expect(contrastRatio(out, WHITE)).toBeGreaterThanOrEqual(CONTRAST.body);
      }),
      { numRuns: 200 },
    );
  });
});
