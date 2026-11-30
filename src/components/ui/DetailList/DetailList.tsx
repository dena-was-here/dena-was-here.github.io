/**
 * DetailList: label/value pairs (project facts, contact details).
 *
 * A11y notes:
 * - A description list: each label is a <dt>, each value a <dd>, grouped in a <div> per
 *   pair (valid HTML), so screen readers announce the pairing.
 * - Lays out as an auto-fit grid: one column when narrow, several when there's room.
 */
import type { ReactNode } from 'react';
import styles from './DetailList.module.css';

export interface Detail {
  label: string;
  value: ReactNode;
}

export interface DetailListProps {
  items: Detail[];
}

export function DetailList({ items }: DetailListProps) {
  return (
    <dl className={styles.list}>
      {items.map(({ label, value }) => (
        <div key={label} className={styles.row}>
          <dt className={styles.label}>{label}</dt>
          <dd className={styles.value}>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
