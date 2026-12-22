/**
 * @file Up next: the queue in the second colour as a sheet. The current song is marked; a tap on
 * another plays that place in the queue, and a horizontal swipe takes it out, never the current.
 */
import View from "@lightstart/light";
import { html, key, nothing } from "@lightstart/light/html";
import { withSwipeThreshold } from "@lightstart/components/mixins/swipe-threshold.js";
import { t } from "@lightstart/i18n";
import music from "../controllers/music.js";
import { timeText } from "../lib/music.js";

const QueueBase = View.createClass("music-queue", {
  mixins: [withSwipeThreshold({ axis: "x", threshold: 60, ratio: 1 })],
});

class MusicQueue extends QueueBase {
  static $trackRender = true;
  static $methodHooks = true;

  /** @type {number | null} */
  _swipeIndex = null;
  _suppress = false;

  /** @param {number} direction */
  onSwipe(direction) {
    void direction;
    const index = this._swipeIndex;
    this._swipeIndex = null;
    if (index === null) return;
    const item = music.queueItems.peek().find((entry) => entry.index === index);
    if (item === undefined || item.current) return;
    this._suppress = true;
    setTimeout(() => {
      this._suppress = false;
    }, 0);
    music.removeQueueItem(index);
  }

  render() {
    if (!music.queueOpen.value) return nothing;
    return html`<carlos-sheet class="queue" ?open=${true} ?grip=${true} title=${t("music.queue.title")} @close=${() => music.closeQueue()}>
      ${music.queueItems.value.map((item) => key(item.index + ":" + item.trackId, html`<button type="button" class=${"song-row" + (item.current ? " on" : "")} data-index=${String(item.index)}
        aria-current=${item.current ? "true" : nothing}
        @pointerdown=${() => {
          this._swipeIndex = item.index;
        }}
        @click=${() => {
          if (this._suppress) return;
          music.playQueueItem(item.index);
        }}>
        <span class="what"><span class="clip">${item.title}</span></span>
        <span class="len num">${timeText(item.duration)}</span>
      </button>`))}
    </carlos-sheet>`;
  }
}

View.register("music-queue", MusicQueue);
