# Quality report

> These measurements describe the previous design. The redesign in decision 0010
> has not had a full report yet.

Local results for the one-page build on 2026-11-27, served by `pnpm preview`.
They are lab results from one Windows machine, not field data.

## Checks

| Command | Result |
| --- | --- |
| `pnpm check`, `pnpm lint`, `pnpm format:check` | Passed |
| `pnpm test` | 46 website and 16 Studio tests passed |
| `pnpm build` | Passed: `/`, `404.html`, `robots.txt` and `sitemap.xml` |

## Responsive and accessibility

A script drove headless Edge over `/` and the missing-page view.

| Check | Result |
| --- | --- |
| Layout at nine widths from 320 to 1920 | No failures |
| axe-core at 390 and 1440 | No violations |
| Text contrast measured by script | Lowest 6.67:1 |
| Console messages | None |

Not tested: screen readers, physical devices, Safari, Firefox and Chrome.

## Performance

Median of three cold loads. Mobile uses a 4x slower processor, 150ms latency and
1.6Mbps. Lighthouse was not run.

| Profile | LCP | CLS | Blocking | First load |
| --- | --- | --- | --- | --- |
| Mobile | 1.44s | 0.000 | 0ms | 186KB |
| Desktop | 0.36s | 0.000 | 0ms | 201KB |

The page runs no scripts. Its only font is Inter.
