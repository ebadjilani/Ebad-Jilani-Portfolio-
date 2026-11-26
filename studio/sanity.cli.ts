import { defineCliConfig } from 'sanity/cli';
import { dataset, projectId } from './env.ts';

export default defineCliConfig({
  api: { projectId, dataset },
  typegen: {
    path: '../web/src/**/*.{ts,astro}',
    schema: './schema.json',
    generates: '../web/src/lib/sanity/types.generated.ts',
    // The output is excluded from formatting and linting.
    formatGeneratedCode: false,
  },
});
