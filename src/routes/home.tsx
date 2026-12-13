import { Cluster } from '../components/layout/Cluster';
import { Container } from '../components/layout/Container';
import { Grid } from '../components/layout/Grid';
import { PageCorner } from '../components/layout/PageCorner';
import { Section } from '../components/layout/Section';
import { CaseStudyCard } from '../components/ui/CaseStudyCard';
import { Link } from '../components/ui/Link';
import { Tag } from '../components/ui/Tag';
import { PixelCluster } from '../components/ui/PixelCluster';
import { Text } from '../components/ui/Text';
import { caseStudies } from '../content/case-studies';
import { pages } from '../content/pages';
import { expertiseWithStudies, workHrefFor } from '../content/expertise';
import { profile } from '../content/profile';
import { site } from '../content/site';
import { pageMeta } from '../lib/meta';

export const meta = () => pageMeta(site.pages.home, { path: '/' });

const copy = pages.home;

/** The current role: the CV's newest job. */
const current = profile.experience[0];

/** The home page shows at most four studies, in folder order; the rest are on /work. */
const FEATURED_MAX = 4;
const featured = caseStudies.slice(0, FEATURED_MAX);

/**
 * Home: who Dena is (a greeting, her current role and what she's open to, and an intro), what she does (chips, each opening
 * the Work page for that expertise) and the work. The full list with dates lives on /work.
 */
export default function Home() {
  return (
    <>
      <Container>
        <Section title={copy.heading} headingLevel={1} headingSize="wordmark" spacing="compact">
          <Cluster as="ul" space="2xs">
            {copy.titles.map((title) => (
              <li key={title}>
                <Tag size="large">{title}</Tag>
              </li>
            ))}
          </Cluster>
          <Text>
            {current ? <strong>{copy.roleAt(current.title, current.organisation)}</strong> : null}
            <span aria-hidden="true"> · </span>
            <span className="visually-hidden">. </span>
            {copy.openTo}
          </Text>
          <Text size="lead">{copy.intro}</Text>
          <Text>{copy.more}</Text>
          <Cluster space="s">
            <Link href="/work" appearance="button">
              {copy.workCta}
            </Link>
            <Link href="/cv" appearance="button-secondary">
              {copy.cvCta}
            </Link>
          </Cluster>
        </Section>

        <Section title={copy.expertiseLabel} headingSize="xs" spacing="compact">
          <Cluster as="ul" space="2xs">
            {expertiseWithStudies().map((item) => (
              <li key={item.id}>
                <Link href={workHrefFor(item.id)} appearance="chip">
                  {item.name}
                </Link>
              </li>
            ))}
          </Cluster>
        </Section>

        <Section title={copy.featured} headingSize="xs" spacing="none">
          <Grid>
            {featured.map((study) => (
              <CaseStudyCard
                key={study.slug}
                title={study.title}
                summary={study.summary}
                href={study.href}
                image={study.hero.src}
                tags={study.tags}
                accent={study.accent}
                headingLevel={3}
                layout="stacked"
              />
            ))}
          </Grid>
          <Link href="/work" appearance="standalone" withArrow>
            {copy.allWork}
          </Link>
        </Section>
      </Container>
      {/* Last, so its keyboard button comes after the content; it still draws in the corner. */}
      <PageCorner playLabel={site.ui.playWithPixels}>
        <PixelCluster cols={14} rows={7} seed={8} />
      </PageCorner>
    </>
  );
}
