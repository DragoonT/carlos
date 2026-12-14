/**
 * Studio's observable state and its render occurrences.
 *
 * The brand kit, positioning, project catalog, template library and a project's
 * renders all live in workspace files, read on demand and written one object at
 * a time, so the owner announces a revision of that catalog rather than keeping
 * a second in-memory copy of every file. A render's life is an occurrence: the
 * render events carry the job they are about and every listener sees each one.
 */

import { event, signal } from "@lightstart/light/signals";

/** @import { Emitter, Signal } from "@lightstart/light/signals" */
/** @import { RenderProgress } from "./types.ts" */

export const brandRevision = signal(0);
export const positioningRevision = signal(0);
export const projectsRevision = signal(0);
export const templatesRevision = signal(0);
export const rendersRevision = signal(0);

/**
 * Advance a revision.
 * @param {Signal<number>} target
 */
export const bump = (target) => {
  target.value = target.peek() + 1;
};

/**
 * Follow a revision, without the immediate call `subscribe` makes.
 * @param {Signal<number>} source
 * @param {() => void} listener
 * @returns {() => void}
 */
export const onRevision = (source, listener) => {
  let seen = source.peek();
  return source.subscribe((value) => {
    if (value === seen) return;
    seen = value;
    listener();
  });
};

/** A render job started. */
export const renderStarted = /** @type {Emitter<{ slug: string, id: string }>} */ (event());

/** A render job reported progress. */
export const renderProgress = /** @type {Emitter<{ slug: string, id: string } & RenderProgress>} */ (event());

/** A render job finished, writing its outputs. */
export const renderFinished = /** @type {Emitter<{ slug: string, id: string, outputUri?: string, meta?: Record<string, unknown> }>} */ (event());

/** A render job failed. */
export const renderFailed = /** @type {Emitter<{ slug: string, id: string, error?: string }>} */ (event());

/** A render job was cancelled. */
export const renderCancelled = /** @type {Emitter<{ slug: string, id: string }>} */ (event());
