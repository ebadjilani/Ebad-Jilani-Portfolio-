// Lists every page. Empty until PUBLIC_SITE_URL gives the site an address.
import type { APIRoute } from 'astro';
import { loadSite } from '../lib/site/load.ts';

export const GET: APIRoute = async ({ site }) => {
  const model = (await loadSite())?.model;
  const paths = model
    ? [
        '/',
        '/work',
        ...(model.about ? ['/about'] : []),
        ...model.projects.flatMap((project) => project.href ?? []),
      ]
    : [];
  const urls = site
    ? paths.map((path) => `  <url><loc>${new URL(path, site).href}</loc></url>`)
    : [];
  return new Response(
    [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...urls,
      '</urlset>',
      '',
    ].join('\n'),
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
