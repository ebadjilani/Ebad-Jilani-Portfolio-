# 0001: Project baseline

- Date: 2026-11-27
- Status: Accepted, as the approved foundation brief

Acceptance covers design and technical direction. It does not confirm any
professional fact. Those are tracked in `../open-questions.md` and must be
confirmed before they appear on the site.

## Product

- Positioning: WordPress & Full-Stack Web Developer (wording to be confirmed)
- Headline: "I design and build for the web."
- Primary objective: start relevant client conversations
- Secondary: support job opportunities, show contribution, explain decisions
- Voice: clear, calm, first-person, specific

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Astro 7, static output, one on-demand contact endpoint |
| Language | TypeScript 6.x (`@astrojs/check` does not accept 7) |
| Interactivity | Vue 3, contact form only, hydrated when visible |
| Styling | Tailwind CSS 4 |
| Motion | GSAP and ScrollTrigger, loaded only where used; CSS page transitions |
| Smooth scrolling | None (no Lenis) |
| CMS | Sanity, Studio hosted separately |
| CMS client | `@sanity/client`, `@sanity/image-url`, `astro-portabletext`, `groq` |
| Hosting and code | Vercel and GitHub (hosting plan open) |
| Email | Resend |
| Quality | Prettier, ESLint, Playwright, axe, Lighthouse CI, `vue-tsc` |

The website does not use `@sanity/astro` or React at launch.
Exact versions are checked again when each package is installed.

## Architecture

- Content is fetched at build time through one content layer.
- Pages compose; sections receive typed props.
- Invalid required content fails the build; empty optional sections are hidden.
- Publishing in Sanity calls a Vercel deploy hook.
- Drafts are previewed locally at first.
- Datasets are public: store nothing confidential, including images.

Target folders, created in their own phases:

```text
web/src/{pages,layouts,components,lib,animations,styles,assets}
web/src/components/{ui,sections,content,navigation,seo,islands}
web/src/lib/{sanity,content,contact}
web/{public,tests}
studio/schemaTypes/{documents,objects}
```

## Content model

- Types: site settings, home page, about page, project, experience, skill,
  service, testimonial; blog article after launch.
- A project publishes only when role and permission are both confirmed.
- Case studies use a fixed frame plus flexible story blocks. Challenge,
  solution and result are block types.
- A result needs a stated basis and confirmation.
- `project.featured` and `project.order` alone control homepage selection.

## Sitemap

- Launch: `/`, `/work`, `/work/[slug]`, `/about` (with `#approach` and
  `#experience`), `/contact`, `/contact/sent`, `/privacy`, `/404`
- Later: `/blog`, `/blog/[slug]`
- Header: Work, About, Experience, Get in touch
- Homepage: hero, selected work, services, approach, about and experience,
  testimonials (hidden until real), writing (hidden), contact, footer
- Hero action: "See selected work". The headline is not animated.

## Design system: "The Record"

Editorial minimal. Light theme with dark media bands in case studies.

| Token | Value |
| --- | --- |
| Paper | `#F5F3EE` |
| Ink | `#141412` |
| Muted | `#5C5A54` |
| Accent | `#0F5C46` |
| Rule (decorative) | `#D6D2C8` |
| Control border | `#7F7C74` |
| Error | `#A3261B` |
| Band | `#0A100E` |
| Band text | `#EEF2EF` |
| Band muted | `#9DA8A2` |
| Band accent | `#7CE0B0` |

- Fonts: Inter; IBM Plex Mono for technical data. Helvetica Now only if a web
  licence is obtained.
- Sizes (px): display 40-96, page title 36-64, section 28-40, card 22-28,
  body 17-18, small 15
- Line height: 1.0-1.15 headings, 1.6 body; measure 65-75 characters
- Spacing (px): 4, 8, 16, 24, 32, 48, 64, 96, 128
- Grid: 4 columns below 640 px, 6 to 1023 px, 12 from 1024 px
- Container 1280 px maximum; gutters 16, 24, 32 px; corners 2 px
- No card shadows or glass effects
- Motion: 200 ms interface, 400-500 ms reveals, one easing family; content
  readable without motion or scripts; reduced motion respected
- One transition: a project cover carries into its case study

## Quality targets

- WCAG 2.2 AA
- LCP at most 2.5 s, INP at most 200 ms, CLS at most 0.1
- Homepage JavaScript under 100 KB compressed
