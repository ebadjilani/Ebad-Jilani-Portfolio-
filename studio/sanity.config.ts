import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { dataset, projectId } from './env.ts';
import { schemaTypes, singletonTypes } from './schemaTypes/index.ts';
import { structure } from './structure.ts';

const singletonActions = ['publish', 'discardChanges', 'restore', 'unpublish'];

export default defineConfig({
  name: 'default',
  title: 'Portfolio',
  projectId,
  dataset,
  plugins: [structureTool({ structure })],
  schema: {
    types: schemaTypes,
    // No second copy of a one-off document.
    templates: (templates) =>
      templates.filter((t) => !singletonTypes.includes(t.schemaType)),
  },
  document: {
    actions: (actions, context) =>
      singletonTypes.includes(context.schemaType)
        ? actions.filter((a) => singletonActions.includes(a.action ?? ''))
        : actions,
  },
});
