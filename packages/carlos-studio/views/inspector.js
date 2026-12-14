import { defineComponent } from "@lightstart/light";
import { html } from "@lightstart/light/html";
import T from "@lightstart/light/types";
import studioDoc from "../controllers/studio-doc.js";
import { inspectorTopBar } from "./inspector/inspector-panel.js";
import { contextHint, panelMenuItems, renderElementRegion, renderScopePanels } from "./inspector/panels.js";

/** @import { DocTemplateInfo, Layer, PanelCtx, Timeline, StudioProject } from "../types.ts" */
/** @import { TypeDefinition as Prop } from "@lightstart/light/types" */

const SCROLL_SETTLE_MS = 80;

export default defineComponent({
  tag: "studio-inspector",
  style: true,
  props: {
    activeSlug: T.string({ defaultValue: "", sync: "studioDoc" }),
    activeTimeline: /** @type {Prop<Timeline | null>} */ (T.object({ defaultValue: null, sync: "studioDoc" })),
    project: /** @type {Prop<StudioProject | null>} */ (T.object({ defaultValue: null, sync: "studioDoc", key: "activeProject" })),
    selectedClip: /** @type {Prop<Layer | null>} */ (T.object({ defaultValue: null, sync: "studioDoc" })),
    selectedClips: /** @type {Prop<Layer[]>} */ (T.array({ defaultValue: [], sync: "studioDoc" })),
    panelScrollRequest: /** @type {Prop<{ id: string, seq: number } | null>} */ (T.object({ defaultValue: null, sync: "studioDoc" })),
    detachingAudio: T.boolean({ defaultValue: false, sync: "studioDoc" }),
    captionsBusy: T.boolean({ defaultValue: false, sync: "studioDoc" }),
    caption: T.string({ defaultValue: "", sync: "studioDoc" }),
    perSlideCaptions: T.boolean({ defaultValue: false, sync: "studioDoc" }),
    slideCaptions: /** @type {Prop<string[]>} */ (T.array({ defaultValue: [], sync: "studioDoc" })),
    activePage: T.number({ defaultValue: 0, sync: "studioDoc" }),
    pages: /** @type {Prop<Timeline[]>} */ (T.array({ defaultValue: [], sync: "studioDoc" })),
    inspectorPanelsState: /** @type {Prop<{ closed: Record<string, boolean>, collapsed: Record<string, boolean> }>} */ (T.object({ defaultValue: { closed: {}, collapsed: {} }, sync: "studioDoc" })),
    sessionExpanded: /** @type {Prop<string[]>} */ (T.array({ defaultValue: [], sync: "studioDoc" })),
    templateInfo: /** @type {Prop<DocTemplateInfo | null>} */ (T.object({ defaultValue: null, sync: "studioDoc" })),
    templatePreviewOn: T.boolean({ defaultValue: true, sync: "studioDoc" }),
    templateLengths: /** @type {Prop<Record<string, number>>} */ (T.object({ defaultValue: {}, sync: "studioDoc" })),
    savedAt: T.number({ defaultValue: 0, sync: "studioDoc" }),
    _scrollTimer: T.number({ reactive: false, defaultValue: 0 }),
  },

  connected() {
    this.$own(() => clearTimeout(this._scrollTimer));
  },

  /** @param {{ changedProps: Map<string, unknown> }} args */
  updated({ changedProps }) {
    if (changedProps.has("panelScrollRequest") && this.panelScrollRequest) this._scrollToPanel(this.panelScrollRequest.id);
  },

  /** @param {string} id */
  _scrollToPanel(id) {
    clearTimeout(this._scrollTimer);
    this._scrollTimer = window.setTimeout(() => {
      this.querySelector(`[data-panel="${id}"]`)?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, SCROLL_SETTLE_MS);
  },

  render() {
    const sel = this.selectedClip;
    /** @type {PanelCtx} */
    const ctx = {
      clip: sel && sel.type !== "group" && this.selectedClips.length <= 1 ? sel : null,
      selectedClip: sel,
      selectedClips: this.selectedClips,
      timeline: this.activeTimeline,
      meta: this.activeTimeline?.meta ?? null,
      project: this.project,
      slug: this.activeSlug,
      hasSelection: studioDoc.hasSelection(),
      captionsBusy: this.captionsBusy,
      detachingAudio: this.detachingAudio,
      caption: this.caption,
      perSlideCaptions: this.perSlideCaptions,
      slideCaptions: this.slideCaptions,
      activePage: this.activePage,
      pageCount: this.pages.length,
      template: this.templateInfo,
    };

    return html`
      <div class="rs-root text-default bg-surface">
        ${!this.activeSlug
          ? html`
            <div class="rs-card">
              <div class="text-center py-3.5 px-1 text-muted">
                <lc-icon name="clapperboard" size="28" class="opacity-35"></lc-icon>
                <div class="mt-2">No project open.</div>
              </div>
            </div>
          `
          : html`
            ${inspectorTopBar({
              context: contextHint(ctx),
              items: panelMenuItems(ctx),
            })}
            ${renderElementRegion(ctx)}
            ${renderScopePanels("project", ctx)}
          `}
      </div>
    `;
  },
});
