/**
 * @file The lock screen's host: it covers the screen while the shell is locked, paints the look's
 * theme, and shows the chosen lock package in the lock component's frame (carlos-component-frame,
 * which runs its health check). There is one lock, the person's: when it fails (no origin to serve
 * it from, or nothing drawn ten seconds after the screen came on), or it is made only for phones and
 * this is a desktop (its record's `layouts`), no other lock face stands in; the theme's ground stays,
 * and a tap, a click or a key goes to the PIN (or opens, without one), the journal saying why. The
 * PIN keypad is a view of its own, drawn above it.
 *
 * The package's frame is there while the phone is unlocked too, so the screen comes on to a lock
 * already drawn instead of one still loading. Each frame opens once: as the lock opens the next is
 * made (`lock.round`), drawn unseen until it says its first frame is (`ready`), then kept without
 * drawing (`away`) until the screen starts to fade out, when it draws again under the black.
 */
import View from "@lightstart/light";
import { html, nothing } from "@lightstart/light/html";
import { effect } from "@lightstart/light/signals";
import { attachBackdrop } from "../attach/backdrop.js";
import lock from "../controllers/lock.js";
import lockLook from "../controllers/lock-look.js";
import systemLook from "../controllers/look.js";
import power from "../controllers/power.js";
import { t } from "@lightstart/i18n";
import system from "../controllers/system.js";

/** @import { App } from "../../../backend/contract.ts" */
/** @import { ComponentFrameEvent } from "./carlos-component-frame.js" */

class LockView extends View {
  /** @type {"frame" | "fallback"} */
  _phase = "frame";
  /** The round (`lock.round`) the frame here was made for. */
  _round = -1;
  /** The lock the frame was made for, and with it the version and settings it was made with. */
  _lookId = "";
  _made = "";
  /** Where the package is served from, for its mark (its origin, or its folder in a tab). */
  _base = "";
  /** Whether the frame here failed for want of the package's address: asked for again as the screen comes on. */
  _unserved = false;

  connected() {
    this.id = "lock";
    this.classList.add("lockscreen");
    let on = power.screenOn.peek();
    const waking = effect(() => {
      const was = on;
      on = power.screenOn.value;
      if (on && !was && this._unserved && !lock.pinShown.peek()) lock.renew();
    });
    this.$own(() => waking.dispose());
    this.$own(attachBackdrop(this));
    document.addEventListener("keydown", this._key);
    this.$own(() => document.removeEventListener("keydown", this._key));
    return null;
  }

  updated() {
    const look = lockLook.look.value;
    const id = look === null ? "" : look.id;
    const made = look === null ? "" : look.id + " " + look.version + " " + JSON.stringify(lockLook.options.value);
    // A new version or setting waits for the lock to open: the one the person is looking at stays.
    if (id !== this._lookId || (made !== this._made && !lock.locked.value)) {
      this._lookId = id;
      this._made = made;
      if (this._round === lock.round.value) {
        lock.renew();
        return;
      }
    }
    if (lock.round.value === this._round) return;
    this._round = lock.round.value;
    this._base = "";
    this._unserved = false;
    this._phase = "frame";
    void this.$requestUpdate();
  }

  /**
   * The package's process ended (out of memory, a crash). One that had drawn is made again; one
   * that had not would only end again, so the ground that leads to the PIN stands in.
   * @returns {void}
   */
  _gone() {
    if (lock.packageShown.value) {
      lock.renew();
      return;
    }
    this._phase = "fallback";
    void this.$requestUpdate();
  }

  /** @param {ComponentFrameEvent} detail */
  _onFrame(detail) {
    if (detail.type === "placed") this._base = detail.base;
    else {
      this._unserved = detail.unserved;
      this._phase = "fallback";
    }
    void this.$requestUpdate();
  }

  /**
   * The package's mark beside the keypad, from where the package is served.
   * @param {App | null} look
   * @returns {string}
   */
  _markOf(look) {
    if (look === null || look.lock === null || look.lock.mark.length === 0 || this._phase !== "frame") return "";
    const base = this._base;
    if (base.length === 0) return "";
    const prefix = base.endsWith("/") ? base : base + "/";
    return prefix + look.lock.mark.replace(/^\/+/, "");
  }

  /** @returns {Promise<void>} */
  async _go() {
    if (lock.pinShown.value) return;
    if ((await lock.go()) === "open") lock.opened();
  }

  /** @param {KeyboardEvent} event */
  _key = (event) => {
    if (!lock.locked.value || lock.pinShown.value || system.mode.value === "desktop" || this.querySelector(".lock-failed") === null) return;
    if (["Shift", "Control", "Alt", "Meta", "Tab"].includes(event.key)) return;
    event.preventDefault();
    void this._go();
  };

  /** @param {App | null} look @param {string} ground */
  _content(look, ground) {
    const unfit = look !== null && system.mode.value === "desktop" && !look.layouts.includes("desktop");
    if (this._phase === "fallback" || look === null || unfit) {
      if (!lock.fellBack.value) queueMicrotask(() => (lock.fellBack.value = true));
      return html`<button type="button" class="lock-failed" aria-label=${t("lock.fallback.unlock")} @click=${() => void this._go()}></button>`;
    }
    return html`<carlos-component-frame component="lock" .record=${look} .shown=${lock.packageShown.value} ground=${ground}
      @gone=${() => this._gone()}
      @carlos-component-frame=${(/** @type {CustomEvent<ComponentFrameEvent>} */ event) => this._onFrame(event.detail)}></carlos-component-frame>`;
  }

  render() {
    this.classList.toggle("leaving", lock.leaving.value);
    const locked = lock.locked.value;
    const drawn = lock.packageShown.value || lock.fellBack.value;
    this.inert = !locked;
    this.classList.toggle("ready", !locked && (!drawn || power.dim.value === "in"));
    this.classList.toggle("away", !locked && drawn && power.dim.value !== "in");
    if (this._round !== lock.round.value) return nothing;
    const look = lockLook.look.value;
    const theme = systemLook.packageTheme.value;
    this.style.setProperty("--carlos-lock-ground", theme.ground);
    this.style.setProperty("--carlos-lock-ink", theme.ink);
    this.style.setProperty("--carlos-lock-ink-dim", theme.inkDim);
    this.style.setProperty("--carlos-lock-accent", theme.accent);
    this.style.setProperty("--carlos-lock-font", theme.font);
    return html`
      ${this._content(look, theme.ground)}
      ${locked && (lock.pinShown.value || system.mode.value === "desktop") ? html`<carlos-lock-pin mark=${this._markOf(look)}></carlos-lock-pin>` : nothing}
    `;
  }
}

View.register("carlos-lock", LockView);
