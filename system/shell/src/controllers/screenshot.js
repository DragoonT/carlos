/**
 * @file A screenshot taken with volume down and the power key (platforms/phone/session.sh) or Print
 * (Shift+Print for a part of the screen): just before, the
 * shell's passing banner and volume level leave the screen; after, it flashes once, and a notice
 * says where it went, even with Do not disturb, and opens the picture in Gallery.
 */
import { Controller } from "@lightstart/light/controller/class";
import { signal } from "@lightstart/light/signals";
import { backend } from "../lib/backend/index.js";
import apps from "./apps.js";
import notifications from "./notifications.js";
import volumeHud from "./volume-hud.js";
import { screenshotName, screenshotPlace } from "../lib/screenshot.js";

/** How long the flash lasts, in milliseconds. */
export const FLASH_MS = 420;

class Screenshot extends Controller {
  flash = signal(false);
  /** @type {ReturnType<typeof setTimeout> | null} */
  _timer = null;

  constructor() {
    super("screenshot");
  }

  connected() {
    this.$own(backend().on("screenshot", (path) => this.taken(path)));
    this.$own(backend().on("screenshotPrepare", () => this.prepare()));
    this.$own(() => {
      if (this._timer !== null) clearTimeout(this._timer);
    });
    return null;
  }

  /** The banner and the volume level come off the screen before the screenshot is taken. @returns {void} */
  prepare() {
    notifications.clearBanner();
    volumeHud.hide();
  }

  /** @param {string} path the screenshot's file relative to the home */
  taken(path) {
    this.flash.value = true;
    if (this._timer !== null) clearTimeout(this._timer);
    this._timer = setTimeout(() => {
      this._timer = null;
      this.flash.value = false;
    }, FLASH_MS);
    const name = screenshotName(path);
    // Shown even with Do not disturb, as it answers the keys just pressed; it opens the picture.
    notifications.notify({
      app: "gallery",
      appName: "Gallery",
      title: "Screenshot saved",
      text: screenshotPlace(name),
      onOpen: () => void (name.length > 0 ? apps.open("gallery", "/photo/" + encodeURIComponent(name)) : apps.launch("gallery")),
      answer: true,
    });
  }
}

export default new Screenshot();
