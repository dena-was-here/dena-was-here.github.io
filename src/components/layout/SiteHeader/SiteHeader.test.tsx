import { render, screen } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { MemoryRouter } from 'react-router';
import { beforeAll, describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { SiteHeader, type SiteHeaderProps } from '.';

// The menu is lazy-loaded. Load its module up front so the 1s findBy wait measures the
// header's behaviour, not how long the test runner takes to transform React Aria.
beforeAll(async () => {
  await import('../MobileNav');
});

const props: SiteHeaderProps = {
  siteName: 'Dena Emanuel',
  homeSuffix: ', home',
  navLabel: 'Main',
  navItems: [
    { href: '/work', label: 'Work' },
    { href: '/cv', label: 'CV' },
  ],
  menuLabel: 'Menu',
};

const tree = (path = '/') => (
  <MemoryRouter initialEntries={[path]}>
    <SiteHeader {...props} />
  </MemoryRouter>
);

describe('SiteHeader', () => {
  describe('variants', () => {
    it('without JS (prerendered HTML): the nav only, no menu button', () => {
      const html = renderToString(tree());
      expect(html).toContain('aria-label="Main"');
      expect(html).not.toContain('aria-label="Menu"');
      expect(html).not.toContain('data-enhanced');
    });

    it('with JS: adds the menu button used when the header is narrow', async () => {
      const { container } = render(tree());
      expect(container.querySelector('header')).toHaveAttribute('data-enhanced');
      expect(await screen.findByRole('button', { name: 'Menu' })).toBeInTheDocument();
    });
  });

  describe('roles and names', () => {
    it('is the banner with a Main navigation; the name links home', () => {
      render(tree('/cv'));
      expect(screen.getByRole('banner')).toBeInTheDocument();
      expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument();
      const home = screen.getByRole('link', { name: 'Dena Emanuel, home' });
      expect(home).toHaveAttribute('href', '/');
      expect(home).not.toHaveAttribute('aria-current');
      expect(screen.getByRole('link', { name: 'Work' })).toHaveAttribute('href', '/work');
      expect(screen.getByRole('link', { name: 'CV' })).toHaveAttribute('aria-current', 'page');
    });

    it('marks the name as the current page on the home page', () => {
      render(tree('/'));
      expect(screen.getByRole('link', { name: 'Dena Emanuel, home' })).toHaveAttribute(
        'aria-current',
        'page',
      );
    });
  });

  // keyboard: covered by Nav and MobileNav tests, and the e2e keyboard suite.

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(tree());
      await screen.findByRole('button', { name: 'Menu' });
      await expectNoAxeViolations(container);
    });
  });
});
