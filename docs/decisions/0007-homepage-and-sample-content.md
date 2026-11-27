# 0007: Shared layouts, homepage and sample content

- Date: 2026-11-27
- Status: Accepted; parts amended by decision 0008
- Amends: the Phase 5 scope in the roadmap

## Layouts and navigation

- `layouts/Base.astro` is the document shell for every page.
- `lib/site/navigation.ts` decides where links lead. Until a page is built, its
  link points to the matching homepage section, or is left out. Add each new page
  to `builtRoutes`.
- The mobile menu is a native modal dialog with a small inline script. No Vue.
- Without scripts, all header links stay visible and the header is not pinned on
  narrow screens.
- Project cards link only when project pages exist.

## Homepage

- `lib/site/home.ts` selects published content. It invents nothing.
- Production shows the placeholder until there are site settings, a home page
  headline and at least one featured project.
- Empty sections are omitted, along with links to them.
- The contact invitation always shows, headed by the contact call-to-action
  label. The contact form arrives in Phase 10.
- Pages stay `noindex` until launch.

## Sample content

- `/dev/home` and `/dev/home-minimal` render the same components as production
  with sample data from `web/dev/fixtures/`.
- The sample site description carries the development marker, so the build fails
  if a production page renders the sample content.
- A production page importing only part of the sample data is caught by the lint
  rule, not by the build.

## Deferred

Rich text rendering to Phase 7. Animation beyond hover and focus states to Phase
11. Writing section to Phase 9.
