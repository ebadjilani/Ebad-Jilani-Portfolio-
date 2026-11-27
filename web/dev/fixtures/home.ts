// SAMPLE CONTENT for development pages. It describes no real person, project,
// client or result, and must never reach production.
import type { ProjectCard, SiteImage } from '../../src/lib/content/types.ts';
import type { HomeContent } from '../../src/lib/site/home.ts';
import { DEV_ONLY_MARKER } from '../marker.mjs';

// Never requested: development pages show an empty frame instead.
const cover: SiteImage = {
  assetId: 'sample:cover',
  alt: 'Sample image',
  width: 1600,
  height: 1000,
};

function project(
  number: number,
  extra: Partial<ProjectCard> = {},
): ProjectCard {
  return {
    title: `Sample project ${number}`,
    slug: `sample-project-${number}`,
    shortDescription: 'Sample sentence describing what the project does.',
    category: 'other',
    coverImage: cover,
    myRole: 'Sample role',
    industry: 'Sample industry',
    featured: true,
    order: number,
    hasCaseStudy: false,
    ...extra,
  };
}

const settings: NonNullable<HomeContent['settings']> = {
  title: 'Sample homepage',
  // Reaches the page's description tag, so the build guard sees sample content
  // even if a production page renders it.
  description: `Sample description. ${DEV_ONLY_MARKER}`,
  wordmark: { text: 'Ebad Jilani' },
  socialLinks: [
    { platform: 'Sample profile', url: 'https://example.com/profile' },
  ],
  contact: {
    email: 'sample@example.com',
    bookingUrl: 'https://example.com/booking',
  },
  defaultSeo: {},
  cta: {
    primary: { label: 'See selected work', href: '/work' },
    contact: { label: 'Get in touch', href: '/contact' },
  },
};

export const fullContent: HomeContent = {
  settings,
  home: {
    // The approved headline. Everything else here is sample text.
    headline: 'I design and build for the web.',
    intro: 'Sample supporting sentence, to be replaced with confirmed text.',
    services: [1, 2, 3].map((number) => ({
      title: `Sample service ${number}`,
      summary: 'Sample summary of what this service includes.',
      relatedProjects:
        number === 1
          ? [{ title: 'Sample project 1', slug: 'sample-project-1' }]
          : [],
    })),
  },
  about: {
    introduction: 'Sample introduction, to be replaced with a confirmed one.',
    biography: [],
    principles: [1, 2, 3].map((number) => ({
      title: `Sample principle ${number}`,
      text: 'Sample explanation of how this principle shapes the work.',
    })),
  },
  projects: [
    project(1, { duration: { startDate: '2000-01-01', ongoing: true } }),
    project(2, { duration: { startDate: '2000-01-01' } }),
    project(3),
    project(4, { featured: false, title: 'Sample project not featured' }),
  ],
  experience: [
    {
      company: 'Sample company',
      position: 'Sample position',
      current: true,
      responsibilities: [],
      technologies: [],
      projects: [],
    },
  ],
  testimonials: [
    {
      clientName: 'Sample person',
      position: 'Sample position',
      company: 'Sample company',
      quote: 'Sample testimonial text. This is not a real quotation.',
    },
  ],
};

/** Only what the homepage needs, to check that empty sections disappear. */
export const minimalContent: HomeContent = {
  settings: {
    ...settings,
    socialLinks: [],
    contact: { email: 'sample@example.com' },
  },
  home: { headline: 'I design and build for the web.', services: [] },
  projects: [project(1, { industry: undefined })],
  experience: [],
  testimonials: [],
};
