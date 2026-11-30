import { Nav } from './Nav';

export const meta = {
  name: 'Nav',
  description:
    'A labelled list of links. The current page gets aria-current and a bar; the bar previews on hover.',
};

export default function NavKit() {
  return (
    <Nav
      label="Example"
      items={[
        { href: '/', label: 'Home' },
        { href: '/kit', label: 'Kit (current)' },
      ]}
    />
  );
}
