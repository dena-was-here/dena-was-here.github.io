import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { Text } from '.';

describe('Text', () => {
  describe('variants', () => {
    it.each(['small', 'base', 'lead'] as const)('size %s', (size) => {
      render(<Text size={size}>Copy</Text>);
      expect(screen.getByText('Copy')).toHaveClass(`size-${size}`);
    });

    it.each(['default', 'muted'] as const)('tone %s', (tone) => {
      render(<Text tone={tone}>Copy</Text>);
      expect(screen.getByText('Copy')).toHaveClass(`tone-${tone}`);
    });
  });

  describe('roles and names', () => {
    it('is a paragraph by default', () => {
      render(<Text>Copy</Text>);
      expect(screen.getByText('Copy').tagName).toBe('P');
    });
  });

  // keyboard: not interactive.

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(<Text>Copy</Text>);
      await expectNoAxeViolations(container);
    });
  });
});
