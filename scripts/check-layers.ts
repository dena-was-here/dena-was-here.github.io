/**
 * check:layers (BRIEF.md section 12.2, "All styles inside @layer, in the declared order").
 *
 * - src/styles/layers.css declares exactly the agreed order.
 * - Every other CSS file in src/ has no rules or declarations outside an @layer block,
 *   and only uses declared layer names.
 * - Component CSS modules only use the layout, components or utilities layers.
 * - @keyframes never animate layout properties (Stylelint can't scope a rule to keyframes).
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import postcss, { type AtRule, type Root } from 'postcss';

const ROOT = process.cwd();
const ORDER = ['reset', 'tokens', 'base', 'layout', 'components', 'utilities', 'overrides'];
const MODULE_LAYERS = new Set(['layout', 'components', 'utilities']);
const LAYOUT_PROPS =
  /^(width|height|inline-size|block-size|top|left|right|bottom|inset.*|margin.*|padding.*)$/;

const problems: string[] = [];

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((entry) => {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) return walk(path);
    return path.endsWith('.css') ? [path] : [];
  });
}

function layerNames(rule: AtRule): string[] {
  return rule.params
    .split(',')
    .map((p) => p.trim())
    .filter(Boolean);
}

function checkLayersFile(root: Root, rel: string) {
  const statements = root.nodes.filter(
    (n): n is AtRule => n.type === 'atrule' && n.name === 'layer',
  );
  const declared = statements.flatMap(layerNames);
  if (declared.join(',') !== ORDER.join(',')) {
    problems.push(
      `${rel}: layer order must be "${ORDER.join(', ')}", found "${declared.join(', ')}"`,
    );
  }
}

function checkFile(root: Root, rel: string, isModule: boolean) {
  for (const node of root.nodes) {
    if (node.type === 'comment') continue;
    if (node.type === 'atrule' && node.name === 'import') continue;
    if (node.type === 'atrule' && node.name === 'layer') {
      for (const name of layerNames(node)) {
        if (!ORDER.includes(name)) problems.push(`${rel}: unknown layer "${name}"`);
        if (isModule && !MODULE_LAYERS.has(name)) {
          problems.push(
            `${rel}: CSS modules may only use ${[...MODULE_LAYERS].join('/')} layers, not "${name}"`,
          );
        }
      }
      if (!node.nodes) problems.push(`${rel}: only layers.css may declare layer order`);
      continue;
    }
    problems.push(`${rel}:${node.source?.start?.line ?? '?'}: style outside any @layer`);
  }

  root.walkAtRules('keyframes', (keyframes) => {
    keyframes.walkDecls((decl) => {
      if (LAYOUT_PROPS.test(decl.prop)) {
        problems.push(
          `${rel}: @keyframes ${keyframes.params} animates layout property "${decl.prop}"`,
        );
      }
    });
  });
}

const files = walk(join(ROOT, 'src'));
for (const file of files) {
  const rel = relative(ROOT, file).split(sep).join('/');
  const root = postcss.parse(readFileSync(file, 'utf8'), { from: file });
  if (rel === 'src/styles/layers.css') checkLayersFile(root, rel);
  else if (rel === 'src/styles/index.css')
    continue; // only @imports
  else checkFile(root, rel, rel.endsWith('.module.css'));
}

if (problems.length) {
  console.error(
    `check:layers found ${problems.length} problem(s):\n  - ${problems.join('\n  - ')}`,
  );
  process.exit(1);
}
console.log(`check:layers: ${files.length} CSS files, all inside declared layers.`);
