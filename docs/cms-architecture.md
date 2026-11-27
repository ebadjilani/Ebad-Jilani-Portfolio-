# CMS architecture

See [decision 0006](decisions/0006-cms-selection.md). Field details are in
[content-models.md](content-models.md).

## Data flow

```text
Studio -> Sanity -> queries -> validation -> site types -> static pages
                    (build time only; the browser never calls Sanity)
```

## Responsibilities

| Location | Responsibility |
| --- | --- |
| `studio/schemaTypes/` | Content schemas and publishing rules |
| `studio/schema.json` | Extracted schema, generated |
| `web/src/lib/sanity/` | Configuration, client, queries, image URLs, generated types |
| `web/src/lib/content/` | Validation, mapping, site types and getters |
| `web/integrations/content-guard.mjs` | Production build safety checks |

Pages use only the getters in `web/src/lib/content/`.

The website imports the publishing rules for links, addresses and dates from
`studio/schemaTypes/validation/rules.ts`, so both sides apply one definition.
A website build therefore needs the whole repository.

## Configuration

| Variable | Used by | Secret |
| --- | --- | --- |
| `PUBLIC_SANITY_PROJECT_ID`, `PUBLIC_SANITY_DATASET` | Website | No |
| `SANITY_STUDIO_PROJECT_ID`, `SANITY_STUDIO_DATASET` | Studio | No |
| `SANITY_API_READ_TOKEN` | Local preview only, viewer permission | **Yes** |
| `SANITY_PREVIEW` | Local development only | No |

Values go in `web/.env` and `studio/.env`, which Git ignores.

## Behaviour

| Situation | Result |
| --- | --- |
| No project ID and no dataset | Build uses the local content in `web/src/lib/content/local/` |
| Only one of them | Build fails |
| `SANITY_PREVIEW=true` during a build | Build fails |
| The read token appears in the output | Build fails and the output is deleted |
| Required content is invalid | The getter throws, naming the document and field |
| Optional content is empty | The value is omitted |
| Sanity cannot be reached | The client retries briefly, then the build fails |

Both sources pass the same validation, and both accept only the approved project
slugs. To move to Sanity, enter the local content in the Studio first: configuring
Sanity replaces local content completely.

## Types and validation

1. `pnpm typegen` extracts the schema and generates query types, offline.
2. Generated files are committed. CI regenerates them and fails on differences.
3. Results are validated with `astro/zod`, then mapped to the site's own types.

Studio rules do not check content written through the API, so the website
validates again.

## Images

Local images use `local:` identifiers and are processed by Astro. For CMS content,
image URLs come from Sanity's image service, with responsive widths, crop and
hotspot. Dimensions and a blurred placeholder come from asset metadata.

## Draft preview (Phase 4E)

Local only: `pnpm dev` with `SANITY_PREVIEW=true` and a viewer token.
Production builds always use published content.

## Updates and rebuilds

Builds are manual for now. In Phase 16 a Sanity webhook calls a Vercel deploy
hook after publishing, unpublishing or deleting. A failed build leaves the
previous deployment in place.

## Security

- Treat everything published or uploaded as public. Images in drafts can be
  reached by anyone with the address.
- Store no contracts, private notes, credentials or testimonial contact details.
- Never give a secret a `PUBLIC_` name.
- Allow only `https`, `mailto`, `tel` and site-relative links.
- Use two-factor authentication and limit allowed origins.

## Recovery

Export the dataset before schema changes and periodically. The export and restore
steps are written and tested in Phase 4E.
