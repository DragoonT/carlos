/**
 * What the admin's undo stack holds for the open document, as reactive
 * properties a header can bind: whether there is something to undo or redo
 * and what each step is called. The stack itself lives in `@lightstart/admin`;
 * this fragment follows its state and the open uri.
 */
import { defineMixin } from "@lightstart/light/controller";
import { canRedo, canUndo, history, labels } from "../../host/index.js";
import { resourceReverted } from "../../timeline/reverted.js";

/** @import { StudioDocController } from "../controller-types.d.ts" */

export const docHistory = defineMixin(/** @satisfies {ThisType<StudioDocController>} */ ({
  props: {
    canUndo: false,
    canRedo: false,
    undoLabel: "",
    redoLabel: "",
  },

  connected() {
    const refresh = () => this.refreshHistory();
    this.$own([
      canUndo.subscribe(refresh),
      canRedo.subscribe(refresh),
      this.$state.subscribe("activeUri", refresh),
    ]);
    this.refreshHistory();
  },

  refreshHistory() {
    const all = labels();
    this.canUndo = canUndo.value;
    this.canRedo = canRedo.value;
    this.undoLabel = all.at(-1) ?? "";
    this.redoLabel = "";
  },

  /** Reverse the last step of the open document. */
  async undo() {
    if (!this.activeUri) return null;
    await this.flushSave();
    const uri = this.activeUri;
    const done = await history.undo();
    if (done) resourceReverted.emit({ uri });
    return done ? "Undo" : null;
  },

  /** Replay the last undone step of the open document. */
  async redo() {
    if (!this.activeUri) return null;
    await this.flushSave();
    const uri = this.activeUri;
    const done = await history.redo();
    if (done) resourceReverted.emit({ uri });
    return done ? "Redo" : null;
  },
}));
