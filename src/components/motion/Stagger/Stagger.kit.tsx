import { Stagger } from './Stagger';

export const meta = {
  name: 'Stagger',
  description:
    'A list whose items reveal in turn as they scroll in. Semantics untouched; reduced motion: static.',
};

export default function StaggerKit() {
  return (
    <Stagger layout="grid">
      {['One', 'Two', 'Three', 'Four', 'Five', 'Six'].map((item) => (
        <li key={item} data-kit-box>
          {item}
        </li>
      ))}
    </Stagger>
  );
}
