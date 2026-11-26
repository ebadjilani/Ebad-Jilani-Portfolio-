# Ebad Jilani Portfolio

Personal portfolio website, replacing the current Carrd page.

## Status

Phases 1 to 3, 4A to 4C, 5 and 6 are set up: the design system, Sanity Studio
schemas, a content layer, shared layouts and the homepage. No Sanity project is
connected (Phase 4D), so the Studio cannot be opened and the public homepage
still shows a placeholder.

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

## Working rules

- Work one phase at a time and review before moving on.
- Add no dependency outside the approved list without approval.
- Publish no professional claim until it is confirmed.
- Keep secrets in `.env` files, which Git ignores.
- Record significant decisions in `docs/decisions/`.
