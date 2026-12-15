/**
 * @file Photos' viewer: the photo alone on black over the grid it came from, its band and sheet,
 * and the stage that swipes to the next or previous photo (their routes), taps for the bars and
 * double-taps to zoom. The route carries the photo's name, so a woken app opens where it was.
 */
import View from "@lightstart/light";
import T from "@lightstart/light/types";
import { html, nothing } from "@lightstart/light/html";
import { signal } from "@lightstart/light/signals";
import { t } from "@lightstart/i18n";
import { navigate } from "@lightstart/app/web";
import { withPointerDrag } from "@lightstart/components/mixins/pointer-drag.js";
import photos from "../controllers/photos.js";
import photosState from "../controllers/photos-state.js";
import { dayLabel, durationLabel, megabytes, nameFromParam, photoCaption, photoRoute, sizeText, timeLabel, fullDate } from "../lib/photos.js";

/** @typedef {{ type: "next" } | { type: "previous" } | { type: "toggle-bars" } } ViewerGesture */
/** @typedef {{ x: number, y: number, at: number, moved: boolean, multi: boolean }} Gesture */
/** @typedef {{ distance: number, midX: number, midY: number, scale: number, tx: number, ty: number }} Pinch */
/** @typedef {{ scale: number, tx: number, ty: number }} Zoom */

/** How often the viewer asks how a video's conversion goes, and for how long (an hour). */
const VIDEO_POLL_MS = 1000;
const VIDEO_POLLS = 3600;

/** @typedef {{ name: string, state: "" | "idle" | "waiting" | "converting" | "failed", codec: string, progress: number }} VideoWait */
/** @typedef {{ state: string, codec: string, progress: number, streamable: boolean }} VideoStatus */

/**
 * What carlOS's media route says of a video (`?status`), whatever the answer's code; null when it
 * says nothing readable. `ask` is `convert` to start the conversion where it waits for a tap.
 * @param {string} url
 * @param {string} [ask]
 * @returns {Promise<VideoStatus | null>}
 */
const videoStatus = async (url, ask = "status") => {
  try {
    const answer = await fetch(url + (url.includes("?") ? "&" : "?") + ask, { cache: "no-store" });
    const body = /** @type {unknown} */ (await answer.json());
    if (body === null || typeof body !== "object") return null;
    const record = /** @type {Record<string, unknown>} */ (body);
    return {
      state: typeof record.state === "string" ? record.state : "",
      codec: typeof record.codec === "string" ? record.codec : "",
      progress: typeof record.progress === "number" ? Math.min(1, Math.max(0, record.progress)) : 0,
      streamable: record.streamable === true,
    };
  } catch {
    return null;
  }
};

const ViewerProps = View.props({
  name: T.string({ defaultValue: "" }),
});

const ViewerBase = /** @type {typeof ViewerProps} */ (View.createClass("photos-viewer", { mixins: [withPointerDrag({ handle: ".pv-stage", enabled: "_gesturesEnabled", multiple: true })] }, ViewerProps));

class PhotosViewer extends ViewerBase {
  static $trackRender = true;
  static $methodHooks = true;

  barsHidden = signal(false);
  /** A video this browser cannot play as it is: carlOS converting it (how far, in what codec), or giving up. */
  videoWait = signal(/** @type {VideoWait} */ ({ name: "", state: "", codec: "", progress: 0 }));
  /** @type {ReturnType<typeof setTimeout> | null} */
  _videoTimer = null;
  _videoPolls = 0;
  /** The video being streamed while it converts, so it is loaded once. */
  _videoStreaming = "";
  /** The address of the video that would not load, asked how it goes. */
  _videoSrc = "";
  /** @type {Gesture | null} */
  _gesture = null;
  /** @type {Pinch | null} */
  _pinch = null;
  /** @type {Zoom} */
  _zoom = { scale: 1, tx: 0, ty: 0 };
  /** @type {Map<number, { x: number, y: number }>} */
  _pointers = new Map();
  _lastTap = 0;
  /** @type {ReturnType<typeof setTimeout> | null} */
  _tapTimer = null;
  _shownName = "";
  _previousName = "";
  _editHash = "";
  _editTitle = "";
  _editTags = "";

  get _gesturesEnabled() {
    return photosState.sheet === "";
  }

  connected() {
    /** @param {KeyboardEvent} event */
    const onKey = (event) => {
      const target = event.target;
      if (target instanceof HTMLElement && (target.isContentEditable || target.matches("input, textarea, select"))) return;
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        this._go("previous");
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        this._go("next");
      } else if (event.key === "Escape") {
        event.preventDefault();
        this._close();
      }
    };
    globalThis.addEventListener("keydown", onKey);
    this.$own(() => globalThis.removeEventListener("keydown", onKey));
    return null;
  }

  firstUpdated() {
    this._shownName = this.name;
    this._previousName = this._shownName;
    photos.open(nameFromParam(this.name));
  }

  willUpdate() {
    this._previousName = this._shownName;
    this._shownName = this.name;
  }

  updated() {
    if (this._previousName === this._shownName) return;
    this._resetZoom();
    this.barsHidden.value = false;
    const name = nameFromParam(this.name);
    photos.open(name);
    if (this._previousName.length > 0 && this.name.length > 0) this._slide();
  }

  disconnected() {
    if (this._tapTimer !== null) clearTimeout(this._tapTimer);
    this._tapTimer = null;
    if (this._videoTimer !== null) clearTimeout(this._videoTimer);
    this._videoTimer = null;
    return null;
  }

  /** @param {{ x: number, y: number, pointerId: number }} point */
  onDragStart({ x, y, pointerId }) {
    this._pointers.set(pointerId, { x, y });
    if (this._pointers.size === 1) {
      this._gesture = { x, y, at: Date.now(), moved: false, multi: false };
      this._pinch = null;
      return;
    }
    if (this._pointers.size === 2) {
      if (this._gesture !== null) this._gesture.multi = true;
      const [a, b] = [...this._pointers.values()];
      if (a === undefined || b === undefined) return;
      this._pinch = {
        distance: Math.hypot(a.x - b.x, a.y - b.y),
        midX: (a.x + b.x) / 2,
        midY: (a.y + b.y) / 2,
        scale: this._zoom.scale,
        tx: this._zoom.tx,
        ty: this._zoom.ty,
      };
    }
  }

  /** @param {{ x: number, y: number, pointerId: number }} point */
  onDragMove({ x, y, pointerId }) {
    const pointer = this._pointers.get(pointerId);
    if (pointer === undefined) return;
    const previousX = pointer.x;
    const previousY = pointer.y;
    pointer.x = x;
    pointer.y = y;
    if (this._pointers.size >= 2 && this._pinch !== null) {
      const [a, b] = [...this._pointers.values()];
      if (a === undefined || b === undefined) return;
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      const midX = (a.x + b.x) / 2;
      const midY = (a.y + b.y) / 2;
      this._zoom.scale = Math.max(1, Math.min(5, this._pinch.scale * (distance / Math.max(1, this._pinch.distance))));
      this._zoom.tx = this._pinch.tx + (midX - this._pinch.midX);
      this._zoom.ty = this._pinch.ty + (midY - this._pinch.midY);
      if (this._gesture !== null) this._gesture.moved = true;
      this._applyZoom();
      return;
    }
    if (this._pointers.size === 1 && this._gesture !== null) {
      const dx = x - this._gesture.x;
      const dy = y - this._gesture.y;
      if (Math.hypot(dx, dy) > 8) this._gesture.moved = true;
      if (this._zoom.scale > 1.01) {
        this._zoom.tx += x - previousX;
        this._zoom.ty += y - previousY;
        this._applyZoom();
      }
    }
  }

  /** @param {{ dx: number, dy: number, cancelled: boolean, pointerId: number }} point */
  onDragEnd({ dx, dy, cancelled, pointerId }) {
    if (!this._pointers.has(pointerId)) return;
    this._pointers.delete(pointerId);
    if (this._pointers.size > 0) return;
    const done = this._gesture;
    this._gesture = null;
    this._pinch = null;
    if (done === null) return;
    const held = Date.now() - done.at;
    if (!done.multi && !done.moved && !cancelled && held < 450) {
      this._tap();
      return;
    }
    if (!done.multi && done.moved && !cancelled && held < 900 && this._zoom.scale <= 1.01)
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.2) this._go(dx < 0 ? "next" : "previous");
  }

  _tap() {
    const now = Date.now();
    if (now - this._lastTap < 300) {
      this._lastTap = 0;
      this._toggleZoom();
      return;
    }
    this._lastTap = now;
    this._tapTimer = setTimeout(() => {
      this._tapTimer = null;
      if (this._lastTap !== now) return;
      this._lastTap = 0;
      this.barsHidden.value = !this.barsHidden.value;
    }, 280);
  }

  /** @param {"next" | "previous"} direction */
  _go(direction) {
    const name = nameFromParam(this.name);
    const target = direction === "next" ? photos.nextName(name) : photos.previousName(name);
    if (target !== null) navigate(photoRoute(target));
  }

  _applyZoom() {
    const img = this.$(".pv-img");
    if (img instanceof HTMLElement) img.style.transform = "translate(" + String(this._zoom.tx) + "px, " + String(this._zoom.ty) + "px) scale(" + String(this._zoom.scale) + ")";
  }

  _resetZoom() {
    this._zoom = { scale: 1, tx: 0, ty: 0 };
    const img = this.$(".pv-img");
    if (img instanceof HTMLElement) img.style.transform = "";
  }

  _toggleZoom() {
    if (this._zoom.scale > 1.01) {
      this._resetZoom();
      return;
    }
    this._zoom = { scale: 2, tx: 0, ty: 0 };
    this._applyZoom();
  }

  _slide() {
    const slide = this.$(".pv-slide");
    if (!(slide instanceof HTMLElement)) return;
    const timing = /** @type {KeyframeAnimationOptions} */ ({ duration: 260, easing: "cubic-bezier(0.2, 0, 0, 1)" });
    slide.animate([{ transform: "translateX(100%)" }, { transform: "translateX(0)" }], timing);
  }

  _close() {
    photosState.closeSheet();
    navigate("/");
  }

  /** @param {string} kind */
  _command(kind) {
    if (kind === "info" || kind === "delete") photosState.openSheet(kind);
  }

  async _delete() {
    const name = nameFromParam(this.name);
    const next = photos.nextName(name) ?? photos.previousName(name);
    photosState.closeSheet();
    const left = await photos.remove(name);
    if (left === 0 || next === null) navigate("/");
    else navigate(photoRoute(next));
  }

  commandItems() {
    const entry = photos.entryFor(nameFromParam(this.name));
    const items = [{ id: "info", icon: "info", short: t("photos.command.info"), long: t("photos.command.info") }];
    if (entry === null || entry.kind !== "video")
      items.push({ id: "delete", icon: "trash-2", short: t("photos.command.delete"), long: t("photos.command.delete") });
    return items;
  }

  /**
   * Set the open item's title and tags through the library.
   * @param {string} hash
   */
  async _saveInfo(hash) {
    const tags = this._editTags
      .split(",")
      .map((tag) => tag.trim())
      .filter((tag) => tag.length > 0);
    try {
      await photos.updateItem(hash, { title: this._editTitle.trim(), tags });
    } catch {
      // The sheet keeps what was typed, so the person can try again.
    }
  }

  /**
   * @param {string} label
   * @param {string} value
   */
  _infoRow(label, value) {
    return html`<lc-list-row static label=${label} meta=${value}></lc-list-row>`;
  }

  renderSheet() {
    const sheet = photosState.sheet;
    const photo = photos.entryFor(nameFromParam(this.name));
    if (sheet === "" || photo === null) return nothing;
    if (sheet === "info") {
      const camera = typeof photo.camera === "string" ? photo.camera : "";
      const inLibrary = photo.inLibrary === true && typeof photo.hash === "string" && photo.hash.length > 0;
      if (inLibrary) {
        if (this._editHash !== photo.hash) {
          this._editHash = photo.hash ?? "";
          this._editTitle = photo.title ?? photo.name;
          this._editTags = (photo.tags ?? []).join(", ");
        }
      }
      return html`<carlos-sheet ?open=${true} ?grip=${true} title=${photo.title ?? photo.name} @close=${() => photosState.closeSheet()}>
        <div class="pv-info">
          ${inLibrary
            ? html`<label class="pv-field"><span class="pv-label">${t("photos.info.title")}</span>
                <input class="pv-input" type="text" .value=${this._editTitle}
                  @input=${(/** @type {Event} */ event) => {
                    const target = event.target;
                    if (target instanceof HTMLInputElement) this._editTitle = target.value;
                  }}></label>
              <label class="pv-field"><span class="pv-label">${t("photos.info.tags")}</span>
                <input class="pv-input" type="text" spellcheck="false" placeholder=${t("photos.info.tagsHint")} .value=${this._editTags}
                  @input=${(/** @type {Event} */ event) => {
                    const target = event.target;
                    if (target instanceof HTMLInputElement) this._editTags = target.value;
                  }}></label>`
            : nothing}
          ${this._infoRow(t("photos.info.taken"), fullDate(photo.takenAt))}
          ${camera.length > 0 ? this._infoRow(t("photos.info.camera"), camera) : nothing}
          ${photo.kind === "video" ? this._infoRow(t("photos.info.duration"), durationLabel(photo.duration)) : nothing}
          ${this._infoRow(t("photos.info.size"), sizeText(photo))}
          ${this._infoRow(t("photos.info.file"), megabytes(photo.bytes) + " MB")}
        </div>
        <div slot="actions" class="pv-actions">
          <button type="button" class="pv-btn" @click=${() => photosState.closeSheet()}>${t("photos.info.done")}</button>
          ${inLibrary
            ? html`<button type="button" class="pv-btn primary" @click=${() => this._saveInfo(photo.hash ?? "")}>${t("photos.info.save")}</button>`
            : nothing}
        </div>
      </carlos-sheet>`;
    }
    return html`<carlos-sheet ?open=${true} ?grip=${true} title=${t("photos.delete.title")} caption=${t("photos.delete.caption")} @close=${() => photosState.closeSheet()}>
      <div slot="actions" class="pv-actions">
        <button type="button" class="pv-btn" @click=${() => photosState.closeSheet()}>${t("photos.delete.cancel")}</button>
        <button type="button" class="pv-btn primary" @click=${() => this._delete()}>${t("photos.delete.confirm")}</button>
      </div>
    </carlos-sheet>`;
  }

  /**
   * A video that would not load: carlOS's media route says why (`?status`). A codec this browser
   * cannot play (HEVC above all: browsers leave it out for its patent licensing) is being
   * converted by the device; the viewer shows how far, and plays the copy as it is written once
   * the route says enough is ready that playback will not catch up. Anything else cannot be played.
   * @param {Event} event
   * @param {string} name
   */
  _videoError(event, name) {
    const video = event.target;
    if (!(video instanceof HTMLVideoElement)) return;
    if (this._videoStreaming === name) this._videoStreaming = "";
    if (this._videoTimer !== null) return;
    this._videoPolls = 0;
    void this._videoPoll(video, name);
  }

  /**
   * @param {HTMLVideoElement} video
   * @param {string} name
   */
  async _videoPoll(video, name) {
    this._videoTimer = null;
    if (!video.isConnected || nameFromParam(this.name) !== name) return;
    this._videoPolls += 1;
    this._videoSrc = video.currentSrc || video.src;
    const status = await videoStatus(this._videoSrc);
    if (!video.isConnected || nameFromParam(this.name) !== name) return;
    if (status === null || status.state === "failed" || status.state === "native" || this._videoPolls > VIDEO_POLLS) {
      this.videoWait.value = { name, state: "failed", codec: status?.codec ?? "", progress: 0 };
      return;
    }
    if (status.state === "ready") {
      video.load();
      return;
    }
    const state = status.state === "idle" ? "idle" : status.state === "waiting" ? "waiting" : "converting";
    this.videoWait.value = { name, state, codec: status.codec, progress: status.progress };
    if (status.streamable && this._videoStreaming !== name) {
      this._videoStreaming = name;
      video.load();
    }
    this._videoTimer = setTimeout(() => void this._videoPoll(video, name), VIDEO_POLL_MS);
  }

  /**
   * Convert the video now: carlOS is set to wait for a tap before converting when a video is opened.
   * @param {string} name
   */
  async _videoConvert(name) {
    if (this._videoSrc.length === 0) return;
    this.videoWait.value = { ...this.videoWait.value, name, state: "waiting" };
    await videoStatus(this._videoSrc, "convert");
  }

  /** @param {string} name */
  _videoReady(name) {
    if (this._videoTimer !== null) clearTimeout(this._videoTimer);
    this._videoTimer = null;
    if (this.videoWait.value.name === name) this.videoWait.value = { name: "", state: "", codec: "", progress: 0 };
  }

  /** @param {string} name */
  _videoNote(name) {
    const wait = this.videoWait.value;
    if (wait.name !== name || wait.state === "") return nothing;
    if (wait.state === "failed") return html`<div class="pv-video-note" role="status">${t("photos.video.failed")}</div>`;
    const hevc = /h\.?265|hevc/i.test(wait.codec);
    const percent = Math.round(wait.progress * 100);
    const settingsLink = html`<button type="button" class="pv-video-link" @click=${() => void photos.openSettings("videos")}>${t("photos.video.settings")}</button>`;
    return html`<div class="pv-video-note" role="status">
      <div class="pv-video-title">${hevc ? t("photos.video.hevcTitle") : t("photos.video.otherTitle", { codec: wait.codec || t("photos.video.thisFormat") })}</div>
      <div class="pv-video-why">${hevc ? t("photos.video.hevcWhy") : t("photos.video.otherWhy")}</div>
      ${wait.state === "idle"
        ? html`<div class="pv-video-why">${t("photos.video.idleWhy")}</div>
            <button type="button" class="pv-btn primary pv-video-convert" @click=${() => void this._videoConvert(name)}>${t("photos.video.convert")}</button>`
        : html`<div class="pv-video-bar" style=${"--pv-progress: " + String(wait.progress)}><div></div></div>
            <div class="pv-video-step">${wait.state === "waiting" ? t("photos.video.waiting") : t("photos.video.converting", { percent })}</div>`}
      ${settingsLink}
    </div>`;
  }

  render() {
    const name = nameFromParam(this.name);
    const photo = photos.entryFor(name);
    const src = photos.sourceFor(name);
    const when = photo === null ? "" : dayLabel(photo.takenAt) + ", " + timeLabel(photo.takenAt);
    const caption = photo === null ? "" : photo.kind === "video" ? durationLabel(photo.duration) : photoCaption(photo);
    const compact = photos.compact.value;
    return html`<div class="photos-viewer-view">
      <div class="photos-underlay"><photos-grid></photos-grid></div>
      <div class=${"photos-viewer" + (this.barsHidden.value ? " bars-hidden" : "")}>
        <div class="pv-stage">
          ${photo === null
            ? nothing
            : photo.kind === "video" && typeof photo.url === "string" && photo.url.length > 0
              ? html`<div class="pv-slide">
                  <video class="pv-video" src=${photo.url} controls autoplay playsinline @error=${(/** @type {Event} */ event) => this._videoError(event, name)} @loadeddata=${() => this._videoReady(name)}></video>
                  ${this._videoNote(name)}
                </div>`
              : html`<div class="pv-slide"><img class="pv-img" alt="" .draggable=${false} src=${src} /></div>`}
        </div>
        ${photo === null
          ? nothing
          : html`<div class="pv-top">
              <div class="pv-when">${when}</div>
              <div class="pv-caption">${caption}</div>
            </div>
            <carlos-command-bar variant=${compact ? "band" : "bar"} .items=${this.commandItems()} @command=${(/** @type {CustomEvent<{ id: string }>} */ event) => this._command(event.detail.id)}></carlos-command-bar>`}
        ${this.renderSheet()}
      </div>
    </div>`;
  }
}

View.register("photos-viewer", PhotosViewer);
