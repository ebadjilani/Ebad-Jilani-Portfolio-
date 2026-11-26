// Pages import from here only. Runs at build time, never in the browser.
import {
  PUBLIC_SANITY_DATASET,
  PUBLIC_SANITY_PROJECT_ID,
  SANITY_API_READ_TOKEN,
  SANITY_PREVIEW,
} from 'astro:env/server';
import { createSanityClient } from '../sanity/client.ts';
import { imageAttributes } from '../sanity/image.ts';
import { readSanityConfig } from '../sanity/config.ts';
import { createContent } from './source.ts';
import type { SiteImage } from './types.ts';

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

export const {
  getSiteSettings,
  getHomePage,
  getAboutPage,
  getProjects,
  getProjectBySlug,
  getExperience,
  getSkills,
  getTestimonials,
} = createContent(
  client ? (query, params) => client.fetch<unknown>(query, params) : null,
);

/** Image attributes for published content; nothing without a CMS. */
export function getImageAttributes(image: SiteImage, sizes: string) {
  if (!config.configured) return undefined;
  return imageAttributes(image, config, { sizes });
}

export type * from './types.ts';
