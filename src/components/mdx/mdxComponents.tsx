/**
 * The MDX element map: what markdown and JSX in case study files turn into.
 *
 * - Markdown elements map to kit components (## -> Heading level 2, lists -> List...).
 * - `#` (h1) is refused: the case study title is the page's only h1.
 * - Markdown images are refused: use <Figure> (alt, size and caption are required there).
 * - Kit components listed here can be used in MDX without importing them.
 * - Only what the case studies use is mapped, so nothing else ships. Numbered lists and block
 *   quotes fail the build with a pointer to the component to map back in
 *   (List, Quote); so do the unused widgets, which simply aren't listed
 *   (BeforeAfter, Lightbox, Tabs). For one study, import the component in that study's MDX
 *   instead (Herding Meeple imports BeforeAfter): it then ships only in that study's chunk.
 */
import type { MDXComponents } from 'mdx/types';
import type { ReactNode } from 'react';
import { Callout } from '../ui/Callout';
import { CaseStudySection } from '../ui/CaseStudySection';
import { Figure } from '../ui/Figure';
import { Heading } from '../ui/Heading';
import { List } from '../ui/List';
import { ProcessStep, ProcessSteps } from '../ui/ProcessStep';
import { Stat } from '../ui/Stat';
import { Stats } from '../ui/Stats';
import { TextLink } from '../ui/TextLink';

type WithChildren = { children?: ReactNode };

/** A markdown element no case study uses yet: fail loudly rather than render unstyled. */
function notMapped(element: string, component: string) {
  return () => {
    throw new Error(
      `Case study MDX uses ${element}, which isn't mapped. Map it to ${component} in src/components/mdx/mdxComponents.tsx.`,
    );
  };
}

export const mdxComponents: MDXComponents = {
  h1: () => {
    throw new Error('Case study MDX must not use "#" headings: the title is the page h1.');
  },
  h2: ({ children }: WithChildren) => <Heading level={2}>{children}</Heading>,
  h3: ({ children }: WithChildren) => <Heading level={3}>{children}</Heading>,
  h4: ({ children }: WithChildren) => <Heading level={4}>{children}</Heading>,
  ul: ({ children }: WithChildren) => <List>{children}</List>,
  a: ({ href, children }: WithChildren & { href?: string }) => (
    <TextLink href={href ?? '#'}>{children}</TextLink>
  ),
  ol: notMapped('a numbered list', 'List (add an ordered option back)'),
  blockquote: notMapped('a block quote', 'Quote'),
  img: () => {
    throw new Error('Use <Figure> in case study MDX, not markdown images.');
  },

  // Available as JSX in MDX without an import.
  Callout,
  CaseStudySection,
  Figure,
  ProcessStep,
  ProcessSteps,
  Stat,
  Stats,
};
