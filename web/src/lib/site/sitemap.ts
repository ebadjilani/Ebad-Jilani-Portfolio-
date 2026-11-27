// The addresses search engines may visit. Pure.

export function sitemapPaths(
  content: { projects: { slug: string }[]; posts?: { slug: string }[] },
  routes: readonly string[],
): string[] {
  return [
    ...routes,
    ...(routes.includes('/work')
      ? content.projects.map(({ slug }) => `/work/${slug}`)
      : []),
    ...(routes.includes('/blog')
      ? (content.posts ?? []).map(({ slug }) => `/blog/${slug}`)
      : []),
  ];
}
