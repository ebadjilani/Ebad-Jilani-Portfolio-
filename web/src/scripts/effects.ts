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

/** The home portrait, its light and the signature move at their own pace. */
function parallax() {
  const hero = document.querySelector('section#top');
  const portrait = document.querySelector('[data-portrait]');
  if (hero && portrait) {
    const scrollTrigger = {
      trigger: hero,
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    };
    gsap.to(portrait, { y: 70, ease: 'none', scrollTrigger });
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

/** Follows an element across the screen, from entering to leaving. */
const across = (trigger: Element) => ({
  trigger,
  start: 'top bottom',
  end: 'bottom top',
  scrub: true,
});

/** Decorations drift, rings turn, word bands travel and pictures settle. */
function drift() {
  for (const element of all('[data-speed]')) {
    const distance = Number(element.dataset['speed'] ?? 0);
    gsap.fromTo(
      element,
      { y: -distance / 2 },
      { y: distance / 2, ease: 'none', scrollTrigger: across(element) },
    );
  }
  for (const row of all('[data-marquee]')) {
    const direction = Number(row.dataset['marquee']);
    gsap.fromTo(
      row,
      { xPercent: direction < 0 ? 0 : -22 },
      {
        xPercent: direction < 0 ? -22 : 0,
        ease: 'none',
        scrollTrigger: across(row),
      },
    );
  }
  for (const rings of all('[data-spin]')) {
    gsap.to(rings, {
      rotate: 140,
      ease: 'none',
      scrollTrigger: across(rings),
    });
  }
  for (const picture of all('[data-zoom]')) {
    gsap.fromTo(
      picture,
      { scale: 1.16 },
      { scale: 1, ease: 'none', scrollTrigger: across(picture) },
    );
  }
  for (const line of all('[data-grow]')) {
    gsap.from(line, {
      scaleY: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: line.parentElement,
        start: 'top 75%',
        end: 'bottom 60%',
        scrub: true,
      },
    });
  }
  const cover = document.querySelector('[data-tilt]');
  if (cover) {
    gsap.fromTo(
      cover,
      { rotateX: 16, scale: 0.94, transformPerspective: 1400 },
      {
        rotateX: 0,
        scale: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: cover,
          start: 'top bottom',
          end: 'top 25%',
          scrub: true,
        },
      },
    );
  }
}

/** Line drawings are traced as they arrive. */
function drawLines() {
  for (const drawing of all('[data-draw]').filter(isBelow)) {
    const strokes = drawing.querySelectorAll('[pathLength]');
    const fills = drawing.querySelectorAll('.fill');
    const timeline = gsap.timeline({
      scrollTrigger: { trigger: drawing, start: 'top 85%', once: true },
    });
    timeline
      .fromTo(
        strokes,
        { strokeDasharray: 1, strokeDashoffset: 1 },
        {
          strokeDashoffset: 0,
          duration: 1.4,
          ease: 'power2.inOut',
          stagger: 0.12,
          // Dashes would distort the finished drawing.
          clearProps: 'strokeDasharray,strokeDashoffset',
        },
      )
      .from(
        fills,
        {
          scale: 0,
          transformOrigin: 'center',
          duration: 0.6,
          ease: 'back.out(2)',
        },
        '-=0.6',
      );
  }
}

/** The case study window holds still while the real home page scrolls by. */
function driveCapture() {
  const viewport = document.querySelector<HTMLElement>('[data-capture]');
  const holder = viewport?.closest<HTMLElement>('[data-capture-pin]');
  const picture = viewport?.querySelector('img');
  if (!viewport || !holder || !picture) return;
  // Too short a window to hold the frame: it stays scrollable by hand.
  if (holder.offsetHeight + 96 > window.innerHeight) return;
  viewport.classList.add('is-driven');
  viewport.removeAttribute('tabindex');
  viewport.scrollTop = 0;
  const travel = () =>
    Math.max(0, picture.offsetHeight - viewport.offsetHeight);
  gsap.to(picture, {
    y: () => -travel(),
    ease: 'none',
    scrollTrigger: {
      trigger: holder,
      start: 'top 88px',
      // Long enough to read, short enough not to trap the reader.
      end: () => `+=${Math.min(travel() * 0.8, window.innerHeight * 3.5)}`,
      pin: true,
      scrub: 0.4,
      invalidateOnRefresh: true,
      // Measured before the triggers further down the page.
      refreshPriority: 1,
    },
  });
  return () => {
    viewport.classList.remove('is-driven');
    viewport.setAttribute('tabindex', '0');
  };
}

/** Round buttons lean towards the pointer. */
function magnets() {
  if (!window.matchMedia('(pointer: fine)').matches) return;
  for (const button of all('[data-magnet]')) {
    const x = gsap.quickTo(button, 'x', { duration: 0.5, ease: 'power3' });
    const y = gsap.quickTo(button, 'y', { duration: 0.5, ease: 'power3' });
    button.addEventListener('pointermove', (event) => {
      const box = button.getBoundingClientRect();
      x((event.clientX - box.left - box.width / 2) * 0.18);
      y((event.clientY - box.top - box.height / 2) * 0.18);
    });
    button.addEventListener('pointerleave', () => {
      x(0);
      y(0);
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
    driveCapture,
    parallax,
    drift,
    drawLines,
    magnets,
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
