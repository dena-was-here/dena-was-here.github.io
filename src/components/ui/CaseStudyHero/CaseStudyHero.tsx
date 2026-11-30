/**
 * CaseStudyHero: the top of a case study. Title, one-line outcome, project facts, hero image.
 *
 * A11y notes:
 * - A <header> inside the case study <article> (so not the page banner landmark).
 * - The title is the page's h1 by default; `headingLevel` exists only so /kit can show it
 *   without a second h1.
 * - Breadcrumbs, when given, come first, above the title, where people expect a trail
 *   (Dena, 2026-11-23). A route change still moves focus to the h1, so screen reader users
 *   land on the title. The eyebrow and outcome follow the title.
 * - The hero image has real alt text and loads eagerly with high priority (it's the LCP).
 */
import type { ReactNode } from 'react';
import type { Picture } from '../../../lib/images';
import { Eyebrow } from '../Eyebrow';
import { Heading, type HeadingLevel } from '../Heading';
import { Image } from '../Image';
import { ProjectMeta, type ProjectMetaProps } from '../ProjectMeta';
import { Text } from '../Text';
import styles from './CaseStudyHero.module.css';

export interface CaseStudyHeroProps {
  title: string;
  outcome: string;
  eyebrow?: string;
  meta: ProjectMetaProps;
  image: { src: Picture; alt: string };
  headingLevel?: HeadingLevel;
  /** Shown above the title: the Breadcrumbs. */
  breadcrumbs?: ReactNode;
  /** Shown instead of the single image, e.g. a full-width Bento gallery. */
  media?: ReactNode;
}

export function CaseStudyHero({
  title,
  outcome,
  eyebrow = 'Case study',
  meta,
  image,
  headingLevel = 1,
  breadcrumbs,
  media,
}: CaseStudyHeroProps) {
  return (
    <header className={styles.hero}>
      <div className={styles.intro}>
        {breadcrumbs}
        <Heading level={headingLevel} size="display">
          {title}
        </Heading>
        <Eyebrow>{eyebrow}</Eyebrow>
        <Text size="lead">{outcome}</Text>
      </div>
      {media ?? (
        <div className={styles.media}>
          <Image src={image.src} alt={image.alt} priority sizes="100vw" ratio="16/9" />
        </div>
      )}
      <ProjectMeta {...meta} />
    </header>
  );
}
