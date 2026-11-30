import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { CopyValue } from '.';

const props = {
  value: '021 151 7813',
  href: 'tel:+64211517813',
  copyLabel: 'Copy phone number',
  copiedLabel: 'Copied',
  failedLabel: "Couldn't copy",
};

describe('CopyValue', () => {
  describe('variants', () => {
    it('shows the value as a link', () => {
      render(<CopyValue {...props} />);
      expect(screen.getByRole('link', { name: /021.151.7813/ })).toHaveAttribute(
        'href',
        'tel:+64211517813',
      );
    });
  });

  describe('roles and names', () => {
    it('has a copy button named by copyLabel', () => {
      render(<CopyValue {...props} />);
      expect(screen.getByRole('button', { name: 'Copy phone number' })).toBeInTheDocument();
    });
  });

  describe('keyboard', () => {
    it('copies the value (with ordinary spaces) and announces it', async () => {
      const user = userEvent.setup();
      const writeText = vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue();
      render(<CopyValue {...props} />);
      await user.tab();
      await user.tab();
      await user.keyboard('{Enter}');
      expect(writeText).toHaveBeenCalledWith('021 151 7813');
      expect(await screen.findByRole('status')).toHaveTextContent('Copied');
    });

    it('says so when the browser refuses', async () => {
      const user = userEvent.setup();
      vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValue(new Error('denied'));
      render(<CopyValue {...props} />);
      await user.click(screen.getByRole('button', { name: 'Copy phone number' }));
      expect(await screen.findByRole('status')).toHaveTextContent("Couldn't copy");
    });
  });

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(<CopyValue {...props} />);
      await expectNoAxeViolations(container);
    });
  });

  // reduced motion: nothing moves; the icon swaps and the tooltip appears without animation.
});
