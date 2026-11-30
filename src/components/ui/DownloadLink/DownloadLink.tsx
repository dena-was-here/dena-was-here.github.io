/**
 * DownloadLink: a link to a file, saying what you'll get before you get it.
 *
 * A11y notes:
 * - The visible text includes the file type and size: "Download CV (PDF, 120 KB)".
 * - A plain <a download> (not client-side routing), so the browser handles the file.
 * - 44px target; can look like a button but is still a link.
 */
import { buttonClassName } from '../Button/buttonClassName';
import { Icon } from '../Icon';
import styles from './DownloadLink.module.css';

export interface DownloadLinkProps {
  href: string;
  label: string;
  /** e.g. "PDF". */
  fileType: string;
  /** e.g. "120 KB". */
  fileSize: string;
  appearance?: 'link' | 'button';
}

export function DownloadLink({
  href,
  label,
  fileType,
  fileSize,
  appearance = 'link',
}: DownloadLinkProps) {
  return (
    <a
      href={href}
      download
      className={appearance === 'button' ? buttonClassName('secondary') : styles.link}
    >
      <Icon name="download" />
      <span>
        {label}{' '}
        <span className={styles.meta}>
          ({fileType}, {fileSize})
        </span>
      </span>
    </a>
  );
}
