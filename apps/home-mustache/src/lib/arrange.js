/**
 * @file The Mustache home's arranging rules, pure and tested in node: where a lifted item goes among
 * the boxes of the other items, and the local list changes drawn at once until carlOS's next value.
 */

/** @import { HomeChange } from "@carlos/host" */

/** @typedef {{ left: number, top: number, right: number, bottom: number }} Box */
/** @typedef {Partial<Box> & { x?: number, y?: number, width?: number, height?: number }} AnyBox */

/**
 * Read a box as its four edges, from a DOMRect or a plain rectangle.
 * @param {AnyBox} box
 * @returns {Box}
 */
const boxOf = (box) => {
  const left = typeof box.left === "number" ? box.left : typeof box.x === "number" ? box.x : 0;
  const top = typeof box.top === "number" ? box.top : typeof box.y === "number" ? box.y : 0;
  const right = typeof box.right === "number" ? box.right : left + (typeof box.width === "number" ? box.width : 0);
  const bottom = typeof box.bottom === "number" ? box.bottom : top + (typeof box.height === "number" ? box.height : 0);
  return { left, top, right, bottom };
};

/**
 * The place a lifted item takes among the boxes of the other items, in reading order: the index of
 * the first box the point is before, or the boxes' length when it is after all of them. Boxes beside
 * each other on a row compare sideways; a single column compares up and down.
 * @param {ReadonlyArray<AnyBox>} boxes
 * @param {number} x
 * @param {number} y
 * @returns {number}
 */
export const placeAt = (boxes, x, y) => {
  for (let index = 0; index < boxes.length; index += 1) {
    const box = boxOf(boxes[index]);
    if (y < box.top) return index;
    if (y > box.bottom) continue;
    const height = box.bottom - box.top;
    const beside = boxes.some((other, at) => {
      if (at === index) return false;
      const candidate = boxOf(other);
      const overlap = Math.min(box.bottom, candidate.bottom) - Math.max(box.top, candidate.top);
      return overlap > Math.min(height, candidate.bottom - candidate.top) / 2;
    });
    const centreX = (box.left + box.right) / 2;
    const centreY = (box.top + box.bottom) / 2;
    const after = beside ? x > centreX : y > centreY;
    if (!after) return index;
  }
  return boxes.length;
};

/**
 * A copy of a list with the item at `from` moved to `to`, clamped to the list's ends.
 * @template T
 * @param {ReadonlyArray<T>} items
 * @param {number} from
 * @param {number} to
 * @returns {T[]}
 */
export const moveItem = (items, from, to) => {
  const next = [...items];
  if (from < 0 || from >= next.length) return next;
  const at = Math.max(0, Math.min(next.length - 1, to));
  if (at === from) return next;
  const [item] = next.splice(from, 1);
  next.splice(at, 0, /** @type {T} */ (item));
  return next;
};

/**
 * The person's list with one item moved to a place.
 * @template {{ id: string }} T
 * @param {ReadonlyArray<T>} pinned
 * @param {string} id
 * @param {number} to
 * @returns {T[]}
 */
export const moveLocal = (pinned, id, to) => {
  const from = pinned.findIndex((item) => item.id === id);
  return from < 0 ? [...pinned] : moveItem(pinned, from, to);
};

/**
 * The person's list after moving an item to a place, and the change that makes carlOS's arrangement
 * say the same: `before` the item now after it, or `after` the item before it when it is last.
 * @template {{ id: string }} T
 * @param {ReadonlyArray<T>} pinned
 * @param {string} id
 * @param {number} to
 * @returns {{ pinned: T[], change: HomeChange | null }}
 */
export const moveTo = (pinned, id, to) => {
  const from = pinned.findIndex((item) => item.id === id);
  if (from < 0) return { pinned: [...pinned], change: null };
  const at = Math.max(0, Math.min(pinned.length - 1, to));
  if (at === from) return { pinned: [...pinned], change: null };
  const next = moveItem(pinned, from, at);
  /** @type {HomeChange} */
  const change = { do: "move", id };
  if (at < next.length - 1) change.before = next[at + 1].id;
  else if (at > 0) change.after = next[at - 1].id;
  return { pinned: next, change };
};

/**
 * The lists after a cross sends an item back among the rest, sorted by name.
 * @template {{ id: string, name: string }} T
 * @param {ReadonlyArray<T>} pinned
 * @param {ReadonlyArray<T>} others
 * @param {string} id
 * @returns {{ pinned: T[], others: T[], changed: boolean }}
 */
export const removeLocal = (pinned, others, id) => {
  const item = pinned.find((candidate) => candidate.id === id);
  if (item === undefined) return { pinned: [...pinned], others: [...others], changed: false };
  return {
    pinned: pinned.filter((candidate) => candidate.id !== id),
    others: [...others, item].sort((a, b) => a.name.localeCompare(b.name)),
    changed: true,
  };
};

/**
 * The lists after a plus puts an item at the end of the person's own.
 * @template {{ id: string }} T
 * @param {ReadonlyArray<T>} pinned
 * @param {ReadonlyArray<T>} others
 * @param {string} id
 * @returns {{ pinned: T[], others: T[], changed: boolean }}
 */
export const addLocal = (pinned, others, id) => {
  const item = others.find((candidate) => candidate.id === id);
  if (item === undefined) return { pinned: [...pinned], others: [...others], changed: false };
  return {
    pinned: [...pinned, item],
    others: others.filter((candidate) => candidate.id !== id),
    changed: true,
  };
};
