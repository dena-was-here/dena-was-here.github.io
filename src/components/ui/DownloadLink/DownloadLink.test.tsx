import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { DownloadLink } from '.';

const props = { href: '/cv.pdf', label: 'Download CV', fileType: 'PDF', fileSize: '120 KB' };

describe('DownloadLink', () => {
  describe('variants', () => {
    it.each(['link', 'button'] as const)('%s appearance is still a download link', (appearance) => {
      render(<DownloadLink {...props} appearance={appearance} />);
      const link = screen.getByRole('link');
      expect(link).toHaveAttribute('href', '/cv.pdf');
      expect(link).toHaveAttribute('download');
    });
  });

  describe('roles and names', () => {
    it('names the file type and size', () => {
      render(<DownloadLink {...props} />);
      expect(screen.getByRole('link', { name: 'Download CV (PDF, 120 KB)' })).toBeInTheDocument();
    });
  });

  describe('keyboard', () => {
    it('is reachable with Tab', async () => {
      const user = userEvent.setup();
      render(<DownloadLink {...props} />);
      await user.tab();
      expect(screen.getByRole('link')).toHaveFocus();
    });
  });

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(<DownloadLink {...props} />);
      await expectNoAxeViolations(container);
    });
  });
});
