import { existsSync, readFileSync } from 'node:fs';
import { basename, dirname, isAbsolute, resolve } from 'node:path';
import mdx from '@mdx-js/rollup';
import { reactRouter } from '@react-router/dev/vite';
import remarkFrontmatter from 'remark-frontmatter';
import remarkMdxFrontmatter from 'remark-mdx-frontmatter';
import { defineConfig, type Plugin } from 'vite';
import { imagetools } from 'vite-imagetools';
import { parse as parseYaml } from 'yaml';

/**
 * Readable class names in the page (Dena, 2026-11-24), instead of CSS Modules' default
 * hashes like `_ghost_4zr61_17`. All lowercase kebab-case: the component, then the class,
 * e.g. `button-ghost`, `page-corner-art`, `heading-size-wordmark`. A component's own main
 * class is just its name (`.button` in Button.module.css is `button`; `.corner` in
 * PageCorner.module.css is `page-corner`). CSS file names are unique, so these never clash.
 */
const kebab = (name: string) => name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();

export function readableClassName(name: string, filename: string): string {
  const component = kebab(
    basename(filename.split('?')[0] ?? filename).replace(/\.module\.css$/, ''),
  );
  const className = kebab(name);
  const lastWord = component.split('-').at(-1);
  if (className === component || className === lastWord) return component;
  return `${component}-${className}`;
}

/**
 * `import fm from './x.mdx?frontmatter'`: just a case study's frontmatter, as a tiny module,
 * plus whether it has a hero gallery. Lists (the Work page) use this, so they never load the
 * study's text; the text loads only on its own page (case-studies/bodies.ts). Validation
 * stays in tests/content.test.ts.
 */
const FRONTMATTER_QUERY = '?frontmatter';
// The resolved id ends in .js, so the MDX plugin (which ignores queries) leaves it alone.
const FRONTMATTER_SUFFIX = '.frontmatter.js';

function caseStudyFrontmatter(): Plugin {
  return {
    name: 'case-study-frontmatter',
    enforce: 'pre' as const,
    resolveId(source: string, importer?: string) {
      if (!source.endsWith(`.mdx${FRONTMATTER_QUERY}`)) return null;
      const file = source.slice(0, -FRONTMATTER_QUERY.length);
      const path =
        isAbsolute(file) && existsSync(file) ? file : resolve(dirname(importer ?? ''), file);
      return `${path}${FRONTMATTER_SUFFIX}`;
    },
    load(id: string) {
      if (!id.endsWith(`.mdx${FRONTMATTER_SUFFIX}`)) return null;
      const file = id.slice(0, -FRONTMATTER_SUFFIX.length);
      // Read straight from disk, so tell Vite to watch the file: otherwise the dev server
      // keeps the old details after the study changes (a removed gallery left no hero).
      this.addWatchFile(file);
      const source = readFileSync(file, 'utf8');
      const match = /^---\r?\n([\s\S]*?)\r?\n---/.exec(source);
      if (!match) throw new Error(`${file}: no frontmatter`);
      const frontmatter = parseYaml(match[1] ?? '') as Record<string, unknown>;
      const hasHeroGallery = /^export const heroGallery\b/m.test(source);
      return `export default ${JSON.stringify({ ...frontmatter, hasHeroGallery })};`;
    },
  };
}

export default defineConfig({
  plugins: [
    caseStudyFrontmatter(),
    // MDX must run before React Router so .mdx files arrive as JSX.
    // Frontmatter becomes a named `frontmatter` export, validated by the case study schema.
    {
      enforce: 'pre',
      ...mdx({
        providerImportSource: '@mdx-js/react',
        remarkPlugins: [remarkFrontmatter, [remarkMdxFrontmatter, { name: 'frontmatter' }]],
      }),
    },
    // `import pic from './x.png?responsive'` -> AVIF/WebP/PNG at four widths, as a <picture> source
    // set with intrinsic width/height (BRIEF.md section 3, "Images").
    imagetools({
      defaultDirectives: (url) =>
        url.searchParams.has('responsive')
          ? new URLSearchParams({ w: '480;960;1440;1920', format: 'avif;webp;png', as: 'picture' })
          : new URLSearchParams(),
    }),
    reactRouter(),
  ],
  build: {
    // One stylesheet for the whole site (about 10 kB gzipped). Lazily loaded components
    // are then styled from the first paint, including in prerendered and no-JS pages.
    cssCodeSplit: false,
  },
  css: {
    modules: {
      localsConvention: 'camelCase',
      generateScopedName: readableClassName,
    },
  },
});
