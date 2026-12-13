import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import { demoStores } from "./fixtures/demo-worker.js";
import manifest from "../.light/app.js";
import bluetooth from "../src/controllers/bluetooth.js";
import { backend } from "../src/lib/backend/index.js";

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

const showDemoChooser = async () => {
  await backend().call.bluetoothChoose("demo", "");
  await until(() => bluetooth.choice.value !== null);
  await opened().find("carlos-bluetooth-picker");
  await opened().settle();
};

/** Record the ids the picker answers with while still answering the backend. @returns {{ answers: string[], restore: () => void }} */
const watchAnswers = () => {
  /** @type {string[]} */
  const answers = [];
  const real = bluetooth.answerChoice.bind(bluetooth);
  /** @param {string} id */
  bluetooth.answerChoice = (id) => {
    answers.push(id);
    real(id);
  };
  return { answers, restore: () => (bluetooth.answerChoice = real) };
};

describe("the Web Bluetooth picker, on the demo backend", () => {
  before(async () => {
    page = await openPage(manifest, { args: { backend: "demo", setup: "skip", boot: "fast", tiles: "dark" }, stores: demoStores() });
  });

  after(async () => {
    await page?.stop();
  });

  it("shows the app asking and the devices a scan finds, and picks the one tapped", async () => {
    await showDemoChooser();
    await opened().shows("Fitness wants a Bluetooth device");
    await opened().shows("JBL Flip 6");
    await opened().shows("Galaxy Watch");
    await opened().shows("Nearby");

    const watch = watchAnswers();
    try {
      const row = document.querySelector('carlos-bluetooth-picker [data-bluetooth="F1:2A:3B:4C:5D:6E"]');
      assert.ok(row instanceof HTMLElement);
      row.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await until(() => bluetooth.choice.value === null);
      assert.deepEqual(watch.answers, ["F1:2A:3B:4C:5D:6E"]);
    } finally {
      watch.restore();
    }
  });

  it("answers with no device when the person cancels", async () => {
    await showDemoChooser();
    const watch = watchAnswers();
    try {
      const cancel = document.querySelector(".bluetooth-picker-cancel");
      assert.ok(cancel instanceof HTMLElement);
      cancel.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await until(() => bluetooth.choice.value === null);
      assert.deepEqual(watch.answers, [""]);
    } finally {
      watch.restore();
    }
  });

  it("names a device Chromium gives no name to, with the end of its address", async () => {
    const emitPageEvent = /** @type {(name: string, value: unknown) => Promise<void>} */ (
      /** @type {unknown} */ (backend().emit)
    );
    await emitPageEvent("bluetoothChoose", {
      promptId: "manual",
      app: "notes",
      name: "Notes",
      devices: [{ id: "AA:BB:CC:DD:EE:FF", name: "" }],
    });
    await until(() => bluetooth.choice.value?.promptId === "manual");
    await opened().find("carlos-bluetooth-picker");
    await opened().shows("Notes wants a Bluetooth device");
    await opened().shows("Unnamed device");
    await opened().shows("EE:FF");
    bluetooth.cancelChoice();
    await until(() => bluetooth.choice.value === null);
  });
});
