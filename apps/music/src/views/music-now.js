/**
 * @file Now playing: the sleeve edge to edge (on a wide window at the left, square as tall as
 * fits), the song and where it comes from, the scrubber dragged under the finger and seeked on
 * release, the controls, Next (which raises the queue) and the next song's name. Opening, failure
 * and the drawn sleeve are the same screen.
 */
import View from "@lightstart/light";
import { html, nothing } from "@lightstart/light/html";
import { signal } from "@lightstart/light/signals";
import { t } from "@lightstart/i18n";
import { withPointerDrag } from "@lightstart/components/mixins/pointer-drag.js";
import { withSwipeThreshold } from "@lightstart/components/mixins/swipe-threshold.js";
import music from "../controllers/music.js";
import { nextIcon, pauseIcon, playIcon, previousIcon } from "../lib/glyphs.js";
import { clamp, timeText, titleSize } from "../lib/music.js";
import { problemText } from "../lib/format.js";

const NowBase = View.createClass("music-now", {
  mixins: [
    withPointerDrag({ handle: ".scrub .line", touchFallback: true }),
    withSwipeThreshold({ axis: "x", threshold: 60, ignore: ".scrub, button" }),
  ],
});

class MusicNow extends NowBase {
  static $trackRender = true;
  static $methodHooks = true;

  dragRatio = signal(/** @type {number | null} */ (null));
  _swipeSleeve = false;

  /** @param {number} clientX @returns {number} */
  _ratioAt(clientX) {
    const line = this.$(".scrub .line");
    if (!(line instanceof HTMLElement)) return 0;
    const rect = line.getBoundingClientRect();
    if (rect.width <= 0) return 0;
    return clamp((clientX - rect.left) / rect.width, 0, 1);
  }

  /** @param {{ x: number }} gesture */
  onDragStart({ x }) {
    this.dragRatio.value = this._ratioAt(x);
  }

  /** @param {{ x: number }} gesture */
  onDragMove({ x }) {
    this.dragRatio.value = this._ratioAt(x);
  }

  /** @param {{ x: number, cancelled: boolean }} gesture */
  onDragEnd({ x, cancelled }) {
    const ratio = this._ratioAt(x);
    this.dragRatio.value = null;
    if (!cancelled) music.seek(ratio);
  }

  /** The arrows move five seconds. @param {KeyboardEvent} event */
  _onKey(event) {
    const step = event.key === "ArrowRight" ? 5 : event.key === "ArrowLeft" ? -5 : 0;
    const duration = music.duration.peek();
    if (step === 0 || duration <= 0) return;
    event.preventDefault();
    music.seek((music.position.peek() + step) / duration);
  }

  /** @param {number} direction */
  onSwipe(direction) {
    const fromSleeve = this._swipeSleeve;
    this._swipeSleeve = false;
    if (!fromSleeve) return;
    if (direction < 0) music.next();
    else music.previous();
  }

  /** @param {boolean} playing @param {boolean} opening */
  _controls(playing, opening) {
    const now = music.now.value;
    const shuffleLabel = `${t("music.controls.shuffle")}, ${t(now?.shuffle === true ? "music.controls.on" : "music.controls.off")}`;
    const repeatLabel = `${t("music.controls.repeat")}, ${t(now?.repeat === true ? "music.controls.on" : "music.controls.off")}`;
    return html`<div class="controls">
      <button type="button" class=${"ctl" + (now?.shuffle === true ? "" : " off")} aria-label=${shuffleLabel} @click=${() => music.toggleShuffle()}><lc-icon name="shuffle" size="24"></lc-icon></button>
      <button type="button" class="ctl" aria-label=${t("music.controls.previous")} @click=${() => music.previous()}>${previousIcon(28)}</button>
      <button type="button" class=${"go" + (opening ? " opening" : "")} aria-label=${opening ? t("music.controls.opening") : playing ? t("music.controls.pause") : t("music.controls.play")} @click=${() => music.toggle()}>
        ${playing || opening ? pauseIcon(36) : playIcon(34)}
      </button>
      <button type="button" class="ctl" aria-label=${t("music.controls.next")} @click=${() => music.next()}>${nextIcon(28)}</button>
      <button type="button" class=${"ctl" + (now?.repeat === true ? "" : " off")} aria-label=${repeatLabel} @click=${() => music.toggleRepeat()}><lc-icon name="repeat" size="24"></lc-icon></button>
    </div>`;
  }

  render() {
    const info = music.currentInfo.value;
    const back = html`<button type="button" class="back now-back" aria-label=${t("music.back")} @click=${() => music.goBack()}><lc-icon name="chevron-left" size="22"></lc-icon></button>`;
    if (info === null)
      return html`<div class="music-app now-app">
        ${back}
        <div class="now-layout"><div class="now1"><div class="say t">${t("music.now.nothing")}</div>
          <div class="acts2"><lc-button primary size="lg" @click=${() => music.openCollection()}>${t("music.now.collection")}</lc-button></div></div></div>
        <music-queue></music-queue>
      </div>`;
    const status = music.playStatus.value;
    const opening = status.state === "opening";
    const failed = status.state === "failed";
    const playing = status.state === "playing";
    const artistName = info.artist.length > 0 ? info.artist : music.albumFor(info.albumId)?.artist ?? "";
    const fromParts = [artistName, info.albumName].filter((part, index, list) => part.trim().length > 0 && list.indexOf(part) === index);
    const from = fromParts.join(", ");
    const labelArtist = artistName.length > 0 ? artistName : t("music.manyArtists");
    const width = music.width.value;
    const available = music.compact.value ? Math.max(80, width - 32) : Math.max(180, Math.round(width * 0.42));
    const small = titleSize(info.title, available) === 30;
    const duration = music.duration.value;
    const ratio = this.dragRatio.value;
    const position = ratio !== null ? ratio * duration : music.position.value;
    const share = ratio !== null ? Math.round(ratio * 100) : Math.round(music.progress.value * 100);
    const left = Math.max(0, duration - position);
    const seek = html`<div class="scrub num">
      <div class="line" role="slider" tabindex="0" aria-label=${t("music.now.seek")} aria-valuemin="0" aria-valuemax=${String(Math.round(duration))} aria-valuenow=${String(Math.round(position))} aria-valuetext=${timeText(position)} @keydown=${(/** @type {KeyboardEvent} */ event) => this._onKey(event)}>
        <i style=${"width:" + String(share) + "%"}></i><b style=${"left:" + String(share) + "%"}></b>
      </div>
      <span>${timeText(position)}</span><span>-${timeText(left)}</span>
    </div>`;
    const middle = opening
      ? html`<div class="say t">${t("music.now.opening")}</div>`
      : failed
        ? html`<div class="say">${problemText(status.problem)}</div>`
        : seek;
    const bottom = failed
      ? html`<div class="acts2">
          <lc-button primary size="lg" @click=${() => music.nextFromFailed()}>${t("music.now.playNext")}</lc-button>
          <lc-button size="lg" @click=${() => music.retry()}>${t("music.now.retry")}</lc-button>
        </div>`
      : this._controls(playing, opening);
    const next = music.nextTitle.value;
    return html`<div class="music-app now-app">
      ${back}
      <div class="now-layout" @pointerdown=${(/** @type {PointerEvent} */ event) => {
        const target = event.target instanceof Element ? event.target : null;
        this._swipeSleeve = target !== null && target.closest("music-sleeve") !== null;
      }}>
        <music-sleeve class="now-sleeve" .albumId=${info.albumId} .name=${info.albumName} .artist=${labelArtist} .cover=${info.cover}></music-sleeve>
        <div class="now-side">
          <div class="now1">
            <div>
              <h1 class=${"song" + (small ? " small" : "")}>${info.title}</h1>
              ${from.length > 0 ? html`<div class="from clip">${from}</div>` : nothing}
            </div>
            ${middle}
            ${bottom}
          </div>
          ${next.length > 0 ? html`<button type="button" class="next" aria-haspopup="dialog" @click=${() => music.openQueue()}><span class="clip"><small>${t("music.now.next")}</small>&ensp;${next}</span></button>` : nothing}
        </div>
      </div>
      <music-queue></music-queue>
    </div>`;
  }
}

View.register("music-now", MusicNow);
