// Answers the site's queries from local content, in place of the CMS.
import * as queries from '../../sanity/queries.ts';
import type { Fetcher } from '../source.ts';
import { aboutPage, homePage, projects, siteSettings, skills } from './data.ts';

export const localFetcher: Fetcher = async (query, params) => {
  switch (query) {
    case queries.siteSettingsQuery:
      return siteSettings;
    case queries.homePageQuery:
      return homePage;
    case queries.aboutPageQuery:
      return aboutPage;
    case queries.projectsQuery:
      return projects;
    case queries.projectBySlugQuery:
      return (
        projects.find((project) => project.slug === params['slug']) ?? null
      );
    case queries.skillsQuery:
      return skills;
    // Nothing confirmed yet: no experience, testimonials or articles.
    case queries.experienceQuery:
    case queries.testimonialsQuery:
    case queries.postsQuery:
      return [];
    default:
      throw new Error('No local content answers this query.');
  }
};
