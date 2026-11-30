import { SkillGroup } from './SkillGroup';

export const meta = {
  name: 'SkillGroup',
  description:
    'A heading and a list of skills, as tags (CV tools) or one per line with pixel bullets (How I work).',
};

export default function SkillGroupKit() {
  return (
    <>
      <SkillGroup
        title="Expertise"
        skills={['CSS/SASS', 'HTML', 'React & Vue', 'Web accessibility', 'Responsive web']}
      />
      <SkillGroup title="How I work" skills={['Adaptable', 'Collaborative']} display="pixels" />
    </>
  );
}
