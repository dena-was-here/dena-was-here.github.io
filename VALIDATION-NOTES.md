# Validation exceptions

Every place a check is narrower than its default, and why. Dena signs these off
(BRIEF.md 12.7: no rule, threshold or budget is loosened silently).

## html-validate (`.htmlvalidate.json`)

| Rule                                                                          | Setting | Why                                                                                                                                                                                      | Status                       |
| ----------------------------------------------------------------------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| `void-style`, `attr-case`, `attribute-boolean-style`, `attribute-empty-style` | off     | Purely how React writes HTML (`<link/>`, `charSet`, `hidden=""`, `download=""`). All valid HTML5; style only.                                                                            | Step 1/2                     |
| `valid-id`                                                                    | relaxed | React's own streaming markers use ids like `S:0`. Valid HTML5.                                                                                                                           | Step 1                       |
| `no-inline-style`                                                             | off     | Dynamic values are passed as custom properties (`--position`, `--color-accent`), and React Aria positions slider thumbs inline. ESLint still bans raw values in inline styles at source. | Step 2                       |
| `no-missing-references`                                                       | warn    | React Aria's prerendered HTML references description ids (e.g. on Switch) that only resolve after hydration. Not fixable in our code.                                                    | **Needs Dena's OK** (step 2) |
| `attribute-allowed-values`                                                    | warn    | React Aria's Slider prerenders `aria-describedby=""` and `aria-details=""` until hydration. Not fixable in our code.                                                                     | **Needs Dena's OK** (step 2) |

Revisit both warnings when React Aria updates; delete the rows when they go.

## Size budgets (`.size-limit.json`)

| Budget    | Change                     | Why                                                                                                                                                     | Status                       |
| --------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| Kit route | 60 kB -> 130 kB            | 60 kB was a guess set in step 1 before any components existed. The kit loads every component at once (it was 115 kB in step 2); visitors never load it. | **Needs Dena's OK** (step 2) |
| All JS    | now excludes the kit route | Measures what a visitor can actually load. The 160 kB limit is unchanged.                                                                               | **Needs Dena's OK** (step 2) |

Public route budgets (framework 120 kB, home 15 kB, all-visitor JS 160 kB) are unchanged.
React Aria is the heavy part; case study pages in step 4 will show the real cost of
Dialog, Tabs and BeforeAfter on a public route.

### Step 3 note: shared chunks

The "Framework + root" budget lists named files, so it can't see shared chunks the bundler
names after whatever module came first (it called one "SkipLink"). The "All JS a visitor
can load" budget does count them, and it caught the shell going over (193 kB). Fixed at the
source, budgets unchanged: the page transition is now plain CSS (no animation library on
every page) and the mobile menu and annotations switch load lazily. Now 153 kB.

### Step 4: per-route JS budgets (needs Dena's OK)

The brief asks for a JS budget **per route**. Step 1's "All JS a visitor can load" summed
every chunk of every page, so it grew with each new page even when no single page got
heavier (it hit 243 kB once Home, Work, About, CV, Contact and case studies existed).

Replaced by `npm run check:budgets` (scripts/check-route-budgets.ts): for each route it
totals the gzipped JS actually loaded on that page (entry + layout + route, following
imports, plus the menu/switch that load lazily on every page). **Same 160 kB limit, per
route.** /kit is reported but exempt (own size-limit entry).

Before relying on that, the real bloat was fixed at source: the accent contrast maths
(colorjs.io, ~45 kB) and frontmatter validation (zod, ~15 kB) no longer run in the browser
(accents are computed by `npm run content:accents`; validation runs in the content tests),
and the heavier case study widgets (BeforeAfter, Lightbox, Tabs) load lazily, still fully
prerendered. Current: 135-145 kB per public route.

### Redesign (2026-11-05): wordmark size range (needs Dena's OK)

The fluid type scale keeps every size's max under 2.5x its min, so text still grows at 200%
zoom (WCAG 1.4.4). The new giant wordmark (`--step-wordmark`, used for the name and page
titles) goes from 48px to 208px, about 4.3x, because it's meant to read as architecture.
Both ends are in rem, so it still scales with the user's text size, and it's already very
large text. Flagging it because it's outside the rule the rest of the scale follows.

## Lighthouse (`lighthouserc.cjs`)

| Page             | Check                                    | Change        | Why                                                                                                                                                                                                                             | Status                                   |
| ---------------- | ---------------------------------------- | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| `/work/numerik/` | LCP (2.5 s) and performance score (0.95) | error -> warn | Lantern's simulated LCP for the cover image swings 1.7-2.8 s between runs (observed LCP ~0.2 s): it depends on which requests happen to start before the first paint. Limits unchanged; every other page and check still fails. | **OK'd by Dena, temporary** (2026-11-30) |

Remove the Numerik exception once its LCP passes reliably (it blocked the first publish).
