import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { Bento, type BentoImage } from '.';

const images: BentoImage[] = ['one', 'two', 'three'].map((name) => ({
  src: { sources: {}, img: { src: `/${name}.png`, w: 1600, h: 900 } },
  alt: `Image ${name}`,
}));

describe('Bento', () => {
  describe('variants', () => {
    it('loads everything lazily by default', () => {
      const { container } = render(<Bento images={images} label="Gallery" />);
      const loading = [...container.querySelectorAll('img')].map((i) => i.getAttribute('loading'));
      expect(loading).toEqual(['lazy', 'lazy', 'lazy']);
    });

    it('loads only the first image eagerly with priority', () => {
      const { container } = render(<Bento images={images} label="Gallery" priority />);
      const loading = [...container.querySelectorAll('img')].map((i) => i.getAttribute('loading'));
      expect(loading).toEqual(['eager', 'lazy', 'lazy']);
    });
  });

  describe('roles and names', () => {
    it('is a named group holding a list, with each image described, in order', () => {
      render(<Bento images={images} label="Gallery" />);
      const list = within(screen.getByRole('group', { name: 'Gallery' })).getByRole('list');
      expect(within(list).getAllByRole('listitem')).toHaveLength(3);
      expect(
        within(list)
          .getAllByRole('img')
          .map((img) => img.getAttribute('alt')),
      ).toEqual(['Image one', 'Image two', 'Image three']);
    });
  });

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(<Bento images={images} label="Gallery" />);
      await expectNoAxeViolations(container);
    });
  });
});
