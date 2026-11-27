// Lists the generated pages. Empty until PUBLIC_SITE_URL gives them addresses.
import type { APIRoute } from 'astro';
import { loadSite } from '../lib/site/load.ts';
import { sitemapPaths } from '../lib/site/sitemap.ts';

export const GET: APIRoute = async ({ site }) => {
  const { content, routes } = await loadSite();
  const urls = site
    ? sitemapPaths(content, routes).map(
        (path) => `  <url><loc>${new URL(path, site).href}</loc></url>`,
      )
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
