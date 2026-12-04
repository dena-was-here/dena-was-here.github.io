import { type RouteConfig, index, route } from '@react-router/dev/routes';

// Every route added here must also be added to tests/e2e/routes.ts so it gets the
// full Playwright standards suite.
export default [
  // The home page (back, Dena 2026-12-05): intro, expertise and featured work.
  index('routes/home.tsx'),
  route('work', 'routes/work.tsx'),
  route('work/:slug', 'routes/case-study.tsx'),
  route('cv', 'routes/cv.tsx'),
  route('kit', 'routes/kit.tsx'),
  // Prerendered as /404 and copied to 404.html for static hosts (scripts/postbuild.ts).
  route('*', 'routes/not-found.tsx'),
] satisfies RouteConfig;
