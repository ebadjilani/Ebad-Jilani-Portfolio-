// Development-only pages. See docs/decisions/0005.
// Routes are registered only for `astro dev`, and the build is checked for leaks.
import { existsSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath, URL } from 'node:url';
import { DEV_ONLY_MARKER } from '../dev/marker.mjs';

const routes = [
  { pattern: '/dev/styleguide', entrypoint: './dev/pages/styleguide.astro' },
  { pattern: '/dev/hero', entrypoint: './dev/pages/hero.astro' },
  { pattern: '/dev/home', entrypoint: './dev/pages/home.astro' },
  { pattern: '/dev/case-study', entrypoint: './dev/pages/case-study.astro' },
  { pattern: '/dev/article', entrypoint: './dev/pages/article.astro' },
  { pattern: '/dev/experience', entrypoint: './dev/pages/experience.astro' },
  {
    pattern: '/dev/home-minimal',
    entrypoint: './dev/pages/home-minimal.astro',
  },
];

/**
 * @param {string} directory
 * @returns {{ path: string, isFile: boolean }[]}
 */
function listEntries(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    const item = { path, isFile: !entry.isDirectory() };
    return item.isFile ? [item] : [item, ...listEntries(path)];
  });
}

/**
 * Fails a production build that imports anything at all from dev/.
 * @param {URL} root
 */
function forbidDevModules(root) {
  const normalise = (/** @type {string} */ path) =>
    path.replaceAll('\\', '/').toLowerCase();
  const forbidden = normalise(fileURLToPath(new URL('dev/', root)));

  return {
    name: 'forbid-dev-modules',
    /** @param {string} id */
    load(id) {
      if (normalise(id.split('?')[0] ?? id).startsWith(forbidden)) {
        throw new Error(
          `Build guard failed: production code imports a development file: ${id}`,
        );
      }
      return null;
    },
  };
}

/** @returns {import('astro').AstroIntegration} */
export function devOnlyRoutes() {
  /** @type {URL} */
  let sourceDirectory;

  return {
    name: 'dev-only-routes',
    hooks: {
      'astro:config:setup': ({
        command,
        config,
        injectRoute,
        updateConfig,
      }) => {
        if (command === 'build') {
          updateConfig({ vite: { plugins: [forbidDevModules(config.root)] } });
        }
        // build, preview and sync stop here.
        if (command !== 'dev') return;
        for (const route of routes) injectRoute(route);
      },

      'astro:config:done': ({ config }) => {
        sourceDirectory = config.srcDir;
      },

      'astro:build:done': ({ dir }) => {
        const output = fileURLToPath(dir);
        const problems = [];

        const forbidden = fileURLToPath(new URL('pages/dev', sourceDirectory));
        if (existsSync(forbidden)) {
          problems.push('src/pages/dev exists. Keep these pages in dev/.');
        }

        for (const { path, isFile } of listEntries(output)) {
          const name = relative(output, path);
          const segments = name.toLowerCase().split(sep);
          if (segments.some((part) => part === 'dev' || part === 'dev.html')) {
            problems.push(`Development path in output: ${name}`);
          } else if (isFile && readFileSync(path).includes(DEV_ONLY_MARKER)) {
            problems.push(`Development content in output: ${name}`);
          }
        }

        if (problems.length > 0) {
          // Remove the output so it cannot be previewed or deployed.
          rmSync(output, { recursive: true, force: true });
          throw new Error(`Build guard failed:\n${problems.join('\n')}`);
        }
      },
    },
  };
}
