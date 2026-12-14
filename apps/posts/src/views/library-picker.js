/**
 * The library picker Posts' editor opens. carlOS draws the choosing itself
 * through `media.pick` (the system sheet); this tag is the seam the shared
 * editor view speaks to, so a tab without carlOS simply answers nothing.
 */
import { defineComponent } from "@lightstart/light";
import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";
import { pickLibrary } from "../lib/seams.js";

export default defineComponent({
  tag: "library-asset-picker-modal",
  props: {
    open: T.boolean({ defaultValue: false }),
    multi: T.boolean({ defaultValue: false }),
    _busy: false,
  },

  events: {
    pick: T.object({ uri: T.string(), uris: T.array() }),
    close: T.object({}),
  },

  /** @param {{ changedProps: Map<string, unknown> }} args */
  updated({ changedProps }) {
    if (changedProps.has("open") && this.open) return this._choose();
  },

  async _choose() {
    if (this._busy) return;
    this._busy = true;
    try {
      const items = await pickLibrary();
      if (items.length === 0) {
        this.$emit("close", {});
        return;
      }
      this.$emit("pick", this.multi ? { uris: items.map((item) => item.uri) } : { uri: items[0].uri });
    } finally {
      this._busy = false;
    }
  },

  render() {
    return html`<lc-modal ?open=${this.open} variant="sheet" size="sm" @close=${() => this.$emit("close", {})}>
      <h2 slot="header">Choose media</h2>
      <p>${this._busy ? "Choosing from the library…" : "The library is not connected."}</p>
    </lc-modal>`;
  },
});
