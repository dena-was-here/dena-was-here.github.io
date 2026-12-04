import { SiteHeader } from './SiteHeader';

export const meta = {
  name: 'SiteHeader',
  description:
    'Site name and main nav, bare bold text. Narrow it and (with JS) the nav becomes a menu button; without JS it wraps.',
};

export default function SiteHeaderKit() {
  return (
    <SiteHeader
      siteName="Example name"
      homeSuffix=", home"
      navLabel="Example header links"
      navItems={[
        { href: '/', label: 'Home' },
        { href: '/kit', label: 'Kit' },
      ]}
      menuLabel="Example header menu"
    />
  );
}
