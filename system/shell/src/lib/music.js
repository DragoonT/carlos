/**
 * @file The player's pure parts: the queue index a step moves to, and the queue's order when
 * shuffle is turned on and restored when it is turned off.
 */

/**
 * The queue index a step moves to, wrapping at either end.
 * @param {number} index
 * @param {number} length
 * @param {number} delta
 * @returns {number}
 */
export const stepIndex = (index, length, delta) => {
  if (length <= 0) return -1;
  return (index + delta + length) % length;
};

/**
 * The queue order with shuffle on: the current track first, then every other track (those before
 * it included) shuffled after it. The input is left alone.
 * @param {string[]} trackIds
 * @param {number} index
 * @param {() => number} [random]
 * @returns {{ queue: string[], index: number }}
 */
export const shuffledOrder = (trackIds, index, random = Math.random) => {
  if (trackIds.length === 0) return { queue: [], index: -1 };
  const at = Math.max(0, Math.min(index, trackIds.length - 1));
  const current = trackIds[at];
  const rest = trackIds.filter((_, position) => position !== at);
  for (let end = rest.length - 1; end > 0; end -= 1) {
    const pick = Math.max(0, Math.min(end, Math.floor(random() * (end + 1))));
    const swap = rest[end];
    rest[end] = rest[pick];
    rest[pick] = swap;
  }
  return { queue: [current, ...rest], index: 0 };
};

/**
 * The queue's original order restored, at the current track's place in it.
 * @param {string[]} trackIds
 * @param {string} currentId
 * @returns {{ queue: string[], index: number }}
 */
export const restoreOrder = (trackIds, currentId) => {
  const queue = trackIds.slice();
  const at = queue.indexOf(currentId);
  if (queue.length === 0) return { queue, index: -1 };
  return { queue, index: at >= 0 ? at : 0 };
};
