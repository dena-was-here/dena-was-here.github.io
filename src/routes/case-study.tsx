import { createElement, Suspense } from 'react';
import { NotFound } from '../components/layout/NotFound';
import { PageCorner } from '../components/layout/PageCorner';
import { mdxComponents } from '../components/mdx/mdxComponents';
import { Bento } from '../components/ui/Bento';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { CaseStudyArticle } from '../components/ui/CaseStudyArticle';
import { CaseStudyHero } from '../components/ui/CaseStudyHero';
import { CaseStudyNav } from '../components/ui/CaseStudyNav';
import { PixelCluster } from '../components/ui/PixelCluster';
import {
  caseStudies,
  getCaseStudy,
  nextCaseStudy,
  previousCaseStudy,
} from '../content/case-studies';
import { caseStudyParts, loadCaseStudy, loadedCaseStudy } from '../content/case-studies/bodies';
import { pages } from '../content/pages';
import { site } from '../content/site';
import { pageMeta } from '../lib/meta';
import { seedFromKey } from '../lib/pixels';
import type { Route } from './+types/case-study';

// Every case study page is prerendered with its text. Having a (build-time) loader means
// the clientLoader below doesn't run when a visitor first opens a page, so that HTML stays
// as it is. Moving between pages in the site, it waits for the study's text to load, so the
// new page arrives whole instead of its text popping in a moment later.
export function loader() {
  return null;
}

export async function clientLoader({ params }: Route.ClientLoaderArgs) {
  await loadCaseStudy(params.slug);
  return null;
}

export function meta({ params }: Route.MetaArgs) {
  const study = getCaseStudy(params.slug);
  if (!study) return pageMeta(site.pages.notFound);
  return pageMeta(
    { title: `${study.title} | ${site.name}`, description: study.summary },
    {
      path: study.href,
      type: 'article',
      previewTitle: study.title,
      image: `/og/${study.slug}.jpg`,
      imageAlt: study.hero.alt,
    },
  );
}

export default function CaseStudyPage({ params }: Route.ComponentProps) {
  const study = getCaseStudy(params.slug);
  // This study's text and gallery load with this page only (see bodies.ts).
  const parts = study ? caseStudyParts.get(study.slug) : undefined;
  if (!study || !parts) {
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
  const next = nextCaseStudy(study.slug);
  const previous = previousCaseStudy(study.slug);
  const { Body, Gallery } = parts;
  const ready = loadedCaseStudy(study.slug);
  const galleryLabel = `${study.title} ${pages.caseStudy.galleryLabel}`;

  return (
    <CaseStudyArticle accent={study.accent}>
      <CaseStudyHero
        title={study.title}
        breadcrumbs={
          <Breadcrumbs
            items={[{ label: pages.caseStudy.breadcrumbWork, href: '/' }, { label: study.title }]}
          />
        }
        outcome={study.outcome}
        image={study.hero}
        media={
          !study.hasHeroGallery ? undefined : ready ? (
            <Bento images={ready.heroGallery ?? []} label={galleryLabel} priority />
          ) : (
            <Suspense fallback={null}>
              <Gallery label={galleryLabel} />
            </Suspense>
          )
        }
        meta={{
          position: study.role,
          timeframe: study.timeframe,
          team: study.team,
          tools: [...study.tools],
        }}
      />
      {ready ? (
        createElement(ready.default, { components: mdxComponents })
      ) : (
        <Suspense fallback={null}>
          <Body components={mdxComponents} />
        </Suspense>
      )}
      <CaseStudyNav
        label={pages.caseStudy.moreLabel}
        previousLabel={pages.caseStudy.previous}
        nextLabel={pages.caseStudy.next}
        previous={
          previous
            ? { title: previous.title, href: previous.href, accent: previous.accent }
            : undefined
        }
        next={next ? { title: next.title, href: next.href, accent: next.accent } : undefined}
      />
      {/* Last, so its keyboard button comes after the content; it still draws in the corner. */}
      <PageCorner playLabel={site.ui.playWithPixels}>
        <PixelCluster cols={14} rows={7} seed={seedFromKey(study.slug)} tone="accent" />
      </PageCorner>
    </CaseStudyArticle>
  );
}
