# 0004: Wordmark and typography

- Date: 2026-11-27
- Status: Accepted

## Wordmark

There is no finalised logo. The site uses a text wordmark: "Ebad Jilani".

## Typography

- Preferred direction: Helvetica Now Display.
- Its licence is not confirmed. No Helvetica Now file is added to the project,
  and no stylesheet refers to it, until a web licence covering the site's domain
  is confirmed.
- Current fallback: the visitor's system sans-serif fonts. No font file is
  downloaded or distributed.
- Fonts are configured through theme tokens in `web/src/styles/global.css`, so
  changing the family does not require editing components.

## Open for Phase 3

Whether to self-host Inter (SIL Open Font License), as proposed in 0001, in
place of the system stack. Adding its files needs approval.
