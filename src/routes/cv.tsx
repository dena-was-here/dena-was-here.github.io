import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { Container } from '../components/layout/Container';
import { useHydrated } from '../hooks/useHydrated';
import { PageCorner } from '../components/layout/PageCorner';
import { Grid } from '../components/layout/Grid';
import { Prose } from '../components/layout/Prose';
import { Section } from '../components/layout/Section';
import { Stack } from '../components/layout/Stack';
import { EducationItem } from '../components/ui/EducationItem';
import { ExpertiseList } from '../components/ui/ExpertiseList';
import { SegmentedControl } from '../components/ui/SegmentedControl';
import { PixelCluster } from '../components/ui/PixelCluster';
import { SkillGroup } from '../components/ui/SkillGroup';
import { Text } from '../components/ui/Text';
import { Timeline, type TimelineEntry } from '../components/ui/Timeline';
import { pages } from '../content/pages';
import { profile } from '../content/profile';
import { site } from '../content/site';
import { cvViewOptions, expertiseFor, parseCvView, type CvView } from '../lib/cvFocus';
import { pageMeta } from '../lib/meta';

export const meta = () => pageMeta(site.pages.cv, { path: '/cv' });

const experience: TimelineEntry[] = profile.experience.map((role) => ({
  ...role,
  summary: (
    <Prose>
      {role.summary.map((paragraph) => (
        <p key={paragraph.slice(0, 24)}>{paragraph}</p>
      ))}
    </Prose>
  ),
}));

/**
 * The role focus. ?focus= is the source of truth, so each view has its own link; choosing
 * a view updates local state straight away (so the animation starts at once) and then the
 * address, replacing the history entry rather than adding one per click.
 */
function useCvView() {
  const [params, setParams] = useSearchParams();
  const hydrated = useHydrated();
  const fromUrl = hydrated ? parseCvView(params.get('focus')) : 'all';
  const [view, setView] = useState<CvView>(fromUrl);
  const [seen, setSeen] = useState<CvView>(fromUrl);
  if (fromUrl !== seen) {
    setSeen(fromUrl);
    setView(fromUrl);
  }
  const choose = (next: CvView) => {
    setView(next);
    setParams(next === 'all' ? {} : { focus: next }, { replace: true, preventScrollReset: true });
  };
  return [view, choose] as const;
}

export default function Cv() {
  const copy = pages.cv;
  const [view, setView] = useCvView();
  const expertise = expertiseFor(view);
  return (
    <>
      <Container>
        <Section
          title={site.pages.cv.heading}
          headingLevel={1}
          headingSize="wordmark"
          spacing="compact"
        >
          <Text size="lead">{profile.tagline}</Text>
          <Prose>
            <p>{copy.intro}</p>
            {profile.story.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </Prose>
        </Section>

        <Section title={copy.sections.experience}>
          <Timeline items={experience} headingLevel={3} />
        </Section>

        <Section title={copy.sections.expertise}>
          <SegmentedControl
            label={copy.focus.label}
            options={cvViewOptions(copy.focus.all)}
            value={view}
            onChange={setView}
          />
          <p className="visually-hidden" role="status">
            {view === 'all'
              ? copy.focus.announceAll
              : copy.focus.announce(profile.cvFocus[view].expertise)}
          </p>
          <ExpertiseList
            items={expertise.items}
            more={expertise.more}
            headingLevel={3}
            showMoreLabel={copy.focus.showMore}
            showFewerLabel={copy.focus.showFewer}
            moreListLabel={copy.focus.moreList}
            anchorPrefix="expertise-"
          />
        </Section>

        <Section title={copy.sections.tools}>
          <Grid>
            {profile.tools.map((group) => (
              <SkillGroup key={group.title} title={group.title} skills={[...group.tools]} />
            ))}
          </Grid>
        </Section>

        <Section title={copy.sections.howIWork}>
          <SkillGroup skills={[...profile.howIWork]} display="pixels" />
        </Section>

        <Section title={copy.sections.education}>
          <Stack as="ul" space="m">
            {profile.education.map((item) => (
              <li key={item.qualification}>
                <EducationItem
                  qualification={item.qualification}
                  institution={item.institution}
                  year={item.year}
                  headingLevel={3}
                >
                  <Text size="small" tone="muted">
                    {item.subjects}
                  </Text>
                </EducationItem>
              </li>
            ))}
          </Stack>
        </Section>

        <Section title={copy.sections.referees}>
          <Text>{profile.referees}</Text>
        </Section>
      </Container>
      {/* Last, so its keyboard button comes after the content; it still draws in the corner. */}
      <PageCorner playLabel={site.ui.playWithPixels}>
        <PixelCluster cols={14} rows={7} seed={3} />
      </PageCorner>
    </>
  );
}
