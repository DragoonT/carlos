/**
 * @file The native player in the shell: one foreground video played by carlos-player over the
 * screen, its state from the backend's `nativePlayer` event and `nativePlayerState`, and its
 * commands through `nativePlayerControl`. While it is open the screen stays on under its own
 * hold, locking closes it, the screen going off pauses it, and Back closes it before any other
 * layer. A player that fails after it started has no window and takes no hold: the shell shows a
 * notice with the video's name and the player's message, logs the message, and Back goes on to
 * the layers below.
 */
import { Controller } from "@lightstart/light/controller/class";
import { computed, effect, signal } from "@lightstart/light/signals";
import { t } from "@lightstart/i18n";
import { backend } from "../lib/backend/index.js";
import { closedNativePlayer } from "../lib/native-player.js";
import lock from "./lock.js";
import navigation, { LAYER } from "./navigation.js";
import notifications from "./notifications.js";
import power from "./power.js";

/** @import { NativePlayerState, NativePlayerPhase } from "../lib/native-player.js" */

const PHASES = new Set(["opening", "playing", "paused", "buffering", "ended", "error", "closed"]);

/**
 * @param {unknown} value
 * @returns {NativePlayerState | null}
 */
const stateOf = (value) => {
  if (typeof value !== "object" || value === null) return null;
  const record = /** @type {Record<string, unknown>} */ (value);
  const phase = typeof record["state"] === "string" ? record["state"] : "";
  if (!PHASES.has(phase)) return null;
  const number = (/** @type {unknown} */ field) => (typeof field === "number" && Number.isFinite(field) && field > 0 ? field : 0);
  return {
    state: /** @type {NativePlayerPhase} */ (phase),
    position: number(record["position"]),
    duration: number(record["duration"]),
    title: typeof record["title"] === "string" ? record["title"] : "",
    message: typeof record["message"] === "string" ? record["message"] : "",
  };
};

class NativePlayer extends Controller {
  /** The player's state as the backend reports it. @type {import("@lightstart/light/signals").Signal<NativePlayerState>} */
  state = signal(closedNativePlayer());
  /** Whether the native window is up (any state but closed or a failure). @type {import("@lightstart/light/signals").Computed<boolean>} */
  opened = computed(() => this.state.value.state !== "closed" && this.state.value.state !== "error");

  constructor() {
    super("native-player");
  }

  connected() {
    this.$own(backend().on("nativePlayer", (value) => this._apply(value, true)));
    this.$own(navigation.layer({
      priority: LAYER.player,
      back: () => {
        if (!this.opened.peek()) return false;
        void this.close();
        return true;
      },
    }));
    const onLock = effect(() => {
      if (lock.locked.value && this.opened.value) void this.close();
    });
    this.$own(() => onLock.dispose());
    const onScreen = effect(() => {
      if (power.screenOn.value || !this.opened.value) return;
      const phase = this.state.value.state;
      if (phase === "playing" || phase === "buffering" || phase === "opening") void this.pause();
    });
    this.$own(() => onScreen.dispose());
    this.$own(() => power.hold(false, "native-player"));
    void backend()
      .call.nativePlayerState()
      .then((value) => this._apply(value, false))
      .catch(() => {});
    return null;
  }

  /** @param {unknown} value @param {boolean} fromEvent */
  _apply(value, fromEvent) {
    const next = stateOf(value);
    if (next === null) return;
    const previous = this.state.peek();
    this.state.value = next;
    if (next.state === "closed" || next.state === "error") {
      power.hold(false, "native-player");
      if (next.state === "error" && fromEvent && previous.state !== "error") {
        const text = [next.title, next.message].filter((part) => part.length > 0).join(": ");
        notifications.notify({
          app: "gallery",
          appName: t("home.tile.gallery"),
          title: t("shell.nativePlayer.failed"),
          text,
          // It answers the tap that asked for the video, so Do not disturb shows it too.
          answer: true,
        });
        void backend().log("warn", "native player: " + next.message);
      }
      return;
    }
    power.hold(true, "native-player");
    // An ended video stays on its last frame with Replay; the person closes it.
  }

  /**
   * @param {"play" | "pause" | "seek" | "close"} command
   * @param {number} [ms]
   * @returns {Promise<void>}
   */
  async _control(command, ms) {
    try {
      if (ms === undefined) await backend().call.nativePlayerControl(command);
      else await backend().call.nativePlayerControl(command, ms);
    } catch (error) {
      void backend().log("warn", "native player: " + String(error));
    }
  }

  /** @returns {Promise<void>} */
  play() {
    return this._control("play");
  }

  /** @returns {Promise<void>} */
  pause() {
    return this._control("pause");
  }

  /** @param {number} ms @returns {Promise<void>} */
  seek(ms) {
    if (!Number.isFinite(ms)) return Promise.resolve();
    const duration = this.state.peek().duration;
    const position = Math.max(0, Math.round(duration > 0 ? Math.min(ms, duration) : ms));
    return this._control("seek", position);
  }

  /** @returns {Promise<void>} */
  close() {
    return this._control("close");
  }
}

export default new NativePlayer();
