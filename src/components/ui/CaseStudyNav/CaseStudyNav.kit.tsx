import { CaseStudyNav } from './CaseStudyNav';

export const meta = {
  name: 'CaseStudyNav',
  description:
    'The bottom of a case study: previous on the left, next on the right (stacked when narrow). Each half is one link, named by its title.',
};

export default function CaseStudyNavKit() {
  return (
    <CaseStudyNav
      label="More placeholder case studies"
      previousLabel="Previous case study"
      nextLabel="Next case study"
      previous={{
        title: 'Placeholder case study one',
        href: '/',
        accent: 'oklch(45% 0.11 260deg)',
      }}
      next={{ title: 'Placeholder case study two', href: '/', accent: 'oklch(45% 0.11 160deg)' }}
    />
  );
}
