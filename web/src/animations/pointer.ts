// Moves the pool of light on `.glow` elements. One delegated listener, one
// update per frame.
export function trackPointer(): () => void {
  let frame = 0;
  let latest: PointerEvent | undefined;

  function update() {
    frame = 0;
    if (!latest) return;
    const target = (latest.target as Element).closest<HTMLElement>('.glow');
    if (!target) return;
    const box = target.getBoundingClientRect();
    target.style.setProperty('--glow-x', `${latest.clientX - box.left}px`);
    target.style.setProperty('--glow-y', `${latest.clientY - box.top}px`);
  }

  function onMove(event: PointerEvent) {
    latest = event;
    frame ||= requestAnimationFrame(update);
  }

  document.addEventListener('pointermove', onMove, { passive: true });

  return () => {
    document.removeEventListener('pointermove', onMove);
    cancelAnimationFrame(frame);
  };
}
