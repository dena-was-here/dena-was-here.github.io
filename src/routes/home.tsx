import { Cluster } from '../components/layout/Cluster';
import { Container } from '../components/layout/Container';
import { Grid } from '../components/layout/Grid';
import { PageCorner } from '../components/layout/PageCorner';
import { Section } from '../components/layout/Section';
import { CaseStudyCard } from '../components/ui/CaseStudyCard';
import { Link } from '../components/ui/Link';
import { PixelCluster } from '../components/ui/PixelCluster';
import { Text } from '../components/ui/Text';
import { caseStudies } from '../content/case-studies';
import { pages } from '../content/pages';
import { profile } from '../content/profile';
import { site } from '../content/site';
import { pageMeta } from '../lib/meta';

export const meta = () => pageMeta(site.pages.home, { path: '/' });

const copy = pages.home;

/**
 * Home: who Dena is (a greeting and intro), what she does (chips, each opening that expertise
 * on the CV) and the work. The full list with dates lives on /work.
 */
export default function Home() {
  return (
    <>
      <Container>
        <Section title={copy.heading} headingLevel={1} headingSize="wordmark" spacing="compact">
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
            {profile.expertise.map((item) => (
              <li key={item.id}>
                <Link href={`/cv#expertise-${item.id}`} appearance="chip">
                  {item.name}
                </Link>
              </li>
            ))}
          </Cluster>
        </Section>

        <Section title={copy.featured} headingSize="xs" spacing="none">
          <Grid>
            {caseStudies.map((study) => (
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
        </Section>
      </Container>
      {/* Last, so its keyboard button comes after the content; it still draws in the corner. */}
      <PageCorner playLabel={site.ui.playWithPixels}>
        <PixelCluster cols={14} rows={7} seed={8} />
      </PageCorner>
    </>
  );
}
