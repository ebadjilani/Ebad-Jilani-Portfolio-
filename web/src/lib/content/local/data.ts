// Published content used until a Sanity project is connected. Same shape as the
// query results, so it passes the same validation. See docs/content-inventory.md.
//
// Sources: the owner's statements, the existing portfolio, and each project's
// public website (observed 2026-11-27 and 2026-11-28). Unknown facts are left
// out, never guessed. Do not add projects without the owner's approval.

type Shape = 'screen' | 'phone' | 'portrait' | 'full';

const sizes: Record<Shape, { width: number; height: number }> = {
  screen: { width: 1800, height: 1125 },
  phone: { width: 780, height: 1560 },
  portrait: { width: 900, height: 1056 },
  // Heights differ; the file itself decides what is shown.
  full: { width: 1200, height: 5333 },
};

const captured = '2026-11-28';

function image(
  file: string,
  alt: string,
  shape: Shape = 'screen',
  caption?: string,
) {
  return {
    assetId: `local:${file}`,
    dimensions: sizes[shape],
    alt,
    ...(caption ? { caption } : {}),
    ...(shape === 'portrait' ? {} : { capturedOn: captured }),
  };
}

function block(key: string, text: string, listItem?: 'bullet') {
  return {
    _type: 'block' as const,
    _key: key,
    style: 'normal' as const,
    ...(listItem ? { listItem, level: 1 } : {}),
    children: [{ _type: 'span' as const, _key: `${key}s`, text }],
    markDefs: [],
  };
}

const paragraphs = (key: string, ...texts: string[]) =>
  texts.map((text, index) => block(`${key}${index}`, text));

const bullets = (key: string, ...texts: string[]) =>
  texts.map((text, index) => block(`${key}${index}`, text, 'bullet'));

interface ProjectInput {
  slug: string;
  title: string;
  industry: string;
  category: string;
  summary: string;
  accent: string;
  url: string;
  order: number;
  featured: boolean;
  overview: string[];
  context: string[];
  features: string[];
  identity: string[];
  screens: { home: string; detail: string; phone: string };
  myRole?: string;
}

function project(input: ProjectInput) {
  const { slug, title, screens } = input;
  return {
    _id: slug,
    title,
    slug,
    shortDescription: input.summary,
    category: input.category,
    industry: input.industry,
    accent: input.accent,
    coverImage: image(`${slug}-home`, screens.home),
    mobileImage: image(`${slug}-mobile`, screens.phone, 'phone'),
    homeCapture: {
      ...image(
        `${slug}-full`,
        `The ${title} home page from top to bottom`,
        'full',
      ),
      capturedOn: '2026-12-01',
    },
    ...(input.myRole ? { myRole: input.myRole, roleConfirmed: true } : {}),
    // The owner approved these six projects for the portfolio.
    permissionGranted: true,
    featured: input.featured,
    order: input.order,
    visibility: 'listed',
    hasCaseStudy: true,
    liveUrl: input.url,
    urlCheckedOn: captured,
    story: [
      {
        _key: 'overview',
        _type: 'storyText',
        section: 'overview',
        body: paragraphs('o', ...input.overview),
      },
      {
        _key: 'context',
        _type: 'storyText',
        section: 'context',
        heading: 'Who it serves',
        body: paragraphs('c', ...input.context),
      },
      {
        _key: 'features',
        _type: 'storyText',
        section: 'features',
        heading: 'What the public site offers',
        body: bullets('f', ...input.features),
      },
      {
        _key: 'screen',
        _type: 'storyImage',
        image: image(
          `${slug}-detail`,
          screens.detail,
          'screen',
          `A public page of the ${title} website.`,
        ),
      },
      {
        _key: 'identity',
        _type: 'storyText',
        section: 'identity',
        body: paragraphs('i', ...input.identity),
      },
    ],
  };
}

export const projects = [
  project({
    slug: 'accelerec',
    title: 'Accelerec',
    industry: 'AI recruitment software',
    category: 'saas',
    summary:
      'An AI-powered recruitment platform that brings sourcing, screening, interviews and onboarding into one workspace.',
    accent: '#2fd187',
    url: 'https://accelerec.com/',
    order: 1,
    featured: true,
    // Stated on the owner's existing portfolio.
    myRole: 'Full Stack Developer',
    overview: [
      'Accelerec presents itself as software that combines AI-assisted recruitment with workforce management, from a first interview to everyday HR.',
    ],
    context: [
      'The public site addresses HR and recruitment teams that want to hire and manage people in one place.',
    ],
    features: [
      'AI interviews and candidate screening',
      'Talent pool management and candidate masking',
      'Reporting and analytics dashboard',
      'CRM, integrations and an AI assistant',
      'HR tools including expense, asset and compensation management',
    ],
    identity: [
      'A light interface with a bright green accent, compact product views and a clear hierarchy built around the hiring workflow.',
    ],
    screens: {
      home: 'Accelerec home page with a green headline and a view of the recruitment dashboard',
      detail: 'Accelerec page introducing its AI interview tool',
      phone: 'Accelerec home page on a phone',
    },
  }),
  project({
    slug: 'slumberr',
    title: 'Slumberr',
    industry: 'Children’s parties and sleepovers',
    category: 'events',
    summary:
      'Hosted party activities and sleepover setups across Florida, with online date, price and planning tools.',
    accent: '#d9bd8b',
    url: 'https://slumberr.com/',
    order: 2,
    featured: true,
    overview: [
      'Slumberr, based in Winter Haven, Florida, brings hosted party activities and sleepover setups to homes and venues.',
    ],
    context: [
      'The site speaks mainly to parents planning a child’s birthday, and also lists services for event planners and brands.',
    ],
    features: [
      'Date and city price check on the first screen',
      'A step-by-step party planner with a starting estimate',
      'Activities, sleepover rentals, themes and party ideas',
      'Pages for the areas the business serves',
      'Invitation and RSVP tools',
    ],
    identity: [
      'Near-black surfaces, warm ivory text, soft gold details and an expressive serif over photography of party setups.',
    ],
    screens: {
      home: 'Slumberr home page with a party tent photograph and a date and price form',
      detail: 'Slumberr party planner showing its first planning step',
      phone: 'Slumberr home page on a phone',
    },
  }),
  project({
    slug: 'authorscrew',
    title: 'Authors Crew',
    industry: 'Author publishing solutions',
    category: 'publishing',
    summary:
      'End-to-end publishing services for authors, from ghostwriting and editing to design, publishing and marketing.',
    accent: '#f5a623',
    url: 'https://www.authorscrew.com/',
    order: 3,
    featured: true,
    overview: [
      'Authors Crew offers publishing services that take a book from an idea to publication and promotion.',
    ],
    context: [
      'The site addresses aspiring and working authors who want help with some or all of the publishing process.',
    ],
    features: [
      'Ghostwriting, eBook writing and editing',
      'Book cover design',
      'Book and audiobook publishing',
      'Book marketing and author branding',
      'Quote request forms and call scheduling',
    ],
    identity: [
      'Deep teal-navy with amber and cyan accents, a literary serif for headlines and a quill in the wordmark.',
    ],
    screens: {
      home: 'Authors Crew home page with a publishing headline, book covers and a quote form',
      detail: 'Authors Crew services page showing the publishing stages',
      phone: 'Authors Crew home page on a phone',
    },
  }),
  project({
    slug: 'torrey-trails',
    title: 'Torrey Trails',
    industry: 'RV and golf resort',
    category: 'hospitality',
    summary:
      'A gated 55+ RV and golf resort in Bowling Green, Florida, with stay rates, amenities and reservations online.',
    accent: '#cf9a52',
    url: 'https://torreytrailsrvs.com/',
    order: 4,
    featured: true,
    overview: [
      'Torrey Trails is a gated RV and golf resort for people aged 55 and over in Bowling Green, Florida.',
    ],
    context: [
      'The site speaks to visitors planning short, monthly, seasonal or year-round stays, including seasonal travellers from northern states.',
    ],
    features: [
      'Rates for nightly, monthly, seasonal and annual stays',
      'A tool for seeing what a stay costs',
      'Reservations and a resort map',
      'Golf, pickleball, pool and community amenities',
      'Homes for sale, events, photo gallery and travel guides',
    ],
    identity: [
      'Deep green, warm gold and cream, with a serif voice and wide landscape photography.',
    ],
    screens: {
      home: 'Torrey Trails home page with palm trees at sunset and stay price options',
      detail: 'Torrey Trails rates page for RV sites',
      phone: 'Torrey Trails home page on a phone',
    },
  }),
  project({
    slug: 'omar-group',
    title: 'Omar Group',
    industry: 'Group of companies',
    category: 'corporate',
    summary:
      'A corporate website for a Karachi group of companies that began in the early 1970s as Omar Associates.',
    accent: '#3da5f4',
    url: 'https://omargroup.com/',
    order: 5,
    featured: false,
    overview: [
      'Omar Group of Companies has grown since the early 1970s, when it began as Omar Associates (Pvt.) Ltd, into a group spanning several industries.',
    ],
    context: [
      'The site presents the group to customers, partners and job applicants, with separate routes to its companies and products.',
    ],
    features: [
      'Pages for the group’s companies and its history',
      'Industrial minerals, industrial sands, agrochemicals and trading',
      'Plant information',
      'News and events',
      'Careers and contact pages',
    ],
    identity: [
      'Blue and navy on white, a circular group emblem and large architectural and industrial imagery.',
    ],
    screens: {
      home: 'Omar Group home page welcoming visitors over a dark blue building photograph',
      detail: 'Omar Group history page with the logos of its companies',
      phone: 'Omar Group home page on a phone',
    },
  }),
  project({
    slug: 'high-standards',
    title: 'High Standards',
    industry: 'Tree removal and tree care',
    category: 'home-services',
    summary:
      'A website for a Jacksonville, Florida tree service covering trimming, removal and emergency work.',
    accent: '#79b67f',
    url: 'https://highstandardstree.com/',
    order: 6,
    featured: false,
    overview: [
      'High Standards is a tree service in Jacksonville, Florida, offering tree care from routine trimming to urgent removal.',
    ],
    context: [
      'The site speaks to property owners who need tree work and want to ask for a quote.',
    ],
    features: [
      'Tree trimming, tree removal and emergency tree services',
      'Free quote requests',
      'Phone and email contact at the top of the page',
      'About, community and review pages',
    ],
    identity: [
      'Forest green and white, a serif headline style, a detailed tree emblem and photography of equipment on site.',
    ],
    screens: {
      home: 'High Standards home page with tree equipment and a safety headline',
      detail: 'High Standards tree removal page with autumn trees',
      phone: 'High Standards home page on a phone',
    },
  }),
];

export const siteSettings = {
  _id: 'siteSettings',
  title: 'Ebad Jilani',
  description:
    'Ebad Jilani is a software engineer and full-stack developer building web applications, software products and CMS platforms.',
  wordmark: { text: 'Ebad Jilani' },
  professionalTitle: 'Software engineer and full-stack developer',
  socialLinks: [
    {
      platform: 'LinkedIn',
      url: 'https://www.linkedin.com/in/ebad-jilani-1737891b9',
    },
  ],
  // The booking link on the old portfolio reported an unavailable calendar.
  contact: { email: 'ebadjilani123@gmail.com' },
  defaultSeo: {
    title: 'Ebad Jilani | Software engineer and full-stack developer',
  },
  cta: {
    primary: { label: 'View my work', href: '/#work' },
    contact: { label: 'Let’s talk', href: '/#contact' },
  },
};

const expertise = (title: string, summary: string) => ({
  title,
  summary,
  relatedProjects: [],
});

export const homePage = {
  _id: 'homePage',
  // Words between asterisks are set in the italic accent.
  headline: 'I build web *Products* that are made to last',
  headlineWords: ['Products', 'Experiences', 'Platforms'],
  intro:
    'Hi, I’m Ebad Jilani, a software engineer and full-stack developer working across web applications, software products and CMS platforms.',
  services: [
    expertise(
      'Full-stack engineering',
      'Web applications taken from the interface through to the server and data behind it.',
    ),
    expertise(
      'Front-end development',
      'Responsive, accessible interfaces with attention to how they feel to use.',
    ),
    expertise(
      'Back-end systems',
      'Server logic, data and integrations structured so they can be maintained.',
    ),
    expertise(
      'WordPress and CMS',
      'Content-managed websites that stay editable, lean and kept up to date.',
    ),
    expertise(
      'Performance and security',
      'Fewer unnecessary dependencies, regular updates and care for how quickly pages load.',
    ),
    expertise(
      'Technical problem-solving',
      'Finding the cause of a fault before choosing the fix.',
    ),
  ],
  // Each answer restates something said elsewhere on the site.
  faqs: [
    {
      question: 'What do you work on?',
      answer:
        'Front-end interfaces, back-end systems, web applications and content-managed websites, including WordPress.',
    },
    {
      question: 'Which technology would you recommend?',
      answer:
        'It depends on the content, the features and who will look after them. A content site, a web application and a marketing page can each need something different.',
    },
    {
      question: 'Do you work with WordPress?',
      answer:
        'Yes. The aim is a content-managed website that stays editable, lean and kept up to date.',
    },
    {
      question: 'What matters after launch?',
      answer:
        'Updates and checks. Outdated plugins, unnecessary dependencies and neglected updates can turn a solid website into a security risk, so maintenance is part of how I think about building.',
    },
    {
      question: 'Can AI build the whole website?',
      answer:
        'AI makes building quicker, but speed alone does not make something secure or sustainable. Sound development, review and regular care still matter.',
    },
    {
      question: 'What should I send you first?',
      answer:
        'What you are building, who it is for and when you need it. One sentence is enough to start.',
    },
  ],
};

export const aboutPage = {
  _id: 'aboutPage',
  introduction:
    'I build web software with the people who use it, and the people who will maintain it, *in mind.*',
  portrait: image('portrait-cutout', 'Portrait of Ebad Jilani', 'portrait'),
  biography: [
    ...paragraphs(
      'b',
      'I’m Ebad Jilani, a software engineer and full-stack developer. My work spans front-end interfaces, back-end systems, web applications and content-managed websites, including WordPress.',
      'I start with the product: who it is for, what they need to get done, and what would make that easier. Technology follows from the answer. A content site, a web application and a marketing page can each need something different.',
      'I care about what happens after launch. Outdated plugins, unnecessary dependencies and neglected updates can turn a solid website into a security risk, so maintenance is part of how I think about building.',
      'AI is changing how websites are made. Building quickly is useful, but speed alone does not make something secure or sustainable. Sound development, review and regular care still matter.',
    ),
  ],
  principles: [
    {
      title: 'Start with the person using it',
      text: 'Clarify what someone needs to do before deciding what to build.',
    },
    {
      title: 'Choose technology for the need',
      text: 'The right platform depends on the content, the features and who will look after them.',
    },
    {
      title: 'Treat security as routine',
      text: 'No platform is secure by default. Updates and checks continue after release.',
    },
    {
      title: 'Build for the next change',
      text: 'Clear structure and few dependencies make software easier to maintain.',
    },
  ],
};

// Named by the owner on 2026-12-02 as their own skills. The order places them on
// the orbits of the About panel: three, then four, then five.
const skill = (name: string, category: string) => ({
  name,
  category,
  showInExpertise: true,
  confirmed: true,
});

export const skills = [
  skill('WordPress', 'CMS'),
  skill('TypeScript', 'Language'),
  skill('JavaScript', 'Language'),
  skill('React', 'Front-end'),
  skill('Next.js', 'Front-end'),
  skill('Node.js', 'Back-end'),
  skill('NestJS', 'Back-end'),
  skill('Python', 'Language'),
  skill('PostgreSQL', 'Data'),
  skill('MongoDB', 'Data'),
  skill('AWS', 'Cloud'),
  skill('Docker', 'Cloud'),
];
