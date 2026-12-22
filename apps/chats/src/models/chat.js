/**
 * @file A chat as the app keeps it: what a row of the list draws, from the engine's own list.
 * `picture` is a small copy the app keeps, asked for at `pictureAt`; "" for a chat without one.
 */
import T from "@lightstart/light/types";
import { defineModel } from "@lightstart/light/model";

const chat = defineModel("chat", {
  name: T.string({ defaultValue: "" }),
  picture: T.string({ defaultValue: "" }),
  pictureAt: T.number({ defaultValue: 0 }),
  group: T.boolean({ defaultValue: false }),
  last: T.string({ defaultValue: "" }),
  lastKind: T.string({ defaultValue: "" }),
  at: T.number({ defaultValue: 0, index: true }),
  unread: T.number({ defaultValue: 0 }),
  pinned: T.boolean({ defaultValue: false }),
  muted: T.boolean({ defaultValue: false }),
  draft: T.string({ defaultValue: "" }),
  archived: T.boolean({ defaultValue: false }),
});

/** @typedef {import("@lightstart/light/model").ModelRow<typeof chat>} Chat */

export default chat;
