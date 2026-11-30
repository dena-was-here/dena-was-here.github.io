import { Cluster } from '../../layout/Cluster';
import { IconButton } from './IconButton';

export const meta = {
  name: 'IconButton',
  description: 'Icon-only actions. The label is required and is what screen readers hear.',
};

export default function IconButtonKit() {
  return (
    <Cluster>
      <IconButton label="Menu" icon="menu" variant="ghost" />
      <IconButton label="Copy email address" icon="copy" variant="ghost" />
    </Cluster>
  );
}
