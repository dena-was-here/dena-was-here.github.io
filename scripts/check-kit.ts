/**
 * check:kit (BRIEF.md section 12.2, "Kit registry").
 *
 * For every component folder in src/components/{ui,layout,motion}:
 *   - <Name>/index.ts, <Name>/<Name>.tsx, <Name>/<Name>.test.tsx, <Name>/<Name>.kit.tsx exist
 *   - <Name>.tsx opens with a doc comment containing "A11y notes:"
 *   - COMPONENTS.md has a table row for it
 * And: COMPONENTS.md has no rows for components that don't exist (stale rows), and
 * page-specific CSS under src/routes stays under budget.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = process.cwd();
const KIT_DIRS = ['src/components/ui', 'src/components/layout', 'src/components/motion'];
const ROUTE_CSS_LINE_BUDGET = 30;

const problems: string[] = [];

function componentDirs(): { name: string; dir: string }[] {
  return KIT_DIRS.flatMap((base) => {
    const abs = join(ROOT, base);
    if (!existsSync(abs)) return [];
    return readdirSync(abs)
      .filter((entry) => statSync(join(abs, entry)).isDirectory())
      .map((name) => ({ name, dir: join(abs, name) }));
  });
}

function registryNames(): Set<string> {
  // Normalise line endings: the file may have been saved with CRLF on Windows.
  const md = readFileSync(join(ROOT, 'COMPONENTS.md'), 'utf8').replace(/\r\n/g, '\n');
  // Only the "## Kit" section is the registry; other tables are notes.
  const kitSection = md.split(/^## /m).find((section) => section.startsWith('Kit\n')) ?? '';
  const names = new Set<string>();
  for (const line of kitSection.split('\n')) {
    // First name in the first cell; allows rows like "`Dialog` (+ `DialogShell`)".
    const name = /^\|\s*`?([A-Z][A-Za-z0-9]*)`?[^|]*\|/.exec(line)?.[1];
    if (name && name !== 'Name') names.add(name);
  }
  return names;
}

function walk(dir: string, ext: string): string[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((entry) => {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) return walk(path, ext);
    return path.endsWith(ext) ? [path] : [];
  });
}

const components = componentDirs();
const registry = registryNames();

for (const { name, dir } of components) {
  const rel = relative(ROOT, dir);
  for (const file of ['index.ts', `${name}.tsx`, `${name}.test.tsx`, `${name}.kit.tsx`]) {
    if (!existsSync(join(dir, file))) problems.push(`${rel}: missing ${file}`);
  }
  const source = join(dir, `${name}.tsx`);
  if (
    existsSync(source) &&
    !/^\/\*\*[\s\S]*?A11y notes:[\s\S]*?\*\//.test(readFileSync(source, 'utf8'))
  ) {
    problems.push(`${rel}/${name}.tsx: must open with a /** ... A11y notes: ... */ header`);
  }
  if (!registry.has(name)) problems.push(`COMPONENTS.md: no row for ${name}`);
}

const existing = new Set(components.map((c) => c.name));
for (const name of registry) {
  if (!existing.has(name))
    problems.push(`COMPONENTS.md: stale row for ${name} (no such component)`);
}

const routeCssLines = walk(join(ROOT, 'src/routes'), '.css').reduce(
  (sum, file) =>
    sum +
    readFileSync(file, 'utf8')
      .split('\n')
      .filter((l) => l.trim()).length,
  0,
);
if (routeCssLines > ROUTE_CSS_LINE_BUDGET) {
  problems.push(
    `src/routes: ${routeCssLines} lines of page CSS (budget ${ROUTE_CSS_LINE_BUDGET}). Missing a component or a token?`,
  );
}

if (problems.length) {
  console.error(`check:kit found ${problems.length} problem(s):\n  - ${problems.join('\n  - ')}`);
  process.exit(1);
}
console.log(
  `check:kit: ${components.length} components registered, page CSS ${routeCssLines}/${ROUTE_CSS_LINE_BUDGET} lines.`,
);
