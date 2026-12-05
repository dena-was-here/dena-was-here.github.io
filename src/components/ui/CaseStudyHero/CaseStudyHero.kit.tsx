import case01 from '../../../assets/placeholders/case-01.png?responsive';
import { CaseStudyHero } from './CaseStudyHero';

export const meta = {
  name: 'CaseStudyHero',
  description:
    'Top of a case study. On a real page the title is the h1; here it is an h3 to keep this page sane.',
};

export default function CaseStudyHeroKit() {
  return (
    <CaseStudyHero
      headingLevel={3}
      title="Placeholder case study"
      outcome="Placeholder one-line outcome."
      image={{ src: case01, alt: 'Placeholder hero image' }}
      meta={{ position: 'Placeholder role', timeframe: 'Placeholder timeframe', tools: ['Figma'] }}
      expertise={{
        label: 'What I did',
        items: [
          { id: 'one', name: 'Placeholder expertise', href: '/work' },
          { id: 'two', name: 'Another one', href: '/work' },
        ],
      }}
    />
  );
}
