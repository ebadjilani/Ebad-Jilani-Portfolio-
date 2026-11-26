// Reads and checks CMS configuration. Pure, so builds and tests share it.

export interface SanityEnv {
  projectId?: string | undefined;
  dataset?: string | undefined;
  token?: string | undefined;
  preview?: boolean | undefined;
}

export type SanityConfig =
  | { configured: false }
  | {
      configured: true;
      projectId: string;
      dataset: string;
      /** Drafts are read only in local development. */
      preview: boolean;
      token?: string | undefined;
    };

export class ConfigError extends Error {
  override name = 'ConfigError';
}

const clean = (value: string | undefined) => value?.trim() || undefined;

export function readSanityConfig(
  env: SanityEnv,
  { isBuild }: { isBuild: boolean },
): SanityConfig {
  const projectId = clean(env.projectId);
  const dataset = clean(env.dataset);
  const token = clean(env.token);
  const preview = env.preview === true;

  if (preview && isBuild) {
    throw new ConfigError(
      'SANITY_PREVIEW must not be enabled for a production build.',
    );
  }
  if (!projectId && !dataset) {
    if (preview) {
      throw new ConfigError('Preview needs a project ID and a dataset.');
    }
    return { configured: false };
  }
  if (!projectId || !dataset) {
    throw new ConfigError(
      'Set both PUBLIC_SANITY_PROJECT_ID and PUBLIC_SANITY_DATASET, or neither.',
    );
  }
  if (!/^[a-z0-9-]+$/.test(projectId)) {
    throw new ConfigError('PUBLIC_SANITY_PROJECT_ID has an invalid format.');
  }
  if (!/^[a-z0-9_-]+$/.test(dataset)) {
    throw new ConfigError('PUBLIC_SANITY_DATASET has an invalid format.');
  }
  if (preview && !token) {
    throw new ConfigError('Preview needs SANITY_API_READ_TOKEN.');
  }
  // The token is carried only when preview needs it.
  return {
    configured: true,
    projectId,
    dataset,
    preview,
    ...(preview ? { token } : {}),
  };
}
