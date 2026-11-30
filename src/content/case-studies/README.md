# Case studies

One folder per case study:

```
01 Teeny rockers/
  index.mdx      the words: title, summary, role, and the story (copy 01's as a starter)
  cover.jpg      the cover on the Work page and the big image at the top of the case study
  any-other.jpg  images for the story: they appear only where index.mdx places them
```

- **The number orders them.** The rest of the folder name becomes the web address:
  `01 Teeny rockers` → `/work/teeny-rockers`. Rename the folder to change it.
- **A folder appears on the site once it has an `index.mdx`.** Empty folders are ignored.
  Once it has one, it must have a `cover` image (jpg, png or webp), or the build stops and
  says so.
- **`coverAlt`** in `index.mdx` describes the cover for people who can't see it.
- **Accent colour:** leave `accent` out to use the cover's main colour, or set one. Either
  way it's darkened if needed so text in it stays readable.
- **Add a case study when it's written.** There are no drafts or placeholders: keep a
  study's folder without `index.mdx` until it's ready, and it stays off the site. A test
  fails if a to-do note for Dena is left in a case study.
- **Only the cover shows on the Work page.** Other images in the folder are for the story:
  place one in the text with `import shot from './shot.jpg?responsive';` at the top and
  `<Figure src={shot} alt="..." />` where it goes (alt text is required, a test checks).
- **Gallery instead of a single top image:** import the images in `index.mdx` and
  `export const heroGallery = [{ src: shot, alt: '...' }, ...]` (see `04 Teeny rockers`).
  Reorder the list to rearrange it: tile 1 is wide, 2 is tall, 5 is big.
- After adding or changing a cover or accent, run `npm run content:accents`.

The template's placeholder studies were removed on 2026-11-23, and placeholder support
itself on 2026-11-24.
