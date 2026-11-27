# 0010: Warm editorial design

Status: Built on `feature/warm-editorial`. Awaiting approval to merge into
`main`. Replaces the visual design in decision 0009; the single page stays.

## Decision

- Warm off-white canvas, peach light, near-black text and a terracotta accent.
- Instrument Sans, with Instrument Serif italic for emphasised words. In content,
  words between `*asterisks*` are set in italics.
- A floating pill navigation and a greyscale cut-out of the owner's portrait.
- Sections: hero, work, about, expertise, experience, philosophy, contact.
- GSAP for scroll reveals, parallax and smooth scrolling. Smooth scrolling runs
  only on wide screens with a mouse. Phones load GSAP on first interaction.
  Visitors who ask for reduced motion never load it.

## Content limits

- The hero badge shows the professional title until availability is confirmed.
- Experience lists the fields in the portfolio. It becomes a timeline when
  confirmed employment is added.
- Technologies appear once confirmed; until then the page names only what this
  website is built with.

## Follow-ups

- The favicon and sharing image still use the previous design.
- The portrait source is 450 × 528 pixels. A larger original would be sharper.
- Slow-phone load time needs a repeat measurement.
