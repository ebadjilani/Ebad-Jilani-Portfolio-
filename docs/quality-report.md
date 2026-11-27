# Quality report

Local results for the production build on 2026-11-27, served by `pnpm preview`.
They are lab results from one Windows machine, not field data.

## Checks

| Command | Result |
| --- | --- |
| `pnpm check` | No errors, warnings or hints |
| `pnpm lint` | Passed with no warnings allowed |
| `pnpm format:check` | Passed |
| `pnpm test` | 64 website and 16 Studio tests passed |
| `pnpm build` | Passed: 11 pages with `404.html`, plus `robots.txt` and `sitemap.xml` |

## Build safeguards

Each case was tried with a temporary file and the build failed as intended: a
page in `src/pages/dev`, an import of sample data, an import of a development
component, and a read token in the output. A rejected import leaves only copied
font files in `web/dist/`.

## Responsive and accessibility

A script drove headless Edge over the 10 public pages and the missing-page view.

| Check | Result |
| --- | --- |
| Layout and overflow at 320, 360, 390, 430, 768, 1024, 1280, 1440, 1920 | No failures |
| axe-core at 390 and 1440 | No violations in 22 runs |
| Text contrast, worst case measured by script | Lowest 4.53:1. axe could not judge contrast over gradients |
| Console messages | None |
| Internal links | 20 checked. The only 404 is the skip link on the missing-page test |
| Mobile menu | Focus moves in and stays, Escape closes, focus returns, 44px targets |
| Keyboard | 39 stops, each with a visible focus ring |
| Reduced motion | Scroll script not downloaded, nothing hidden or animating |
| Without scripts | Content and navigation links visible |
| 200% zoom and forced colours | No overflow; content visible |

Not tested: screen readers, physical devices, Safari, Firefox and Chrome. The
external project and LinkedIn links were not clicked by the script; the six
project sites returned pages when checked separately, and LinkedIn blocks
automated requests.

## Performance

Median of three cold loads. Mobile uses a 4x slower processor, 150ms latency and
1.6Mbps. Total blocking time is estimated from long tasks. Lighthouse was not
run.

| Page (mobile) | FCP | LCP | CLS | Blocking | First load |
| --- | --- | --- | --- | --- | --- |
| `/` | 1.20s | 1.20s | 0.001 | about 90–120ms | 407KB |
| `/work` | 1.30s | 1.31s | 0.000 | 140ms | 434KB |
| `/work/accelerec` | 1.18s | 1.20s | 0.000 | 55ms | 323KB |
| `/about` | 1.21s | 1.56s | 0.000 | 133ms | 254KB |
| `/contact` | 1.04s | 1.04s | 0.000 | 54ms | 234KB |

`/` was measured after the animation setup was batched; it measured 220–430ms
before. The other pages were measured just before that last change.

On desktop (40ms, 10Mbps) every page painted in about 0.4s with no blocking time.

| Asset | Size, gzipped |
| --- | --- |
| HTML per page | 3–9KB |
| CSS | 8KB |
| Startup script | 1.3KB |
| GSAP and ScrollTrigger, only when motion is used | 45KB |
| Fonts | 177KB (Newsreader 129KB, Inter 47KB) |

Possible later saving: subset the Newsreader variable font.
