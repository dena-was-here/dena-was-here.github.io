/**
 * Dena's profile and CV content (BRIEF.md section 10), from her CV (August 2026). Only what
 * Dena has supplied is here; anything missing is marked with a to-do note for her (see
 * `npm run check:todos`). Never fill gaps with invented detail.
 */

export interface ToolGroup {
  title: string;
  tools: string[];
}

export interface Described {
  name: string;
  description: string;
}

/** The kinds of role the CV can be focused on (?focus= on the CV page). */
export type CvFocus = 'product' | 'ui' | 'leadership';

/** One area of expertise. `name` and `description` are the general wording, used when
 *  the CV isn't focused; `focus` holds the wording from that role's own CV, where it differs. */
export interface ExpertiseItem extends Described {
  id: string;
  focus?: Partial<Record<CvFocus, Partial<Described>>>;
}

export interface CvFocusView {
  /** Label in the "Show expertise for" control. */
  label: string;
  /** Phrase used in the screen reader announcement: "Showing {expertise} expertise first." */
  expertise: string;
  /** Expertise ids, in that role's CV order. The rest sit behind "Show more". */
  order: string[];
}

export interface Role {
  title: string;
  organisation: string;
  /** Year ("2022") or year-month ("2022-03"). */
  start: string;
  /** Omit for the current role. */
  end?: string;
  /** Paragraphs. */
  summary: string[];
}

export interface Qualification {
  qualification: string;
  institution: string;
  /** Year, or a range like "2001-2002". */
  year: string;
  subjects: string;
}

export const profile = {
  /** Matches the job titles on the home page (Dena, 2026-12-07). */
  tagline: 'Senior product designer / UI/UX designer / Design engineer / Design systems',

  /** "A little bit about me", at the top of the CV page. Paragraphs, merged from the
   *  Product Designer and UI Designer CVs (v3), in Dena's own words. */
  story: [
    "I'm a designer based in Christchurch with 15+ years designing complex B2B software and making it feel simple - most recently sales software, and before that healthcare, geospatial and transport, and eCommerce platforms for major Australasian retailers.",
    'I work across the whole process: talking to users, mapping flows, prototyping and testing ideas, then crafting polished UI in Figma and seeing it through implementation. I care about the details: hierarchy, typography, spacing, interaction states and accessibility.',
    "I build and maintain design systems and write HTML and CSS myself, so I'm comfortable working side by side with engineers and making smaller UI changes in code rather than throwing designs over the wall. A background in front-end development and product ownership means I understand the trade-offs on both the build side and the business side.",
  ],

  /**
   * Everything, in the order shown when the CV isn't focused. Merged from the Product
   * Designer and UI Designer CVs (v3) and the older CVs (July and August 2026). Older items
   * that v3 folded into others (UI/UX, CSS/SASS, HTML, React & Vue, Web Design) aren't
   * repeated; their points live in UX & research, UI & visual design and Front-end.
   */
  expertise: [
    {
      id: 'ui-visual',
      name: 'UI & visual design',
      description:
        'Hierarchy, typography, spacing, colour, layout and navigation - the details that make an interface feel effortless. I love crafting the UI for software and pushing pixels until it feels just right. Polished visual and interaction design in Figma is the part I never get tired of.',
      focus: {
        product: {
          description:
            'I love crafting the UI for software and pushing pixels until it feels just right - hierarchy, typography, spacing, colour and layout. Polished visual and interaction design in Figma is the part I never get tired of.',
        },
        ui: {
          description:
            'Hierarchy, typography, spacing, layout and navigation - the details that make an interface feel effortless. I love crafting the UI for software and pushing pixels until it feels just right.',
        },
      },
    },
    {
      id: 'ux-research',
      name: 'UX & research',
      description:
        "Design at its core is planning! I interview users, consolidate feedback, build personas, and map out flows, wireframes and prototypes to test ideas before they're built. I use Hotjar and Google Analytics to see how people actually use a product, and I love taking something that isn't performing well to the next level.",
      focus: {
        ui: {
          name: 'UX',
          description:
            "Design at its core is planning! I interview users, consolidate feedback, and map out flows, wireframes and prototypes before anything gets built. I love taking something that isn't performing well to the next level.",
        },
      },
    },
    {
      id: 'interaction-ia',
      name: 'Interaction & information architecture',
      description:
        "There's more to a component than the happy path: empty, loading, error, disabled and focus states all need designing. I map flows and information architecture first, so screens stay simple even when the product isn't.",
    },
    {
      id: 'design-systems',
      name: 'Design systems',
      description:
        "I design and maintain our component library in Figma and own our design token system, translating it into our front-end theme so design and code stay in sync. When Vuetify doesn't cut it, I build custom components.",
      focus: {
        leadership: {
          description:
            'I turned one chaotic Figma page into the shared standards a whole team builds from: components, tokens and templates used by developers, contract teams and designers across 80+ design files.',
        },
      },
    },
    {
      id: 'product-ownership',
      name: 'Product ownership',
      description:
        "I'm Numerik's product owner as well as its designer. I manage the backlog, write user stories, and work directly with stakeholders to get briefs and refine requirements, balancing what users need with what the business needs.",
    },
    {
      id: 'ai',
      name: 'AI products & tools',
      description:
        "I designed Numerik's in-app AI assistant, from the chat itself to its settings and how answers show up on desktop and mobile. AI is part of my everyday workflow too: Claude, Cursor, and Figma's MCP server with Claude Code, which works really well when the components and variables are done properly.",
    },
    {
      id: 'front-end',
      name: 'Front-end',
      description:
        "I think in HTML and CSS - mobile first, clean semantic markup, making the most of the cascade. I'm comfortable making UI changes in code myself, and I work with Vue.js daily (React through side projects). Knowing how things get built makes for better conversations with engineers, and better designs. I design for every screen size, from phones to big wall screens, and test across devices as I go.",
      focus: {
        product: {
          description:
            'I think in HTML and CSS - mobile first, clean semantic markup - and I work with Vue.js daily (React through side projects). Knowing how things get built makes for better conversations with engineers, and better designs.',
        },
        ui: {
          name: 'HTML & CSS',
          description:
            "I think in HTML and CSS - mobile first, clean semantic markup, making the most of the cascade. I'm comfortable making UI changes in code myself, and I work with Vue.js daily (React through side projects).",
        },
      },
    },
    {
      id: 'accessibility',
      name: 'Accessibility',
      description:
        'Everyone should be able to use software without any trouble! I factor accessibility into design decisions and keep WCAG guidelines in mind across both design and front-end work.',
    },
    {
      id: 'complex-domains',
      name: 'Complex domains',
      description:
        'Sales software, healthcare, geospatial and transport, and retail eCommerce. I like getting my head around how specialists actually work, then making complex software simpler without dumbing it down.',
    },
    {
      id: 'brand',
      name: 'Brand',
      description:
        'I ran my own brand, Teeny Rockers, from the store design to the product photography. At Numerik I help our marketing team with brand direction and execution.',
    },
    {
      id: 'ecommerce',
      name: 'eCommerce',
      description:
        'I spent 8 years (2010-2018) building and optimizing eCommerce platforms for major Australasian retailers, working on both the admin and user facing UX and UI. I also ran my own Shopify store (Teeny Rockers), which gave me firsthand experience with inventory, fulfillment, and the operational realities of online retail.',
    },
    {
      id: 'leadership',
      name: 'Management & leadership',
      description:
        'I am an experienced Team Lead and agile Software Team Manager. I help organise teams and keep the work on track. Mentoring and supporting junior team members has been a consistent part of my roles.',
      focus: {
        leadership: {
          description:
            "I'm on Numerik's senior leadership team, reporting to the CEO, and I'm its product owner as well as its designer. I work closely with customer support and marketing. Before that I officially led teams as a Tech Lead and agile Software Development Manager, and mentoring junior team members has been part of most of my roles.",
        },
      },
    },
  ] satisfies ExpertiseItem[],

  /** Focused views of the CV, one per kind of role (?focus=product, ?focus=ui, ?focus=leadership). */
  cvFocus: {
    product: {
      label: 'Product design',
      expertise: 'product design',
      order: [
        'ui-visual',
        'design-systems',
        'complex-domains',
        'ux-research',
        'accessibility',
        'front-end',
      ],
    },
    ui: {
      label: 'UI design',
      expertise: 'UI design',
      order: [
        'ui-visual',
        'interaction-ia',
        'accessibility',
        'design-systems',
        'front-end',
        'ux-research',
      ],
    },
    leadership: {
      label: 'Leadership',
      expertise: 'leadership',
      order: [
        'leadership',
        'product-ownership',
        'ux-research',
        'design-systems',
        'brand',
        'ai',
        'complex-domains',
      ],
    },
  } satisfies Record<CvFocus, CvFocusView>,

  /** From the Product Designer and UI Designer CVs (v3, November 2026). */
  tools: [
    { title: 'Product & collaboration', tools: ['Jira', 'Confluence', 'Miro', 'Slack', 'Teams'] },
    { title: 'Design', tools: ['Figma', 'Photoshop', 'Illustrator', 'Mobbin', 'Claude Design'] },
    { title: 'Development', tools: ['VS Code / Cursor / Claude', 'GitHub', 'Shopify'] },
    { title: 'Analytics', tools: ['Google Analytics', 'Hotjar'] },
  ] satisfies ToolGroup[],

  /** "How I work", from the v3 CVs. */
  howIWork: [
    'Do my best work side by side with other designers, devs and stakeholders',
    'Adaptable, honest & supportive',
    'Love problem-solving or troubleshooting challenges',
    'Always learning new tricks - and passing them on',
    'Know when to ask for help (or a second opinion from Google or Claude...)',
  ],

  /** Newest first. Wording from the v3 CVs; Numerik merges the Product and UI versions. */
  experience: [
    {
      title: 'Design Lead',
      organisation: 'Numerik',
      start: '2022',
      summary: [
        "I'm the designer embedded in our development team, working side by side with engineers and product on a SaaS application that helps sales reps hit their targets and find new revenue. I lead UX/UI design from discovery to delivery: interviewing users, consolidating feedback with customer support to find common needs, mapping flows and prototypes, and turning it into polished UI.",
        "I own our design system, keeping tokens and the component library in sync between Figma and our Vue.js front end. I'm hands-on in the code too, building and refining components in Vue.js, HTML and CSS/SASS, and I work closely with customer support and marketing. We're an AI-forward team, and Claude and Cursor are part of my everyday workflow.",
        'I also introduced a "UI fixit" ticket every sprint: a bucket for the small UI issues the devs never get around to, which I fix myself in the code. It keeps the product looking polished and keeps me close to the codebase.',
        "My proudest result: re-architecting our design system in Figma around our Vue and Vuetify front end. It's now used across 80+ design files, works really well with AI tools through Figma's MCP server, and lets me put prototypes together faster.",
      ],
    },
    {
      title: 'Senior UIX Engineer',
      organisation: 'HealthStream',
      start: '2021',
      end: '2022',
      summary: [
        'At HealthStream, I created wireframes and prototypes for the app dev team, built personas and UX artifacts, wrote HTML, CSS and React components, and collaborated with our BA on requirements. I facilitated product discussions, gathered user feedback, and translated customer needs into actionable stories for development.',
        "I'm proudest of working with the team to update the system nurses used to assign beds to patients efficiently and accurately, which is tricky when there are limited beds and a lot of patients. It taught me a lot about the realities nurses deal with when planning.",
      ],
    },
    {
      title: 'Senior UX/UI Designer',
      organisation: 'Abley',
      start: '2018',
      end: '2021',
      summary: [
        'At Abley, I designed for many projects, all with a geospatial focus, blending UX, UI, CSS and HTML while bringing design thinking to a newly established dev team. I worked closely with product owners to define features, took part in backlog grooming, and helped shape the product roadmap.',
      ],
    },
    {
      title: 'Software Development Manager & Design Lead',
      organisation: 'eStar',
      start: '2010',
      end: '2018',
      summary: [
        'Over eight years I worked my way up from Junior Web Designer to Tech Lead and then Software Development Manager, designing and building eCommerce platforms for major Australasian retailers - product catalogs, search and filtering, checkout flows, mobile optimization and conversion work. I learned first-hand how small UX decisions affect revenue, cart abandonment and customer lifetime value.',
        'Leading mixed dev and design Scrum teams also taught me product fundamentals: backlogs, user stories, prioritizing by customer value and business impact, and balancing competing stakeholder demands.',
      ],
    },
  ] satisfies Role[],

  education: [
    {
      qualification: 'Diploma of Web Development',
      institution: 'Natcoll (now Yoobee School of Design)',
      year: '2007',
      subjects: 'Web Design, HTML, CSS, JavaScript, PHP, MySQL, ActionScript, User Experience',
    },
    {
      qualification: 'Diploma of Communication Arts & Design',
      institution: 'Design & Arts College of NZ',
      year: '2001-2002',
      subjects:
        'Graphic Design, Photography, Fine Arts Studies, Life Drawing, Print Making, Creative Suite',
    },
  ] satisfies Qualification[],

  referees: 'Available on request.',

  // No PDF download on the site: Dena sends the right CV with each application (2026-11-22).
} as const;
