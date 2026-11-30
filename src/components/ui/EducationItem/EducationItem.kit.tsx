import { EducationItem } from './EducationItem';

export const meta = {
  name: 'EducationItem',
  description: 'One qualification: a heading, then institution and year.',
};

export default function EducationItemKit() {
  return (
    <>
      <EducationItem
        qualification="Diploma of Communication Arts & Design"
        institution="Example institution"
        year="2000"
      />
    </>
  );
}
