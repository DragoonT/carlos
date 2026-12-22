import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { QUICK_MAX, actionsFor, groupedActions, narrowedActions, shownActions } from "../src/lib/quick-actions.js";

const chain = [
  { type: "message", declared: true, id: "m1", label: "Bring the book you mentioned", text: "Bring the book you mentioned" },
  { type: "conversation", declared: true, id: "ana", label: "Ana" },
  { type: "page", declared: false, label: "" },
];

const pageChain = [
  { type: "text", declared: false, label: "", text: "A paragraph" },
  { type: "page", declared: false, label: "" },
];

const offers = [
  { id: "messages__reply", title: "Reply", app: "messages", appName: "Messages", takes: ["message"] },
  { id: "messages__forward", title: "Forward", app: "messages", appName: "Messages", takes: ["message"] },
  { id: "messages__copy", title: "Copy the text", app: "messages", appName: "Messages", takes: ["message"] },
  { id: "messages__summarize", title: "Summarize chat", app: "messages", appName: "Messages", takes: ["conversation"] },
  { id: "messages__mute", title: "Mute Ana", app: "messages", appName: "Messages", takes: ["conversation"] },
  { id: "tasks__remind", title: "Remind me", app: "tasks", appName: "Tasks", takes: ["text"] },
  { id: "notes__save", title: "Save as a note", app: "notes", appName: "Notes", takes: ["text", "image"] },
  { id: "calendar__add", title: "Add to calendar", app: "calendar", appName: "Calendar", takes: ["text"] },
  { id: "files__save", title: "Save as a file", app: "files", appName: "Files", takes: ["text", "image"] },
  { id: "carlos__translate", title: "Translate", app: "carlos", appName: "Carlos", takes: ["text"], own: true },
  { id: "gallery__edit", title: "Edit", app: "gallery", appName: "Gallery", takes: ["photo"] },
];

/** @param {import("../src/lib/quick-actions.js").QuickAction[]} actions @returns {string[]} */
const titles = (actions) => actions.map((action) => action.title);

describe("actionsFor", () => {
  it("orders the front app, then other apps, then Carlos's own", () => {
    const actions = actionsFor(chain, offers, "messages");
    assert.deepEqual(titles(actions), [
      "Reply",
      "Forward",
      "Copy the text",
      "Summarize chat",
      "Mute Ana",
      "Remind me",
      "Save as a note",
      "Add to calendar",
      "Save as a file",
      "Translate",
    ]);

    const reply = actions.find((action) => action.title === "Reply");
    assert.equal(reply?.level, 0);
    assert.equal(reply?.front, true);
    const summarize = actions.find((action) => action.title === "Summarize chat");
    assert.equal(summarize?.level, 1);
    const remind = actions.find((action) => action.title === "Remind me");
    assert.equal(remind?.level, 0);
    assert.equal(remind?.front, false);
    const translate = actions.find((action) => action.title === "Translate");
    assert.equal(translate?.own, true);
  });

  it("puts Carlos's own first when no action is from the front app", () => {
    const actions = actionsFor(pageChain, offers, null);
    assert.deepEqual(titles(actions), [
      "Translate",
      "Remind me",
      "Save as a note",
      "Add to calendar",
      "Save as a file",
    ]);
    const groups = groupedActions(actions);
    assert.equal(groups.length, 2);
    assert.equal(groups[0]?.key, "level");
    assert.equal(groups[0]?.level, 0);
    assert.deepEqual(titles(groups[0]?.actions ?? []), ["Translate"]);
    assert.equal(groups[1]?.key, "apps");
    assert.equal(groups[1]?.level, null);
    assert.deepEqual(titles(groups[1]?.actions ?? []), [
      "Remind me",
      "Save as a note",
      "Add to calendar",
      "Save as a file",
    ]);
  });

  it("drops an offer listed twice with the same id", () => {
    const doubled = [...offers, offers[5]];
    const actions = actionsFor(chain, doubled, "messages");
    assert.equal(actions.filter((action) => action.id === "tasks__remind").length, 1);
    assert.deepEqual(titles(actions), titles(actionsFor(chain, offers, "messages")));
  });

  it("gives no action for an empty chain", () => {
    assert.deepEqual(actionsFor([], offers, "messages"), []);
  });
});

describe("shownActions", () => {
  it("shows QUICK_MAX - 1 and More when there are more than QUICK_MAX", () => {
    const actions = actionsFor(chain, offers, "messages");
    const shown = shownActions(actions);
    assert.equal(QUICK_MAX, 6);
    assert.deepEqual(titles(shown.actions), ["Reply", "Forward", "Copy the text", "Summarize chat", "Mute Ana"]);
    assert.equal(shown.more, true);
  });

  it("shows all of them when there are QUICK_MAX or fewer", () => {
    const actions = actionsFor(chain, offers, "messages").slice(0, QUICK_MAX);
    const shown = shownActions(actions);
    assert.equal(shown.actions.length, 6);
    assert.equal(shown.more, false);
  });
});

describe("groupedActions", () => {
  it("groups front and own actions by level, then the other apps", () => {
    const actions = actionsFor(chain, offers, "messages");
    const groups = groupedActions(actions);
    assert.equal(groups.length, 3);
    assert.deepEqual(
      groups.map((group) => [group.key, group.level]),
      [["level", 0], ["level", 1], ["apps", null]],
    );
    assert.deepEqual(titles(groups[0]?.actions ?? []), ["Reply", "Forward", "Copy the text", "Translate"]);
    assert.deepEqual(titles(groups[1]?.actions ?? []), ["Summarize chat", "Mute Ana"]);
    assert.deepEqual(titles(groups[2]?.actions ?? []), [
      "Remind me",
      "Save as a note",
      "Add to calendar",
      "Save as a file",
    ]);
  });
});

describe("narrowedActions", () => {
  const actions = actionsFor(chain, offers, "messages");

  it("keeps actions with a word starting with the typed word", () => {
    assert.deepEqual(titles(narrowedActions(actions, "save")), ["Save as a note", "Save as a file"]);
    assert.deepEqual(titles(narrowedActions(actions, "SAVE f")), ["Save as a file"]);
  });

  it("keeps all for empty or blank typing and none for an unknown word", () => {
    assert.deepEqual(narrowedActions(actions, ""), actions);
    assert.deepEqual(narrowedActions(actions, "   "), actions);
    assert.deepEqual(narrowedActions(actions, "xyz"), []);
  });

  it("ignores accents in both the title and the typing", () => {
    /** @param {string} title */
    const action = (title) => ({
      id: title,
      title,
      app: "x",
      appName: "X",
      level: 0,
      front: false,
      own: false,
    });
    assert.deepEqual(titles(narrowedActions([action("Lembrar-me")], "lembr")), ["Lembrar-me"]);
    assert.deepEqual(titles(narrowedActions([action("Café")], "cafe")), ["Café"]);
    assert.deepEqual(titles(narrowedActions([action("Cafe")], "café")), ["Cafe"]);
  });
});
