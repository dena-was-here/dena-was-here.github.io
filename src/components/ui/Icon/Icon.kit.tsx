import { iconsHiddenFromKit } from '../../kit/hidden';
import { Cluster } from '../../layout/Cluster';
import { MonoLabel } from '../MonoLabel';
import { Icon, iconNames } from './Icon';

export const meta = {
  name: 'Icon',
  description:
    'Stroke icons in currentColor, sized to the text. Always decorative; the control around them names them.',
};

/** The icons the site uses; the rest belong to components hidden from the kit (see kit/hidden.ts). */
const inUse = iconNames.filter((name) => !iconsHiddenFromKit.includes(name));

export default function IconKit() {
  return (
    <Cluster as="ul">
      {inUse.map((name) => (
        <li key={name}>
          <Icon name={name} /> <MonoLabel>{name}</MonoLabel>
        </li>
      ))}
    </Cluster>
  );
}
