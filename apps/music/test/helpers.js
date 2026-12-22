import music from "../src/controllers/music.js";
import { COVERS } from "./fixture.js";

/** The tests mount the views without the app's stylesheet: the scrollers get a height of their own. */
const roomStyle = () => {
  const style = document.createElement("style");
  style.textContent = ".music-scroll { height: 600px; overflow: auto } .az { display: block; height: 520px }";
  return style;
};

/** @type {HTMLStyleElement | null} */
let room = null;

/** @param {number} width @param {number} [height] */
export const setWidth = (width, height = 844) => {
  Object.defineProperty(globalThis, "innerWidth", { configurable: true, value: width });
  Object.defineProperty(globalThis, "innerHeight", { configurable: true, value: height });
  globalThis.dispatchEvent(new Event("resize"));
  room ??= document.head.appendChild(roomStyle());
};

export const restoreWidth = () => {
  room?.remove();
  room = null;
  Reflect.deleteProperty(globalThis, "innerWidth");
  Reflect.deleteProperty(globalThis, "innerHeight");
};

/**
 * @param {() => boolean} check
 * @param {number} [timeout]
 * @returns {Promise<void>}
 */
export const until = async (check, timeout = 4000) => {
  const end = Date.now() + timeout;
  for (;;) {
    if (check()) return;
    if (Date.now() >= end) throw new Error("timed out waiting");
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
};

/**
 * A stand-in for the host API's player and library calls, throwing on anything unmocked so an
 * error cannot pass silently.
 * @param {Record<string, (args: unknown[]) => unknown>} [overrides]
 */
export const installHost = (overrides = {}) => {
  const original = music.call;
  /** @type {Array<{ method: string, args: unknown[] }>} */
  const calls = [];
  music.call = async (method, args = []) => {
    calls.push({ method, args });
    const custom = overrides[method];
    if (custom !== undefined) return custom(args);
    if (method === "music.scan") return null;
    if (method === "music.covers") {
      const ids = Array.isArray(args[0]) ? args[0] : [];
      return ids.filter((id) => typeof id === "string" && COVERS[id] !== undefined).map((id) => ({ id, data: COVERS[id] }));
    }
    if (method === "media.play" || method === "media.queue" || method === "media.toggle" || method === "media.next" || method === "media.previous" || method === "media.seek" || method === "media.shuffle" || method === "media.repeat" || method === "apps.open") return null;
    throw new Error(`unexpected host call ${method}`);
  };
  return {
    calls,
    restore: () => {
      music.call = original;
    },
    /** @param {string} method */
    callsOf: (method) => calls.filter((entry) => entry.method === method),
  };
};

/**
 * @param {string} albumId
 * @param {string} trackId
 * @param {string[]} queue
 * @param {number} index
 * @param {Partial<import("../src/lib/music.js").MediaNow>} [patch]
 * @returns {import("../src/lib/music.js").MediaNow}
 */
export const nowOf = (albumId, trackId, queue, index, patch = {}) => ({
  trackId,
  albumId,
  title: patch.title ?? trackId,
  artist: patch.artist ?? "Zé Ramalho",
  album: patch.album ?? "A Terceira Lâmina",
  year: patch.year ?? 1981,
  cover: patch.cover ?? "",
  playing: patch.playing ?? true,
  position: patch.position ?? 30,
  duration: patch.duration ?? 259,
  at: patch.at ?? Date.now(),
  shuffle: patch.shuffle ?? false,
  repeat: patch.repeat ?? false,
  index,
  queue,
});

/** @param {Element} target @param {string} type @param {number} x @param {number} y */
export const pointer = (target, type, x, y) => {
  target.dispatchEvent(new PointerEvent(type, { bubbles: true, composed: true, cancelable: true, pointerId: 1, pointerType: "mouse", clientX: x, clientY: y, button: 0 }));
};
