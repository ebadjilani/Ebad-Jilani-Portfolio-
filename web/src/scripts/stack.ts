/*
 * Measurements for the stacked project cards. A stuck or pinned card reports
 * where it is, not where it belongs, so positions are added up from the list.
 */

/** Where a card rests on screen. The stylesheet states it as scroll margin. */
export const restingTop = (card: Element) =>
  parseFloat(getComputedStyle(card).scrollMarginTop) || 0;

/** How far below the top of its list a card begins in normal flow. */
export function offsetInList(cards: HTMLElement[], index: number) {
  return cards.slice(1, index + 1).reduce(
    // The previous card's height and the space above this one.
    (sum, card, previous) =>
      sum +
      (cards[previous]?.offsetHeight ?? 0) +
      parseFloat(getComputedStyle(card).marginTop),
    0,
  );
}
