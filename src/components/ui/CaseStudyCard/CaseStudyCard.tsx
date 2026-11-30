/**
 * CaseStudyCard: one case study in a list (home page, work index).
 *
 * A11y notes:
 * - An <article> (or <li><article> via `as`), with one link: the title. The link's hit area
 *   covers the card, so there's a single tab stop and a single, meaningful link name.
 * - The image is decorative here (alt="") because the title says what it is; the case
 *   study page gives the hero real alt text.
 * - Stacks image over text when narrow and sits side by side when roomy, based on the
 *   card's own width (container query), not the viewport.
 * - The case study's accent colour is applied via --color-accent, already contrast-checked.
 */
import type { CSSProperties } from 'react';
import type { Picture } from '../../../lib/images';
import { cx } from '../../../lib/cx';
import { Cluster } from '../../layout/Cluster';
import { Heading, type HeadingLevel } from '../Heading';
import { Image } from '../Image';
import { Link } from '../Link';
import { Tag } from '../Tag';
import { Text } from '../Text';
import styles from './CaseStudyCard.module.css';

export interface CaseStudyCardProps {
  title: string;
  summary: string;
  href: string;
  image: Picture;
  tags?: string[];
  /** Already contrast-checked accent (from content data). */
  accent?: string;
  headingLevel?: HeadingLevel;
  layout?: 'stacked' | 'adaptive';
  as?: 'article' | 'li';
}

export function CaseStudyCard({
  title,
  summary,
  href,
  image,
  tags = [],
  accent,
  headingLevel = 3,
  layout = 'adaptive',
  as = 'article',
}: CaseStudyCardProps) {
  const style = accent ? ({ '--color-accent': accent } as CSSProperties) : undefined;
  const body = (
    <article
      className={cx(styles.card, styles[layout])}
      style={style}
      data-accent={accent ? '' : undefined}
    >
      <div className={styles.media}>
        <Image src={image} alt="" ratio="4/3" sizes="(min-width: 40rem) 30rem, 100vw" />
      </div>
      <div className={styles.body}>
        <Heading level={headingLevel} size="s">
          <Link href={href} appearance="inline">
            {title}
          </Link>
        </Heading>
        <Text size="small" tone="muted">
          {summary}
        </Text>
        {tags.length ? (
          <Cluster as="ul" space="2xs">
            {tags.map((tag) => (
              <li key={tag}>
                <Tag>{tag}</Tag>
              </li>
            ))}
          </Cluster>
        ) : null}
      </div>
    </article>
  );
  return as === 'li' ? <li className={styles.item}>{body}</li> : body;
}
