import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import { demoStores } from "./fixtures/demo-worker.js";
import manifest from "../.light/app.js";
import carlos from "../src/controllers/carlos.js";
import carlosAi from "../src/controllers/carlos-ai.js";
import carry from "../src/controllers/carry.js";
import lock from "../src/controllers/lock.js";
import navigation from "../src/controllers/navigation.js";
import system from "../src/controllers/system.js";
import { BAR_GAP } from "../src/lib/card.js";

/** @import { Box } from "../src/lib/carry.js" */

/** @type {Awaited<ReturnType<typeof openPage>> | null} */
let page = null;

/** @param {() => boolean} check @param {number} [timeout] @returns {Promise<void>} */
const until = async (check, timeout = 5000) => {
  const end = Date.now() + timeout;
  for (;;) {
    if (check()) return;
    if (Date.now() >= end) throw new Error("timed out waiting");
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
};

/** @returns {Promise<void>} */
const frame = () => new Promise((resolve) => requestAnimationFrame(() => resolve(undefined)));

/**
 * @param {EventTarget} target
 * @param {string} type
 * @param {{ x?: number, y?: number, id?: number }} [init]
 */
const point = (target, type, { x = 0, y = 0, id = 1 } = {}) =>
  target.dispatchEvent(new PointerEvent(type, {
    pointerId: id, clientX: x, clientY: y, button: 0, pointerType: "touch", isPrimary: true,
    bubbles: true, composed: true, cancelable: true,
  }));

/** @param {Element} element @returns {Box} */
const layoutBoxOf = (element) => {
  const { zoom } = system.viewport();
  const rect = element.getBoundingClientRect();
  return { x: rect.left / zoom, y: rect.top / zoom, w: rect.width / zoom, h: rect.height / zoom };
};

/** @returns {HTMLElement | null} */
const card = () => {
  const found = document.querySelector("carlos-card .ccard");
  return found instanceof HTMLElement ? found : null;
};

/** @returns {Promise<HTMLElement>} */
const placed = async () => {
  await until(() => {
    const element = card();
    return element !== null && getComputedStyle(element).visibility === "visible";
  });
  const visible = card();
  if (visible === null) throw new Error("the card is closed");
  await Promise.all(visible.getAnimations().map((animation) => animation.finished.catch(() => undefined)));
  const element = card();
  if (element === null) throw new Error("the card is closed");
  return element;
};

/** @param {string} line @returns {boolean} */
const askedLine = (line) => asked.some((text) => (text.split("\n")[0] ?? "") === line);

/** @param {Box} box @param {string} [type] @param {string} [text] @returns {import("../src/controllers/carry.js").Thing} */
const thing = (box, type = "message", text = "Bring the book you mentioned") => ({
  answer: { secret: false, chain: [{ type, declared: true, id: "m1", label: text, text, box }] },
  box,
  where: "frame",
  own: true,
  owner: { kind: "app", id: "messages", name: "Messages" },
});

/** @type {string[]} */
let asked = [];
/** @type {string} */
let voiceText = "what is this";

/** @param {{ answer?: string, unreachable?: () => boolean, run?: (runTool: (name: string, input: unknown) => Promise<unknown>) => Promise<void>, tools?: () => Promise<import("@carlos/ai").Tool[]> }} [options] */
const useModel = (options = {}) =>
  carlos.use({
    model: {
      answeredBy: "Test",
      async *turn(text, _tools, runTool) {
        asked.push(text);
        if (options.unreachable?.() === true) {
          yield { type: "error", message: "The AI host could not be reached: no answer" };
          return;
        }
        if (options.run !== undefined) await options.run(runTool);
        yield { type: "text", text: options.answer ?? "Okay." };
        yield { type: "done" };
      },
    },
    tools: options.tools ?? (async () => []),
    env: {
      async act() {
        return null;
      },
      async contacts() {
        return [];
      },
      async apps() {
        return [];
      },
      async openApp() {},
      async readings() {
        return {};
      },
    },
    speech: { sayAnswer: () => undefined, stop: () => undefined },
    locked: () => false,
    config: { url: "http://127.0.0.1:8765", token: "test", agent: "claude" },
    textDefault: false,
  });

const voice = {
  prepare: async () => undefined,
  start: async () => undefined,
  stop: async () => new Blob(["sound"]),
  cancel: async () => undefined,
  transcribe: async () => voiceText,
};

const reset = async () => {
  if (carlos.phase.value === "listening" || carlos.phase.value === "working" || carlos.phase.value === "heard") carlos.cancel();
  if (carlos.phase.value === "confirm") carlos.confirm(false);
  carlos.dismiss();
  carry.cancel();
  carry.pointed.value = null;
  carlos.hears.value = true;
  asked = [];
  voiceText = "what is this";
  carlos.attachVoice(voice);
  useModel();
  await frame();
  await frame();
};

describe("Carlos's card on the demo backend", () => {
  before(async () => {
    page = await openPage(manifest, { args: { backend: "demo", setup: "skip", boot: "fast" }, stores: demoStores() });
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "/src/styles.css";
    await new Promise((resolve, reject) => {
      link.onload = () => resolve(undefined);
      link.onerror = () => reject(new Error("the page's stylesheet did not load"));
      document.head.append(link);
    });
    system.setModeChoice("phone");
    system.width.value = 390;
    carlosAi.setEnabled(true);
    lock.unlock();
    await until(() => document.querySelector("carlos-card") !== null && document.querySelector("carlos-carry") !== null);
    await reset();
    await frame();
  });

  after(async () => {
    await reset();
    await page?.stop();
    page = null;
  });

  it("sits under the thing, shows its actions, narrows as it types and sends with Send", async () => {
    await reset();
    const box = { x: 16, y: 300, w: 226, h: 40 };
    carry.pointed.value = thing(box);
    carlos.typeRequest();
    const element = await placed();
    const rect = layoutBoxOf(element);
    assert.ok(Math.abs(rect.y - (box.y + box.h + 12)) <= 2, "the card sits under the message");
    const actions = [...element.querySelectorAll(".qa")].map((entry) => entry.textContent?.trim() ?? "");
    assert.ok(actions.length > 0 && actions.length <= 6);
    assert.ok(actions.includes("Reply"));
    assert.ok(element.querySelector(".qa-own") !== null, "each action carries the mustache mark");
    const field = /** @type {HTMLInputElement} */ (element.querySelector(".cc-field"));
    assert.equal(field.getAttribute("placeholder"), "Ask about this message");
    field.value = "rem";
    field.dispatchEvent(new Event("input", { bubbles: true }));
    await until(() => [...document.querySelectorAll("carlos-card .qa")].map((entry) => entry.textContent?.trim()).join("|") === "Remind me");
    const send = element.querySelector(".cc-mic");
    assert.ok(send instanceof Element && send.classList.contains("on"), "Send appears with text");
    assert.equal(send.getAttribute("aria-label"), "Send");
    field.value = "what is this";
    field.dispatchEvent(new Event("input", { bubbles: true }));
    await until(() => document.querySelector("carlos-card .cc-mic")?.getAttribute("aria-label") === "Send");
    const button = /** @type {HTMLElement} */ (document.querySelector("carlos-card .cc-mic"));
    button.click();
    await until(() => askedLine("what is this"));
    await until(() => carlos.phase.value === "done");
  });

  it("asks at once for an ask action and fills the field for a begin action", async () => {
    await reset();
    carry.pointed.value = thing({ x: 16, y: 300, w: 226, h: 40 });
    carlos.typeRequest();
    const element = await placed();
    const translate = [...element.querySelectorAll(".qa")].find((entry) => entry.textContent?.trim() === "Translate");
    assert.ok(translate instanceof HTMLElement);
    translate.click();
    await until(() => askedLine("Translate this"));
    await reset();
    carry.pointed.value = thing({ x: 16, y: 300, w: 226, h: 40 });
    carlos.typeRequest();
    const second = await placed();
    const reply = [...second.querySelectorAll(".qa")].find((entry) => entry.textContent?.trim() === "Reply");
    assert.ok(reply instanceof HTMLElement);
    reply.click();
    await until(() => {
      const field = document.querySelector("carlos-card .cc-field");
      return field instanceof HTMLInputElement && field.value === "Reply that ";
    });
    const field = /** @type {HTMLInputElement} */ (await untilField());
    await until(() => document.activeElement === field);
    assert.equal(field.value, "Reply that ");
    assert.equal(document.activeElement, field, "the field takes the focus");
    assert.equal(field.selectionStart, field.value.length, "the caret is at the end");
  });

  it("holds the microphone, lets go to ask, and sliding away keeps the card", async () => {
    await reset();
    carry.pointed.value = thing({ x: 16, y: 300, w: 226, h: 40 });
    carlos.typeRequest();
    await placed();
    const mic = /** @type {HTMLElement} */ (document.querySelector("carlos-card .cc-mic"));
    assert.equal(mic.getAttribute("aria-label"), "Hold to speak");
    point(mic, "pointerdown", { x: 200, y: 400, id: 7 });
    await until(() => document.querySelector("carlos-card .cc-hear")?.textContent?.includes("Let go to send") === true);
    assert.ok(document.querySelector("carlos-card .cf-level") !== null, "the ticks show while speaking");
    const current = /** @type {HTMLElement} */ (document.querySelector("carlos-card .cc-mic"));
    point(current, "pointerup", { x: 200, y: 400, id: 7 });
    await until(() => askedLine("what is this"));
    await until(() => carlos.phase.value === "done");
    await reset();
    carry.pointed.value = thing({ x: 16, y: 300, w: 226, h: 40 });
    carlos.typeRequest();
    await placed();
    const again = /** @type {HTMLElement} */ (document.querySelector("carlos-card .cc-mic"));
    point(again, "pointerdown", { x: 200, y: 400, id: 8 });
    await until(() => document.querySelector("carlos-card .cc-hear") !== null);
    const moving = /** @type {HTMLElement} */ (document.querySelector("carlos-card .cc-mic"));
    point(moving, "pointermove", { x: 280, y: 400, id: 8 });
    await until(() => document.querySelector("carlos-card .cc-hear") === null && card() !== null);
    assert.equal(carry.pointed.value !== null, true, "the thing stays pointed at");
    assert.equal(asked.length, 0, "nothing was asked");
  });

  it("shows Send and focuses the field when the phone cannot hear", async () => {
    await reset();
    carlos.attachVoice({ ...voice, start: async () => { throw new Error("no microphone"); } });
    carry.pointed.value = thing({ x: 16, y: 300, w: 226, h: 40 });
    carlos.typeRequest();
    await placed();
    carlos.startListening();
    await until(() => carlos.hears.value === false && carlos.typed.value === true);
    await until(() => document.querySelector("carlos-card .cc-mic")?.getAttribute("aria-label") === "Send");
    const field = /** @type {HTMLInputElement} */ (document.querySelector("carlos-card .cc-field"));
    await until(() => document.activeElement === field);
  });

  it("sits over the bar with nothing pointed at, and a tap outside closes it", async () => {
    await reset();
    carry.pointed.value = null;
    carlos.typeRequest();
    const element = await placed();
    const rect = layoutBoxOf(element);
    const view = system.viewport();
    assert.ok(rect.y + rect.h <= view.height - 62 - BAR_GAP + 2, "the card sits above the bar");
    assert.ok(document.querySelector("carlos-card .mark") !== null, "the mustache sits on the card's foot");
    assert.ok(document.querySelector("carlos-card .hole") !== null, "the bar keeps the outline");
    await reset();
    carry.pointed.value = thing({ x: 16, y: 300, w: 226, h: 40 });
    carlos.typeRequest();
    await placed();
    const scrim = /** @type {HTMLElement} */ (document.querySelector("carlos-card .scrim"));
    scrim.click();
    await until(() => card() === null);
    assert.equal(carry.pointed.value, null, "the card lets go of the thing");
  });

  it("never leaves the screen for a thing at the bottom or as tall as the screen", async () => {
    await reset();
    const view = system.viewport();
    carry.pointed.value = thing({ x: 16, y: view.height - 84, w: 100, h: 40 });
    carlos.typeRequest();
    const bottom = layoutBoxOf(await placed());
    assert.ok(bottom.y >= 0 && bottom.y + bottom.h <= view.height);
    await reset();
    carry.pointed.value = thing({ x: 16, y: 44, w: 100, h: view.height - 106 });
    carlos.typeRequest();
    const tall = layoutBoxOf(await placed());
    assert.ok(tall.y >= 0 && tall.y + tall.h <= view.height);
  });

  it("shows the ring while asking and moves over the bar without it while working with a step", async () => {
    await reset();
    let start = () => {};
    let release = () => {};
    const started = new Promise((resolve) => {
      start = () => resolve(undefined);
    });
    const gate = new Promise((resolve) => {
      release = () => resolve(undefined);
    });
    /** @type {import("@carlos/ai").Tool} */
    const tool = {
      name: "slow__work",
      description: "Work",
      inputSchema: { type: "object", properties: {} },
      risk: "none",
      personal: false,
      source: { kind: "site", id: "", origin: "https://example.com/", trusted: false, title: "Work" },
      async run() {
        start();
        await gate;
        return { text: "Worked" };
      },
    };
    useModel({ tools: async () => [tool], run: async (runTool) => { await runTool(tool.name, {}); } });
    const box = { x: 16, y: 300, w: 226, h: 40 };
    carry.pointed.value = thing(box);
    carlos.typeRequest();
    await placed();
    await until(() => document.querySelector("carlos-card .ring") !== null);
    const field = /** @type {HTMLInputElement} */ (document.querySelector("carlos-card .cc-field"));
    field.value = "slow";
    field.dispatchEvent(new Event("input", { bubbles: true }));
    field.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    await started;
    await until(() => document.querySelector("carlos-card .cc-strip") !== null);
    assert.equal(document.querySelector("carlos-card .ring"), null, "the ring leaves the thing");
    assert.equal(document.querySelector("carlos-card .mark"), null, "the mustache goes back in the bar");
    assert.equal(document.querySelector("carlos-card .scrim"), null, "working has no outside layer");
    const element = await placed();
    const view = system.viewport();
    assert.ok(layoutBoxOf(element).y + layoutBoxOf(element).h <= view.height - 62 - BAR_GAP + 2);
    release();
    await until(() => carlos.phase.value === "done");
  });

  it("keeps an answer longer than the screen on it, to scroll, with its actions in view", async () => {
    await reset();
    const view = system.viewport();
    useModel({ answer: "A long line of the answer. ".repeat(160) });
    carry.pointed.value = thing({ x: 16, y: 360, w: 226, h: 40 });
    await carlos.ask("explain this");
    const element = await placed();
    await frame();
    const box = layoutBoxOf(element);
    assert.ok(box.y >= 0 && box.y + box.h <= view.height - 62, "between the status bar and the bar");
    assert.ok(element.scrollHeight > element.clientHeight, "the rest is scrolled to");
    assert.ok(element.classList.contains("over"), "its end leaves room for the mustache");
    const ring = document.querySelector("carlos-card .ring");
    assert.ok(ring !== null && (ring.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0, "the ring is drawn before it");
    assert.equal(getComputedStyle(ring).zIndex, getComputedStyle(element).zIndex, "so the answer covers the ring");
  });

  it("says in plain words that the computer did not answer, and tries again", async () => {
    await reset();
    let away = true;
    useModel({ unreachable: () => away, answer: "Here now." });
    carry.pointed.value = thing({ x: 16, y: 360, w: 226, h: 40 });
    await carlos.ask("explain this");
    const element = await placed();
    assert.ok(!element.textContent.includes("AI host"), "no internal words");
    assert.ok(element.textContent.includes("Wi-Fi"), "what to check");
    away = false;
    /** @type {HTMLElement} */ (element.querySelector(".cc-acts .cf-act")).click();
    await until(() => carlos.phase.value === "done");
    await frame();
    assert.ok(document.querySelector("carlos-card .ccard")?.textContent.includes("Here now."), "the same question is answered");
  });

  it("folds More on Back, then closes the card on Back", async () => {
    await reset();
    carry.pointed.value = thing({ x: 16, y: 300, w: 226, h: 40 });
    carlos.typeRequest();
    await placed();
    const view = document.querySelector("carlos-card");
    assert.ok(view !== null);
    const openMore = Reflect.get(view, "_more");
    assert.equal(typeof openMore, "function");
    if (typeof openMore === "function") openMore.call(view);
    await until(() => document.querySelector("carlos-card .cc-list") !== null);
    assert.ok(document.querySelector("carlos-card .cc-group") !== null);
    assert.equal(navigation.back(), true);
    await until(() => document.querySelector("carlos-card .cc-list") === null && card() !== null);
    assert.ok(document.querySelector("carlos-card .cc-quick") !== null, "Back returns to the quick actions");
    assert.equal(navigation.back(), true);
    await until(() => card() === null);
  });
});

/** @returns {Promise<HTMLInputElement>} */
const untilField = async () => {
  await until(() => document.querySelector("carlos-card .cc-field") !== null);
  const field = document.querySelector("carlos-card .cc-field");
  if (!(field instanceof HTMLInputElement)) throw new Error("no field");
  return field;
};
