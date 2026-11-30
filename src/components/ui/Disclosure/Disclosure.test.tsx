import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { Disclosure } from '.';

describe('Disclosure', () => {
  describe('variants', () => {
    it('starts closed', () => {
      render(<Disclosure title="More">Panel</Disclosure>);
      expect(screen.getByRole('button', { name: 'More' })).toHaveAttribute(
        'aria-expanded',
        'false',
      );
    });
  });

  describe('roles and names', () => {
    it('wraps the trigger in a heading when given a level', () => {
      render(
        <Disclosure title="More" headingLevel={3}>
          Panel
        </Disclosure>,
      );
      expect(screen.getByRole('heading', { level: 3, name: 'More' })).toBeInTheDocument();
    });

    it('adds no heading without a level', () => {
      render(<Disclosure title="More">Panel</Disclosure>);
      expect(screen.queryByRole('heading')).toBeNull();
    });
  });

  describe('keyboard', () => {
    it('toggles with Enter and Space', async () => {
      const user = userEvent.setup();
      render(<Disclosure title="More">Panel text</Disclosure>);
      const button = screen.getByRole('button', { name: 'More' });
      expect(button).toHaveAttribute('aria-expanded', 'false');
      await user.tab();
      await user.keyboard('{Enter}');
      expect(button).toHaveAttribute('aria-expanded', 'true');
      expect(screen.getByText('Panel text')).toBeVisible();
      await user.keyboard(' ');
      expect(button).toHaveAttribute('aria-expanded', 'false');
    });
  });

  describe('accessibility', () => {
    it('has no axe violations, open or closed', async () => {
      const user = userEvent.setup();
      const { container } = render(
        <>
          <Disclosure title="Closed">Panel</Disclosure>
          <Disclosure title="Open">Panel</Disclosure>
        </>,
      );
      await user.click(screen.getByRole('button', { name: 'Open' }));
      await expectNoAxeViolations(container);
    });
  });

  // reduced motion: only the chevron rotates, inside a no-preference media query.
});
