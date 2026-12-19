/**
 * @file carlos-video-player in a page: a stubbed HTMLMediaElement (paused, duration, currentTime,
 * play, pause and load), a stubbed fetch for the media route, and a fake carlOS port. It covers
 * playing and controls, double-tap jumps and seeking, ending and Replay, the preparing flow,
 * failure, how the copy and fullscreen talk to carlOS, and keeping the screen awake.
 */
import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, it } from "node:test";
import View from "@lightstart/light";
import videoPlayer from "../../video-player/video-player.js";
import busyRing from "../../busy-ring/busy-ring.js";

if (!customElements.get("lc-icon")) {
  customElements.define("lc-icon", class extends HTMLElement {});
}
View.define("carlos-busy-ring", busyRing);
View.define("carlos-video-player", videoPlayer);

/** @typedef {{ paused: boolean, ended: boolean, currentTime: number, duration: number, loads: number, plays: number, pauses: number, src: string, poster: string }} MediaState */

/** @type {WeakMap<HTMLMediaElement, MediaState>} */
const mediaStates = new WeakMap();

/** @param {HTMLMediaElement} el @returns {MediaState} */
const stateOf = (el) => {
  let state = mediaStates.get(el);
  if (state === undefined) {
    state = { paused: true, ended: false, currentTime: 0, duration: 0, loads: 0, plays: 0, pauses: 0, src: "", poster: "" };
    mediaStates.set(el, state);
  }
  return state;
};

/** @type {Array<() => void>} */
let cleanups = [];

/** @param {() => void} fn */
const cleanup = (fn) => cleanups.push(fn);

const installMedia = () => {
  const proto = HTMLMediaElement.prototype;
  /** @type {Array<[string, PropertyDescriptor | undefined]>} */
  const saved = [];
  /** @param {string} name @param {PropertyDescriptor} descriptor */
  const swap = (name, descriptor) => {
    saved.push([name, Object.getOwnPropertyDescriptor(proto, name)]);
    Object.defineProperty(proto, name, { configurable: true, ...descriptor });
  };
  swap("paused", { get() { return stateOf(this).paused; } });
  swap("ended", { get() { return stateOf(this).ended; } });
  swap("currentTime", {
    get() { return stateOf(this).currentTime; },
    set(value) { stateOf(this).currentTime = Number(value) || 0; },
  });
  swap("duration", { get() { return stateOf(this).duration; } });
  swap("src", {
    get() { return stateOf(this).src; },
    set(value) { stateOf(this).src = String(value); },
  });
  swap("poster", {
    get() { return stateOf(this).poster; },
    set(value) { stateOf(this).poster = String(value); },
  });
  swap("play", {
    value: function () {
      const state = stateOf(this);
      state.plays += 1;
      state.paused = false;
      state.ended = false;
      this.dispatchEvent(new Event("play"));
      this.dispatchEvent(new Event("playing"));
      return Promise.resolve();
    },
  });
  swap("pause", {
    value: function () {
      const state = stateOf(this);
      if (state.paused) return;
      state.paused = true;
      state.pauses += 1;
      this.dispatchEvent(new Event("pause"));
    },
  });
  swap("load", {
    value: function () {
      stateOf(this).loads += 1;
    },
  });
  cleanup(() => {
    for (const [name, descriptor] of saved.reverse()) {
      if (descriptor === undefined) Reflect.deleteProperty(proto, name);
      else Object.defineProperty(proto, name, descriptor);
    }
  });
};

/**
 * @param {(url: string, init: RequestInit | undefined) => Response | Promise<Response>} handler
 */
const stubFetch = (handler) => {
  const real = globalThis.fetch;
  /** @type {string[]} */
  const calls = [];
  globalThis.fetch = /** @type {typeof fetch} */ (async (input, init) => {
    const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
    calls.push(url);
    return await handler(url, init);
  });
  cleanup(() => {
    globalThis.fetch = real;
  });
  return calls;
};

/** @param {unknown} body @param {number} status */
const json = (body, status) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });

/** The carlOS client the app hands the player as `host`, as `whenCarlos()` would give it. */
let currentHost = /** @type {unknown} */ (null);

const installCarlos = () => {
  /** @type {{ name: string, args: unknown }[]} */
  const requests = [];
  /** @type {Map<string, Set<(value: unknown) => void>>} */
  const listeners = new Map();
  currentHost = {
    /** @param {string} name @param {unknown} args */
    request: async (name, args) => {
      requests.push({ name, args });
      if (name === "window.fullscreen" || name === "window.keepAwake") return true;
      throw new Error("unknown request");
    },
    /** @param {string} name @param {(value: unknown) => void} fn */
    on: (name, fn) => {
      const set = listeners.get(name) ?? new Set();
      set.add(fn);
      listeners.set(name, set);
      return () => set.delete(fn);
    },
  };
  cleanup(() => {
    currentHost = null;
    listeners.clear();
  });
  return {
    requests,
    /** @param {string} event @param {unknown} value */
    emit: (event, value) => {
      for (const fn of listeners.get(event) ?? []) fn(value);
    },
    /** @param {string} name @returns {unknown[]} */
    argsOf: (name) => requests.filter((item) => item.name === name).map((item) => item.args),
  };
};

/** @param {() => boolean} check @param {number} [timeout] */
const until = async (check, timeout = 5000) => {
  const end = Date.now() + timeout;
  for (;;) {
    if (check()) return;
    if (Date.now() >= end) throw new Error("timed out waiting");
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
};

/** @param {number} ms */
const wait = async (ms) => {
  await new Promise((resolve) => setTimeout(resolve, ms));
};

/**
 * @param {{ src?: string, title?: string, poster?: string, autoplay?: boolean, back?: boolean }} [props]
 */
const mount = async (props = {}) => {
  const el = document.createElement("carlos-video-player");
  el.style.cssText = "display:block;width:320px;height:180px;";
  if (currentHost !== null) Reflect.set(el, "host", currentHost);
  el.src = props.src ?? "/.carlos/media/test";
  el.title = props.title ?? "Holiday";
  if (props.poster !== undefined) el.poster = props.poster;
  if (props.autoplay !== undefined) el.autoplay = props.autoplay;
  if (props.back !== undefined) el.back = props.back;
  document.body.append(el);
  cleanup(() => el.remove());
  await until(() => el.querySelector("video") !== null);
  const video = /** @type {HTMLVideoElement} */ (el.querySelector("video"));
  return { el, video };
};

/** @param {HTMLVideoElement} video @param {number} duration */
const ready = (video, duration) => {
  stateOf(video).duration = duration;
  video.dispatchEvent(new Event("loadedmetadata"));
  video.dispatchEvent(new Event("loadeddata"));
  video.dispatchEvent(new Event("canplay"));
};

/** @param {HTMLVideoElement} video @param {number} seconds */
const setTime = (video, seconds) => {
  stateOf(video).currentTime = seconds;
  video.dispatchEvent(new Event("timeupdate"));
};

/** @param {HTMLVideoElement} video @param {number} fraction */
const tap = (video, fraction) => {
  const rect = video.getBoundingClientRect();
  video.dispatchEvent(new MouseEvent("click", {
    bubbles: true,
    clientX: rect.left + rect.width * fraction,
    clientY: rect.top + rect.height / 2,
  }));
};

/** @param {string} key */
const press = (key) => {
  globalThis.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
};

/** @param {Element} el @param {string} part @returns {HTMLElement} */
const part = (el, part) => {
  const found = el.querySelector('[part~="' + part + '"]');
  if (!(found instanceof HTMLElement)) throw new Error("missing part " + part);
  return found;
};

beforeEach(() => {
  cleanups = [];
  installMedia();
});

afterEach(() => {
  for (const fn of cleanups.reverse()) fn();
  cleanups = [];
});

describe("the video player in a page", () => {
  it("plays a video, shows and hides the controls on tap and while playing, and pauses from the keyboard", async () => {
    const { el, video } = await mount();
    ready(video, 120);
    await until(() => el.getAttribute("data-state") === "playing");
    assert.equal(stateOf(video).plays, 1, "autoplay played it");
    assert.equal(el.getAttribute("data-controls"), "hidden", "controls start out of the way while playing");

    tap(video, 0.5);
    await until(() => el.getAttribute("data-controls") === "shown");
    await until(() => el.getAttribute("data-controls") === "hidden", 4000);

    tap(video, 0.5);
    await until(() => el.getAttribute("data-controls") === "shown");
    await wait(400);
    tap(video, 0.5);
    await until(() => el.getAttribute("data-controls") === "hidden");

    press(" ");
    await until(() => el.getAttribute("data-state") === "paused");
    assert.equal(el.getAttribute("data-controls"), "shown", "controls stay while paused");
    assert.equal(stateOf(video).pauses, 1);
    press(" ");
    await until(() => el.getAttribute("data-state") === "playing");
  });

  it("jumps 10 seconds back and forward on a double tap, shows the mark, and seeks on release", async () => {
    stubFetch(() => new Response("", { status: 404 }));
    const { el, video } = await mount({ autoplay: false });
    ready(video, 296);
    await until(() => el.getAttribute("data-state") === "paused");
    setTime(video, 100);
    await until(() => part(el, "carlos-video-player-elapsed").textContent === "1:40");

    tap(video, 0.1);
    tap(video, 0.1);
    await until(() => stateOf(video).currentTime === 90);
    await until(() => el.querySelector('[part~="carlos-video-player-jump"]')?.textContent === "−10");

    await wait(400);
    tap(video, 0.9);
    tap(video, 0.9);
    await until(() => stateOf(video).currentTime === 100);
    await until(() => el.querySelector('[part~="carlos-video-player-jump"]')?.textContent === "+10");

    press("ArrowRight");
    await until(() => stateOf(video).currentTime === 105);
    press("ArrowLeft");
    await until(() => stateOf(video).currentTime === 100);

    const seek = /** @type {HTMLInputElement} */ (part(el, "carlos-video-player-seek"));
    seek.value = "150";
    seek.dispatchEvent(new Event("pointerdown", { bubbles: true }));
    seek.dispatchEvent(new Event("input", { bubbles: true }));
    await until(() => el.querySelector('[part~="carlos-video-player-seek-time"]')?.textContent === "2:30");
    assert.equal(stateOf(video).currentTime, 100, "dragging does not seek until release");
    assert.equal(seek.getAttribute("aria-valuetext"), "2:30 of 4:56");
    seek.dispatchEvent(new PointerEvent("pointerup", { bubbles: true }));
    await until(() => stateOf(video).currentTime === 150);
    await until(() => el.querySelector('[part~="carlos-video-player-seek-time"]') === null);
    await until(() => part(el, "carlos-video-player-elapsed").textContent === "2:30");
  });

  it("stays on the last frame with Replay, emits ended, and replays from the start", async () => {
    const { el, video } = await mount({ autoplay: false });
    ready(video, 120);
    await until(() => el.getAttribute("data-state") === "paused");
    let ended = 0;
    el.addEventListener("ended", () => { ended += 1; });
    stateOf(video).currentTime = 120;
    stateOf(video).ended = true;
    stateOf(video).paused = true;
    video.dispatchEvent(new Event("ended"));
    await until(() => el.getAttribute("data-state") === "ended");
    assert.equal(ended, 1);
    assert.equal(part(el, "carlos-video-player-replay").textContent?.trim(), "Replay");

    part(el, "carlos-video-player-replay").click();
    await until(() => el.getAttribute("data-state") === "playing");
    assert.equal(stateOf(video).currentTime, 0);
    assert.equal(el.querySelector('[part~="carlos-video-player-replay"]'), null);
    assert.equal(el.getAttribute("data-state") === "ended", false, "it never closes itself");
  });

  it("prepares a copy: asks for status, converts, polls and reveals the percentage after two seconds, then streams and plays", async () => {
    /** @type {Record<string, unknown>} */
    let status = { state: "idle", codec: "H.265 / HEVC", progress: 0, streamable: false };
    /** @type {string[]} */
    const asked = [];
    let statusCalls = 0;
    stubFetch((url) => {
      const query = url.slice(url.lastIndexOf("?") + 1);
      asked.push(query);
      if (query === "convert") {
        status = { state: "waiting", codec: "H.265 / HEVC", progress: 0, streamable: false };
        return json(status, 503);
      }
      statusCalls += 1;
      if (statusCalls === 1) return json({ state: "idle", codec: "H.265 / HEVC", progress: 0, streamable: false }, 503);
      if (statusCalls === 2) return json({ state: "converting", codec: "H.265 / HEVC", progress: 0.25, streamable: false }, 503);
      if (status.streamable) return json({ state: "converting", codec: "H.265 / HEVC", progress: 0.5, streamable: true }, 503);
      return json({ state: "converting", codec: "H.265 / HEVC", progress: 0.25, streamable: false }, 503);
    });

    const { el, video } = await mount();
    const loadsBefore = stateOf(video).loads;
    video.dispatchEvent(new Event("error"));
    await until(() => el.getAttribute("data-state") === "preparing");
    await until(() => asked.includes("convert"));
    assert.ok(el.querySelector('[part~="carlos-video-player-preparing"] carlos-busy-ring') !== null, "the ring is over the frame");
    assert.equal(el.querySelector('[part~="carlos-video-player-preparing-text"]'), null, "no percentage before two seconds");

    await until(() => el.querySelector('[part~="carlos-video-player-preparing-text"]')?.textContent === "Preparing · 25%", 4000);
    status = { state: "converting", codec: "H.265 / HEVC", progress: 0.5, streamable: true };
    await until(() => el.getAttribute("data-state") === "playing", 4000);
    assert.equal(stateOf(video).loads, loadsBefore + 1, "the copy reloads the video once");
    assert.equal(stateOf(video).plays >= 1, true, "the reloaded video plays");
  });

  it("fails when the address is not the media route, says why when carlOS knows, and emits back", async () => {
    stubFetch(() => new Response("<!doctype html><title>Not found</title>", { status: 404, headers: { "content-type": "text/html" } }));
    const { el, video } = await mount({ autoplay: false });
    ready(video, 60);
    let backs = 0;
    el.addEventListener("back", () => { backs += 1; });
    video.dispatchEvent(new Event("error"));
    await until(() => el.getAttribute("data-state") === "failed");
    assert.equal(part(el, "carlos-video-player-failed-title").textContent, "This video can't be played");
    assert.equal(el.querySelector('[part~="carlos-video-player-failed-reason"]'), null);
    part(el, "carlos-video-player-back").click();
    assert.equal(backs, 1);

    const second = await mount({ autoplay: false });
    ready(second.video, 60);
    stubFetch(() => json({ state: "failed", codec: "H.265", progress: 0, streamable: false, reason: "This copy could not be made." }, 415));
    second.video.dispatchEvent(new Event("error"));
    await until(() => second.el.getAttribute("data-state") === "failed");
    assert.equal(part(second.el, "carlos-video-player-failed-reason").textContent, "This copy could not be made.");
  });

  it("asks carlOS for fullscreen and keep-awake, emits fullscreen on every change, leaves fullscreen on its event, and follows the keyboard", async () => {
    const carlos = installCarlos();
    const { el, video } = await mount();
    /** @type {boolean[]} */
    const fullOn = [];
    el.addEventListener("fullscreen", (event) => fullOn.push(/** @type {CustomEvent<{ on: boolean }>} */ (event).detail.on));
    ready(video, 120);
    await until(() => el.getAttribute("data-state") === "playing");
    await until(() => carlos.argsOf("window.keepAwake").length >= 1);
    assert.deepEqual(carlos.argsOf("window.keepAwake")[0], [true]);

    press(" ");
    await until(() => carlos.argsOf("window.keepAwake").some((args) => Array.isArray(args) && args[0] === false));
    press(" ");
    await until(() => el.getAttribute("data-state") === "playing");

    part(el, "carlos-video-player-fullscreen").click();
    await until(() => carlos.argsOf("window.fullscreen").some((args) => Array.isArray(args) && args[0] === true));
    await until(() => el.hasAttribute("data-fullscreen"));
    assert.equal(part(el, "carlos-video-player-fullscreen").getAttribute("aria-label"), "Exit fullscreen");
    assert.deepEqual(fullOn, [true]);

    carlos.emit("window.fullscreen", { on: false, reason: "back" });
    await until(() => !el.hasAttribute("data-fullscreen"));
    assert.equal(part(el, "carlos-video-player-fullscreen").getAttribute("aria-label"), "Fullscreen");
    assert.deepEqual(fullOn, [true, false]);

    press("f");
    await until(() => el.hasAttribute("data-fullscreen"));
    press("Escape");
    await until(() => !el.hasAttribute("data-fullscreen"));
    assert.deepEqual(fullOn, [true, false, true, false]);
    const last = carlos.argsOf("window.fullscreen").at(-1);
    assert.deepEqual(last, [false]);

    el.remove();
    await until(() => carlos.argsOf("window.keepAwake").at(-1)?.[0] === false);
  });

  it("hides its own Back button when back is false", async () => {
    const { el } = await mount({ back: false });
    assert.equal(el.querySelector('[part~="carlos-video-player-back"]'), null);
    assert.equal(el.querySelector('button[aria-label="Back"]'), null);
  });

  it("asks for fullscreen when the phone turns sideways while playing", async () => {
    const realMatchMedia = globalThis.matchMedia;
    /** @type {Set<(event: { matches: boolean }) => void>} */
    const listeners = new Set();
    const mql = {
      matches: false,
      media: "(orientation: landscape)",
      addEventListener(/** @type {string} */ type, /** @type {(event: { matches: boolean }) => void} */ fn) { if (type === "change") listeners.add(fn); },
      removeEventListener(/** @type {string} */ type, /** @type {(event: { matches: boolean }) => void} */ fn) { if (type === "change") listeners.delete(fn); },
    };
    globalThis.matchMedia = /** @type {typeof globalThis.matchMedia} */ (/** @type {unknown} */ ((query) => (query === "(orientation: landscape)" ? mql : realMatchMedia.call(globalThis, query))));
    cleanup(() => { globalThis.matchMedia = realMatchMedia; });
    const carlos = installCarlos();
    const { el, video } = await mount();
    /** @type {boolean[]} */
    const fullOn = [];
    el.addEventListener("fullscreen", (event) => fullOn.push(/** @type {CustomEvent<{ on: boolean }>} */ (event).detail.on));
    ready(video, 120);
    await until(() => el.getAttribute("data-state") === "playing");
    mql.matches = true;
    for (const fn of [...listeners]) fn({ matches: true });
    await until(() => carlos.argsOf("window.fullscreen").some((args) => Array.isArray(args) && args[0] === true));
    await until(() => el.hasAttribute("data-fullscreen"));
    assert.deepEqual(fullOn, [true]);
    mql.matches = false;
    for (const fn of [...listeners]) fn({ matches: false });
    await until(() => !el.hasAttribute("data-fullscreen"));
    assert.deepEqual(fullOn, [true, false]);
  });

  it("uses the element's own requestFullscreen in a tab without carlOS", async () => {
    const { el, video } = await mount({ autoplay: false });
    ready(video, 60);
    await until(() => el.getAttribute("data-state") === "paused");
    let requested = 0;
    /** @param {FullscreenOptions} [options] */
    const ask = async (options) => {
      requested += 1;
      return undefined;
    };
    el.requestFullscreen = /** @type {Element["requestFullscreen"]} */ (ask);
    part(el, "carlos-video-player-fullscreen").click();
    await until(() => el.hasAttribute("data-fullscreen"));
    assert.equal(requested, 1);
    assert.equal(part(el, "carlos-video-player-fullscreen").getAttribute("aria-label"), "Exit fullscreen");
    part(el, "carlos-video-player-fullscreen").click();
    await until(() => !el.hasAttribute("data-fullscreen"));
    assert.equal(part(el, "carlos-video-player-fullscreen").getAttribute("aria-label"), "Fullscreen");
  });
});
