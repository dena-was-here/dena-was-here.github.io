/**
 * Keeps src/components/kit/hidden.ts honest: the /kit page shows only components the site
 * uses (Dena, 2026-11-23). "Used" means reachable by imports from the layout (root.tsx) or a
 * page (src/routes, apart from the kit page itself), plus the MDX components the case
 * studies actually write. Kit examples and tests don't count.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, normalize, sep } from 'node:path';
import { describe, expect, it } from 'vitest';
import { hiddenFromKit, iconsHiddenFromKit } from '../src/components/kit/hidden';
import { iconNames } from '../src/components/ui/Icon/Icon';

const SRC = join(__dirname, '..', 'src');
const COMPONENTS = join(SRC, 'components');
const MDX_MAP = join(COMPONENTS, 'mdx', 'mdxComponents.tsx');

/** Component folders: src/components/{layout,ui,motion}/<Name>. */
const componentDirs = new Map<string, string>();
for (const group of ['layout', 'ui', 'motion']) {
  for (const name of readdirSync(join(COMPONENTS, group))) {
    const dir = join(COMPONENTS, group, name);
    if (statSync(dir).isDirectory()) componentDirs.set(dir, name);
  }
}

const componentOf = (file: string) =>
  [...componentDirs].find(([dir]) => file.startsWith(dir + sep))?.[1];

const IMPORT = /(?:from\s*|import\s*\(?\s*)['"](\.[^'"]+)['"]/g;

function resolve(from: string, spec: string): string {
  const base = normalize(join(dirname(from), spec.split('?')[0] ?? ''));
  const candidates = [base, `${base}.ts`, `${base}.tsx`, join(base, 'index.ts')];
  return candidates.find((c) => existsSync(c) && statSync(c).isFile()) ?? base;
}

const importsOf = (file: string) =>
  [...readFileSync(file, 'utf8').matchAll(IMPORT)].map((m) => resolve(file, m[1] ?? ''));

function filesIn(dir: string, ext: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return filesIn(path, ext);
    return entry.name.endsWith(ext) ? [path] : [];
  });
}

/** Components the case studies use: JSX tags, plus markdown that maps to a component. */
function mdxUsed(): Set<string> {
  const text = filesIn(join(SRC, 'content'), '.mdx')
    .map((f) => readFileSync(f, 'utf8'))
    .join('\n');
  const used = new Set(
    [...text.matchAll(/<([A-Z][A-Za-z]+)\b/g)].map((m) =>
      m[1] === 'ProcessSteps' ? 'ProcessStep' : (m[1] ?? ''),
    ),
  );
  if (/^#{2,4} /m.test(text)) used.add('Heading');
  if (/^\s*(?:[-*]|\d+\.) /m.test(text)) used.add('List');
  if (/\]\(/.test(text)) used.add('TextLink');
  if (/^> /m.test(text)) used.add('Quote');
  return used;
}

/** Every file the site's pages pull in, kit examples and tests aside. */
function usedFiles(): Set<string> {
  const roots = [
    join(SRC, 'root.tsx'),
    ...readdirSync(join(SRC, 'routes'))
      .filter((f) => f !== 'kit.tsx')
      .map((f) => join(SRC, 'routes', f)),
  ];
  const fromMdx = mdxUsed();
  const seen = new Set<string>();
  const stack = [...roots];
  while (stack.length > 0) {
    const file = stack.pop() ?? '';
    if (seen.has(file) || !existsSync(file) || /\.(kit|test)\.tsx?$/.test(file)) continue;
    if (file.includes(`${sep}components${sep}kit${sep}`)) continue;
    seen.add(file);
    const next = importsOf(file);
    // The MDX map offers many components; follow only the ones case studies use.
    stack.push(
      ...(file === MDX_MAP ? next.filter((f) => fromMdx.has(componentOf(f) ?? '')) : next),
    );
  }
  return seen;
}

function usedComponents(): Set<string> {
  return new Set([...usedFiles()].map(componentOf).filter((name): name is string => !!name));
}

/** Icons the site's own files ask for, in an `icon=` or `name=` prop (the icon set aside). */
function usedIcons(): Set<string> {
  const props = [...usedFiles()]
    .filter((file) => !file.endsWith(`${sep}Icon${sep}Icon.tsx`))
    .flatMap((file) => [
      ...readFileSync(file, 'utf8').matchAll(/\b(?:icon|name)=(?:"[^"]*"|\{[^}]*\})/g),
    ])
    .map((m) => m[0])
    .join('\n');
  return new Set(iconNames.filter((name) => new RegExp(`['"]${name}['"]`).test(props)));
}

describe('kit page usage', () => {
  it('hides exactly the components the site does not use', () => {
    const used = usedComponents();
    const unused = [...componentDirs.values()].filter((name) => !used.has(name)).sort();
    expect([...hiddenFromKit].sort()).toEqual(unused);
  });

  it('leaves exactly the hidden components out of the kit page import', () => {
    const index = readFileSync(join(SRC, 'components', 'kit', 'KitIndex.tsx'), 'utf8');
    const excluded = [...index.matchAll(/'!\.\.\/\*\*\/(\w+)\/\*\.kit\.tsx'/g)].map((m) => m[1]);
    expect(excluded.sort()).toEqual([...hiddenFromKit].sort());
  });

  it('hides exactly the icons the site does not use', () => {
    const used = usedIcons();
    const unused = iconNames.filter((name) => !used.has(name)).sort();
    expect([...iconsHiddenFromKit].sort()).toEqual(unused);
  });
});
