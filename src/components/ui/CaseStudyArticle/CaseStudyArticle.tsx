/**
 * CaseStudyArticle: the outer shell of a case study page, carrying its accent colour.
 *
 * A11y notes:
 * - An <article>: a case study is a self-contained piece (BRIEF.md section 6).
 * - The accent is a set of custom-property overrides on the article, so every kit component
 *   inside picks it up. Pass the contrast-checked accent from the content index, never the
 *   raw frontmatter value.
 */
import type { CSSProperties, ReactNode } from 'react';
import { Container } from '../../layout/Container';
import styles from './CaseStudyArticle.module.css';

export interface CaseStudyArticleProps {
  /** Contrast-checked accent colour. */
  accent: string;
  children: ReactNode;
}

export function CaseStudyArticle({ accent, children }: CaseStudyArticleProps) {
  const style = { '--color-accent': accent } as CSSProperties;
  return (
    <article style={style} data-accent>
      <Container>
        <div className={styles.flow}>{children}</div>
      </Container>
    </article>
  );
}
