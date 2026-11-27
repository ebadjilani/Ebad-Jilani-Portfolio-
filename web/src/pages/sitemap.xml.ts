// Lists the one page. Empty until PUBLIC_SITE_URL gives it an address.
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const urls = site ? [`  <url><loc>${site.href}</loc></url>`] : [];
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
