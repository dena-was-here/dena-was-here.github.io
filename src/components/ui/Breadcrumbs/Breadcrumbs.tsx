/**
 * Breadcrumbs: where this page sits (Work > Case study title).
 *
 * A11y notes:
 * - <nav aria-label="Breadcrumb"> with an ordered list, per the WAI-ARIA breadcrumb pattern.
 * - The last item is the current page: plain text with aria-current="page", not a link.
 * - Separators are CSS-only, so they aren't read out.
 */
import { Link } from '../Link';
import styles from './Breadcrumbs.module.css';

export interface Crumb {
  label: string;
  /** Omit for the current page (the last crumb). */
  href?: string;
}

export interface BreadcrumbsProps {
  items: Crumb[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className={styles.list}>
        {items.map((item, index) => {
          const current = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className={styles.item}>
              {current || !item.href ? (
                <span aria-current={current ? 'page' : undefined} className={styles.current}>
                  {item.label}
                </span>
              ) : (
                <Link href={item.href}>{item.label}</Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
