import T from "@lightstart/light/types";
import { defineModel } from "@lightstart/light/model";
import type { ModelRow } from "@lightstart/light/model";

const tab = defineModel("tab", {
  $store: "device",
  /** Where the tab sits in the strip, from left to right. */
  order: T.number({ defaultValue: 0 }),
  /** Whether the tab was the one showing when the Browser last changed it. */
  active: T.boolean({ defaultValue: false }),
  /** The address the tab shows. */
  url: T.string({ defaultValue: "" }),
  /** The tab's label: its page title, else its host. */
  title: T.string({ defaultValue: "" }),
  /** The page's own title as it reported it, "" when it reported none. */
  pageTitle: T.string({ defaultValue: "" }),
  /** The page's icon address, "" when it has none. */
  iconUrl: T.string({ defaultValue: "" }),
  /** The tab's zoom, from a quarter to five times. */
  zoom: T.number({ defaultValue: 1 }),
  /** The addresses the tab went through, oldest first. */
  history: T.array({ defaultValue: [] }),
  /** Where in `history` the tab is now. */
  historyAt: T.number({ defaultValue: -1 }),
  /** When the row last changed, in milliseconds since the epoch. */
  updatedAt: T.number({ defaultValue: 0 }),
});

/** One of the Browser's open normal tabs, kept on the device so it comes back at the next start. */
export type TabRow = ModelRow<typeof tab>;

export default tab;
