# 0002: Workspace and tooling

- Date: 2026-11-27
- Status: Accepted

## Decisions

- One repository with a pnpm workspace: `web/` and `studio/`.
- pnpm 12.23.0, installed per user with npm and pinned in `packageManager`.
- Node.js 24.x from 24.16.0, recorded in `.node-version` and `engines`.
- `engineStrict` rejects installs on other versions.
- Default branch `main`.
- LF line endings, enforced by `.gitattributes`.

## Reasons

- Separate packages keep the Studio's React dependencies out of the website.
- Pinned versions make local, CI and hosting installs behave alike.
- `.gitattributes` overrides a machine's automatic line-ending conversion.

## Not included in this phase

Application packages, external accounts, a Git remote and deployment.
