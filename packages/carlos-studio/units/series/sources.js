/**
 * Where a series fills its editions from. The `list` source ships with the
 * unit; a tool of the same admin app adds its own (a day's agenda, a feed) by
 * filling this slot with a `SeriesSource`, the way the old Studio's
 * `series.sources` slot was filled.
 */

import { defineSlot } from "@lightstart/app";

/** @import { SeriesSource } from "../../types.ts" */

/** @type {import("@lightstart/app").Slot<SeriesSource>} */
export const seriesSources = defineSlot("studio.series.sources");
