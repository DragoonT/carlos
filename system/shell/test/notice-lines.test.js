import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { noticeLines } from "../src/lib/notice-lines.js";

/** @param {Partial<import("../src/controllers/notifications.js").Notice>} patch */
const notice = (patch) => ({ id: "n", app: "chats", appName: "Chats", title: "Ana", text: "hello", onOpen: null, actions: [], record: null, answer: false, ...patch });

describe("the notifications that wait, as lines of the home", () => {
  it("has one line for each app, with the newest and how many more", () => {
    const lines = noticeLines([notice({}), notice({ app: "notes", appName: "Notes", title: "", text: "Buy bread" }), notice({ title: "Bia" })], () => true);
    assert.deepEqual(lines, [
      { app: "chats", appName: "Chats", label: "Chats", text: "Ana: hello · +1" },
      { app: "notes", appName: "Notes", label: "Notes", text: "Buy bread" },
    ]);
  });

  it("leaves out Messages, an answer to the person, and an app that cannot be opened", () => {
    assert.deepEqual(noticeLines([notice({ app: "messages" }), notice({ answer: true }), notice({ app: "gone" })], (app) => app !== "gone"), []);
  });

  it("stops at three apps", () => {
    assert.equal(noticeLines(["a", "b", "c", "d"].map((app) => notice({ app })), () => true).length, 3);
  });
});
