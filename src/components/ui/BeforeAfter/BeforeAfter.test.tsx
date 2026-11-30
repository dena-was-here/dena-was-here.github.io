import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { BeforeAfter, type BeforeAfterProps } from '.';

const pic = { sources: {}, img: { src: '/x.png', w: 1600, h: 1000 } };
const props: BeforeAfterProps = {
  label: 'Compare checkout',
  before: { src: pic, alt: 'Old checkout' },
  after: { src: pic, alt: 'New checkout' },
};

describe('BeforeAfter', () => {
  describe('variants', () => {
    it('starts at the given value', () => {
      render(<BeforeAfter {...props} defaultValue={30} />);
      expect(screen.getByRole('slider')).toHaveValue('30');
    });

    it('renders a caption when given', () => {
      render(<BeforeAfter {...props} caption="Checkout, 2024 vs 2025" />);
      expect(screen.getByRole('figure').querySelector('figcaption')).toHaveTextContent(
        'Checkout, 2024 vs 2025',
      );
    });
  });

  describe('roles and names', () => {
    it('is a named slider with a meaningful value, and both images have alt text', () => {
      render(<BeforeAfter {...props} />);
      const slider = screen.getByRole('slider', {
        name: 'Compare checkout: how much of the after image is shown',
      });
      expect(slider.getAttribute('aria-valuetext')).toMatch(/^50\s?%$/);
      expect(screen.getByRole('img', { name: 'Old checkout' })).toBeInTheDocument();
      expect(screen.getByRole('img', { name: 'New checkout' })).toBeInTheDocument();
    });
  });

  describe('keyboard', () => {
    it('moves with arrow keys, Home and End (no dragging needed)', async () => {
      const user = userEvent.setup();
      render(<BeforeAfter {...props} />);
      await user.tab();
      const slider = screen.getByRole('slider');
      expect(slider).toHaveFocus();
      await user.keyboard('{ArrowRight}');
      expect(slider).toHaveValue('51');
      await user.keyboard('{Home}');
      expect(slider).toHaveValue('0');
      await user.keyboard('{End}');
      expect(slider).toHaveValue('100');
      expect(slider.getAttribute('aria-valuetext')).toMatch(/^100\s?%$/);
    });
  });

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(<BeforeAfter {...props} caption="Compare" />);
      await expectNoAxeViolations(container);
    });
  });

  // reduced motion: nothing animates; the divider only follows the user's input.
});
