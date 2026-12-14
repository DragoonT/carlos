/**
 * The delivery unit's occurrences: a take was written, its analysis landed,
 * or its critique was stored on the row.
 */
import { event } from "@lightstart/light/signals";

/** @import { Emitter } from "@lightstart/light/signals" */

/** A take was written. */
export const takeSaved = /** @type {Emitter<{ id?: string, drillId?: string }>} */ (event());

/** A take's analysis landed. */
export const takeAnalyzed = /** @type {Emitter<{ id: string }>} */ (event());

/** A take was critiqued and its feedback stored on the row. */
export const feedbackReady = /** @type {Emitter<{ id: string, tone: string }>} */ (event());
