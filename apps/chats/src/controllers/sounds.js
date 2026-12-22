/** @file The recordings of the open chat: which are being fetched, which failed, and those there to play. */
import { Controller } from "@lightstart/light/controller/class";
import { signal } from "@lightstart/light/signals";
import sync from "./sync.js";

/** @typedef {{ state: "" | "loading" | "failed", src: string }} Sound */

/** @type {Sound} */
const NONE = { state: "", src: "" };

class Sounds extends Controller {
  /** @type {import("@lightstart/light/signals").Signal<Map<string, Sound>>} by message */
  held = signal(/** @type {Map<string, Sound>} */ (new Map()));

  constructor() {
    super("sounds");
  }

  /** @param {string} id @returns {Sound} */
  of(id) {
    return this.held.value.get(id) ?? NONE;
  }

  /** @param {string} id @param {Sound} sound */
  _set(id, sound) {
    this.held.value = new Map(this.held.peek()).set(id, sound);
  }

  /** @param {string} id */
  async need(id) {
    if (this.of(id).state === "loading" || this.of(id).src.length > 0) return;
    this._set(id, { state: "loading", src: "" });
    try {
      this._set(id, { state: "", src: await sync.sound(id) });
    } catch (error) {
      console.warn("[chats] a recording was not fetched", error);
      this._set(id, { state: "failed", src: "" });
    }
  }

  clear() {
    this.held.value = new Map();
  }
}

export default new Sounds();
