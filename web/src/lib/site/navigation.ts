// Decides where links lead, so nothing points at a page or section that does
// not exist yet. Pure, so it can be tested.

export interface NavItem {
  label: string;
  href: string;
}

export interface LinkContext {
  /** Address of the homepage being rendered. */
  homePath: string;
  /** Section ids present on that homepage. */
  sections: ReadonlySet<string>;
  /** Pages that have been built. */
  routes?: readonly string[];
}

/** Add a route here when its page is built. */
export const builtRoutes: readonly string[] = ['/'];

/** Homepage sections that stand in for pages not yet built. */
const standIns: Record<string, string> = {
  '/work': 'work',
  '/about': 'about',
  '/about#experience': 'experience',
  '/contact': 'contact',
};

/** The usable address for a link, or undefined if it would lead nowhere. */
export function resolveHref(
  href: string,
  { homePath, sections, routes = builtRoutes }: LinkContext,
): string | undefined {
  // External, mail and telephone links are validated with the content.
  if (!href.startsWith('/')) return href;

  const path = href.split('#')[0] ?? href;
  if (path === '/') {
    const section = href.split('#')[1];
    if (!section) return homePath;
    return sections.has(section) ? `${homePath}#${section}` : undefined;
  }
  if (routes.includes(path)) return href;

  const section = standIns[href];
  return section && sections.has(section)
    ? `${homePath}#${section}`
    : undefined;
}

const mainItems: NavItem[] = [
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Experience', href: '/about#experience' },
];

export function resolveNavigation(context: LinkContext): NavItem[] {
  return mainItems.flatMap(({ label, href }) => {
    const resolved = resolveHref(href, context);
    return resolved ? [{ label, href: resolved }] : [];
  });
}

/** A project's own page, once project pages exist. */
export function projectHref(
  slug: string,
  routes: readonly string[] = builtRoutes,
): string | undefined {
  return routes.includes('/work') ? `/work/${slug}` : undefined;
}
