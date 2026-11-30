/**
 * Timeline: CV work experience, newest first.
 *
 * A11y notes:
 * - An ordered list: order is the point (BRIEF.md section 6).
 * - Each role is a heading at `headingLevel`, so screen reader users can jump role to role.
 * - Dates are <time datetime="YYYY-MM"> with a human label; "Present" when there's no end.
 * - The connecting line and dots are decorative CSS.
 */
import type { ReactNode } from 'react';
import { Heading, type HeadingLevel } from '../Heading';
import { MonoLabel } from '../MonoLabel';
import styles from './Timeline.module.css';

export interface TimelineEntry {
  title: string;
  organisation?: string;
  /** ISO year ("2022") or year-month ("2022-03"). */
  start: string;
  /** ISO year or year-month, or omit for a current role. */
  end?: string;
  summary?: ReactNode;
}

export interface TimelineProps {
  items: TimelineEntry[];
  headingLevel?: HeadingLevel;
}

const monthYear = new Intl.DateTimeFormat('en-NZ', { month: 'short', year: 'numeric' });

export function formatYearMonth(value: string): string {
  // A year on its own is shown as just the year: no month is made up.
  if (/^\d{4}$/.test(value)) return value;
  const [year, month = '1'] = value.split('-');
  return monthYear.format(new Date(Date.UTC(Number(year), Number(month) - 1, 15)));
}

export function Timeline({ items, headingLevel = 3 }: TimelineProps) {
  return (
    <ol className={styles.timeline}>
      {items.map((item) => (
        <li key={`${item.title}-${item.start}`} className={styles.entry}>
          <MonoLabel>
            <time dateTime={item.start}>{formatYearMonth(item.start)}</time>
            {' to '}
            {item.end ? <time dateTime={item.end}>{formatYearMonth(item.end)}</time> : 'Present'}
          </MonoLabel>
          <Heading level={headingLevel} size="xs">
            {item.title}
          </Heading>
          {item.organisation ? <p className={styles.organisation}>{item.organisation}</p> : null}
          {item.summary ? <div className={styles.summary}>{item.summary}</div> : null}
        </li>
      ))}
    </ol>
  );
}
