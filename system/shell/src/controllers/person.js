/**
 * @file The person controller.
 *
 * - `load`: the person at the phone, from the backend: their name and their picture, if there is one.
 * - `save`: the name and the picture, from the first-time setup or Settings › You.
 * - `recentPhotos`: the newest photos, small, to choose a picture from.
 */
import { Controller } from "@lightstart/light/controller/class";
import { signal } from "@lightstart/light/signals";
import { act } from "../lib/actions.js";
import { backend } from "../lib/backend/index.js";
import photo from "../models/photo.js";

/** @import { PhotoThumb } from "../../../backend/contract.ts" */

const PHOTO_LIMIT = 24;

class Person extends Controller {
  name = signal("");
  /** @type {import("@lightstart/light/signals").Signal<string | null>} */
  picture = signal(/** @type {string | null} */ (null));

  constructor() {
    super("person");
  }

  connected() {
    return this.load();
  }

  async load() {
    try {
      const me = await backend().call.me();
      this.name.value = typeof me.name === "string" ? me.name : "";
      this.picture.value = typeof me.picture === "string" && me.picture.length > 0 ? me.picture : null;
    } catch {
      this.name.value = "";
    }
  }

  /**
   * Keeps the name and the picture; the picture is a data URL or null.
   * @param {string} name
   * @param {string | null} picture
   */
  async save(name, picture) {
    const me = await backend().call.setMe({ name, picture });
    this.name.value = me.name;
    this.picture.value = me.picture ?? null;
  }

  /** @returns {Promise<PhotoThumb[]>} */
  async recentPhotos() {
    await act("photos.scan", null);
    const rows = await photo.getAll({ order: [{ field: "takenAt", direction: "desc" }], limit: PHOTO_LIMIT });
    const names = rows.map((row) => row.name).filter((name) => name.length > 0);
    if (names.length === 0) return [];
    const thumbs = await backend().call.photoThumbs(names);
    return Array.isArray(thumbs) ? thumbs.filter((thumb) => typeof thumb.data === "string") : [];
  }
}

export default new Person();
