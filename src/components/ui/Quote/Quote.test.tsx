import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { Quote } from '.';

describe('Quote', () => {
  describe('variants', () => {
    it('renders with and without attribution', () => {
      const { rerender, container } = render(<Quote>Words</Quote>);
      expect(container.querySelector('figcaption')).toBeNull();
      rerender(
        <Quote attribution="Sam" byline="Product lead">
          Words
        </Quote>,
      );
      expect(screen.getByText('Product lead')).toBeInTheDocument();
    });
  });

  describe('roles and names', () => {
    it('is a figure with a blockquote and the attribution in its figcaption', () => {
      render(<Quote attribution="Sam">Words</Quote>);
      const figure = screen.getByRole('figure');
      expect(figure.querySelector('figcaption')).toHaveTextContent('Sam');
      expect(figure.querySelector('blockquote')).toHaveTextContent('Words');
    });
  });

  // keyboard: not interactive.

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(<Quote attribution="Sam">Words</Quote>);
      await expectNoAxeViolations(container);
    });
  });
});
