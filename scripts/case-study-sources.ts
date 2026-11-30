/**
 * Every case study on disk, for build scripts, config and tests (Node only).
 *
 * Each is a folder: "src/content/case-studies/01 Teeny rockers/index.mdx" plus its images.
 * The folder name gives the order and slug; "cover.*" is the cover; other images are for
 * the story. A folder counts once it has an index.mdx.
 */
import { existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import {
  IMAGE_FILE,
  isCover,
  orderFromFolder,
  slugFromFolder,
} from '../src/content/case-studies/folders';

export const CASE_STUDY_DIR = join(process.cwd(), 'src/content/case-studies');

export interface CaseStudySource {
  slug: string;
  order: number;
  folder: string;
  mdx: string;
  /** Absolute path of cover.*, or null when it's missing (an error the tests report). */
  cover: string | null;
  images: string[];
}

export function caseStudySources(dir = CASE_STUDY_DIR): CaseStudySource[] {
  const sources: CaseStudySource[] = [];
  for (const entry of readdirSync(dir).sort()) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) {
      const mdx = join(path, 'index.mdx');
      if (!existsSync(mdx)) continue; // Not started yet: stays off the site.
      const files = readdirSync(path).sort();
      const cover = files.find(isCover);
      sources.push({
        slug: slugFromFolder(entry),
        order: orderFromFolder(entry),
        folder: entry,
        mdx,
        cover: cover ? join(path, cover) : null,
        images: files.filter((f) => IMAGE_FILE.test(f) && !isCover(f)).map((f) => join(path, f)),
      });
    }
  }
  return sources;
}
