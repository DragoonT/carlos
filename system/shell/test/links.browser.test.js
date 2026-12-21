import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import { demoStores } from "./fixtures/demo-worker.js";
import manifest from "../.light/app.js";
import links from "../src/controllers/links.js";
import lock from "../src/controllers/lock.js";
import windows from "../src/controllers/windows.js";

/** @import { HostLink } from "../src/lib/links.js" */
/** @import { PairingRecord } from "../src/lib/carlos-keys.js" */

/** @type {Awaited<ReturnType<typeof openPage>> | null} */
let page = null;

const opened = () => {
  if (page === null) throw new Error("the page is not open");
  return page;
};

/**
 * @param {() => boolean} done
 * @param {number} [timeout]
 * @returns {Promise<void>}
 */
const until = async (done, timeout = 4000) => {
  const end = Date.now() + timeout;
  while (!done()) {
    if (Date.now() >= end) throw new Error("the page did not get there in time");
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
};

/** @type {PairingRecord} */
const pairing = {
  id: "c-test",
  url: "http://192.168.15.57:8765",
  hostKey: "aG9zdA==",
  hostName: "Studio",
  phoneId: "phone-1",
  pairedAt: "2026-12-10T12:00:00.000Z",
};

const png = Uint8Array.from(atob("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII="), (char) => char.charCodeAt(0));

/** @type {HostLink[]} */
const rows = [
  {
    id: "l1",
    url: "https://www.example.com/alpha",
    title: "Alpha",
    description: "A first saved link",
    image: "",
    siteName: "Example",
    hasCover: true,
    fetchedMs: 0,
    notes: [],
    tags: ["work"],
    list: "Work",
    state: "unread",
    source: "",
    createdMs: 0,
    updatedMs: 0,
  },
  {
    id: "l2",
    url: "https://news.site.org/beta",
    title: "Beta",
    description: "A second saved link",
    image: "",
    siteName: "",
    hasCover: false,
    fetchedMs: 0,
    notes: [],
    tags: ["home"],
    list: "Work",
    state: "read",
    source: "",
    createdMs: 0,
    updatedMs: 0,
  },
  {
    id: "l3",
    url: "https://www.example.com/gamma",
    title: "Gamma",
    description: "A third saved link",
    image: "",
    siteName: "Example",
    hasCover: true,
    fetchedMs: 0,
    notes: [],
    tags: ["work"],
    list: "Work",
    state: "read",
    source: "",
    createdMs: 0,
    updatedMs: 0,
  },
];

/** @type {Array<{ op: string, change?: unknown, id?: string }>} */
const calls = [];
let offline = false;
let noteCounter = 0;

/** @param {HostLink} row @returns {HostLink} */
const copyLink = (row) => ({ ...row, notes: row.notes.map((note) => ({ ...note })), tags: [...row.tags] });

/** @type {import("../src/controllers/links.js").LinksClient} */
const client = {
  async links() {
    if (offline) throw new Error("The AI host could not be reached: Failed to fetch");
    return rows.map(copyLink);
  },
  async add(change) {
    calls.push({ op: "add", change });
    if (offline) throw new Error("The AI host could not be reached: Failed to fetch");
    const now = Date.now();
    const added = {
      id: "l" + (rows.length + 1),
      url: change.url,
      title: change.title ?? "",
      description: "",
      image: "",
      siteName: "",
      hasCover: false,
      fetchedMs: 0,
      notes: change.note !== undefined && change.note.length > 0 ? [{ id: "n" + ++noteCounter, text: change.note, createdMs: now, updatedMs: now }] : [],
      tags: change.tags === undefined ? [] : [...change.tags],
      list: change.list ?? "",
      state: /** @type {const} */ ("unread"),
      source: "",
      createdMs: now,
      updatedMs: now,
    };
    rows.push(added);
    return copyLink(added);
  },
  async update(change) {
    calls.push({ op: "update", change });
    if (offline) throw new Error("The AI host could not be reached: Failed to fetch");
    const found = rows.find((row) => row.id === change.id);
    if (found === undefined) throw new Error("no such link");
    if (change.url !== undefined) found.url = change.url;
    if (change.title !== undefined) found.title = change.title;
    if (change.tags !== undefined) found.tags = [...change.tags];
    if (change.list !== undefined) found.list = change.list;
    if (change.state !== undefined) found.state = change.state;
    if (change.addNote !== undefined) {
      const now = Date.now();
      found.notes.push({ id: "n" + ++noteCounter, text: change.addNote, createdMs: now, updatedMs: now });
    }
    if (change.editNote !== undefined) {
      const note = found.notes.find((entry) => entry.id === change.editNote?.id);
      if (note !== undefined) {
        note.text = change.editNote.text;
        note.updatedMs = Date.now();
      }
    }
    if (change.removeNote !== undefined) found.notes = found.notes.filter((entry) => entry.id !== change.removeNote);
    found.updatedMs = Date.now();
    return copyLink(found);
  },
  async remove(id) {
    calls.push({ op: "remove", id });
    if (offline) throw new Error("The AI host could not be reached: Failed to fetch");
    const index = rows.findIndex((row) => row.id === id);
    if (index < 0) throw new Error("no link " + id);
    rows.splice(index, 1);
  },
  async cover(id) {
    calls.push({ op: "cover", id });
    if (offline) throw new Error("The AI host could not be reached: Failed to fetch");
    return id === "l1" || id === "l3" ? { type: "image/png", data: png } : null;
  },
  async close() {},
};

/** @returns {{ read: () => Promise<unknown>, save: (value: unknown) => Promise<void> }} */
const memoryStore = () => {
  /** @type {unknown} */
  let saved = null;
  return {
    async read() {
      return saved;
    },
    async save(value) {
      saved = value;
    },
  };
};

const linkCache = memoryStore();
const coverCache = memoryStore();

/** @param {HTMLInputElement} input @param {string} value */
const typeInto = (input, value) => {
  input.value = value;
  input.dispatchEvent(new Event("input", { bubbles: true, composed: true }));
};

describe("the paired computer's links", () => {
  before(async () => {
    page = await openPage(manifest, { args: { backend: "demo", setup: "skip", boot: "fast", tiles: "dark" }, stores: demoStores() });
    links.use({
      pairing: async () => pairing,
      phoneKey: async () => /** @type {import("@carlos/pair").KeyPair} */ ({ publicKey: {}, privateKey: {} }),
      makeClient: () => client,
      cache: /** @type {import("../src/controllers/links.js").LinkCacheStore} */ (linkCache),
      covers: /** @type {import("../src/controllers/links.js").CoverCacheStore} */ (coverCache),
    });
    windows.open("links");
    await opened().find("carlos-app-links");
  });

  after(async () => {
    windows.close("links");
    await page?.stop();
  });

  it("lists links by list with covers from the client", async () => {
    await until(() => links.online.value && links.paired.value && Object.keys(links.covers.value).includes("l1"));
    await opened().settle();
    const app = await opened().find("carlos-app-links");
    await opened().settle();
    assert.match(app.textContent ?? "", /Studio/);
    assert.match(app.textContent ?? "", /Work/);
    assert.match(app.textContent ?? "", /Alpha/);
    assert.match(app.textContent ?? "", /Beta/);
    assert.match(app.textContent ?? "", /Synced \d{2}:\d{2}/);
    const card = [...app.querySelectorAll("button.links-card")].find((entry) => entry.textContent?.includes("Alpha"));
    assert.ok(card instanceof HTMLElement);
    const cover = card.querySelector("img.links-cover");
    assert.ok(cover instanceof HTMLImageElement);
    assert.match(cover.src, /^blob:/);
    assert.equal(calls.filter((call) => call.op === "cover" && call.id === "l1").length, 1);
    assert.equal(calls.filter((call) => call.op === "cover" && call.id === "l2").length, 0);
  });

  it("filters links by a tag", async () => {
    const app = await opened().find("carlos-app-links");
    await opened().settle();
    const chip = [...app.querySelectorAll("button.links-tagchip")].find((entry) => entry.textContent?.includes("home"));
    assert.ok(chip instanceof HTMLButtonElement);
    chip.click();
    await until(() => links.tag.value === "home");
    await opened().settle();
    const cards = [...app.querySelectorAll("button.links-card")].map((entry) => entry.textContent ?? "");
    assert.equal(cards.some((text) => text.includes("Beta")), true);
    assert.equal(cards.some((text) => text.includes("Alpha")), false);
    const all = [...app.querySelectorAll("button.links-tagchip")].find((entry) => entry.textContent?.includes("All"));
    assert.ok(all instanceof HTMLButtonElement);
    all.click();
    await until(() => links.tag.value === null);
  });

  it("a link's page has its actions in the top bar and no back button of its own", async () => {
    const app = await opened().find("carlos-app-links");
    await opened().settle();
    const card = [...app.querySelectorAll("button.links-card")].find((entry) => entry.textContent?.includes("Alpha"));
    assert.ok(card instanceof HTMLButtonElement);
    card.click();
    await until(() => links.selectedId.value === "l1");
    await opened().settle();
    const labels = [...app.querySelectorAll("carlos-command-bar button")].map((entry) => entry.getAttribute("aria-label"));
    assert.deepEqual(labels, ["Open", "Mark read", "Archive", "Remove"]);
    assert.equal(app.querySelector(".links-back"), null);
    assert.equal(app.querySelector(".links-detail .links-actions"), null);
    lock.unlock();
    await until(() => !lock.locked.value);
    windows.back();
    await until(() => links.selectedId.value === null);
  });

  it("opening a link marks it read", async () => {
    const app = await opened().find("carlos-app-links");
    await opened().settle();
    const card = [...app.querySelectorAll("button.links-card")].find((entry) => entry.textContent?.includes("Alpha"));
    assert.ok(card instanceof HTMLButtonElement);
    card.click();
    await until(() => links.selectedId.value === "l1");
    await opened().settle();
    const open = [...app.querySelectorAll("carlos-command-bar button")].find((entry) => entry.getAttribute("aria-label") === "Open");
    assert.ok(open instanceof HTMLButtonElement);
    open.click();
    await until(() => calls.some((call) => call.op === "update" && /** @type {import("../src/controllers/links.js").HostLinkUpdate} */ (call.change).id === "l1" && /** @type {import("../src/controllers/links.js").HostLinkUpdate} */ (call.change).state === "read"));
    await until(() => links.links.value.find((row) => row.id === "l1")?.state === "read");
    windows.close("browser");
    await opened().settle();
  });

  it("adds, edits and removes a note on the link page", async () => {
    const app = await opened().find("carlos-app-links");
    await opened().settle();
    const addInput = [...app.querySelectorAll("lc-input input")].find((entry) => entry.getAttribute("aria-label") === "Add a note");
    assert.ok(addInput instanceof HTMLInputElement);
    typeInto(addInput, "A new note");
    await until(() => links.noteDraft.value === "A new note");
    await opened().settle();
    const addButton = [...app.querySelectorAll("button")].find((entry) => entry.getAttribute("aria-label") === "Add note");
    assert.ok(addButton instanceof HTMLButtonElement);
    addButton.click();
    await until(() => calls.some((call) => call.op === "update" && /** @type {import("../src/controllers/links.js").HostLinkUpdate} */ (call.change).addNote === "A new note"));
    await until(() => (links.links.value.find((row) => row.id === "l1")?.notes.length ?? 0) === 1);
    await opened().settle();
    assert.match(app.textContent ?? "", /A new note/);

    const edit = [...app.querySelectorAll("button")].find((entry) => entry.getAttribute("aria-label") === "Edit note");
    assert.ok(edit instanceof HTMLButtonElement);
    edit.click();
    await until(() => links.editingNote.value !== null);
    await opened().settle();
    const noteInput = [...app.querySelectorAll("lc-input input")].find((entry) => entry.getAttribute("aria-label") === "Note");
    assert.ok(noteInput instanceof HTMLInputElement);
    typeInto(noteInput, "An edited note");
    await until(() => links.editingNote.value?.text === "An edited note");
    const save = [...app.querySelectorAll("button")].find((entry) => entry.getAttribute("aria-label") === "Save note");
    assert.ok(save instanceof HTMLButtonElement);
    save.click();
    await until(() => calls.some((call) => call.op === "update" && /** @type {import("../src/controllers/links.js").HostLinkUpdate} */ (call.change).editNote?.text === "An edited note"));
    await until(() => links.links.value.find((row) => row.id === "l1")?.notes[0]?.text === "An edited note");
    await opened().settle();
    assert.match(app.textContent ?? "", /An edited note/);

    const remove = [...app.querySelectorAll("button")].find((entry) => entry.getAttribute("aria-label") === "Remove note");
    assert.ok(remove instanceof HTMLButtonElement);
    remove.click();
    await until(() => calls.some((call) => call.op === "update" && /** @type {import("../src/controllers/links.js").HostLinkUpdate} */ (call.change).removeNote !== undefined));
    await until(() => (links.links.value.find((row) => row.id === "l1")?.notes.length ?? 1) === 0);
  });

  it("archiving a link sends archived", async () => {
    links.clearSelection();
    await opened().settle();
    const app = await opened().find("carlos-app-links");
    const card = [...app.querySelectorAll("button.links-card")].find((entry) => entry.textContent?.includes("Beta"));
    assert.ok(card instanceof HTMLButtonElement);
    card.click();
    await until(() => links.selectedId.value === "l2");
    await opened().settle();
    const archive = [...app.querySelectorAll("carlos-command-bar button")].find((entry) => entry.getAttribute("aria-label") === "Archive");
    assert.ok(archive instanceof HTMLButtonElement);
    archive.click();
    await until(() => calls.some((call) => call.op === "update" && /** @type {import("../src/controllers/links.js").HostLinkUpdate} */ (call.change).id === "l2" && /** @type {import("../src/controllers/links.js").HostLinkUpdate} */ (call.change).state === "archived"));
    await until(() => links.links.value.find((row) => row.id === "l2")?.state === "archived");
    links.clearSelection();
    await opened().settle();
  });

  it("adds a link with tags split and its note from the sheet", async () => {
    const app = await opened().find("carlos-app-links");
    await opened().settle();
    const command = [...app.querySelectorAll("carlos-command-bar button")].find((entry) => entry.getAttribute("aria-label") === "Add link");
    assert.ok(command instanceof HTMLButtonElement);
    command.click();
    await until(() => links.sheet.value !== null);
    await opened().settle();
    const sheet = await opened().find("carlos-sheet");
    await opened().settle();
    const inputs = [...sheet.querySelectorAll("lc-input input")];
    assert.equal(inputs.length, 5);
    const [url, title, tags, list, note] = inputs;
    assert.ok(url instanceof HTMLInputElement);
    assert.ok(title instanceof HTMLInputElement);
    assert.ok(tags instanceof HTMLInputElement);
    assert.ok(list instanceof HTMLInputElement);
    assert.ok(note instanceof HTMLInputElement);
    typeInto(url, "https://example.org/new");
    typeInto(title, "A new link");
    typeInto(tags, "work, reading later");
    typeInto(list, "Reading");
    typeInto(note, "Read this tonight");
    await until(() => links.sheet.value?.url === "https://example.org/new" && links.sheet.value?.note === "Read this tonight");
    await opened().settle();
    const currentSheet = await opened().find("carlos-sheet");
    const add = [...currentSheet.querySelectorAll("button.links-btn")].find((entry) => entry.getAttribute("aria-label") === "Add");
    assert.ok(add instanceof HTMLButtonElement);
    add.click();
    await until(() => calls.some((call) => call.op === "add"));
    const added = /** @type {import("../src/controllers/links.js").HostLinkAdd} */ (calls.find((call) => call.op === "add")?.change);
    assert.equal(added.url, "https://example.org/new");
    assert.equal(added.title, "A new link");
    assert.deepEqual(added.tags, ["work", "reading", "later"]);
    assert.equal(added.list, "Reading");
    assert.equal(added.note, "Read this tonight");
    await until(() => links.sheet.value === null);
  });

  it("cancelling a link removal leaves the link", async () => {
    await until(() => links.online.value);
    const app = await opened().find("carlos-app-links");
    await opened().settle();
    await until(() => Object.keys(links.covers.value).includes("l3"));
    const card = [...app.querySelectorAll("button.links-card")].find((entry) => entry.textContent?.includes("Gamma"));
    assert.ok(card instanceof HTMLButtonElement);
    card.click();
    await until(() => links.selectedId.value === "l3");
    await opened().settle();
    const remove = [...app.querySelectorAll("carlos-command-bar button")].find((entry) => entry.getAttribute("aria-label") === "Remove");
    assert.ok(remove instanceof HTMLButtonElement);
    remove.click();
    await until(() => links.removeId.value === "l3");
    await opened().settle();
    const sheet = await opened().find("carlos-sheet");
    await opened().settle();
    assert.match(sheet.textContent ?? "", /Remove takes the link away from every device/);
    assert.match(sheet.textContent ?? "", /Archive keeps it/);
    const cancel = [...sheet.querySelectorAll("button.links-btn")].find((entry) => entry.getAttribute("aria-label") === "Cancel");
    assert.ok(cancel instanceof HTMLButtonElement);
    cancel.click();
    await until(() => links.removeId.value === null);
    await new Promise((resolve) => setTimeout(resolve, 50));
    assert.equal(calls.some((call) => call.op === "remove"), false);
    assert.equal(links.links.value.some((row) => row.id === "l3"), true);
    assert.equal(links.selectedId.value, "l3");
  });

  it("removing a link asks, then removes it and its cached cover", async () => {
    await until(() => links.online.value && links.selectedId.value === "l3");
    const app = await opened().find("carlos-app-links");
    await opened().settle();
    const remove = [...app.querySelectorAll("carlos-command-bar button")].find((entry) => entry.getAttribute("aria-label") === "Remove");
    assert.ok(remove instanceof HTMLButtonElement);
    remove.click();
    await until(() => links.removeId.value === "l3");
    await opened().settle();
    const sheet = await opened().find("carlos-sheet");
    await opened().settle();
    assert.match(sheet.textContent ?? "", /Remove takes the link away from every device/);
    const confirm = [...sheet.querySelectorAll("button.links-btn")].find((entry) => entry.getAttribute("aria-label") === "Remove");
    assert.ok(confirm instanceof HTMLButtonElement);
    confirm.click();
    await until(() => calls.some((call) => call.op === "remove" && call.id === "l3"));
    await until(() => !links.links.value.some((row) => row.id === "l3"));
    await until(() => links.selectedId.value === null && links.removeId.value === null);
    await opened().settle();
    const updated = await opened().find("carlos-app-links");
    await opened().settle();
    assert.equal([...updated.querySelectorAll("button.links-card")].some((entry) => entry.textContent?.includes("Gamma")), false);
    assert.equal(Object.prototype.hasOwnProperty.call(links.covers.value, "l3"), false);
    let saved = await coverCache.read();
    const deadline = Date.now() + 2000;
    while (
      saved !== null &&
      typeof saved === "object" &&
      Object.prototype.hasOwnProperty.call(saved, "l3") &&
      Date.now() < deadline
    ) {
      await new Promise((resolve) => setTimeout(resolve, 20));
      saved = await coverCache.read();
    }
    assert.ok(saved !== null && typeof saved === "object");
    assert.equal(Object.prototype.hasOwnProperty.call(saved, "l3"), false);
  });

  it("shows cached links and covers offline, read only", async () => {
    offline = true;
    windows.close("links");
    await opened().settle();
    windows.open("links");
    await opened().find("carlos-app-links");
    await until(() => links.paired.value && !links.online.value && links.syncedAt.value > 0 && Object.keys(links.covers.value).includes("l1"));
    await opened().settle();
    const app = await opened().find("carlos-app-links");
    await opened().settle();
    assert.match(app.textContent ?? "", /Alpha/);
    assert.match(app.textContent ?? "", /Offline, last synced \d{2}:\d{2}/);
    const card = [...app.querySelectorAll("button.links-card")].find((entry) => entry.textContent?.includes("Alpha"));
    assert.ok(card instanceof HTMLButtonElement);
    const cover = card.querySelector("img.links-cover");
    assert.ok(cover instanceof HTMLImageElement);
    assert.match(cover.src, /^blob:/);
    card.click();
    await until(() => links.selectedId.value === "l1");
    await opened().settle();
    const mark = [...app.querySelectorAll("carlos-command-bar button")].find((entry) => entry.getAttribute("aria-label") === "Mark unread");
    assert.ok(mark instanceof HTMLButtonElement);
    assert.equal(mark.disabled, true);
    const archive = [...app.querySelectorAll("carlos-command-bar button")].find((entry) => entry.getAttribute("aria-label") === "Archive");
    assert.ok(archive instanceof HTMLButtonElement);
    assert.equal(archive.disabled, true);
    const remove = [...app.querySelectorAll("carlos-command-bar button")].find((entry) => entry.getAttribute("aria-label") === "Remove");
    assert.ok(remove instanceof HTMLButtonElement);
    assert.equal(remove.disabled, true);
    const noteInput = [...app.querySelectorAll("lc-input input")].find((entry) => entry.getAttribute("aria-label") === "Add a note");
    assert.ok(noteInput instanceof HTMLInputElement);
    assert.equal(noteInput.disabled, true);
    const before = calls.filter((call) => call.op === "update").length;
    const beforeRemove = calls.filter((call) => call.op === "remove").length;
    mark.click();
    archive.click();
    remove.click();
    await new Promise((resolve) => setTimeout(resolve, 50));
    assert.equal(calls.filter((call) => call.op === "update").length, before);
    assert.equal(calls.filter((call) => call.op === "remove").length, beforeRemove);
    offline = false;
  });

  it("without a pairing it shows where to pair", async () => {
    links.use({ pairing: async () => null });
    windows.close("links");
    await opened().settle();
    windows.open("links");
    await opened().find("carlos-app-links");
    await until(() => !links.paired.value);
    await opened().settle();
    const app = await opened().find("carlos-app-links");
    const line = app.querySelector(".links-unpaired");
    assert.ok(line instanceof HTMLElement);
    assert.match(line.textContent ?? "", /paired computer/);
    assert.match(line.textContent ?? "", /Settings/);
  });
});
