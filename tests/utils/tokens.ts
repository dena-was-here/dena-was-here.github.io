import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import Color from 'colorjs.io';

const TOKENS_PATH = resolve(process.cwd(), 'src/styles/tokens.css');

/** Reads every `--name: value;` declaration from tokens.css. */
export function readTokens(path = TOKENS_PATH): Map<string, string> {
  const css = readFileSync(path, 'utf8').replaceAll(/\/\*[\s\S]*?\*\//g, '');
  const tokens = new Map<string, string>();
  for (const [, name = '', value = ''] of css.matchAll(/(--[a-z0-9-]+)\s*:\s*([^;]+);/g)) {
    tokens.set(name, value.trim());
  }
  return tokens;
}

/** Follows var(--x) references until it reaches a literal value. */
export function resolveToken(
  tokens: Map<string, string>,
  name: string,
  seen = new Set<string>(),
): string {
  const value = tokens.get(name);
  if (value === undefined) throw new Error(`Unknown token ${name}`);
  if (seen.has(name)) throw new Error(`Circular token ${name}`);
  seen.add(name);
  const ref = /^var\((--[a-z0-9-]+)\)$/.exec(value)?.[1];
  if (ref) return resolveToken(tokens, ref, seen);
  return resolveColorMix(tokens, value, seen);
}

/**
 * Resolves `color-mix(in oklch, var(--a) 80%, var(--b))` to a concrete oklch() colour, so
 * mixed tokens (hover states, subtle tints) are contrast-checked too.
 */
function resolveColorMix(tokens: Map<string, string>, value: string, seen: Set<string>): string {
  const mix =
    /^color-mix\(in (\w+),\s*var\((--[a-z0-9-]+)\)\s*([\d.]+%)?,\s*var\((--[a-z0-9-]+)\)\s*([\d.]+%)?\)$/.exec(
      value,
    );
  if (!mix) return value;
  const [, space = 'oklch', a = '', pa, b = '', pb] = mix;
  const colorA = new Color(resolveToken(tokens, a, new Set(seen)));
  const colorB = new Color(resolveToken(tokens, b, new Set(seen)));
  const weightA = pa ? parseFloat(pa) / 100 : pb ? 1 - parseFloat(pb) / 100 : 0.5;
  // Color.mix's amount is the share of the SECOND colour.
  return Color.mix(colorA, colorB, 1 - weightA, { space })
    .to('oklch')
    .toString();
}
