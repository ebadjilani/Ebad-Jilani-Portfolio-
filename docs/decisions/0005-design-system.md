# 0005: Design system and development-only pages

- Date: 2026-11-27
- Status: Accepted; visually approved on 2026-11-27
- Amends: fonts and token values in 0001, and the Phase 3 question in 0004

## Direction

"The Record": editorial, typography-led, with a narrow margin column for facts
and notes. No gradients, glass effects or decorative shapes.

## Fonts

| Role | Family | Package | Licence |
| --- | --- | --- | --- |
| Headings | Newsreader (optical size) | `@fontsource-variable/newsreader` 5.3.0 | OFL 1.1 |
| Body and interface | Inter | `@fontsource-variable/inter` 5.3.0 | OFL 1.1 |
| Technical data | Device monospace | none | n/a |

- Latin subset, no italic files yet.
- Self-hosted and preloaded through Astro's font support.
- IBM Plex Mono is dropped.
- Helvetica Now Display is not used. To adopt a licensed font later, change the
  `--font-display` token.

## Tokens

`web/src/styles/tokens.css` is the source of truth. Default Tailwind colours,
text sizes, breakpoints, radii and shadows are removed.

Two dark-band values were added to the proposal: `band-accent-hover`
(`#9DE8C6`) and `band-accent-active` (`#62CB9A`).

Components read `--tone-*` variables, set by `tone-paper`, `tone-surface` and
`tone-band`.

## Components

`web/src/components/ui/`: Button, TextLink, Tag, Field, Container, Grid,
Section, Rule, MarginNote.

- `Field` is for paper and surface tones only.
- Components keep their own styles. Those styles override utility classes for
  the same property.
- Astro removes line breaks between inline expressions. Write `{' '}` where a
  space is needed.

## Development-only pages

`/dev/styleguide` and `/dev/hero` live in `web/dev/`.

1. They are outside `src/pages`.
2. `integrations/dev-only-routes.mjs` registers them only for `astro dev`.
3. ESLint blocks imports from `dev/` in `src/`.
4. Production CSS scans `src/` only.
5. The build fails, and deletes its output, if the output has a `dev` path or
   the marker in `dev/marker.mjs`, or if `src/pages/dev` exists.

Never run the development server publicly. Include the marker on any new
development page by using `DevLayout`.

## Not included

Working navigation, homepage, project cards with real content, CMS, GSAP, Vue
and dark mode.
