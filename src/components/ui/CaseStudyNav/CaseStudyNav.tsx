/**
 * CaseStudyNav: the way out of a case study, back to the previous one or on to the next.
 *
 * A11y notes:
 * - A <nav> landmark (labelled, e.g. "More case studies") with up to two links, each named
 *   by its study's title; the "Previous" / "Next" words above them are visible labels and
 *   are read with the link (aria-describedby), so the direction is never only an arrow.
 * - Each half is the hit area of its link (one tab stop each), with a visible focus ring.
 * - Side by side when there's room, stacked (previous first) when there isn't. The order in
 *   the source is the reading order, so keyboard and screen reader order match the layout.
 * - Each study's accent colour is passed on (already contrast-checked).
 */
import { useId, type CSSProperties } from 'react';
import { cx } from '../../../lib/cx';
import { Eyebrow } from '../Eyebrow';
import { Link } from '../Link';
import styles from './CaseStudyNav.module.css';

export interface CaseStudyNavLink {
  title: string;
  href: string;
  accent?: string;
}

export interface CaseStudyNavProps {
  /** The landmark's name, e.g. "More case studies". */
  label: string;
  previousLabel: string;
  nextLabel: string;
  previous?: CaseStudyNavLink;
  next?: CaseStudyNavLink;
}

function Item({
  study,
  eyebrow,
  direction,
}: {
  study: CaseStudyNavLink;
  eyebrow: string;
  direction: 'previous' | 'next';
}) {
  const eyebrowId = useId();
  const style = study.accent ? ({ '--color-accent': study.accent } as CSSProperties) : undefined;
  return (
    <div
      className={cx(styles.item, styles[direction])}
      style={style}
      data-accent={study.accent ? '' : undefined}
    >
      <div id={eyebrowId}>
        <Eyebrow>{eyebrow}</Eyebrow>
      </div>
      <p className={styles.title}>
        <Link
          href={study.href}
          withBackArrow={direction === 'previous'}
          withArrow={direction === 'next'}
          describedBy={eyebrowId}
        >
          {study.title}
        </Link>
      </p>
    </div>
  );
}

export function CaseStudyNav({
  label,
  previousLabel,
  nextLabel,
  previous,
  next,
}: CaseStudyNavProps) {
  if (!previous && !next) return null;
  return (
    <nav aria-label={label} className={styles.nav}>
      {previous ? <Item study={previous} eyebrow={previousLabel} direction="previous" /> : null}
      {next ? <Item study={next} eyebrow={nextLabel} direction="next" /> : null}
    </nav>
  );
}
