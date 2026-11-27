// Structured data. Only facts already shown on the page.
import type { SiteSettings } from '../content/types.ts';

export function personSchema(settings: SiteSettings, url?: string) {
  const sameAs = settings.socialLinks.map((link) => link.url);
  return {
    '@type': 'Person',
    name: settings.title,
    ...(settings.professionalTitle
      ? { jobTitle: settings.professionalTitle }
      : {}),
    ...(url ? { url } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function websiteSchema(settings: SiteSettings, url?: string) {
  return {
    '@type': 'WebSite',
    name: settings.title,
    description: settings.description,
    ...(url ? { url } : {}),
  };
}

/** The trail to a page. Needs a site address to be meaningful. */
export function breadcrumbSchema(
  trail: { name: string; path: string }[],
  site: URL | undefined,
) {
  if (!site) return [];
  return [
    {
      '@type': 'BreadcrumbList',
      itemListElement: trail.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: new URL(item.path, site).href,
      })),
    },
  ];
}
