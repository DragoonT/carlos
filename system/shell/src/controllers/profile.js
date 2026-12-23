/**
 * @file Settings › You: the name being typed, the photos to choose a picture from, and saving both
 * through the person controller, so every place that shows them changes at once.
 */
import { Controller } from "@lightstart/light/controller/class";
import { signal } from "@lightstart/light/signals";
import { t } from "@lightstart/i18n";
import person from "./person.js";

/** @import { PhotoThumb } from "../../../backend/contract.ts" */

class Profile extends Controller {
  /** The name in the field, saved or not. @type {import("@lightstart/light/signals").Signal<string>} */
  name = signal("");
  /** @type {import("@lightstart/light/signals").Signal<boolean>} */
  busy = signal(false);
  /** @type {import("@lightstart/light/signals").Signal<string>} */
  error = signal("");
  /** The photos to choose from, or null while they are not asked for. @type {import("@lightstart/light/signals").Signal<PhotoThumb[] | null>} */
  photos = signal(/** @type {PhotoThumb[] | null} */ (null));
  /** @type {import("@lightstart/light/signals").Signal<boolean>} */
  loading = signal(false);

  constructor() {
    super("profile");
  }

  /** The page opened: the field starts from the saved name. @returns {void} */
  open() {
    this.name.value = person.name.value;
    this.error.value = "";
    this.closePhotos();
  }

  /** Whether the field holds a name that is not the saved one. @returns {boolean} */
  changed() {
    const name = this.name.value.trim();
    return name.length > 0 && name !== person.name.value;
  }

  /** @returns {Promise<void>} */
  async saveName() {
    if (!this.changed()) return;
    if (await this._save(this.name.value.trim(), person.picture.value)) this.name.value = person.name.value;
  }

  /** @param {string | null} picture A data URL, or null for the background. @returns {Promise<void>} */
  async setPicture(picture) {
    if (await this._save(person.name.value, picture)) this.closePhotos();
  }

  /** @returns {Promise<void>} */
  async openPhotos() {
    this.photos.value = [];
    this.loading.value = true;
    try {
      const photos = await person.recentPhotos();
      if (this.photos.value !== null) this.photos.value = photos;
    } catch {
      this.error.value = t("settings.you.photosFailed");
    } finally {
      this.loading.value = false;
    }
  }

  /** @returns {void} */
  closePhotos() {
    this.photos.value = null;
  }

  /** @param {string} name @param {string | null} picture @returns {Promise<boolean>} */
  async _save(name, picture) {
    if (this.busy.value) return false;
    this.busy.value = true;
    this.error.value = "";
    try {
      await person.save(name, picture);
      return true;
    } catch {
      this.error.value = t("settings.you.saveFailed");
      return false;
    } finally {
      this.busy.value = false;
    }
  }
}

export default new Profile();
