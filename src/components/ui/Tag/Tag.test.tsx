import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { Tag } from '.';

describe('Tag', () => {
  describe('variants', () => {
    it('is a bordered label', () => {
      render(<Tag>React</Tag>);
      expect(screen.getByText('React')).toHaveClass('tag');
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
