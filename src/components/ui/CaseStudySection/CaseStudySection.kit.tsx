import { CaseStudySection } from './CaseStudySection';

export const meta = {
  name: 'CaseStudySection',
  description: 'One chapter of a case study: a named region with prose, and optional wide visuals.',
};

export default function CaseStudySectionKit() {
  return (
    <CaseStudySection title="Context and problem" eyebrow="01" headingLevel={3}>
      <p>Placeholder copy: what was going on, and why it needed fixing.</p>
    </CaseStudySection>
  );
}
