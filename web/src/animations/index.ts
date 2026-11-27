// Starts optional behaviour. Content is complete and visible without any of it.
import { trackPointer } from './pointer.ts';

const motionWelcome = window.matchMedia(
  '(prefers-reduced-motion: no-preference)',
);
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

if (finePointer.matches && motionWelcome.matches) trackPointer();

const targets = '[data-reveal], [data-parallax], [data-progress]';

// Waits until the page has loaded and the browser has a quiet moment.
function whenSettled(start: () => void): void {
  const idle = () => {
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(start, { timeout: 1500 });
    } else {
      setTimeout(start, 200);
    }
  };
  if (document.readyState === 'complete') idle();
  else window.addEventListener('load', idle, { once: true });
}

// GSAP is downloaded only where a page uses it and motion is welcome.
if (motionWelcome.matches && document.querySelector(targets)) {
  whenSettled(() => {
    void import('./scroll.ts').then(({ startScrollEffects }) => {
      // A separate task, so loading the library and setting it up can yield.
      setTimeout(startScrollEffects, 0);
    });
  });
}
