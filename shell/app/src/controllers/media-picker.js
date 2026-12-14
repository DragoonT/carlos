/**
 * @file The system's media picker, which an app reaches through `media.pick`. For now the sheet is
 * not drawn: the seam answers no items and says so in the journal. A later step draws the sheet
 * here, over the asking app, and resolves only what the person picked.
 */
import { Controller } from "@lightstart/light/controller/class";
import journal from "./journal.js";

/** @typedef {{ kinds: string[], multiple: boolean, max: number }} PickOptions */
/** @typedef {{ hash: string, kind: string, mime: string, name: string, title: string, width?: number, height?: number, duration?: number }} PickedItem */
/** @typedef {{ items: PickedItem[] }} PickAnswer */

class MediaPicker extends Controller {
  constructor() {
    super("media-picker");
  }

  /**
   * Show the picker over the asking app and resolve what the person picked. The sheet is not
   * drawn yet, so nothing is picked; the log line says which app asked and for what.
   * @param {string} app
   * @param {string} appName
   * @param {PickOptions} options
   * @returns {Promise<PickAnswer>}
   */
  pick(app, appName, options) {
    journal.write("info", "media.pick: " + app + " (" + appName + ") asked for " + options.kinds.join(", ") + "; the picker sheet is not drawn yet");
    return Promise.resolve({ items: [] });
  }
}

const mediaPicker = new MediaPicker();

/**
 * The seam the host API calls: the system's picker over `app`, answering the items it picked.
 * @param {string} app
 * @param {string} appName
 * @param {PickOptions} options
 * @returns {Promise<PickAnswer>}
 */
export const pickMediaSheet = (app, appName, options) => mediaPicker.pick(app, appName, options);

export default mediaPicker;
