import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { Nav, type NavItem } from '.';

const items: NavItem[] = [
  { href: '/', label: 'Home' },
  { href: '/work', label: 'Work' },
  { href: '/cv', label: 'CV' },
];

const renderAt = (path: string, orientation?: 'horizontal' | 'vertical') =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Nav label="Main" items={items} orientation={orientation} />
    </MemoryRouter>,
  );

describe('Nav', () => {
  describe('variants', () => {
    it.each(['horizontal', 'vertical'] as const)('orientation %s', (orientation) => {
      renderAt('/', orientation);
      expect(screen.getByRole('list')).toHaveClass(orientation);
    });
  });

  describe('roles and names', () => {
    it('is a labelled navigation landmark with a list of links', () => {
      renderAt('/');
      expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument();
      expect(screen.getAllByRole('link')).toHaveLength(3);
    });

    it('a link to a spot on the page is a plain anchor, never current', () => {
      render(
        <MemoryRouter initialEntries={['/']}>
          <Nav
            label="Main"
            items={[
              { href: '/', label: 'Home' },
              { href: '#contact', label: 'Contact' },
            ]}
          />
        </MemoryRouter>,
      );
      const contact = screen.getByRole('link', { name: 'Contact' });
      expect(contact).toHaveAttribute('href', '#contact');
      expect(contact).not.toHaveAttribute('aria-current');
    });

    it('marks only the current page with aria-current', () => {
      renderAt('/work');
      expect(screen.getByRole('link', { name: 'Work' })).toHaveAttribute('aria-current', 'page');
      expect(screen.getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current');
    });

    it('marks a section link current on pages under it', () => {
      renderAt('/work/a-study');
      expect(screen.getByRole('link', { name: 'Work' })).toHaveAttribute('aria-current', 'page');
      expect(screen.getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current');
    });

    it('marks an item current for its extra paths too', () => {
      render(
        <MemoryRouter initialEntries={['/work/a-study']}>
          <Nav
            label="Main"
            items={[
              { href: '/', label: 'Work', also: ['/work'] },
              { href: '/cv', label: 'CV' },
            ]}
          />
        </MemoryRouter>,
      );
      expect(screen.getByRole('link', { name: 'Work' })).toHaveAttribute('aria-current', 'page');
      expect(screen.getByRole('link', { name: 'CV' })).not.toHaveAttribute('aria-current');
    });
  });

  describe('keyboard', () => {
    it('tabs through links in order', async () => {
      const user = userEvent.setup();
      renderAt('/');
      await user.tab();
      expect(screen.getByRole('link', { name: 'Home' })).toHaveFocus();
      await user.tab();
      expect(screen.getByRole('link', { name: 'Work' })).toHaveFocus();
    });
  });

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = renderAt('/cv');
      await expectNoAxeViolations(container);
    });
  });
});
