import { useSearchParams } from 'react-router';
import { Container } from '../components/layout/Container';
import { Stack } from '../components/layout/Stack';
import { PageCorner } from '../components/layout/PageCorner';
import { Section } from '../components/layout/Section';
import { Link } from '../components/ui/Link';
import { PixelCluster } from '../components/ui/PixelCluster';
import { Text } from '../components/ui/Text';
import { WorkList, type WorkListItem } from '../components/ui/WorkList';
import { caseStudies } from '../content/case-studies';
import { expertiseById, studiesFor } from '../content/expertise';
import { pages } from '../content/pages';
import { site } from '../content/site';
import { useHydrated } from '../hooks/useHydrated';
import { pageMeta } from '../lib/meta';

export const meta = () => pageMeta(site.pages.work, { path: '/work' });

const projects: WorkListItem[] = caseStudies.map((study) => ({
  key: study.slug,
  href: study.href,
  title: study.title,
  summary: study.summary,
  accent: study.accent,
  tags: study.tags,
  // Just when: the role and other details live in the tags and on the case study.
  meta: [study.timeframe],
}));

/**
 * ?expertise=design-systems (from an expertise chip) shows only the studies for it. Read
 * once hydrated, so the prerendered page (every study) and the first render match; an
 * unknown id shows everything.
 */
function useExpertiseFilter() {
  const [params] = useSearchParams();
  const hydrated = useHydrated();
  return hydrated ? expertiseById(params.get('expertise')) : undefined;
}

export default function Work() {
  const filter = useExpertiseFilter();
  const matching = filter ? new Set(studiesFor(filter.id).map((study) => study.slug)) : null;
  const shown = matching ? projects.filter((project) => matching.has(project.key)) : projects;
  return (
    <>
      <Container>
        <Section
          title={site.pages.work.heading}
          headingLevel={1}
          headingSize="wordmark"
          spacing="compact"
        >
          <Text size="lead">{pages.work.intro}</Text>
        </Section>

        <Section title={pages.work.projects} headingSize="xs" spacing="none">
          <Stack space="s">
            {filter ? (
              <Text>
                {pages.work.filtered(filter.name)}{' '}
                <Link href="/work" appearance="inline">
                  {pages.work.showAll}
                </Link>
              </Text>
            ) : null}
            <WorkList items={shown} headingLevel={3} />
          </Stack>
        </Section>
      </Container>
      {/* Last, so its keyboard button comes after the content; it still draws in the corner. */}
      <PageCorner playLabel={site.ui.playWithPixels}>
        <PixelCluster cols={14} rows={7} seed={21} />
      </PageCorner>
    </>
  );
}
