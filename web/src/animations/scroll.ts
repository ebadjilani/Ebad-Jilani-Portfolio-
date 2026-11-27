// Scroll-linked motion. Only elements still below the screen are prepared, so
// nothing already visible disappears. matchMedia reverts every tween and
// trigger when a condition stops matching.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const below = (element: Element) =>
  element.getBoundingClientRect().top > window.innerHeight * 0.9;

/** How each kind of reveal looks before it plays. */
function startingState(element: HTMLElement): gsap.TweenVars {
  switch (element.dataset['reveal']) {
    case 'mask':
      return {
        clipPath: 'inset(14% 6% 14% 6% round 6px)',
        opacity: 0,
        duration: 1.1,
        ease: 'expo.out',
        clearProps: 'clipPath,opacity',
      };
    case 'line':
      return {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 1.2,
        ease: 'expo.out',
        clearProps: 'transform',
      };
    default:
      return {
        y: 36,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      };
  }
}

export function startScrollEffects(): () => void {
  const media = gsap.matchMedia();

  media.add('(prefers-reduced-motion: no-preference)', () => {
    // Measure everything first, then set every starting state, then create the
    // triggers. Mixing the three would recalculate layout once per element.
    const waiting = gsap.utils
      .toArray<HTMLElement>('[data-reveal]')
      .filter(below);
    const reveals = waiting.map((element) => ({
      element,
      tween: gsap.from(element, { ...startingState(element), paused: true }),
    }));
    for (const { element, tween } of reveals) {
      ScrollTrigger.create({
        trigger: element,
        start: 'top 88%',
        once: true,
        onEnter: () => tween.play(),
      });
    }

    const progress = document.querySelector('[data-progress]');
    if (progress) {
      gsap.fromTo(
        progress,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
        },
      );
    }
  });

  // Depth effects only where there is room for them.
  media.add(
    '(prefers-reduced-motion: no-preference) and (min-width: 64rem)',
    () => {
      for (const element of gsap.utils.toArray<HTMLElement>(
        '[data-parallax]',
      )) {
        const distance = Number(element.dataset['parallax']) || 0;
        gsap.fromTo(
          element,
          { y: -distance },
          {
            y: distance,
            ease: 'none',
            scrollTrigger: {
              trigger: element.parentElement ?? element,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.4,
            },
          },
        );
      }
    },
  );

  // A focused element must never wait for its reveal.
  const reveal = (event: FocusEvent) => {
    const element = (event.target as Element).closest('[data-reveal]');
    if (element) {
      for (const tween of gsap.getTweensOf(element)) tween.progress(1);
    }
  };
  document.addEventListener('focusin', reveal);

  return () => {
    document.removeEventListener('focusin', reveal);
    media.revert();
  };
}
