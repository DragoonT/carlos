import { after, before, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import { demoStores } from "./fixtures/demo-worker.js";
import manifest from "../.light/app.js";
import apps from "../src/controllers/apps.js";
import lock from "../src/controllers/lock.js";
import settings from "../src/controllers/settings.js";
import windows from "../src/controllers/windows.js";
import { act } from "../src/lib/actions.js";

/** @type {Awaited<ReturnType<typeof openPage>> | null} */
let page = null;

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

const base = {
  kind: /** @type {const} */ ("light"),
  description: "A Light app in a bundle.",
  icon: { name: "", url: "", file: "", text: "F", ink: false },
  color: "#4d5b70",
  categories: [],
  layouts: /** @type {("phone" | "desktop")[]} */ (["phone", "desktop"]),
  entry: "https://example.com/fitness/",
  window: null,
  adapter: null,
  version: "1.0.0",
  lock: null,
  home: null,
  source: /** @type {const} */ ("catalogue"),
  tested: [],
};

/** Open Settings on its Permissions page. @returns {Promise<void>} */
const openPermissions = async () => {
  windows.open("settings");
  await until(() => document.querySelector("carlos-app-settings") !== null);
  settings.setPage("permissions");
  await until(() => settings.page.value === "permissions");
  await page?.settle();
  await until(() => document.querySelector("carlos-settings-permissions") !== null);
};

/** @param {string} label @returns {Element | null} */
const row = (label) =>
  document.querySelector('carlos-settings-permissions lc-setting-row[label="' + label + '"]');

describe("the Bluetooth group on the permissions page, on the demo backend", () => {
  before(async () => {
    page = await openPage(manifest, { args: { backend: "demo", setup: "skip", boot: "fast", tiles: "dark" }, stores: demoStores() });
    lock.unlock();
  });

  after(async () => {
    await page?.stop();
  });

  it("lists an app that declares Bluetooth with its granted device, and Remove forgets it", async () => {
    // The demo backend grants the Kitchen Scale to the app id "fitness".
    await act("apps.install", {
      app: /** @type {Record<string, unknown>} */ (/** @type {unknown} */ ({ ...base, id: "fitness", name: "Fitness", uses: ["bluetooth"] })),
      choice: { granted: ["bluetooth"], refused: [], start: false, notifications: false },
    });
    await until(() => apps.byId("fitness") !== null);
    await openPermissions();
    await page?.shows("Bluetooth devices");
    await until(() => row("Fitness") !== null);
    await page?.shows("Devices this app may use");
    await until(() => row("Kitchen Scale") !== null);

    row("Kitchen Scale")?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    await until(() => row("Kitchen Scale") === null);
  });
});
