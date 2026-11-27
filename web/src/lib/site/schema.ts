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
