# 0013: Case studies, Work and About pages

Status: Built on `feature/case-studies`. Awaiting approval to merge into `main`.
Replaces the single-page structure in decision 0009.

## Pages

| Address | Contents |
| --- | --- |
| `/` | Hero, stacked projects, word bands, about, expertise, fields, philosophy |
| `/work` | Every project |
| `/work/<slug>` | One case study for each of the six approved projects |
| `/about` | Biography, expertise, philosophy, fields |

Every page ends with the contact section and footer.

## Decisions

- Live project websites are not linked. Project cards lead to case studies.
- Each case study shows the project's whole public home page in a browser frame
  that scrolls with the visitor, and can be scrolled by hand without animation.
- Case studies use only published content. No role, result or technology is added
  where none is confirmed.
- Home page sections other than the hero and projects were redesigned.
- Pages cross-fade with CSS view transitions where the browser supports them.

## Home page captures

Captured from the public websites on 2026-12-01, up to the first 6400 pixels at
1440 pixels wide. The Accelerec capture is assembled from two captures: an open
navigation menu, a client logo strip, a section heading and a band of counters
that had not animated were cut out.
