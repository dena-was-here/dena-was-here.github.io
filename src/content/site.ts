/**
 * Site-wide copy. All copy lives in src/content (BRIEF.md section 10).
 * Wording here is Dena's; don't polish it into corporate speak.
 */

export interface PageMeta {
  title: string;
  description: string;
  /** The page's h1, when it differs from the title. */
  heading?: string;
}

export const site = {
  name: 'Dena Emanuel',
  /** Where the site is published (GitHub Pages). Link previews need full addresses. */
  url: 'https://dena-was-here.github.io',
  tagline: 'Product & UI designer / UX / Design systems / Front-end',
  location: 'New Zealand',

  /** Main navigation, in order. */
  nav: [
    // The work is the home page; case studies live under /work/, so Work stays current there.
    { href: '/', label: 'Work', also: ['/work'] },
    { href: '/cv', label: 'CV' },
    // Jumps to "Get in touch" in the footer, on whatever page you're on.
    { href: '#contact', label: 'Contact' },
  ],

  contact: {
    // Confirmed by Dena for publishing (2026-11-05).
    email: 'dena_is@hotmail.com' as string | null,
    // As printed on Dena's CV (August 2026).
    linkedin: 'https://www.linkedin.com/in/dena-emanuel' as string | null,
    /** Shown as written; dialled from phoneHref (international format, for tel:). */
    // Non-breaking spaces (\u00a0), so the number never splits across lines.
    phone: '021\u00a0151\u00a07813' as string | null,
    phoneHref: 'tel:+64211517813',
  },

  /** The hello developers find in the browser console (Dena, 2026-11-24). */
  consoleNote: {
    greeting: 'Hi, fellow inspector.',
    body: "I'm Dena, a product and UI designer in Christchurch. This site is built in React from its own component kit and design tokens.",
    kit: 'Peek behind the pixels:',
    email: 'Say hello:',
  },

  /** The "get in touch" sign-off in the footer of every page (it replaced the Contact page). */
  getInTouch: {
    title: 'Get in touch',
    body: "Let's have a chat",
  },

  /** The picture shown when a link to the home page or CV is shared (built by postbuild). */
  preview: {
    image: '/og/home.jpg',
    // In folder order, as the picture lays them out.
    alt: "Covers of Dena's four case studies: Numerik, RNM, Herding Meeple and Teeny Rockers.",
  },

  pages: {
    /** The home page is the work. */
    work: {
      heading: 'Work',
      // In step with the CV tagline and the Work intro (Dena, 2026-11-23).
      title: 'Dena Emanuel: Product & UI designer',
      description:
        'Portfolio of Dena Emanuel, a product and UI designer in Christchurch, New Zealand, with 15+ years making complex software feel simple: case studies and CV.',
    },
    cv: {
      heading: 'CV',
      title: 'CV | Dena Emanuel',
      description: 'About Dena Emanuel, and her CV: experience, expertise, tools and education.',
    },
    notFound: {
      title: 'Page not found | Dena Emanuel',
      description: "There's nothing at this address.",
    },
    kit: {
      title: 'Kit: living style guide',
      description: 'Every component in the site kit, with all its variants.',
    },
  } satisfies Record<string, PageMeta>,

  ui: {
    skipLink: 'Skip to main content',
    mainNav: 'Main',
    menu: 'Menu',
    /** Visually hidden suffix on the site name link, so it reads "Dena Emanuel, home". */
    homeSuffix: ', home',
    copyEmail: 'Copy email address',
    copyPhone: 'Copy phone number',
    copied: 'Copied',
    copyFailed: "Couldn't copy. Select it instead.",
    linkedin: 'LinkedIn',
    /** The footer pixels' easter egg: they link to the design system guide (/kit). */
    peekBehindPixels: 'Peek behind the pixels',
    /** The corner pixels' easter egg: Game of Life (the keyboard button's name). */
    playWithPixels: 'Play with the pixels',
  },
} as const;
