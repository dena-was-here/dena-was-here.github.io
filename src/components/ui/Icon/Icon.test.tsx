import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { Icon, iconNames } from '.';

describe('Icon', () => {
  describe('variants', () => {
    it.each(iconNames)('renders %s', (name) => {
      const { container } = render(<Icon name={name} />);
      expect(container.querySelector(`[data-icon="${name}"] path`)).toHaveAttribute('d');
    });
  });

  describe('roles and names', () => {
    it('is hidden from assistive tech and never focusable', () => {
      const { container } = render(<Icon name="close" />);
      const svg = container.querySelector('svg');
      expect(svg).toHaveAttribute('aria-hidden', 'true');
      expect(svg).toHaveAttribute('focusable', 'false');
    });
  });

  // keyboard: not interactive.

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(<Icon name="download" />);
      await expectNoAxeViolations(container);
    });
  });
});
