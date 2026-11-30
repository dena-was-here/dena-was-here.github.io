import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { Dialog } from '.';

const renderDialog = (extra: { size?: 'medium' | 'large'; hideTitle?: boolean } = {}) =>
  render(
    <Dialog triggerLabel="Open" title="Settings" {...extra}>
      <p>Body</p>
    </Dialog>,
  );

describe('Dialog', () => {
  describe('variants', () => {
    it.each(['medium', 'large'] as const)('size %s', async (size) => {
      const user = userEvent.setup();
      renderDialog({ size });
      await user.click(screen.getByRole('button', { name: 'Open' }));
      expect(screen.getByRole('dialog').closest(`.${size}`)).not.toBeNull();
    });
  });

  describe('roles and names', () => {
    it('is a dialog named by its title, even when the title is hidden', async () => {
      const user = userEvent.setup();
      renderDialog({ hideTitle: true });
      await user.click(screen.getByRole('button', { name: 'Open' }));
      expect(screen.getByRole('dialog', { name: 'Settings' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Close' })).toBeInTheDocument();
    });
  });

  describe('keyboard', () => {
    it('moves focus in, traps it, closes on Escape and returns focus to the trigger', async () => {
      const user = userEvent.setup();
      renderDialog();
      const trigger = screen.getByRole('button', { name: 'Open' });
      await user.tab();
      await user.keyboard('{Enter}');
      const dialog = await screen.findByRole('dialog');
      // React Aria moves focus in asynchronously.
      await waitFor(() => expect(dialog).toContainElement(document.activeElement as HTMLElement));
      await user.tab();
      await user.tab();
      expect(dialog).toContainElement(document.activeElement as HTMLElement);
      await user.keyboard('{Escape}');
      await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
      // Focus returns to the trigger on the next frame.
      await waitFor(() => expect(trigger).toHaveFocus());
    });

    it('closes with the Close button', async () => {
      const user = userEvent.setup();
      renderDialog();
      await user.click(screen.getByRole('button', { name: 'Open' }));
      await user.click(screen.getByRole('button', { name: 'Close' }));
      await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    });
  });

  describe('accessibility', () => {
    it('has no axe violations when open', async () => {
      const user = userEvent.setup();
      renderDialog();
      await user.click(screen.getByRole('button', { name: 'Open' }));
      await expectNoAxeViolations(document.body);
    });
  });
});
