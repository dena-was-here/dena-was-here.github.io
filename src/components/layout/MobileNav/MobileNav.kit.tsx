import { MobileNav } from './MobileNav';

export const meta = {
  name: 'MobileNav',
  description:
    'The menu button and modal menu for narrow headers. Only appears once JS is running; without JS the full nav wraps instead.',
};

export default function MobileNavKit() {
  return (
    <MobileNav
      menuLabel="Example menu"
      navLabel="Example menu links"
      items={[
        { href: '/', label: 'Home' },
        { href: '/kit', label: 'Kit' },
      ]}
    />
  );
}
