// Turns validated CMS data into the site's own shapes.
import type { z } from 'astro/zod';
import type * as schemas from './schemas.ts';
import type * as site from './types.ts';

type Out<T extends z.ZodType> = z.output<T>;

export function toImage(source: Out<typeof schemas.image>): site.SiteImage {
  const { dimensions, ...rest } = source;
  return { ...rest, width: dimensions.width, height: dimensions.height };
}

/** A copy without one property. */
function omit<T extends object, K extends keyof T>(
  value: T,
  key: K,
): Omit<T, K> {
  return Object.fromEntries(
    Object.entries(value).filter(([name]) => name !== key),
  ) as Omit<T, K>;
}

const maybeImage = (source: Out<typeof schemas.image> | undefined) =>
  source ? toImage(source) : undefined;

/** Hidden projects have no page, so nothing links to them. */
export function toReferences(
  references: Out<typeof schemas.projectReference>[],
): site.ProjectReference[] {
  return references
    .filter((r) => r.visibility !== 'hidden')
    .map(({ title, slug }) => ({ title, slug }));
}

const toSeo = (seo: {
  title?: string | undefined;
  description?: string | undefined;
  image?: Out<typeof schemas.image> | undefined;
}): site.Seo => ({
  title: seo.title,
  description: seo.description,
  image: maybeImage(seo.image),
});

export function toSiteSettings(
  source: Out<typeof schemas.siteSettings>,
): site.SiteSettings {
  return {
    ...source,
    wordmark: {
      text: source.wordmark.text,
      logo: maybeImage(source.wordmark.logo),
    },
    defaultSeo: toSeo(source.defaultSeo),
  };
}

export function toHomePage(
  source: Out<typeof schemas.homePage>,
): site.HomePage {
  return {
    ...source,
    services: source.services.map((service) => ({
      ...service,
      relatedProjects: toReferences(service.relatedProjects),
    })),
  };
}

export function toAboutPage(
  source: Out<typeof schemas.aboutPage>,
): site.AboutPage {
  return { ...source, portrait: maybeImage(source.portrait) };
}

export function toProjectCard(
  source: Out<typeof schemas.projectCard>,
): site.ProjectCard {
  // Listed field by field: confirmation flags never reach pages.
  return {
    title: source.title,
    slug: source.slug,
    shortDescription: source.shortDescription,
    category: source.category,
    coverImage: toImage(source.coverImage),
    mobileImage: maybeImage(source.mobileImage),
    accent: source.accent,
    client: source.client,
    industry: source.industry,
    myRole: source.myRole,
    duration: source.duration,
    featured: source.featured,
    order: source.order,
    liveUrl: source.liveUrl,
    hasCaseStudy: source.hasCaseStudy,
  };
}

export function toStoryBlock(
  block: Out<typeof schemas.storyBlock>,
): site.StoryBlock {
  const key = block._key;
  switch (block._type) {
    case 'storyText':
      return {
        key,
        type: 'text',
        section: block.section,
        heading: block.heading,
        body: block.body,
      };
    case 'storyResults':
      return {
        key,
        type: 'results',
        heading: block.heading,
        entries: block.entries.map(({ statement, basis }) => ({
          statement,
          basis,
        })),
      };
    case 'storyImage':
      return { key, type: 'image', image: toImage(block.image) };
    case 'storyGallery':
      return {
        key,
        type: 'gallery',
        heading: block.heading,
        images: block.images.map(toImage),
      };
    case 'storyAnnotatedImage':
      return {
        key,
        type: 'annotatedImage',
        image: toImage(block.image),
        notes: block.notes.map((note) => note.text),
      };
    case 'storyComparison':
      return {
        key,
        type: 'comparison',
        before: toImage(block.before),
        after: toImage(block.after),
      };
  }
}

export function toProject(source: Out<typeof schemas.project>): site.Project {
  return {
    ...toProjectCard(source),
    hasCaseStudy: source.story.length > 0,
    fullDescription: source.fullDescription,
    technologies: source.technologies,
    story: source.story.map(toStoryBlock),
    homeCapture: maybeImage(source.homeCapture),
    relatedProjects: toReferences(source.relatedProjects),
    urlCheckedOn: source.urlCheckedOn,
    agencyCredit: source.agencyCredit,
    seo: toSeo(source.seo),
  };
}

export function toExperience(
  source: Out<typeof schemas.experience>,
): site.Experience {
  return {
    ...omit(source, 'confirmed'),
    projects: toReferences(source.projects),
  };
}

export function toSkill(source: Out<typeof schemas.skill>): site.Skill {
  return omit(source, 'confirmed');
}

export function toTestimonial(
  source: Out<typeof schemas.testimonial>,
): site.Testimonial {
  return {
    ...omit(source, 'permissionGranted'),
    image: maybeImage(source.image),
    project: source.project ? toReferences([source.project])[0] : undefined,
  };
}

export function toPost(source: Out<typeof schemas.post>): site.Post {
  return {
    ...source,
    coverImage: maybeImage(source.coverImage),
    relatedProjects: toReferences(source.relatedProjects),
    seo: toSeo(source.seo),
  };
}
