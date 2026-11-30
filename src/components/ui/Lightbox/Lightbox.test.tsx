import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { Lightbox } from '.';

const image = { src: '/x.png', width: 800, height: 600, alt: 'Checkout screen' } as const;

describe('Lightbox', () => {
  describe('variants', () => {
    it('is named by the alt text, with the caption under the large image', async () => {
      const user = userEvent.setup();
      render(<Lightbox {...image} caption="The new checkout" />);
      await user.click(screen.getByRole('button', { name: 'View larger: Checkout screen' }));
      const dialog = await screen.findByRole('dialog', { name: 'Checkout screen' });
      expect(dialog).toHaveTextContent('The new checkout');
    });

    it('switches between fitting the screen and actual size, scrollable by keyboard', async () => {
      const user = userEvent.setup();
      render(<Lightbox {...image} />);
      await user.click(screen.getByRole('button', { name: 'View larger: Checkout screen' }));
      expect(screen.queryByRole('region')).toBeNull();
      await user.click(await screen.findByRole('button', { name: 'Actual size' }));
      const area = screen.getByRole('region', { name: 'Checkout screen, at actual size' });
      expect(area).toHaveAttribute('tabindex', '0');
      await user.click(screen.getByRole('button', { name: 'Fit to screen' }));
      expect(screen.queryByRole('region')).toBeNull();
    });

    it('opens fitted to the screen again each time', async () => {
      const user = userEvent.setup();
      render(<Lightbox {...image} />);
      const open = screen.getByRole('button', { name: 'View larger: Checkout screen' });
      await user.click(open);
      await user.click(await screen.findByRole('button', { name: 'Actual size' }));
      await user.keyboard('{Escape}');
      await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
      await user.click(open);
      expect(await screen.findByRole('button', { name: 'Actual size' })).toBeInTheDocument();
    });
  });

  describe('roles and names', () => {
    it('the thumbnail is a button named after the image', () => {
      render(<Lightbox {...image} />);
      expect(
        screen.getByRole('button', { name: 'View larger: Checkout screen' }),
      ).toBeInTheDocument();
    });
  });

  describe('keyboard', () => {
    it('opens with Enter and closes with Escape, returning focus', async () => {
      const user = userEvent.setup();
      render(<Lightbox {...image} />);
      await user.tab();
      await user.keyboard('{Enter}');
      const dialog = await screen.findByRole('dialog');
      await waitFor(() => expect(dialog).toContainElement(document.activeElement as HTMLElement));
      await user.keyboard('{Escape}');
      await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
      await waitFor(() =>
        expect(screen.getByRole('button', { name: 'View larger: Checkout screen' })).toHaveFocus(),
      );
    });
  });

  describe('accessibility', () => {
    it('has no axe violations open or closed', async () => {
      const user = userEvent.setup();
      const { container } = render(<Lightbox {...image} caption="Big" />);
      await expectNoAxeViolations(container);
      await user.click(screen.getByRole('button'));
      await expectNoAxeViolations(document.body);
    });
  });
});
