/**
 * Meta-tests: prove the guardrails actually fire (BRIEF.md section 12.3).
 * tests/fixtures holds deliberately bad files. If a lint rule is loosened or removed,
 * the matching assertion here fails.
 */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { ESLint } from 'eslint';
import stylelint from 'stylelint';
import { beforeAll, describe, expect, it } from 'vitest';
import { axeViolations } from './utils/axe';

const root = process.cwd();
const fixture = (name: string) => resolve(root, 'tests/fixtures', name);

describe('ESLint guardrails (bad route fixture)', () => {
  let messages: { ruleId: string | null; message: string }[] = [];

  beforeAll(async () => {
    const eslint = new ESLint({ cwd: root, ignore: false });
    const [result] = await eslint.lintFiles([fixture('routes/bad-route.tsx')]);
    messages = result?.messages ?? [];
  });

  const fired = (ruleId: string, includes?: string) =>
    messages.some((m) => m.ruleId === ruleId && (!includes || m.message.includes(includes)));

  it.each(['button', 'div', 'h2', 'img'])('forbids a raw <%s> on a page', (element) => {
    expect(fired('react/forbid-elements', `<${element}>`)).toBe(true);
  });

  it('requires alt text on images', () => {
    expect(fired('jsx-a11y/alt-text')).toBe(true);
  });

  it('bans motion duration literals', () => {
    expect(fired('no-restricted-syntax', 'Motion timing literal')).toBe(true);
  });

  it('bans easing literals', () => {
    expect(fired('no-restricted-syntax', 'Easing literal')).toBe(true);
  });

  it('bans raw values in inline styles', () => {
    expect(fired('no-restricted-syntax', 'inline style')).toBe(true);
  });

  it('stops routes importing styles or other routes', () => {
    expect(fired('no-restricted-imports', 'Routes import only from')).toBe(true);
    expect(
      messages.filter((m) => m.ruleId === 'no-restricted-imports').length,
    ).toBeGreaterThanOrEqual(2);
  });
});

describe('Stylelint guardrails (bad CSS fixture)', () => {
  let warnings: { rule: string; text: string }[] = [];

  beforeAll(async () => {
    const result = await stylelint.lint({
      files: [fixture('bad.css')],
      configBasedir: root,
      cwd: root,
    });
    warnings = result.results[0]?.warnings ?? [];
  });

  const fired = (rule: string, includes?: string) =>
    warnings.some((w) => w.rule === rule && (!includes || w.text.includes(includes)));

  it.each([
    ['hex colour', 'color-no-hex'],
    ['!important outside the allowlist', 'declaration-no-important'],
    ['max-width media query', 'media-feature-name-disallowed-list'],
    ['transitioning a layout property', 'declaration-property-value-disallowed-list'],
    ['physical property', 'logical-css/require-logical-properties'],
    ['id selector', 'selector-max-id'],
    ['vh unit', 'unit-disallowed-list'],
    ['unknown custom property', 'csstools/value-no-unknown-custom-properties'],
    ['font size not from a token', 'scale-unlimited/declaration-strict-value'],
  ])('flags a %s (%s)', (_label, rule) => {
    expect(fired(rule), `expected ${rule} to fire`).toBe(true);
  });

  it.each([
    ['px font size', '"px"'],
    ['hard-coded ms duration', '"ms"'],
    ['raw rem spacing', '"rem"'],
  ])('flags a %s (unit-allowed-list)', (_label, unit) => {
    expect(fired('unit-allowed-list', unit), `expected unit ${unit} to be rejected`).toBe(true);
  });

  it('flags a zero border radius (no hard corners)', async () => {
    const result = await stylelint.lint({
      code: '.hardCorner {\n  border-radius: 0;\n}\n',
      codeFilename: fixture('bad.css'),
      configBasedir: root,
      cwd: root,
    });
    const rules = result.results[0]?.warnings.map((warning) => warning.rule);
    expect(rules).toContain('declaration-property-value-disallowed-list');
  });

  it('allows raw values in tokens.css', async () => {
    const result = await stylelint.lint({
      code: ':root { --x: 1rem; --y: 300ms; --z: oklch(50% 0.1 200); }',
      codeFilename: resolve(root, 'src/styles/tokens.css'),
      configBasedir: root,
      cwd: root,
    });
    const rules = (result.results[0]?.warnings ?? []).map((w) => w.rule);
    expect(rules).not.toContain('unit-allowed-list');
    expect(rules).not.toContain('function-disallowed-list');
  });
});

describe('axe guardrail (image missing alt)', () => {
  it('reports image-alt', async () => {
    document.body.innerHTML = readFileSync(fixture('missing-alt.html'), 'utf8');
    const ids = (await axeViolations(document.body)).map((v) => v.id);
    expect(ids).toContain('image-alt');
  });
});
