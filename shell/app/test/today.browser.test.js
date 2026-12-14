import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import { demoStores } from "./fixtures/demo-worker.js";
import manifest from "../.light/app.js";
import today from "../src/controllers/today.js";
import { todayString } from "../src/lib/tasks.js";
import call from "../src/models/call.js";
import task from "../src/models/task.js";

/** @type {Awaited<ReturnType<typeof openPage>> | null} */
let page = null;

const opened = () => {
  if (page === null) throw new Error("the page is not open");
  return page;
};

/**
 * @param {() => boolean} check
 * @param {number} [timeout]
 * @returns {Promise<void>}
 */
const until = async (check, timeout = 4000) => {
  const end = Date.now() + timeout;
  for (;;) {
    if (check()) return;
    if (Date.now() >= end) throw new Error("timed out waiting");
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
};

describe("Today, on the demo backend", () => {
  before(async () => {
    page = await openPage(manifest, { args: { backend: "demo", setup: "skip", boot: "fast", tiles: "dark" }, stores: demoStores() });
  });

  after(async () => {
    await page?.stop();
  });

  it("marks a task done, keeps the finished row with undo, and brings it back", async () => {
    const title = "Today's test task " + String(Date.now());
    await task.add({ title, due: todayString(), today: true });
    await until(() => today.cards.value.some((card) => card.title === title));
    const card = today.cards.value.find((entry) => entry.title === title);
    assert.ok(card !== undefined);
    assert.equal(card.source, "tasks");

    today.act(card.id, "done");
    await until(() => today.finished.value.some((row) => row.key === card.id));
    assert.equal(today.cards.value.some((entry) => entry.id === card.id), false);
    const row = today.finished.value.find((entry) => entry.key === card.id);
    assert.ok(row !== undefined);
    assert.equal(row.undo, true);

    await today.undo(card.id);
    await until(() => today.cards.value.some((entry) => entry.id === card.id));
    assert.equal(today.finished.value.some((entry) => entry.key === card.id), false);
  });

  it("asks before calling back, and places the call only on confirm", async () => {
    const number = "+5511999900" + String(Math.floor(Math.random() * 1000)).padStart(3, "0");
    await call.add({ number, name: "Zara", missed: true, direction: "in", at: Date.now() });
    await until(() => today.cards.value.some((entry) => entry.title === "Zara called"));
    const card = today.cards.value.find((entry) => entry.title === "Zara called");
    assert.ok(card !== undefined);

    today.act(card.id, "call");
    assert.notEqual(today.asking.value, null);
    assert.deepEqual(today.asking.value, { card: card.id, action: "call", input: "" });
    await opened().settle();
    assert.equal(today.finished.value.some((row) => row.key === card.id), false);

    today.confirm();
    await until(() => today.finished.value.some((row) => row.key === card.id));
    assert.equal(today.asking.value, null);
    const row = today.finished.value.find((entry) => entry.key === card.id);
    assert.ok(row !== undefined);
    assert.equal(row.title, "Called Zara back");
    assert.equal(row.undo, false);
  });
});
