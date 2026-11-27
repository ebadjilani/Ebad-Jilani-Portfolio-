// Production checks for CMS settings and secrets. See docs/cms-architecture.md.
import { existsSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { join, relative } from 'node:path';
import process from 'node:process';
import { fileURLToPath, URL } from 'node:url';
import { parseEnv } from 'node:util';
import { readSanityConfig } from '../src/lib/sanity/config.ts';

/**
 * The same files the build reads, with real environment variables winning.
 * @param {URL} root
 * @param {string} mode
 */
function environment(root, mode) {
  const names = ['.env', '.env.local', `.env.${mode}`, `.env.${mode}.local`];
  const files = names.map((name) => {
    const path = fileURLToPath(new URL(name, root));
    return existsSync(path) ? parseEnv(readFileSync(path, 'utf8')) : {};
  });
  return Object.assign({}, ...files, process.env);
}

/**
 * @param {string} directory
 * @returns {string[]}
 */
function listFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? listFiles(path) : [path];
  });
}

/** @returns {import('astro').AstroIntegration} */
export function contentGuard() {
  /** @type {string | undefined} */
  let token;

  return {
    name: 'content-guard',
    hooks: {
      'astro:config:setup': ({ command, config, logger }) => {
        if (command !== 'build' && command !== 'dev') return;

        const isBuild = command === 'build';
        const env = environment(
          config.root,
          isBuild ? 'production' : 'development',
        );
        token = env['SANITY_API_READ_TOKEN']?.trim() || undefined;

        const sanity = readSanityConfig(
          {
            projectId: env['PUBLIC_SANITY_PROJECT_ID'],
            dataset: env['PUBLIC_SANITY_DATASET'],
            token,
            preview: env['SANITY_PREVIEW']?.trim() === 'true',
          },
          { isBuild },
        );
        if (!sanity.configured) {
          logger.info(
            'No CMS is configured. Using the content in this repository.',
          );
        }
      },

      'astro:build:done': ({ dir }) => {
        if (!token) return;
        const output = fileURLToPath(dir);
        const leaks = listFiles(output).filter((path) =>
          readFileSync(path).includes(/** @type {string} */ (token)),
        );
        if (leaks.length > 0) {
          rmSync(output, { recursive: true, force: true });
          // Name the files only. Never print the token.
          throw new Error(
            `Build guard failed: the read token appears in ${leaks
              .map((path) => relative(output, path))
              .join(', ')}`,
          );
        }
      },
    },
  };
}
