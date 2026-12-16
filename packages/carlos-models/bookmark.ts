import T from "@lightstart/light/types";
import { defineModel } from "@lightstart/light/model";
import type { ModelRow } from "@lightstart/light/model";

const bookmark = defineModel("bookmark", {
  $store: "device",
  /** The page's address. */
  url: T.string({ defaultValue: "" }),
  /** The page's title, or its host when it has none. */
  title: T.string({ defaultValue: "" }),
  /** The page's host name, without www. */
  host: T.string({ defaultValue: "" }),
  /** When the person saved it, in milliseconds since the epoch. */
  at: T.number({ defaultValue: 0 }),
  /** Whether the page is waiting to be read later rather than kept as one of the person's sites. */
  readLater: T.boolean({ defaultValue: false }),
  /** Whether the person has already opened a page saved to read later. */
  read: T.boolean({ defaultValue: false }),
});

/** A page the person bookmarked or saved to read later. */
export type BookmarkRow = ModelRow<typeof bookmark>;

export default bookmark;
