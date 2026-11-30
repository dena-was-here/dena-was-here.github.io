import { describe, expect, it } from 'vitest';
import { CONTRAST, contrastRatio } from '../src/lib/color/accent';
import { contrastPairs, themes, type ContrastKind } from '../src/styles/contrast.manifest';
import { readTokens, resolveToken } from './utils/tokens';

const minimum: Record<ContrastKind, number> = {
  body: CONTRAST.body,
  text: CONTRAST.text,
  large: CONTRAST.largeText,
  ui: CONTRAST.ui,
};

const tokens = readTokens();

describe.each(themes)('token contrast (%s theme)', () => {
  it.each(contrastPairs)(
    '$foreground on $background meets $kind contrast',
    ({ foreground, background, kind }) => {
      const ratio = contrastRatio(
        resolveToken(tokens, foreground),
        resolveToken(tokens, background),
      );
      expect(
        ratio,
        `${foreground} on ${background} is ${ratio.toFixed(2)}:1`,
      ).toBeGreaterThanOrEqual(minimum[kind]);
    },
  );
});
