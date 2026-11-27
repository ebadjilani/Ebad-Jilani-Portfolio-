# Deploying to Vercel

Not done. Each step needs the site owner's approval. These steps have not been
run against Vercel.

## Before deploying

1. Review the items in [open-questions.md](open-questions.md), especially roles
   and permission for each project.
2. Choose a plan. Vercel's Hobby plan is for non-commercial use; a portfolio
   that invites paid work may need Pro or another host. Check the current terms.
3. Merge `feature/dark-portfolio` into `main` after review.
4. Create a **private** GitHub repository and push to it. Review
   [content-inventory.md](content-inventory.md) before making it public.

## Project settings

Import the repository in Vercel and set:

| Setting | Value |
| --- | --- |
| Root directory | The repository root, not `web` |
| Framework preset | Other |
| Install command | `pnpm install --frozen-lockfile` |
| Build command | `pnpm build` |
| Output directory | `web/dist` |
| Node.js version | 24.x |

The website imports publishing rules from `studio/`, so the build needs the
whole repository. No adapter or server functions are used.

## Environment variables

| Variable | Production | Preview |
| --- | --- | --- |
| `PUBLIC_SITE_URL` | The final address, such as `https://your-domain`, without a trailing slash | Leave unset |
| `PUBLIC_ALLOW_INDEXING` | `true` only at launch | Leave unset |
| `ENABLE_EXPERIMENTAL_COREPACK` | `1`, so the pinned pnpm version is used | `1` |
| `ASTRO_TELEMETRY_DISABLED` | `1` | `1` |

Without `PUBLIC_SITE_URL` there are no canonical addresses, sharing images or
sitemap entries. Without `PUBLIC_ALLOW_INDEXING=true` search engines are refused.

Add the Sanity variables only after a project exists. Never add
`SANITY_API_READ_TOKEN` to a public dataset's website build, and never give a
secret a `PUBLIC_` name.

## First deployment

1. Deploy without the indexing variable.
2. If the install fails on the pnpm version, check Vercel's current support for
   pnpm 12.
3. Open `/`, `/work`, each project, `/about`, `/contact` and a missing address.
4. Confirm `/dev/styleguide` returns not found.
5. Send a test message to the published email address.
6. Attach the domain and set `PUBLIC_SITE_URL`.
7. When content is approved, set `PUBLIC_ALLOW_INDEXING=true`, redeploy, and
   check `/robots.txt` and `/sitemap.xml`.

## Rolling back

In Vercel, promote the previous deployment.
