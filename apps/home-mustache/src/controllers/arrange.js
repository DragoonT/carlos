/**
 * @file The Mustache home's arranging state: whether the screen is up, the person's apps and the
 * rest as a local copy drawn at once, and each change sent to carlOS through `home.arrange`; a
 * failed change goes back to what carlOS last said, and carlOS's next value replaces the copy.
 */
import { Controller } from "@lightstart/light/controller/class";
import { effect, signal } from "@lightstart/light/signals";
import home from "./home.js";
import { addLocal, moveTo, removeLocal } from "../lib/arrange.js";

/** @import { HomeChange } from "@carlos/host" */
/** @import { HomeApp } from "./home.js" */

class Arrange extends Controller {
  /** Whether the arranging screen is up. @type {import("@lightstart/light/signals").Signal<boolean>} */
  active = signal(false);
  /** The person's apps, in order, as drawn now. @type {import("@lightstart/light/signals").Signal<HomeApp[]>} */
  pinned = signal(/** @type {HomeApp[]} */ ([]));
  /** The rest, by name, as drawn now. @type {import("@lightstart/light/signals").Signal<HomeApp[]>} */
  others = signal(/** @type {HomeApp[]} */ ([]));
  _known = { pinned: /** @type {HomeApp[]} */ ([]), others: /** @type {HomeApp[]} */ ([]) };

  _sending = 0;

  constructor() {
    super("arrange");
  }

  connected() {
    const kept = effect(() => {
      const apps = home.apps.value;
      this._known = { pinned: [...apps.pinned], others: [...apps.others] };
      if (this.active.peek() && this._sending <= 1) {
        this.pinned.value = this._known.pinned;
        this.others.value = this._known.others;
      }
    });
    this.$own(() => kept.dispose());
    const pressed = home.pressed.subscribe(() => this.done());
    this.$own(pressed);
    if (typeof document !== "undefined") {
      const visibility = () => {
        if (document.visibilityState === "hidden" && this.active.value) this.done();
      };
      document.addEventListener("visibilitychange", visibility);
      this.$own(() => document.removeEventListener("visibilitychange", visibility));
    }
    return null;
  }

  open() {
    const apps = home.apps.value;
    this._known = { pinned: [...apps.pinned], others: [...apps.others] };
    this.pinned.value = this._known.pinned;
    this.others.value = this._known.others;
    this.active.value = true;
  }

  done() {
    this.active.value = false;
  }

  /** @param {HomeChange} change */
  async _send(change) {
    this._sending += 1;
    const changed = await home.arrange(change).catch(() => false);
    this._sending -= 1;
    if (changed === false && this._sending === 0) this._restore();
  }

  _restore() {
    this.pinned.value = this._known.pinned;
    this.others.value = this._known.others;
  }

  /** Send an app back among the rest. @param {string} id */
  remove(id) {
    const next = removeLocal(this.pinned.peek(), this.others.peek(), id);
    if (!next.changed) return;
    this.pinned.value = next.pinned;
    this.others.value = next.others;
    void this._send({ do: "remove", id });
  }

  /** Put an app at the end of the person's own. @param {string} id */
  add(id) {
    const next = addLocal(this.pinned.peek(), this.others.peek(), id);
    if (!next.changed) return;
    this.pinned.value = next.pinned;
    this.others.value = next.others;
    void this._send({ do: "add", id });
  }

  /** Move an app of the person's own to a place. @param {string} id @param {number} to */
  move(id, to) {
    const next = moveTo(this.pinned.peek(), id, to);
    if (next.change === null) return;
    this.pinned.value = next.pinned;
    void this._send(next.change);
  }
}

export default new Arrange();
