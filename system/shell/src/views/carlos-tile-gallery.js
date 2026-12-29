import View from "@lightstart/light";
import { html } from "@lightstart/light/html";
import T from "@lightstart/light/types";
import { t } from "@lightstart/i18n";
import appearance from "../controllers/appearance.js";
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
    const tiles = appearance.tiles.value;
    const dark = tiles === "glass" || tiles === "tinted" || tiles === "dark";
    const count = door?.count ?? 0;
    const countText = count > 99 ? "99+" : count > 0 ? String(count) : "";
    const name = t("home.tile.gallery");
    const label = count === 0 ? name : t("home.hub.appNew", { name, count });
    this.classList.toggle("w", (this.entry?.cols ?? 1) > 1);
    this.classList.toggle("has-glyph", photo.length === 0);
    this.dataset.role = photo.length > 0 ? "content" : "door";
    this.style.setProperty("--carlos-tile", door?.color ?? "var(--color-app-gallery)");
    this.style.setProperty("--carlos-mark", dark ? (door?.markOnDark ?? "currentColor") : (door?.mark ?? "currentColor"));
    this.setAttribute("aria-label", label);
    if (photo.length > 0)
      return html`<carlos-tile .role=${"content"} name=${name} count=${countText}><div slot="cover" class="photo" style=${'background-image:url("' + photo + '")'}></div><div class="shade"></div></carlos-tile>`;
    return html`<carlos-tile .role=${"door"} name=${name} count=${countText}><span slot="glyph"><lc-icon name="os-app-gallery"></lc-icon></span></carlos-tile>`;
  }
}

View.register("carlos-tile-gallery", GalleryTile);
