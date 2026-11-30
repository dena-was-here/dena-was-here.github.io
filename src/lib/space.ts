/** Space tokens (src/styles/tokens.css --space-*), shared by layout primitives. */
export const spaceTokens = [
  '3xs',
  '2xs',
  'xs',
  's',
  'm',
  'l',
  'xl',
  '2xl',
  '3xl',
  'xs-s',
  's-l',
  'm-xl',
  'l-3xl',
] as const;
export type Space = (typeof spaceTokens)[number];
