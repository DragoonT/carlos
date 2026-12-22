import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { BAR_GAP, CARD_GAP, MARK_INSET, MARK_OVERLAP, cardPlace, cardStretch } from "../src/lib/card.js";

const viewport = { width: 390, height: 844 };
const room = { top: 44, bottom: 782, side: 8, keyboard: false };

describe("cardPlace", () => {
  it("puts the card below a message when there is room", () => {
    const place = cardPlace({ x: 16, y: 362, w: 226, h: 40 }, { width: 300, height: 120 }, viewport, room);
    assert.deepEqual(place, { x: 16, y: 414, side: "below", mark: { x: 50, y: 410 } });
    assert.equal(CARD_GAP, 12);
    assert.equal(MARK_INSET, 34);
    assert.equal(MARK_OVERLAP, 4);
  });

  it("clamps a photo at the left edge", () => {
    const place = cardPlace({ x: 0, y: 138, w: 96, h: 96 }, { width: 300, height: 150 }, viewport, room);
    assert.equal(place.x, 8);
    assert.equal(place.y, 246);
    assert.equal(place.side, "below");
    assert.deepEqual(place.mark, { x: 42, y: 242 });
  });

  it("keeps the mark under a thing on the right of the screen", () => {
    const card = { width: 300, height: 120 };
    const sent = cardPlace({ x: 250, y: 362, w: 124, h: 40 }, card, viewport, room);
    assert.equal(sent.x, 82);
    assert.deepEqual(sent.mark, { x: 284, y: 410 });
    const small = cardPlace({ x: 300, y: 100, w: 20, h: 20 }, card, viewport, room);
    assert.deepEqual(small.mark, { x: 310, y: 128 });
    const edge = cardPlace({ x: 372, y: 100, w: 18, h: 20 }, card, viewport, room);
    assert.equal(edge.mark.x, 82 + 300 - MARK_INSET);
  });

  it("goes over the bar with nothing pointed at", () => {
    const place = cardPlace(null, { width: 358, height: 222 }, viewport, room);
    assert.deepEqual(place, { x: 16, y: 522, side: "bar", mark: { x: 195, y: 744 } });
    assert.equal(BAR_GAP, 38);
  });

  it("sits right on the keyboard when it is up", () => {
    const keyboard = { top: 44, bottom: 520, side: 8, keyboard: true };
    const place = cardPlace(null, { width: 358, height: 224 }, viewport, keyboard);
    assert.equal(place.y, 296);
    assert.deepEqual(place.mark, { x: 195, y: 520 });
  });

  it("goes above a thing low on the screen with no room under it", () => {
    const thing = { x: 16, y: 650, w: 100, h: 40 };
    const place = cardPlace(thing, { width: 300, height: 120 }, viewport, room);
    assert.equal(place.side, "above");
    assert.equal(place.y, 650 - CARD_GAP - 120);
    assert.deepEqual(place.mark, { x: place.x + MARK_INSET, y: place.y + 120 + MARK_OVERLAP });
  });

  it("goes over the bar for a thing as tall as the room", () => {
    const thing = { x: 16, y: 44, w: 100, h: 738 };
    const place = cardPlace(thing, { width: 300, height: 120 }, viewport, room);
    assert.equal(place.side, "bar");
  });

  it("clamps a thing at the right edge's card to the right margin", () => {
    const thing = { x: 300, y: 362, w: 90, h: 40 };
    const place = cardPlace(thing, { width: 300, height: 120 }, viewport, room);
    assert.equal(place.x, viewport.width - room.side - 300);
  });

  it("keeps a card wider than the room at the side margin", () => {
    const place = cardPlace(null, { width: 380, height: 100 }, viewport, room);
    assert.equal(place.x, room.side);
  });
});

describe("cardStretch", () => {
  it("grows a below card down to the bar gap", () => {
    const place = cardPlace({ x: 16, y: 362, w: 226, h: 40 }, { width: 300, height: 120 }, viewport, room);
    assert.deepEqual(cardStretch(place, { width: 300, height: 120 }, room), { y: 414, height: 356 });
  });

  it("keeps the bottom edge when stretching above or over the bar", () => {
    const above = cardPlace({ x: 16, y: 650, w: 100, h: 40 }, { width: 300, height: 120 }, viewport, room);
    const aboveStretch = cardStretch(above, { width: 300, height: 120 }, room);
    assert.equal(aboveStretch.y, room.top + CARD_GAP);
    assert.equal(aboveStretch.y + aboveStretch.height, above.y + 120);

    const bar = cardPlace(null, { width: 358, height: 222 }, viewport, room);
    const barStretch = cardStretch(bar, { width: 358, height: 222 }, room);
    assert.equal(barStretch.y, room.top + CARD_GAP);
    assert.equal(barStretch.y + barStretch.height, bar.y + 222);
  });

  it("never returns a height smaller than the card", () => {
    const tight = { top: 44, bottom: 782, side: 8, keyboard: false };
    const below = { x: 8, y: 700, side: /** @type {const} */ ("below"), mark: { x: 42, y: 696 } };
    assert.deepEqual(cardStretch(below, { width: 300, height: 120 }, tight), { y: 700, height: 120 });
    const bar = { x: 16, y: 44, side: /** @type {const} */ ("bar"), mark: { x: 195, y: 164 } };
    assert.deepEqual(cardStretch(bar, { width: 358, height: 120 }, tight), { y: 44, height: 120 });
    const above = { x: 16, y: 44, side: /** @type {const} */ ("above"), mark: { x: 50, y: 168 } };
    assert.deepEqual(cardStretch(above, { width: 300, height: 120 }, tight), { y: 44, height: 120 });
  });
});
