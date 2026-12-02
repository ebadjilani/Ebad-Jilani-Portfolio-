// Selects published content for the single page. Pure: nothing is invented, and
// an empty value stays empty.
import type {
  AboutPage,
  Experience,
  HomePage,
  ProjectCard,
  SiteSettings,
  Skill,
  Testimonial,
} from '../content/types.ts';

export interface PageContent {
  settings?: SiteSettings | undefined;
  home?: HomePage | undefined;
  about?: AboutPage | undefined;
  projects: ProjectCard[];
  experience: Experience[];
  testimonials: Testimonial[];
  skills?: Skill[];
}

export type ReadyContent = PageContent & {
  settings: SiteSettings;
  home: HomePage;
};

export interface LinkItem {
  label: string;
  href: string;
}

export function contactLinks(settings: SiteSettings): LinkItem[] {
  const { email, bookingUrl } = settings.contact;
  return [
    ...(email ? [{ label: 'Email me', href: `mailto:${email}` }] : []),
    ...(bookingUrl ? [{ label: 'Book a call', href: bookingUrl }] : []),
    ...settings.socialLinks.map(({ platform, url }) => ({
      label: platform,
      href: url,
    })),
  ];
}

/** The page needs settings, a headline, a project and a way to make contact. */
export function isReady(content: PageContent): content is ReadyContent {
  return Boolean(
    content.settings &&
    content.home &&
    content.projects.length > 0 &&
    contactLinks(content.settings).length > 0,
  );
}

/** Display order; projects without one come last, by title. */
export function sortProjects(projects: ProjectCard[]): ProjectCard[] {
  const place = (project: ProjectCard) =>
    project.order ?? Number.MAX_SAFE_INTEGER;
  return [...projects].sort(
    (a, b) => place(a) - place(b) || a.title.localeCompare(b.title),
  );
}

/**
 * Splits text at *asterisks*. Odd parts are set in the italic accent. A single
 * unmatched asterisk is kept as written.
 */
export function accentParts(text: string) {
  const pieces = text.split(/\*([^*]+)\*/);
  return pieces
    .map((value, index) => ({ text: value.trim(), accent: index % 2 === 1 }))
    .filter((part) => part.text);
}

/** Where a project's case study lives. */
export const casePath = (slug: string) => `/work/${slug}`;

export function buildPage(content: ReadyContent) {
  const { settings, home, about, experience, testimonials } = content;
  const links = contactLinks(settings);
  const projects = sortProjects(content.projects).map((project) => ({
    slug: project.slug,
    title: project.title,
    summary: project.shortDescription,
    industry: project.industry,
    role: project.myRole,
    image: project.coverImage,
    phone: project.mobileImage,
    // Live websites are not linked: visitors read the case study.
    href: project.hasCaseStudy ? casePath(project.slug) : undefined,
  }));
  const hasAbout = Boolean(
    about?.introduction || about?.biography.length || about?.principles.length,
  );

  return {
    name: settings.wordmark.text,
    title: settings.professionalTitle,
    meta: {
      title: settings.defaultSeo.title ?? settings.title,
      description: settings.defaultSeo.description ?? settings.description,
      image: settings.defaultSeo.image,
    },
    navigation: [
      { label: 'Home', href: '/' },
      { label: 'Work', href: '/work' },
      ...(hasAbout ? [{ label: 'About', href: '/about' }] : []),
      ...(home.services.length > 0
        ? [{ label: 'Expertise', href: '/#expertise' }]
        : []),
      { label: 'Contact', href: '#contact' },
    ],
    hero: {
      // Availability is shown only when the owner has stated it.
      badge: settings.contact.availability ?? settings.professionalTitle,
      headline: home.headline,
      words: home.headlineWords,
      text: home.intro,
      portrait: about?.portrait,
      primary: settings.cta.primary.label,
      secondary: settings.cta.contact.label,
    },
    projects,
    services: home.services.map(({ title, summary }) => ({ title, summary })),
    skills: (content.skills ?? [])
      .filter((skill) => skill.showInExpertise)
      .map((skill) => skill.name),
    about: hasAbout
      ? {
          introduction: about?.introduction,
          /** The first paragraph of the biography, in plain text. */
          lead: about?.biography
            .find((block) => !block.listItem && block.style !== 'h2')
            ?.children.map((child) => child.text)
            .join(''),
          biography: about?.biography ?? [],
          principles: about?.principles ?? [],
        }
      : undefined,
    experience: experience.map((item) => ({
      position: item.position,
      company: item.company,
      start: item.startDate?.slice(0, 4),
      end: item.current ? 'Present' : item.endDate?.slice(0, 4),
      description: item.description,
    })),
    testimonials: testimonials.map((item) => ({
      quote: item.quote,
      name: item.clientName,
      affiliation: [item.position, item.company].filter(Boolean).join(', '),
    })),
    faqs: home.faqs.map(({ question, answer }) => ({ question, answer })),
    contact: {
      email: settings.contact.email,
      links,
    },
  };
}

export type PageModel = ReturnType<typeof buildPage>;
