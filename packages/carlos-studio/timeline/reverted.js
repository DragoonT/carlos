import { event } from "@lightstart/light/signals";

/**
 * A project's files changed outside an open editor, so a later open reloads
 * them from disk. The controllers phase can follow it to refresh open tabs.
 *
 * @type {import("@lightstart/light/signals").Emitter<{ uri: string }>}
 */
export const resourceReverted = event();
