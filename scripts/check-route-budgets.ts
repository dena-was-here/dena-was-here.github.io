/**
 * check:budgets (BRIEF.md 12.2: "JS bundle budget per route").
 *
 * For each route, totals the gzipped JavaScript a visitor loads on that page:
 *   entry + root layout + the route module, following static imports through the built
 *   chunks, plus the root's lazily loaded extras (the mobile menu), which
 *   load on every page right after hydration.
 * Fails if any public route is over budget. The /kit style guide is reported but exempt
 * (it has its own size-limit entry; visitors never load it).
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';

const BUDGET_KB = 160;
const EXEMPT = new Set(['routes/kit']);

const assets = join(process.cwd(), 'build/client/assets');
const manifestFile = readdirSync(assets).find((f) => /^manifest-.*\.js$/.test(f));
if (!manifestFile) throw new Error('No React Router manifest in build/client/assets. Build first.');

interface RouteEntry {
  module: string;
  imports?: string[];
}
const manifest = JSON.parse(
  readFileSync(join(assets, manifestFile), 'utf8')
    .replace(/^window\.__reactRouterManifest=/, '')
    .replace(/;?\s*$/, ''),
) as { entry: RouteEntry; routes: Record<string, RouteEntry & { id: string }> };

const name = (url: string) => url.replace(/^\/assets\//, '');
const code = (file: string) => readFileSync(join(assets, file), 'utf8');
const gz = new Map<string, number>();
const gzSize = (file: string) => {
  if (!gz.has(file)) gz.set(file, gzipSync(code(file)).length);
  return gz.get(file) ?? 0;
};

const staticImports = (file: string) =>
  [...code(file).matchAll(/(?:from|import)\s*["']\.\/([^"']+\.js)["']/g)].map((m) => m[1] ?? '');
const dynamicImports = (file: string) =>
  [...code(file).matchAll(/import\(\s*["']\.\/([^"']+\.js)["']\s*\)/g)].map((m) => m[1] ?? '');

function closure(start: string[], followDynamic: boolean): Set<string> {
  const seen = new Set<string>();
  const queue = [...start];
  while (queue.length) {
    const file = queue.pop() ?? '';
    if (!file || seen.has(file)) continue;
    seen.add(file);
    queue.push(...staticImports(file));
    if (followDynamic) queue.push(...dynamicImports(file));
  }
  return seen;
}

const root = manifest.routes.root;
if (!root) throw new Error('No root route in manifest');
const shellStart = [
  name(manifest.entry.module),
  ...(manifest.entry.imports ?? []).map(name),
  name(root.module),
  ...(root.imports ?? []).map(name),
];
// The shell's lazy extras load on every page after hydration, so they count everywhere.
const shell = closure(shellStart, true);

let failed = false;
const rows: string[] = [];
for (const route of Object.values(manifest.routes)) {
  if (route.id === 'root') continue;
  const files = closure([name(route.module), ...(route.imports ?? []).map(name)], false);
  for (const f of shell) files.add(f);
  const kb = [...files].reduce((sum, f) => sum + gzSize(f), 0) / 1000;
  const exempt = EXEMPT.has(route.id);
  const over = kb > BUDGET_KB && !exempt;
  if (over) failed = true;
  rows.push(
    `${over ? 'OVER' : exempt ? 'exempt' : 'ok'}`.padEnd(7) +
      `${kb.toFixed(1).padStart(6)} kB  ${route.id}`,
  );
}

console.log(`check:budgets (gzipped JS per route, budget ${BUDGET_KB} kB)\n  ${rows.join('\n  ')}`);
if (failed) process.exit(1);
