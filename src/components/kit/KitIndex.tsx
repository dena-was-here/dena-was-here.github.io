/**
 * KitIndex: plumbing for the /kit route, not a kit component.
 * Finds every *.kit.tsx under src/components and renders it in a labelled section.
 * Adding a kit file is all it takes to appear here (and in the e2e axe scan).
 */
import type { ComponentType } from 'react';
import { KitExample } from './KitExample';

interface KitModule {
  meta: { name: string; description: string };
  default: ComponentType;
}

/**
 * Only components the site uses. The ones it doesn't (listed in ./hidden.ts) are left out
 * of the import itself, not just hidden, so none of their code or CSS reaches visitors
 * (Dena, 2026-11-24). Vite needs these patterns written out; tests/kit-usage.test.ts
 * checks they match hidden.ts.
 */
const modules = import.meta.glob<KitModule>(
  [
    '../**/*.kit.tsx',
    '!../**/Accordion/*.kit.tsx',
    '!../**/BeforeAfter/*.kit.tsx',
    '!../**/Card/*.kit.tsx',
    '!../**/CaseStudyCard/*.kit.tsx',
    '!../**/Disclosure/*.kit.tsx',
    '!../**/DownloadLink/*.kit.tsx',
    '!../**/Parallax/*.kit.tsx',
    '!../**/Quote/*.kit.tsx',
    '!../**/Reveal/*.kit.tsx',
    '!../**/ScrollProgress/*.kit.tsx',
    '!../**/SharedElement/*.kit.tsx',
    '!../**/Spacer/*.kit.tsx',
    '!../**/Stagger/*.kit.tsx',
    '!../**/Switch/*.kit.tsx',
    '!../**/Tabs/*.kit.tsx',
    '!../**/Video/*.kit.tsx',
    '!../**/WorkCanvas/*.kit.tsx',
    '!../**/WorkWall/*.kit.tsx',
  ],
  { eager: true },
);

const kitEntries = Object.values(modules).sort((a, b) => a.meta.name.localeCompare(b.meta.name));

export function KitIndex() {
  return (
    <>
      {kitEntries.map(({ meta, default: Example }) => (
        <KitExample key={meta.name} name={meta.name} description={meta.description}>
          <Example />
        </KitExample>
      ))}
    </>
  );
}
