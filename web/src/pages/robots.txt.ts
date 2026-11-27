// Crawling is allowed only once indexing is switched on for launch.
import type { APIRoute } from 'astro';
import { PUBLIC_ALLOW_INDEXING } from 'astro:env/server';

export const GET: APIRoute = ({ site }) => {
  const lines = PUBLIC_ALLOW_INDEXING
    ? [
        'User-agent: *',
        'Allow: /',
        ...(site ? [`Sitemap: ${new URL('/sitemap.xml', site).href}`] : []),
      ]
    : ['User-agent: *', 'Disallow: /'];
  return new Response(`${lines.join('\n')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
