import { render, screen } from '@testing-library/react';
import type { ComponentType } from 'react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { CaseStudySection } from '../ui/CaseStudySection';
import { Figure } from '../ui/Figure';
import { mdxComponents } from './mdxComponents';

type Any = ComponentType<Record<string, unknown>>;
const get = (name: string) => mdxComponents[name as keyof typeof mdxComponents] as Any;

describe('MDX element map (BRIEF.md 12.2: points at kit components)', () => {
  it('links become kit TextLinks', () => {
    const A = get('a');
    render(
      <MemoryRouter>
        <A href="https://example.com">Example</A>
      </MemoryRouter>,
    );
    expect(screen.getByRole('link', { name: /Example/ })).toHaveAttribute(
      'href',
      'https://example.com',
    );
  });

  it.each([
    ['h2', 2],
    ['h3', 3],
    ['h4', 4],
  ] as const)('%s becomes a kit Heading at level %i', (tag, level) => {
    const C = get(tag);
    render(<C>Title</C>);
    expect(screen.getByRole('heading', { level, name: 'Title' })).toHaveClass('heading');
  });

  it('lists become kit Lists', () => {
    const Ul = get('ul');
    render(
      <Ul>
        <li>a</li>
      </Ul>,
    );
    expect(screen.getByRole('list')).toHaveClass('list', 'bullet');
  });

  it.each([
    ['ol', 'List'],
    ['blockquote', 'Quote'],
  ])('%s fails loudly until it is mapped (to %s)', (tag, component) => {
    const C = get(tag);
    expect(() => render(<C>x</C>)).toThrow(new RegExp(`Map it to ${component}`));
  });

  it('refuses # headings (the title is the only h1) and markdown images', () => {
    const H1 = get('h1');
    const Img = get('img');
    expect(() => render(<H1>Nope</H1>)).toThrow(/title is the page h1/);
    expect(() => render(<Img />)).toThrow(/Use <Figure>/);
  });

  it('exposes kit components to MDX by name', () => {
    expect(mdxComponents.CaseStudySection).toBe(CaseStudySection);
    expect(mdxComponents.Figure).toBe(Figure);
  });

  it('only maps what the case studies use, so unused widgets do not ship', () => {
    for (const name of ['BeforeAfter', 'Lightbox', 'Tabs', 'Quote']) {
      expect(mdxComponents).not.toHaveProperty(name);
    }
  });
});
