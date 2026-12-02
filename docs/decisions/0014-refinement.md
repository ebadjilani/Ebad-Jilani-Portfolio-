# 0014: Typing headline, equal cards and technology orbit

Status: Built on `feature/refinement`. Pushed for review; not merged.

## Decisions

- The headline's accent word types and erases "Products", "Experiences" and
  "Platforms" in turn, with plain timers rather than GSAP so that it starts at
  once on phones. The widest word reserves the space. Reduced motion shows the
  first word still. Words are content (`headlineWords`).
- The hero's peach light fades out before the section ends, and the portrait's
  lower edge is cleared earlier. Together they remove the horizontal line.
- Project cards have one size at each screen size. Covered cards are shaded, not
  shrunk. Stacking applies only where a whole card fits the window.
- The About panel's half circles are replaced by an orbit of technology logos:
  CSS only, three paths, paused off screen and while a logo is hovered.
- The skills shown are the twelve the owner named on 2026-12-02 (WordPress,
  TypeScript, JavaScript, React, Next.js, Node.js, NestJS, Python, PostgreSQL,
  MongoDB, AWS, Docker). They are listed in content as confirmed. Remove any
  that are not the owner's.
- Logos are the Simple Icons paths (CC0) copied into `tech-icons.ts`; AWS, which
  that set no longer carries, is drawn as a simple mark. The package itself is
  not a dependency.
