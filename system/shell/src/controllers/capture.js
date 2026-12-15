/**
 * @file The screen recording, as the page knows it: the backend's `capture` event, the state a
 * reload starts with, the sign in the status bar, and the Stop tile in quick settings. The sign is
 * one system use of the `screen` permission, kept while any recording runs; the tile calls
 * `captureStop` wherever the recording was started from.
 */
import { Controller } from "@lightstart/light/controller/class";
import { signal } from "@lightstart/light/signals";
import { t } from "@lightstart/i18n";
import { backend } from "../lib/backend/index.js";
import permissions from "./permissions.js";

/** @import { CaptureState } from "../../../backend/contract.ts" */

class Capture extends Controller {
  /** The recording the backend reports, or null. @type {import("@lightstart/light/signals").Signal<CaptureState | null>} */
  state = signal(/** @type {CaptureState | null} */ (null));

  constructor() {
    super("capture");
  }

  connected() {
    this.$own(backend().on("capture", (value) => this._changed(/** @type {CaptureState} */ (value))));
    void backend()
      .call.captureState()
      .then((value) => {
        if (value !== null) this._changed(value);
      })
      .catch(() => {});
    return null;
  }

  /** @param {CaptureState} value */
  _changed(value) {
    const was = this.state.value;
    this.state.value = value;
    if (value.state === "recording") {
      if (was === null || was.state !== "recording")
        permissions.started("system:capture", t("shell.statusbar.screen"), "screen");
    } else if (value.state === "stopped" || value.state === "failed") {
      permissions.stopped("system:capture", "screen");
    }
  }

  /** Stop the recording from quick settings. */
  async stop() {
    try {
      await backend().call.captureStop();
    } catch (error) {
      void backend().log("warn", "capture: " + String(error));
    }
  }
}

export default new Capture();
