/**
 * Every route in the site. Adding a route here gives it the whole standards suite:
 * structure, axe, keyboard, targets, layout matrix, reflow, reduced motion and no-JS.
 * Keep in sync with src/routes.ts. Case studies are read from their folders, so a new one
 * gets the full suite (and the link check) without anyone remembering to add it here.
 */
import { caseStudySources } from '../../scripts/case-study-sources';

export interface RouteSpec {
  path: string;
  name: string;
  /** false for noindex pages. The whole site is noindex now (Dena, 2026-11-23), so all false. */
  indexable: boolean;
}

export const routes: RouteSpec[] = [
  // The work list is the home page; case studies stay under /work/.
  { path: '/', name: 'work', indexable: false },
  ...caseStudySources().map(({ slug }) => ({
    path: `/work/${slug}`,
    name: slug,
    indexable: false,
  })),
  { path: '/cv', name: 'cv', indexable: false },
  { path: '/404', name: 'not-found', indexable: false },
  { path: '/kit', name: 'kit', indexable: false },
];
