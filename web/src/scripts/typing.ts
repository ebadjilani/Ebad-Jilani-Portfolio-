/*
 * Types the headline's accent word, holds it, erases it and moves to the next.
 * Plain timers, no library, so it starts at once on every device. The first word
 * is already in the page; it is cleared only when this runs. Nothing happens
 * for visitors who ask for reduced motion.
 */

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Characters are typed at slightly uneven speeds, like a hand. */
const typeDelay = (index: number, length: number) => {
  const edge = index < 2 || index > length - 3 ? 40 : 0;
  return 78 + Math.random() * 46 + edge;
};
const eraseDelay = () => 34 + Math.random() * 14;

function rotate(element: HTMLElement) {
  const words = JSON.parse(element.dataset['rotator'] ?? '[]') as string[];
  const typed = element.querySelector<HTMLElement>('[data-typed]');
  if (!typed || words.length < 2) return;

  // Paused while the headline is off screen or the tab is hidden.
  let visible = true;
  let release: (() => void) | undefined;
  const open = () => {
    if (visible && !document.hidden) release?.();
  };
  new IntersectionObserver((entries) => {
    visible = entries.some((entry) => entry.isIntersecting);
    open();
  }).observe(element);
  document.addEventListener('visibilitychange', open);
  const ready = () =>
    visible && !document.hidden
      ? Promise.resolve()
      : new Promise<void>((resolve) => (release = resolve));

  const show = (text: string) => (typed.textContent = text);
  element.classList.add('is-live');
  show('');

  void (async () => {
    // Lets the headline finish arriving first.
    await wait(900);
    for (let turn = 0; ; turn = (turn + 1) % words.length) {
      const word = words[turn] ?? '';
      element.classList.add('is-typing');
      for (let index = 1; index <= word.length; index++) {
        await ready();
        show(word.slice(0, index));
        await wait(typeDelay(index, word.length));
      }
      element.classList.remove('is-typing');
      await wait(2200);
      element.classList.add('is-typing');
      for (let index = word.length - 1; index >= 0; index--) {
        await ready();
        show(word.slice(0, index));
        await wait(eraseDelay());
      }
      element.classList.remove('is-typing');
      await wait(380);
    }
  })();
}

export function startTyping() {
  if (!window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    return;
  }
  for (const element of document.querySelectorAll<HTMLElement>(
    '[data-rotator]',
  )) {
    rotate(element);
  }
}
