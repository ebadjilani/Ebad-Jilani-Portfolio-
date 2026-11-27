# 0008: Dark portfolio, local content and motion

- Date: 2026-11-27
- Status: Implemented on `feature/dark-portfolio`, awaiting review
- Amends: decisions 0005 and 0007

## Colour and graphics

- One dark theme replaces the cream palette. Tokens are in
  `web/src/styles/tokens.css`.
- `--color-subtle` is `#89948c`. The suggested `#737d76` missed 4.5:1 contrast
  on raised surfaces.
- Newsreader and Inter stay.
- Graphics are original SVG and CSS: orbits, a technical grid, grain, radial
  light and a pointer glow. They are decorative and hidden from assistive
  technology.

## Content without a CMS

- Until a Sanity project is configured, `web/src/lib/content/local/` answers the
  same queries. It passes the same validation and mapping as CMS content.
- Configuring Sanity replaces local content completely. Nothing is merged.
- `lib/site/inventory.ts` lists the six approved projects. Content for any other
  slug fails the build, from either source.
- Unknown facts are omitted. Experience, skills, testimonials and articles are
  empty, so their sections and pages are not generated.

## Roles

- `myRole` is optional. A role is accepted only with `roleConfirmed`.
- A case study without a role says that details of the contribution are not yet
  published.

## Pages

- `/`, `/work`, `/work/[slug]`, `/about` and `/contact` are generated.
  `/experience`, `/blog` and `/blog/[slug]` appear once they have content.
- Contact is direct links only. A form needs an authorised backend.
- The blog schema, deferred earlier, is added as `blogArticle`.

## Motion

- The first-screen entrance, including the headline, is CSS. It runs without
  scripts. Content is readable if it never runs.
- GSAP and ScrollTrigger handle scroll reveals, parallax and the progress bar.
  They load after the page has, only where motion is welcome.
- Only content below the screen is hidden before a reveal.
- Page transitions use CSS view transitions where the browser supports them.
- No Vue, smooth-scrolling library or client router.

## Safeguards

- Development routes exist only in `astro dev`.
- A build fails if production code imports anything from `web/dev/`, if a
  development marker or path reaches the output, or if the Sanity read token does.
- Search engines are refused until `PUBLIC_ALLOW_INDEXING=true`.
