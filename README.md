# Ebad Jilani Portfolio

Personal portfolio website, replacing the current Carrd page.

## Status

The dark portfolio is complete on `feature/dark-portfolio` and awaits review. It
is not merged, pushed or deployed. Content comes from this repository because no
Sanity project is connected. Search engines are refused until launch. Facts still
needing confirmation are in [docs/open-questions.md](docs/open-questions.md).

## Requirements

| Tool | Version |
| --- | --- |
| Node.js | 24.16.0 or a later 24.x release |
| pnpm | 12.23.0 or a later 12.x release |
| Git | any current release |

Install pnpm for your user account:

```powershell
npm install -g pnpm@12.23.0
```

## Setup

Run from the repository root:

```powershell
pnpm install --frozen-lockfile
```

## Commands

Run from the repository root.

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Local server at http://localhost:4321 |
| `pnpm check` | Astro and TypeScript checks, website and Studio |
| `pnpm lint` | ESLint, failing on warnings |
| `pnpm format` | Format website and Studio files |
| `pnpm format:check` | Verify formatting |
| `pnpm test` | Tests for content rules and the content layer, offline |
| `pnpm typegen` | Regenerate the schema and query types, offline |
| `pnpm build` | Static production build in `web/dist/` |
| `pnpm preview` | Serve the production build locally |

Commit the files `pnpm typegen` changes. CI runs the checks, tests and build
once the repository has a GitHub remote.

## Pages and content

| Page | Shown when |
| --- | --- |
| `/`, `/work`, `/work/[slug]`, `/about`, `/contact` | Now |
| `/experience` | Confirmed experience exists |
| `/blog`, `/blog/[slug]` | An article exists |

Local content is in `web/src/lib/content/local/data.ts` and project captures in
`web/src/assets/projects/`. Only the six slugs in
`web/src/lib/site/inventory.ts` can be published.

## Environment variables

Copy the names from `.env.example` into `web/.env`. All are optional locally.

| Variable | Effect |
| --- | --- |
| `PUBLIC_SITE_URL` | Adds canonical addresses, sharing images and the sitemap |
| `PUBLIC_ALLOW_INDEXING` | `true` lets search engines in |
| `PUBLIC_SANITY_PROJECT_ID`, `PUBLIC_SANITY_DATASET` | Switch to CMS content |

The Sanity tools collect usage data unless opted out. To opt out for the current
terminal:

```powershell
$env:DO_NOT_TRACK = '1'
```

## Design review pages

Available only from `pnpm dev`. Production builds do not contain them.

| Page | Address |
| --- | --- |
| Style guide | http://localhost:4321/dev/styleguide |
| Hero mock-up | http://localhost:4321/dev/hero |
| Homepage with sample content | http://localhost:4321/dev/home |
| Homepage with little content | http://localhost:4321/dev/home-minimal |
| Case study with every block | http://localhost:4321/dev/case-study |
| Article | http://localhost:4321/dev/article |
| Experience | http://localhost:4321/dev/experience |

Restart the development server after adding a development page.

## Layout

| Path | Contents |
| --- | --- |
| `web/` | Website |
| `studio/` | Content studio |
| `docs/decisions/` | Architecture and project decisions |
| `docs/cms-architecture.md` | How content reaches the website |
| `docs/content-models.md` | Content types and publishing rules |
| `docs/content-inventory.md` | Public observations about existing projects |
| `docs/open-questions.md` | Facts and choices still needed |
| `docs/deployment.md` | Vercel steps, not yet run |
| `docs/quality-report.md` | Latest check results and measurements |

## Working rules

- Work one phase at a time and review before moving on.
- Add no dependency outside the approved list without approval.
- Publish no professional claim until it is confirmed.
- Keep secrets in `.env` files, which Git ignores.
- Record significant decisions in `docs/decisions/`.
