import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import type { Picture } from '../../../lib/images';
import { Image } from '.';

const picture: Picture = {
  sources: { avif: '/a-480.avif 480w, /a-960.avif 960w', webp: '/a-480.webp 480w' },
  img: { src: '/a-960.png', w: 960, h: 540 },
};

describe('Image', () => {
  describe('variants', () => {
    it('renders a <picture> with typed sources and intrinsic size from a build-time picture', () => {
      const { container } = render(<Image src={picture} alt="Hero" />);
      expect(container.querySelector('source[type="image/avif"]')).toHaveAttribute(
        'srcset',
        picture.sources.avif,
      );
      const img = screen.getByRole('img', { name: 'Hero' });
      expect(img).toHaveAttribute('width', '960');
      expect(img).toHaveAttribute('height', '540');
    });

    it('renders a plain <img> from a URL with explicit size', () => {
      render(<Image src="/x.png" width={100} height={50} alt="X" />);
      expect(screen.getByRole('img', { name: 'X' })).toHaveAttribute('width', '100');
    });

    it('lazy-loads by default and loads eagerly with priority', () => {
      const { rerender } = render(<Image src={picture} alt="Hero" />);
      expect(screen.getByRole('img')).toHaveAttribute('loading', 'lazy');
      rerender(<Image src={picture} alt="Hero" priority />);
      expect(screen.getByRole('img')).toHaveAttribute('loading', 'eager');
      expect(screen.getByRole('img')).toHaveAttribute('fetchpriority', 'high');
    });

    it.each(['16/9', '4/3'] as const)('crops to %s', (ratio) => {
      render(<Image src={picture} alt="Hero" ratio={ratio} />);
      expect(screen.getByRole('img')).toHaveClass(`ratio-${ratio.replace('/', 'x')}`);
    });
  });

  describe('roles and names', () => {
    it('decorative images are hidden from assistive tech', () => {
      const { container } = render(<Image src={picture} alt="" />);
      expect(screen.queryByRole('img')).toBeNull();
      expect(container.querySelector('img')).toHaveAttribute('alt', '');
    });
  });

  // keyboard: not interactive.

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(<Image src={picture} alt="Hero" />);
      await expectNoAxeViolations(container);
    });
  });
});
