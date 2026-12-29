import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { appList, appOfWindow, idOfWindow, textOn, windowEntry, windowId, DEFAULT_HEIGHT, DEFAULT_WIDTH, PHONE_WINDOW_HEIGHT, PHONE_WINDOW_WIDTH } from "../src/lib/installed.js";
import { MIN_HEIGHT, MIN_WIDTH } from "../src/lib/desktop.js";

/** @import { Installed } from "../../backend/contract.ts" */

/**
 * @param {string} id
 * @param {string} name
 * @param {Partial<Installed>} [changes]
 * @returns {Installed}
 */
const record = (id, name, changes = {}) => ({
  id,
  kind: "site",
  name,
  description: "",
  icon: { name: "", url: "", file: "", text: "", ink: false },
  color: "#128c4a",
  categories: [],
  layouts: ["phone", "desktop"],
  entry: "https://example.com/",
  window: null,
  adapter: null,
  uses: [],
  version: "",
  lock: null,
  home: null,
  source: "catalogue",
  tested: [],
  granted: [],
  refused: [],
  start: false,
  notifications: false,
  addedAt: 1,
  updatedAt: 1,
  ...changes,
});

describe("window ids", () => {
  it("names an installed app's window app:<id>", () => {
    assert.equal(windowId("whatsapp"), "app:whatsapp");
    assert.equal(idOfWindow("app:whatsapp"), "whatsapp");
  });

  it("does not read a shell app's id as an installed one", () => {
    assert.equal(idOfWindow("browser"), null);
    assert.equal(appOfWindow("browser", [record("whatsapp", "WhatsApp")]), null);
  });

  it("finds the installed app a window names", () => {
    const whatsapp = record("whatsapp", "WhatsApp");
    assert.equal(appOfWindow("app:whatsapp", [whatsapp]), whatsapp);
    assert.equal(appOfWindow("app:lichess", [whatsapp]), null);
  });
});

describe("the window an installed app opens", () => {
  it("takes the shell's default size when the record has none", () => {
    assert.deepEqual(windowEntry(record("whatsapp", "WhatsApp")), { name: "WhatsApp", width: DEFAULT_WIDTH, height: DEFAULT_HEIGHT, minWidth: MIN_WIDTH, minHeight: MIN_HEIGHT, resizable: true });
  });

  it("takes the record's window when it has one", () => {
    const entry = windowEntry(record("whatsapp", "WhatsApp", { window: { width: 900, height: 700, bare: false } }));
    assert.deepEqual(entry, { name: "WhatsApp", width: 900, height: 700, minWidth: MIN_WIDTH, minHeight: MIN_HEIGHT, resizable: true });
  });

  it("takes the record's minimum size and whether it resizes", () => {
    const entry = windowEntry(record("whatsapp", "WhatsApp", { window: { width: 900, height: 700, bare: false, minWidth: 500, minHeight: 400, resizable: false } }));
    assert.deepEqual(entry, { name: "WhatsApp", width: 900, height: 700, minWidth: 500, minHeight: 400, resizable: false });
  });

  it("opens a phone-only app in a fixed phone-shaped window on a desktop", () => {
    const entry = windowEntry(record("phone-only", "Phone Only", { layouts: ["phone"] }), "desktop");
    assert.deepEqual(entry, { name: "Phone Only", width: PHONE_WINDOW_WIDTH, height: PHONE_WINDOW_HEIGHT, minWidth: MIN_WIDTH, minHeight: MIN_HEIGHT, resizable: false });
    assert.equal(windowEntry(record("phone-only", "Phone Only", { layouts: ["phone"] }), "phone").resizable, true);
    assert.equal(windowEntry(record("both", "Both", { layouts: ["phone", "desktop"] }), "desktop").width, DEFAULT_WIDTH);
  });
});

describe("the list people see", () => {
  it("holds the shell's apps and the installed ones, by name", () => {
    const shell = [
      { id: "browser", name: "Browser" },
      { id: "camera", name: "Camera" },
      { id: "files", name: "Files" },
    ];
    const list = appList(shell, [record("whatsapp", "WhatsApp"), record("lichess", "Lichess")]);
    assert.deepEqual(list.slice(0, 3).map((entry) => entry.name), ["Browser", "Camera", "Files"]);
    assert.deepEqual(list.filter((entry) => entry.installed !== undefined).map((entry) => entry.name), ["Lichess", "WhatsApp"]);
    assert.equal(list.find((entry) => entry.name === "Browser")?.app, "browser");
  });
});

describe("text on a tile", () => {
  it("turns white text dark and dark text light", () => {
    assert.equal(textOn("#ffffff"), "#14161c");
    assert.equal(textOn("#000000"), "#ffffff");
    assert.equal(textOn(""), "#ffffff");
  });
});
