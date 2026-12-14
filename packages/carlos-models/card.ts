import T from "@lightstart/light/types";
import { defineModel } from "@lightstart/light/model";
import type { ModelRow } from "@lightstart/light/model";

const card = defineModel("card", {
  $store: "device",
  /** The card it remembers, so the same work is not ready twice. */
  key: T.string({ defaultValue: "" }),
  /** "done" or "dismissed". */
  state: T.string({ defaultValue: "done" }),
  label: T.string({ defaultValue: "" }),
  /** What was done, in one line. */
  title: T.string({ defaultValue: "" }),
  at: T.number({ defaultValue: 0 }),
  /** The action that reverses it, or "" when there is none. */
  undo: T.string({ defaultValue: "" }),
});

/** A card Today finished or dismissed, kept seven days so it does not come back. */
export type CardRow = ModelRow<typeof card>;

export default card;
