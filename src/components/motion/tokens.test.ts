import { describe, expect, it } from 'vitest';
import { readTokens } from '../../../tests/utils/tokens';
import { springEasing } from './springEasing';
import { duration, ease, spring } from './tokens';

const css = readTokens();

const kebab = (s: string) => s.replaceAll(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

describe('motion tokens stay in sync with tokens.css', () => {
  it.each(Object.entries(duration))('duration.%s matches --duration-*', (name, seconds) => {
    expect(css.get(`--duration-${name}`)).toBe(`${Math.round(seconds * 1000)}ms`);
  });

  it.each(Object.entries(ease))('ease.%s matches --ease-*', (name, points) => {
    expect(css.get(`--ease-${kebab(name)}`)).toBe(`cubic-bezier(${points.join(', ')})`);
  });

  it('--ease-spring and --duration-spring follow spring.standard', () => {
    const { durationMs, easing } = springEasing(spring.standard);
    expect(css.get('--duration-spring')).toBe(`${durationMs}ms`);
    // Prettier wraps the long curve over several lines; compare it as one line.
    const value = css
      .get('--ease-spring')
      ?.replaceAll(/\s+/g, ' ')
      .replace('( ', '(')
      .replace(/,? \)$/, ')');
    expect(value).toBe(easing);
  });
});
