import type { PageMeta } from '../content/site';
import { site } from '../content/site';

/** Link previews (LinkedIn, Slack, email): 1200 x 630, made by scripts/postbuild.ts. */
export const PREVIEW_WIDTH = 1200;
export const PREVIEW_HEIGHT = 630;

interface PreviewOptions {
  /** The page's address, from the root: "/cv". */
  path: string;
  /** Site-relative preview image ("/og/numerik.jpg") and its alt text. Default: the site's. */
  image?: string;
  imageAlt?: string;
  type?: 'website' | 'article';
  /** The preview's title, when it should differ from the browser tab's. */
  previewTitle?: string;
}

/**
 * Title and description from a page's content entry, plus the tags link previews read.
 * (Every page is noindex: root.tsx. Previews still work: they don't come from search.)
 */
export function pageMeta(page: PageMeta, preview?: PreviewOptions) {
  const tags: Record<string, string>[] = [
    { title: page.title },
    { name: 'description', content: page.description },
  ];
  if (!preview) return tags;
  return [
    ...tags,
    { property: 'og:site_name', content: site.name },
    { property: 'og:type', content: preview.type ?? 'website' },
    { property: 'og:title', content: preview.previewTitle ?? page.title },
    { property: 'og:description', content: page.description },
    { property: 'og:url', content: site.url + preview.path },
    { property: 'og:image', content: site.url + (preview.image ?? site.preview.image) },
    { property: 'og:image:width', content: String(PREVIEW_WIDTH) },
    { property: 'og:image:height', content: String(PREVIEW_HEIGHT) },
    { property: 'og:image:alt', content: preview.imageAlt ?? site.preview.alt },
    { name: 'twitter:card', content: 'summary_large_image' },
  ];
}
