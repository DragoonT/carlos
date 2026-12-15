/**
 * @file The speech model behind transcription: the backend's state, and the Download, Cancel and
 * Remove it offers. The model runs on this phone; only the download reaches the network.
 */
import { Controller } from "@lightstart/light/controller/class";
import { signal } from "@lightstart/light/signals";
import { backend } from "../lib/backend/index.js";

/** @import { SpeechModelProgress, SpeechModelState } from "../../../backend/contract.ts" */

class SpeechModel extends Controller {
  /** The model and the engine that reads it, null until the backend answers. @type {import("@lightstart/light/signals").Signal<SpeechModelState | null>} */
  state = signal(/** @type {SpeechModelState | null} */ (null));
  /** The last failure, else "". @type {import("@lightstart/light/signals").Signal<string>} */
  error = signal("");

  constructor() {
    super("speech-model");
  }

  connected() {
    this.$own(backend().on("speechModel", (value) => this._progress(/** @type {SpeechModelProgress} */ (value))));
    void this.refresh();
    return null;
  }

  /** Read the state again, as Settings opens or a download ends. @returns {Promise<void>} */
  async refresh() {
    try {
      this.state.value = await backend().call.speechModelState();
    } catch (error) {
      this.error.value = String(error);
    }
  }

  /** @param {SpeechModelProgress} value */
  _progress(value) {
    this.error.value = value.state === "failed" ? value.error ?? "the download failed" : "";
    const current = this.state.value;
    const present = value.state === "done" ? true : value.state === "removed" ? false : current?.model.present ?? false;
    this.state.value = {
      engine: current?.engine ?? "parakeet",
      binary: current?.binary ?? true,
      model: {
        present,
        bytes: value.state === "removed" ? 0 : value.bytes,
        size: value.size,
      },
      downloading: value.state === "downloading" ? { pct: value.pct } : null,
      reason: current?.reason ?? "",
    };
    if (value.state === "done" || value.state === "removed") void this.refresh();
  }

  /** Download the model for the engine shown. @returns {Promise<void>} */
  async download() {
    this.error.value = "";
    try {
      await backend().call.speechModelDownload(this.state.value?.engine ?? "parakeet");
    } catch (error) {
      this.error.value = String(error);
    }
  }

  /** Stop the download; its part is kept. @returns {Promise<void>} */
  async cancel() {
    try {
      await backend().call.speechModelCancel();
    } catch (error) {
      this.error.value = String(error);
    }
  }

  /** Remove the downloaded model. @returns {Promise<void>} */
  async remove() {
    this.error.value = "";
    try {
      await backend().call.speechModelRemove();
    } catch (error) {
      this.error.value = String(error);
    }
  }
}

export default new SpeechModel();
