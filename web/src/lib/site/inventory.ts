// The only projects approved for this portfolio. Content for any other address
// fails the build, whichever source it comes from.
export const approvedProjects = [
  'accelerec',
  'slumberr',
  'authorscrew',
  'torrey-trails',
  'omar-group',
  'high-standards',
] as const;

export const isApprovedProject = (slug: string) =>
  (approvedProjects as readonly string[]).includes(slug);
