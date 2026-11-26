# 0003: Static output without an adapter

- Date: 2026-11-27
- Status: Accepted
- Amends: the framework and hosting plan in 0001, regarding when the Vercel
  adapter is added

## Decision

Astro builds with `output: 'static'` and no adapter. Vercel can host the static
output directly.

`@astrojs/vercel` is not installed until a route needs to run on the server.

## Keeping server rendering possible

- Pages do not depend on request-time data (headers, cookies, query strings).
- When a route needs a server: get approval, add `@astrojs/vercel`, and mark
  only that route with `export const prerender = false`.

## Open point

The contact endpoint planned for Phase 10 needs a server. Before that phase,
choose between adding the adapter and using an external form service.

## Also deferred

Vue, GSAP and ScrollTrigger, CMS packages, email and testing tools are added in
the phases that use them. Lenis stays excluded unless a design need justifies it.
