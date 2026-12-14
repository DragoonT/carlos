import T from "@lightstart/light/types";
import { defineComponent } from "@lightstart/light";
import { html } from "@lightstart/light/html";
import { saveGroupAsSnippet } from "../snippets/user-snippets.js";
import { dialogs } from "../host/index.js";

export default defineComponent({
  tag: "studio-save-snippet-modal",
  props: {
    open: false,
    groupId: "",
    timeline: T.object(),
    slug: "",
    name: "",
    description: "",
    saving: false,
    error: "",
  },

  events: {
    saved: T.object({ id: T.string() }),
    close: T.any(),
  },

  /** @param {{ changedProps: Map<string, unknown> }} args */
  willUpdate({ changedProps }) {
    if (changedProps.has?.("open") && this.open) {
      const group = /** @type {any} */ ((this.timeline)?.layers || []).find(
        (/** @type {any} */ l) => l.id === this.groupId,
      );
      this.name = group?.name || "Untitled snippet";
      this.description = "";
      this.error = "";
    }
  },

  async _save() {
    const trimmed = (this.name || "").trim();
    if (!trimmed) {
      this.error = "Name is required.";
      return;
    }
    if (!this.groupId || !this.timeline) {
      this.error = "No group selected.";
      return;
    }
    this.saving = true;
    this.error = "";
    try {
      const r = await saveGroupAsSnippet({
        timeline: this.timeline,
        groupId: this.groupId,
        name: trimmed,
        description: this.description,
        slug: this.slug,
      });
      if (!r?.id) throw new Error("Failed to save snippet.");
      dialogs.notify({
        title: "Snippet saved",
        body: `"${trimmed}" added to your snippets.`,
        kind: "success",
      });
      this.$emit("saved", { id: r.id });
      this._close();
    } catch (e) {
      this.error = e instanceof Error ? e.message : String(e);
    }
    this.saving = false;
  },

  _close() {
    this.open = false;
    this.groupId = "";
    this.$emit("close");
  },

  render() {
    if (!this.open) return html``;
    return html`
      <lc-modal size="sm" ?open=${this.open} @modal-close=${() => this._close()}>
        <div slot="header" class="flex items-center gap-2 text-sm font-semibold">
          <lc-icon name="bookmark-plus" size="16"></lc-icon> Save as snippet
        </div>
        <div class="flex flex-col gap-3">
          <div class="flex flex-col gap-1">
            <label class="text-xs font-medium text-muted">Name</label>
            <lc-input type="text" size="sm" fullWidth placeholder="My snippet"
              .value=${this.name}
              @input=${(/** @type {CustomEvent<{ value: string }>} */ e) => (this.name = e.detail.value)}></lc-input>
          </div>
          <div class="flex flex-col gap-1">
            <label class="text-xs font-medium text-muted">Description (optional)</label>
            <lc-input type="text" size="sm" fullWidth placeholder="Short note about this snippet"
              .value=${this.description}
              @input=${(/** @type {CustomEvent<{ value: string }>} */ e) => (this.description = e.detail.value)}></lc-input>
          </div>
          <div class="text-[11px] text-muted">
            Saves to your workspace snippets folder. You'll be able to insert it into any project from the Snippets browser.
          </div>
          ${this.error ? html`<div class="text-xs text-danger">${this.error}</div>` : ""}
        </div>
        <div slot="footer" class="flex items-center justify-end gap-2">
          <lc-button size="sm" variant="ghost" @click=${() => this._close()}>Cancel</lc-button>
          <lc-button size="sm" variant="primary" ?disabled=${this.saving || !this.name.trim()}
            @click=${() => this._save()}>
            <lc-icon name="check" size="13"></lc-icon> ${this.saving ? "Saving…" : "Save snippet"}
          </lc-button>
        </div>
      </lc-modal>
    `;
  },
});
