// Selects published content for the homepage. Pure: nothing is invented, and an
// empty value stays empty.
import type {
  AboutPage,
  Duration,
  Experience,
  HomePage,
  ProjectCard,
  SiteImage,
  SiteSettings,
  Testimonial,
} from '../content/types.ts';
import type { ImageAttributes } from '../sanity/image.ts';
import {
  projectHref,
  resolveHref,
  resolveNavigation,
  type LinkContext,
  type NavItem,
} from './navigation.ts';

export interface HomeContent {
  settings?: SiteSettings | undefined;
  home?: HomePage | undefined;
  about?: AboutPage | undefined;
  projects: ProjectCard[];
  experience: Experience[];
  testimonials: Testimonial[];
}

export type ReadyContent = HomeContent & {
  settings: SiteSettings;
  home: HomePage;
};

const featuredLimit = 4;

/** Featured projects in display order; those without an order come last. */
export function selectFeatured(projects: ProjectCard[]): ProjectCard[] {
  const last = Number.POSITIVE_INFINITY;
  return projects
    .filter((project) => project.featured)
    .sort((a, b) => {
      const first = a.order ?? last;
      const second = b.order ?? last;
      return first === second
        ? a.title.localeCompare(b.title)
        : first < second
          ? -1
          : 1;
    })
    .slice(0, featuredLimit);
}

/** The homepage needs settings, a headline and one featured project. */
export function isHomeReady(content: HomeContent): content is ReadyContent {
  return Boolean(
    content.settings &&
    content.home &&
    selectFeatured(content.projects).length > 0,
  );
}

export function projectYear(duration: Duration | undefined) {
  const start = duration?.startDate?.slice(0, 4);
  const end = duration?.endDate?.slice(0, 4);
  if (duration?.ongoing) return start ? `Since ${start}` : undefined;
  if (start && end) return start === end ? start : `${start} to ${end}`;
  return end ?? start;
}

export function contactLinks(settings: SiteSettings): NavItem[] {
  const { email, bookingUrl } = settings.contact;
  return [
    ...(email ? [{ label: 'Email', href: `mailto:${email}` }] : []),
    ...(bookingUrl ? [{ label: 'Book a call', href: bookingUrl }] : []),
    ...settings.socialLinks.map(({ platform, url }) => ({
      label: platform,
      href: url,
    })),
  ];
}

export interface HomeOptions {
  homePath: string;
  routes?: readonly string[] | undefined;
  /** Prepares image attributes, or nothing when images are unavailable. */
  image: (image: SiteImage, sizes: string) => ImageAttributes | undefined;
}

export function buildHome(content: ReadyContent, options: HomeOptions) {
  const { settings, home, about } = content;
  const { homePath, routes, image } = options;

  const featured = selectFeatured(content.projects);
  const services = home.services;
  const principles = about?.principles ?? [];
  const current = content.experience.find((item) => item.current);
  const portrait = about?.portrait
    ? image(about.portrait, '(min-width: 64rem) 25vw, 100vw')
    : undefined;
  const hasAbout = Boolean(about?.introduction || portrait || current);
  const testimonials = content.testimonials;

  const sections = new Set(
    [
      featured.length > 0 && 'work',
      services.length > 0 && 'services',
      principles.length > 0 && 'approach',
      hasAbout && 'about',
      current && 'experience',
      testimonials.length > 0 && 'testimonials',
      'contact',
    ].filter((id): id is string => typeof id === 'string'),
  );
  const context: LinkContext = {
    homePath,
    sections,
    ...(routes ? { routes } : {}),
  };

  const link = (source: { label: string; href: string }) => {
    const href = resolveHref(source.href, context);
    return href ? { label: source.label, href } : undefined;
  };
  const contacts = contactLinks(settings);
  const contact = link(settings.cta.contact);
  const defaultImage = settings.defaultSeo.image;

  return {
    meta: {
      title: settings.defaultSeo.title ?? settings.title,
      description: settings.defaultSeo.description ?? settings.description,
      image: defaultImage ? image(defaultImage, '1200px')?.src : undefined,
    },
    wordmark: { text: settings.wordmark.text, href: homePath },
    navigation: resolveNavigation(context),
    contact,
    contacts,
    hero: {
      headline: home.headline,
      intro: home.intro,
      action: link(settings.cta.primary),
    },
    contactSection: {
      heading: settings.cta.contact.label,
      // A link back to this same section would do nothing.
      links: [
        ...(contact && contact.href !== `${homePath}#contact` ? [contact] : []),
        ...contacts.filter((item) => item.href !== contact?.href),
      ],
    },
    projects: featured.map((project, index) => ({
      title: project.title,
      summary: project.shortDescription,
      role: project.myRole,
      industry: project.industry,
      year: projectYear(project.duration),
      href: projectHref(project.slug, routes),
      image: image(
        project.coverImage,
        index === 0 ? '100vw' : '(min-width: 40rem) 50vw, 100vw',
      ),
    })),
    services: services.map((service) => ({
      title: service.title,
      summary: service.summary,
      related: service.relatedProjects.map((related) => ({
        title: related.title,
        href: projectHref(related.slug, routes),
      })),
    })),
    principles,
    about: hasAbout
      ? {
          introduction: about?.introduction,
          portrait,
          role: current
            ? { position: current.position, company: current.company }
            : undefined,
        }
      : undefined,
    testimonials: testimonials.map((item) => ({
      quote: item.quote,
      name: item.clientName,
      affiliation: [item.position, item.company].filter(Boolean).join(', '),
    })),
  };
}

export type HomeModel = ReturnType<typeof buildHome>;
