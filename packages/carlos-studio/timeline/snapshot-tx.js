/**
 * The open document's undo producer: a transaction over two document
 * snapshots (`{ timeline, pages, project, page }`) pushed onto the workbench
 * undo stack under the project uri. Applying a side persists only the parts
 * that differ, through the writers in `ops.js`, then hands the snapshot back
 * to the document while it is still open, or announces `resource:reverted`
 * so a later open reloads from disk. A project edited while it is closed goes
 * through the admin's history instead.
 */
import { resourceReverted } from "./reverted.js";
import { projectUri, writeCarouselPages, writeProject, writeTimeline } from "./ops.js";

/** @import { StudioFs, UndoTransaction, DocSnapshot, StudioDocument } from "../types.ts" */

/** @param {unknown} a @param {unknown} b */
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/**
 * @param {{ slug: string, fs: StudioFs, before: DocSnapshot, after: DocSnapshot, label: string, doc?: StudioDocument }} args
 * @returns {UndoTransaction}
 */
export const docSnapshotTx = ({ slug, fs, before, after, label, doc }) => {
  /** @param {DocSnapshot} snap @param {DocSnapshot} other */
  const apply = async (snap, other) => {
    if (!same(snap.project, other.project)) await writeProject({ slug, fs, project: snap.project });
    if (snap.pages && !same(snap.pages, other.pages)) await writeCarouselPages({ slug, fs, pages: snap.pages });
    if (snap.timeline && !same(snap.timeline, other.timeline)) await writeTimeline({ slug, fs, timeline: snap.timeline });
    if (doc?.activeSlug === slug) await doc.restoreSnapshot(snap);
    else resourceReverted.emit({ uri: projectUri(slug) });
  };
  return { label, undo: () => apply(before, after), redo: () => apply(after, before) };
};
