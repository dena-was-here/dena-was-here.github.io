import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { Card } from '.';

describe('Card', () => {
  describe('variants', () => {
    it.each(['raised', 'sunken', 'outline'] as const)('tone %s', (tone) => {
      render(<Card tone={tone}>Body</Card>);
      expect(screen.getByText('Body').parentElement).toHaveClass(tone);
    });

    it('can stretch its link over the card', () => {
      render(<Card linked>Body</Card>);
      expect(screen.getByText('Body').parentElement).toHaveClass('linked');
    });
  });

  describe('roles and names', () => {
    it('can be an article', () => {
      render(<Card as="article">Body</Card>);
      expect(screen.getByRole('article')).toBeInTheDocument();
    });

    it('a linked card still has exactly one link', () => {
      render(
        <Card linked>
          <a href="/x">Project</a>
        </Card>,
      );
      expect(screen.getAllByRole('link')).toHaveLength(1);
    });
  });

  // keyboard: the card itself is not interactive; its link is a normal link.

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(<Card as="article">Body</Card>);
      await expectNoAxeViolations(container);
    });
  });
});
