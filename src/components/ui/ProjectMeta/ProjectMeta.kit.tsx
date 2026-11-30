import { ProjectMeta } from './ProjectMeta';

export const meta = {
  name: 'ProjectMeta',
  description: 'The facts of a project as a description list. Missing fields are simply left out.',
};

export default function ProjectMetaKit() {
  return (
    <ProjectMeta
      position="Placeholder role"
      timeframe="Placeholder timeframe"
      team="Placeholder team"
      tools={['Figma', 'React', 'CSS']}
    />
  );
}
