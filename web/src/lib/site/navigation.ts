// Decides where links lead, so nothing points at a page or section that does
// not exist. Pure, so it can be tested.

export interface NavItem {
  label: string;
  href: string;
}

export interface LinkContext {
  /** Address of the homepage being rendered. */
  homePath: string;
  /** Section ids present on that homepage. */
  sections: ReadonlySet<string>;
  /** Pages that exist in this build. */
  routes: readonly string[];
}

/** Which optional pages have content. */
export interface Availability {
  site: boolean;
  work: boolean;
  experience: boolean;
  writing: boolean;
}

/** The pages this build generates. */
export function siteRoutes({
  site,
  work,
  experience,
  writing,
}: Availability): string[] {
  return [
    '/',
    ...(site ? ['/about', '/contact'] : []),
    ...(site && work ? ['/work'] : []),
    ...(site && experience ? ['/experience'] : []),
    ...(site && writing ? ['/blog'] : []),
  ];
}

/** Homepage sections that stand in for pages a build does not have. */
const standIns: Record<string, string> = {
  '/work': 'work',
  '/about': 'about',
  '/experience': 'experience',
  '/blog': 'writing',
  '/contact': 'contact',
};

/** The usable address for a link, or undefined if it would lead nowhere. */
export function resolveHref(
  href: string,
  { homePath, sections, routes }: LinkContext,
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
  { label: 'Experience', href: '/experience' },
  { label: 'Writing', href: '/blog' },
];

export function resolveNavigation(context: LinkContext): NavItem[] {
  return mainItems.flatMap(({ label, href }) => {
    const resolved = resolveHref(href, context);
    return resolved ? [{ label, href: resolved }] : [];
  });
}

/** A project's own page, when project pages exist. */
export function projectHref(
  slug: string,
  routes: readonly string[],
): string | undefined {
  return routes.includes('/work') ? `/work/${slug}` : undefined;
}

/** Marks a link current on its page and the pages beneath it. */
export function isCurrent(href: string, pathname: string): boolean {
  if (href.includes('#')) return false;
  const trim = (value: string) => value.replace(/(.)\/$/, '$1');
  const target = trim(href);
  const current = trim(pathname);
  return (
    current === target || (target !== '/' && current.startsWith(`${target}/`))
  );
}
