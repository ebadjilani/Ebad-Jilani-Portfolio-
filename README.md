# Ebad Jilani Portfolio

Personal portfolio website, replacing the current Carrd page.

## Status

Phase 1 (project initialisation) is set up. The website and the content studio
are empty workspace packages; Astro arrives in Phase 2 and Sanity in Phase 4.
There is nothing to build or run yet.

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

## Layout

| Path | Contents |
| --- | --- |
| `web/` | Website |
| `studio/` | Content studio |
| `docs/decisions/` | Architecture and project decisions |
| `docs/open-questions.md` | Facts and choices still needed |

## Working rules

- Work one phase at a time and review before moving on.
- Add no dependency outside the approved list without approval.
- Publish no professional claim until it is confirmed.
- Keep secrets in `.env` files, which Git ignores.
- Record significant decisions in `docs/decisions/`.
