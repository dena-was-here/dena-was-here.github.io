import { Container } from '../components/layout/Container';
import { PageCorner } from '../components/layout/PageCorner';
import { Section } from '../components/layout/Section';
import { PixelCluster } from '../components/ui/PixelCluster';
import { Text } from '../components/ui/Text';
import { WorkList, type WorkListItem } from '../components/ui/WorkList';
import { caseStudies } from '../content/case-studies';
import { pages } from '../content/pages';
import { site } from '../content/site';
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

export default function Work() {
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
          <WorkList items={projects} headingLevel={3} />
        </Section>
      </Container>
      {/* Last, so its keyboard button comes after the content; it still draws in the corner. */}
      <PageCorner playLabel={site.ui.playWithPixels}>
        <PixelCluster cols={14} rows={7} seed={21} />
      </PageCorner>
    </>
  );
}
