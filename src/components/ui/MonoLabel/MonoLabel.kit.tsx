import { MonoLabel } from './MonoLabel';

export const meta = {
  name: 'MonoLabel',
  description: 'Small, muted meta text for dates, with tabular figures.',
};

export default function MonoLabelKit() {
  return (
    <p>
      <MonoLabel>
        <time dateTime="2026-11">Nov 2026</time>
      </MonoLabel>
    </p>
  );
}
