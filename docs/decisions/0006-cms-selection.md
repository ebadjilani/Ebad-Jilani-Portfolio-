# 0006: CMS selection and content architecture

- Date: 2026-11-27
- Status: Accepted
- Amends: the content model and dependency plan in 0001

## Decision

Use Sanity, with the Studio in `studio/` and content fetched by the website at
build time.

## Options

Pricing as checked on 2026-11-27. Check again before relying on it.

| CMS | Strength | Reason not chosen |
| --- | --- | --- |
| Sanity | Structured content, schemas in code, generated types, hosted | Chosen |
| Storyblok | On-page visual editing, strong Astro support | Free plan described as for testing and personal projects |
| Contentful | Mature hosted platform | Large step from free to first paid plan |
| Directus | Flexible, self-hostable | Needs paid hosting or infrastructure to maintain |

## Trade-offs accepted

- Free datasets are public. Published documents and uploaded files are readable
  by anyone.
- The Studio adds many dependencies.
- On-page visual editing would need server rendering.
- Whether the free plan covers this site is **not confirmed**.

## Account and connection

- The site owner owns the Sanity account and authorises every external
  connection.
- Phases 4A to 4C are built offline, with no account or project.
- Phase 4D does not start until the owner confirms the account and pricing plan.

## Amendments to 0001

- Services are a list inside the home page, not a separate document type.
- Navigation stays in code.
- Working principles are stored once, on the about page.
- The blog schema, including code blocks, is implemented in Phase 9.
- `astro-portabletext` is installed in Phase 7, when rich text is rendered.
- `@types/node` is added for type checking tests.
- A client name or result that is not approved blocks publishing. Hiding it
  would not be enough in a public dataset.
- Tests use Node's built-in test runner.
