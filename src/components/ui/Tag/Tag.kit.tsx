import { Cluster } from '../../layout/Cluster';
import { Tag } from './Tag';

export const meta = {
  name: 'Tag',
  description:
    'Labels only, for tools and disciplines: a pixel and plain text, no box, so they never look clickable. Group them in a list.',
};

export default function TagKit() {
  return (
    <>
      <Cluster as="ul" space="2xs">
        <li>
          <Tag>Figma</Tag>
        </li>
        <li>
          <Tag>React</Tag>
        </li>
        <li>
          <Tag>Design systems</Tag>
        </li>
      </Cluster>
      <Cluster as="ul" space="2xs">
        <li>
          <Tag size="large">Large, for a short set</Tag>
        </li>
        <li>
          <Tag size="large">Like job titles</Tag>
        </li>
      </Cluster>
    </>
  );
}
