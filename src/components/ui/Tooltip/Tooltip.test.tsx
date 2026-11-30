import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { IconButton } from '../IconButton';
import { Tooltip } from '.';

const renderTooltip = () =>
  render(
    <Tooltip content="Download your CV">
      <IconButton label="Download CV" icon="download" />
    </Tooltip>,
  );

describe('Tooltip', () => {
  describe('variants', () => {
    it('shows on focus', async () => {
      const user = userEvent.setup();
      renderTooltip();
      await user.tab();
      expect(await screen.findByRole('tooltip')).toHaveTextContent('Download your CV');
    });
  });

  describe('roles and names', () => {
    it('describes its trigger without replacing the trigger name', async () => {
      const user = userEvent.setup();
      renderTooltip();
      await user.tab();
      const tooltip = await screen.findByRole('tooltip');
      const button = screen.getByRole('button', { name: 'Download CV' });
      expect(button.getAttribute('aria-describedby')).toContain(tooltip.id);
      expect(button).toHaveAccessibleDescription('Download your CV');
    });

    it('with repeatsName, screen readers do not hear the name a second time', async () => {
      const user = userEvent.setup();
      render(
        <Tooltip content="Copy email address" repeatsName>
          <IconButton label="Copy email address" icon="copy" />
        </Tooltip>,
      );
      await user.tab();
      expect(await screen.findByRole('tooltip')).toHaveTextContent('Copy email address');
      expect(
        screen.getByRole('button', { name: 'Copy email address' }),
      ).toHaveAccessibleDescription('');
    });
  });

  describe('keyboard', () => {
    it('hides on Escape', async () => {
      const user = userEvent.setup();
      renderTooltip();
      await user.tab();
      await screen.findByRole('tooltip');
      await user.keyboard('{Escape}');
      await waitFor(() => expect(screen.queryByRole('tooltip')).toBeNull());
    });
  });

  describe('accessibility', () => {
    it('has no axe violations while showing', async () => {
      const user = userEvent.setup();
      renderTooltip();
      await user.tab();
      await screen.findByRole('tooltip');
      await expectNoAxeViolations(document.body);
    });
  });
});
