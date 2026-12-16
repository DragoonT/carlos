import T from "@lightstart/light/types";
import { defineModel } from "@lightstart/light/model";
import type { ModelRow } from "@lightstart/light/model";

const visit = defineModel("visit", {
  $store: "device",
  /** The page's address, as the tab loaded it. */
  url: T.string({ defaultValue: "" }),
  /** The page's title once the page says it, or its host when it does not. */
  title: T.string({ defaultValue: "" }),
  /** The page's host name, without www. */
  host: T.string({ defaultValue: "" }),
  /** When the page finished loading, in milliseconds since the epoch. */
  at: T.number({ defaultValue: 0 }),
});

/** A page the person opened in a tab, kept ninety days and up to five thousand rows. */
export type VisitRow = ModelRow<typeof visit>;

export default visit;
