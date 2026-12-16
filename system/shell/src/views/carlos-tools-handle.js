/**
 * @file The tools handle: a short bar on the right edge, mid-height, in the accent colour, shown
 * for three seconds when the frame in front goes from no tools to some, and tapping it opens the
 * tools pane.
 */
import View from "@lightstart/light";
import { html, nothing } from "@lightstart/light/html";
import { effect } from "@lightstart/light/signals";
import { t } from "@lightstart/i18n";
import tools from "../controllers/tools.js";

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
    if (!this._shown) return nothing;
    const label = t("tools.handle");
    return html`<button type="button" class="tools-handle" aria-label=${label} title=${label}
      @click=${() => {
        this._hide();
        tools.openPane();
      }}></button>`;
  }
}

View.register("carlos-tools-handle", ToolsHandle);
