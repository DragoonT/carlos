import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import { demoStores } from "./fixtures/demo-worker.js";
import manifest from "../.light/app.js";
import apps from "../src/controllers/apps.js";
import lock from "../src/controllers/lock.js";
import today from "../src/controllers/today.js";
import windows from "../src/controllers/windows.js";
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

/**
 * One option of the page's pivots.
 * @param {string} name
 * @returns {Promise<HTMLElement>}
 */
const option = async (name) => {
  const group = await opened().find('carlos-app-today [role="radiogroup"][aria-label="Today views"]');
  const radio = [...group.querySelectorAll('[role="radio"]')].find((entry) => entry.textContent?.trim() === name);
  if (!(radio instanceof HTMLElement)) throw new Error("no pivot " + name);
  return radio;
};

/**
 * The button with this word in the card that holds the title.
 * @param {string} title
 * @param {string} word
 * @returns {HTMLElement}
 */
const action = (title, word) => {
  const card = [...document.querySelectorAll("carlos-app-today .today-card, carlos-app-today .today-done")].find((entry) => entry.textContent?.includes(title));
  if (card === undefined) throw new Error("no card " + title);
  const button = [...card.querySelectorAll("button")].find((entry) => entry.textContent?.trim() === word);
  if (!(button instanceof HTMLElement)) throw new Error("no " + word + " in " + title);
  return button;
};

describe("Today, on the demo backend", () => {
  before(async () => {
    page = await openPage(manifest, { args: { backend: "demo", setup: "skip", boot: "fast", tiles: "dark" }, stores: demoStores() });
    lock.unlock();
    await until(() => apps.installed.value.length > 0);
    windows.open("today");
    await opened().find("carlos-app-today");
    await opened().settle();
  });

  after(async () => {
    await page?.stop();
  });

  it("says when nothing has been finished yet", async () => {
    (await option("done")).click();
    await opened().settle();
    await opened().shows("Nothing finished yet today.");
    (await option("all")).click();
    await opened().settle();
  });

  it("marks a seeded task done, keeps its row with Undo, and brings it back", async () => {
    const title = "Today's page task " + String(Date.now());
    await task.add({ title, due: todayString(), today: true });
    await until(() => today.cards.value.some((card) => card.title === title));
    const card = today.cards.value.find((entry) => entry.title === title);
    assert.ok(card !== undefined);
    await opened().settle();
    await opened().shows(title);

    action(title, "Mark as done").click();
    await until(() => today.finished.value.some((row) => row.key === card?.id));
    assert.equal(today.cards.value.some((entry) => entry.id === card?.id), false);
    await opened().settle();

    (await option("done")).click();
    await opened().settle();
    await opened().shows(title);
    action(title, "Undo").click();
    await until(() => today.cards.value.some((entry) => entry.id === card?.id));
    assert.equal(today.finished.value.some((entry) => entry.key === card?.id), false);
  });

  it("asks before calling back, and does not finish the card on the ask", async () => {
    const number = "+5511999800" + String(Math.floor(Math.random() * 1000)).padStart(3, "0");
    await call.add({ number, name: "Zara", missed: true, direction: "in", at: Date.now() });
    await until(() => today.cards.value.some((entry) => entry.title === "Zara called"));
    const card = today.cards.value.find((entry) => entry.title === "Zara called");
    assert.ok(card !== undefined);
    (await option("all")).click();
    await opened().settle();

    action("Zara called", "Call back").click();
    await opened().settle();
    const question = document.querySelector("carlos-app-today .today-question");
    assert.match(question?.textContent ?? "", /Call Zara now\?/);
    assert.equal(today.finished.value.some((row) => row.key === card?.id), false);

    action("Zara called", "Cancel").click();
    await until(() => today.asking.value === null);
  });
});
