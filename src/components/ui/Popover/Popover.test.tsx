import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { DialogTrigger } from 'react-aria-components';
import { Button } from '../Button';
import { PopoverShell } from '.';

const renderPopover = () =>
  render(
    <DialogTrigger>
      <Button>Open</Button>
      <PopoverShell label="Options">
        <a href="/one">One</a>
        <a href="/two">Two</a>
      </PopoverShell>
    </DialogTrigger>,
  );

describe('Popover', () => {
  describe('roles and names', () => {
    it('opens a dialog named by its label', async () => {
      const user = userEvent.setup();
      renderPopover();
      await user.click(screen.getByRole('button', { name: 'Open' }));
      expect(await screen.findByRole('dialog', { name: 'Options' })).toBeInTheDocument();
    });
  });

  describe('keyboard', () => {
    it('moves focus in, closes on Escape and returns focus to the button', async () => {
      const user = userEvent.setup();
      renderPopover();
      const trigger = screen.getByRole('button', { name: 'Open' });
      await user.tab();
      await user.keyboard('{Enter}');
      const dialog = await screen.findByRole('dialog');
      await waitFor(() => expect(dialog).toContainElement(document.activeElement as HTMLElement));
      await user.keyboard('{Escape}');
      await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
      await waitFor(() => expect(trigger).toHaveFocus());
    });
  });

  describe('a11y', () => {
    it('has no axe violations when open', async () => {
      const user = userEvent.setup();
      const { container } = renderPopover();
      await user.click(screen.getByRole('button', { name: 'Open' }));
      await screen.findByRole('dialog');
      await expectNoAxeViolations(container.ownerDocument.body);
    });
  });
});
