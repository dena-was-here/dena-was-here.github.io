import { Cluster } from '../../layout/Cluster';
import { Tag } from './Tag';

export const meta = {
  name: 'Tag',
  description: 'Static labels for tools and disciplines. Group them in a list.',
};

export default function TagKit() {
  return (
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
  );
}
