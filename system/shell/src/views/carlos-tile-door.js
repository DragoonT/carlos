import View from "@lightstart/light";
import T from "@lightstart/light/types";
import { html, nothing } from "@lightstart/light/html";
import start from "../controllers/start.js";
import { doorName } from "../lib/door-name.js";

/** @import { HomeTile } from "../lib/home.js" */

class DoorTile extends View.props({
  entry: /** @type {import("@lightstart/light/types").TypeDefinition<HomeTile | null>} */ (T.object({ attribute: false, defaultValue: null })),
}) {

  connected() {
    this.classList.add("tile", "has-glyph");
    this.setAttribute("role", "button");
    this.setAttribute("tabindex", "0");
    this.dataset.role = "door";
    this.addEventListener("click", () => this.open());
  }

  open() {
    const door = this.entry?.door;
    if (door === undefined) return;
    if (door.folder !== undefined) start.showFolder(door.folder);
    else start.launch(door.app);
  }

  render() {
    const door = this.entry?.door;
    if (door === undefined) return nothing;
    const name = doorName(door);
    const live = door.live ?? null;
    this.style.setProperty("--carlos-tile", door.color);
    this.style.setProperty("--carlos-mark", door.mark);
    this.classList.toggle("ink", door.ink === true);
    this.classList.toggle("w", (this.entry?.cols ?? 1) > 1);
    this.setAttribute("aria-label", name);
    return html`
      <carlos-tile .role=${live === null ? "door" : "live"} name=${name} ?ink=${door.ink === true}>
        ${live !== null ? nothing : html`<span slot="glyph">${door.tiles !== undefined ? html`<span class="fold-mark big" aria-hidden="true">${door.tiles.map((color) => html`<i style=${"background:" + color}></i>`)}</span>` : door.image !== undefined ? html`<img src=${door.image} alt="" />` : door.glyph !== undefined ? html`<lc-icon name=${"os-" + door.glyph}></lc-icon>` : door.text !== undefined ? html`<span style="font:600 40px 'Noto Sans', sans-serif">${door.text}</span>` : html`<lc-icon name="os-apps"></lc-icon>`}</span>`}
        ${live === null ? nothing : html`
          ${live.text.length > 0 ? html`<span slot="live" class="big" style="font-size:18px">${live.text}</span>` : nothing}
          ${live.sub !== undefined && live.sub.length > 0 ? html`<span slot="live" class="line">${live.sub}</span>` : nothing}
        `}
      </carlos-tile>
    `;
  }
}

View.register("carlos-tile-door", DoorTile);
