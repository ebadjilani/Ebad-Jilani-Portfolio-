// Header, footer and contact data shared by every page. Pure.
import type { SiteSettings } from '../content/types.ts';
import {
  resolveHref,
  resolveNavigation,
  type LinkContext,
  type NavItem,
} from './navigation.ts';

export function contactLinks(settings: SiteSettings): NavItem[] {
  const { email, bookingUrl } = settings.contact;
  return [
    ...(email ? [{ label: 'Email', href: `mailto:${email}` }] : []),
    ...(bookingUrl ? [{ label: 'Book a call', href: bookingUrl }] : []),
    ...settings.socialLinks.map(({ platform, url }) => ({
      label: platform,
      href: url,
    })),
  ];
}

export function buildChrome(settings: SiteSettings, context: LinkContext) {
  const link = (source: { label: string; href: string }) => {
    const href = resolveHref(source.href, context);
    return href ? { label: source.label, href } : undefined;
  };
  const contacts = contactLinks(settings);
  const contact = link(settings.cta.contact);
  // Links that point back at the contact section would do nothing there.
  const selfLink = `${context.homePath}#contact`;

  return {
    wordmark: { text: settings.wordmark.text, href: context.homePath },
    navigation: resolveNavigation(context),
    contact,
    contacts,
    contactSection: {
      heading: settings.cta.contact.label,
      email: settings.contact.email,
      links: [
        ...(contact && contact.href !== selfLink ? [contact] : []),
        ...contacts.filter((item) => item.href !== contact?.href),
      ],
    },
  };
}

export type Chrome = ReturnType<typeof buildChrome>;
