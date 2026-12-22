/**
 * @file What is under the carry's aim on the shell's screen: the shell's own document, a carlOS
 * app's frame, a browser tab or a site. The shell reads its document itself; a frame answers through
 * the reader kept in its script world or, for an iframe without one, through its own document, or
 * as one page when it cannot be read. Everything comes back in layout pixels.
 */
import { t } from "@lightstart/i18n";
import apps from "../controllers/apps.js";
import browser from "../controllers/browser.js";
import system from "../controllers/system.js";
import { frameAim, shellBox } from "../lib/carry.js";
import { idOfWindow } from "../lib/installed.js";
import { THING_GONE, thingAnswer, thingCall, thingInstall, thingsAt } from "../lib/thing-script.js";
import { siteNameOf } from "../lib/tools-front.js";
import { frameHandle } from "./frame-handle.js";

/** @import { FrameElement, FrameHandle } from "./frame-handle.js" */
/** @import { Box, Point } from "../lib/carry.js" */
/** @import { ThingAnswer, ThingLevel } from "../lib/thing-script.js" */
/** @import { ThingOwner } from "@carlos/ai" */

/** @typedef {{ answer: ThingAnswer, box: Box, where: "shell" | "frame", own: boolean, owner: ThingOwner }} PointedThing */
/** @typedef {Omit<PointedThing, "owner">} FoundThing */
/** @typedef {{ thing: PointedThing | null, refused: "" | "secret" | "private" }} PointResult */
/** @typedef {{ thing: FoundThing | null, refused: "" | "secret" | "private" }} Found */

/** The frame's own width before its first answer, by frame element. @type {WeakMap<Element, number>} */
const widths = new WeakMap();

/**
 * The first value of a frame script's answer, unwrapping an array or Electron's `{ result }`.
 * @param {unknown} answer
 * @returns {unknown}
 */
const rawValue = (answer) => {
  const list = Array.isArray(answer) ? answer : [answer];
  for (const raw of list) {
    const value = typeof raw === "object" && raw !== null && "result" in raw ? /** @type {Record<string, unknown>} */ (raw).result : raw;
    if (value !== undefined && value !== null) return value;
  }
  return null;
};

/** @param {unknown} value @returns {number} */
const widthOf = (value) => {
  const number = typeof value === "number" ? value : typeof value === "string" ? Number(value) : NaN;
  return Number.isFinite(number) && number > 0 ? number : 0;
};

/** @param {ThingLevel} level @param {number} zoom @returns {ThingLevel} */
const zoomedLevel = (level, zoom) => ({
  ...level,
  box: { x: level.box.x / zoom, y: level.box.y / zoom, w: level.box.w / zoom, h: level.box.h / zoom },
});

/** Whether an address is a carlOS app's. @param {string} address @returns {boolean} */
const appAddress = (address) => {
  try {
    return /^[a-z0-9-]+\.apps\.localhost$/i.test(new URL(address, document.baseURI).hostname);
  } catch {
    return false;
  }
};

/** @param {Element} frame @returns {boolean} */
const ownFrame = (frame) => {
  const view = frame.closest("carlos-app-site") ?? frame.closest('carlos-component-frame[component="home"]');
  if (view === null) return false;
  return appAddress(frame.getAttribute("src") ?? "");
};

/**
 * @param {ThingAnswer} answer
 * @param {Box} frameBox
 * @param {number} scale
 * @param {boolean} own
 * @returns {Found}
 */
const frameResult = (answer, frameBox, scale, own) => {
  if (answer.secret) return { thing: null, refused: "secret" };
  const chain = answer.chain.map((level) => ({ ...level, box: shellBox(level.box, frameBox, scale) }));
  const first = chain[0];
  if (first === undefined) return { thing: null, refused: "" };
  return {
    thing: { answer: { secret: false, chain }, box: first.box, where: "frame", own },
    refused: "",
  };
};

/**
 * @param {number} wx
 * @param {number} wy
 * @param {number} zoom
 * @param {boolean} text
 * @returns {Found}
 */
const pointShell = (wx, wy, zoom, text) => {
  const answer = thingsAt(document, wx, wy, { own: true, text });
  if (answer.secret) return { thing: null, refused: "secret" };
  const chain = answer.chain.map((level) => zoomedLevel(level, zoom));
  const first = chain[0];
  if (first === undefined) return { thing: null, refused: "" };
  return {
    thing: { answer: { secret: false, chain }, box: first.box, where: "shell", own: true },
    refused: "",
  };
};

/**
 * @param {Element} frame
 * @param {FrameHandle} handle
 * @param {Point} aim
 * @param {Box} frameBox
 * @param {boolean} own
 * @param {boolean} text
 * @returns {Promise<Found>}
 */
const pointControlled = async (frame, handle, aim, frameBox, own, text) => {
  let width = widths.get(frame) ?? 0;
  if (width <= 0) {
    try {
      width = widthOf(rawValue(await handle.run("innerWidth")));
    } catch {
      width = 0;
    }
    if (width > 0) widths.set(frame, width);
  }
  const scale = frameBox.w > 0 && width > 0 ? frameBox.w / width : 1;
  const at = frameAim(aim, frameBox, scale);
  if (at === null) return { thing: null, refused: "" };
  /** @type {(trusted: boolean) => Promise<ReturnType<typeof thingAnswer>>} */
  const asked = async (trusted) => thingAnswer(rawValue(await handle.run(thingCall(at.x, at.y, { own: trusted, text }))), trusted);
  try {
    let trusted = own;
    let answer = await asked(trusted);
    if (answer === THING_GONE) {
      await handle.run(thingInstall());
      answer = await asked(trusted);
    }
    if (answer === null || answer === THING_GONE) return { thing: null, refused: "" };
    if (trusted && !answer.secret && !appAddress(answer.chain[answer.chain.length - 1]?.url ?? "")) {
      trusted = false;
      answer = await asked(trusted);
      if (answer === null || answer === THING_GONE) return { thing: null, refused: "" };
    }
    const page = answer.chain[answer.chain.length - 1];
    if (page !== undefined && page.box.w > 0) widths.set(frame, page.box.w);
    return frameResult(answer, frameBox, scale, trusted);
  } catch {
    return { thing: null, refused: "" };
  }
};

/**
 * @param {Element} frame
 * @param {FrameHandle} handle
 * @param {Point} aim
 * @param {Box} frameBox
 * @param {boolean} own
 * @param {boolean} text
 * @returns {Found}
 */
const pointIframe = (frame, handle, aim, frameBox, own, text) => {
  /** @type {Document | null} */
  let doc = null;
  try {
    doc = handle.document();
  } catch {
    doc = null;
  }
  let title = "";
  if (doc !== null) {
    try {
      title = (doc.title ?? "").trim();
    } catch {
      title = "";
    }
    try {
      const win = doc.defaultView;
      const width = win !== null && win.innerWidth > 0 ? win.innerWidth : frameBox.w;
      const scale = frameBox.w > 0 && width > 0 ? frameBox.w / width : 1;
      const at = frameAim(aim, frameBox, scale);
      if (at === null) return { thing: null, refused: "" };
      const answer = thingsAt(doc, at.x, at.y, { own, text });
      return frameResult(answer, frameBox, scale, own);
    } catch {}
  }
  if (title.length === 0) title = (frame.getAttribute("title") ?? "").trim();
  const page = { type: "page", declared: false, label: title, box: frameBox };
  return {
    thing: { answer: { secret: false, chain: [page] }, box: frameBox, where: "frame", own },
    refused: "",
  };
};

/** carlOS itself, for what the shell draws. @returns {ThingOwner} */
const systemOwner = () => ({ kind: "system", id: "carlos", name: "carlOS" });

/**
 * Whose screen a frame is: a carlOS app by its window, the home, or a website by its address. An
 * app's frame that went elsewhere is the website it went to.
 * @param {Element} frame
 * @param {boolean} own
 * @param {string} address
 * @returns {ThingOwner}
 */
const frameOwner = (frame, own, address) => {
  if (own) {
    if (frame.closest('carlos-component-frame[component="home"]') !== null) return { kind: "system", id: "home", name: t("carlos.theHome") };
    const id = idOfWindow(frame.closest("[data-app]")?.getAttribute("data-app") ?? "") ?? "";
    return { kind: "app", id, name: apps.byId(id)?.name ?? id };
  }
  const origin = URL.canParse(address, document.baseURI) ? new URL(address, document.baseURI).origin : address;
  return { kind: "site", id: origin, name: siteNameOf(origin) };
};

/** @param {Element} frame @param {Found} found @returns {PointResult} */
const owned = (frame, found) => {
  const thing = found.thing;
  if (thing === null) return { thing: null, refused: found.refused };
  const chain = thing.answer.chain;
  const address = chain[chain.length - 1]?.url ?? browser.get(frame.getAttribute("data-tab") ?? "")?.url ?? frame.getAttribute("src") ?? "";
  return { thing: { ...thing, owner: frameOwner(frame, thing.own, address) }, refused: found.refused };
};

/**
 * What is under an aim on the shell's screen, in layout pixels.
 * @param {Point} aim
 * @param {{ text?: boolean }} [ask]
 * @returns {Promise<PointResult>}
 */
export const pointAt = async (aim, ask = {}) => {
  const text = ask.text !== false;
  const { zoom } = system.viewport();
  const wx = aim.x * zoom;
  const wy = aim.y * zoom;
  const found = document.elementsFromPoint(wx, wy).find((el) => el.closest("carlos-carry, carlos-navbar") === null);
  if (found === undefined) return { thing: null, refused: "" };
  if (found.tagName === "CONTROLLEDFRAME" || found.tagName === "IFRAME") {
    const frame = /** @type {Element} */ (found);
    const tabId = frame.getAttribute("data-tab") ?? "";
    if (tabId.length > 0 && browser.get(tabId)?.private === true) return { thing: null, refused: "private" };
    const rect = frame.getBoundingClientRect();
    const frameBox = { x: rect.left / zoom, y: rect.top / zoom, w: rect.width / zoom, h: rect.height / zoom };
    const own = ownFrame(frame);
    const handle = frameHandle(/** @type {FrameElement} */ (/** @type {unknown} */ (frame)));
    if (handle.canRun()) return owned(frame, await pointControlled(frame, handle, aim, frameBox, own, text));
    return owned(frame, pointIframe(frame, handle, aim, frameBox, own, text));
  }
  const shell = pointShell(wx, wy, zoom, text);
  return { thing: shell.thing === null ? null : { ...shell.thing, owner: systemOwner() }, refused: shell.refused };
};
