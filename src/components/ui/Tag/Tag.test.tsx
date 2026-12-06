import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { Tag } from '.';

describe('Tag', () => {
  describe('variants', () => {
    it('is a label, small by default', () => {
      render(<Tag>React</Tag>);
      expect(screen.getByText('React')).toHaveClass('tag');
      expect(screen.getByText('React')).not.toHaveClass('large');
    });

    it('has a large size for a short, prominent set', () => {
      render(<Tag size="large">Design engineer</Tag>);
      expect(screen.getByText('Design engineer')).toHaveClass('tag', 'large');
    });
  });

  describe('roles and names', () => {
    it('is static text, not a control', () => {
      render(<Tag>React</Tag>);
      expect(screen.queryByRole('button')).toBeNull();
      expect(screen.queryByRole('link')).toBeNull();
    });
  });

  // keyboard: not interactive.

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(<Tag>React</Tag>);
      await expectNoAxeViolations(container);
    });
  });
});
