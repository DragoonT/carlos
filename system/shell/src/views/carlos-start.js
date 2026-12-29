import View from "@lightstart/light";
import { attachBackdrop } from "../attach/backdrop.js";
import { element, html, key, nothing } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import homeLook from "../controllers/home-look.js";
import look from "../controllers/look.js";
import home from "../controllers/home.js";
import system from "../controllers/system.js";
import start, { COLUMNS } from "../controllers/start.js";
import apps from "../controllers/apps.js";
import { appById } from "../lib/apps.js";
import { doorName } from "../lib/door-name.js";
import { markOf } from "../lib/mark.js";

/** @import { DockApp, HomeTile } from "../lib/home.js" */

/** @typedef {import("../controllers/start.js").ListEntry} ListEntry */

/** The dock's own stroked marks, for the four a phone starts with; any other app draws its record's. @type {Readonly<Record<string, string>>} */
const DOCK_GLYPHS = Object.freeze({ phone: "phone", browser: "globe", messages: "message", camera: "camera" });

/** How far a mouse drags across Start to turn its page; a finger scrolls the pages themselves. */
const DRAG_PX = 60;

class StartView extends View {
  /** @type {{ x: number, y: number } | null} */
  _drag = null;
  /** The place the pages were last sent to or came to rest at, so a redraw under a finger moves nothing. */
  _place = -1;

  /** @param {PointerEvent} event */
  _down(event) {
    this._drag = event.pointerType === "mouse" ? { x: event.clientX, y: event.clientY } : null;
  }

  /** @param {PointerEvent} event */
  _up(event) {
    const drag = this._drag;
    this._drag = null;
    if (drag === null) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (Math.abs(dx) < DRAG_PX || Math.abs(dx) <= Math.abs(dy)) return;
    start.goTo(start.place() + (dx < 0 ? 1 : -1));
  }

  /** @returns {HTMLElement | null} */
  _track() {
    return this.querySelector(":scope > .start-pages");
  }

  /** The foot (the dock and the pages' marks) stays put between the pages of tiles and leaves with the last one for All apps. */
  _scrolled() {
    const track = this._track();
    const foot = /** @type {HTMLElement | null} */ (this.querySelector(":scope > .start-foot"));
    if (track === null || foot === null) return;
    const over = Math.max(0, track.scrollLeft - (start.pages.value.length - 1) * track.clientWidth);
    foot.style.transform = over > 0 ? "translateX(" + String(-over) + "px)" : "";
  }

  /** The pages came to rest: Start is where they are. */
  _rested() {
    const track = this._track();
    if (track === null || track.clientWidth === 0) return;
    this._scrolled();
    this._place = Math.round(track.scrollLeft / track.clientWidth);
    start.goTo(this._place);
  }

  /** Bring the pages to where Start is, unless they are there or on their way. @param {boolean} [atOnce] */
  _follow(atOnce = false) {
    const track = this._track();
    if (track === null || track.clientWidth === 0) return;
    const place = start.place();
    if (place === this._place && !atOnce) return;
    const first = this._place === -1;
    this._place = place;
    track.scrollTo({ left: place * track.clientWidth, behavior: atOnce || first || matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    this._scrolled();
  }

  /** @param {HomeTile} entry */
  tile(entry) {
    return key(entry.id, element("carlos-tile-" + entry.kind, {
      ".entry": entry,
      "data-cols": String(entry.cols),
      "data-steps": String(entry.steps),
    }));
  }

  /** @param {ListEntry} entry */
  mark(entry) {
    if (entry.installed !== undefined)
      return html`<carlos-app-mark slot="leading" class="app-icon" .app=${entry.installed}></carlos-app-mark>`;
    const app = entry.app === undefined ? null : appById(entry.app);
    if (app === null) return html`<span slot="leading" class="app-icon"><lc-icon name="os-globe"></lc-icon></span>`;
    return html`<carlos-app-mark slot="leading" class=${"app-icon " + app.id} .app=${app}></carlos-app-mark>`;
  }

  /** A folder's mark: its first apps' colours, two by two. @param {ListEntry[]} entries */
  foldMark(entries) {
    const colors = entries.slice(0, 4).map((entry) => (entry.installed !== undefined ? markOf(entry.installed).color : ""));
    return html`<span slot="leading" class="app-icon fold-mark" aria-hidden="true">${colors.map((color) => html`<i style=${"background:" + color}></i>`)}</span>`;
  }

  /** A folder's page in place of the list: back, its name, what it is, its apps. @param {ListEntry} folder */
  folderPage(folder) {
    const entries = folder.folder?.entries ?? [];
    return html`<div class="folder-page">
      <button type="button" class="folder-back" @click=${() => { start.folder.value = ""; }}><lc-icon name="os-left"></lc-icon>${t("home.start.allApps")}</button>
      <div class="folder-title">${folder.name}</div>
      ${folder.folder !== undefined && folder.folder.caption.length > 0 ? html`<div class="folder-caption">${folder.folder.caption}</div>` : nothing}
      ${entries.map((entry) => this.row(entry))}
    </div>`;
  }

  /** @param {ListEntry} entry */
  row(entry) {
    const open = () => {
      start.showTiles();
      start.folder.value = "";
      if (entry.app !== undefined) start.launch(entry.app);
      else if (entry.installed !== undefined) void apps.launch(entry.installed.id);
    };
    return html`<lc-list-row class="app" label=${entry.name} @select=${open}>${this.mark(entry)}</lc-list-row>`;
  }

  list() {
    const open = start.openFolder();
    if (open !== null) return this.folderPage(open);
    let last = "";
    return start.listEntries().map((entry) => {
      const letter = entry.name.charAt(0).toUpperCase();
      const heading = letter === last ? nothing : html`<div class="letter">${letter}</div>`;
      last = letter;
      if (entry.folder !== undefined) {
        const folder = entry.folder;
        return html`${heading}<lc-list-row class="app folder" label=${entry.name} hint=${t("folders.apps", { n: folder.entries.length })} @select=${() => start.showFolder(folder.id)}>
          ${this.foldMark(folder.entries)}<lc-icon slot="trailing" name="os-chevron"></lc-icon>
        </lc-list-row>`;
      }
      return html`${heading}${this.row(entry)}`;
    });
  }

  /** @param {DockApp} entry */
  dockApp({ door, count }) {
    const name = doorName(door);
    const label = count === 0 ? name : door.app === "phone" ? t("home.start.missedCall", { count }) : t("home.hub.appNew", { name, count });
    const glyph = Object.hasOwn(DOCK_GLYPHS, door.app) ? DOCK_GLYPHS[door.app] : door.glyph;
    return key(door.app, html`<button type="button" class="sq" data-role="door" style=${"--carlos-mark:" + door.mark} aria-label=${label} @click=${() => start.launch(door.app)}>
      <carlos-tile .role=${"door"} style="--carlos-tile-glyph-size:28px;--carlos-tile-glyph-inset:0"><span slot="glyph">${glyph !== undefined ? html`<lc-icon name=${"os-" + glyph}></lc-icon>` : door.image !== undefined ? html`<img src=${door.image} alt="" />` : door.text ?? ""}</span>${count > 0 ? html`<span class="n">${count}</span>` : nothing}</carlos-tile>
    </button>`);
  }

  /** The pages' marks: one for each page of tiles and one for All apps; none while there is only one page. @param {number} pages */
  marks(pages) {
    if (pages < 2) return nothing;
    const place = start.place();
    return html`<div class="start-marks">
      ${Array.from({ length: pages }, (_, index) => html`<button type="button" aria-label=${t("home.start.page", { n: index + 1, total: pages })} aria-current=${index === place ? "page" : nothing} @click=${() => start.goTo(index)}><i></i></button>`)}
      <button type="button" aria-label=${t("home.start.allApps")} @click=${() => start.goTo(pages)}><lc-icon name="os-list" size="12"></lc-icon></button>
    </div>`;
  }

  /** @param {CustomEvent<{ unit: number, step: number, steps: number }>} event */
  _layout(event) {
    const { unit, step, steps } = event.detail;
    const last = start.grid.peek();
    if (last.unit !== unit || last.step !== step || last.steps !== steps) start.grid.value = { unit, step, steps };
  }

  /** The home package Start shows on a phone, or null for the tiles. @returns {import("../../../backend/contract.ts").App | null} */
  _package() {
    return system.size.value === "compact" ? homeLook.shown.value : null;
  }

  render() {
    const shown = this._package();
    if (shown !== null)
      return html`<carlos-component-frame component="home" .record=${shown} .shown=${homeLook.shownId.value === shown.id} ground=${look.packageTheme.value.ground}
        @carlos-component-frame=${(/** @type {CustomEvent<import("./carlos-component-frame.js").ComponentFrameEvent>} */ event) => {
          if (event.detail.type === "failed") homeLook.failed(shown.id);
        }}></carlos-component-frame>`;
    const pages = start.pages.value;
    const { step } = start.grid.value;
    return html`
      <div class="start-pages" style=${step > 0 ? "--carlos-start-step:" + String(step) + "px" : ""}
        @scroll=${() => this._scrolled()} @scrollend=${() => this._rested()}
        @pointerdown=${(/** @type {PointerEvent} */ e) => this._down(e)} @pointerup=${(/** @type {PointerEvent} */ e) => this._up(e)} @pointercancel=${() => { this._drag = null; }}>
        ${pages.map((tiles, index) => key(index, html`<div class="start-page start-page-tiles">
          <lc-tile-grid class="home-grid" columns=${COLUMNS} gap="6" @grid-layout=${(/** @type {CustomEvent<{ unit: number, step: number, steps: number }>} */ e) => { if (index === 0) this._layout(e); }}>
            ${tiles.map((entry) => this.tile(entry))}
          </lc-tile-grid>
        </div>`))}
        <div class="start-page start-page-list"><div class="list"><div class="head">${t("home.start.allApps")}</div>${this.list()}</div></div>
      </div>
      <div class="start-foot" style=${step > 0 ? "--carlos-start-step:" + String(step) + "px" : ""}>
        ${this.marks(pages.length)}
        <div class="dock4">${home.dock.value.map((entry) => this.dockApp(entry))}</div>
      </div>
    `;
  }

  connected() {
    this.classList.add("menu", "metro");
    this.$own(attachBackdrop(this));
    const resized = new ResizeObserver(() => this._follow(true));
    resized.observe(this);
    this.$own(() => resized.disconnect());
  }

  updated() {
    const packaged = this._package() !== null;
    this.classList.toggle("list-shown", start.listShown.value);
    this.classList.toggle("packaged", packaged);
    if (packaged) this._place = -1;
    else this._follow();
  }
}

View.register("carlos-start", StartView);
