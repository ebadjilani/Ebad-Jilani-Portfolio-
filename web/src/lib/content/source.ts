// The content getters, independent of where results come from.
import { isApprovedProject } from '../site/inventory.ts';
import * as queries from '../sanity/queries.ts';
import { ContentFetchError, ContentValidationError } from './errors.ts';
import * as map from './mappers.ts';
import * as schemas from './schemas.ts';

export type Fetcher = (
  query: string,
  params: Record<string, string>,
) => Promise<unknown>;

/** Pass `null` when no CMS is configured: every getter returns nothing. */
export function createContent(
  fetcher: Fetcher | null,
  /** Only these project addresses may be published. */
  approved: (slug: string) => boolean = isApprovedProject,
) {
  function assertApproved(slug: string) {
    if (!approved(slug)) {
      throw new ContentValidationError('project', slug, [
        'slug: not one of the approved portfolio projects',
      ]);
    }
  }

  async function run(
    what: string,
    query: string,
    params: Record<string, string> = {},
  ): Promise<unknown> {
    if (!fetcher) return null;
    try {
      return await fetcher(query, params);
    } catch (error) {
      throw new ContentFetchError(what, error);
    }
  }

  /** A one-off document, or undefined if it is not published yet. */
  async function single<Raw, Result>(
    what: string,
    query: string,
    parse: (raw: unknown) => Raw,
    convert: (value: Raw) => Result,
    params?: Record<string, string>,
  ): Promise<Result | undefined> {
    const raw = await run(what, query, params);
    return raw === null || raw === undefined ? undefined : convert(parse(raw));
  }

  async function many<Raw, Result>(
    what: string,
    query: string,
    parse: (raw: unknown) => Raw,
    convert: (value: Raw) => Result,
  ): Promise<Result[]> {
    const raw = await run(what, query);
    if (raw === null || raw === undefined) return [];
    if (!Array.isArray(raw)) {
      throw new ContentValidationError(what, 'result', ['expected a list']);
    }
    return raw.map((item) => convert(parse(item)));
  }

  const parser =
    <T extends Parameters<typeof schemas.validate>[0]>(
      schema: T,
      type: string,
    ) =>
    (raw: unknown) =>
      schemas.validate(schema, raw, type);

  return {
    getSiteSettings: () =>
      single(
        'site settings',
        queries.siteSettingsQuery,
        parser(schemas.siteSettings, 'siteSettings'),
        map.toSiteSettings,
      ),
    getHomePage: () =>
      single(
        'the home page',
        queries.homePageQuery,
        parser(schemas.homePage, 'homePage'),
        map.toHomePage,
      ),
    getAboutPage: () =>
      single(
        'the about page',
        queries.aboutPageQuery,
        parser(schemas.aboutPage, 'aboutPage'),
        map.toAboutPage,
      ),
    /** Listed projects in display order. Addresses must be unique. */
    async getProjects() {
      const projects = await many(
        'projects',
        queries.projectsQuery,
        parser(schemas.projectCard, 'project'),
        map.toProjectCard,
      );
      projects.forEach(({ slug }) => assertApproved(slug));
      const seen = new Set<string>();
      for (const { slug } of projects) {
        if (seen.has(slug)) {
          throw new ContentValidationError('project', slug, [
            'slug: used by more than one project',
          ]);
        }
        seen.add(slug);
      }
      return projects;
    },
    getProjectBySlug: (slug: string) =>
      single(
        'a project',
        queries.projectBySlugQuery,
        parser(schemas.project, 'project'),
        map.toProject,
        { slug },
      ),
    getExperience: () =>
      many(
        'experience',
        queries.experienceQuery,
        parser(schemas.experience, 'experience'),
        map.toExperience,
      ),
    getSkills: () =>
      many(
        'skills',
        queries.skillsQuery,
        parser(schemas.skill, 'skill'),
        map.toSkill,
      ),
    /** Newest first. */
    getPosts: () =>
      many(
        'articles',
        queries.postsQuery,
        parser(schemas.post, 'blogArticle'),
        map.toPost,
      ),
    getTestimonials: () =>
      many(
        'testimonials',
        queries.testimonialsQuery,
        parser(schemas.testimonial, 'testimonial'),
        map.toTestimonial,
      ),
  };
}
