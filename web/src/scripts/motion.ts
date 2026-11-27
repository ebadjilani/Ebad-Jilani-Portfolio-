/*
 * Navigation state, and the loader for the animations. The page is complete
 * without either. Visitors who ask for reduced motion never download GSAP.
 * Phones fetch it on the first touch, scroll or key press, so it cannot slow
 * the first screen.
 */
import { offsetInList, restingTop } from './stack.ts';

/**
 * Keyboard focus can land on a card that later ones cover. Scrolls back to the
 * point where that card is on top.
 */
function uncoverFocusedProject() {
  const list = document.querySelector<HTMLElement>('[data-stack]');
  const content = document.querySelector('#smooth-content');
  if (!list || !content) return;
  list.addEventListener('focusin', (event) => {
    const target = event.target as HTMLElement;
    const card = target.closest('li');
    if (!card || !target.matches(':focus-visible')) return;
    const cards = Array.from(list.children) as HTMLElement[];
    // Relative to the content, so smooth scrolling does not disturb it.
    const start =
      list.getBoundingClientRect().top - content.getBoundingClientRect().top;
    const top =
      start + offsetInList(cards, cards.indexOf(card)) - restingTop(card);
    // After the browser's and the smoother's own focus scrolling.
    setTimeout(() => window.scrollTo({ top, behavior: 'instant' }), 60);
  });
}

/** Marks the navigation link for the section in the middle of the screen. */
function trackSections() {
  const links = Array.from(document.querySelectorAll('a[data-nav]'));
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const own = `#${entry.target.id}`;
        // A section without a link leaves the last one marked.
        if (!links.some((link) => link.getAttribute('href') === own)) continue;
        for (const link of links) {
          if (link.getAttribute('href') === own) {
            link.setAttribute('aria-current', 'true');
          } else {
            link.removeAttribute('aria-current');
          }
        }
      }
    },
    { rootMargin: '-45% 0px -54% 0px' },
  );
  for (const link of links) {
    const section = document.querySelector(link.getAttribute('href') ?? '');
    if (section) observer.observe(section);
  }
}

function loadEffects() {
  const calm = window.matchMedia('(prefers-reduced-motion: no-preference)');
  if (!calm.matches) return;
  let requested = false;
  const signals = ['scroll', 'pointerdown', 'keydown'] as const;
  const load = () => {
    if (requested) return;
    requested = true;
    for (const signal of signals) window.removeEventListener(signal, load);
    void import('./effects.ts').then((effects) => effects.start());
  };

  const desktop = window.matchMedia('(min-width: 64rem) and (pointer: fine)');
  // A visitor arriving part way down the page needs the effects at once.
  if (desktop.matches || window.scrollY > 0 || location.hash) {
    load();
    return;
  }
  for (const signal of signals) {
    window.addEventListener(signal, load, { passive: true });
  }
}

// The page without sections to move through (such as "not found") skips this.
if (document.querySelector('#top')) {
  trackSections();
  uncoverFocusedProject();
  loadEffects();
}
