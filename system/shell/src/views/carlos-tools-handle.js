/**
 * @file The tools handle: a short bar on the right edge, mid-height, in the accent colour, shown
 * for three seconds when the frame in front goes from no tools to some, and tapping it opens the
 * tools pane. On a phone it also lays the shell's own strip over the right edge's outer 16 px,
 * where the swipe starts (attach/tools-edge.js): an app's frame under the finger would otherwise
 * take the pointer, and the shell's document would never see the swipe begin over an app.
 */
import View from "@lightstart/light";
import { html, nothing } from "@lightstart/light/html";
import { effect } from "@lightstart/light/signals";
import { t } from "@lightstart/i18n";
import tools from "../controllers/tools.js";
import system from "../controllers/system.js";
import lock from "../controllers/lock.js";
import carlos from "../controllers/carlos.js";

const SHOW_MS = 3000;

class ToolsHandle extends View {
  _shown = false;
  _previous = 0;
  /** @type {ReturnType<typeof setTimeout> | null} */
  _timer = null;

  connected() {
    this._previous = tools.front.value.length;
    const watch = effect(() => {
      const count = tools.front.value.length;
      if (this._previous === 0 && count > 0) this._show();
      this._previous = count;
    });
    this.$own(() => {
      watch.dispose();
      this._clearTimer();
    });
    return null;
  }

  _clearTimer() {
    if (this._timer === null) return;
    clearTimeout(this._timer);
    this._timer = null;
  }

  _show() {
    this._shown = true;
    this._clearTimer();
    this._timer = setTimeout(() => {
      this._timer = null;
      this._shown = false;
      void this.$requestUpdate();
    }, SHOW_MS);
    void this.$requestUpdate();
  }

  _hide() {
    this._shown = false;
    this._clearTimer();
    void this.$requestUpdate();
  }

  render() {
    const edge = system.size.value === "compact" && !tools.paneOpen.value && !lock.locked.value
      && carlos.phase.value === "idle" && !carlos.typed.value;
    const label = t("tools.handle");
    return html`${edge ? html`<div class="tools-edge" aria-hidden="true"></div>` : nothing}${this._shown
      ? html`<button type="button" class="tools-handle" aria-label=${label} title=${label}
      @click=${() => {
        this._hide();
        tools.openPane();
      }}></button>`
      : nothing}`;
  }
}

View.register("carlos-tools-handle", ToolsHandle);
