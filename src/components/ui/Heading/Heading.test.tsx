import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../../../tests/utils/axe';
import { Heading, type HeadingLevel, type HeadingSize } from '.';

const levels: HeadingLevel[] = [1, 2, 3, 4, 5, 6];
const sizes: HeadingSize[] = ['wordmark', 'display', 'xl', 'l', 'm', 's', 'xs'];

describe('Heading', () => {
  describe('variants', () => {
    it.each(levels)('renders level %i as the matching heading element', (level) => {
      render(<Heading level={level}>Title</Heading>);
      const heading = screen.getByRole('heading', { level, name: 'Title' });
      expect(heading.tagName).toBe(`H${level}`);
    });

    it.each(sizes)('size %s changes looks, not the level', (size) => {
      render(
        <Heading level={2} size={size}>
          Title
        </Heading>,
      );
      expect(screen.getByRole('heading', { level: 2 })).toHaveClass(`size-${size}`);
    });
  });

  describe('roles and names', () => {
    it('exposes its id for aria-labelledby', () => {
      render(
        <section aria-labelledby="h">
          <Heading level={2} id="h">
            Work
          </Heading>
        </section>,
      );
      expect(screen.getByRole('region', { name: 'Work' })).toBeInTheDocument();
    });
  });

  describe('accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(<Heading level={1}>Title</Heading>);
      await expectNoAxeViolations(container);
    });
  });
});
