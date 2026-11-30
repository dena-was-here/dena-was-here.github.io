import case01 from '../../../assets/placeholders/case-01.png?responsive';
import case02 from '../../../assets/placeholders/case-02.png?responsive';
import { Grid } from '../../layout/Grid';
import { CaseStudyCard } from './CaseStudyCard';

export const meta = {
  name: 'CaseStudyCard',
  description:
    'One case study in a list. Single link (the title) stretched over the card. Narrow: stacked; roomy: side by side. Accent from content.',
};

export default function CaseStudyCardKit() {
  return (
    <Grid>
      <CaseStudyCard
        as="li"
        title="Placeholder case study one"
        summary="Placeholder summary for the kit."
        href="/"
        image={case01}
        tags={['Design systems', 'React']}
        accent="oklch(48% 0.15 262deg)"
      />
      <CaseStudyCard
        as="li"
        title="Placeholder case study two"
        summary="Placeholder summary for the kit."
        href="/"
        image={case02}
        tags={['UX research']}
        accent="oklch(45% 0.11 160deg)"
      />
    </Grid>
  );
}
