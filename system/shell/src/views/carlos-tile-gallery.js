import View from "@lightstart/light";
import { html } from "@lightstart/light/html";
import T from "@lightstart/light/types";
import { t } from "@lightstart/i18n";
import start from "../controllers/start.js";

/** @import { HomeTile } from "../lib/home.js" */

/** Gallery's tile: the newest picture, or Gallery's mark while there is none. */
class GalleryTile extends View.props({
  entry: /** @type {import("@lightstart/light/types").TypeDefinition<HomeTile | null>} */ (T.object({ attribute: false, defaultValue: null })),
}) {
  connected() {
    this.classList.add("tile", "gallery");
    this.setAttribute("role", "button");
    this.setAttribute("tabindex", "0");
    this.addEventListener("click", () => start.launch("gallery"));
  }

  render() {
    const door = this.entry?.door;
    const photo = start.latestPhoto.value;
    this.classList.toggle("w", (this.entry?.cols ?? 1) > 1);
    this.classList.toggle("has-glyph", photo.length === 0);
    this.dataset.role = photo.length > 0 ? "content" : "door";
    this.style.setProperty("--carlos-tile", door?.color ?? "var(--color-app-gallery)");
    this.style.setProperty("--carlos-mark", door?.mark ?? "currentColor");
    this.setAttribute("aria-label", t("home.tile.gallery"));
    if (photo.length > 0)
      return html`<carlos-tile .role=${"content"} name=${t("home.tile.gallery")}><div slot="cover" class="photo" style=${'background-image:url("' + photo + '")'}></div><div class="shade"></div></carlos-tile>`;
    return html`<carlos-tile .role=${"door"} name=${t("home.tile.gallery")}><span slot="glyph"><lc-icon name="os-app-gallery"></lc-icon></span></carlos-tile>`;
  }
}

View.register("carlos-tile-gallery", GalleryTile);
