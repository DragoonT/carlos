import { html } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import T from "@lightstart/light/types";
import { latestSnapshot } from "../../../lib/social-metrics.js";
import { formatRatio, hookKey, hookStats } from "../lib/hooks.js";
import planning from "../controllers/planning.js";
import social from "../../../social/controllers/social.js";

/** @import { Prop } from "../../../types.ts" */
/** @import { HookRow, HookVerdict } from "../types.ts" */

/** @type {Array<[HookVerdict, string]>} */
const VERDICTS = [["keep", "Keep"], ["scale", "Scale"], ["kill", "Retire"], ["", "Undecided"]];

/** @param {HookRow} row @returns {{ label: string, variant: string }} */
const verdictBadge = (row) => {
  if (row.verdict === "keep") return { label: "Keep", variant: "success" };
  if (row.verdict === "scale") return { label: "Scale", variant: "success" };
  if (row.verdict === "kill") return { label: "Retire", variant: "danger" };
  return row.posts ? { label: "Try", variant: "default" } : { label: "New", variant: "info" };
};

/**
 * The hook library: each hook with the posts that used it, their reach against
 * the account's, and a verdict to keep, scale or retire it. Rows come from
 * `planning.hooks`, measured against the posts in the account scope; every
 * write goes through `planning.writeHook`.
 */
export default defineComponent({
  tag: "planning-hooks-view",
  style: true,
  props: {
    id: "",
    hooks: /** @type {Prop<HookRow[]>} */ (T.array({ defaultValue: [], sync: "planning" })),
    adding: false,
    draft: "",
  },

  connected() {
    const refresh = () => this.$requestUpdate();
    this.$own([social.$state.subscribe("posts", refresh), social.$state.subscribe("scope", refresh)]);
    return planning.loadHooks();
  },

  /** @param {string} hook @param {string} verdict */
  _setVerdict(hook, verdict) {
    const row = this.hooks.find((entry) => hookKey(entry.hook) === hookKey(hook)) || { hook, posts: 0, reach: null, verdict: "" };
    return planning.writeHook("Set the hook's verdict", { ...row, verdict: /** @type {HookVerdict} */ (verdict) });
  },

  async add() {
    const hook = this.draft.replace(/^["“]|["”]$/g, "").trim();
    if (!hook) return;
    this.draft = "";
    this.adding = false;
    await planning.writeHook("Add a hook", { hook, posts: 0, reach: null, verdict: "" });
  },

  _columns() {
    const verdictOptions = VERDICTS.map(([value, label]) => ({ value, label }));
    return [
      { name: "hook", label: "Hook", render: (/** @type {unknown} */ hook) => `“${hook}”` },
      { name: "posts", label: "Posts", align: "right" },
      { name: "reach", label: "Reach", align: "right", render: (/** @type {unknown} */ reach) => formatRatio(typeof reach === "number" ? reach : null) || "–" },
      {
        name: "verdict",
        label: "",
        align: "right",
        render: (/** @type {unknown} */ _verdict, /** @type {Record<string, unknown>} */ row) => {
          const stat = /** @type {HookRow} */ (/** @type {unknown} */ (row));
          const badge = verdictBadge(stat);
          return html`<span class="hooks-verdict" data-verdict=${stat.hook}>
            <lc-badge soft size="sm" variant=${badge.variant}>${badge.label}</lc-badge>
            <lc-select size="sm" .value=${stat.verdict} .options=${verdictOptions}
              @change=${(/** @type {CustomEvent<{ value: string }>} */ e) => this._setVerdict(stat.hook, e.detail.value)}></lc-select>
          </span>`;
        },
      },
    ];
  },

  _renderAdd() {
    if (!this.adding) return "";
    return html`
      <div class="hooks-add">
        <lc-input class="hooks-input" size="sm" data-hook-input placeholder="The 3 [places] locals go to instead of [famous place]" .value=${this.draft}
          @input=${(/** @type {CustomEvent<{ value: string }>} */ e) => { this.draft = e.detail.value; }}
          @keydown=${(/** @type {KeyboardEvent} */ e) => { if (e.key === "Enter") this.add(); }}></lc-input>
        <lc-button size="sm" primary data-hook-add ?disabled=${!this.draft.trim()} @click=${() => this.add()}>Add</lc-button>
      </div>
    `;
  },

  render() {
    const rows = hookStats(this.hooks, social.scopedPosts(), latestSnapshot);
    return html`
      <lc-card class="hooks-card" icon="zap" heading="Hook library" padding="none">
        <lc-button slot="actions" size="xs" ghost icon="plus" data-hook-toggle @click=${() => { this.adding = !this.adding; }}>Add a hook</lc-button>
        ${this._renderAdd()}
        <lc-table .columns=${this._columns()} .rows=${/** @type {Record<string, unknown>[]} */ (/** @type {unknown} */ (rows))}
          empty-message="No hooks yet. Add the openings that worked for you."></lc-table>
      </lc-card>
    `;
  },
});
