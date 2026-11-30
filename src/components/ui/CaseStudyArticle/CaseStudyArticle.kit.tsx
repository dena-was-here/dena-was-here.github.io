import { Stat } from '../Stat';
import { CaseStudyArticle } from './CaseStudyArticle';

export const meta = {
  name: 'CaseStudyArticle',
  description:
    'The <article> around a case study. Its accent recolours every kit component inside (here, a green one).',
};

export default function CaseStudyArticleKit() {
  return (
    <CaseStudyArticle accent="oklch(45% 0.11 160deg)">
      <Stat value="00%" label="placeholder metric, in this article's accent" />
    </CaseStudyArticle>
  );
}
