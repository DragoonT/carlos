import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import { demoStores } from "./fixtures/demo-worker.js";
import manifest from "../.light/app.js";
import apps from "../src/controllers/apps.js";
import host from "../src/controllers/host-api.js";
import tasks from "../src/controllers/tasks.js";
import windows from "../src/controllers/windows.js";
import { act } from "../src/lib/actions.js";
import { todayString } from "../src/lib/tasks.js";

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

const app = {
  id: "posts-contribute",
  kind: /** @type {const} */ ("light"),
  name: "Posts",
  description: "A Light app contributing its tasks.",
  icon: { name: "", url: "", file: "", text: "P", ink: false },
  color: "#c2185b",
  categories: [],
  layouts: /** @type {("phone" | "desktop")[]} */ (["phone", "desktop"]),
  entry: "https://example.com/posts-contribute/",
  window: null,
  adapter: null,
  uses: ["tasks:contribute"],
  version: "1.0.0",
  api: 6,
  lock: null,
  home: null,
  source: /** @type {const} */ ("catalogue"),
  tested: [],
};

/** @returns {import("../src/lib/frame.js").FrameElement} */
const fakeFrame = () => /** @type {import("../src/lib/frame.js").FrameElement} */ (/** @type {unknown} */ ({}));

describe("an app's contributed tasks", () => {
  before(async () => {
    page = await openPage(manifest, { args: { backend: "demo", setup: "skip", boot: "fast", tiles: "dark" }, stores: demoStores() });
  });

  after(async () => {
    await page?.stop();
  });

  it("show under the app's name in Tasks, and Done reaches only that app", async () => {
    await act("apps.install", { app: /** @type {Record<string, unknown>} */ (/** @type {unknown} */ (app)), choice: { granted: ["tasks:contribute"], refused: [], start: false, notifications: false } });
    await until(() => apps.byId(app.id) !== null);
    assert.equal(apps.open(app.id), true);
    await until(() => windows.front.value === "app:" + app.id);
    const record = apps.byId(app.id);
    assert.ok(record !== null);
    /** @type {Array<Record<string, unknown>>} */
    const sent = [];
    const session = host.open(record, fakeFrame(), "https://example.com/", (message) => sent.push(/** @type {Record<string, unknown>} */ (message)));
    /** @param {string} id @param {string} name @param {unknown[]} args */
    const ask = (id, name, args) => host.accept(record.id, session.token + JSON.stringify({ kind: "request", id, name, payload: args }));
    try {
      ask("c1", "tasks.contribute", [{ tasks: [
        { id: "edition", title: "Approve the edition", due: todayString(), route: "/series/1" },
        { id: "post", title: "A post due", due: "2026-01-01" },
      ] }]);
      await until(() => sent.some((message) => message.id === "c1" && message.kind === "response"));
      await until(() => tasks.contributed.value.some((group) => group.tasks.length === 2));

      windows.open("tasks");
      await until(() => windows.front.value === "tasks");
      await opened().find("carlos-app-tasks carlos-tasks-contributed");
      await opened().settle();
      const section = document.querySelector("carlos-app-tasks carlos-tasks-contributed");
      assert.match(section?.textContent ?? "", /From Posts/);
      assert.match(section?.textContent ?? "", /Approve the edition/);
      assert.match(section?.textContent ?? "", /A post due/);

      const row = [...(section?.querySelectorAll("lc-list-row") ?? [])].find((entry) => entry.textContent?.includes("Approve the edition"));
      assert.ok(row instanceof HTMLElement);
      const box = row.querySelector("button.tasks-box");
      assert.ok(box instanceof HTMLElement);
      box.click();
      await until(() => sent.some((message) => message.kind === "event" && message.event === "tasks.done" && /** @type {Record<string, unknown>} */ (message.value)?.id === "edition"));
      assert.equal(sent.filter((message) => message.event === "tasks.done").length, 1);
    } finally {
      host.forget(record.id);
      windows.close("tasks");
      windows.close("app:" + app.id);
      await act("apps.uninstall", { id: app.id });
    }
  });
});
