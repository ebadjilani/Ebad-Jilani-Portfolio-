/*
 * GSAP effects, loaded by motion.ts. They only hide content they are about to
 * reveal, and only below the first screen.
 */
import { gsap } from 'gsap';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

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

/** A project stage opens like a curtain; its screenshots drift inside it. */
function revealImage(stage: HTMLElement) {
  if (isBelow(stage)) {
    gsap.from(stage, {
      clipPath: 'inset(14% 8% 14% 8% round 24px)',
      autoAlpha: 0,
      duration: 1.2,
      ease: 'power3.out',
      // The phone overlaps the lower edge, so the clip must not remain.
      clearProps: 'clipPath',
      scrollTrigger: { trigger: stage, start: 'top 85%', once: true },
    });
  }
  const scrub = {
    trigger: stage,
    start: 'top bottom',
    end: 'bottom top',
    scrub: true,
  };
  const pan = stage.querySelector('[data-parallax]');
  if (pan) {
    gsap.fromTo(
      pan,
      { yPercent: -3, scale: 1.08 },
      { yPercent: 3, scale: 1.08, ease: 'none', scrollTrigger: scrub },
    );
  }
  const phone = stage.querySelector('[data-float]');
  if (phone) {
    gsap.fromTo(
      phone,
      { y: 44 },
      { y: -28, ease: 'none', scrollTrigger: { ...scrub } },
    );
  }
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

  gsap
    .matchMedia()
    .add(
      '(prefers-reduced-motion: no-preference) and (min-width: 64rem) and (pointer: fine)',
      () => smoothScrolling(),
    );

  const steps = [
    parallax,
    ...all('[data-image]').map((stage) => () => revealImage(stage)),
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
