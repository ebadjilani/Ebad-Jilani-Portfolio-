import { createClient } from '@sanity/client';
import type { SanityConfig } from './config.ts';

/** Pinned so API behaviour changes only when we choose. */
export const apiVersion = '2026-11-01';

export function createSanityClient(
  config: Extract<SanityConfig, { configured: true }>,
) {
  return createClient({
    projectId: config.projectId,
    dataset: config.dataset,
    apiVersion,
    // Builds need fresh content, not a cached copy.
    useCdn: false,
    perspective: config.preview ? 'drafts' : 'published',
    maxRetries: 3,
    ...(config.preview && config.token ? { token: config.token } : {}),
  });
}
