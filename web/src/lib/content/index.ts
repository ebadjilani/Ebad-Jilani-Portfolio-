// Pages import from here only. Runs at build time, never in the browser.
import {
  PUBLIC_SANITY_DATASET,
  PUBLIC_SANITY_PROJECT_ID,
  SANITY_API_READ_TOKEN,
  SANITY_PREVIEW,
} from 'astro:env/server';
import { createSanityClient } from '../sanity/client.ts';
import { readSanityConfig } from '../sanity/config.ts';
import { localFetcher } from './local/fetcher.ts';
import { createContent } from './source.ts';

const config = readSanityConfig(
  {
    projectId: PUBLIC_SANITY_PROJECT_ID,
    dataset: PUBLIC_SANITY_DATASET,
    token: SANITY_API_READ_TOKEN,
    preview: SANITY_PREVIEW,
  },
  { isBuild: import.meta.env.PROD },
);

const client = config.configured ? createSanityClient(config) : null;

/** Sanity once configured; until then the content kept in this repository. */
export const sanityProject = config.configured
  ? { projectId: config.projectId, dataset: config.dataset }
  : undefined;

export const {
  getSiteSettings,
  getHomePage,
  getAboutPage,
  getProjects,
  getProjectBySlug,
  getExperience,
  getSkills,
  getTestimonials,
  getPosts,
} = createContent(
  client
    ? (query, params) => client.fetch<unknown>(query, params)
    : localFetcher,
);

export type * from './types.ts';
