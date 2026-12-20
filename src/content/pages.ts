/**
 * Page copy: headings, intros and UI labels per page. Facts about Dena live in profile.ts;
 * site-wide strings in site.ts.
 */
export const pages = {
  // The home page (back, Dena 2026-12-05): name, role, intro, expertise and the work.
  home: {
    // A greeting, then the intro that used to sit under Work (Dena, 2026-12-05).
    heading: "Hi, I'm Dena",
    // Current role (from the CV) and what I'm looking for, so a recruiter can place me at a
    // glance (Dena, 2026-12-06).
    // Job titles as a row of pixel-bulleted labels under the heading (Dena, 2026-12-07).
    titles: ['Senior product designer', 'UI/UX designer', 'Design engineer'],
    roleAt: (title: string, organisation: string) => `${title} at ${organisation}`,
    openTo:
      'Open to senior design, product and design leadership roles, in Christchurch or remote across New Zealand',
    intro:
      '15+ years making complex things feel simple. Design systems, SaaS screens, chatting with users, and the occasional skull-print onesie.',
    more: 'Most of what I design lives behind a login, so expect fewer glossy mockups and more of the thinking: the problem, what I did about it, and how it turned out.',
    // Each chip opens the Work page for that expertise.
    expertiseLabel: 'What I do',
    workCta: 'See my work',
    cvCta: 'Read my CV',
    featured: 'Selected work',
    // Under the featured cards, which show the first four studies (Dena, 2026-12-14).
    allWork: 'See all case studies',
  },
  work: {
    intro:
      'Case studies from product teams and my own projects. Each one starts with the problem and how it turned out.',
    projects: 'Selected projects',
    // Opened from an expertise chip: /work?expertise=design-systems.
    filtered: (expertise: string) => `Showing the case studies for ${expertise}.`,
    showAll: 'Show all case studies',
  },
  caseStudy: {
    breadcrumbWork: 'Work',
    // Chips under the outcome: what this study shows (Dena, 2026-12-06).
    expertise: 'What I did',
    // Previous and next at the bottom of each study (Dena, 2026-12-01).
    moreLabel: 'More case studies',
    previous: 'Previous case study',
    next: 'Next case study',
  },
  cv: {
    intro: "Hi, I'm Dena.",
    sections: {
      experience: 'Experience',
      expertise: 'Expertise',
      tools: 'Tools',
      howIWork: 'How I work',
      education: 'Education',
      referees: 'Referees',
    },
    focus: {
      label: 'Show expertise for',
      all: 'All',
      showMore: (count: number) => `Show ${String(count)} more`,
      showFewer: 'Show fewer',
      moreList: 'More expertise',
      announce: (expertise: string) => `Showing ${expertise} expertise first.`,
      announceAll: 'Showing all expertise.',
    },
  },
  notFound: {
    // Dena's pick (2026-12-01): a nod to the pixel grid. The browser tab still says
    // "Page not found" (site.pages.notFound), and the line under it says what happened.
    heading: "You've gone off the grid",
    body: "This page doesn't exist, or it's wandered off. Here's the way back.",
    home: 'Go to the home page',
    cv: 'Read my CV',
    // Draft wording (Claude, 2026-12-01): Dena to confirm.
    work: 'Maybe you were after one of these?',
  },
} as const;
