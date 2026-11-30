import type { Config } from '@react-router/dev/config';
import { caseStudySources } from './scripts/case-study-sources';

/** One prerendered page per case study (folders and single MDX files). */
function caseStudyPaths(): string[] {
  return caseStudySources().map((source) => `/work/${source.slug}`);
}

// Static site: no server rendering at request time, every route prerendered
// at build time so the semantic HTML is in the page source (BRIEF.md section 3).
export default {
  appDirectory: 'src',
  ssr: false,
  async prerender({ getStaticPaths }) {
    return [...getStaticPaths(), ...caseStudyPaths(), '/404'];
  },
} satisfies Config;
