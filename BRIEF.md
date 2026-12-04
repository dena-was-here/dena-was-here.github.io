# Portfolio website: build brief for the coding agent

Owner: Dena Emanuel (UI / UX / design systems / front-end, New Zealand).
Read this whole file at the start of every session, then read `COMPONENTS.md` (create it in step 1 if it doesn't exist yet).

---

## 1. What we're building

A combined portfolio and CV site that sells Dena's case studies and gets her hired for senior UI/UX, design systems and front-end roles.

- Clean, modern, calm. Slick animation that serves the case studies, never decoration for its own sake.
- Everything should feel smooth and delightful, on a phone, a laptop, a 4K monitor, an ultrawide or a keyboard-only setup.
- Tone of copy: dry, self-deprecating, Kiwi understatement. Honest and grounded, never corporate or oversold. Do not inflate titles, scale or seniority. Use wording exactly as supplied in `src/content/`.
- The codebase is not itself a skills showcase. Favour boring, readable, maintainable code over clever code.

## 2. Non-negotiables

1. **Semantic HTML first.** Correct elements, landmarks and heading structure. No `div` soup, no click handlers on non-interactive elements.
2. **Accessibility: WCAG 2.2 AA minimum**, and go beyond it where it is cheap (see section 6).
3. **Liquid layout, not just "responsive".** Fluid type, fluid space, intrinsic grids, container queries. Few or no hard breakpoints (section 5).
4. **Component-first.** Every reusable UI element comes from the shared kit. You do not hand-write buttons, headings, cards, images, links or dialogs on pages (section 4).
5. **One motion language.** All durations, easings and springs come from shared tokens. Every animation has a reduced-motion alternative (section 7).
6. **Tokens only.** No hard-coded colours, font sizes, spacing, radii, durations or easings outside the token files.

## 3. Stack

- **Vite + React (current stable) + TypeScript (strict).**
- **React Router** with **static prerendering of every route**, so the semantic HTML exists in the page source (good for crawlers, link previews and no-JS fallbacks). If prerendering fights the page transitions, Next.js static export is an acceptable alternative: stop and ask first.
- **CSS:** modern plain CSS with **CSS Modules per component**. Custom properties for tokens, `@layer` for cascade order (`reset, tokens, base, layout, components, utilities`), container queries, `clamp()`, logical properties, `:focus-visible`, `prefers-reduced-motion`, `prefers-color-scheme`. No Tailwind, no CSS-in-JS. Dena is a CSS person: write mobile-first, lean on the cascade, keep specificity flat.
- **Accessible primitives:** use one headless library for all interactive widgets (dialog, tabs, disclosure, tooltip, switch, menu). Pick **React Aria Components** or **Radix Primitives**, state which in `COMPONENTS.md`, and use it consistently. Style them with our tokens in the kit. Do not hand-roll focus traps, ARIA state machines or keyboard handling.
- **Animation:** `motion` (`motion/react`). See section 7.
- **Content:** typed data in `src/content/` plus **MDX** for case study long-form, so case studies can use kit components (`<Figure>`, `<Annotation>`, `<BeforeAfter>`).
- **Images:** build-time responsive variants (AVIF/WebP, `srcset`/`sizes`), explicit width/height to prevent layout shift.
- **Quality tooling:** ESLint with `jsx-a11y`, Stylelint (ban raw colour/size literals outside token files), Prettier, Vitest + Testing Library, Playwright with `@axe-core/playwright`. The complete test plan and CI gates are in section 12.
- **Living style guide:** an unlinked, `noindex` `/kit` route that renders every kit component and variant. It doubles as the visual regression and a11y test surface.
- **Source and hosting:** the repo lives on Dena's GitHub account and CI is GitHub Actions. Hosting is static: Vercel or Netlify connected to the GitHub repo (deploy on merge to `main`, preview deploy per pull request), or GitHub Pages if Dena prefers everything in one place. Ask which before wiring up deploys.

### Modern CSS standards

CSS is plain, modern and hand-written. It must follow current best practice:

- **Mobile-first.** Base styles have no media query; enhance upward.
- **Native CSS nesting**, kept shallow (two or three levels). No preprocessor.
- **`@layer` for cascade order**, flat low specificity: class selectors only, no IDs, no deep descendant chains, `:where()` for zero-specificity base styles, no `!important` except in deliberate a11y overrides (reduced motion, forced colours).
- **Logical properties** (`margin-inline`, `padding-block`, `inset-inline`), and `gap` rather than sibling margins.
- **Colour in `oklch()`**, tints and states via `color-mix()`, themes via `color-scheme` and `light-dark()`. A case study's accent is a set of custom-property overrides on its `<article>`.
- **Layout:** Grid (with subgrid where it helps), Flexbox, `aspect-ratio`, `min()`/`max()`/`clamp()`, container queries (`container-type: inline-size`). Use `:has()` sparingly and only for genuine parent-state styling.
- **Type:** `rem` units, `text-wrap: balance` on headings, `text-wrap: pretty` on paragraphs, `scroll-margin-block-start` on anchored headings.
- **Typed custom properties** with `@property` only where an animated value needs them (e.g. gradient angles).
- **Scroll:** `scroll-behavior: smooth` only inside `@media (prefers-reduced-motion: no-preference)`; `overscroll-behavior` and `scrollbar-gutter` where they prevent jank.
- **Browser support policy:** prefer features that are Baseline Widely available. Baseline Newly available features (scroll-driven animations, view transitions, `@starting-style`) are allowed only as progressive enhancement behind `@supports`, with a working fallback.
- **Enforced by Stylelint** (standard config plus a rule banning raw colour, spacing, duration and font-size values outside the token files). Use `px` only for hairline borders and outlines.

Do not add dependencies without saying why. Never add a paid dependency without asking.

## 4. Component library rules (the consistency engine)

### Structure

```
src/
  components/
    ui/            # the kit: primitives and shared patterns
      Button/
        Button.tsx
        Button.module.css
        index.ts
      ...
    motion/        # shared animated wrappers (Reveal, PageTransition, ...)
    layout/        # Container, Stack, Cluster, Grid, Section, SiteHeader, SiteFooter
  styles/          # tokens.css, reset.css, base.css, layers.css
  content/         # copy, CV data, case studies (MDX)
  routes/          # pages: composition only
COMPONENTS.md      # the registry (see below)
```

### Rules

1. **Look before you build.** Before writing any UI, open `COMPONENTS.md`. If a component exists, use it.
2. **Extend, don't fork.** Need something slightly different? Add a prop or variant to the existing component. Never copy a component and tweak it.
3. **Missing? Build it once, in the kit.** Create it in `components/ui`, give it typed props, token-only styling and a11y built in, add it to `/kit`, add it to `COMPONENTS.md`, _then_ use it on the page.
4. **No raw primitives on pages.** Pages must not use bare `<button>`, `<a>`, `<h1>`–`<h6>`, `<img>`, `<video>`, `<dialog>` or ad-hoc `<div>` wrappers for layout. Use the kit equivalents, which enforce the right behaviour:
   - `Heading` separates semantic `level` from visual `size`, so heading order is correct regardless of looks.
   - `Image` / `Figure` require `alt` (empty string must be explicit for decorative images), set dimensions, lazy-load below the fold.
   - `Link` handles internal vs external (external gets `rel`, a visible indicator and accessible text such as "opens in a new tab").
   - `Button` always has a visible focus style and a minimum 44x44px target.
5. **Pages are composition only.** Pages arrange kit components and content. Page-specific CSS should be near zero. If you find yourself styling a page, you are probably missing a component or a token.
6. **Rule of three.** If markup and styling appear a third time, promote it to the kit.
7. **No restyling kit components from the outside.** Don't override kit styles from a page or parent. Change the kit.
8. **Every kit component** has: typed props, a11y notes at the top of the file, all variants rendered in `/kit`, and a row in `COMPONENTS.md`.

### `COMPONENTS.md` format

A table: `Name | Purpose | Key props / variants | A11y notes | Used in`. Keep it current in the same commit as any component change. It is the first thing a fresh session reads.

### Initial kit (build these first, before any page)

- **Layout primitives:** `Container`, `Stack`, `Cluster`, `Grid` (auto-fit/minmax), `Section`, `Prose`, `Spacer` (token-based)
- **Typography:** `Heading`, `Text`, `Eyebrow`, `MonoLabel` (for annotations and meta text), `List`
- **Actions:** `Button`, `IconButton`, `Link`, `TextLink`, `SkipLink`
- **Content:** `Card`, `CaseStudyCard`, `Tag` / `Chip`, `Figure`, `Image`, `Video` (captions, no autoplay with sound, pause control), `Quote`, `Stat`, `Callout`
- **Interactive:** `Dialog` / `Lightbox`, `Tabs`, `Disclosure` / `Accordion`, `Tooltip` (use sparingly, never for essential info), `Switch` / `Toggle`, `ThemeToggle`, `BeforeAfter` (keyboard-operable slider)
- **Site chrome:** `SiteHeader`, `Nav` (current-page indication via `aria-current`), `MobileNav`, `SiteFooter`, `Breadcrumbs`
- **CV:** `Timeline`, `SkillGroup`, `EducationItem`, `DownloadLink` (with file type and size in the text)
- **Case study:** `CaseStudyHero`, `CaseStudySection`, `ProcessStep`, `Annotation`, `ProjectMeta` (role, timeline, tools, outcome), `CaseStudyNav` (previous and next)
- **Motion wrappers** (`components/motion`): `Reveal`, `Stagger`, `PageTransition`, `SharedElement`, `ScrollProgress`, `Parallax` (all reduced-motion aware by default)

## 5. Liquid layout

"Liquid" means the design flexes continuously rather than snapping between a few fixed layouts.

- **Fluid type scale** with `clamp()` tokens (e.g. `--step--1` to `--step-5`), tuned so body copy stays readable (about 45-75 characters per line) from 320px to ultrawide.
- **Fluid spacing scale** with `clamp()` tokens. Spacing should breathe with the viewport.
- **Round numbers on a 4px grid** (Dena, 2026-11-20): every type size is a whole, even pixel size and every space token a multiple of 4px at both ends of its range. Where `round()` is supported, the fluid values in between snap to 2px (type) and 4px (space) steps. The same rules apply to the printed CV in Figma.
- **Intrinsic grids:** CSS Grid with `repeat(auto-fit, minmax(min(100%, var(--min)), 1fr))`, `flex-wrap`, `aspect-ratio`, `min()`/`max()`/`clamp()` sizing. Prefer layouts that rearrange themselves over `@media` width rules.
- **Container queries** for components, so a card adapts to the space it is given, not to the viewport.
- **Media queries only for capability and preference:** `hover: hover` and `pointer: fine` (hover effects), `pointer: coarse` (larger targets, no hover-only features), `prefers-reduced-motion`, `prefers-color-scheme`, `forced-colors`, `prefers-contrast`. If a width breakpoint is unavoidable, define it as a token and justify it in a comment.
- **Cap the measure on huge screens:** content max-width token, with full-bleed allowed for imagery and showcase moments. Test at 320, 375, 768, 1024, 1440, 1920, 2560, 3440 wide.
- **Modern viewport units:** `svh`/`dvh` rather than `vh`. Respect `env(safe-area-inset-*)` for notched devices.
- **Reflow:** at 400% zoom and 320 CSS px width there must be no horizontal scrolling and no lost content (WCAG 1.4.10). Text must survive 200% resize and user spacing overrides (1.4.12).
- **Touch and mouse parity:** anything that works by hover or drag must have a tap and a keyboard equivalent.
- Test in landscape phones, foldables, and iPad split view, not only portrait phones.

## 6. Semantic HTML and accessibility

### Structure

- One `<h1>` per page. No skipped heading levels. Visual size is a styling concern, never a reason to change the level.
- Landmarks: `<header>`, `<nav aria-label="Main">`, `<main id="main">`, `<footer>`, and `<section aria-labelledby>` / `<article>` where they genuinely apply. Case studies are `<article>`s.
- Lists are `<ul>`/`<ol>`; figures are `<figure>`/`<figcaption>`; timelines are ordered lists; the CV experience is a list with `<time datetime>`.
- Buttons do actions, links navigate. Do not mix them up.
- Language set on `<html lang="en-NZ">`; mark up any passage in another language.
- Every page has a unique, descriptive `<title>` and meta description. Open Graph tags per case study.

### Interaction and focus

- **Skip link** to `#main` as the first focusable element.
- **Visible focus** on everything (`:focus-visible`), high contrast, never removed. Focus indicator must meet WCAG 2.2 focus appearance intent: at least 2px, 3:1 against adjacent colours.
- **Route changes:** with client-side navigation, move focus to the new page's `<h1>` (or `main`), update the document title, and announce the change via a polite live region. Back and forward buttons must behave normally and restore scroll position.
- Page transition curtains and shared-element animations must never trap focus, hide content from assistive tech while animating, or block interaction for long.
- Dialogs/lightboxes: focus trap, Escape to close, return focus to the trigger, `inert` the background. Use the headless library.
- Targets at least 44x44 CSS px (the WCAG 2.2 AA minimum is 24px; we go further).
- No keyboard traps. Every interaction works with keyboard alone. Drag and swipe interfaces (galleries, sliders) need button or arrow-key alternatives (WCAG 2.5.7).

### Visual

- Contrast: text 4.5:1 minimum (aim for 7:1 for body copy where the palette allows), large text and UI components 3:1.
- **Per-case-study accent colours must be contrast-checked in code.** Extracted accents are adjusted (lightness clamped) until they pass against their intended surface. Never rely on colour alone to convey meaning.
- Support `prefers-color-scheme` and `forced-colors`. Test in Windows High Contrast.
- Text is real text, not text in images. Informative images get meaningful `alt`; decorative images get `alt=""`. Complex images (process diagrams) get a text description nearby.
- Video and audio: captions or transcript, no autoplay with sound, any motion longer than 5 seconds has a pause/stop control.
- Use real text sizes in `rem` so user font-size settings work.
- Don't use letter-spaced uppercase for long text, and avoid justified text.

### Testing (part of "done")

The full plan, with tooling and CI gates, is in section 12. The minimum for every change:

- `eslint-plugin-jsx-a11y` clean.
- `@axe-core/playwright` run against every route and every `/kit` component: zero violations.
- Keyboard-only walkthrough of every page.
- Screen reader pass (VoiceOver on Safari at minimum) on home, a case study, and the CV page.
- Lighthouse accessibility, performance, SEO and best-practices all 95+ on mobile.
- Test with `prefers-reduced-motion: reduce` on.

## 7. Motion

The case studies are the stars. Animation exists to guide attention, show relationships and make transitions feel physical, and it should disappear when it isn't helping.

### Principles

- **One motion language.** Define duration, easing and spring tokens once (`src/components/motion/tokens.ts` and CSS custom properties): e.g. `fast / base / slow`, `ease-out-expo`, one standard spring. Don't invent values per component.
- **Animate `transform` and `opacity`** wherever possible. Avoid animating layout properties on large areas. Aim for a steady 60fps on a mid-range phone.
- **Choreograph, don't chaos.** Stagger sparingly, one focal motion at a time.
- **Reduced motion is a first-class design.** Wrap the app in `<MotionConfig reducedMotion="user">`. (2026-11-29: no public page uses motion any more, so it moved into the one component that still animates with it, SharedElement. Anything that brings motion back wraps itself the same way.) Under `prefers-reduced-motion: reduce`, replace travel and parallax with a simple fade or an instant change. The site must be fully usable and still feel considered.
- **Interruptible and non-blocking.** Users can click through mid-transition. Content is in the DOM and readable as soon as it can be.
- **Pause points:** nothing important should only be reachable by scrolling through a pinned/scrubbed animation.
- Avoid scroll-jacking. If smooth scroll (Lenis) is used at all, it must preserve native keyboard, anchor and find-in-page behaviour and be disabled for reduced motion. Default to _not_ using it.

### Signature moments (build these as reusable motion components)

1. **Page transitions** between routes (curtain/wipe style), with a reduced-motion crossfade fallback.
2. **Work index to case study** as a shared-element transition: the card's image expands into the case study hero (`layoutId` / shared layout).
3. **Work index presentation:** a browsable showcase (grid with a view toggle, and/or horizontal scroll-and-drag with arrow buttons and keyboard support), with a plain accessible list always available.
4. **Scroll-linked case study storytelling:** progress indicator, section reveals, subtle image parallax, process steps that come into focus as they enter. All built on `Reveal`, `Stagger`, `Parallax`, `ScrollProgress`.
5. **Before / after** comparisons with a keyboard-operable slider.
6. **Annotations layer** (see section 8): callouts that animate in when toggled on.
7. **Micro-interactions:** button press, link underline, nav indicator. Small, fast, consistent.

### Library guidance

- Primary: **`motion`** (`motion/react`): `motion` components, `AnimatePresence`, layout and shared-layout animations, `useScroll`, `useTransform`, `useInView`, springs.
- **Decision: Motion+ is not available, and we are not buying it.** The two Motion examples Dena likes (Curtains: Pixels and Gallery: Showcase) use Motion+ components (`useCurtains`, `Gallery`). Do not import anything from Motion+. Emulate the effects with free `motion` primitives, or use a free alternative, following the recipes below.
- Optional, only if a specific effect needs it: GSAP + ScrollTrigger for complex scroll choreography (check the current licence first), or the native View Transitions API for simple route transitions as progressive enhancement.
- Performance: lazy-load heavy animation code per route, respect `will-change` sparingly, test on throttled CPU.

### Free emulations of the reference effects

The source code for the Motion+ examples is paywalled, so these are recipes for recreating the _feel_, not copies. The agent has not seen the live effects either; refine against Dena's notes in section 11.

**Page transition: "Curtains" family.** The Motion examples include several curtain variants (Pixels, Blinds, Doors, Clip wipe). From the names, Pixels is presumably a grid of tiles that covers the screen and then reveals the next page.

- Build one `PageTransition` component with a swappable `variant` prop, so the effect can change in one place.
- **Start with Clip wipe**: a full-viewport overlay animated with `clip-path` (`inset()`), using `AnimatePresence` and route keys. It is the cheapest to run and the easiest to make accessible.
- **Built (Dena, 2026-11-20): Pixels is the site transition.** 96 tiles (12x8, 8x12 on portrait screens), about half white and half in the pixel palette, fade out in a fixed random order in about 430ms (made snappier, Dena, 2026-11-20). Original plan:
- **Then Pixels**: a CSS Grid overlay of tiles (for example 12 columns by 8 rows, fewer on small screens), each tile a `motion.div` animating `opacity` or `scale`, staggered with a delay derived from distance to the click point or screen centre. Keep the tile count small (under about 100 elements). The overlay is `aria-hidden`, has `pointer-events: none` once the cover phase completes, and the whole transition is about 600-800ms.
- Optional progressive enhancement: the native View Transitions API for the same visual idea in supporting browsers (check current support). The Motion version is the fallback.
- Reduced motion: replace with a quick crossfade or an instant change.

**Work index: "Gallery Showcase" family.** The Motion+ Gallery switches one collection between many arrangements and opens a detail view.

- Build the work index as one `WorkShowcase` component with a view switcher (a `role="group"` of buttons with `aria-pressed`). Ship **three arrangements**, not twenty: **grid**, **list**, and one showpiece (a horizontal scroll-snap strip with drag, arrow buttons and keyboard support, in the spirit of the Möbius work page).
- Switch between arrangements using Motion **layout animations** (`layout` prop, `LayoutGroup`), so cards glide to their new positions.
- Open a case study with a **shared-element transition** (`layoutId` on the hero image), falling back to a simple fade in reduced motion.
- Skip the heavier 3D arrangements (sphere, helix, ring). They are costly to make accessible and perform poorly on low-end phones. If a coverflow look is wanted later, do it with CSS 3D transforms on a scroll-snap strip.
- Whatever the arrangement, the DOM is a real list of links in a sensible reading order. Arrangement is a visual layer on top of semantic content.

**Other free options, if a specific effect needs them**

- CSS scroll-driven animations (`animation-timeline: view()` / `scroll()`) for simple reveals and progress bars, as progressive enhancement with `useScroll` from `motion` as the fallback.
- GSAP + ScrollTrigger for complex scroll choreography (check the current licence first).
- Lenis for smooth scroll: off by default (see principles above).

## 8. Visual direction

**Revised 2026-11-05 (Dena), replacing the earlier direction.** Inspiration: the Möbius work page (https://mobius.framer.website/work) and a Referio "Photographer" style guide Dena shared: a giant, tight, bold wordmark on a white wall of large images, almost no chrome, and all the colour coming from the work. Not a copy of either.

- **Palette:** white canvas, **dark navy** for all text and structural lines (Dena chose navy over pure black). **No hard corners, anywhere** (Dena, 2026-11-07): images, chips, buttons, notices, focus rings; a lint rule and `tests/e2e/shape.spec.ts` enforce it, no shadows, no gradients in the UI. One exception (Dena, 2026-11-19): the decorative pixels (`PixelCluster`, the `WorkList` tiles) are square, like the pixels on her CV. Pixel clusters sit hard in the page's corners, never floating mid-page (Dena, 2026-11-20): the top-right corner of the page (`PageCorner`, over the empty end of the header, so the nav sits on the left beside the name) and the bottom-right corner of the footer. Light theme only for now.
- **Colour comes from the work.** Each case study's accent (extracted or set per study, contrast-adjusted at build time) appears in case study headings and labels and as link underlines, never as fills behind text. Images have no borders (Dena, 2026-11-06).
- **Type:** **Inter Tight**, self-hosted. 700 for the wordmark, headings, nav and links; 400 for body copy so long text stays readable. Extreme size contrast: a huge, tightly tracked (-0.02em, line-height about 0.85) display size for the name and page titles; small, bold, uppercase nav. Fraunces and IBM Plex are dropped.
- **Case study colour (Dena, revised 2026-11-20):** text stays charcoal everywhere, case studies included. A study's accent is a highlight only: its pixels (the work-list tile and a pixel cluster on the top edge of its page), link underlines and small markers, never the words themselves.
- **Chrome:** minimal nav (Work, CV, Contact) as bare bold text links, no bar or filled buttons. Actions are text links with a coloured underline, not filled buttons.
- **Work index:** an image wall in the spirit of Möbius: several images per case study (hero plus extra screens or details from its frontmatter), placed at varied sizes and offsets on white. **Placement is automatic** from a repeating pattern, so adding a case study is just adding an MDX file and images, with no manual arranging. Each image links to its case study; the DOM stays a plain, ordered list of links.
- **Accessibility floors stay:** nav and labels at least 14px (not the 10px of the reference), 44px targets, 4.5:1 text contrast, visible focus. Decorative hairline colours don't need to meet contrast; link underlines are never the only cue.
- **Annotations layer: removed** (Dena, 2026-11-05).
- Generous whitespace, large confident imagery, restrained chrome. The work is the colour on the page.

## 9. Information architecture

- `/` Home (back, Dena 2026-12-05): my name, role and a short intro, expertise chips that open that expertise on the CV (`/cv#expertise-<id>`), then featured work as cards
- `/work` Work: the case studies as a text-led list
- `/work/:slug` Case study (template, MDX)
- `/cv` CV: the generic version, with expertise views per role (`?focus=product`, `?focus=ui`); no PDF download (Dena sends the right CV with each application)
- Side projects and outside work aren't shown (Dena, 2026-11-06); their text from the CV stays in `profile.ts`. Herding Meeple's live site is "the vibe-coded prototype" wherever it's linked
- No `/about` or `/contact` page: "Get in touch" is in the footer of every page, and Contact in the nav jumps to it
- `/kit` Living style guide, `noindex`. Not in the nav: an easter egg, reached by clicking the footer's corner pixels ("Peek behind the pixels")
- No bots (Dena, 2026-11-23): `robots.txt` disallows everything and every page is `noindex, nofollow`. People find the site through links Dena sends. Exception (2026-12-01): link-preview fetchers (Facebook/Messenger/WhatsApp, LinkedIn, X, Slack, Discord, Telegram, Teams) are allowed, so shared links show their title, description and picture; search engines and AI crawlers stay blocked
- 404 page that is on-brand and helpful

### Case study template (each is an `<article>`)

Hero (title, one-line outcome, project meta: role, timeframe, team, tools) -> Context and problem -> What I did (process, with `ProcessStep`s) -> Key decisions (with annotated visuals) -> Outcome and what I'd do differently -> Next case study.

## 10. Content rules

- All copy lives in `src/content/`. Components never contain hard-coded copy beyond UI labels.
- **Never invent content.** No fake case studies, metrics, testimonials, logos or client names. If content is missing, use a clearly marked placeholder (`TODO(Dena): ...`) and list it in the final summary.
- **Case study content will come later.** Until then, build everything against placeholder case studies (below).

### Placeholder case studies

> **Done and retired (2026-11-24).** The placeholders below served the build stage. They were removed once the real case studies arrived, and placeholder support with them: case studies are now folders (`src/content/case-studies/README.md`), added when written. `check:placeholders` became `check:todos`, which only looks for `TODO(Dena)`.

- Create three placeholders (`src/content/case-studies/placeholder-01.mdx` to `-03.mdx`) using the full template structure from section 9. Each section holds one or two sentences of clearly marked placeholder copy saying what goes there (for example "TODO(Dena): one-line outcome with a real metric"). No lorem ipsum, no fake client names, no invented metrics.
- Imagery: neutral generated placeholders (gradient or flat-colour blocks at the real aspect ratios, with accessible text alternatives like "Placeholder hero image"). No stock photos.
- Give each a different accent colour so the per-case-study theming can be seen working.
- Define a typed schema (Zod or equivalent) for case study frontmatter so that real content drops in without touching any component: `slug`, `title`, `summary`, `role`, `timeframe`, `team`, `tools[]`, `outcome`, `accent` (extracted or manual), `heroImage {src, alt, width, height}`, `order`, `placeholder?: boolean`.
- Placeholder pages show a visible "Placeholder content" `Callout`, are `noindex`, and are excluded from the sitemap.
- A `check:placeholders` script lists any remaining placeholders: warning in dev, **failing the production build** if any `placeholder: true` entry is still included.
- Replacing a placeholder with a real case study means replacing the MDX file and images. No component changes.
- The CV content comes from Dena's current CV. Sections to reproduce: tagline ("UI / UX / Design Systems / Front-end"), a short "about me", tools (design, product and collaboration, development, analytics), expertise (CSS/SASS, HTML, React & Vue, web accessibility, responsive web, eCommerce, management and leadership), soft skills, work experience (title list in the CV; employers and dates to be supplied), education (Diploma of Web Development; Diploma of Communication Arts & Design), outside work (concerts, gardening), and side projects.
- Preserve the CV's voice. Don't smooth the personality into corporate copy.
- Phone number and personal email: **confirm with Dena before publishing** on a public page. (Answered 2026-11-05: email, phone and LinkedIn are all fine to publish.)
- Referees: "available on request" (do not publish referee details).
- Portfolio note on the CV ("happy to present examples of previous work on a call") should be reconciled with this site: ask Dena how she wants it worded now that the portfolio exists.
- Where client work may be under NDA, ask before showing real screens.
- **Assume the GitHub repo may be public.** Never commit NDA material, referee details, unpublished contact details, secrets or `.env` files. Keep a `.gitignore` and a secret-scanning step in CI. Confirm the repo's visibility with Dena before adding any real case study assets. (Answered: private at first, then **public** from 2026-11-25 for GitHub Pages. The hygiene rules matter more than ever.)

## 11. References

Sites and effects Dena likes. Treat as inspiration for feel and interaction patterns, never to copy designs, assets or code.

**React animation examples**

- Motion: Curtains: Pixels. A page transition built with a "curtains" effect. https://motion.dev/examples/react-curtains-pixels
- Motion: Gallery: Showcase. One gallery that switches between arrangements (grid, list, stack, coverflow and more), with enter/exit presets and a detail view when an item is opened. Relevant for the work index to case study flow. https://motion.dev/examples/react-gallery-showcase

**Sites with a style Dena likes**

- Möbius (Framer template), work page: horizontally scrollable/draggable project showcase with a "scroll / drag" cue, a strong grid, minimal nav (Work, Studio, Feed, Contact) and a small location tag. https://mobius.framer.website/work
- Jacob How, portfolio: very minimal nav (Index, Works, Shots, Services, About), a small live local-time and city tag, music-led motion, a resume link. https://www.jcubhow.com/
- A24 Television (Ravi Klaassens concept): an index list paired with a browsable set of artwork "discs", with per-item details and media controls. https://a24.raviklaassens.com/television

> Note for the agent: these were reviewed as text only, so specific motion details (easings, timings, scroll behaviour) are not captured here. **Dena will add better explanations of what she likes about each example soon** (e.g. "I like how X transitions into Y"). Until they arrive, treat the descriptions above and the recipes in section 7 as provisional, build the reusable structure (`PageTransition`, `WorkShowcase`), and ask Dena before polishing an effect.
>
> Dena's notes on each reference (to be filled in):
>
> - Curtains: Pixels: TODO(Dena)
> - Gallery: Showcase: TODO(Dena)
> - Möbius: TODO(Dena)
> - Jacob How: TODO(Dena)
> - A24 Television: TODO(Dena)

**Docs and libraries**

- Motion for React: https://motion.dev/docs/react-animation
- Motion layout animations: https://motion.dev/docs/react-layout-animations
- Motion+ (paid add-on): https://motion.dev/plus
- React Aria Components: https://react-spectrum.adobe.com/react-aria/
- Radix Primitives: https://www.radix-ui.com/primitives
- Lenis smooth scroll (optional, use with caution): https://lenis.darkroom.engineering
- GSAP (optional): https://gsap.com

## 12. Testing and standards enforcement

**Principle:** every standard in this brief has an automated check where one can exist, and a named manual check where one can't. Standards that aren't tested drift. The test and enforcement pipeline is built **first** (Step 1), runs on every commit and pull request, and is not negotiable.

> Tool and plugin names below are defaults from memory. Verify that each package exists, is maintained and is compatible with the current stack at install time, and tell Dena about any substitution.

### 12.1 One command

`npm run verify` runs every automated check below, and CI runs the same command. Sub-scripts: `typecheck`, `lint` (ESLint), `lint:css` (Stylelint), `test` (Vitest), `check:kit`, `check:dupes`, `check:todos`, `build`, `validate:html`, `test:e2e` (Playwright standards suite), `lighthouse`, `size`.

### 12.2 Standards map: what checks what

| Standard                        | Check                                                                                                                                                                                                                                           | Tooling                                                                                                                                                    | Runs               |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| **Semantic HTML**               | JSX semantics and a11y lint (strict)                                                                                                                                                                                                            | `eslint-plugin-jsx-a11y`                                                                                                                                   | commit, CI         |
|                                 | Built HTML is valid, no duplicate ids, sound landmarks and heading rules                                                                                                                                                                        | `html-validate` on the prerendered output                                                                                                                  | CI                 |
|                                 | Per route: exactly one `<h1>`, no skipped heading levels, one `<main>`, labelled `<nav>`, `lang="en-NZ"`, unique `<title>` and meta description, skip link is the first focusable element                                                       | Playwright structure tests                                                                                                                                 | CI                 |
|                                 | Component tests query by role and accessible name, which proves the semantics                                                                                                                                                                   | Testing Library `getByRole`                                                                                                                                | commit, CI         |
| **Accessibility (WCAG 2.2 AA)** | Rule scan of every route and every `/kit` component in light, dark, forced-colours and reduced-motion modes, on mobile and desktop viewports (tags `wcag2a`, `wcag2aa`, `wcag21aa`, `wcag22aa`)                                                 | `@axe-core/playwright`, `vitest-axe` for units                                                                                                             | CI                 |
|                                 | Keyboard: logical tab order, visible focus, no traps, Escape closes dialogs and returns focus, arrow-key and button alternatives for sliders and drag interfaces, focus moves to the `<h1>` on route change, live region announces the new page | Playwright keyboard tests                                                                                                                                  | CI                 |
|                                 | Interactive targets at least 44x44 CSS px                                                                                                                                                                                                       | Playwright bounding-box check across routes                                                                                                                | CI                 |
|                                 | Real screen reader behaviour                                                                                                                                                                                                                    | Manual VoiceOver pass (automation via Guidepup is optional)                                                                                                | before release     |
| **Contrast**                    | Every text/surface token pair in a manifest meets 4.5:1 (3:1 for large text and UI) in both themes                                                                                                                                              | Unit test with a contrast library                                                                                                                          | commit, CI         |
|                                 | Per-case-study accent extraction: fuzz test with random hues, output must always pass against its surface                                                                                                                                       | Vitest + `fast-check`                                                                                                                                      | commit, CI         |
| **Liquid layout**               | No horizontal overflow and nothing clipped at 320, 375, 768, 1024, 1440, 1920, 2560 and 3440 wide, plus landscape phone                                                                                                                         | Playwright viewport matrix                                                                                                                                 | CI                 |
|                                 | Reflow and resize: 320px width, 200% text size, and the WCAG 1.4.12 text-spacing override injected, with no overflow or content loss                                                                                                            | Playwright                                                                                                                                                 | CI                 |
|                                 | Mobile-first and fluid: no `max-width` media queries; width media queries only from an allowlist                                                                                                                                                | Stylelint                                                                                                                                                  | commit, CI         |
|                                 | Visual regression of `/kit` and key routes, light and dark, at three viewports                                                                                                                                                                  | Playwright `toHaveScreenshot`, baselines made in the CI Linux image                                                                                        | CI                 |
| **Modern CSS**                  | Standard config, no IDs, low maximum specificity, no `!important` outside an allowlist, shallow nesting, logical properties, no features outside the browserslist/Baseline policy, CSS a11y rules                                               | Stylelint with `stylelint-config-standard`, a logical-properties plugin, `stylelint-no-unsupported-browser-features`, `stylelint-a11y`                     | commit, CI         |
|                                 | All styles inside `@layer`, in the declared order                                                                                                                                                                                               | Small PostCSS check script                                                                                                                                 | CI                 |
|                                 | Transitions and animations never target layout properties (`width`, `height`, `top`, `left`, margins)                                                                                                                                           | Stylelint `declaration-property-value-disallowed-list`                                                                                                     | commit, CI         |
| **Tokens only**                 | No raw colour, font-size, spacing, radius, duration or easing values outside the token files; no unknown custom properties                                                                                                                      | Stylelint `declaration-strict-value` plus an unknown-custom-property rule; ESLint `no-restricted-syntax` for literals in TS (inline styles, motion values) | commit, CI         |
| **Component-first**             | No raw `button`, `a`, `h1`-`h6`, `img`, `video`, `dialog` in `src/routes/`; MDX element map points at kit components                                                                                                                            | ESLint `react/forbid-elements` scoped to routes, plus a unit test of the MDX map                                                                           | commit, CI         |
|                                 | Import boundaries: routes import only from `components`, `content`, `hooks`, `lib`                                                                                                                                                              | `eslint-plugin-boundaries` or `import/no-restricted-paths`                                                                                                 | commit, CI         |
|                                 | Kit registry: every component in `components/ui` has an `index.ts`, tests, a `/kit` example, an a11y notes header and a row in `COMPONENTS.md`, with no stale rows; page-specific CSS stays under a line budget                                 | `check:kit` script                                                                                                                                         | CI                 |
|                                 | Rule of three: no copy-pasted markup or styles above a size threshold                                                                                                                                                                           | `jscpd`                                                                                                                                                    | CI                 |
| **Motion**                      | Reduced motion: with `reducedMotion: 'reduce'` emulated, no transform-based animations run (inspect `document.getAnimations()`), and transitions resolve instantly or as a crossfade                                                            | Playwright                                                                                                                                                 | CI                 |
|                                 | Transitions never block: clicks work mid-transition, the overlay is `aria-hidden` and `pointer-events: none` once covered, total duration under 1s                                                                                              | Playwright                                                                                                                                                 | CI                 |
|                                 | Only motion tokens used: no numeric duration, ease or spring literals outside `motion/tokens.ts`                                                                                                                                                | ESLint `no-restricted-syntax`                                                                                                                              | commit, CI         |
|                                 | Frame cost: no long tasks during transitions; manual throttled-CPU check                                                                                                                                                                        | Playwright trace, manual                                                                                                                                   | CI, before release |
| **Performance and SEO**         | Mobile budgets: accessibility 100, performance, best practices and SEO 95+, CLS under 0.1, LCP under 2.5s                                                                                                                                       | Lighthouse CI                                                                                                                                              | CI                 |
|                                 | JS bundle budget per route                                                                                                                                                                                                                      | `size-limit`                                                                                                                                               | CI                 |
|                                 | Works without JS: prerendered routes show their content and navigation links work                                                                                                                                                               | Playwright with `javaScriptEnabled: false`                                                                                                                 | CI                 |
|                                 | Placeholders are `noindex` and absent from the sitemap                                                                                                                                                                                          | Script                                                                                                                                                     | CI                 |
| **Content integrity**           | Case study frontmatter validates against the schema; every image has `alt`; no `TODO(Dena)` in case studies                                                                                                                                     | Schema unit test, script                                                                                                                                   | commit, CI         |
|                                 | No broken internal links (external links weekly)                                                                                                                                                                                                | `linkinator` on the built site                                                                                                                             | CI                 |
| **Cross-browser**               | The whole Playwright standards suite runs on Chromium, Firefox and WebKit, plus Pixel and iPhone emulation                                                                                                                                      | Playwright projects                                                                                                                                        | CI                 |

### 12.3 Prove the guardrails actually work (meta-tests)

A rule nobody tests can be silently weakened. Keep a `tests/fixtures/` folder of deliberately bad files: a page using a raw `<button>`, a hex colour, a `px` font size, `!important`, a `max-width` media query and a hard-coded animation duration, plus a test page with an image missing `alt`. A test runs ESLint, Stylelint and axe against them programmatically and asserts that the expected rule IDs and violations fire. If a rule is loosened or removed, these tests fail.

### 12.4 Per-component test template

Create `ComponentTemplate.test.tsx` in Step 1 so every kit component's tests look the same. Each component ships with:

- render of every variant and prop combination
- role and accessible-name queries
- keyboard behaviour (if interactive)
- an axe scan
- reduced-motion behaviour (if animated)
- a `/kit` example, which the end-to-end suite also scans

### 12.5 Gates

- **Pre-commit** (husky + lint-staged): Prettier, ESLint, Stylelint and a type check on staged files.
- **CI** (GitHub Actions) on every pull request: `verify`. Run Playwright in the official Playwright container so screenshots are stable.
- **Branch protection:** `main` requires green CI.
- **Production deploy** requires green CI and a passing `check:todos` (was `check:placeholders`).

### 12.6 Manual checks (cannot be automated), before each release

- VoiceOver on Safari (macOS, and iOS if possible): home, a case study, the CV page
- Keyboard-only walkthrough of every page
- Browser zoom at 200% and 400%
- Windows High Contrast or forced-colours mode
- Real phone and tablet, touch only
- Transitions with CPU throttling
- Dena's design review of how it feels (smooth, delightful), at the review checkpoints in section 13

### 12.7 Rules for the agent about tests

- Add or extend tests in the same change as the code. For new standards checks, write the test first.
- **Never weaken, skip, `.only`, delete or loosen a test, lint rule, threshold or budget to get green.** If one looks wrong, stop and tell Dena with evidence.
- Inline lint disables need a specific rule ID and a justification comment, and must be listed in the end-of-task summary.
- Fix root causes, not snapshots. Never update visual baselines without showing Dena the diff.
- Flaky tests are fixed, or quarantined with a written note. Never ignored silently.

## 13. How to work (agent workflow)

1. **Step 1, foundations:** scaffold the project, then **build the full test and enforcement pipeline from section 12** (`verify` script, ESLint and Stylelint rules, Playwright standards suite skeleton, lint fixture meta-tests, component test template, CI workflow, pre-commit hooks). Then create the token files (colour, fluid type, fluid space, radii, motion), layers, reset and base styles, `COMPONENTS.md`, the `check:kit` script and the `/kit` route. `verify` must pass on the empty site before moving on.
2. **Step 2, the kit:** build the initial kit from section 4, each with `/kit` examples and its own tests from the component test template (variants, roles, keyboard, axe, reduced motion).
3. **Step 3, shell:** `SiteHeader`, `SiteFooter`, skip link, route setup, focus management on navigation, page transition, with tests for focus movement, title updates, the live region announcement, back/forward behaviour and non-blocking transitions.
4. **Step 4, pages:** Home, Work index, one fully built case study template (with placeholder content), About, CV, Contact, 404. Each route is added to the Playwright route list so it automatically gets the full standards suite (structure, axe, keyboard, layout matrix, no-JS).
5. **Step 5, motion pass:** add the signature moments using the shared motion components, then the reduced-motion pass, with reduced-motion and non-blocking tests for each signature moment.
6. **Step 6, polish and audit:** performance, Lighthouse, full a11y audit, cross-browser check (Safari, Chrome, Firefox, plus real iOS and Android if available), and the manual checklist from section 12.6.

Work in small commits with clear messages. Pause for Dena's review after steps 2, 4 and 5.

### Definition of done (for every task)

- [ ] Uses existing kit components; any new reusable UI was added to the kit, `/kit` and `COMPONENTS.md`
- [ ] No hard-coded colours, sizes, spacing, durations or easings
- [ ] Semantic HTML, correct heading order, landmarks intact
- [ ] Keyboard-only usable, visible focus, focus managed on route change
- [ ] Works from 320px to ultrawide, no horizontal scroll, survives 200% text and 400% zoom
- [ ] Reduced-motion behaviour verified
- [ ] `npm run verify` passes (types, ESLint, Stylelint, unit tests, kit registry, duplication, build, HTML validation, Playwright standards suite, Lighthouse and size budgets)
- [ ] New behaviour has tests, and no test, lint rule, threshold or budget was weakened, skipped or deleted
- [ ] Summary lists anything skipped, any `TODO(Dena)` placeholders, and any decision made on Dena's behalf

## 14. Open questions for Dena

Resolved: Motion+ is not used (free only). CSS is plain modern CSS. Case study content comes later (placeholders for now). Source and CI are on GitHub (GitHub Actions).

Answered 2026-11-05:

- Repo visibility: **private** (2026-11-05). Changed 2026-11-25: **public**, so the site can be hosted free on GitHub Pages at dena-was-here.github.io. Dena may move to GitHub Pro later to make it private.
- CI levels (2026-12-01): small changes shouldn't wait for every browser test. Every push runs the quick checks (`npm run verify:quick`); the full suite (browsers, Lighthouse, screenshots) runs only when code changes, weekly, and on a manual run. Content-only pushes publish after the quick checks. `npm run verify` is still both together.
- Themes: **light only to start**. Tokens are structured for a dark theme later (`light-dark()`), but only light ships now.
- Contact details: email, phone and LinkedIn are **all fine to publish**.
- Primitives: "whichever is most flexible design-wise". Decision: **React Aria Components** (reasoning in `COMPONENTS.md`).

Still open:

1. Notes on each reference effect (section 11), coming from Dena soon.
2. When real case studies arrive: which come first, and are any under NDA?
3. Domain name, and where to deploy (Vercel, Netlify or GitHub Pages)?
4. How to word the CV's "happy to present examples of previous work on a call" now the portfolio exists.
