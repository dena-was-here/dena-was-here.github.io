import { NotFound } from '../components/layout/NotFound';
import { caseStudies } from '../content/case-studies';
import { pages } from '../content/pages';
import { site } from '../content/site';
import { pageMeta } from '../lib/meta';

export const meta = () => pageMeta(site.pages.notFound);

export default function NotFoundPage() {
  return (
    <NotFound
      heading={pages.notFound.heading}
      body={pages.notFound.body}
      homeLabel={pages.notFound.home}
      cvLabel={pages.notFound.cv}
      workHeading={pages.notFound.work}
      studies={caseStudies}
    />
  );
}
