import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import postcss, { type AtRule, type Node, type Root } from 'postcss';

const NO_PREFERENCE = /prefers-reduced-motion:\s*no-preference/;
const REDUCE = /prefers-reduced-motion:\s*reduce/;

function insideMedia(node: Node, query: RegExp): boolean {
  let parent = node.parent;
  while (parent) {
    if (
      parent.type === 'atrule' &&
      (parent as AtRule).name === 'media' &&
      query.test((parent as AtRule).params)
    ) {
      return true;
    }
    parent = parent.parent;
  }
  return false;
}

/** Properties each @keyframes block animates. */
function keyframeProps(root: Root): Map<string, Set<string>> {
  const props = new Map<string, Set<string>>();
  root.walkAtRules('keyframes', (rule) => {
    const set = new Set<string>();
    rule.walkDecls((decl) => {
      set.add(decl.prop);
    });
    props.set(rule.params.trim(), set);
  });
  return props;
}

/**
 * Lists every animation/transition in a CSS file that could move things for someone who
 * asked for reduced motion. Allowed:
 * - anything inside `@media (prefers-reduced-motion: no-preference)`;
 * - inside `@media (prefers-reduced-motion: reduce)`, animations whose keyframes change
 *   opacity only (the brief's "replace travel with a simple fade").
 * Empty result = the file is reduced-motion safe.
 */
export function unsafeMotion(cssPath: string): string[] {
  const root = postcss.parse(readFileSync(resolve(process.cwd(), cssPath), 'utf8'));
  const frames = keyframeProps(root);
  const unsafe: string[] = [];
  root.walkDecls(/^(animation|animation-name|transition)$/, (decl) => {
    if (decl.value === 'none') return;
    if (insideMedia(decl, NO_PREFERENCE)) return;
    if (insideMedia(decl, REDUCE) && decl.prop.startsWith('animation')) {
      const name = decl.value.split(/\s+/).find((word) => frames.has(word));
      const animated = name ? frames.get(name) : undefined;
      if (animated && [...animated].every((prop) => prop === 'opacity')) return;
    }
    unsafe.push(`${decl.prop}: ${decl.value}`);
  });
  return unsafe;
}
