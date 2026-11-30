import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { Container, type ContainerWidth } from '.';

const widths: ContainerWidth[] = ['content', 'wide'];

describe('Container', () => {
  describe('variants', () => {
    it.each(widths)('applies the %s width', (width) => {
      render(<Container width={width}>Hi</Container>);
      expect(screen.getByText('Hi')).toHaveClass(width);
    });
  });

  describe('roles and names', () => {
    it('adds no semantics of its own', () => {
      render(<Container>Content</Container>);
      expect(screen.getByText('Content').tagName).toBe('DIV');
    });
  });

  // keyboard: not interactive.

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(<Container>Content</Container>);
      await expectNoAxeViolations(container);
    });
  });
});
