/**
 * @file Where the mustache's card sits beside the thing it points at, over the bar, and how far it
 * stretches for a long list of actions. Pure numbers in and out: no DOM, no signals.
 */

/** @typedef {{ x: number, y: number, w: number, h: number }} Box */
/** @typedef {{ width: number, height: number }} Size */
/** @typedef {{ top: number, bottom: number, side: number, keyboard: boolean }} CardRoom */
/** @typedef {"below" | "above" | "bar"} CardSide */
/** @typedef {{ x: number, y: number, side: CardSide, mark: { x: number, y: number } }} CardPlace */

/** The gap between the card and the thing it sits beside, in pixels. */
export const CARD_GAP = 12;

/** The gap between the card over the bar and the bar's top, in pixels. */
export const BAR_GAP = 38;

/** How far from the card's left edge the mustache mark sits, in pixels. */
export const MARK_INSET = 34;

/** How far the mustache mark overlaps the card's seam, in pixels. */
export const MARK_OVERLAP = 4;

/**
 * @param {number} value
 * @param {number} min
 * @param {number} max
 * @returns {number}
 */
const clamp = (value, min, max) => Math.max(min, Math.min(Math.max(min, max), value));

/**
 * The card's x clamped inside the room's side margins, or the side when the card is wider.
 * @param {number} x
 * @param {Size} card
 * @param {Size} viewport
 * @param {CardRoom} room
 * @returns {number}
 */
const clampedX = (x, card, viewport, room) =>
  clamp(x, room.side, viewport.width - room.side - card.width);

/**
 * Where the mark sits along the card's seam: under the thing's own start, so the card stays tied to
 * a thing on the right of the screen, and never past the card's corners.
 * @param {Box} thing
 * @param {number} x
 * @param {Size} card
 * @returns {number}
 */
const markX = (thing, x, card) =>
  clamp(thing.x + Math.min(MARK_INSET, thing.w / 2), x + MARK_INSET, x + card.width - MARK_INSET);

/**
 * Where the card and its mustache mark go: beside the pointed thing (below or above when it fits),
 * otherwise over the bar; when nothing is pointed at, over the bar.
 * @param {Box | null} thing
 * @param {Size} card
 * @param {Size} viewport
 * @param {CardRoom} room
 * @returns {CardPlace}
 */
export const cardPlace = (thing, card, viewport, room) => {
  if (thing !== null) {
    const x = clampedX(thing.x, card, viewport, room);
    const below = thing.y + thing.h + CARD_GAP;
    if (below + card.height <= room.bottom)
      return { x, y: below, side: "below", mark: { x: markX(thing, x, card), y: below - MARK_OVERLAP } };
    const above = thing.y - CARD_GAP - card.height;
    if (above >= room.top)
      return {
        x,
        y: above,
        side: "above",
        mark: { x: markX(thing, x, card), y: above + card.height + MARK_OVERLAP },
      };
  }
  const x = clampedX((viewport.width - card.width) / 2, card, viewport, room);
  const y = Math.max(
    room.top,
    room.bottom - card.height - (room.keyboard ? 0 : BAR_GAP),
  );
  return { x, y, side: "bar", mark: { x: viewport.width / 2, y: y + card.height } };
};

/**
 * The card grown as far as it may for a long list: downward when below the thing, upward keeping
 * its bottom edge when above or over the bar; never smaller than the card.
 * @param {CardPlace} place
 * @param {Size} card
 * @param {CardRoom} room
 * @returns {{ y: number, height: number }}
 */
export const cardStretch = (place, card, room) => {
  if (place.side === "below") {
    const height = room.bottom - CARD_GAP - place.y;
    return height < card.height ? { y: place.y, height: card.height } : { y: place.y, height };
  }
  const bottom = place.y + card.height;
  const top = room.top + CARD_GAP;
  const height = bottom - top;
  return height < card.height ? { y: place.y, height: card.height } : { y: top, height };
};
