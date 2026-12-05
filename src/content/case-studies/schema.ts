/**
 * Case study frontmatter (BRIEF.md section 10). A case study drops in by adding a folder
 * whose index.mdx passes this schema: no component changes.
 */
import Color from 'colorjs.io';
import { z } from 'zod';
import { profile } from '../profile';

const expertiseIds = new Set(profile.expertise.map((item) => item.id));

const cssColour = z.string().refine(
  (value) => {
    try {
      new Color(value);
      return true;
    } catch {
      return false;
    }
  },
  { message: 'accent must be a CSS colour, e.g. "oklch(50% 0.15 262deg)" or "#3d63b8"' },
);

/**
 * A case study folder's index.mdx. The folder supplies the rest: its name gives the order
 * and slug, cover.* is the cover, and the other images are for the story.
 */
export const folderCaseStudySchema = z
  .object({
    title: z.string().min(1),
    summary: z.string().min(1),
    role: z.string().min(1),
    timeframe: z.string().min(1),
    team: z.string().min(1),
    tools: z.array(z.string().min(1)).min(1),
    outcome: z.string().min(1),
    tags: z.array(z.string().min(1)).default([]),
    /** What this study shows, by the CV's expertise ids (ui-visual, design-systems, ...).
     *  Shown as chips on the study, and the home page's chips open the studies that list them. */
    expertise: z
      .array(
        z.string().refine((id) => expertiseIds.has(id), {
          message: `expertise must be one of the CV's ids: ${[...expertiseIds].join(', ')}`,
        }),
      )
      .default([]),
    /** Describes cover.* for people who can't see it. */
    coverAlt: z.string().min(1),
    /** Optional: taken from the cover image when left out. Contrast-adjusted either way. */
    accent: cssColour.optional(),
  })
  .strict();

export type FolderCaseStudyFrontmatter = z.infer<typeof folderCaseStudySchema>;
