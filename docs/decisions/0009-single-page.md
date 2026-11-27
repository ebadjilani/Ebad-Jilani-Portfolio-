# 0009: One light landing page

- Date: 2026-11-27
- Status: Implemented on `feature/landing-page`, awaiting review
- Replaces: the pages, colours, graphics and motion in decision 0008

## Reason

The site owner rejected the dark design as looking machine-made and asked for one
landing page.

## Design

- White and off-white with near-black text, one blue accent and a dark contact
  band. Tokens are in `web/src/styles/tokens.css`.
- Inter only. Newsreader is removed.
- No decorative graphics, scroll animation or page scripts. GSAP is removed.

## Structure

- `/` holds everything: introduction with portrait, all six projects, what I do,
  about and contact. Only `404.html` is added.
- Header links jump to sections, so there is no mobile menu.
- Project cards link to the live websites. Case study pages are gone.
- Experience and testimonials appear when confirmed content exists. Articles are
  not shown.
- The development-only review pages and their build guard are removed. The read
  token guard stays.

## Kept

The content layer, publishing rules, Sanity schemas, approved project list,
search settings and indexing switch are unchanged. Story and article content can
still be stored, but this page does not show it. The earlier design remains in
Git history.
