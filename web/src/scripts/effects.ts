/*
 * GSAP effects, loaded by motion.ts. They only hide content they are about to
 * reveal, and only below the first screen.
 */
import { gsap } from 'gsap';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { offsetInList, restingTop } from './stack.ts';

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

const all = (selector: string) =>
  Array.from(document.querySelectorAll<HTMLElement>(selector));

/** Content already on screen is left alone, so nothing blinks. */
const isBelow = (element: Element) =>
  element.getBoundingClientRect().top > window.innerHeight * 0.92;

/** Lets the browser respond between batches of setup work. */
const pause = () => new Promise((resolve) => setTimeout(resolve));

/** Smooth scrolling for a mouse or trackpad on wide screens. */
function smoothScrolling() {
  const smoother = ScrollSmoother.create({
    wrapper: '#smooth-wrapper',
    content: '#smooth-content',
    smooth: 1,
  });
  document.documentElement.classList.add('has-smoother');

  const go = (hash: string, animate: boolean) => {
    const target = hash.length > 1 && document.getElementById(hash.slice(1));
    if (!target) return false;
    smoother.scrollTo(target, animate, 'top 96px');
    // Keyboard and screen reader users continue from the destination.
    if (!target.hasAttribute('tabindex')) {
      target.setAttribute('tabindex', '-1');
      target.style.outline = 'none';
    }
    target.focus({ preventScroll: true });
    return true;
  };

  const onClick = (event: MouseEvent) => {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    const link = (event.target as Element).closest('a[href^="#"]');
    const hash = link?.getAttribute('href');
    if (!hash || !go(hash, true)) return;
    event.preventDefault();
    history.pushState(null, '', hash);
  };
  const onHistory = () => go(location.hash || '#top', true);

  document.addEventListener('click', onClick);
  window.addEventListener('popstate', onHistory);
  if (location.hash) go(location.hash, false);

  return () => {
    document.removeEventListener('click', onClick);
    window.removeEventListener('popstate', onHistory);
    document.documentElement.classList.remove('has-smoother');
    smoother.kill();
  };
}

/** Headings rise line by line from behind a mask. */
function revealHeading(heading: HTMLElement) {
  SplitText.create(heading, {
    type: 'lines',
    mask: 'lines',
    autoSplit: true,
    // Descenders and italics need room inside the mask.
    linesClass: 'split-line',
    onSplit: (split) =>
      gsap.from(split.lines, {
        yPercent: 110,
        duration: 1.1,
        ease: 'power4.out',
        stagger: 0.09,
        scrollTrigger: { trigger: heading, start: 'top 88%', once: true },
      }),
  });
}

/** Blocks fade up together as they arrive. */
function revealBlocks() {
  const blocks = all('[data-reveal]').filter(isBelow);
  if (!blocks.length) return;
  gsap.set(blocks, { autoAlpha: 0, y: 32 });
  ScrollTrigger.batch(blocks, {
    start: 'top 90%',
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, {
        autoAlpha: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.08,
        overwrite: true,
      }),
  });
  // Anything reached by keyboard is shown at once.
  document.addEventListener('focusin', (event) => {
    const block = (event.target as Element).closest('[data-reveal]');
    if (block) gsap.to(block, { autoAlpha: 1, y: 0, duration: 0.2 });
  });
}

/** Where the stylesheet stacks the cards. */
const stacking =
  '(min-width: 64rem) and (min-height: 36rem), (max-width: 63.99rem) and (min-height: 44rem)';

/** Holds each card in place while the next ones slide over it. */
function pinProjects() {
  const list = document.querySelector('[data-stack]');
  if (!list) return;
  for (const card of all('[data-stack] > li').slice(0, -1)) {
    // A wrapper inside the list item is pinned, so the list keeps its shape.
    const holder = card.querySelector('[data-pin]');
    ScrollTrigger.create({
      trigger: card,
      start: () => `top ${restingTop(card)}px`,
      endTrigger: list,
      // Released together with the list, as a sticky element would be.
      end: () => `bottom ${restingTop(card) + card.offsetHeight}px`,
      pin: holder,
      pinSpacing: false,
      invalidateOnRefresh: true,
    });
  }
}

/** A covered card settles back as the next one arrives. */
function recedeProjects() {
  const list = document.querySelector('[data-stack]');
  if (!list) return;
  const cards = all('[data-stack] > li');
  cards.forEach((card, index) => {
    const next = cards[index + 1];
    const sheet = card.querySelector('[data-card]');
    if (!next || !sheet) return;
    gsap.to(sheet, {
      // Earlier cards end up furthest back.
      scale: 1 - Math.min(cards.length - 1 - index, 4) * 0.018,
      ease: 'none',
      scrollTrigger: {
        trigger: list,
        start: () => `top+=${offsetInList(cards, index + 1)} bottom`,
        end: () =>
          `top+=${offsetInList(cards, index + 1)} ${restingTop(next)}px`,
        scrub: true,
        invalidateOnRefresh: true,
      },
    });
  });
}

/** The statement darkens word by word as it is scrolled through. */
function readStatements() {
  for (const statement of all('[data-words]').filter(isBelow)) {
    // Words stay as ordinary text, so assistive technology reads them as is.
    const split = SplitText.create(statement, { type: 'words', aria: 'none' });
    gsap.from(split.words, {
      opacity: 0.16,
      ease: 'none',
      stagger: 0.1,
      scrollTrigger: {
        trigger: statement,
        start: 'top 82%',
        end: 'bottom 52%',
        scrub: true,
      },
    });
  }
}

/** The portrait, its light and the signature move at their own pace. */
function parallax() {
  const hero = document.querySelector('#top');
  if (hero) {
    const scrollTrigger = {
      trigger: hero,
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    };
    gsap.to('[data-portrait]', { y: 70, ease: 'none', scrollTrigger });
    gsap.to('[data-glow]', {
      y: 140,
      ease: 'none',
      scrollTrigger: { ...scrollTrigger },
    });
  }
  const signature = document.querySelector('[data-signature]');
  if (signature) {
    gsap.from(signature, {
      yPercent: 40,
      ease: 'none',
      scrollTrigger: {
        trigger: signature,
        start: 'top bottom',
        end: 'bottom bottom',
        scrub: true,
      },
    });
  }
}

export async function start() {
  // Line breaks depend on the final fonts.
  await document.fonts.ready;

  const media = gsap.matchMedia();
  const mouse =
    '(prefers-reduced-motion: no-preference) and (min-width: 64rem) and (pointer: fine)';
  media.add(mouse, () => smoothScrolling());
  // Added after the smoother, which makes sticky positioning ineffective.
  media.add(`${mouse} and (min-height: 36rem)`, () => pinProjects());

  const steps = [
    parallax,
    () => {
      if (window.matchMedia(stacking).matches) recedeProjects();
    },
    revealBlocks,
    ...all('[data-lines]')
      .filter(isBelow)
      .map((heading) => () => revealHeading(heading)),
    readStatements,
  ];
  // Collected so that asking for reduced motion undoes everything.
  const context = gsap.context(() => undefined);
  const calm = window.matchMedia('(prefers-reduced-motion: no-preference)');
  calm.addEventListener('change', () => {
    if (!calm.matches) context.revert();
  });
  for (const step of steps) {
    // Short steps keep the page responsive while effects are prepared.
    await pause();
    if (!calm.matches) return;
    context.add(step);
  }
  ScrollTrigger.sort();
  ScrollTrigger.refresh();
}
