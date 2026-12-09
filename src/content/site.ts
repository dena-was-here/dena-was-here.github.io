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
  tagline: 'Senior product designer / UI/UX designer / Design engineer / Design systems',
  location: 'New Zealand',

  /** Main navigation, in order. */
  nav: [
    // Work and its case studies; the site name goes home (the home page is back, 2026-12-05).
    { href: '/work', label: 'Work' },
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
    body: "I'm Dena, a senior product designer and design engineer in Christchurch. I built this site in React from its own component kit and design tokens.",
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
    alt: "Covers of four of Dena's case studies: Numerik, Ask Numerik, Enterprise Visibility and Herding Meeple.",
  },

  pages: {
    home: {
      // In step with the CV tagline (Dena, 2026-11-23).
      title: 'Dena Emanuel: Senior product designer and design engineer',
      description:
        'Portfolio of Dena Emanuel, a senior product designer, UI/UX designer and design engineer in Christchurch, New Zealand, with 15+ years making complex software feel simple: case studies and CV.',
    },
    work: {
      heading: 'Work',
      title: 'Work | Dena Emanuel',
      description:
        'Case studies by Dena Emanuel, senior product designer and design engineer: the problem and the outcome first.',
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
    /** Visually hidden after the site name, which links home: "Dena Emanuel, home". */
    homeSuffix: ', home',
    skipLink: 'Skip to main content',
    mainNav: 'Main',
    menu: 'Menu',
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
