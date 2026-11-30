/**
 * Case study bodies (the MDX content), for the case study route only.
 *
 * Each study's text is its own chunk, loaded only on its own page: React.lazy inside the
 * route's Suspense boundaries. Prerendering waits for all of it (entry.server.tsx,
 * onAllReady), so every page's HTML still has the whole study; in the browser, React keeps
 * that HTML until the chunk arrives, then hydrates it. No flash, no empty page without JS.
 *
 * Moving between pages in the site, the route's clientLoader waits for `loadCaseStudy`
 * first, so the new page arrives with its text rather than the text popping in after.
 */
import type { MDXComponents, MDXContent } from 'mdx/types';
import { createElement, lazy, type ComponentType, type LazyExoticComponent } from 'react';
import { Bento, type BentoImage } from '../../components/ui/Bento';
import { folderFromPath, slugFromFolder } from './folders';

export interface CaseStudyModule {
  default: MDXContent;
  /** Optional: shows these as a full-width bento gallery instead of the single hero image. */
  heroGallery?: BentoImage[];
}

interface BodyProps {
  components: MDXComponents;
}

interface GalleryProps {
  label: string;
}

interface CaseStudyParts {
  /** The study's text. Render inside <Suspense>. */
  Body: LazyExoticComponent<ComponentType<BodyProps>>;
  /** Its hero gallery, for studies with hasHeroGallery. Render inside <Suspense>. */
  Gallery: LazyExoticComponent<ComponentType<GalleryProps>>;
}

const loaders = new Map(
  Object.entries(import.meta.glob<CaseStudyModule>('./*/index.mdx')).map(
    ([path, load]) => [slugFromFolder(folderFromPath(path)), load] as const,
  ),
);
const loaded = new Map<string, CaseStudyModule>();

/** Fetches a study's text (once). The route's clientLoader awaits it before navigating. */
export async function loadCaseStudy(slug: string): Promise<void> {
  const load = loaders.get(slug);
  if (load && !loaded.has(slug)) loaded.set(slug, await load());
}

/** A study's text and gallery, if they've already loaded: render them straight away. */
export function loadedCaseStudy(slug: string): CaseStudyModule | undefined {
  return loaded.get(slug);
}

/**
 * For the first page a visitor opens, before its text has loaded. Made once, when this file
 * loads, so each is the same component on every render. Nothing downloads until rendered.
 */
export const caseStudyParts: ReadonlyMap<string, CaseStudyParts> = new Map(
  [...loaders].map(([slug, load]) => [
    slug,
    {
      Body: lazy(async () => {
        const module = await load();
        return {
          default: ({ components }: BodyProps) => createElement(module.default, { components }),
        };
      }),
      Gallery: lazy(async () => {
        const module = await load();
        return {
          default: ({ label }: GalleryProps) =>
            createElement(Bento, { images: module.heroGallery ?? [], label, priority: true }),
        };
      }),
    },
  ]),
);
