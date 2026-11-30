# Agent instructions

1. Read `BRIEF.md` in full at the start of every session. It is the source of truth.
2. Then read `COMPONENTS.md` before writing any UI.
3. `npm run verify` is the definition of green. Never weaken a test, lint rule, threshold or budget to get there (BRIEF.md section 12.7).
4. Pause for Dena's review after steps 2, 4 and 5 (BRIEF.md section 13).

## Where things live

- Tokens: `src/styles/tokens.css` (CSS) and `src/components/motion/tokens.ts` (motion, TS). Nothing else may contain raw design values.
- Cascade order: `src/styles/layers.css`.
- Kit: `src/components/ui/*`, each with `index.ts`, `*.test.tsx`, `*.kit.tsx` (its `/kit` example) and an a11y header comment.
- Guardrail meta-tests: `tests/fixtures/` (deliberately bad files) and `tests/guardrails.test.ts`.
- Playwright standards suite: `tests/e2e/`. Add every new route to `tests/e2e/routes.ts`.
- Validation exceptions and budget changes needing sign-off: `VALIDATION-NOTES.md`. Add a row for any new one.
- Placeholder images: `npx tsx scripts/generate-placeholders.ts` writes `src/assets/placeholders/*.png`; import with `?responsive`.
