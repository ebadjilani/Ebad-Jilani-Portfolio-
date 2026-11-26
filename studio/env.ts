// Not secrets. Placeholders let the schema tools run before a Sanity project
// exists. The Studio itself needs real values (Phase 4D).
export const projectId =
  process.env['SANITY_STUDIO_PROJECT_ID'] || 'placeholder';

export const dataset = process.env['SANITY_STUDIO_DATASET'] || 'development';
