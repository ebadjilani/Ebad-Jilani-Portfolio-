/*
 * Focus handling and the loader for the animations. Pages are complete without
 * either. Visitors who ask for reduced motion never download GSAP.
 * Phones fetch it on the first touch, scroll or key press, so it cannot slow
 * the first screen.
 */
import { offsetInList, restingTop } from './stack.ts';
import { startTyping } from './typing.ts';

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

/**
 * The 3D scenes turn a little towards the pointer. Plain events setting two
 * numbers; the stylesheet does the rest.
 */
function tiltScenes() {
  if (
    !window.matchMedia(
      '(hover: hover) and (prefers-reduced-motion: no-preference)',
    ).matches
  ) {
    return;
  }
  for (const scene of document.querySelectorAll<HTMLElement>('[data-scene]')) {
    const tile = scene.closest('li') ?? scene;
    tile.addEventListener('pointermove', (event) => {
      const box = tile.getBoundingClientRect();
      const x = ((event.clientX - box.left) / box.width) * 2 - 1;
      const y = ((event.clientY - box.top) / box.height) * 2 - 1;
      scene.style.setProperty('--tx', x.toFixed(3));
      scene.style.setProperty('--ty', y.toFixed(3));
    });
    tile.addEventListener('pointerleave', () => {
      scene.style.removeProperty('--tx');
      scene.style.removeProperty('--ty');
    });
  }
}

/** Orbits stand still while off screen, so they cost nothing unseen. */
function watchOrbits() {
  const orbits = Array.from(document.querySelectorAll('[data-orbit]'));
  if (orbits.length === 0) return;
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      entry.target.classList.toggle('is-away', !entry.isIntersecting);
    }
  });
  for (const orbit of orbits) observer.observe(orbit);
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

startTyping();
watchOrbits();
tiltScenes();
uncoverFocusedProject();
loadEffects();
