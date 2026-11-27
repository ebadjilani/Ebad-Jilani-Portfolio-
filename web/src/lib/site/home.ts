// Selects published content for pages. Pure: nothing is invented, and an empty
// value stays empty.
import type {
  AboutPage,
  Duration,
  Experience,
  HomePage,
  Post,
  ProjectCard,
  SiteSettings,
  Testimonial,
} from '../content/types.ts';
import { buildChrome, contactLinks } from './chrome.ts';
import {
  projectHref,
  resolveHref,
  siteRoutes,
  type LinkContext,
} from './navigation.ts';

export interface HomeContent {
  settings?: SiteSettings | undefined;
  home?: HomePage | undefined;
  about?: AboutPage | undefined;
  projects: ProjectCard[];
  experience: Experience[];
  testimonials: Testimonial[];
  posts?: Post[] | undefined;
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

/**
 * The homepage needs settings, a headline, a featured project and a way to make
 * contact.
 */
export function isHomeReady(content: HomeContent): content is ReadyContent {
  return Boolean(
    content.settings &&
    content.home &&
    contactLinks(content.settings).length > 0 &&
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

/** The pages that exist for this content. */
export function routesFor(content: HomeContent): string[] {
  return siteRoutes({
    site: Boolean(content.settings),
    work: content.projects.length > 0,
    experience: content.experience.length > 0,
    writing: (content.posts?.length ?? 0) > 0,
  });
}

export function toCard(project: ProjectCard, routes: readonly string[]) {
  return {
    slug: project.slug,
    title: project.title,
    summary: project.shortDescription,
    role: project.myRole,
    industry: project.industry,
    year: projectYear(project.duration),
    href: projectHref(project.slug, routes),
    liveUrl: project.liveUrl,
    accent: project.accent,
    image: project.coverImage,
    phone: project.mobileImage,
  };
}

export type CardModel = ReturnType<typeof toCard>;

export interface HomeOptions {
  homePath: string;
  /** Pages available to link to. Sample pages pass only the homepage. */
  routes: readonly string[];
}

export function buildHome(content: ReadyContent, options: HomeOptions) {
  const { settings, home, about } = content;
  const { homePath, routes } = options;

  const featured = selectFeatured(content.projects);
  const services = home.services;
  const principles = about?.principles ?? [];
  const experience = content.experience;
  const testimonials = content.testimonials;
  const posts = (content.posts ?? []).slice(0, 3);
  const hasIntroduction = Boolean(about?.introduction || about?.portrait);

  const sections = new Set(
    [
      featured.length > 0 && 'work',
      hasIntroduction && 'about',
      services.length > 0 && 'expertise',
      experience.length > 0 && 'experience',
      principles.length > 0 && 'approach',
      testimonials.length > 0 && 'testimonials',
      posts.length > 0 && 'writing',
      'contact',
    ].filter((id): id is string => typeof id === 'string'),
  );
  const context: LinkContext = { homePath, sections, routes };
  const link = (label: string, href: string) => {
    const resolved = resolveHref(href, context);
    return resolved ? { label, href: resolved } : undefined;
  };
  /** A link to a real page, never back to the section it sits in. */
  const page = (label: string, href: string) =>
    routes.includes(href) ? { label, href } : undefined;

  return {
    ...buildChrome(settings, context),
    meta: {
      title: settings.defaultSeo.title ?? settings.title,
      description: settings.defaultSeo.description ?? settings.description,
      image: settings.defaultSeo.image,
    },
    hero: {
      headline: home.headline,
      intro: home.intro,
      title: settings.professionalTitle,
      action: link(settings.cta.primary.label, settings.cta.primary.href),
    },
    projects: featured.map((project) => toCard(project, routes)),
    allWork: page('View all work', '/work'),
    introduction: hasIntroduction
      ? {
          text: about?.introduction,
          portrait: about?.portrait,
          more: page('More about me', '/about'),
        }
      : undefined,
    services: services.map((service) => ({
      title: service.title,
      summary: service.summary,
      related: service.relatedProjects.map((related) => ({
        title: related.title,
        href: projectHref(related.slug, routes),
      })),
    })),
    experience: experience.map((item) => ({
      position: item.position,
      company: item.company,
      start: item.startDate?.slice(0, 4),
      end: item.current ? 'Present' : item.endDate?.slice(0, 4),
      description: item.description,
    })),
    principles,
    testimonials: testimonials.map((item) => ({
      quote: item.quote,
      name: item.clientName,
      affiliation: [item.position, item.company].filter(Boolean).join(', '),
    })),
    posts: posts.map((post) => ({
      title: post.title,
      excerpt: post.excerpt,
      date: post.publishedAt.slice(0, 10),
      href: routes.includes('/blog') ? `/blog/${post.slug}` : undefined,
    })),
  };
}

export type HomeModel = ReturnType<typeof buildHome>;
