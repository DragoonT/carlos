/**
 * Signals the ported social views used to follow from the old Studio host.
 * The units that bumped them are not ported, so the revisions are constant
 * and a subscription never calls.
 */

import { signal } from "@lightstart/light/signals";

export const positioningRevision = signal(0);
export const projectsRevision = signal(0);

/**
 * @param {import("@lightstart/light/signals").Signal<number>} _source
 * @param {() => void} _listener
 * @returns {() => void}
 */
export const onRevision = (_source, _listener) => () => {};

/** @param {import("@lightstart/light/signals").Signal<number>} source */
export const bump = (source) => {
  source.value = source.peek() + 1;
};
