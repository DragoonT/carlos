import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import { worker } from "@lightstart/app/web/worker";
import { demoStores } from "./fixtures/demo-worker.js";
import manifest from "../.light/app.js";
import apps from "../src/controllers/apps.js";
import locationSwitch from "../src/controllers/location.js";
import lock from "../src/controllers/lock.js";
import permissions from "../src/controllers/permissions.js";
import placeSearch from "../src/controllers/place-search.js";
import preferences from "../src/controllers/preferences.js";
import quick from "../src/controllers/quick.js";
import settings from "../src/controllers/settings.js";
import windows from "../src/controllers/windows.js";
import { act } from "../src/lib/actions.js";

/** @type {Awaited<ReturnType<typeof openPage>> | null} */
let page = null;
/** The original request, put back when the page closes. */
const originalRequest = worker.request.bind(worker);
/** The original fetch, put back when the page closes. */
const originalFetch = globalThis.fetch;
/** Whether the demo backend reports a GPS source. */
let gpsSource = true;

/** A fetch that answers the geocoding search and the forecast. */
const stubFetch = async (/** @type {string | URL | Request} */ input) => {
  const url = String(input);
  const body = url.includes("/v1/search")
    ? { results: [{ id: 7, name: "Lisbon", admin1: "Lisbon", country: "Portugal", latitude: 38.7, longitude: -9.1 }] }
    : { current: { temperature_2m: 23.4, weather_code: 0 } };
  return /** @type {Response} */ ({ ok: true, status: 200, json: async () => body });
};

/**
 * @param {() => boolean} done
 * @param {number} [timeout]
 * @returns {Promise<void>}
 */
const until = async (done, timeout = 4000) => {
  const end = Date.now() + timeout;
  while (!done()) {
    if (Date.now() >= end) throw new Error("the page did not get here in time");
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
};

const base = {
  kind: /** @type {const} */ ("light"),
  description: "A Light app in a bundle.",
  icon: { name: "", url: "", file: "", text: "L", ink: false },
  color: "#4d5b70",
  categories: [],
  layouts: /** @type {("phone" | "desktop")[]} */ (["phone", "desktop"]),
  entry: "https://example.com/light-demo/",
  window: null,
  adapter: null,
  version: "1.0.0",
  lock: null,
  home: null,
  source: /** @type {const} */ ("catalogue"),
  tested: [],
};

describe("the Location switch and its Settings page, on the demo backend", () => {
  before(async () => {
    globalThis.fetch = /** @type {typeof fetch} */ (stubFetch);
    page = await openPage(manifest, { args: { backend: "demo", setup: "skip", boot: "fast", tiles: "dark" }, stores: demoStores() });
    worker.request = (name, payload) => {
      if (name === "locationStatus" && !gpsSource) return Promise.resolve({ enabled: true, source: false, on: false, mode: "gps" });
      return originalRequest(name, payload);
    };
    lock.unlock();
    await act("apps.install", {
      app: /** @type {Record<string, unknown>} */ (/** @type {unknown} */ ({ ...base, id: "loc-app", name: "Loc App", uses: ["location"] })),
      choice: { granted: ["location"], refused: [], start: false, notifications: false },
    });
    await until(() => apps.byId("loc-app") !== null);
  });

  after(async () => {
    worker.request = originalRequest;
    globalThis.fetch = originalFetch;
    await page?.stop();
  });

  it("refuses location asks without a prompt and keeps the grant while off", async () => {
    assert.equal(await permissions.request({ app: "loc-app", permission: "location" }), true);
    await locationSwitch.setOn(false);
    await until(() => preferences.saved.value?.locationOn === false);
    assert.equal(await permissions.request({ app: "loc-app", permission: "location" }), false);
    assert.equal(permissions.prompt.value, null);
    assert.equal(apps.byId("loc-app")?.granted.includes("location"), true);
    await locationSwitch.setOn(true);
    await until(() => locationSwitch.on.value === true);
    assert.equal(await permissions.request({ app: "loc-app", permission: "location" }), true);
  });

  it("picks a place from the shared search and shows it on the quick tile", async () => {
    windows.open("settings");
    await until(() => document.querySelector("carlos-app-settings") !== null);
    settings.setPage("location");
    await until(() => settings.page.value === "location");
    await page?.settle();
    await page?.find("carlos-settings-location");
    const where = await page?.find('carlos-settings-location [role="radiogroup"][aria-label="Where you are"]');
    if (!(where instanceof HTMLElement)) throw new Error("the Where you are choice is not there");
    const placeRadio = [...where.querySelectorAll('[role="radio"]')].find((entry) => entry.textContent?.trim() === "A place you set");
    assert.ok(placeRadio instanceof HTMLElement);
    placeRadio.click();
    await until(() => preferences.saved.value?.locationSource === "place");
    await page?.settle();

    const field = /** @type {HTMLInputElement} */ (await page?.find("carlos-settings-location carlos-place-search input"));
    field.value = "Lisbon";
    field.dispatchEvent(new Event("input", { bubbles: true, composed: true }));
    await until(() => placeSearch.results.value.length > 0, 5000);
    await until(() => [...document.querySelectorAll("carlos-settings-location carlos-place-search lc-setting-row")]
      .some((entry) => entry.textContent?.includes("Lisbon, Lisbon, Portugal")));
    const row = [...document.querySelectorAll("carlos-settings-location carlos-place-search lc-setting-row")]
      .find((entry) => entry.textContent?.includes("Lisbon, Lisbon, Portugal"));
    assert.ok(row instanceof HTMLElement);
    row.click();
    await until(() => preferences.saved.value?.locationPlace?.name === "Lisbon");
    assert.deepEqual(
      { latitude: preferences.saved.value?.locationPlace?.latitude, longitude: preferences.saved.value?.locationPlace?.longitude },
      { latitude: 38.7, longitude: -9.1 },
    );
    await page?.settle();
    await page?.shows("Lisbon");

    quick.open();
    await page?.settle();
    const tile = document.querySelector('carlos-quick carlos-quick-toggle[icon="os-location"]');
    assert.ok(tile instanceof HTMLElement);
    await until(() => (tile.textContent ?? "").includes("On · Lisbon"));
    quick.close();
  });

  it("shows only the place option with a note when the machine has no GPS", async () => {
    gpsSource = false;
    await locationSwitch.status.refresh();
    windows.open("settings");
    await until(() => document.querySelector("carlos-app-settings") !== null);
    settings.setPage("location");
    await until(() => settings.page.value === "location");
    await page?.settle();
    await page?.shows("This machine has no GPS.");
    const where = await page?.find('carlos-settings-location [role="radiogroup"][aria-label="Where you are"]');
    if (!(where instanceof HTMLElement)) throw new Error("the Where you are choice is not there");
    const names = [...where.querySelectorAll('[role="radio"]')].map((entry) => entry.textContent?.trim());
    assert.deepEqual(names, ["A place you set"]);
    gpsSource = true;
    await locationSwitch.status.refresh();
  });

  it("toggles location from quick settings and names what is using it", async () => {
    quick.open();
    await page?.settle();
    const tile = document.querySelector('carlos-quick carlos-quick-toggle[icon="os-location"]');
    assert.ok(tile instanceof HTMLElement, "the Location tile is there");
    const button = tile.querySelector("button");
    assert.ok(button instanceof HTMLButtonElement);
    assert.match(tile.textContent ?? "", /On/);
    permissions.started("app:loc-app", "Loc App", "location");
    await page?.settle();
    await until(() => (tile.textContent ?? "").includes("In use by Loc App"));
    button.click();
    await until(() => preferences.saved.value?.locationOn === false);
    await page?.settle();
    assert.match(tile.textContent ?? "", /Off/);
    quick.close();
    permissions.stopped("app:loc-app", "location");
  });

  it("shows the Settings page with using, recent, allowed and the switch", async () => {
    await locationSwitch.setOn(true);
    permissions.started("app:loc-app", "Loc App", "location");
    windows.open("settings");
    await until(() => document.querySelector("carlos-app-settings") !== null);
    settings.setPage("location");
    await until(() => settings.page.value === "location");
    await page?.settle();
    await page?.find("carlos-settings-location");
    await page?.shows("Using your location now");
    await page?.shows("Recent");
    await page?.shows("Allowed");
    await page?.shows("Loc App");
    const sw = document.querySelector("carlos-settings-location lc-switch");
    assert.ok(sw !== null);
    permissions.stopped("app:loc-app", "location");
  });
});
