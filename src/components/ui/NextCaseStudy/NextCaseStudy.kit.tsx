import { NextCaseStudy } from './NextCaseStudy';

export const meta = {
  name: 'NextCaseStudy',
  description:
    'The way on to the next case study. One link, whole block clickable, tinted by its accent.',
};

export default function NextCaseStudyKit() {
  return (
    <NextCaseStudy title="Placeholder case study two" href="/" accent="oklch(45% 0.11 160deg)" />
  );
}
