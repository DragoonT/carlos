import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { BluetoothPrompts, appForFrame, declaresBluetooth, normaliseDeviceName, promptDevices, type BluetoothChoice, type BluetoothPromptTimers } from "../src/web-bluetooth.ts";
import type { App } from "../contract.ts";

const appOf = (id: string, kind: App["kind"], entry: string, uses: string[] = [], name = id): App => ({
  id,
  kind,
  name,
  description: "",
  icon: { name: "", url: "", file: "", text: "", ink: false },
  color: "",
  categories: [],
  layouts: ["phone", "desktop"],
  entry,
  window: null,
  adapter: null,
  uses,
  version: "",
  lock: null,
  home: null,
  source: "catalogue",
  tested: [],
});

interface Clock extends BluetoothPromptTimers {
  run: () => void;
  count: () => number;
}

const clockOf = (): Clock => {
  let next = 0;
  const timers = new Map<number, () => void>();
  return {
    setTimeout: (fn) => {
      next += 1;
      timers.set(next, fn);
      return next;
    },
    clearTimeout: (id) => {
      timers.delete(id as number);
    },
    run: () => {
      const callbacks = [...timers.values()];
      timers.clear();
      for (const callback of callbacks) callback();
    },
    count: () => timers.size,
  };
};

interface Seen {
  events: BluetoothChoice[];
  logs: string[];
  cancelled: { sessionId: string; promptId: string }[];
  selected: { sessionId: string; promptId: string; deviceId: string }[];
}

const promptsOf = (clock: Clock): { prompts: BluetoothPrompts; seen: Seen } => {
  const seen: Seen = { events: [], logs: [], cancelled: [], selected: [] };
  const prompts = new BluetoothPrompts({
    timers: clock,
    timeoutMs: 60000,
    emit: (_event, value) => seen.events.push(value),
    log: (text) => seen.logs.push(text),
    cancel: (sessionId, promptId) => seen.cancelled.push({ sessionId, promptId }),
    select: (sessionId, promptId, deviceId) => seen.selected.push({ sessionId, promptId, deviceId }),
  });
  return { prompts, seen };
};

const fitness = { id: "fitness", name: "Fitness", uses: ["bluetooth"] };

describe("Web Bluetooth's device names", () => {
  it("turns Chromium's address-only name into an empty one", () => {
    assert.equal(normaliseDeviceName("Heart strap"), "Heart strap");
    assert.equal(normaliseDeviceName("  Heart strap  "), "Heart strap");
    assert.equal(normaliseDeviceName("Unknown or Unsupported Device (AA:BB:CC:DD:EE:FF)"), "");
    assert.equal(normaliseDeviceName(undefined), "");
  });

  it("keeps the devices with an id, once each, their names normalised", () => {
    const devices = promptDevices([
      { id: "a", name: "Heart strap" },
      { id: "a", name: "Again" },
      { id: "b", name: "Unknown or Unsupported Device (BB:BB)" },
      { id: "", name: "No id" },
      "not a device",
    ]);
    assert.deepEqual(devices, [
      { id: "a", name: "Heart strap" },
      { id: "b", name: "" },
    ]);
    assert.deepEqual(promptDevices(undefined), []);
  });
});

describe("the app a frame's URL belongs to", () => {
  const apps = [
    appOf("fitness", "light", "index.html", ["bluetooth"]),
    appOf("notes", "site", "https://www.notes.example/"),
  ];

  it("finds a Light app by the origin the store serves it on", () => {
    assert.equal(appForFrame("http://fitness.apps.localhost:8471/runs", apps)?.id, "fitness");
  });

  it("finds a site by its entry's host, www. left out", () => {
    assert.equal(appForFrame("https://notes.example/a/b", apps)?.id, "notes");
    assert.equal(appForFrame("https://www.notes.example/a", apps)?.id, "notes");
  });

  it("answers null for anything else", () => {
    assert.equal(appForFrame("https://elsewhere.example/", apps), null);
    assert.equal(appForFrame("not a url", apps), null);
  });

  it("knows which records declare Bluetooth", () => {
    assert.equal(declaresBluetooth(fitness), true);
    assert.equal(declaresBluetooth({ id: "notes", name: "Notes", uses: [] }), false);
    assert.equal(declaresBluetooth(null), false);
  });
});

describe("the Web Bluetooth choosers", () => {
  it("shows the app's declared request and its devices", () => {
    const clock = clockOf();
    const { prompts, seen } = promptsOf(clock);
    prompts.update({ promptId: "p1", sessionId: "s1", app: fitness, devices: [{ id: "d1", name: "Strap" }] });
    assert.deepEqual(seen.events, [{ promptId: "p1", app: "fitness", name: "Fitness", devices: [{ id: "d1", name: "Strap" }] }]);
    assert.deepEqual(seen.logs, []);
  });

  it("cancels an app that did not declare Bluetooth, and shows nothing", () => {
    const clock = clockOf();
    const { prompts, seen } = promptsOf(clock);
    prompts.update({ promptId: "p1", sessionId: "s1", app: { id: "notes", name: "Notes", uses: [] }, devices: [{ id: "d1", name: "Strap" }] });
    assert.deepEqual(seen.events, []);
    assert.deepEqual(seen.cancelled, [{ sessionId: "s1", promptId: "p1" }]);
    assert.deepEqual(seen.logs, ["carlos-shell: notes asked for Bluetooth without declaring it"]);
  });

  it("shows an updated device list under the same prompt id", () => {
    const clock = clockOf();
    const { prompts, seen } = promptsOf(clock);
    prompts.update({ promptId: "p1", sessionId: "s1", app: fitness, devices: [{ id: "d1", name: "Strap" }] });
    prompts.update({ promptId: "p1", sessionId: "s1", app: fitness, devices: [{ id: "d1", name: "Strap" }, { id: "d2", name: "" }] });
    assert.equal(seen.events.length, 2);
    assert.equal(seen.events[1]?.promptId, "p1");
    assert.deepEqual(seen.events[1]?.devices, [{ id: "d1", name: "Strap" }, { id: "d2", name: "" }]);
    assert.deepEqual(seen.cancelled, []);
    assert.equal(clock.count(), 1);
  });

  it("replaces an app's older prompt, cancelling it", () => {
    const clock = clockOf();
    const { prompts, seen } = promptsOf(clock);
    prompts.update({ promptId: "p1", sessionId: "s1", app: fitness, devices: [] });
    prompts.update({ promptId: "p2", sessionId: "s1", app: fitness, devices: [] });
    assert.deepEqual(seen.cancelled, [{ sessionId: "s1", promptId: "p1" }]);
    assert.deepEqual(prompts.waiting().map((choice) => choice.promptId), ["p2"]);
    assert.equal(clock.count(), 1);
  });

  it("selects the device the page picks and cancels an empty answer", () => {
    const clock = clockOf();
    const { prompts, seen } = promptsOf(clock);
    prompts.update({ promptId: "p1", sessionId: "s1", app: fitness, devices: [{ id: "d1", name: "Strap" }] });
    prompts.answer("p1", "d1");
    assert.deepEqual(seen.selected, [{ sessionId: "s1", promptId: "p1", deviceId: "d1" }]);
    assert.deepEqual(seen.cancelled, []);
    assert.deepEqual(prompts.waiting(), []);

    prompts.update({ promptId: "p2", sessionId: "s1", app: fitness, devices: [{ id: "d1", name: "Strap" }] });
    prompts.answer("p2", "");
    assert.deepEqual(seen.cancelled, [{ sessionId: "s1", promptId: "p2" }]);
    prompts.answer("missing", "d1");
    assert.equal(seen.selected.length, 1);
  });

  it("cancels a prompt nobody answers within the timeout", () => {
    const clock = clockOf();
    const { prompts, seen } = promptsOf(clock);
    prompts.update({ promptId: "p1", sessionId: "s1", app: fitness, devices: [] });
    clock.run();
    assert.deepEqual(seen.cancelled, [{ sessionId: "s1", promptId: "p1" }]);
    assert.deepEqual(prompts.waiting(), []);
  });

  it("ends a frame's prompts when its session goes away", () => {
    const clock = clockOf();
    const { prompts, seen } = promptsOf(clock);
    prompts.update({ promptId: "p1", sessionId: "s1", app: fitness, devices: [] });
    prompts.update({ promptId: "p2", sessionId: "s2", app: { id: "watch", name: "Watch", uses: ["bluetooth"] }, devices: [] });
    prompts.dropSession("s1");
    assert.deepEqual(seen.cancelled, []);
    assert.deepEqual(prompts.waiting().map((choice) => choice.app), ["watch"]);
  });
});
