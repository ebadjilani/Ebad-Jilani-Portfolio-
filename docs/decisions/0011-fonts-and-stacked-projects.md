# 0011: New typefaces and stacked project cards

Status: Accepted. Amends decision 0010.

## Decision

- Plus Jakarta Sans for headings and text, Playfair Display italic for
  emphasised words. Both are open-licence and served from this site.
- Each project is one large card. While scrolling, the next card slides up and
  rests over the previous one, which scales back slightly.
- The cards use sticky positioning. Where GSAP smooth scrolling is active, which
  makes sticky positioning ineffective, ScrollTrigger pins them instead.
- Cards form a plain list on short screens and for reduced motion.
- Keyboard focus on a covered card scrolls it back into view.

## Later refinement

The incoming card rises out of a slight tilt while its screenshot, phone and
text settle into place. The card beneath scales back and is shaded.
